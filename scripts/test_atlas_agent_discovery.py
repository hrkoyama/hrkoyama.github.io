"""Guard lightweight routing, pinned execution and honest scope boundaries."""
from pathlib import Path
import copy
import json
import unittest
from atlas_agent_discovery import (render, encoded, sha, SOURCES, BUDGETS,
                                   reviewed_facets, local_url)

ROOT = Path(__file__).resolve().parents[1]


class AgentDiscoveryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.files = render(ROOT)
        cls.methods = json.loads(cls.files['methods.json'])['methods']
        cls.cases = json.loads(cls.files['cases.json'])['cases']
        cls.common = json.loads((ROOT/SOURCES['common']).read_text())
        cls.supplements = json.loads((ROOT/SOURCES['supplemental']).read_text())

    def test_every_identity_and_method_status_survives(self):
        source = json.loads((ROOT/SOURCES['methods']).read_text())['methods']
        self.assertEqual({x['id']: x['status'] for x in self.methods}, {x['id']: x['status'] for x in source})
        self.assertEqual({(x['kind'], x['id']) for x in self.cases},
                         {('common', x['id']) for x in self.common['examples']}
                         | {('supplemental', x['id']) for x in self.supplements['cases']})
        self.assertEqual(len(self.cases), len(self.common['examples']) + len(self.supplements['cases']))
        self.assertTrue(all('source_sha256' not in x and 'navigation_source_sha256' not in x for x in self.cases))

    def test_japanese_method_aliases_are_available_without_large_registry(self):
        data = json.loads(self.files['cases.json'])
        terms = data['method_terms']['amg']
        self.assertIn('代数', terms['name']['ja'])
        self.assertTrue(terms['aliases'])
        amg = next(x for x in data['cases'] if x['kind'] == 'supplemental' and x['id'] == 'sa-amg')
        self.assertIn('ポアソン', amg['keywords'])
        self.assertIn('poisson-laplace', data['equation_terms'])
        self.assertTrue(any(x['id'] == 'sa-amg' and 'amg' in x['method_ids'] for x in data['cases']))

    def test_payload_budgets_and_linked_contract_hashes(self):
        self.assertLessEqual(len(self.files['methods.json']) + len(self.files['cases.json']), BUDGETS['first_read'])
        for row in self.cases:
            path = row['contract'].split('/agent/discovery/', 1)[1]
            self.assertEqual(sha(self.files[path]), row['contract_sha256'])
            self.assertLessEqual(len(self.files[path]), BUDGETS['contract'])
            self.assertIn(path[:-5] + '.md', self.files)
            contract = json.loads(self.files[path])
            self.assertEqual((contract['kind'], contract['id']), (row['kind'], row['id']))
            self.assertTrue(any('not a fresh run' in text for text in contract['rules']))

    def test_markdown_preserves_states_and_exact_hashable_contract_payloads(self):
        self.assertIn(b'[planned]', self.files['methods.md'])
        self.assertIn(b'[saved-pass]', self.files['cases.md'])
        self.assertIn(self.cases[0]['contract_sha256'].encode(), self.files['cases.md'])
        self.assertIn(b'Markdown SHA-256', self.files['index.md'])
        for path, raw in self.files.items():
            if path.startswith('contracts/') and path.endswith('.md'):
                payload = raw.split(b'```json\n', 1)[1].split(b'```', 1)[0]
                self.assertEqual(payload, self.files[path[:-3] + '.json'])
        self.assertLessEqual(len(self.files['methods.md']), BUDGETS['methods.json'])
        self.assertLessEqual(len(self.files['cases.md']), BUDGETS['cases.json'])

    def test_common_acceptance_and_negative_controls_are_unchanged(self):
        for row in self.common['examples']:
            contract = json.loads(self.files['contracts/common/' + row['id'] + '.json'])
            for key in ['checks', 'expected_failures', 'inputs', 'commands', 'scope', 'boundaries']:
                self.assertEqual(contract[key], row[key], (row['id'], key))
            self.assertEqual(contract['release']['sha256'], row['release']['sha256'])

    def test_supplement_inputs_and_evaluators_bind_to_frozen_manifest(self):
        for row in self.supplements['cases']:
            contract = json.loads(self.files['contracts/supplemental/' + row['id'] + '.json'])
            manifest = json.loads((ROOT/local_url(row['release']['manifest'])).read_text())
            self.assertEqual(contract['inputs']['sha256'], manifest['files']['inputs.json'])
            self.assertEqual(set(contract['commands']['case_ids']), set(manifest['case_ids']))
            self.assertNotIn('--case', contract['commands']['run_argv'])
            self.assertEqual(contract['limits'], row['limits'])
            self.assertEqual(contract['acceptance']['description'], row['validation'])
            self.assertTrue(contract['acceptance']['frozen_tests'])
            for test in contract['acceptance']['frozen_tests']:
                name = test['url'][len(row['release']['base']):]
                self.assertEqual(test['sha256'], manifest['files'][name])
        amg = json.loads(self.files['contracts/supplemental/sa-amg.json'])
        self.assertIn('zero cycle budget', amg['acceptance']['description']['en'])
        self.assertIn('small residual alone', amg['limits']['en'])

    def test_saved_validation_state_is_explicit_and_not_a_fresh_run(self):
        by_key = {(x['kind'], x['id']): x for x in self.cases}
        for row in self.common['examples']:
            self.assertEqual(by_key['common', row['id']]['validation_state'], 'published-receipt')
        for row in self.supplements['cases']:
            passed = row['measured'].get('passed')
            expected = 'saved-pass' if passed is True else 'saved-fail' if passed is False else 'unknown'
            self.assertEqual(by_key['supplemental', row['id']]['validation_state'], expected)
        self.assertIn('original scientific study goals', json.loads(self.files['cases.json'])['validation_states']['saved-pass'])

    def test_only_explicitly_reviewed_cases_get_typed_facets(self):
        known = {(x['kind'], x['id']): x for x in self.cases if x['spatial_dimension'] is not None}
        self.assertEqual(set(known), {('common', 'bratu'), ('supplemental', 'sa-amg')})
        self.assertEqual(known['common', 'bratu']['spatial_dimension'], 1)
        self.assertEqual(known['supplemental', 'sa-amg']['spatial_dimension'], 2)
        self.assertEqual(known['supplemental', 'sa-amg']['governing_equation_ids'], ['poisson-laplace'])
        self.assertTrue(all(x['governing_equation_ids'] is None for x in self.cases if x['spatial_dimension'] is None))

    def test_changed_facet_evidence_and_wrong_dimensions_fail_closed(self):
        catalog = json.loads((ROOT/SOURCES['facets']).read_text())
        common = {x['id']: x for x in self.common['examples']}
        supplemental = {x['id']: x for x in self.supplements['cases']}
        equations = {x['id'] for x in json.loads((ROOT/SOURCES['equations']).read_text())['equations']}
        for mutate in [lambda x: x['cases'][0]['evidence'][0].update(sha256='0'*64),
                       lambda x: x['cases'][0].update(spatial_dimension=127),
                       lambda x: x['cases'][0].update(problem_id='poisson-2d-sine')]:
            bad = copy.deepcopy(catalog)
            mutate(bad)
            with self.assertRaises(ValueError):
                reviewed_facets(ROOT, bad, common, supplemental, equations)

    def test_routing_uses_small_first_reads_and_keeps_legacy_urls(self):
        manifest = json.loads((ROOT/'numerical-methods-atlas/agent/manifest.json').read_text())
        self.assertTrue(manifest['start']['discovery'].endswith('/discovery/index.json'))
        self.assertTrue(manifest['registries']['methods'].endswith('/methods/index.json'))
        for path in (ROOT/'numerical-methods-atlas/agent/tasks').glob('*.json'):
            task = json.loads(path.read_text())
            self.assertTrue(all('/agent/discovery/' in url for url in task['read']), path.name)
            self.assertIn('network_denial', task['retrieval_fallback'])


if __name__ == '__main__':
    unittest.main()
