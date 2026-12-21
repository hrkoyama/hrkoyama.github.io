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


def atlas_workflow_coordination_only(before, after):
    """Only planner/wait changes may use Atlas-only website checks."""
    def protected(raw):
        text=raw.decode('utf-8') if isinstance(raw,bytes) else raw
        if text.count('\njobs:')!=1 or text.count('\n  public-supplements:')!=1:
            raise ValueError('Unknown Atlas workflow shape')
        return text.split('\njobs:',1)[0],text[text.index('\n  public-supplements:'):]
    try:return protected(before)==protected(after)
    except (ValueError,TypeError,AttributeError,UnicodeError):return False



ATLAS_TOOLS = frozenset('scripts/'+name for name in (
    'remote-search-build.py','atlas_xcard_contract.py','fetch-modcon-sources.py','verify-modcon-xcards.py','import-modcon-xcards.py','atlas_xcards.py','build-atlas-xcards.py','validate-atlas-xcard-schema.py',
    'test_atlas_xcards.py','test_site_ci_reuse.py','site_ci_reuse.py',
    'general-query-assertions.mjs','method-query-assertions.mjs','partitioned-search.test.mjs',
    'fixtures/legacy-query-source.mjs','fixtures/legacy-atlas-query-2026-12-18.json.gz',
    'xcard-browser.spec.mjs','check-atlas-index-receipt.py',
    'wait-atlas-pages.py','test_atlas_depth_scope.py'))
ATLAS_COORDINATION = frozenset((
    '.github/workflows/site-checks.yml','.github/workflows/atlas-depth-linux.yml','scripts/site_validation_scope.py','scripts/plan-site-validation.py',
    'scripts/test_site_validation_scope.py','scripts/run-site-logic.mjs',
    'scripts/atlas_science_scope.py','scripts/test_atlas_science_scope.py'))
ATLAS_OUTPUTS = frozenset(('scripts/fixtures/legacy-search-ui.mjs','scripts/atlas-agent-bootstrap.test.mjs','scripts/atlas-priority1.test.mjs','scripts/search-failure-order.test.mjs')) | frozenset(('guide/index.json','guide/packs/all.md','guide/packs/numerical.md','guide/packs/thermal.md','numerical-methods-atlas/en/equation-guide/index.html','numerical-methods-atlas/ja/equation-guide/index.html')) | frozenset(('scripts/check-search-update.py','scripts/genre-preservation.test.mjs','scripts/atlas-home-landing.test.mjs','browser/atlas-smoke.spec.mjs','browser/search-partitions.spec.mjs')) | frozenset(('scripts/genre-search-browser.spec.mjs',)) | frozenset(('site.js', 'scripts/site-chrome.mjs', 'frontend/atlas/app.js', 'frontend/search/home-search.js', 'frontend/search/search.js', 'scripts/build-xcard-search.mjs', 'scripts/xcard-search.test.mjs', 'scripts/fixtures/xcard-search-unification-2026-12-21.json', 'scripts/fixtures/genre-search-preservation.mjs', 'numerical-methods-atlas/xcard/entrypoints.mjs', 'numerical-methods-atlas/xcard/catalog/search.mjs', 'numerical-methods-atlas/xcard/catalog/search-index.json', 'numerical-methods-atlas/xcard/catalog/search-receipt.json')) | frozenset((
    'docs/licenses/genesis-xcard-LICENSE.txt','docs/licenses/genesis-xcard-NOTICE.txt',
    'numerical-methods-atlas/xcard/demo.js','numerical-methods-atlas/xcard/catalog/native-manifest.json',
    'numerical-methods-atlas/xcard/catalog/nan-modcon-xcards.tar.gz','numerical-methods-atlas/xcard/catalog/overview/genesis_datacard_nan_atlas_agent_resource_catalog.md',
    'numerical-methods-atlas/agent/index.html','numerical-methods-atlas/home-search-index.json',
    'search/atlas-query-index.json','search/atlas-detail-references.json','search/atlas-detail-index.json','search/atlas-detail-index.json.gz',
    'sitemap.xml','numerical-methods-atlas/sitemap.xml','llms.txt',
    'numerical-methods-atlas/llms.txt','search/atlas-native-receipt.json','playwright.xcard.config.mjs'))

ATLAS_OUTPUTS = ATLAS_OUTPUTS | frozenset(('numerical-methods-atlas/xcard/catalog/answer-core.mjs', 'numerical-methods-atlas/xcard/catalog/answer-ui.mjs', 'numerical-methods-atlas/xcard/catalog/browser-ai-worker.mjs', 'numerical-methods-atlas/xcard/catalog/browser-ai.mjs', 'numerical-methods-atlas/xcard/catalog/vendor/webllm-0.2.89.mjs', 'numerical-methods-atlas/xcard/catalog/vendor/webllm-LICENSE.txt', 'numerical-methods-atlas/xcard/catalog/vendor/model-provenance.json', 'numerical-methods-atlas/xcard/catalog/vendor/NOTICE.txt', 'scripts/xcard-answer.test.mjs', 'scripts/xcard-browser-ai.test.mjs', 'numerical-methods-atlas/xcard/catalog/catalog.js', 'numerical-methods-atlas/xcard/catalog/index.html', 'scripts/run-site-logic.mjs'))

def atlas_path(path):
    if path.startswith('/') or '..' in path.split('/'):return False
    return (path in ATLAS_TOOLS or path in ATLAS_COORDINATION or path in ATLAS_OUTPUTS
            or bool(re.fullmatch(r'numerical-methods-atlas/(?:agent|backlog|code-and-data|connections|depth|equations|explore|gallery|learn|share|skills|solutions|start|test-cases)(?:/[a-zA-Z0-9_.-]+)*/index\.html',path))
            or bool(re.fullmatch(r'numerical-methods-atlas/(?:methods|problems|ja/read|en/read|code-and-data/examples|validation)(?:/[a-zA-Z0-9_.-]+)*/index\.html',path))
            or bool(re.fullmatch(r'numerical-methods-atlas/xcard/(?:index\.html|cards/[a-zA-Z0-9_.-]+\.(?:json|yaml|md)|schema/[a-zA-Z0-9_.-]+\.(?:json|yaml)|catalog/(?:index\.html|catalog\.js|(?:index|receipt|coverage|files)\.json|cards/[a-zA-Z0-9_.-]+\.(?:json|md)))',path))
            or bool(re.fullmatch(r'search/details/[a-f0-9]{64}\.json',path))
            or path in SEARCH_GENERATED or genre_asset(path)
            or path in {'README.md','MAINTENANCE.md'} or (path.startswith('docs/') and path.endswith('.md')))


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


def classify_ci(paths):
    """CI-only metadata lane; staged build selection retains its existing fallback."""
    paths=list(paths)
    if paths and all(atlas_path(p) for p in paths) and any(p not in ATLAS_COORDINATION and not genre_asset(p) and p not in {'README.md','MAINTENANCE.md'} and not p.startswith('docs/') for p in paths):return 'atlas'
    return classify(paths)


def requires_rebuild(scope,paths):
    # Atlas freshness checks bind source, generated runtime, native corpus and
    # xCard retrieval receipts; regenerating the whole site adds no new input.
    return scope=='full' or (scope!='atlas' and any(p.startswith('frontend/search/') or p in {'scripts/build-search.py','scripts/genre_search.py','scripts/public_search_documents.py','scripts/export-atlas-genre.mjs','catalog/search-genres.json','package-lock.json'} for p in paths))
