import unittest
from site_validation_scope import classify,pipeline_metadata_only,regular_diff_row,atlas_workflow_coordination_only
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


    def test_only_coordination_changes_preserve_the_scientific_workflow_envelope(self):
        from pathlib import Path
        source=(Path(__file__).resolve().parents[1]/'.github/workflows/atlas-depth-linux.yml').read_text()
        self.assertTrue(atlas_workflow_coordination_only(source,source.replace('timeout-minutes: 25','timeout-minutes: 24',1)))
        for changed in [source.replace('timeout-minutes: 45','timeout-minutes: 46'),
                        source.replace('numpy==2.0.2','numpy==2.1.0'),
                        source.replace("cron: '37 3 * * 1'","cron: '38 3 * * 1'"),
                        source.replace("ATLAS_DEPTH_REGISTRY_SHA256:","OTHER_REGISTRY_SHA256:"),
                        source+'\n  public-supplements:\n', 'unknown']:
            self.assertFalse(atlas_workflow_coordination_only(source,changed))

    def test_real_ci_planner_promotes_scientific_workflow_edits_to_full(self):
        import runpy,os,io,tempfile,subprocess
        from contextlib import redirect_stdout
        from pathlib import Path
        from unittest import mock
        root=Path(__file__).resolve().parents[1]
        scope=runpy.run_path(str(root/'scripts/plan-site-validation.py'))
        before=(root/'.github/workflows/atlas-depth-linux.yml').read_text()
        for change,expected in [(before.replace('timeout-minutes: 25','timeout-minutes: 24',1),'atlas'),
                                (before.replace('timeout-minutes: 45','timeout-minutes: 46'),'full')]:
            with self.subTest(expected=expected),tempfile.TemporaryDirectory() as directory:
                event=Path(directory)/'event.json';event.write_text(json.dumps({'before':'a'*40}))
                output=Path(directory)/'output'
                def git(*args):
                    if args[:2]==('diff','--name-only'):return '.github/workflows/atlas-depth-linux.yml\nscripts/wait-atlas-pages.py'
                    if args[:2]==('diff','--raw'):return ':100644 100644 aaaa bbbb M\t.github/workflows/atlas-depth-linux.yml\n:100644 100644 aaaa bbbb M\tscripts/wait-atlas-pages.py'
                    if args[0]=='show':return change if args[1].startswith('HEAD:') else before
                    raise AssertionError(args)
                with mock.patch.dict(os.environ,{'GITHUB_EVENT_PATH':str(event),'GITHUB_OUTPUT':str(output),
                                      'GITHUB_EVENT_NAME':'push','GITHUB_REF':'refs/heads/main'}), \
                     mock.patch.dict(scope['main'].__globals__,{'git':git,'find_reusable':lambda:''}), \
                     mock.patch.object(subprocess,'run',return_value=subprocess.CompletedProcess([],0)), \
                     redirect_stdout(io.StringIO()):
                    scope['main']()
                self.assertIn('scope='+expected+'\n',output.read_text())


if __name__=='__main__':unittest.main()


class XCardSearchScopeTests(unittest.TestCase):
    def test_unification_uses_atlas_only_and_unknown_science_stays_full(self):
        from site_validation_scope import classify_ci
        paths=['site.js','scripts/site-chrome.mjs','frontend/atlas/app.js','frontend/search/home-search.js','frontend/search/search.js','scripts/build-xcard-search.mjs','scripts/xcard-search.test.mjs','numerical-methods-atlas/xcard/entrypoints.mjs','numerical-methods-atlas/xcard/catalog/search.mjs','numerical-methods-atlas/xcard/catalog/search-index.json','numerical-methods-atlas/ja/read/bratu/index.html']
        self.assertEqual(classify_ci(paths),'atlas')
        self.assertEqual(classify_ci(paths+['numerical-methods-atlas/gallery/index.html','numerical-methods-atlas/learn/numerical-foundations/en/index.html']),'atlas')
        for other in ['code/example/inputs.json','frontend/solver.js','numerical-methods-atlas/unknown.js','numerical-methods-atlas/unknown/index.html','unreviewed/index.html']:
            self.assertEqual(classify_ci(paths+[other]),'full')


class XCardReceiptEfficiencyTests(unittest.TestCase):
    def test_atlas_source_changes_use_receipts_and_unknown_inputs_keep_full_generation(self):
        from site_validation_scope import classify_ci,requires_rebuild
        paths=['frontend/search/home-search.js','frontend/search/search.js']
        self.assertFalse(requires_rebuild(classify_ci(paths),paths))
        self.assertTrue(requires_rebuild('full',paths+['code/solver.py']))
        self.assertTrue(requires_rebuild('search',['frontend/search/genre-index.mjs']))
