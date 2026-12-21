"""Current CI scope: offline counterexamples, real Git trees, no science runs."""
import base64
import copy
import gzip
from contextlib import redirect_stdout
import hashlib
import importlib.util
import io
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest import mock

import atlas_science_scope as scope
from test_atlas_depth_scope import (FakeClient, BASE, TARGET, REPO, RUNS,
                                    PUBLIC_RUN, PUBLIC_JOBS, FAILURE_RUNS,
                                    run_record, job_record, public_run_record)


def blob_sha(raw):
    return hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()


def change(path, status='M', before=b'old', after=b'new', old_mode='100644', new_mode='100644'):
    return dict(filename=path, status=status,
                before_sha=blob_sha(before) if status!='A' else '0'*40,
                after_sha=blob_sha(after) if status!='D' else '0'*40,
                before_mode=old_mode if status!='A' else '000000',
                after_mode=new_mode if status!='D' else '000000')


class Snapshot:
    def __init__(self, rows=None):
        self.rows = rows if rows is not None else [change('README.md')]
        self.blobs = {}
        self.calls = []

    def changes(self, before, after):
        self.calls.append(('changes',before,after))
        if isinstance(self.rows, Exception):
            raise self.rows
        return copy.deepcopy(self.rows)

    def blob(self, revision, path):
        self.calls.append(('blob',revision,path))
        return self.blobs.get((revision,path),b'{}')


class ScienceSelectionTests(unittest.TestCase):
    def setUp(self):
        self.client = FakeClient()
        self.snapshot = Snapshot()
        self.event = {'workflow_run':public_run_record()}

    def choose(self, **kwargs):
        return scope.plan(kwargs.pop('event_name','workflow_run'), self.event,
                          TARGET,'refs/heads/main',REPO,'10000',self.client,
                          snapshot=self.snapshot,**kwargs)

    def test_documentation_uses_exact_full_baseline_and_complete_git_diff(self):
        r=self.choose()
        self.assertEqual(r['mode'],'not-required');self.assertFalse(r['run_full'])
        self.assertEqual(r['baseline']['sha'],BASE)
        self.assertTrue(r['public_site_check']['all_three_jobs_succeeded'])
        self.assertEqual(self.snapshot.calls[0],('changes',BASE,TARGET))
        self.assertFalse(any(isinstance(c,str) and c.startswith('/compare/') for c in self.client.calls))
        self.assertFalse(r['numerical_execution_performed_by_planner'])
        self.assertNotEqual(r['science_execution'],'not-rerun-reused-proof')

    def test_genre_and_policy_files_do_not_schedule_unrelated_science(self):
        paths=['hpci-policy/comparison.json','hpci-policy/comparison-data.csv',
               'hpci-policy/comparison-render.mjs','frontend/search/genre-index.mjs',
               'scripts/genre_search.py','scripts/site_generation_scope.py',
               'search/genres/manifest.json','search/genres/hpci/receipt.json',
               'search/genres/hpci/documents.'+'a'*64+'.json.gz']
        self.snapshot.rows=[change(path)for path in paths]
        self.assertEqual(self.choose()['mode'],'not-required')
        for path in ['code/case/inputs.json','code/case/solver.py','hpci-policy/unknown.csv',
                     'search/genres/hpci/unreviewed.py','catalog/unknown.json']:
            self.snapshot.rows=[change(p)for p in paths]+[change(path)]
            self.assertEqual(self.choose()['mode'],'full',path)

    def test_agent_routing_documents_keep_numerical_changes_in_full_scope(self):
        paths=['numerical-methods-atlas/agent/bootstrap.txt',
               'numerical-methods-atlas/agent/manifest.json',
               'numerical-methods-atlas/agent/tasks/reproduce-example.json',
               'scripts/atlas-agent-bootstrap.test.mjs']
        self.snapshot.rows=[change(path) for path in paths]
        self.assertEqual(self.choose()['mode'],'not-required')
        for path in ['code/case/solver.py','code/case/inputs.json',
                     'numerical-methods-atlas/agent/solver.py',
                     'numerical-methods-atlas/agent/tasks/unreviewed.json']:
            self.snapshot.rows=[change(p) for p in paths]+[change(path)]
            self.assertEqual(self.choose()['mode'],'full',path)
        for path in paths[1:3]:
            self.snapshot.rows=[change(path)]
            self.snapshot.blobs[(BASE,path)]=b'{}'
            self.snapshot.blobs[(TARGET,path)]=b'{"html":"<script>changed()</script>"}'
            self.assertEqual(self.choose()['mode'],'full',path)

    def test_readonly_agent_copy_version_does_not_hide_other_input_changes(self):
        path='numerical-methods-atlas/agent/index.html'
        for label in ['AIへ渡すbootstrap','Bootstrap to give an AI agent']:
            before=('<main><textarea readonly aria-label="'+label+'">'
                    'NaN AGENT BOOTSTRAP 0.1.0\nRead the pinned manifest.</textarea></main>').encode()
            after=before.replace(b'0.1.0',b'0.2.0')
            self.snapshot.rows=[change(path)]
            self.snapshot.blobs[(BASE,path)]=before
            self.snapshot.blobs[(TARGET,path)]=after
            self.assertEqual(self.choose()['mode'],'not-required')
            for changed in [after.replace(b' readonly',b''),
                            after.replace(b'Read the pinned manifest.',b'Run another solver.'),
                            after.replace(b'</main>',b'<script>changed()</script></main>'),
                            after.replace(b'</main>',b'<input value="2"></main>')]:
                self.snapshot.blobs[(TARGET,path)]=changed
                self.assertEqual(self.choose()['mode'],'full')
            other='numerical-methods-atlas/agent/other.html'
            self.snapshot.rows=[change(other)]
            self.snapshot.blobs[(BASE,other)]=before
            self.snapshot.blobs[(TARGET,other)]=after
            self.assertEqual(self.choose()['mode'],'full')

    def test_published_agent_chrome_repair_is_exactly_bound(self):
        fixture=json.loads((Path(__file__).parent/'fixtures/atlas-agent-chrome-scope-2026-12-11.json').read_text())
        raw={side:gzip.decompress(base64.b64decode(fixture[side]['html_gzip_base64']))
             for side in ['before','after']}
        for side in raw:
            self.assertEqual(blob_sha(raw[side]),fixture[side]['git_blob'])
        path=fixture['path'];self.snapshot.rows=[change(path)]
        self.snapshot.blobs[(BASE,path)]=raw['before']
        after=raw['after'].replace(b'NaN AGENT BOOTSTRAP 0.1.0',b'NaN AGENT BOOTSTRAP 0.2.0')
        self.snapshot.blobs[(TARGET,path)]=after
        self.assertEqual(self.choose()['mode'],'not-required')
        for changed in [after+b'<script>changed()</script>',
                        after+b'<input value="2">',
                        after.replace(b'data-site-search-input',b'data-other-search-input')]:
            self.snapshot.blobs[(TARGET,path)]=changed
            self.assertEqual(self.choose()['mode'],'full')

    def test_prepare_keeps_its_existing_executable_mode_only(self):
        self.snapshot.rows=[change('scripts/prepare-indexes.py',old_mode='100755',new_mode='100755')]
        self.assertEqual(self.choose()['mode'],'not-required')
        for old,new in [('100755','100644'),('100644','100755'),('120000','120000')]:
            self.snapshot.rows=[change('scripts/prepare-indexes.py',old_mode=old,new_mode=new)]
            self.assertEqual(self.choose()['mode'],'full')

    def test_pipeline_metadata_cannot_hide_a_changed_build_command(self):
        path='catalog/site-build-pipeline.json'
        before={'stages':[{'id':'render','runner':'python','script':'scripts/render.py','args':[],'depends_on':[]}]}
        after=copy.deepcopy(before);after['stages'][0]['outputs']=['search/genres/manifest.json']
        self.snapshot.rows=[change(path)]
        self.snapshot.blobs[(BASE,path)]=json.dumps(before).encode()
        self.snapshot.blobs[(TARGET,path)]=json.dumps(after).encode()
        self.assertEqual(self.choose()['mode'],'not-required')
        after['stages'][0]['script']='code/case/solver.py'
        self.snapshot.blobs[(TARGET,path)]=json.dumps(after).encode()
        self.assertEqual(self.choose()['mode'],'full')

    def test_planning_job_is_additional_and_must_succeed(self):
        value=self.client.responses[PUBLIC_JOBS]
        job=copy.deepcopy(value['jobs'][0]);job.update(id=99999,name='plan',steps=[])
        value['jobs'].append(job);value['total_count']=4
        self.assertEqual(self.choose()['mode'],'not-required')
        value['jobs'][-1]['conclusion']='failure'
        self.assertEqual(self.choose()['mode'],'blocked')

    def test_only_the_pinned_decorative_home_image_is_documentation(self):
        path = "assets/home/owl-engraving.png"
        raw = (Path(__file__).resolve().parents[1] / path).read_bytes()
        approved = scope.DECORATIVE_HOME_IMAGES[path]
        self.assertEqual(blob_sha(raw), approved)
        row = change(path, "A", after=raw)
        self.snapshot.rows = [row]
        self.assertEqual(self.choose()["mode"], "not-required")
        # An altered file or a neighboring image must not inherit the exception.
        self.snapshot.rows = [change(path, "A", after=raw + b"changed")]
        self.assertEqual(self.choose()["mode"], "full")
        self.snapshot.rows = [change("assets/home/other.png", "A", after=raw)]
        self.assertEqual(self.choose()["mode"], "full")
        # Even the approved artwork cannot hide a simultaneous solver change.
        self.snapshot.rows = [row, change("code/case/solver.py")]
        self.assertEqual(self.choose()["mode"], "full")
        self.snapshot.rows = [{**row, "after_mode": "120000"}]
        self.assertEqual(self.choose()["mode"], "full")

    def test_links_numbers_formulas_and_new_reading_are_documentation(self):
        for path in ['README.md','MAINTENANCE.md','docs/new-chapter.md',
                     'catalog/atlas-methods.json','catalog/atlas-detailed-reading.json',
                     'catalog/atlas-reading-index.json','catalog/atlas-equations.json']:
            with self.subTest(path=path):
                self.snapshot.rows=[change(path)]
                self.snapshot.blobs[(BASE,path)]=json.dumps({'html':'<p>x=1 <a href="/old/">old</a></p>'}).encode()
                self.snapshot.blobs[(TARGET,path)]=json.dumps({'new':{'ja':'<p>x=2 <a href="/new/">new</a></p>'},'formula':r'\partial_t u=0'}).encode()
                self.assertEqual(self.choose()['mode'],'not-required')
        self.snapshot.rows=[change('catalog/atlas-detailed-reading.json','A')]
        self.assertEqual(self.choose()['mode'],'not-required')

    def test_over_300_files_and_a_late_scientific_change(self):
        self.snapshot.rows=[change(f'numerical-methods-atlas/ja/read/chapter-{i}/index.html') for i in range(800)]
        self.assertEqual(self.choose()['comparison']['files'],800)
        self.assertEqual(self.choose()['mode'],'not-required')
        self.snapshot.rows.append(change('code/validated-examples/edition/model/acceptance.json'))
        r=self.choose();self.assertEqual(r['mode'],'full');self.assertTrue(r['run_full'])
        self.assertEqual(r['comparison']['files'],801)

    def test_editorial_math_pass_skips_science_but_never_hides_numeric_changes(self):
        editorial=['catalog/atlas-method-explanations.json',
                   'scripts/atlas_method_explanations.py',
                   'scripts/test_atlas_method_explanations.py',
                   'scripts/atlas-method-explanations.test.mjs',
                   'scripts/fixtures/atlas-method-explanations-projection.mjs',
                   'scripts/fixtures/atlas-method-explanations-2026-12-05.json']
        self.snapshot.rows=[change(path,'A') for path in editorial]
        result=self.choose()
        self.assertEqual(result['mode'],'not-required')
        self.assertFalse(result['numerical_execution_performed_by_planner'])
        for path in ['code/case/solver.py','code/case/inputs.json','code/case/acceptance.json']:
            with self.subTest(path=path):
                self.snapshot.rows=[change(p,'A') for p in editorial]+[change(path)]
                self.assertEqual(self.choose()['mode'],'full')

    def test_search_budget_and_browser_measurements_never_hide_scientific_changes(self):
        paths=['search/budgets.json','performance/atlas-search.spec.mjs',
               'playwright.search-performance.config.mjs','.github/workflows/atlas-search-quality.yml',
               'scripts/summarize-search-performance.mjs','scripts/search-performance.test.mjs']
        self.snapshot.rows=[change(p) for p in paths]
        self.assertEqual(self.choose()['mode'],'not-required')
        for path in ['code/case/solver.py','code/case/inputs.json','code/case/acceptance.json',
                     'performance/unknown-input.json','.github/workflows/unknown.yml']:
            with self.subTest(path=path):
                self.snapshot.rows=[change(p) for p in paths]+[change(path)]
                self.assertEqual(self.choose()['mode'],'full')

    def test_generated_reading_method_resources_and_search_outputs(self):
        paths=['guide/index.json','guide/packs/all.md','sitemap.xml','search/index.json',
               'search/details/'+'a'*64+'.json','search/detail-references.json',
               'numerical-methods-atlas/en/read/new/resources.json',
               'numerical-methods-atlas/ja/read/index.html',
               'numerical-methods-atlas/methods/dg/index.md',
               'numerical-methods-atlas/validation/index.json',
               'numerical-methods-atlas/code-and-data/examples/advection/index.html']
        self.snapshot.rows=[change(p,'A')for p in paths]
        self.assertEqual(self.choose()['mode'],'not-required')

    def test_selective_search_assets_remain_separate_from_numerical_execution(self):
        paths=['scripts/build-paged-search.mjs','scripts/paged_search.py','scripts/paged-search.test.mjs',
               'scripts/general-search-queries.mjs','scripts/general-search-audit.test.mjs','scripts/summarize-general-search.mjs',
               'scripts/general-query-assertions.mjs','scripts/general-query-atlas.test.mjs','scripts/general-query-site.test.mjs',
               'frontend/search/paged-index.mjs','frontend/search/paged-routing.mjs',
               'search/paged-index.mjs','search/paged-routing.mjs','search/atlas-paged-index.json','search/paged-index.json',
               'performance/general-search.spec.mjs','playwright.general-search-performance.config.mjs',
               'scripts/fixtures/general-search-extension-2026-12-06.json','scripts/fixtures/general-search-preservation.mjs',
               'scripts/build-query-shards.mjs','scripts/partitioned_search.py',
               'scripts/build-method-search.mjs','scripts/method-search-queries.mjs',
               'scripts/method-query-search.test.mjs','scripts/method-search-audit.mjs',
               'scripts/method-query-assertions.mjs','scripts/method-query-atlas.test.mjs',
               'scripts/method-query-site.test.mjs','scripts/atlas-search-methods.test.mjs',
               'scripts/fixtures/search-dom.mjs',
               'scripts/method-search-audit.test.mjs','scripts/plan-method-search-audit.mjs',
               'scripts/summarize-method-search.mjs','scripts/wait-method-search.py',
               'scripts/search-index-assets.mjs','performance/method-identities.spec.mjs',
               'playwright.method-search-performance.config.mjs',
               'scripts/fixtures/method-query-preservation.mjs',
               'scripts/fixtures/method-query-extension-2026-12-06.json',
               'search/method-query-names.mjs','search/atlas-method-routes.json','search/method-routes.json',
               'search/atlas-method-checks.json','search/method-checks.json',
               'scripts/search-assets.test.mjs','scripts/atlas-compact-codec.test.mjs',
               'scripts/atlas-search-inventory.test.mjs','scripts/atlas-discovery-search.test.mjs','scripts/atlas-search-navigation.test.mjs',
               'scripts/atlas-priority1.test.mjs',
               'scripts/fixtures/search-method-latency-preservation.mjs',
               'scripts/fixtures/search-method-latency-extension-2026-12-05.json',
               'scripts/partitioned-search.test.mjs','scripts/build-search.py','scripts/search_assets.py',
               'scripts/wait-search-publication.py','frontend/search/engine.mjs',
               'frontend/search/partitioned-index.mjs','frontend/search/partition-routing.mjs',
               'search/partition-routing.mjs','frontend/search/home-search.js',
               'frontend/search/search.js','search/partitioned-index.mjs','search/engine.mjs',
               'search/search.js','search/atlas-route-index.json','search/route-index.json',
               'search/terms/'+'a'*64+'.json']
        self.snapshot.rows=[change(p,'A') for p in paths]
        self.assertEqual(self.choose()['mode'],'not-required')
        for path in ['code/case/solver.py','code/case/inputs.json','code/case/tolerances.json',
                     'search/terms/unknown-input.json','frontend/search/numerical-input.json']:
            with self.subTest(path=path):
                self.snapshot.rows=[change(p,'A') for p in paths]+[change(path)]
                self.assertEqual(self.choose()['mode'],'full')

    def test_every_scientific_source_input_tolerance_reference_and_verifier_stays_full(self):
        paths=['code/case/solver.py','code/case/inputs.json','code/case/acceptance.json',
               'code/case/tests/test_solver.py','code/case/reference.csv','code/case/README.md',
               'code/case/source-manifest.json','downloads/case.zip','catalog/atlas-depth-expansion.json',
               'catalog/atlas-registration.json','numerical-methods-atlas/validation/releases.json',
               'scripts/verify-depth-public.py','scripts/templates/verify-depth-public.py.tmpl',
               'scripts/build-atlas-depth-public.py','requirements.txt','environment.yml',
               'frontend/numerical-solver.js','tests/new-tolerance.json','.github/workflows/another.yml']
        for path in paths:
            for status in ['M','A','D']:
                with self.subTest(path=path,status=status):
                    self.snapshot.rows=[change('docs/update.md'),change(path,status)]
                    self.assertEqual(self.choose()['mode'],'full')

    def test_unknown_paths_are_not_documentation_by_extension(self):
        for path in ['unknown.json','catalog/unknown.json','scripts/new-helper.py','docs/inputs.json','docs/inputs.txt',
                     'numerical-methods-atlas/validation/model/results/result.json']:
            self.snapshot.rows=[change(path)]
            self.assertEqual(self.choose()['mode'],'full',path)

    def test_symlinks_executable_modes_and_renamed_science_are_not_hidden(self):
        for mode in ['120000','160000','100755']:
            self.snapshot.rows=[change('docs/example.md',new_mode=mode)]
            self.assertEqual(self.choose()['mode'],'full')
        self.snapshot.rows=[change('code/solver.py','D'),change('docs/solver.md','A')]
        self.assertEqual(self.choose()['mode'],'full')
        self.snapshot.rows=[change('docs/old.md','D'),change('docs/new.md','A')]
        self.assertEqual(self.choose()['mode'],'not-required')

    def test_executable_html_is_not_disguised_as_a_reading_change(self):
        path='catalog/atlas-detailed-reading.json';self.snapshot.rows=[change(path)]
        for html in ['<script>u+=1</script>','<p onclick="solve()">text</p>',
                     '<a href="javascript:solve()">link</a>','<iframe src="/solver/"></iframe>']:
            self.snapshot.blobs[(TARGET,path)]=json.dumps({'html':html}).encode()
            self.assertEqual(self.choose()['mode'],'full',html)
        self.snapshot.blobs[(TARGET,path)]=json.dumps({'html':'<pre><code>x=2</code></pre><math>x=3</math>'}).encode()
        self.assertEqual(self.choose()['mode'],'not-required')

    def test_live_html_input_values_and_data_parameters_are_preserved(self):
        path='using/index.html';self.snapshot.rows=[change(path)]
        for html in ['<input value="2">','<div data-tolerance="1e-3"></div>',
                     '<script>solve(2)</script>','<button onclick="solve(2)">run</button>',
                     '<textarea>1e-3</textarea>','<option>2</option>',
                     '<script type="application/json">{"tolerance":0.1}</script>']:
            self.snapshot.blobs[(TARGET,path)]=html.encode()
            self.assertEqual(self.choose()['mode'],'full')
        self.snapshot.blobs[(BASE,path)]=b'<a href="/old/">x=1</a>'
        self.snapshot.blobs[(TARGET,path)]=b'<a href="/new/">x=2</a>'
        self.assertEqual(self.choose()['mode'],'not-required')

    def test_only_exact_search_metadata_slots_may_change_with_the_indexes(self):
        path='search/index.html';self.snapshot.rows=[change(path),change('search/query-index.json')]
        self.snapshot.blobs[(BASE,path)]=b'<main data-search-index="/search/query-index.json?v=aaaaaaaaaaaa" data-search-count="10"></main>'
        self.snapshot.blobs[(TARGET,path)]=b'<main data-search-index="/search/query-index.json?v=bbbbbbbbbbbb" data-search-count="11"></main>'
        self.assertEqual(self.choose()['mode'],'not-required')
        self.snapshot.blobs[(TARGET,path)]=b'<main data-search-index="/numeric-inputs.json" data-search-count="11"></main>'
        self.assertEqual(self.choose()['mode'],'full')

    def workflow(self):
        return b'name: Linux\non: [workflow_dispatch]\npermissions:\n  contents: read\njobs:\n  classify-changes:\n    run: select-v1\n  public-supplements:\n    runs-on: ubuntu-24.04\n    timeout-minutes: 45\n    env:\n      PIN: frozen\n    steps:\n      - run: python verify.py --limit 240\n'

    def test_selector_only_workflow_change_does_not_execute_science(self):
        path=scope.WORKFLOW_PATH;old=self.workflow();self.snapshot.rows=[change(path),change('scripts/atlas_science_scope.py','A')]
        self.snapshot.blobs[(BASE,path)]=old
        self.snapshot.blobs[(TARGET,path)]=old.replace(b'select-v1',b'select-v2')
        self.assertEqual(self.choose()['mode'],'not-required')
        old=old.replace(b'    runs-on:',b"    if: >-\n      needs.classify-changes.outputs.run_full != 'false' &&\n      true\n    runs-on:")
        self.snapshot.blobs[(BASE,path)]=old
        self.snapshot.blobs[(TARGET,path)]=old.replace(b"run_full != 'false'",b"run_full == 'true'")
        self.assertEqual(self.choose()['mode'],'not-required')
        for before,after in [(b'--limit 240',b'--limit 241'),(b'PIN: frozen',b'PIN: changed'),
                             (b'ubuntu-24.04',b'ubuntu-26.04'),(b'contents: read',b'contents: write')]:
            self.snapshot.blobs[(TARGET,path)]=old.replace(before,after)
            self.assertEqual(self.choose()['mode'],'full')

    def failed_history(self):
        failed=run_record(200,TARGET,'failure','2026-12-04T12:00:00Z')
        self.client.responses[RUNS]={'total_count':2,'workflow_runs':[failed,run_record()]}
        self.client.responses[FAILURE_RUNS['failure']]={'total_count':1,'workflow_runs':[failed]}
        self.client.responses['/actions/runs/200/attempts/1/jobs?per_page=100']={
            'total_count':1,'jobs':[job_record(2000,'failure',200,TARGET)]}

    def test_previous_failure_is_reported_without_forcing_unchanged_science(self):
        self.failed_history();r=self.choose()
        self.assertEqual(r['mode'],'not-required')
        self.assertEqual(r['previous_science_failures'][0]['run_id'],200)
        self.assertEqual(r['previous_science_failures'][0]['conclusion'],'failure')
        self.assertEqual(r['baseline']['sha'],BASE)
        self.snapshot.rows=[change('code/model/inputs.json')]
        self.assertEqual(self.choose()['mode'],'full')

    def test_retry_of_documentation_does_not_turn_into_a_numerical_run(self):
        self.assertEqual(self.choose(run_attempt=2)['mode'],'not-required')
        self.snapshot.rows=[change('code/model/solver.py')]
        self.assertEqual(self.choose(run_attempt=2)['mode'],'full')

    def test_manual_and_weekly_full_execution_is_retained(self):
        for event in ['workflow_dispatch','schedule']:
            self.assertEqual(self.choose(event_name=event)['mode'],'full')
        self.assertEqual(self.client.calls,[])

    def test_unavailable_proof_blocks_without_starting_calculation(self):
        for error in [scope.ScopeError('incomplete-git-diff'),RuntimeError('private-token-do-not-log')]:
            self.snapshot.rows=error;r=self.choose()
            self.assertEqual(r['mode'],'blocked');self.assertFalse(r['run_full'])
            self.assertNotIn('private-token',json.dumps(r))
        self.snapshot.rows=[];self.client.responses[RUNS]=RuntimeError('private-token')
        self.assertEqual(self.choose()['mode'],'blocked')

    def test_successful_same_sha_site_checks_are_required(self):
        self.client.responses[PUBLIC_JOBS]['jobs'][0]['steps'][0]['conclusion']='failure'
        r=self.choose();self.assertEqual(r['mode'],'blocked');self.assertFalse(r['run_full'])
        self.client=FakeClient();self.client.responses[PUBLIC_RUN]['head_sha']=BASE
        self.assertEqual(self.choose()['mode'],'blocked')

    def test_untrusted_or_superseded_target_is_an_error(self):
        self.client.responses['/git/ref/heads/main']={'object':{'sha':BASE}}
        with self.assertRaises(scope.InvalidEvent):self.choose()
        for value in [None,0,-1,True,'2']:
            with self.assertRaises(scope.InvalidEvent):self.choose(run_attempt=value)

    def test_cli_uses_current_policy_and_blocks_errors_without_science(self):
        spec=importlib.util.spec_from_file_location('current_scope_cli',Path(__file__).with_name('plan-atlas-depth-ci.py'))
        cli=importlib.util.module_from_spec(spec);spec.loader.exec_module(cli)
        self.assertIs(cli.plan,scope.plan)
        for rows,mode,code in [([change('docs/new.md')],'not-required',0),
                               ([change('code/inputs.json')],'full',0),
                               (scope.ScopeError('git-comparison-failed'),'blocked',1)]:
            self.snapshot.rows=rows
            with tempfile.TemporaryDirectory() as temporary:
                root=Path(temporary);(root/'event.json').write_text(json.dumps(self.event))
                env=dict(GITHUB_EVENT_NAME='workflow_run',GITHUB_EVENT_PATH=str(root/'event.json'),
                         GITHUB_SHA=TARGET,GITHUB_REF='refs/heads/main',GITHUB_REPOSITORY=REPO,
                         GITHUB_RUN_ID='10000',GITHUB_RUN_ATTEMPT='1',GITHUB_TOKEN='private')
                with mock.patch.dict(os.environ,env,clear=True),mock.patch.object(cli,'Client',return_value=self.client),\
                     mock.patch.object(scope,'GitSnapshot',return_value=self.snapshot),\
                     mock.patch.object(sys,'argv',['plan-atlas-depth-ci.py','--output',str(root/'report.json'),'--github-output',str(root/'output')]),redirect_stdout(io.StringIO()):
                    self.assertEqual(cli.main(),code)
                self.assertEqual(json.loads((root/'report.json').read_text())['mode'],mode)
                self.assertIn('run_full='+str(mode=='full').lower(),(root/'output').read_text())


class AuxiliaryScopeTests(unittest.TestCase):
    def setUp(self):
        self.client=FakeClient();self.snapshot=Snapshot()
        self.event={'repository':{'full_name':REPO},'ref':'refs/heads/codex/test','before':BASE,'after':TARGET}

    def choose(self, **kwargs):
        return scope.auxiliary_plan(kwargs.pop('scope','push'),kwargs.pop('event_name','push'),self.event,
            TARGET,self.event.get('ref','refs/heads/main'),REPO,'10000',self.client,snapshot=self.snapshot,**kwargs)

    def test_push_range_includes_every_commit_and_more_than_300_paths(self):
        self.snapshot.rows=[change(f'docs/{i}.md')for i in range(801)]
        self.assertEqual(self.choose()['mode'],'not-required')
        self.assertEqual(self.snapshot.calls[-1],('changes',BASE,TARGET))
        for path in ['code/numerical-foundations/inputs.json','code/rkdg2d/tolerance.json','scripts/verify-rkdg-agent-kit-public.py']:
            self.snapshot.rows.append(change(path))
            self.assertTrue(self.choose()['run_full'])
            self.snapshot.rows.pop()

    def test_new_branch_uses_immutable_main_and_invalid_push_blocks(self):
        self.event['before']='0'*40
        self.assertEqual(self.choose()['mode'],'not-required')
        self.assertEqual(self.snapshot.calls[-1],('changes',TARGET,TARGET))
        self.event['after']=BASE
        self.assertEqual(self.choose()['mode'],'blocked')

    def test_unavailable_push_diff_blocks_without_science(self):
        self.snapshot.rows=scope.ScopeError('missing-diff')
        r=self.choose();self.assertEqual(r['mode'],'blocked');self.assertFalse(r['run_full'])

    def upstream(self, conclusion='skipped', gate='success'):
        self.event={'workflow_run':{'id':700,'run_attempt':2,'head_branch':'main','head_sha':TARGET,'head_repository':{'full_name':REPO}}}
        self.client.responses['/actions/runs/700']={'id':700,'head_sha':TARGET,'head_branch':'main',
            'head_repository':{'full_name':REPO},'path':scope.WORKFLOW_PATH,'status':'completed','run_attempt':2}
        self.client.responses['/actions/runs/700/attempts/2/jobs?per_page=100']={'total_count':2,'jobs':[
            {'name':'classify-changes','run_id':700,'head_sha':TARGET,'conclusion':gate},
            {'name':'public-supplements','run_id':700,'head_sha':TARGET,'conclusion':conclusion}]}
        return self.choose(scope='upstream-atlas',event_name='workflow_run')

    def test_public_course_skips_when_atlas_science_skips(self):
        r=self.upstream();self.assertEqual(r['mode'],'not-required');self.assertFalse(r['run_full'])
        self.assertFalse(self.snapshot.calls)

    def test_public_course_keeps_full_even_when_required_atlas_science_failed(self):
        for conclusion in ['success','failure','timed_out']:
            self.assertTrue(self.upstream(conclusion)['run_full'])

    def test_untrusted_missing_or_failed_upstream_blocks(self):
        self.assertEqual(self.upstream(gate='failure')['mode'],'blocked')
        self.assertEqual(self.upstream('cancelled')['mode'],'blocked')
        self.upstream()
        self.client.responses['/actions/runs/700']['head_repository']={'full_name':'other/repo'}
        self.assertEqual(self.choose(scope='upstream-atlas',event_name='workflow_run')['mode'],'blocked')
        self.upstream();self.event['workflow_run']['run_attempt']=1
        self.assertEqual(self.choose(scope='upstream-atlas',event_name='workflow_run')['mode'],'blocked')

    def test_manual_auxiliary_execution_remains_full(self):
        self.assertTrue(self.choose(event_name='workflow_dispatch')['run_full'])

    def test_all_scientific_workflows_only_exempt_independent_selection(self):
        root=Path(__file__).resolve().parents[1]
        for path,job in scope.WORKFLOW_JOBS.items():
            current=(root/path).read_bytes()
            self.assertEqual(scope.documentation_kind(path),'workflow-selector')
            self.assertEqual(scope.scientific_workflow(current,path),scope.scientific_workflow(current.replace(b'Decide whether scientific execution is required',b'New selector label'),path))
            self.assertNotEqual(scope.scientific_workflow(current,path),scope.scientific_workflow(current.replace(b'ubuntu-24.04',b'ubuntu-26.04'),path))
            self.assertIn(b"needs.classify-changes.outputs.run_full == 'true'",current)

    def test_course_prose_and_pdf_do_not_become_numerical_inputs(self):
        for path in ['catalog/atlas-foundations-course.en.json','numerical-methods-atlas/learn/numerical-foundations/en/2026-11-24/book.pdf']:
            self.snapshot.rows=[change(path)]
            self.assertEqual(self.choose()['mode'],'not-required')

    def test_rkdg_selector_reconstructs_every_frozen_workflow_byte(self):
        raw=(Path(__file__).resolve().parents[1]/'.github/workflows/rkdg-agent-kit-linux.yml').read_text()
        def original(text):
            start=text.index('\n  classify-changes:');end=text.index('\n  downloaded-kit:')
            return (text[:start]+text[end:]).replace('\n    needs: classify-changes','').replace("needs.classify-changes.outputs.run_full == 'true' && ",'').encode()
        expected='c9d58f78a9d3bdc483e9ce95cc30b1a9290350ca500f9744133395e93deca3f6'
        self.assertEqual(hashlib.sha256(original(raw)).hexdigest(),expected)
        self.assertNotEqual(hashlib.sha256(original(raw.replace('numpy==2.0.2','numpy==2.0.3'))).hexdigest(),expected)

    def test_auxiliary_cli_uses_push_policy(self):
        spec=importlib.util.spec_from_file_location('aux_scope_cli',Path(__file__).with_name('plan-atlas-depth-ci.py'))
        cli=importlib.util.module_from_spec(spec);spec.loader.exec_module(cli)
        with tempfile.TemporaryDirectory()as temporary:
            root=Path(temporary);(root/'event.json').write_text(json.dumps(self.event))
            env=dict(GITHUB_EVENT_NAME='push',GITHUB_EVENT_PATH=str(root/'event.json'),GITHUB_SHA=TARGET,
                     GITHUB_REF=self.event['ref'],GITHUB_REPOSITORY=REPO,GITHUB_RUN_ID='10000',GITHUB_RUN_ATTEMPT='1',GITHUB_TOKEN='private')
            with mock.patch.dict(os.environ,env,clear=True),mock.patch.object(cli,'Client',return_value=self.client),\
                 mock.patch.object(scope,'GitSnapshot',return_value=self.snapshot),\
                 mock.patch.object(sys,'argv',['plan-atlas-depth-ci.py','--scope','push','--output',str(root/'report.json')]),redirect_stdout(io.StringIO()):
                self.assertEqual(cli.main(),0)
            self.assertEqual(json.loads((root/'report.json').read_text())['mode'],'not-required')


class RealGitSnapshotTests(unittest.TestCase):
    def git(self,root,*args):
        return subprocess.check_output(['git',*args],cwd=root,stderr=subprocess.PIPE).decode().strip()

    def test_real_tree_diff_has_no_300_file_limit_and_reads_no_worktree(self):
        with tempfile.TemporaryDirectory() as temporary:
            root=Path(temporary);self.git(root,'init','-q');self.git(root,'config','user.name','Scope test')
            self.git(root,'config','user.email','scope@example.invalid');self.git(root,'config','core.hooksPath','/dev/null')
            (root/'docs').mkdir();(root/'docs/base.md').write_text('base')
            self.git(root,'add','.');self.git(root,'commit','-qm','base');before=self.git(root,'rev-parse','HEAD')
            for i in range(701):(root/f'docs/{i}.md').write_text(str(i))
            (root/'code').mkdir();(root/'code/inputs.json').write_text('{"tolerance":1e-8}')
            self.git(root,'add','.');self.git(root,'commit','-qm','many docs plus science');after=self.git(root,'rev-parse','HEAD')
            (root/'code/inputs.json').write_text('dirty worktree ignored')
            snapshot=scope.GitSnapshot(root);rows=snapshot.changes(before,after)
            self.assertEqual(len(rows),702)
            self.assertEqual(sum(scope.documentation_kind(r['filename']) is None for r in rows),1)
            self.assertEqual(snapshot.blob(after,'code/inputs.json'),b'{"tolerance":1e-8}')
            self.assertEqual(self.git(root,'status','--porcelain'),'M code/inputs.json')

    def test_fetch_is_metadata_only_and_never_checks_out_or_runs_sources(self):
        snapshot=scope.GitSnapshot('.')
        responses=[subprocess.CompletedProcess([],1,b'',b''),subprocess.CompletedProcess([],0,b'',b''),
                   subprocess.CompletedProcess([],0,b'commit\n',b'')]
        with mock.patch.object(snapshot,'git',side_effect=responses)as git:
            snapshot.ensure(BASE)
        args=git.call_args_list[1].args
        self.assertIn('--filter=blob:none',args);self.assertIn('--depth=1',args)
        self.assertIn('https://github.com/'+REPO+'.git',args)
        self.assertFalse(any('checkout' in c.args for c in git.call_args_list))

    def test_incomplete_ambiguous_or_unsafe_git_output_is_rejected(self):
        snapshot=scope.GitSnapshot('.')
        prefix=b':100644 100644 '+b'a'*40+b' '+b'b'*40+b' M\0'
        for raw in [prefix+b'docs/x.md',prefix+b'../escape.md\0',prefix+b'bad\xff\0',
                    (prefix+b'docs/x.md\0')*2]:
            with mock.patch.object(snapshot,'ensure'),mock.patch.object(snapshot,'git',return_value=subprocess.CompletedProcess([],0,raw,b'')):
                with self.assertRaises(scope.ScopeError):snapshot.changes(BASE,TARGET)

    def test_api_blob_is_size_bounded_and_bound_to_its_git_identity(self):
        raw=b'{"html":"<p>documentation</p>"}';oid=blob_sha(raw);client=mock.Mock()
        client.get.return_value={'sha':oid,'encoding':'base64','size':len(raw),'content':base64.b64encode(raw).decode()}
        snapshot=scope.GitSnapshot('.',client)
        with mock.patch.object(snapshot,'git',return_value=subprocess.CompletedProcess([],0,(oid+'\n').encode(),b'')):
            self.assertEqual(snapshot.blob(TARGET,'catalog/atlas-methods.json'),raw)
            client.get.return_value['content']=base64.b64encode(b'wrong').decode()
            with self.assertRaises(scope.ScopeError):snapshot.blob(TARGET,'catalog/atlas-methods.json')


if __name__=='__main__':unittest.main()


class XCardNavigationProtectionTests(unittest.TestCase):
    def test_only_the_exact_retired_search_controls_normalize(self):
        path='numerical-methods-atlas/index.html'
        self.assertEqual(scope.active_content(scope.OLD_XCARD_HEADER.encode(),path=path),scope.active_content(scope.NEW_XCARD_HEADER.encode(),path=path))
        before=b'<input id="method-query-en" type="search" maxlength="200">'
        after=before.replace(b'type="search"',b'type="hidden" disabled hidden data-xcard-retired')
        self.assertEqual(scope.active_content(before,path=path),scope.active_content(after,path=path))
        for altered in [after.replace(b'maxlength="200"',b'maxlength="201"'),after.replace(b'method-query-en',b'solver-input'),after.replace(b'id="method-query-en"',b'id="solver-input" data-id="reading-filter"'),after.replace(b'<input',b'<input onclick="run()"'),scope.NEW_XCARD_HEADER.replace('href=','onclick="run()" href=').encode()]:
            self.assertNotEqual(scope.active_content(before,path=path),scope.active_content(altered,path=path))
