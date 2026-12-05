/** Stream exact per-identity search corpora to the existing Python packer.
 * It transforms text indexes only; no scientific solver or reference runs.
 */
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {isDeepStrictEqual} from 'node:util';
import {unpackSearchIndex} from '../search/compact-index.mjs';
import {atlasDocuments,makeSearch,searchVocabulary,queryTerms,safePath} from '../search/engine.mjs';
import {methodIdentities,tokenIncludes} from '../search/method-search.mjs';
import {methodSearchQueries,methodResultDigest} from './method-search-queries.mjs';

export const resultSignature=rows=>rows.map(({search_text,atlasEntry,...row})=>({...row,...(atlasEntry?{atlasEntry:Object.fromEntries(Object.entries(atlasEntry).filter(([key])=>key!=='search_text'))}:{})}));

export function methodQueryContext(data,metadata){
 const kind=data.kind,field=kind==='atlas'?'entries':'documents';
 const documents=kind==='atlas'?atlasDocuments(data):data.documents;
 assert.equal(documents.length,metadata[field].length);
 assert.ok(documents.every(doc=>typeof doc.text==='string'&&safePath(doc.url)));
 const bodies=documents.map(doc=>searchVocabulary(doc.search_text||doc.text)),baseline=makeSearch(documents),urls=new Map(),methods=new Map();
 documents.forEach((doc,index)=>{
  const url=safePath(doc.url);if(!urls.has(url))urls.set(url,[]);urls.get(url).push(index);
  if(doc.method){assert.ok(!methods.has(doc.method.id));methods.set(doc.method.id,index);}
 });
 return {kind,field,documents,bodies,baseline,urls,methods,metadata};
}

export function methodQueryCorpus(context,identity,variants=[identity]){
 const {kind,field,documents,bodies,baseline,urls,methods,metadata}=context;
 const key=identity.normalized,terms=queryTerms(identity.query),wanted=new Set(),expected=new Map();
 for(const language of ['ja','en'])for(const scope of ['atlas','all']){
  const results=baseline(identity.query,language,scope);expected.set(language+'/'+scope,results);
  for(const result of results){
   const indexes=result.kind==='method'?[methods.get(result.id)]:(urls.get(result.url)||[]);
   for(const index of indexes)if(index!==undefined)wanted.add(index);
  }
 }
 // Keep exact-name context even if a future identity is entirely an intent word.
 // This preserves the original goal-selection and execution-priority decisions.
 documents.forEach((doc,index)=>{if(doc.method&&methodIdentities(doc.method).includes(key))wanted.add(index);});
 const indexes=[...wanted].sort((a,b)=>a-b);
 const rows=indexes.map(index=>{const {search_text,...row}=metadata[field][index];return row;});
 const subset=kind==='atlas'?atlasDocuments({entries:rows}):rows;
 const statistics=indexes.map(index=>terms.map(term=>[Math.min(255,bodies[index].split(term).length-1),tokenIncludes(bodies[index],term)?1:0]));
 const stats=statistics.map(row=>({counts:new Map(terms.map((term,index)=>[term,row[index][0]])),matches:new Set(terms.filter((_,index)=>row[index][1]))}));
 const search=makeSearch(subset,stats);
 const checks=Object.fromEntries([...expected].map(([pair,results])=>[pair,methodResultDigest(results)]));
 for(const variant of variants)for(const [pair,results]of expected){
  const [language,scope]=pair.split('/');
  const full=variant.query===identity.query?results:baseline(variant.query,language,scope);
  assert.ok(isDeepStrictEqual(resultSignature(search(variant.query,language,scope)),resultSignature(full)),'Search results/scores/order differ: '+kind+'/'+variant.query+'/'+pair);
  assert.equal(methodResultDigest(full),checks[pair],'Normalized variants changed the result sequence: '+variant.query);
  for(const owner of variant.owners)assert.ok(full.some(result=>result.kind==='method'&&result.id===owner),'Registered identity lost its method: '+owner+'/'+variant.query);
 }
 return {checks,value:{format:'compact-search-v1',kind,[field]:rows,terms:[],vocabulary_encoding:'unicode-prefix-flat-v1',
  details:{...metadata.details,keys:[...new Set(rows.flatMap(row=>row.text_ref?[row.text_ref]:[]))]},
  method_query:{version:1,query:key,source_sha256:metadata.partitioned_search.source_sha256,original_records:documents.length,terms,statistics}}};
}

export function* buildMethodSearch(root=fileURLToPath(new URL('../',import.meta.url))){
 const load=name=>JSON.parse(readFileSync(resolve(root,name))),registered=load('catalog/atlas-methods.json').methods,queries=methodSearchQueries(registered),groups=new Map();
 for(const row of queries){if(!groups.has(row.normalized))groups.set(row.normalized,[]);groups.get(row.normalized).push(row);}
 for(const kind of ['atlas','site']){
  const name=kind==='atlas'?'atlas-query-index.json':'query-index.json',raw=readFileSync(resolve(root,'search',name));
  const data=unpackSearchIndex(JSON.parse(raw)),metadata=unpackSearchIndex(load('search/'+name.replace('query-index','route-index'))),context=methodQueryContext(data,metadata);
  assert.equal(metadata.partitioned_search.source_sha256,createHash('sha256').update(raw).digest('hex'));
  assert.equal(context.methods.size,registered.length);
  for(const method of registered){const published=context.documents[context.methods.get(method.id)]?.method;assert.ok(published);assert.deepEqual(published.name,method.name);assert.deepEqual([...published.aliases].sort(),[...method.aliases].sort());}
  for(const [key,variants]of groups){
   const {value,checks}=methodQueryCorpus(context,variants[0],variants);
   yield {kind,key,methods:registered.length,raw_queries:queries.length,normalized_queries:groups.size,value,checks};
  }
 }
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 for(const row of buildMethodSearch())process.stdout.write(JSON.stringify(row)+'\n');
}
