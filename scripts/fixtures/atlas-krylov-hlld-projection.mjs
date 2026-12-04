// Exact inverse of the reviewed documentation delta; science records stay fixed.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {projectAllMethodsCatalog,projectAllMethodsMethod} from './atlas-all-method-equations-projection.mjs';
const sha=v=>createHash('sha256').update(v).digest('hex');
const raw=readFileSync(new URL('./atlas-krylov-hlld-reading-2026-12-05.json',import.meta.url));
assert.equal(sha(raw),'66b7f35d915224cf6e8373179c777dd522eea2ac28425ff68d0e2bb4ea4570fe');
const fixture=JSON.parse(raw),hash=v=>sha(JSON.stringify(v)),bytesHash=v=>sha(JSON.stringify(v,null,2)+'\n');
const local=p=>String(p).replace(/^https:\/\/hrkoyama\.github\.io\//,'').replace(/^\//,'');
export function projectKrylovHlldMethod(row){
 row=projectAllMethodsMethod(row);
 const c=fixture.methods[row?.id];if(!c)return structuredClone(row);
 if(hash(row)===c.before_hash)return structuredClone(row);
 assert.equal(hash(row),c.after_hash,row.id+'/only approved equation-section link');
 const copy=structuredClone(row);copy.reading=structuredClone(c.before);assert.equal(hash(copy),c.before_hash);return copy;
}
export function projectKrylovHlldCatalog(path,value){
 value=projectAllMethodsCatalog(path,value);
 path=local(path);const expected=fixture.catalogs[path];if(!expected)return value;
 if(bytesHash(value)===expected.before_sha256)return structuredClone(value);
 const present=path==='catalog/atlas-methods.json'
  ?value.methods?.some(m=>fixture.methods[m.id]&&JSON.stringify(m.reading)===JSON.stringify(fixture.methods[m.id].after))
  :path==='catalog/atlas-detailed-reading.json'?value.chapters?.some(c=>fixture.added_chapters.includes(c.id))
  :value.groups?.some(g=>g.chapters?.some(c=>fixture.added_chapters.includes(c)));
 if(!present)return value; // Earlier cohorts are checked by their existing inverses.
 assert.equal(bytesHash(value),expected.after_sha256,'exact Krylov/HLLD documentation update');
 const copy=structuredClone(value);
 if(path==='catalog/atlas-methods.json')copy.methods=copy.methods.map(projectKrylovHlldMethod);
 else if(path==='catalog/atlas-detailed-reading.json'){
  assert.deepEqual(copy.chapters.slice(fixture.before_chapters).map(c=>c.id),fixture.added_chapters);
  assert.deepEqual(copy.references.slice(fixture.before_references).map(r=>r.id),fixture.added_references);
  copy.chapters=copy.chapters.slice(0,fixture.before_chapters);copy.references=copy.references.slice(0,fixture.before_references);
  for(const id of fixture.added_formulas)delete copy.formulas[id];copy.updated_on=fixture.before_updated_on;
 }else for(const c of fixture.contents_insertions){const g=copy.groups.find(g=>g.id===c.group);assert.equal(g.chapters.splice(c.position,1)[0],c.chapter);}
 assert.equal(bytesHash(copy),expected.before_sha256,'all previous catalog bytes reconstruct exactly');return copy;
}
