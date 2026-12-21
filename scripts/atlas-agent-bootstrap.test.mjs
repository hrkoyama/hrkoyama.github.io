import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync, readFileSync} from 'node:fs';

const root = new URL('../', import.meta.url);
const origin = 'https://hrkoyama.github.io';
const read = path => readFileSync(new URL(path, root), 'utf8');
const json = path => JSON.parse(read(path));

function localPath(url) {
  const parsed = new URL(url);
  assert.equal(parsed.origin, origin, url);
  let path = parsed.pathname.slice(1);
  if (parsed.pathname.endsWith('/')) path += 'index.html';
  return path;
}

test('the agent manifest routes to existing scoped resources', () => {
  const manifest = json('numerical-methods-atlas/agent/manifest.json');
  assert.equal(manifest.schema_version, 1);
  assert.equal(manifest.version, '0.3.1');
  assert.equal(manifest.bootstrap_version, '0.2.1');
  for (const group of ['start','registries','task_profiles','executable_kits']) {
    for (const url of Object.values(manifest[group])) {
      const path = localPath(url);
      assert.ok(existsSync(new URL(path, root)), `${group}: ${path}`);
      if (path.endsWith('.json')) assert.doesNotThrow(() => json(path), path);
    }
  }
  assert.ok(manifest.operating_rules.some(rule => rule.includes('do not place every registry')));
  assert.ok(manifest.operating_rules.some(rule => rule.includes('common examples') && rule.includes('supplemental')));
  assert.ok(manifest.limitations.some(limit => limit.includes('not a hosted model')));
});

test('the agent can discover more than fifty verified cases without conflating registries', () => {
  const manifest = json('numerical-methods-atlas/agent/manifest.json');
  const common = json(localPath(manifest.registries.execution_examples));
  const supplemental = json(localPath(manifest.registries.supplemental_validation_cases));
  const releases = json(localPath(manifest.registries.supplemental_validation_releases));
  assert.equal(common.examples.length, 22);
  assert.equal(supplemental.cases.length, supplemental.case_count);
  assert.equal(supplemental.groups.length, releases.releases.length);
  assert.equal(supplemental.cases.length, releases.case_count);
  assert.ok(supplemental.cases.length >= 50);
  assert.equal(new Set(supplemental.cases.map(row => row.id)).size, supplemental.cases.length);
  assert.deepEqual(new Set(supplemental.groups.map(row => row.id)), new Set(releases.releases.map(row => row.group)));
  assert.ok(supplemental.cases.every(row => row.group && row.edition && row.validation && row.limits));
});

test('task profiles have distinct goals, procedures and reporting contracts', () => {
  const manifest = json('numerical-methods-atlas/agent/manifest.json');
  const profiles = Object.values(manifest.task_profiles).map(url => json(localPath(url)));
  assert.equal(new Set(profiles.map(profile => profile.id)).size, profiles.length);
  for (const profile of profiles) {
    assert.ok(profile.goal);
    assert.ok(Array.isArray(profile.procedure) && profile.procedure.length >= 4, profile.id);
    assert.ok(Array.isArray(profile.output_contract) && profile.output_contract.length >= 5, profile.id);
  }
  const quantum = profiles.find(profile => profile.id === 'quantum-chemistry');
  assert.deepEqual(quantum.execution_ids, ['hydrogenic-atoms','helium-ground-state','h2-rhf','periodic-he-dft','periodic-he-forces']);
  assert.ok(quantum.current_limits.some(limit => limit.includes('general molecular DFT')));
});

test('the human entry, atlas guide and Skill index expose the same bootstrap', () => {
  const page = read('numerical-methods-atlas/agent/index.html');
  const bootstrap = read('numerical-methods-atlas/agent/bootstrap.txt');
  const atlasGuide = read('numerical-methods-atlas/llms.txt');
  const siteGuide = read('llms.txt');
  const skills = json('numerical-methods-atlas/skills/index.json');
  const skill = skills.skills[0];
  assert.ok(page.includes('/numerical-methods-atlas/agent/manifest.json'));
  assert.ok(page.includes('data-copy-bootstrap'));
  assert.ok(page.includes('AIエージェントでNaNを使う'));
  assert.ok(page.includes('Use NaN with an AI agent'));
  assert.ok(page.includes('補助検証159ケース'));
  assert.ok(page.includes('159 supplemental validation cases'));
  assert.equal((page.match(/class="site-chrome site-top"/g) || []).length, 1);
  assert.equal((page.match(/class="site-chrome site-bottom"/g) || []).length, 1);
  assert.equal((page.match(/data-site-search-input/g) || []).length, 0);
  assert.ok(page.includes('href="/numerical-methods-atlas/xcard/catalog/"'));
  assert.ok(bootstrap.startsWith('NaN AGENT BOOTSTRAP 0.2.1'));
  assert.ok(bootstrap.includes('choose exactly one task profile'));
  assert.ok(atlasGuide.includes(manifestURL()));
  assert.ok(siteGuide.includes(manifestURL()));
  assert.equal(skill.id, 'nan-numerics');
  const archive = readFileSync(new URL(localPath(skill.archive), root));
  assert.equal(createHash('sha256').update(archive).digest('hex'), skill.archive_sha256);
  for (const url of [skill.page, skill.skill, skill.manifest, skill.archive]) assert.ok(existsSync(new URL(localPath(url), root)), url);
});

test('the atlas home exposes four equal entry paths including the agent route', async () => {
  const copy = json('catalog/atlas-home.json').landing;
  for (const lang of ['ja','en']) {
    assert.equal(copy[lang].entries.length, 4);
    assert.deepEqual(copy[lang].entries.map(entry => entry.id), ['goals','try','read','agent']);
    assert.equal(copy[lang].entries.at(-1).href, `/numerical-methods-atlas/agent/?lang=${lang}`);
    assert.equal(copy[lang].agent_kit.href, `/numerical-methods-atlas/agent/?lang=${lang}`);
  }
  const source = read('numerical-methods-atlas/home-overview.js');
  assert.ok(source.includes("'4つの入口':'Four ways to begin'"));
  assert.ok(!source.includes('home-agent-entry'));
});

function manifestURL() {
  return 'https://hrkoyama.github.io/numerical-methods-atlas/agent/manifest.json';
}
