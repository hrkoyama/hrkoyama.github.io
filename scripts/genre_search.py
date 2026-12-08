"""Independent, content-addressed search corpora. No per-query materialization.

The small overview is separate from full text. A leaf contains no global source
hash: editing HPCI cannot rename an atlas leaf. Receipts are build-time inputs,
not browser payloads. Old content-addressed assets are never deleted.
"""
from __future__ import annotations

import gzip
import hashlib
import json
from pathlib import Path
import re
import subprocess
import unicodedata
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

FORMAT = 'genre-search-v2'
ROOT_MANIFEST = 'search/genres/manifest.json'
HYPHENS = str.maketrans({c: ' ' for c in '‐‑‒–—−-'})


def encoded(value):
    return (json.dumps(value, ensure_ascii=False, separators=(',', ':'), allow_nan=False) + '\n').encode()


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def normalize(value):
    return re.sub(r'\s+', ' ', unicodedata.normalize('NFKC', str(value)).lower().translate(HYPHENS)).strip()


def strings(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, list):
        for item in value:
            yield from strings(item)
    elif isinstance(value, dict):
        for key, item in value.items():
            if key not in {'text_ref', 'sha256', 'source_sha256'}:
                yield from strings(item)


def public_path(url):
    parsed = urlsplit(url)
    if parsed.scheme or parsed.netloc:
        if parsed.scheme != 'https' or parsed.netloc != 'hrkoyama.github.io':
            raise ValueError('Non-public search target: ' + url)
    if not parsed.path.startswith('/') or parsed.path.startswith('//') or '..' in parsed.path.split('/'):
        raise ValueError('Unsafe search target: ' + url)
    return parsed.path


def config(root):
    value = json.loads((root/'catalog/search-genres.json').read_text())
    assert value['version'] == 2
    assert value['document_buckets'] == 64 and value['routing_shards'] == 32
    ids = [g['id'] for g in value['genres']]
    assert len(ids) == len(set(ids)) and ids[-1] == 'other'
    return value


def genre_for(document, cfg):
    path = public_path(document['url'])
    return next(g['id'] for g in cfg['genres'] if path.startswith(g['prefix']))


def write_if_changed(path, raw):
    if path.exists() and path.read_bytes() == raw:
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(raw)


def asset(root, genre, value, kind):
    raw = encoded(value)
    compressed = gzip.compress(raw, compresslevel=6, mtime=0)
    relative = f'search/genres/{genre}/{kind}.{sha(raw)}.json'
    path = root/relative
    if path.exists() and path.read_bytes() != raw:
        raise ValueError('Changed immutable search asset: ' + relative)
    write_if_changed(path, raw)
    gzip_path = Path(str(path)+'.gz')
    if gzip_path.exists():
        compressed = gzip_path.read_bytes()
        if gzip.decompress(compressed) != raw:
            raise ValueError('Changed immutable gzip asset: ' + relative)
    else:
        write_if_changed(gzip_path, compressed)
    return {'url': '/'+relative, 'gzip': '/'+relative+'.gz', 'sha256': sha(raw),
            'bytes': len(raw), 'gzip_bytes': len(compressed)}


def overview(document, limit):
    keys = ['url', 'id', 'kind', 'title', 'titleEn', 'title_aliases', 'lang',
            'categoryJa', 'categoryEn', 'categoryText', 'routes']
    result = {key: document[key] for key in keys if key in document}
    # A summary has an explicit bound. Full text remains available in its genre.
    text = document.get('snippet') or document.get('text', '')
    if isinstance(text, dict):
        text = ' '.join(str(v) for v in text.values())
    result['text'] = re.sub(r'\s+', ' ', str(text)).strip()[:limit]
    result['headings'] = str(document.get('headings', ''))[:limit]
    method = document.get('method')
    if method:
        names = [method.get('id', ''), *method.get('name', {}).values(), *method.get('aliases', [])]
        result['title_aliases'] = list(dict.fromkeys([*result.get('title_aliases', []), *names]))
        result['method'] = {key: method[key] for key in (
            'id','name','aliases','url','group','status','resource_type','summary','reading',
            'code_urls','test_urls','execution_examples') if key in method}
        result['method']['summary'] = {language: str(text)[:limit]
            for language, text in method.get('summary', {}).items()}
    elif result.get('kind') == 'method':
        result['kind'] = 'resource'
    return result


def build_view(root, genre, name, documents, cfg):
    buckets = [[] for _ in range(cfg['document_buckets'])]
    grams = {}
    identities = []
    for document in sorted(documents, key=lambda row: (row['url'], row.get('id', ''))):
        document = dict(document)
        public_path(document['url'])
        if not isinstance(document.get('text'), str):
            raise ValueError('Search body must be a string')
        document['_search_vocabulary'] = ' '.join(sorted(set(normalize(
            document.get('search_text') or document['text']).split(' ')) - {''}))
        bucket = int(sha((document['url']+'\n'+str(document.get('id', ''))).encode())[:8], 16) % len(buckets)
        buckets[bucket].append(document)
        # This superset includes method/intent metadata. Routing may overfetch,
        # but must never remove a document accepted by the ranking engine.
        text = normalize(' '.join(strings(document)))
        for gram in set(text[i:i+3] for i in range(max(0, len(text)-2))):
            grams[gram] = grams.get(gram, 0) | (1 << bucket)
        if document.get('method'):
            identity = {k: document[k] for k in ['url', 'id', 'title', 'titleEn', 'lang', 'method',
                                                'categoryJa', 'categoryEn', 'categoryText'] if k in document}
            identity.update(text=str(document.get('text', ''))[:220], headings='')
            identities.append(identity)
    chunks = {str(i): asset(root, genre, {'format': FORMAT, 'view': name, 'bucket': i, 'documents': rows}, 'documents')
              for i, rows in enumerate(buckets) if rows}
    shard_count = 1
    while shard_count < min(cfg['routing_shards'], max(1, (len(documents)+31)//32)):
        shard_count *= 2
    routing = [{} for _ in range(shard_count)]
    for gram, mask in grams.items():
        shard = int(sha(gram.encode())[:2], 16) % len(routing)
        routing[shard][gram] = format(mask, '016x')
    routes = {str(i): asset(root, genre, {'format': FORMAT, 'grams': dict(sorted(rows.items()))}, 'routing')
              for i, rows in enumerate(routing) if rows}
    result = {'records': len(documents), 'documents': chunks, 'routing': routes, 'routing_shards': shard_count}
    if identities:
        result['identities'] = asset(root, genre, {'format': FORMAT, 'documents': identities}, 'identities')
    return result


def canonical_atlas(root):
    command = ['node', str(root/'scripts/export-atlas-genre.mjs')]
    with subprocess.Popen(command, cwd=root, stdout=subprocess.PIPE, text=True) as process:
        result = [json.loads(line) for line in process.stdout]
        if process.wait():
            raise ValueError('Canonical atlas export failed')
    return result


def sitemap_projection(root, ident, cfg):
    result = []
    for node in ET.parse(root/'sitemap.xml').findall('.//{*}loc'):
        url = node.text
        path = public_path(url)
        if path in {'/search/', '/notebooks/notebook.html'}:
            continue
        if not (path.endswith('/') or path.endswith('.html')):
            continue
        if genre_for({'url': path}, cfg) == ident:
            result.append(url)
    return sorted(result)


def build(root, documents, inputs_by_genre, selected=None, atlas=None, known_input_hashes=None):
    root = Path(root)
    cfg = config(root)
    selected = set(selected or [g['id'] for g in cfg['genres']])
    if not selected <= {g['id'] for g in cfg['genres']}:
        raise ValueError('Unknown search genre')
    target = root/ROOT_MANIFEST
    previous = json.loads(target.read_text()) if target.exists() else {'genres': []}
    entries = {g['id']: g for g in previous['genres']}
    grouped = {g['id']: [] for g in cfg['genres']}
    for document in documents:
        grouped[genre_for(document, cfg)].append(document)
    generator_inputs = ['catalog/search-genres.json', 'scripts/genre_search.py', 'scripts/build-search.py',
                        'scripts/public_search_documents.py', 'frontend/search/engine.mjs']
    for genre in cfg['genres']:
        ident = genre['id']
        if ident not in selected:
            if ident not in entries:
                raise ValueError('Missing unchanged genre: ' + ident)
            continue
        rows = grouped[ident]
        views = {'site': build_view(root, ident, 'site', rows, cfg)}
        if ident == 'atlas':
            views['atlas'] = build_view(root, ident, 'atlas', canonical_atlas(root) if atlas is None else atlas, cfg)
        summaries = [overview(row, cfg['overview_text_characters']) for row in rows]
        entry = {'id': ident, 'title': genre['title'], 'records': len(rows),
                 'overview': asset(root, ident, {'format': FORMAT, 'documents': summaries}, 'overview')}
        entry['manifest'] = asset(root, ident, {'format': FORMAT, 'id': ident, 'views': views}, 'manifest')
        entry['search_records'] = views.get('atlas', views['site'])['records']
        entries[ident] = entry
        paths = sorted(set(inputs_by_genre.get(ident, [])) | set(generator_inputs))
        if ident == 'atlas':
            paths = sorted(set(paths) | {'scripts/export-atlas-genre.mjs'})
        receipts = {}
        for path in paths:
            if (root/path).is_file():
                receipts[path] = sha((root/path).read_bytes())
                if known_input_hashes and path in known_input_hashes and receipts[path] != known_input_hashes[path]:
                    raise ValueError('Migration input changed: ' + path)
            elif known_input_hashes and re.fullmatch('[a-f0-9]{64}', known_input_hashes.get(path, '')):
                # One-time, verified-corpus migration on a sparse checkout.
                # A full-source rebuild is checked before this goes public.
                receipts[path] = known_input_hashes[path]
            else:
                raise ValueError('Missing search source: ' + path)
        write_if_changed(root/f'search/genres/{ident}/receipt.json', encoded(
            {'format': FORMAT, 'genre': ident, 'inputs': receipts, 'entry': entry,
             'sitemap_projection': sitemap_projection(root, ident, cfg)}))
    ordered = [entries[g['id']] for g in cfg['genres']]
    overview_bytes = sum(g['overview']['gzip_bytes'] for g in ordered)
    if overview_bytes > cfg['overview_gzip_budget_bytes']:
        raise ValueError(f'Overview exceeds explicit gzip budget: {overview_bytes}')
    result = {'format': FORMAT, 'records': sum(g['records'] for g in ordered),
              'overview_gzip_bytes': overview_bytes, 'overview_gzip_budget_bytes': cfg['overview_gzip_budget_bytes'],
              'genres': ordered}
    write_if_changed(target, encoded(result))
    return result


def check(root, selected=None):
    """Read-only source freshness and artifact integrity, without regeneration."""
    root = Path(root)
    cfg = config(root)
    manifest = json.loads((root/ROOT_MANIFEST).read_text())
    if manifest['format'] != FORMAT:
        raise ValueError('Unknown search manifest format')
    selected = set(selected or [g['id'] for g in manifest['genres']])
    visited = set()

    def verify(value):
        if isinstance(value, dict):
            if {'url', 'sha256', 'bytes', 'gzip', 'gzip_bytes'} <= value.keys():
                relative = public_path(value['url']).lstrip('/')
                if not relative.startswith('search/genres/'):
                    raise ValueError('Search asset outside its namespace')
                if relative in visited:
                    return
                visited.add(relative)
                raw = (root/relative).read_bytes()
                if len(raw) != value['bytes'] or sha(raw) != value['sha256']:
                    raise ValueError('Search asset integrity mismatch: ' + relative)
                compressed = (root/public_path(value['gzip']).lstrip('/')).read_bytes()
                if len(compressed) != value['gzip_bytes'] or gzip.decompress(compressed) != raw:
                    raise ValueError('Search gzip mismatch: ' + relative)
                verify(json.loads(raw))
            else:
                for item in value.values():
                    verify(item)
        elif isinstance(value, list):
            for item in value:
                verify(item)

    for genre in manifest['genres']:
        if genre['id'] not in selected:
            continue
        receipt = json.loads((root/f"search/genres/{genre['id']}/receipt.json").read_text())
        if receipt['entry'] != genre:
            raise ValueError('Stale genre manifest: ' + genre['id'])
        if receipt['sitemap_projection'] != sitemap_projection(root, genre['id'], cfg):
            raise ValueError('Changed genre page inventory: ' + genre['id'])
        for path, expected in receipt['inputs'].items():
            if sha((root/path).read_bytes()) != expected:
                raise ValueError('Stale search input: ' + path)
        verify(genre)
    return {'genres': sorted(selected), 'verified_assets': len(visited)}
