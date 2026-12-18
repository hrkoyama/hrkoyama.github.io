// Dated tests only. Current UI/registry/scientific tests consume the real edition.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const sha=x=>createHash('sha256').update(x).digest('hex');
const raw=readFileSync(new URL('./atlas-runtime-edition-2026-12-18.json',import.meta.url));
assert.equal(sha(raw),'6400b89b35d0ca2cb57d1fe6fa074656b1a57f22a897b09f24ddacec2770335c');
export const runtimeEditionFixture=JSON.parse(raw);
const hash=x=>sha(JSON.stringify(x));
function inverse(value,record){
 if(!record||hash(value)!==record.after_sha256)return value;
 const copy=structuredClone(value);
 for(const op of record.operations){
  let parent=copy;for(const part of op.parts.slice(0,-1))parent=parent[part];
  const key=op.parts.at(-1);assert.deepEqual(parent[key],op.after);parent[key]=structuredClone(op.before);
 }
 assert.equal(hash(copy),record.before_sha256,'exact preceding edition metadata');return copy;
}
export function projectRuntimeEditionMethod(row){return inverse(row,runtimeEditionFixture.methods[row?.id]);}
export function projectRuntimeEditionCatalog(path,value){
 path=String(path).replace(/^https:\/\/hrkoyama\.github\.io\//,'').replace(/^\//,'');
 return inverse(value,runtimeEditionFixture.catalogs[path]);
}
