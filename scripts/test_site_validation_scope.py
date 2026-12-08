import unittest
from site_validation_scope import classify,pipeline_metadata_only,regular_diff_row
import json


class SiteValidationScopeTests(unittest.TestCase):
    def test_existing_prepare_executable_is_preserved_but_mode_changes_stay_full(self):
        self.assertTrue(regular_diff_row(':100755 100755 aaaaaaa bbbbbbb M\tscripts/prepare-indexes.py'))
        for old,new,path in [('100644','100755','scripts/prepare-indexes.py'),
                             ('100755','100644','scripts/prepare-indexes.py'),
                             ('120000','120000','scripts/prepare-indexes.py'),
                             ('100755','100755','scripts/unknown.py')]:
            self.assertFalse(regular_diff_row(f':{old} {new} aaaaaaa bbbbbbb M\t{path}'))

    def test_policy_and_its_generated_genre_are_local(self):
        self.assertEqual(classify(['hpci-policy/comparison.json','hpci-policy/comparison-data.csv',
                                  'search/genres/hpci/receipt.json','search/genres/manifest.json']), 'policy')

    def test_search_core_has_its_own_full_search_checks(self):
        self.assertEqual(classify(['frontend/search/genre-index.mjs','scripts/genre_search.py']), 'search')
        self.assertEqual(classify(['scripts/atlas-search-methods.test.mjs',
            'scripts/genre-preservation.test.mjs','scripts/fixtures/genre-search-preservation.mjs',
            'scripts/fixtures/genre-search-extension-2026-12-08.json']), 'search')

    def test_science_and_unknown_paths_cannot_be_hidden_in_search_updates(self):
        for path in ['code/example/inputs.json','scripts/depth-sedov/core.py',
                     'catalog/atlas-methods.json','new.csv','.github/workflows/atlas-depth-linux.yml',
                     'hpci-policy/unreviewed.py','search/genres/hpci/../../inputs.json']:
            with self.subTest(path=path):
                self.assertEqual(classify(['hpci-policy/comparison.json',path]), 'full')

    def test_unknown_or_empty_comparison_stays_full(self):
        self.assertEqual(classify([]),'full')
        self.assertEqual(classify(['unknown']),'full')

    def test_pipeline_annotations_are_separate_from_executable_commands(self):
        before={'schema_version':1,'stages':[{'id':'search','runner':'python','script':'scripts/build-search.py','args':[]}]}
        after=json.loads(json.dumps(before));after['stages'][0]['outputs']=['search/genres/manifest.json']
        self.assertTrue(pipeline_metadata_only(json.dumps(before),json.dumps(after)))
        after['stages'][0]['script']='code/solver.py'
        self.assertFalse(pipeline_metadata_only(json.dumps(before),json.dumps(after)))
        self.assertFalse(pipeline_metadata_only('{}','{}'))


if __name__=='__main__':unittest.main()
