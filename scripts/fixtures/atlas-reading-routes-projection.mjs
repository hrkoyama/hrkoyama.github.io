// Exact, dated reading-link changes only. Historical science goldens stay fixed.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const bytes = readFileSync(new URL('./atlas-reading-routes-2026-12-04.json', import.meta.url));
assert.equal(sha(bytes), 'aef3a54fbeebfaf5894f0841f20a35510bd41c76617254cd5368cb2cd580275b');
const frozen = JSON.parse(bytes);
const hash = value => sha(JSON.stringify(value));
const local = path => String(path).replace(/^https:\/\/hrkoyama\.github\.io\//, '').replace(/^\//, '');

export function projectReadingMethod(row) {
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
  if (local(path) !== 'catalog/atlas-methods.json') return raw;
  const copy = projectReadingCatalog(path, JSON.parse(raw));
  const bytes = Buffer.from(JSON.stringify(copy,null,2)+'\n');
  assert.equal(sha(bytes), frozen.source_before_sha256, 'original source bytes remain reproducible');
  return bytes;
}
