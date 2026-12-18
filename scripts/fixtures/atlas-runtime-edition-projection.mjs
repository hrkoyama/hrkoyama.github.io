// Dated tests only. Current UI/registry/scientific tests consume the real edition.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const sha=x=>createHash('sha256').update(x).digest('hex');
const raw=readFileSync(new URL('./atlas-runtime-edition-2026-12-18.json',import.meta.url));
assert.equal(sha(raw),'4aea055fb5877ba54d84c44ed1c6a41a6ff1c6c3860b553f871ff7d7dcf5c6bf');
export const runtimeEditionFixture=JSON.parse(raw);
const hash=x=>sha(JSON.stringify(x));
function inverse(value,record){
 if(!record||hash(value)!==record.after_sha256)return value;
 const copy=structuredClone(value);
 for(const op of record.operations){
  let parent=copy;for(const part of op.parts.slice(0,-1))parent=parent[part];
  const key=op.parts.at(-1);assert.equal(parent[key],op.after);parent[key]=op.before;
 }
 assert.equal(hash(copy),record.before_sha256,'exact preceding edition metadata');return copy;
}
export function projectRuntimeEditionMethod(row){return inverse(row,runtimeEditionFixture.methods[row?.id]);}
export function projectRuntimeEditionCatalog(path,value){
 path=String(path).replace(/^https:\/\/hrkoyama\.github\.io\//,'').replace(/^\//,'');
 return inverse(value,runtimeEditionFixture.catalogs[path]);
}
