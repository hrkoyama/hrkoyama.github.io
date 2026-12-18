"""Bounded discovery and per-case execution contracts; no numerical execution."""
from pathlib import Path, PurePosixPath
from urllib.parse import urlsplit, unquote
import hashlib
import json
import re

ORIGIN = 'https://hrkoyama.github.io'
BASE = 'numerical-methods-atlas/agent/discovery/'
SOURCES = {
    'methods': 'numerical-methods-atlas/methods/index.json',
    'common': 'numerical-methods-atlas/code-and-data/examples.json',
    'supplemental': 'numerical-methods-atlas/validation/index.json',
    'keywords': 'catalog/atlas-execution-discovery.json',
    'equations': 'catalog/atlas-equations.json',
    'problems': 'catalog/atlas-test-problems.json',
    'facets': 'catalog/atlas-agent-case-facets.json',
}
BUDGETS = {'methods.json': 96 * 1024, 'cases.json': 192 * 1024,
           'first_read': 256 * 1024, 'index.json': 8 * 1024,
           'contract': 32 * 1024}
RULES = [
    'Selection metadata only: read and hash-check the selected execution contract before running code.',
    'Common examples and supplemental cases are separate registries, not additive counts of physical problems.',
    'Saved reproduction checks are not a fresh run or proof that every original scientific study goal was met.',
    'Null facets mean unreviewed, not unrestricted applicability. Read assumptions, boundaries and limits.',
    'If retrieval is denied, report it; a smaller static index cannot grant network or tool access.',
]


def encoded(value):
    return (json.dumps(value, ensure_ascii=False, separators=(',', ':'), allow_nan=False) + '\n').encode()


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def ident(value):
    if not isinstance(value, str) or not re.fullmatch('[a-z0-9-]+', value):
        raise ValueError('Invalid stable ID')
    return value


def local_url(url):
    parsed = urlsplit(url)
    path = unquote(parsed.path).lstrip('/')
    if (parsed.scheme != 'https' or parsed.netloc != 'hrkoyama.github.io'
            or parsed.query or parsed.fragment or '..' in PurePosixPath(path).parts):
        raise ValueError('Expected an unambiguous public site URL')
    return path


def pointer(value, path):
    if not path.startswith('/'):
        raise ValueError('Expected JSON pointer')
    for key in path.split('/')[1:]:
        key = key.replace('~1', '/').replace('~0', '~')
        value = value[int(key)] if isinstance(value, list) else value[key]
    return value



def immutable_case_facet_source(root, path, row, case_id, proof):
    """Read only this case's manifest-bound metadata in a frozen distribution."""
    release = row.get('release', {})
    base = local_url(release.get('base', ''))
    manifest_path = local_url(release.get('manifest', ''))
    if (not re.fullmatch(r'code/validated-examples/\d{4}-\d{2}-\d{2}(?:-r\d+)?/[a-z][a-z0-9-]+/', base)
            or path != base + 'cases.json' or manifest_path != base + 'source-manifest.json'
            or row.get('id') != case_id):
        raise ValueError('Unapproved immutable facet source')
    root = Path(root).resolve()
    for candidate in [root/path, root/manifest_path]:
        if candidate.is_symlink() or root not in candidate.resolve().parents:
            raise ValueError('Unsafe immutable facet source')
    manifest_raw = (root/manifest_path).read_bytes()
    if sha(manifest_raw) != row.get('source_sha256', {}).get(manifest_path):
        raise ValueError('Immutable facet manifest changed')
    manifest = json.loads(manifest_raw)
    raw = (root/path).read_bytes()
    if (manifest.get('public_base_url') != release['base']
            or manifest.get('files', {}).get('cases.json') != sha(raw)
            or case_id not in manifest.get('case_ids', [])):
        raise ValueError('Immutable facet metadata changed')
    metadata = json.loads(raw)
    rows = metadata['cases'] if isinstance(metadata, dict) else metadata
    selected = [i for i, item in enumerate(rows) if item.get('id') == case_id]
    prefix = '/cases/' if isinstance(metadata, dict) else '/'
    if len(selected) != 1 or not proof['pointer'].startswith(prefix + str(selected[0]) + '/'):
        raise ValueError('Facet pointer is outside its selected case')
    return raw


def reviewed_facets(root, catalog, common, supplemental, equations):
    result = {}
    registries = {'common': common, 'supplemental': supplemental}
    for item in catalog['cases']:
        kind, case_id = item['kind'], ident(item['id'])
        key = kind + ':' + case_id
        row = registries[kind][case_id]
        if key in result or item['problem_id'] != row['problem_id']:
            raise ValueError('Facet identity mismatch')
        if type(item['spatial_dimension']) is not int or item['spatial_dimension'] not in [0, 1, 2, 3]:
            raise ValueError('Spatial dimension is not state-vector or matrix dimension')
        if not item['governing_equation_ids'] or not set(item['governing_equation_ids']) <= equations:
            raise ValueError('Unknown governing equation')
        if not item.get('evidence'):
            raise ValueError('Reviewed facets need evidence')
        for proof in item['evidence']:
            path = local_url(proof['url'])
            if path in SOURCES.values() or path == 'catalog/atlas-test-problems.json':
                raw = (root/path).read_bytes()
            elif kind == 'supplemental':
                raw = immutable_case_facet_source(root, path, row, case_id, proof)
            else:
                raise ValueError('Unapproved facet evidence source')
            if sha(raw) != proof['sha256'] or pointer(json.loads(raw), proof['pointer']) != proof['equals']:
                raise ValueError('Facet evidence changed; review required')
        result[key] = {k: v for k, v in item.items() if k not in ['kind', 'id']}
    return result


def supplement_contract(row, group, root, source_hashes):
    release = row['release']
    path = local_url(release['manifest'])
    raw = (root/path).read_bytes()
    if sha(raw) != source_hashes.get(path):
        raise ValueError('Supplement source manifest changed')
    manifest = json.loads(raw)
    files = manifest['files']
    if (len(manifest['case_ids']) != len(set(manifest['case_ids']))
            or set(manifest['case_ids']) != set(group['case_ids']) or row['id'] not in manifest['case_ids']):
        raise ValueError('Release case binding changed')
    base = release['base']
    if manifest['public_base_url'] != base:
        raise ValueError('Release base mismatch')
    def bound(name):
        value = files[name]
        if not re.fullmatch('[a-f0-9]{64}', value):
            raise ValueError('Unpinned release member')
        return {'url': base + name, 'sha256': value}
    tests = []
    for url in release['test_urls']:
        if not url.startswith(base):
            raise ValueError('Test outside frozen release')
        tests.append(bound(url[len(base):]))
    if not tests:
        raise ValueError('No frozen acceptance tests')
    additional = [bound(name) for name in ['acceptance.json', 'pre-run-contract.json'] if name in files]
    return {
        'archive': {'url': release['download'], **release['archive']},
        'manifest': {'url': release['manifest'], 'sha256': sha(raw)},
        'working_directory': release['archive']['archive_directory'],
        'inputs': {**bound('inputs.json'), 'path': 'inputs.json'},
        'dependencies': {'requirements': bound('requirements.txt')},
        'commands': {
            'install_argv': ['python', '-m', 'pip', 'install', '-r', 'requirements.txt'],
            'tests_argv': ['python', '-m', 'pytest', '-q'],
            'run_argv': ['python', 'run.py', '--input', 'inputs.json', '--output', '{output}'],
            'scope': 'all fixed cases in this release, not only the selected case',
            'case_ids': group['case_ids'],
            'source': row['url'],
        },
        'assumptions': row['assumptions'], 'algorithm': row['algorithm'],
        'acceptance': {'description': row['validation'], 'frozen_tests': tests,
                       'additional_contracts': additional,
                       'instruction': 'Run the unchanged frozen tests; do not replace their tolerances with saved pass flags.'},
        'limits': row['limits'], 'scope': row['scope'],
        'saved_evidence': {**bound('results/result.json'), 'case_id': row['id'],
                           'status': 'saved output, not a fresh run'},
        'verification': {'url': release['verification'],
                         'sha256': source_hashes[local_url(release['verification'])]},
        'study_outcomes': {'url': row['url'] + 'index.json', 'field': 'study_outcomes',
                           'instruction': 'If present, retain original study-goal outcomes separately from reproduction checks.'},
    }


def common_contract(row, receipt):
    keys = ['release', 'inputs', 'dependencies', 'commands', 'outputs', 'checks',
            'expected_failures', 'scope', 'assumptions', 'units', 'boundaries',
            'citation', 'terms', 'execution_group', 'shared_runner_cases']
    return {**{key: row[key] for key in keys if key in row},
            'verification': {'url': receipt, 'status': 'published receipt, not a fresh run'},
            'working_directory': row['release']['archive_directory']}


def render(root):
    root = Path(root)
    raw = {key: (root/path).read_bytes() for key, path in SOURCES.items()}
    data = {key: json.loads(value) for key, value in raw.items()}
    methods = data['methods']['methods']
    common_rows, supplement_rows = data['common']['examples'], data['supplemental']['cases']
    def by_id(rows):
        values = {ident(row['id']): row for row in rows}
        if len(values) != len(rows):
            raise ValueError('Duplicate stable identity')
        return values
    common, supplemental = by_id(common_rows), by_id(supplement_rows)
    method_map = by_id(methods)
    groups = by_id(data['supplemental']['groups'])
    if len(supplemental) != data['supplemental']['case_count']:
        raise ValueError('Supplement case count mismatch')
    if any(key not in method_map for row in [*common_rows, *supplement_rows] for key in row['method_ids']):
        raise ValueError('Unknown method binding')
    equations = {x['id'] for x in data['equations']['equations']}
    facets = reviewed_facets(root, data['facets'], common, supplemental, equations)
    keywords = {x['id']: x for x in data['keywords']['examples']}
    if set(keywords) != set(common):
        raise ValueError('Common discovery coverage mismatch')
    supplemental_equations = {}
    for equation in data['equations']['equations']:
        for case_id in equation.get('supplemental_examples', []):
            if isinstance(case_id, str):
                supplemental_equations.setdefault(case_id, []).append(equation['id'])
    source_hashes = supplement_rows[0]['source_sha256']
    files, cases = {}, []
    for kind, rows in [('common', common_rows), ('supplemental', supplement_rows)]:
        for number, row in enumerate(rows):
            case_id = ident(row['id'])
            if kind == 'supplemental':
                if row['source_sha256'] != source_hashes:
                    raise ValueError('Supplement provenance maps disagree')
                body = supplement_contract(row, groups[row['group']], root, source_hashes)
                name, page = row['title'], row['url']
                equation_ids = supplemental_equations.get(case_id, [])
            else:
                body = common_contract(row, data['common']['verification_receipt'])
                name = row['name']
                page = ORIGIN + '/numerical-methods-atlas/code-and-data/examples/' + case_id + '/'
                equation_ids = keywords[case_id]['equation_ids']
            contract = {'schema_version': 1, 'kind': kind, 'id': case_id,
                        'name': name, 'problem_id': row['problem_id'], 'method_ids': row['method_ids'],
                        'full_record': page + 'index.json', 'rules': RULES,
                        'source_record': {'registry': ORIGIN + '/' + SOURCES[kind],
                                          'sha256': sha(raw[kind]),
                                          'pointer': ('/examples/' if kind == 'common' else '/cases/') + str(number),
                                          'purpose': 'Audit-only provenance; do not download the entire registry for normal selection or execution.'},
                        **body}
            relative = 'contracts/' + kind + '/' + case_id + '.json'
            payload = encoded(contract)
            markdown = ('# ' + name['en'] + ' / ' + name['ja'] + '\n\n'
                        + 'Fixed-input execution contract. Saved evidence is not a fresh execution.\n\n'
                        + 'Full record: ' + page + 'index.json\n\n```json\n'
                        + payload.decode().rstrip() + '\n```\n').encode()
            if max(len(payload), len(markdown)) > BUDGETS['contract']:
                raise ValueError('Execution contract exceeds byte budget: ' + kind + ':' + case_id)
            files[relative] = payload
            files[relative[:-5] + '.md'] = markdown
            facet = facets.get(kind + ':' + case_id)
            record = {'id': case_id, 'kind': kind, 'name': name, 'method_ids': row['method_ids'],
                      'problem_id': row['problem_id'], 'equation_ids': equation_ids,
                      'spatial_dimension': facet['spatial_dimension'] if facet else None,
                      'governing_equation_ids': facet['governing_equation_ids'] if facet else None,
                      'contract': ORIGIN + '/' + BASE + relative,
                      'contract_sha256': sha(payload), 'page': page}
            if kind == 'common':
                record['validation_state'] = 'published-receipt'
                record['keywords'] = keywords[case_id]['keywords']
            else:
                saved = row.get('measured', {}).get('passed')
                record['validation_state'] = ('saved-pass' if saved is True else 'saved-fail' if saved is False else 'unknown')
                record['release'] = row['group'] + '@' + row['edition']
            if kind == 'supplemental' and facet and facet.get('keywords'):
                record['keywords'] = facet['keywords']
            cases.append(record)
    method_rows = [{key: row[key] for key in ['id', 'name', 'aliases', 'status', 'json_url']}
                   | {'group': row['group']['id']} for row in methods]
    counts = {'methods': len(methods), 'common_examples': len(common),
              'supplemental_cases': len(supplemental), 'supplemental_releases': len(groups)}
    used_methods = {key for row in cases for key in row['method_ids']}
    method_terms = {key: {field: method_map[key][field] for field in ['name', 'aliases']} for key in sorted(used_methods)}
    problem_names = {x['id']: x['name'] for x in data['problems']['problems']}
    equation_names = {x['id']: x['name'] for x in data['equations']['equations']}
    used_problems = {x['problem_id'] for x in cases}
    used_equations = {key for x in cases for key in x['equation_ids'] + (x['governing_equation_ids'] or [])}
    problem_terms = {key: problem_names[key] for key in sorted(key for key in used_problems if key in problem_names)}
    equation_terms = {key: equation_names[key] for key in sorted(used_equations)}
    objects = {
        'methods.json': {'schema_version': 1, 'rules': RULES, 'methods': method_rows},
        'cases.json': {'schema_version': 1, 'rules': RULES, 'counts': counts,
                       'validation_states': {
                           'published-receipt': 'Common fixed-input record with a linked published verification receipt; not a fresh run.',
                           'saved-pass': 'Saved reproduction checks passed; original scientific study goals may differ.',
                           'saved-fail': 'Saved reproduction checks failed.',
                           'unknown': 'No Boolean saved reproduction result is available.'},
                       'reviewed_case_facets': facets, 'method_terms': method_terms, 'problem_terms': problem_terms,
                       'equation_terms': equation_terms, 'cases': cases},
    }
    for path, value in objects.items():
        files[path] = encoded(value)
        if len(files[path]) > BUDGETS[path]:
            raise ValueError('Discovery byte budget exceeded: ' + path)
    if sum(len(files[p]) for p in objects) > BUDGETS['first_read']:
        raise ValueError('Combined first-read byte budget exceeded')
    for path, rows in [('methods', method_rows), ('cases', cases)]:
        lines = ['# NaN ' + path + ' discovery', '', *['- ' + rule for rule in RULES], '']
        for row in rows:
            target = row.get('contract') or row['json_url']
            state = row.get('validation_state') or row['status']
            suffix = ''
            if path == 'methods':
                suffix = ' | aliases: ' + ', '.join(row['aliases'])
            else:
                suffix = (' | methods: ' + ','.join(row['method_ids'])
                          + ' | problem: ' + str(row['problem_id'])
                          + ' | spatial dimension: ' + str(row['spatial_dimension'])
                          + ' | governing equations: ' + str(row['governing_equation_ids'])
                          + ' | contract SHA-256: ' + row['contract_sha256'])
                if row.get('keywords'):
                    suffix += ' | keywords: ' + ', '.join(row['keywords'])
            lines.append('- [' + state + '] ' + (row.get('kind', 'method') + ':' + row['id']) + ' — '
                         + row['name']['ja'] + ' / ' + row['name']['en'] + ' — ' + target + suffix)
        if path == 'cases':
            lines.extend(['', '## Shared search terms', '',
                          'Join these stable IDs to the case records above. Null dimensions/equations are unknown.', '',
                          '```json', encoded({'methods': method_terms, 'problems': problem_terms,
                                             'equations': equation_terms}).decode().rstrip(), '```'])
        files[path + '.md'] = ('\n'.join(lines) + '\n').encode()
        if len(files[path + '.md']) > BUDGETS[path + '.json']:
            raise ValueError('Markdown discovery byte budget exceeded: ' + path)
    descriptors = {path[:-5]: {'url': ORIGIN + '/' + BASE + path, 'bytes': len(files[path]),
                              'sha256': sha(files[path]),
                              'markdown': ORIGIN + '/' + BASE + path[:-5] + '.md',
                              'markdown_bytes': len(files[path[:-5] + '.md']),
                              'markdown_sha256': sha(files[path[:-5] + '.md'])} for path in objects}
    files['index.json'] = encoded({'schema_version': 1, 'purpose': 'Small selection indexes, then one pinned execution contract, then complete evidence.',
                                   'counts': counts, 'indexes': descriptors, 'rules': RULES,
                                   'text_entry': ORIGIN + '/' + BASE + 'index.md',
                                   'raw_byte_budgets': BUDGETS,
                                   'sources': {key: {'url': ORIGIN + '/' + SOURCES[key], 'sha256': sha(value)} for key, value in raw.items()},
                                   'facet_coverage': {'reviewed_cases': len(facets), 'unreviewed_cases': len(cases) - len(facets)},
                                   'evaluation': {'model_ab_test': 'not performed; no claim of improved model success',
                                                  'protocol': ORIGIN + '/numerical-methods-atlas/agent/discovery-evaluation.json'}})
    lines = ['# NaN compact discovery', '', *['- ' + text for text in RULES], '']
    for key, item in descriptors.items():
        lines.extend(['## ' + key, '', '- JSON: ' + item['url'],
                      '- JSON SHA-256: ' + item['sha256'],
                      '- Markdown: ' + item['markdown'],
                      '- Markdown SHA-256: ' + item['markdown_sha256'], ''])
    lines.append('Case Markdown lists contract hashes. A Markdown contract wraps the exact JSON payload; extract its fenced payload with the trailing newline before checking its hash.')
    files['index.md'] = ('\n'.join(lines) + '\n').encode()
    if max(len(files['index.json']), len(files['index.md'])) > BUDGETS['index.json']:
        raise ValueError('Discovery root manifest exceeds byte budget')
    return files


def build(root, check=False):
    root = Path(root)
    files = render(root)
    for relative, raw in files.items():
        path = root/BASE/relative
        if check:
            if not path.is_file() or path.read_bytes() != raw:
                raise ValueError('Stale agent discovery output: ' + relative)
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(raw)
    return {'files': len(files), 'first_read_bytes': len(files['methods.json']) + len(files['cases.json']),
            'root_manifest_bytes': len(files['index.json']),
            'largest_contract_bytes': max(len(raw) for p, raw in files.items() if p.startswith('contracts/'))}
