import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const workflow = readFileSync(new URL('../.github/workflows/atlas-depth-linux.yml', import.meta.url), 'utf8');

test('Linux scope skips documentation, retains scientific checks and blocks incomplete proofs', () => {
  execFileSync('python3', ['-B', '-m', 'unittest', 'discover', '-s', 'scripts', '-p', 'test_atlas_*scope.py', '-v'],
    {cwd: root, encoding: 'utf8', stdio: 'pipe', timeout: 30_000});
});

test('the scope gate is source-only and the full scientific job keeps public-only execution', () => {
  const start = workflow.indexOf('\n  public-supplements:');
  assert.ok(start > 0);
  const gate = workflow.slice(0, start), science = workflow.slice(start);
  assert.match(gate, /classify-changes:/);
  assert.match(gate, /actions\/checkout@/);
  assert.match(gate, /sparse-checkout:/);
  assert.match(gate, /persist-credentials: false/);
  assert.match(gate, /scripts\/plan-atlas-depth-ci\.py/);
  assert.match(gate, /scripts\/atlas_science_scope\.py/);
  assert.match(readFileSync(new URL('../scripts/plan-atlas-depth-ci.py',import.meta.url),'utf8'), /from atlas_science_scope import plan/);
  assert.match(gate, /actions: read/);
  assert.match(gate, /run_full: \$\{\{ steps\.plan\.outputs\.run_full \}\}/);
  assert.match(gate, /target_sha: \$\{\{ steps\.plan\.outputs\.target_sha \}\}/);
  assert.match(science, /needs: classify-changes/);
  assert.match(science, /needs\.classify-changes\.outputs\.run_full == 'true'/);
  assert.doesNotMatch(workflow, /(?:contents|actions|packages|id-token): write|write-all|secrets\./);
  assert.match(science, /needs:.*classify-changes/);
  assert.doesNotMatch(science, /actions\/checkout|persist-credentials/);
  assert.match(science, /source_checkout.*False/);
  assert.match(science, /numpy==2\.0\.2 scipy==1\.14\.1 pytest==8\.3\.5/);
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /cron: '37 3 \* \* 1'/);
  assert.match(workflow, /group: atlas-depth-public-linux/);
  assert.match(workflow, /cancel-in-progress: false/);
});

// A small fixture checks manifest generation without rebuilding the atlas.
test('all automatic scientific workflows require an explicit positive scope decision', () => {
  for (const [file, job, mode] of [
    ['foundations-course-public.yml', 'public-course', 'upstream-atlas'],
    ['foundations-course-candidate.yml', 'candidate-course', 'push'],
    ['rkdg-agent-kit-linux.yml', 'downloaded-kit', 'push'],
  ]) {
    const text = readFileSync(new URL(`../.github/workflows/${file}`, import.meta.url), 'utf8');
    const [gate, science] = text.split(`\n  ${job}:`);
    assert.match(gate, /persist-credentials: false/);
    assert.ok(gate.includes(`--scope ${mode}`));
    assert.match(science, /needs: classify-changes/);
    assert.match(science, /needs\.classify-changes\.outputs\.run_full == 'true'/);
    assert.doesNotMatch(text, /(?:contents|actions|packages|id-token): write|write-all|secrets\./);
  }
});

test('active detail references are regenerated from the current compact index', () => {
  execFileSync('python3', ['-B', '-m', 'unittest', 'discover', '-s', 'scripts', '-p', 'test_atlas_detail_references.py', '-v'],
    {cwd: root, encoding: 'utf8', stdio: 'pipe', timeout: 30_000});
});
