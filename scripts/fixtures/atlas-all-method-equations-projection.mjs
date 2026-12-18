import {projectRuntimeEditionMethod} from './atlas-runtime-edition-projection.mjs';
// Exact inverse of the reviewed all-method documentation cohort. No science delta.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {projectExplanationCatalog} from './atlas-method-explanations-projection.mjs';
const sha=x=>createHash('sha256').update(x).digest('hex');
const raw=readFileSync(new URL('./atlas-all-method-equations-2026-12-05.json',import.meta.url));
assert.equal(sha(raw),'e5e914b2313b1a003ed4d9ed4d65dbf9820e1166167321379a273c093ba3cb0d');
const fixture=JSON.parse(raw),hash=x=>sha(JSON.stringify(x)),bytesHash=x=>sha(JSON.stringify(x,null,2)+'\n');
const local=p=>String(p).replace(/^https:\/\/hrkoyama\.github\.io\//,'').replace(/^\//,'');
export function equationReadingRoute(id,lang,historicalRoute){
 const before=fixture.methods[id]?.before[lang]??fixture.all_routes[id]?.[lang];
 assert.equal(before,historicalRoute,id+'/retain the exact preceding reading route');
 const current=fixture.all_routes[id]?.[lang];
 assert.ok(current,id+'/reviewed current equation-section route');return current;
}
export function projectAllMethodsMethod(row){
 row=projectRuntimeEditionMethod(row);
 const change=fixture.methods[row?.id];if(!change)return structuredClone(row);
 if(hash(row)===change.before_hash)return structuredClone(row);
 assert.equal(hash(row),change.after_hash,row.id+'/only the reviewed equation-section route may change');
 const copy=structuredClone(row);copy.reading=structuredClone(change.before);
 assert.equal(hash(copy),change.before_hash,row.id+'/all scientific fields reconstruct exactly');return copy;
}
export function projectAllMethodsCatalog(path,value){
 value=projectExplanationCatalog(path,value);
 path=local(path);const expected=fixture.catalogs[path];if(!expected)return value;
 if(bytesHash(value)===expected.before_sha256)return structuredClone(value);
 const present=path==='catalog/atlas-methods.json'
  ?value.methods?.some(m=>fixture.methods[m.id]&&JSON.stringify(m.reading)===JSON.stringify(fixture.methods[m.id].after))
  :path==='catalog/atlas-detailed-reading.json'?value.chapters?.some(c=>fixture.added_chapters.includes(c.id))
  :value.groups?.some(g=>g.chapters?.some(c=>fixture.added_chapters.includes(c)));
 if(!present)return value; // Earlier snapshots continue through their original guards.
 assert.equal(bytesHash(value),expected.after_sha256,'exact all-method equations documentation delta');
 const copy=structuredClone(value);
 if(path==='catalog/atlas-methods.json')copy.methods=copy.methods.map(projectAllMethodsMethod);
 else if(path==='catalog/atlas-detailed-reading.json'){
  assert.deepEqual(copy.chapters.slice(fixture.before_chapters).map(c=>c.id),fixture.added_chapters);
  assert.deepEqual(copy.references.slice(fixture.before_references).map(r=>r.id),fixture.added_references);
  copy.chapters=copy.chapters.slice(0,fixture.before_chapters);copy.references=copy.references.slice(0,fixture.before_references);
  for(const id of fixture.added_formulas)delete copy.formulas[id];copy.updated_on=fixture.before_updated_on;
 }else for(const entry of fixture.contents_insertions.toReversed()){
  const group=copy.groups.find(g=>g.id===entry.group);assert.equal(group.chapters.splice(entry.position,1)[0],entry.chapter);
 }
 assert.equal(bytesHash(copy),expected.before_sha256,'reconstruct the complete preceding catalog bytes');return copy;
}
