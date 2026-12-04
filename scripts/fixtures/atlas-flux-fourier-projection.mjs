import {projectKrylovHlldCatalog,projectKrylovHlldMethod} from './atlas-krylov-hlld-projection.mjs';
// Only the six reviewed reading links and two appended explanatory chapters.
// Reconstruct the preceding complete catalog bytes; science goldens stay fixed.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const sha = value => createHash('sha256').update(value).digest('hex');
const raw = readFileSync(new URL('./atlas-flux-fourier-reading-2026-12-04.json',import.meta.url));
assert.equal(sha(raw),'71b3e25299bb97801cbfa8284191b16de6cc23dd9fa8323bb0a86259897db601');
const fixture = JSON.parse(raw);
const hash = value => sha(JSON.stringify(value));
const bytesHash = value => sha(JSON.stringify(value,null,2)+'\n');
const local = path => String(path).replace(/^https:\/\/hrkoyama\.github\.io\//,'').replace(/^\//,'');

export function projectFluxFourierMethod(row) {
  row=projectKrylovHlldMethod(row);
  const change=fixture.methods[row?.id];
  if(!change)return structuredClone(row);
  if(hash(row)===change.before_hash)return structuredClone(row);
  assert.equal(hash(row),change.after_hash,row.id+'/only the six approved reading links');
  const copy=structuredClone(row);copy.reading=structuredClone(change.before);
  assert.equal(hash(copy),change.before_hash);
  return copy;
}

export function projectFluxFourierCatalog(path,value) {
  value=projectKrylovHlldCatalog(path,value);
  path=local(path);
  const expected=fixture.catalogs[path];if(!expected)return value;
  if(bytesHash(value)===expected.before_sha256)return structuredClone(value);
  const present=path==='catalog/atlas-methods.json'
    ?value.methods?.some(m=>fixture.methods[m.id]&&JSON.stringify(m.reading)===JSON.stringify(fixture.methods[m.id].after))
    :path==='catalog/atlas-detailed-reading.json'
      ?value.chapters?.some(c=>fixture.added_chapters.includes(c.id))
      :value.groups?.some(g=>g.chapters?.some(c=>fixture.added_chapters.includes(c)));
  if(!present)return value; // Earlier cohorts remain subject to their own inverses.
  assert.equal(bytesHash(value),expected.after_sha256,'exact flux/Fourier documentation update');
  const copy=structuredClone(value);
  if(path==='catalog/atlas-methods.json')copy.methods=copy.methods.map(projectFluxFourierMethod);
  else if(path==='catalog/atlas-detailed-reading.json'){
    assert.deepEqual(copy.chapters.slice(fixture.before_chapters).map(c=>c.id),fixture.added_chapters);
    copy.chapters=copy.chapters.slice(0,fixture.before_chapters);
    assert.deepEqual(copy.references.slice(fixture.before_references).map(r=>r.id),fixture.added_references);
    copy.references=copy.references.slice(0,fixture.before_references);
    for(const id of fixture.added_formulas)delete copy.formulas[id];
    copy.updated_on=fixture.before_updated_on;
  }else for(const insertion of fixture.contents_insertions){
    const group=copy.groups.find(g=>g.id===insertion.group);
    assert.equal(group.chapters.shift(),insertion.chapter);
  }
  assert.equal(bytesHash(copy),expected.before_sha256,'all preceding catalog bytes reconstruct exactly');
  return copy;
}
