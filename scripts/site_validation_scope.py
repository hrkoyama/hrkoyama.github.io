"""Conservative site validation selection. Unknown/scientific paths stay full.

This selects website generation/tests, never scientific inputs or tolerances.
"""
import re
import json


def regular_diff_row(line):
    header, separator, path = line.partition('\t')
    modes = header.lstrip(':').split()[:2]
    if not separator or len(modes) != 2:return False
    return (all(mode in {'000000','100644'} for mode in modes)
            or (path == 'scripts/prepare-indexes.py' and modes == ['100755','100755']))

POLICY = frozenset('hpci-policy/'+name for name in (
    'index.html', 'content.json', 'committees.json', 'comparison.json',
    'comparison-render.mjs', 'comparison.js', 'comparison.css', 'comparison-data.csv',
    'history.html', 'history.json', 'history-render.mjs', 'history.js', 'history.css',
    'budget-chart.mjs', 'budget-data.csv', 'spending-render.mjs', 'site.js', 'style.css'))
SEARCH_TOOLS = frozenset('scripts/'+name for name in (
    'genre_search.py', 'public_search_documents.py', 'build-search.py', 'search_assets.py',
    'export-atlas-genre.mjs', 'remote-search-build.py', 'remote-genre-verify.mjs', 'atlas-search-methods.test.mjs', 'atlas-compact-codec.test.mjs', 'test_genre_search.py', 'genre-search.test.mjs',
    'site_validation_scope.py', 'test_site_validation_scope.py',
    'site_generation_scope.py', 'test_site_generation_scope.py', 'plan-site-validation.py',
    'atlas_science_scope.py', 'atlas_depth_scope.py', 'test_atlas_science_scope.py', 'test_atlas_depth_scope.py',
    'check-search-update.py', 'genre-search-browser.spec.mjs',
    'prepare-indexes.py', 'check-site.py', 'build-policy.mjs', 'build-history.mjs'))
SEARCH_TOOLS = SEARCH_TOOLS | frozenset('scripts/'+name for name in (
    'genre-preservation.test.mjs','check-public-genre.py','check-remote-search.py','run-site-logic.mjs',
    'atlas-priority1.test.mjs','atlas-discovery-search.test.mjs','atlas-search-navigation.test.mjs',
    'test_atlas_presentation_scope.py','search-failure-order.test.mjs','fixtures/genre-ui-network.mjs','fixtures/genre-search-preservation.mjs',
    'fixtures/genre-search-extension-2026-12-08.json','fixtures/general-search-preservation.mjs'))
SEARCH_CONFIG = frozenset((
    'browser/atlas-smoke.spec.mjs','browser/search-partitions.spec.mjs',
    'catalog/search-genres.json', 'catalog/site-build-pipeline.json',
    '.github/workflows/site-checks.yml', '.github/workflows/atlas-search-quality.yml',
    'playwright.genre-search.config.mjs'))
SEARCH_GENERATED = frozenset((
    'search/index.html', 'search/search.js', 'search/genre-index.mjs', 'search/asset-manifest.json',
    'numerical-methods-atlas/home-search.js', 'numerical-methods-atlas/home-overview.js'))
SEARCH_GENERATED = SEARCH_GENERATED | frozenset((
    'numerical-methods-atlas/app.js','numerical-methods-atlas/runtime-asset-manifest.json',
    'numerical-methods-atlas/index.html'))


def genre_asset(path):
    return path == 'search/genres/manifest.json' or bool(re.fullmatch(
        r'search/genres/(?:atlas|hpci|astronomy|thermal|notebooks|gordon-bell|guide|roots|other)/'
        r'(?:receipt\.json|(?:documents|routing|identities|overview|manifest)\.[a-f0-9]{64}\.json(?:\.gz)?)', path))


def pipeline_metadata_only(before,after):
    def projection(raw):
        value=json.loads(raw)
        if not isinstance(value,dict) or not isinstance(value.get('stages'),list):raise ValueError('Invalid build pipeline')
        return {**{k:v for k,v in value.items()if k not in {'scope','stages'}},
                'stages':[{k:v for k,v in stage.items()if k not in {'inputs','outputs','checks','purpose'}}for stage in value['stages']]}
    try:return projection(before)==projection(after)
    except (ValueError,TypeError,AttributeError):return False


def classify(paths):
    paths = list(paths)
    if not paths:
        return 'full'
    core = False
    for path in paths:
        if path.startswith('/') or '..' in path.split('/'):
            return 'full'
        if path in POLICY or genre_asset(path) or path in {'README.md', 'MAINTENANCE.md'}:
            continue
        if path in SEARCH_TOOLS or path in SEARCH_CONFIG or path in SEARCH_GENERATED or re.fullmatch(r'frontend/search/[a-z0-9-]+\.(?:mjs|js)', path):
            core = True
            continue
        if path.startswith('docs/') and path.endswith('.md'):
            continue
        return 'full'
    return 'search' if core else 'policy'
