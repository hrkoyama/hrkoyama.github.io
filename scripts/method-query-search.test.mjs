import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {unpackSearchIndex} from '../search/compact-index.mjs';
import {atlasDocuments} from '../search/engine.mjs';
import {loadPartitionedSearch} from '../search/partitioned-index.mjs';
import {methodQueryNames} from '../search/method-query-names.mjs';
import {methodSearchQueries} from './method-search-queries.mjs';
import {resultSignature} from './build-method-search.mjs';
const root=new URL('../',import.meta.url),bytes=path=>readFileSync(new URL(path,root)),json=path=>JSON.parse(bytes(path)),sha=raw=>createHash('sha256').update(raw).digest('hex');
const methods=json('catalog/atlas-methods.json').methods,queries=methodSearchQueries(methods);
const saved=json('scripts/fixtures/search-engine-before-partitions-2026-12-05.json');assert.equal(sha(saved.source),saved.sha256);
const legacy=await import('data:text/javascript,'+encodeURIComponent(saved.source.replace(/\?v=\{\{asset:[^}]+\}\}/g,'').replace(/from '\.\//g,"from '"+new URL('search/',root).href)));
test('the generated identity data covers every literal name, ID and alias',()=>{
 assert.deepEqual([...methodQueryNames].sort(),queries.map(row=>row.query).sort());
 assert.equal(new Set(queries.map(row=>row.id)).size,queries.length);
 assert.ok(queries.length>methods.length*5);assert.equal(new Set(queries.flatMap(row=>row.owners)).size,methods.length);
});
test('method corpus hash, schema, source binding and retry fail closed',async()=>{
 const oldFetch=globalThis.fetch,values=new Map();let mode='hash',attempt=0;
 const put=value=>{const raw=Buffer.from(JSON.stringify(value)),hash=sha(raw);values.set(hash,raw);return hash;};
 const corpus={format:'compact-search-v1',kind:'site',terms:[],vocabulary_encoding:'unicode-prefix-flat-v1',documents:[{url:'/example/',title:'DG',text:'DG'}],method_query:{version:1,query:'dg',source_sha256:'a'.repeat(64),original_records:1,terms:['dg'],statistics:[[[1,1]]]}};
 const good=put(corpus),invalid=put({...corpus,method_query:{...corpus.method_query,statistics:[[[256,1]]]}});
 globalThis.fetch=async value=>{
  const url=new URL(value,'https://hrkoyama.github.io');
  if(url.pathname==='/search/method-routes.json')return Response.json({format:'method-search-routes-v1',kind:'site',source_sha256:'a'.repeat(64),methods:1,raw_queries:1,normalized_queries:1,queries:[['dg',mode==='schema'?invalid:good]]});
  assert.ok(url.pathname.startsWith('/search/terms/'));attempt++;
  if(mode==='hash')return Response.json({wrong:true});if(mode==='offline')throw Error('temporary offline');
  return new Response(values.get(url.pathname.split('/').at(-1).slice(0,-5)));
 };
 try{
  const engine=await loadPartitionedSearch('/search/query-index.json?v='+ 'a'.repeat(12)+'&audit=retry');
  await assert.rejects(engine('DG'),/checksum mismatch/);mode='offline';await assert.rejects(engine('DG'),/temporary offline/);
  mode='okay';assert.equal((await engine('DG')).length,1);assert.equal(attempt,3);
  mode='schema';const bad=await loadPartitionedSearch('/search/query-index.json?audit=invalid-schema');await assert.rejects(bad('DG'),/Invalid method query count/);
  const stale=await loadPartitionedSearch('/search/query-index.json?v='+ 'b'.repeat(12)+'&audit=stale');await assert.rejects(stale('DG'),/source version mismatch/);
 }finally{globalThis.fetch=oldFetch;}
});
test('independent consumers retain their own legacy response and reuse it for repeat searches',async()=>{
 const originalFetch=globalThis.fetch;let requests=0;
 globalThis.fetch=async()=>Response.json({documents:[{url:++requests===1?'/first/':'/second/',title:'Legacy',text:'compatfixtureword'}]});
 try{
  const one=await loadPartitionedSearch('/search/query-index.json?compat=independent-consumers');
  assert.equal((await one('compatfixtureword'))[0].url,'/first/');
  const two=await loadPartitionedSearch('/search/query-index.json?compat=independent-consumers');
  assert.equal((await two('compatfixtureword'))[0].url,'/second/');
  assert.equal((await one('compatfixtureword'))[0].url,'/first/');assert.equal(requests,2);
 }finally{globalThis.fetch=originalFetch;}
});
