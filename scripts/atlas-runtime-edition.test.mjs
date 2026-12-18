import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runtimeEditionFixture,projectRuntimeEditionMethod,projectRuntimeEditionCatalog} from './fixtures/atlas-runtime-edition-projection.mjs';
import {projectCatalogBeforeFinal23,projectMethodBeforeFinal23} from './fixtures/atlas-final23-projection.mjs';
const read=path=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url)));
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
test('dated checks restore exactly the reviewed edition selectors and reject unrelated metadata changes',()=>{
 let changes=0;
 for(const [path,record]of Object.entries(runtimeEditionFixture.catalogs)){
  const current=read(path),previous=projectRuntimeEditionCatalog(path,current);
  assert.equal(hash(current),record.after_sha256);assert.equal(hash(previous),record.before_sha256);
  assert.deepEqual(projectRuntimeEditionCatalog(path,previous),previous);
  for(const op of record.operations){
   if(path==='numerical-methods-atlas/validation/releases.json'){
    assert.equal(record.operations.length,1);assert.equal(op.after.group,'continuum-particle-controls');
    assert.deepEqual(op.before.case_ids,op.after.case_ids);assert.equal(op.before.tests,17);assert.equal(op.after.tests,18);
   }else{assert.equal(op.parts.at(-1),'edition');assert.equal(op.before,'2026-11-25');assert.equal(op.after,'2026-12-18');changes++;}
  }
  assert.doesNotThrow(()=>projectCatalogBeforeFinal23(path,current));
  const damaged=structuredClone(current);damaged.unreviewed=true;
  assert.throws(()=>projectCatalogBeforeFinal23(path,damaged));
 }
 assert.equal(changes,14);
 const methods=read('catalog/atlas-methods.json').methods;
 assert.equal(Object.keys(runtimeEditionFixture.methods).length,7);
 for(const [id,record]of Object.entries(runtimeEditionFixture.methods)){
  const current=methods.find(row=>row.id===id);
  assert.equal(hash(projectRuntimeEditionMethod(current)),record.before_sha256);
  assert.doesNotThrow(()=>projectMethodBeforeFinal23(current));
  const damaged=structuredClone(current);damaged.summary.en+=' unreviewed claim';
  assert.throws(()=>projectMethodBeforeFinal23(damaged));
 }
});
