import {projectRuntimeEditionCatalog} from './atlas-runtime-edition-projection.mjs';
// Exact inverse of the reviewed editorial correction, before older cohort guards.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const sha=x=>createHash('sha256').update(x).digest('hex');
const bytes=readFileSync(new URL('./atlas-method-explanations-2026-12-05.json',import.meta.url));
assert.equal(sha(bytes),'9d27ec680eec83dd73d07a0b48c76d981231582d5fe5ff94b7408cf1c4ffc4cc');
export const explanationFixture=JSON.parse(bytes);
const encode=x=>JSON.stringify(x,null,2)+'\n';
export function projectExplanationCatalog(path,value){
 value=projectRuntimeEditionCatalog(path,value);
 path=String(path).replace(/^https:\/\/hrkoyama\.github\.io\//,'').replace(/^\//,'');
 const record=explanationFixture.catalogs[path];if(!record)return value;
 const actual=sha(encode(value));
 if(actual===record.before_sha256)return structuredClone(value);
 if(actual!==record.after_sha256)return value; // Earlier snapshots retain their own exact guards.
 const copy=structuredClone(value);
 for(const operation of record.operations.toReversed()){
  let parent=copy;for(const key of operation.path.slice(0,-1))parent=parent[key];
  const key=operation.path.at(-1);assert.deepEqual(parent[key],operation.after);
  parent[key]=structuredClone(operation.before);
 }
 assert.equal(sha(encode(copy)),record.before_sha256,'exact pre-audit manuscript bytes');
 return copy;
}
export function stripExplanationMarkdown(markdown,chapter,language){
 const expression=/\n<!-- method-explanations-markdown -->\n[\s\S]*?<!-- \/method-explanations-markdown -->\n/g;
 const matches=[...markdown.matchAll(expression)];if(!matches.length)return markdown;
 assert.equal(matches.length,1);
 assert.equal(sha(matches[0][0]),explanationFixture.markdown_blocks[chapter+'/'+language],'only the reviewed bilingual mathematical note may be projected');
 return markdown.replace(expression,'');
}
