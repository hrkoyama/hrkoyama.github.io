"""Publish bilingual mathematical notes at existing method anchors.

This editorial pass runs after the individual chapter authors and before the
reading/search indexes. It renders TeX only; it imports no numerical code and
does not alter method routes, implementation states, inputs or saved results.
"""
from __future__ import annotations

import hashlib
from html import escape
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import subprocess

SOURCE = 'catalog/atlas-method-explanations.json'
MARKER = 'method-explanation'
LANGUAGES = ('ja', 'en')
IDENT = re.compile(r'[a-z0-9]+(?:-[a-z0-9]+)*\Z')
VOID = frozenset('area base br col embed hr img input link meta param source track wbr'.split())


def load_catalog(root):
    data = json.loads((Path(root)/SOURCE).read_text())
    methods = json.loads((Path(root)/'catalog/atlas-methods.json').read_text())['methods']
    registry = {m['id']: m for m in methods}
    if data['schema_version'] != 1 or len(registry) != len(methods):
        raise ValueError('Invalid explanation schema or duplicate registry method')
    reviewed = data['reviewed_methods']
    if len(reviewed) != len(set(reviewed)) or set(reviewed) != set(registry):
        raise ValueError('The editorial review must cover every registered method exactly once')
    ids, targets, members = set(), set(), set()
    for note in data['notes']:
        for key in ('id', 'chapter', 'anchor'):
            if not IDENT.fullmatch(note[key]):
                raise ValueError('Invalid explanation identifier')
        target = (note['chapter'], note['anchor'])
        if note['id'] in ids or target in targets or not note['methods']:
            raise ValueError('Duplicate or empty explanation')
        ids.add(note['id']); targets.add(target)
        for method in note['methods']:
            if method in members or method not in registry:
                raise ValueError('Duplicate or unregistered explanation method')
            members.add(method)
            for language in LANGUAGES:
                expected = f'/numerical-methods-atlas/{language}/read/{note["chapter"]}/#{note["anchor"]}'
                if registry[method]['reading'][language] != expected:
                    raise ValueError('Explanations must retain the canonical method anchor')
        _bilingual(note['title'])
        for block in note['blocks']:
            if set(block) == {'paragraph'}:
                _bilingual(block['paragraph'])
            elif set(block) == {'formula'} and isinstance(block['formula'], str) and block['formula'].strip():
                pass
            else:
                raise ValueError('Only plain bilingual paragraphs and TeX formulas are allowed')
        if not any('formula' in b for b in note['blocks']):
            raise ValueError('An explanation must contain mathematics')
        for ref in note['references']:
            _bilingual(ref['scope'])
            if not ref['url'].startswith('https://') or not ref['title'].strip():
                raise ValueError('A primary citation needs an HTTPS URL and title')
    return data


def _bilingual(value):
    if set(value) != set(LANGUAGES) or any(not isinstance(v, str) or not v.strip() for v in value.values()):
        raise ValueError('Both manuscript languages are required')


def render_math(root, data):
    records = [{'id': n['id'], 'formula': [b['formula'] for b in n['blocks'] if 'formula' in b]} for n in data['notes']]
    result = subprocess.check_output(['node', 'scripts/render-atlas-math.cjs'], cwd=root,
                                     input=json.dumps(records).encode())
    return json.loads(result)['rendered']


def html_note(note, language, rendered):
    ident = note['id']
    parts = [f'<!-- {MARKER}:{ident} -->', '<div class="method-equation-note">',
             f'<h3 id="equation-note-{ident}">{escape(note["title"][language])}</h3>']
    formulas = iter(rendered[ident])
    for block in note['blocks']:
        if 'paragraph' in block:
            parts.append('<p>'+escape(block['paragraph'][language])+'</p>')
        else:
            # Exported fragments also appear in legacy chapters without the
            # atlas stylesheet. Keep long equations scrollable in every host.
            parts.append('<div class="math-block" style="max-width:100%;overflow-x:auto">'+next(formulas)+'</div>')
    for ref in note['references']:
        label = '確認した一次資料：' if language == 'ja' else 'Primary source checked: '
        parts.append('<p class="explanation-source">'+label+'<a href="'+escape(ref['url'], quote=True)+'">'+escape(ref['title'])+'</a> '+escape(ref['scope'][language])+'</p>')
    parts += ['</div>', f'<!-- /{MARKER}:{ident} -->']
    return ''.join(parts)


def markdown_notes(notes, language):
    if not notes:
        return ''
    parts = ['\n<!-- method-explanations-markdown -->\n',
             '## '+('式の補足と適用条件' if language == 'ja' else 'Equation notes and applicability')+'\n\n']
    for note in notes:
        parts.append('### '+note['title'][language]+'\n\n')
        target = 'https://hrkoyama.github.io/numerical-methods-atlas/'+language+'/read/'+note['chapter']+'/#'+note['anchor']
        parts.append('['+('該当する式の節' if language == 'ja' else 'Defining-equation section')+']('+target+')\n\n')
        for block in note['blocks']:
            parts.append((block['paragraph'][language] if 'paragraph' in block else '$$\n'+block['formula']+'\n$$')+'\n\n')
        for ref in note['references']:
            parts.append('['+ref['title']+']('+ref['url']+') '+ref['scope'][language]+'\n\n')
    parts.append('<!-- /method-explanations-markdown -->\n')
    return ''.join(parts)


def strip_html_notes(document, allowed):
    """Remove only this pass's named blocks; all surrounding bytes survive."""
    expression = re.compile(r'<!-- '+MARKER+r':([a-z0-9-]+) -->(.*?)<!-- /'+MARKER+r':\1 -->', re.S)
    seen = set()
    def remove(match):
        if match[1] not in allowed or match[1] in seen or '<!-- '+MARKER+':' in match[2]:
            raise ValueError('Unknown, duplicate or nested mathematical note')
        seen.add(match[1])
        return ''
    result = expression.sub(remove, document)
    if '<!-- '+MARKER+':' in result or '<!-- /'+MARKER+':' in result:
        raise ValueError('Unpaired mathematical note marker')
    return result


def strip_markdown_notes(document):
    block = re.compile(r'\n<!-- method-explanations-markdown -->\n.*?<!-- /method-explanations-markdown -->\n', re.S)
    result, count = block.subn('', document)
    if count > 1 or 'method-explanations-markdown' in result:
        raise ValueError('Malformed Markdown explanation boundary')
    return result


class _Structure(HTMLParser):
    """Track heading parents so additions stay inside the owning section."""
    def __init__(self, document):
        super().__init__(convert_charrefs=False)
        self.document = document
        self.lines = [0]+[m.end() for m in re.finditer('\n', document)]
        self.root = {'tag': '', 'parent': None, 'start': 0, 'close': len(document)}
        self.stack = [self.root]
        self.headings = []
        self.feed(document)

    def _position(self):
        line, col = self.getpos()
        return self.lines[line-1]+col

    def handle_starttag(self, tag, attrs):
        node = {'tag': tag, 'parent': self.stack[-1], 'start': self._position(),
                'close': len(self.document), 'attrs': dict(attrs)}
        if re.fullmatch('h[1-6]', tag):
            self.headings.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        for index in range(len(self.stack)-1, 0, -1):
            if self.stack[index]['tag'] == tag:
                self.stack[index]['close'] = self._position()
                del self.stack[index:]
                break

    def boundary(self, anchor):
        matches = [h for h in self.headings if h['attrs'].get('id') == anchor]
        if len(matches) != 1:
            raise ValueError('Missing or duplicate canonical equation heading: '+anchor)
        heading = matches[0]
        following = next((h for h in self.headings if h['start'] > heading['start'] and h['tag'] <= heading['tag']), None)
        parent = heading['parent']
        if following is None or parent['close'] <= following['start']:
            return parent['close']
        node = following
        while node['parent'] is not None and node['parent'] is not parent:
            node = node['parent']
        if node['parent'] is not parent:
            raise ValueError('Canonical heading crosses an invalid section boundary')
        return node['start']


def apply_html(document, notes, language, rendered, allowed):
    original = strip_html_notes(document, allowed)
    structure = _Structure(original)
    insertions = [(structure.boundary(n['anchor']), html_note(n, language, rendered)) for n in notes]
    result = original
    for offset, block in sorted(insertions, reverse=True):
        result = result[:offset]+block+result[offset:]
    if strip_html_notes(result, allowed) != original:
        raise AssertionError('Editorial notes changed original chapter bytes')
    return result


def build(root):
    root = Path(root)
    data = load_catalog(root)
    rendered = render_math(root, data)
    allowed = {n['id'] for n in data['notes']}
    groups = {}
    for note in data['notes']:
        groups.setdefault(note['chapter'], []).append(note)
    provenance = {SOURCE: hashlib.sha256((root/SOURCE).read_bytes()).hexdigest()}
    atlas = root/'numerical-methods-atlas'
    documents = {lang: json.loads((atlas/f'content.{lang}.json').read_text()) for lang in LANGUAGES}
    for language in LANGUAGES:
        for chapter, notes in groups.items():
            directory = atlas/language/'read'/chapter
            page = directory/'index.html'
            page.write_text(apply_html(page.read_text(), notes, language, rendered, allowed))
            entry = documents[language][chapter]
            entry['html'] = apply_html(entry['html'], notes, language, rendered, allowed)
            entry['explanation_source_sha256'] = provenance
            metadata = directory/'index.json'
            if metadata.is_file():
                record = json.loads(metadata.read_text())
                record['html'] = apply_html(record['html'], notes, language, rendered, allowed)
                record['explanation_source_sha256'] = provenance
                metadata.write_text(json.dumps(record, ensure_ascii=False, indent=2)+'\n')
            markdown = directory/'index.md'
            if markdown.is_file():
                markdown.write_text(strip_markdown_notes(markdown.read_text())+markdown_notes(notes, language))
        (atlas/f'content.{language}.json').write_text(json.dumps(documents[language], ensure_ascii=False, indent=2)+'\n')
    (atlas/'content.json').write_text(json.dumps(documents['en'], ensure_ascii=False, indent=2)+'\n')
