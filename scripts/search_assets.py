"""Render browser search assets from editable templates, never patch their logic."""
import hashlib
import json
from pathlib import Path
import re

OUTPUTS = {
    'search/compact-index.mjs': 'compact-index.mjs',
    'search/navigation.mjs': 'navigation.mjs',
    'search/method-search.mjs': 'method-search.mjs',
    'search/engine.mjs': 'engine.mjs',
    'search/partitioned-index.mjs': 'partitioned-index.mjs',
    'search/paged-index.mjs': 'paged-index.mjs',
    'search/paged-routing.mjs': 'paged-routing.mjs',
    'search/genre-index.mjs': 'genre-index.mjs',
    'search/partition-routing.mjs': 'partition-routing.mjs',
    'numerical-methods-atlas/home-search.js': 'home-search.js',
    'search/search.js': 'search.js',
}
TOKEN = re.compile(r'\{\{asset:([a-zA-Z0-9_./-]+)\}\}')


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def build_method_query_names(root):
    """A small data module lets unknown queries retain the original request path."""
    source = root/'catalog/atlas-methods.json'
    methods = json.loads(source.read_text())['methods']
    if not isinstance(methods, list) or not 1 <= len(methods) <= 2000:
        raise ValueError('Invalid method inventory')
    names = set()
    for method in methods:
        values = [method['id'], method['name']['ja'], method['name']['en'], *method['aliases']]
        if any(not isinstance(value, str) or not value.strip() or len(value) > 200 for value in values):
            raise ValueError('Invalid registered search identity')
        names.update(values)
    target = root/'search/method-query-names.mjs'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text('// Generated from catalog/atlas-methods.json by scripts/search_assets.py. Data only.\n'
                      'export const methodQueryNames=Object.freeze('
                      + json.dumps(sorted(names), ensure_ascii=False, separators=(',', ':')) + ');\n')
    return {'source': 'catalog/atlas-methods.json', 'output': 'search/method-query-names.mjs',
            'source_sha256': digest(source), 'sha256': digest(target)}


def render_templates(root, templates, generator='scripts/search_assets.py'):
    root = Path(root)
    rows, visiting, built = [], set(), {}

    def render(output):
        if output in built:
            return built[output]
        if output in visiting:
            raise ValueError('Cyclic search asset dependency: '+output)
        visiting.add(output)
        source = templates[output]
        template = (root/source).read_text()
        dependencies = {}

        def version(match):
            name = match[1]
            if name.startswith('/') or '..' in Path(name).parts:
                raise ValueError('Unsafe search asset dependency: '+name)
            value = render(name) if name in templates else digest(root/name)
            dependencies[name] = value
            return value[:12]

        text = '// Generated from '+source+' by '+generator+'. Edit the source template.\n'+TOKEN.sub(version, template)
        if '{{asset:' in text:
            raise ValueError('Invalid search asset token in '+source)
        path = root/output
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text)
        built[output] = digest(path)
        rows.append({'source': source, 'output': output, 'source_sha256': digest(root/source),
                     'sha256': built[output], 'dependencies': dict(sorted(dependencies.items()))})
        visiting.remove(output)
        return built[output]

    for output in templates:
        render(output)
    return rows, built


def build_search_assets(root, page=True):
    root = Path(root)
    old_home_search = digest(root/'numerical-methods-atlas/home-search.js') if (root/'numerical-methods-atlas/home-search.js').exists() else None
    identities = build_method_query_names(root)
    rows, built = render_templates(root, {output:'frontend/search/'+name for output,name in OUTPUTS.items()})
    # These parents own their UI logic. Only the declared import cache version
    # and HTML data attributes are configuration outputs of this renderer.
    parent = root/'numerical-methods-atlas/home-overview.js'
    text, count = re.subn(r"(from './home-search[.]js)(?:[?]v=[a-f0-9]+)?(')",
                         r'\1?v='+built['numerical-methods-atlas/home-search.js'][:12]+r'\2', parent.read_text())
    if count != 1:
        raise ValueError('Expected the declared home-search import in home-overview.js')
    parent.write_text(text)
    if old_home_search != built['numerical-methods-atlas/home-search.js'] and (root/'numerical-methods-atlas/app.js').is_file():
        # Propagate only declared module cache bindings. Do not rebuild lesson
        # documents, figures, the home layout or any numerical data.
        runtime_path=root/'numerical-methods-atlas/runtime-asset-manifest.json'
        runtime=json.loads(runtime_path.read_text())
        runtime_rows,runtime_built=render_templates(root,{'numerical-methods-atlas/app.js':'frontend/atlas/app.js'},'scripts/atlas_runtime_assets.py')
        runtime['modules']=runtime_rows
        runtime_path.write_text(json.dumps(runtime,ensure_ascii=False,indent=2)+'\n')
        entry=root/'numerical-methods-atlas/index.html'
        body,count=re.subn(r'src="app\.js(?:\?v=[a-f0-9]+)?"','src="app.js?v='+runtime_built['numerical-methods-atlas/app.js'][:12]+'"',entry.read_text())
        if count!=1:raise ValueError('Expected one declared atlas app import')
        entry.write_text(body)
    if page:
        target = root/'search/index.html'
        text = target.read_text()
        for name in ['search.js', 'search.css']:
            text, count = re.subn(r'(/search/'+re.escape(name)+r')(?:\?v=[a-f0-9]+)?',
                                 r'\1?v='+digest(root/'search'/name)[:12], text)
            if count != 1:
                raise ValueError('Expected one search-page asset: '+name)
        text = re.sub(r'\sdata-atlas-search-index="[^"]*"|\sdata-search-count="[^"]*"|\sdata-atlas-search-count="[^"]*"', '', text)
        home = root/'search/atlas-query-index.json'
        site = root/'search/query-index.json'
        genre_manifest = root/'search/genres/manifest.json'
        if genre_manifest.exists():
            genres = json.loads(genre_manifest.read_text())
            atlas_count = next(g['search_records'] for g in genres['genres'] if g['id']=='atlas')
            attrs = ('data-atlas-search-index="/search/genres/manifest.json" data-search-count="'+str(genres['records'])+
                     '" data-atlas-search-count="'+str(atlas_count)+'" data-search-index="/search/genres/manifest.json"')
        else:
            counts = (len(json.loads(home.read_text())['entries']), len(json.loads(site.read_text())['documents']))
            attrs = ('data-atlas-search-index="/search/atlas-query-index.json?v='+digest(home)[:12]+
                     '" data-search-count="'+str(counts[1])+'" data-atlas-search-count="'+str(counts[0])+
                     '" data-search-index="/search/query-index.json?v='+digest(site)[:12]+'"')
        text, count = re.subn(r'data-search-index="[^"]*"', lambda _: attrs, text)
        if count != 1:
            raise ValueError('Expected one search-page index configuration')
        target.write_text(text)
    manifest = {'schema_version': 1, 'generator': 'scripts/search_assets.py',
                'data_modules': [identities],
                'modules': sorted(rows, key=lambda row: row['output']),
                'configuration_consumers': ['numerical-methods-atlas/home-overview.js', 'search/index.html']}
    (root/'search/asset-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
    return manifest
