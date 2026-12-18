import {projectRuntimeEditionCatalog} from './atlas-runtime-edition-projection.mjs';
// Exact, dated reading-link changes only. Historical science goldens stay fixed.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {projectFluxFourierCatalog,projectFluxFourierMethod} from './atlas-flux-fourier-projection.mjs';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const bytes = readFileSync(new URL('./atlas-reading-routes-2026-12-04.json', import.meta.url));
assert.equal(sha(bytes), 'aef3a54fbeebfaf5894f0841f20a35510bd41c76617254cd5368cb2cd580275b');
const frozen = JSON.parse(bytes);
const chapterBytes = readFileSync(new URL('./atlas-conservation-chapter-2026-12-04.json', import.meta.url));
assert.equal(sha(chapterBytes), 'de00267e1b058a57356ba84eaccca5c2d72a89994cd776f6dd2b34d52181e381');
const chapter = JSON.parse(chapterBytes);
const contentsBytes = readFileSync(new URL('./atlas-conservation-contents-2026-12-04.json', import.meta.url));
assert.equal(sha(contentsBytes), '58987f82f98c7960003ad859d9a47a0799558ff4590335c35ab191b704b356d8');
const contents = JSON.parse(contentsBytes);
const hash = value => sha(JSON.stringify(value));
const local = path => String(path).replace(/^https:\/\/hrkoyama\.github\.io\//, '').replace(/^\//, '');

export function projectReadingMethod(row) {
  row=projectFluxFourierMethod(row);
  const change = frozen.methods[row?.id];
  if (!change) return structuredClone(row);
  const actual = hash(row);
  if (actual === change.before_hash) return structuredClone(row);
  assert.equal(actual, change.after_hash, row.id+'/only the reviewed reading links may change');
  const copy = structuredClone(row);
  copy.reading = structuredClone(change.before);
  assert.equal(hash(copy), change.before_hash);
  return copy;
}

export function projectReadingCatalog(path, value) {
  value=projectFluxFourierCatalog(path,value);
  if (local(path) === contents.path) {
    const raw = Buffer.from(JSON.stringify(value,null,2)+'\n');
    if (sha(raw) === contents.before_sha256) return structuredClone(value);
    if (!value.groups?.some(row => row.chapters?.includes(contents.chapter))) return value;
    assert.equal(sha(raw), contents.after_sha256, 'complete exact chapter contents insertion');
    const copy = structuredClone(value), group = copy.groups.find(row => row.id === contents.group);
    assert.equal(group.chapters.shift(), contents.chapter);
    assert.equal(sha(JSON.stringify(copy,null,2)+'\n'), contents.before_sha256);
    return copy;
  }
  if (local(path) === chapter.path) {
    const raw = Buffer.from(JSON.stringify(value,null,2)+'\n');
    if (sha(raw) === chapter.before_sha256) return structuredClone(value);
    if (!value.chapters?.some(row => row.id === chapter.new_chapter)) return value;
    assert.equal(sha(raw), chapter.after_sha256, 'complete exact conservation chapter addition');
    const copy = structuredClone(value);
    assert.equal(copy.chapters.length, chapter.before_chapters+1);
    assert.equal(copy.chapters.at(-1).id, chapter.new_chapter);
    copy.chapters.pop();
    assert.equal(copy.references.length, chapter.before_references+4);
    copy.references = copy.references.slice(0,chapter.before_references);
    for (const key of chapter.added_formulas) delete copy.formulas[key];
    copy.updated_on = chapter.before_updated_on;
    assert.equal(sha(JSON.stringify(copy,null,2)+'\n'), chapter.before_sha256);
    return copy;
  }
  if (local(path) !== 'catalog/atlas-methods.json') return value;
  const raw = Buffer.from(JSON.stringify(value, null, 2)+'\n');
  if (sha(raw) === frozen.source_before_sha256) return structuredClone(value);
  // Older dated cohorts have no new reading routes; their own inverses validate them.
  const changed = value.methods?.some(row => frozen.methods[row.id] &&
    JSON.stringify(row.reading) === JSON.stringify(frozen.methods[row.id].after));
  if (!changed) return value;
  assert.equal(sha(raw), frozen.source_after_sha256, 'complete exact reading-route update');
  const copy = structuredClone(value);
  copy.methods = copy.methods.map(projectReadingMethod);
  assert.equal(sha(JSON.stringify(copy,null,2)+'\n'), frozen.source_before_sha256);
  return copy;
}

export function projectReadingSourceBytes(path, raw) {
  if (['catalog/atlas-methods.json','catalog/atlas-depth-expansion.json','numerical-methods-atlas/validation/releases.json'].includes(local(path))) {
    const current=JSON.parse(raw),previous=projectRuntimeEditionCatalog(path,current);
    if (JSON.stringify(previous)!==JSON.stringify(current)) raw=Buffer.from(JSON.stringify(previous,null,2)+'\n');
  }
  if (![contents.path,chapter.path,'catalog/atlas-methods.json'].includes(local(path))) return raw;
  const copy = projectReadingCatalog(path, JSON.parse(raw));
  const bytes = Buffer.from(JSON.stringify(copy,null,2)+'\n');
  assert.equal(sha(bytes), local(path) === contents.path ? contents.before_sha256 : local(path) === chapter.path ? chapter.before_sha256 : frozen.source_before_sha256, 'original source bytes remain reproducible');
  return bytes;
}
