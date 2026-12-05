#!/usr/bin/env python3
"""Render one complete bilingual reading directory after all chapter builders."""
from html import escape, unescape
from html.parser import HTMLParser
from pathlib import Path
import hashlib
import json
import re

ROOT = Path(__file__).resolve().parents[1]
BASE = '/numerical-methods-atlas/'
ORIGIN = 'https://hrkoyama.github.io'


class ChapterHeading(HTMLParser):
    def __init__(self):
        super().__init__()
        self.active = False
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if tag == 'h1' and not self.parts:
            self.active = True

    def handle_endtag(self, tag):
        if tag == 'h1':
            self.active = False

    def handle_data(self, data):
        if self.active:
            self.parts.append(data)


def edition_for(requested, available):
    if requested in available:
        return requested
    if 'en' in available:
        return 'en'
    if available:
        return sorted(available)[0]
    raise ValueError('A reading entry must have a published edition')


def plain(value):
    return re.sub(r'\s+', ' ', unescape(re.sub(r'<[^>]*>', '', value))).strip()


def chapter_title(atlas, ident, language, documents):
    directory = atlas / language / 'read' / ident
    parser = ChapterHeading()
    parser.feed((directory / 'index.html').read_text())
    title = plain(''.join(parser.parts))
    if title:
        return title
    metadata = directory / 'index.json'
    if metadata.is_file():
        title = json.loads(metadata.read_text()).get('title')
        if isinstance(title, dict):
            title = title.get(language)
        if isinstance(title, str) and plain(title):
            return plain(title)
    title = documents[language].get(ident, {}).get('title')
    if isinstance(title, str) and plain(title):
        return plain(title)
    raise ValueError('Missing chapter title: '+language+'/'+ident)


def learning_package_entry(package, language):
    # Presentation labels do not change the existing catalog, JSON or Markdown.
    presentation = {
        'numerical-foundations': {
            'title': {'ja': '分野を超えて使う 数値計算の基礎',
                      'en': 'Numerical Foundations Across Disciplines'},
            'pdf': {'ja': BASE+'learn/numerical-foundations/books/2026-11-25/numerical-foundations-ja-a4.pdf',
                    'en': BASE+'learn/numerical-foundations/books/2026-11-25/numerical-foundations-en-letter.pdf'},
        },
    }.get(package['id'])
    title = presentation['title'][language] if presentation else package['title'][language]
    title_style = ' style="word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance"' if presentation else ''
    actions = ''
    if presentation:
        actions = '<p class="reading-related"><a href="'+package['url']+'">'+('Webで読む' if language=='ja' else 'Read on the Web')+'</a> · <a href="'+presentation['pdf'][language]+'">'+('PDFを開く（A4）' if language=='ja' else 'Open PDF (US Letter)')+'</a></p>'
    return '<section class="reading-group"><h2'+title_style+'><a href="'+package['url']+'">'+escape(title)+'</a></h2><p>'+escape(package['description'][language])+'</p>'+actions+'</section>'


def equation_guide_records(guide, methods, detailed, reading_catalog=None, titles=None):
    """Resolve the method registry to its existing defining-equation routes."""
    chapters = {chapter['id']: chapter for chapter in detailed['chapters']}
    method_rows = {method['id']: method for method in methods['methods']}
    fields = []
    if guide.get('schema_version') == 2 and guide.get('selection') == 'all-methods':
        if reading_catalog is None or titles is None:
            raise ValueError('The complete equation guide needs the reading directory and titles')
        members = {}
        for method in methods['methods']:
            match = re.fullmatch(re.escape(BASE)+r'ja/read/([a-z0-9-]+)/#[a-z0-9-]+', method['reading']['ja'])
            if not match:
                raise ValueError('A method must reach its own defining-equation section: '+method['id'])
            members.setdefault(match[1], []).append(method['id'])
        for field in reading_catalog['groups']:
            selected_ids = [ident for ident in field['chapters'] if ident in members]
            if selected_ids:
                fields.append(dict(id=field['id'], title=field['title'], chapters=selected_ids))
        selected = [ident for field in fields for ident in field['chapters']]
        if set(selected) != set(members):
            raise ValueError('Every canonical method chapter must belong to the reading directory')
        if not set(guide.get('retained_chapter_anchors', [])).issubset(selected):
            raise ValueError('Previously published guide chapter anchors must remain reachable')
    elif guide.get('schema_version') == 1:
        selected = guide['chapters']
        members = {ident: chapters[ident]['methods'] for ident in selected}
    else:
        raise ValueError('Unknown equation-guide selection')
    if not selected or len(selected) != len(set(selected)):
        raise ValueError('The equation guide must select distinct existing chapters')
    identifiers = [ident for chapter in selected for ident in members[chapter]]
    if len(identifiers) != len(set(identifiers)):
        raise ValueError('An equation-guide method must belong to exactly one selected chapter')
    if fields and set(identifiers) != set(method_rows):
        raise ValueError('The complete equation guide must include every registered method exactly once')
    overrides = guide.get('label_overrides', {})
    if not set(overrides).issubset(identifiers):
        raise ValueError('Equation-guide labels must identify selected methods')
    records = {}
    for language in ['ja', 'en']:
        groups = []
        for ident in selected:
            url = BASE+language+'/read/'+ident+'/'
            entries = []
            for method_id in members[ident]:
                method = method_rows[method_id]
                target = method['reading'][language]
                valid = re.fullmatch(re.escape(url)+r'#[a-z0-9-]+', target) if fields else target == url+'#'+method_id
                if not valid:
                    raise ValueError('The equation-guide route must reach its own method section: '+method_id)
                name = overrides.get(method_id, {}).get(language, method['name'][language])
                if not isinstance(name, str) or not name.strip():
                    raise ValueError('An equation-guide method needs a readable name')
                entries.append(dict(id=method_id, name=name, url=target))
            title = titles[ident][language] if fields else chapters[ident]['title'][language]
            groups.append(dict(id=ident, title=title, url=url, methods=entries))
        records[language] = dict(schema_version=guide['schema_version'], language=language, title=guide['title'][language],
                                 description=guide['description'][language], url=BASE+language+'/equation-guide/',
                                 source='/catalog/atlas-equation-guide.json', chapter_count=len(groups),
                                 method_count=len(identifiers), chapters=groups)
        if fields:
            records[language]['fields'] = [dict(id=f['id'], title=f['title'][language], chapters=f['chapters']) for f in fields]
    return records


def equation_guide_page(record, stylesheet_version):
    language = record['language']
    ja = language == 'ja'
    title = record['title']
    head = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(title)+' | '+('数値計算法アトラス' if ja else 'Numerical Methods Atlas')+'</title>'
    head += '<meta name="description" content="'+escape(record['description'], quote=True)+'"><link rel="canonical" href="'+ORIGIN+record['url']+'">'
    head += ''.join('<link rel="alternate" hreflang="'+lang+'" href="'+ORIGIN+BASE+lang+'/equation-guide/">' for lang in ['ja', 'en'])
    head += '<link rel="stylesheet" href="/styles/atlas-reading-index.css?v='+stylesheet_version+'">'
    breadcrumb = '<nav class="reading-breadcrumb" aria-label="'+('アトラスの案内' if ja else 'Atlas navigation')+'"><a href="'+BASE+'?lang='+language+'">'+('アトラス' if ja else 'Atlas home')+'</a><span aria-hidden="true">/</span><a href="'+BASE+language+'/read/">'+('分野別の全章目次' if ja else 'Complete chapter index')+'</a></nav>'
    count = (str(record['method_count'])+'手法・'+str(record['chapter_count'])+'解説章') if ja else (str(record['method_count'])+' methods · '+str(record['chapter_count'])+' chapters')
    opening = '<header class="reading-heading"><h1>'+escape(title)+'</h1><p>'+escape(record['description'])+'</p><p class="reading-related" data-equation-guide-count>'+count+'</p></header>'
    by_id = {c['id']: c for c in record['chapters']}
    toc_items = lambda identifiers: ''.join('<li><a href="#chapter-'+ident+'">'+escape(by_id[ident]['title'])+'</a></li>' for ident in identifiers)
    if record.get('fields'):
        contents = ''.join('<li><a href="#field-'+f['id']+'">'+escape(f['title'])+'</a><ul>'+toc_items(f['chapters'])+'</ul></li>' for f in record['fields'])
    else:
        contents = toc_items(list(by_id))
    toc = '<details class="equation-guide-toc"><summary>'+('分野・章から探す' if ja else 'Choose a field or chapter')+'</summary><ol>'+contents+'</ol></details>'
    groups = []
    for chapter in record['chapters']:
        methods = ''.join('<li><a data-equation-guide-method="'+method['id']+'" href="'+escape(method['url'], quote=True)+'">'+escape(method['name'])+'</a></li>' for method in chapter['methods'])
        heading = 'h3' if record.get('fields') else 'h2'
        groups.append('<section class="reading-group equation-guide-chapter" id="chapter-'+chapter['id']+'" data-equation-guide-chapter="'+chapter['id']+'"><'+heading+'><a href="'+chapter['url']+'">'+escape(chapter['title'])+'</a></'+heading+'><ul class="equation-guide-methods">'+methods+'</ul></section>')
    if record.get('fields'):
        rendered = dict(zip(by_id, groups))
        groups = ['<section class="equation-guide-field" id="field-'+f['id']+'"><h2>'+escape(f['title'])+'</h2>'+''.join(rendered[ident] for ident in f['chapters'])+'</section>' for f in record['fields']]
    footer = '<footer class="reading-footer"><a href="'+BASE+language+'/read/">'+('分野別の全章目次' if ja else 'Complete chapter index')+'</a><a href="'+BASE+'methods/?lang='+language+'">'+('全手法一覧' if ja else 'All methods')+'</a><a href="index.json">JSON</a><a href="index.md">Markdown</a></footer>'
    return '<!doctype html><html lang="'+language+'"><head>'+head+'</head><body class="atlas-reading-index" data-content-language="'+language+'"><main class="reading-index equation-guide" id="equation-guide">'+breadcrumb+opening+toc+''.join(groups)+footer+'</main></body></html>\n'


def equation_guide_markdown(record):
    value = '# '+record['title']+'\n\n'+record['description']+'\n\n'
    for chapter in record['chapters']:
        value += '## ['+chapter['title']+']('+ORIGIN+chapter['url']+')\n\n'
        value += '\n'.join('- ['+method['name']+']('+ORIGIN+method['url']+')' for method in chapter['methods'])+'\n\n'
    return value.rstrip()+'\n'


def build(root=ROOT):
    # All chapter owners have run; publish editorial mathematics before indexing.
    from atlas_method_explanations import build as build_explanations
    build_explanations(root)
    atlas = root / 'numerical-methods-atlas'
    source_path = root / 'catalog/atlas-reading-index.json'
    catalog = json.loads(source_path.read_text())
    documents = {lang:json.loads((atlas / ('content.'+lang+'.json')).read_text()) for lang in ['ja','en']}
    available = {}
    for language in ['ja','en']:
        for page in (atlas / language / 'read').glob('*/index.html'):
            available.setdefault(page.parent.name, []).append(language)
    ordered = [ident for group in catalog['groups'] for ident in group['chapters']]
    if len(ordered) != len(set(ordered)):
        raise ValueError('A chapter appears in more than one reading-index group')
    if set(ordered) != set(available):
        raise ValueError('Update catalog/atlas-reading-index.json: missing='+str(sorted(set(available)-set(ordered)))+'; extra='+str(sorted(set(ordered)-set(available))))
    resources = catalog.get('resource_chapters', [])
    if len(resources) != len(set(resources)) or not set(resources).issubset(ordered):
        raise ValueError('Learning resources must identify distinct existing reading entries')
    titles = {ident:{lang:chapter_title(atlas,ident,lang,documents) for lang in languages} for ident,languages in available.items()}
    digest = lambda path:hashlib.sha256(path.read_bytes()).hexdigest()[:12]
    source_sha = hashlib.sha256(source_path.read_bytes()).hexdigest()
    guide_path = root / 'catalog/atlas-equation-guide.json'
    guides = None
    if guide_path.is_file():
        guide_sources = ['catalog/atlas-equation-guide.json', 'catalog/atlas-methods.json', 'catalog/atlas-detailed-reading.json', 'catalog/atlas-reading-index.json']
        guides = equation_guide_records(json.loads(guide_path.read_text()),
                                        json.loads((root/guide_sources[1]).read_text()),
                                        json.loads((root/guide_sources[2]).read_text()), catalog, titles)
        guide_hashes = {name: hashlib.sha256((root/name).read_bytes()).hexdigest() for name in guide_sources}
        for language, record in guides.items():
            record['source_sha256'] = guide_hashes
            directory = atlas / language / 'equation-guide'
            directory.mkdir(parents=True, exist_ok=True)
            (directory/'index.html').write_text(equation_guide_page(record, digest(root/'styles/atlas-reading-index.css')))
            (directory/'index.json').write_text(json.dumps(record, ensure_ascii=False, indent=2)+'\n')
            (directory/'index.md').write_text(equation_guide_markdown(record))
    for language in ['ja','en']:
        ja = language == 'ja'
        title = catalog['title'][language]
        groups = []
        for group in catalog['groups']:
            entries = []
            for ident in group['chapters']:
                edition = edition_for(language, available[ident])
                text = titles[ident][edition]
                search = ' '.join([ident,*titles[ident].values(),*group['title'].values()])
                entries.append(dict(id=ident,title=text,url=BASE+edition+'/read/'+ident+'/',
                                    kind='learning-resource' if ident in resources else 'chapter',
                                    language=edition,available_languages=available[ident],search_text=search))
            groups.append(dict(id=group['id'],title=group['title'][language],description=group['description'][language],chapters=entries))
        jump = '<nav class="reading-jump" aria-label="'+('目次の分類' if ja else 'Reading categories')+'">'+''.join(
            '<a data-reading-group-link="'+g['id']+'" href="#reading-'+g['id']+'">'+escape(g['title'])+'</a>' for g in groups)+'</nav>'
        body = []
        for group in groups:
            rows = []
            for chapter in group['chapters']:
                note = ('英語の章' if ja else 'Japanese edition') if chapter['language'] != language else ''
                resource = '<small class="reading-edition" data-reading-resource-label>'+('学習資料' if ja else 'Learning resource')+'</small>' if chapter['kind']=='learning-resource' else ''
                rows.append('<li data-reading-chapter="'+chapter['id']+'" data-reading-kind="'+chapter['kind']+'" data-search="'+escape(chapter['search_text'],quote=True)+'"><a href="'+chapter['url']+'"><span>'+escape(chapter['title'])+'</span><span class="reading-arrow" aria-hidden="true">→</span></a>'+resource+('<small class="reading-edition">'+note+'</small>' if note else '')+'</li>')
            body.append('<section class="reading-group" id="reading-'+group['id']+'" data-reading-group="'+group['id']+'" aria-labelledby="heading-'+group['id']+'"><header><h2 id="heading-'+group['id']+'">'+escape(group['title'])+'</h2><p>'+escape(group['description'])+'</p></header><ol class="reading-chapters">'+''.join(rows)+'</ol></section>')
        label = '章名で絞り込む' if ja else 'Filter chapters'
        controls = '<form class="reading-filter" data-reading-controls role="search" hidden><label for="reading-filter">'+label+'</label><div class="reading-filter-row"><input id="reading-filter" data-reading-input type="search" autocomplete="off" placeholder="'+('例：Bratu、衝撃波、FDTD' if ja else 'e.g. Bratu, shocks, FDTD')+'"><button type="button" data-reading-reset>'+('すべて表示' if ja else 'Show all')+'</button></div><p role="status" aria-live="polite" data-reading-count>'+str(len(ordered))+('章' if ja else ' chapters')+'</p></form><p class="reading-empty" data-reading-empty hidden>'+('一致する章がありません。別の語を試すか、「すべて表示」で戻れます。' if ja else 'No chapters match. Try another term or choose Show all.')+'</p>'
        head = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(title)+' | '+('数値計算法アトラス' if ja else 'Numerical Methods Atlas')+'</title><meta name="description" content="'+escape(catalog['description'][language],quote=True)+'"><link rel="canonical" href="'+ORIGIN+BASE+language+'/read/">'
        head += ''.join('<link rel="alternate" hreflang="'+edition+'" href="'+ORIGIN+BASE+edition+'/read/">' for edition in ['ja','en'])
        head += '<link rel="stylesheet" href="/styles/atlas-reading-index.css?v='+digest(root/'styles/atlas-reading-index.css')+'"><script type="module" src="'+BASE+'reading-index.mjs?v='+digest(atlas/'reading-index.mjs')+'"></script>'
        related = '<p class="reading-related">'+('適用条件・コード・検証例を手法名から調べる：' if ja else 'Look up a method’s conditions, code and checks: ')+'<a href="'+BASE+'methods/?lang='+language+'">'+('全手法一覧' if ja else 'All methods')+'</a></p>'
        guide_label = '学習ガイド（おすすめの順番）' if ja else 'Learning guide (suggested order)'
        role = ('この目次は全章・資料を'+str(len(groups))+'分類で網羅します。学習ガイドの分野地図は、おすすめの経路を示す別の見方です。' if ja else 'This index covers every chapter and resource in '+str(len(groups))+' categories. The learning guide’s field map is a separate view of suggested paths.')
        intro = '<nav class="reading-breadcrumb" aria-label="'+('アトラスの案内' if ja else 'Atlas navigation')+'"><a href="'+BASE+'?lang='+language+'">'+('アトラス' if ja else 'Atlas home')+'</a><span aria-hidden="true">/</span><a data-reading-learning-guide href="'+BASE+'explore/?lang='+language+'">'+guide_label+'</a></nav><header class="reading-heading"><h1>'+escape(title)+'</h1><p>'+escape(catalog['description'][language])+'</p><p data-reading-index-role>'+escape(role)+'</p>'+related+'</header>'
        packages = [dict(p, url=p.get('localized_urls', {}).get(language, p['url']),
                         language=language if language in p.get('available_languages', []) else p['language'])
                    for p in catalog.get('learning_packages', [])]
        featured = ''.join(learning_package_entry(p, language) for p in packages)
        equation_guide = ''
        if guides:
            guide = guides[language]
            equation_guide = '<aside class="reading-equation-guide"><h2><a data-reading-equation-guide href="'+guide['url']+'">'+escape(guide['title'])+'</a></h2><p>'+escape(guide['description'])+'</p></aside>'
        tail = '<footer class="reading-footer"><a href="index.json">JSON</a><a href="index.md">Markdown</a><a href="'+BASE+'methods/?lang='+language+'">'+('全手法一覧' if ja else 'All methods')+'</a></footer>'
        page = '<!doctype html><html lang="'+language+'"><head>'+head+'</head><body class="atlas-reading-index"><main class="reading-index" id="reading-index" data-language="'+language+'">'+intro+equation_guide+featured+controls+jump+''.join(body)+tail+'</main></body></html>\n'
        directory = atlas / language / 'read'
        (directory/'index.html').write_text(page)
        record = dict(schema_version=1,language=language,title=title,description=catalog['description'][language],
                      source='/catalog/atlas-reading-index.json',source_sha256=source_sha,chapter_count=len(ordered),groups=groups,learning_packages=packages,
                      role='complete-chapter-index',learning_guide=dict(label=guide_label,url=BASE+'explore/?lang='+language),classification_note=role)
        if guides:
            record['equation_guide'] = {key: guides[language][key] for key in ['title', 'description', 'url', 'chapter_count', 'method_count']}
        (directory/'index.json').write_text(json.dumps(record,ensure_ascii=False,indent=2)+'\n')
        markdown = '# '+title+'\n\n'+catalog['description'][language]+'\n\n'+role+'\n\n['+guide_label+']('+ORIGIN+BASE+'explore/?lang='+language+')\n\n'
        if guides:
            markdown += '['+guides[language]['title']+']('+ORIGIN+guides[language]['url']+') — '+guides[language]['description']+'\n\n'
        for p in packages:
            markdown += '## ['+p['title'][language]+']('+ORIGIN+p['url']+')\n\n'+p['description'][language]+'\n\n'
        for group in groups:
            markdown += '## '+group['title']+'\n\n'+group['description']+'\n\n'
            markdown += '\n'.join('- ['+c['title']+']('+ORIGIN+c['url']+')'+((' — 学習資料' if ja else ' — Learning resource') if c['kind']=='learning-resource' else '')+((' (English)' if c['language']=='en' else ' (Japanese)') if c['language']!=language else '') for c in group['chapters'])+'\n\n'
        (directory/'index.md').write_text(markdown)
    print('Built unified reading directories:',len(ordered),'chapters in',len(catalog['groups']),'groups; existing chapter URLs retained.')


if __name__ == '__main__':
    build()
