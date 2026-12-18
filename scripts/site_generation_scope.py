"""Select a bounded staged snapshot; unknown changes retain the full pipeline."""
import json
from pathlib import PurePosixPath
import re
from site_validation_scope import classify,pipeline_metadata_only,regular_diff_row


def generation_scope(repository, tree, entries, baseline=None):
    if 'search/genres/manifest.json' not in entries:
        return 'full', entries
    if baseline:
        if not re.fullmatch('[a-f0-9]{40}', baseline):
            raise ValueError('Invalid scoped generation baseline')
        raw = repository.git('diff', '--name-only', '-z', '--no-renames', baseline, tree, '--')
    else:
        raw = repository.git('diff', '--cached', '--name-only', '-z', '--no-renames', '--')
    paths = [p.decode() for p in raw.split(b'\0') if p]
    scope = classify(paths)
    metadata_ok=True
    if 'catalog/site-build-pipeline.json' in paths:
        try:
            old=repository.git('show',(baseline or 'HEAD')+':catalog/site-build-pipeline.json')
            new=repository.git('show',tree+':catalog/site-build-pipeline.json')
            metadata_ok=pipeline_metadata_only(old,new)
            if not metadata_ok:scope='full'
        except Exception as error:
            print('Scoped baseline metadata is unavailable; no full build started. '+str(error)[:300],flush=True)
            raise
    mode_args=('--raw','--no-renames',baseline,tree,'--') if baseline else ('--cached','--raw','--no-renames','--')
    mode_rows=repository.git('diff',*mode_args).decode().splitlines()
    abnormal=[line for line in mode_rows if not regular_diff_row(line)]
    if abnormal:scope='full'
    if scope == 'full':
        print(json.dumps({'generation_fallback':'full','changed_files':len(paths),'metadata_only':metadata_ok,'unknown':[p for p in paths if classify([p])=='full'][:5],
                          'nonregular':abnormal[:3]}),flush=True)
        return scope, entries
    required = set()
    for path in entries:
        parts = PurePosixPath(path).parts
        if (path.startswith(('hpci-policy/', 'frontend/search/'))
                or (path.startswith('scripts/') and len(parts)==2 and path.endswith(('.py','.mjs')))
                or path in {'scripts/atlas-interface-labels.json','catalog/search-genres.json','catalog/atlas-methods.json','catalog/site-build-pipeline.json',
                            'site.css','site.js','favicon.svg','sitemap.xml',
                            'numerical-methods-atlas/home-overview.js','numerical-methods-atlas/home-search.js',
                            'search/asset-manifest.json','search/index.html','search/genres/manifest.json'}
                or (path.startswith('search/') and len(parts)==2 and path.endswith(('.mjs','.js','.css')))
                or path.startswith('search/genres/hpci/')):
            required.add(path)
    if scope == 'search':
        for path, entry in entries.items():
            if path.startswith('search/genres/'):
                required.add(path)
                if path.endswith('/receipt.json'):
                    receipt = json.loads(repository.git('cat-file', 'blob', entry.oid))
                    for source in receipt['inputs']:
                        if source not in entries or PurePosixPath(source).is_absolute() or '..' in PurePosixPath(source).parts:
                            raise ValueError('Invalid genre source inventory: '+source)
                        required.add(source)
        required.add('search/atlas-query-index.json')
        runtime_path='numerical-methods-atlas/runtime-asset-manifest.json'
        if runtime_path in entries:
            runtime=json.loads(repository.git('cat-file','blob',entries[runtime_path].oid))
            required.update([runtime_path,'numerical-methods-atlas/index.html'])
            required.update(runtime.get('data_sources',{}))
            required.add(runtime['generated_data']['url'].lstrip('/'))
            for module in runtime['modules']:
                required.update([module['source'],module['output'],*module['dependencies']])
    missing = required - entries.keys()
    if missing:
        raise ValueError('Missing scoped build inputs: '+', '.join(sorted(missing)))
    return scope, {path: entries[path] for path in sorted(required)}


def scoped_commands(interpreter, scope, check=False):
    commands = [['node','scripts/build-policy.mjs'],['node','scripts/build-history.mjs']]
    args = ['--scope','hpci'] if scope == 'policy' else []
    if scope == 'policy' and check:
        args += ['--check']
    commands += [[interpreter,'-B','scripts/build-search.py',*args],
                 [interpreter,'-B','scripts/check-search-update.py',*(['--scope','hpci'] if scope=='policy' else [])]]
    return commands
