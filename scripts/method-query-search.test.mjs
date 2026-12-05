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
for(const kind of ['atlas','site'])test(kind+': every literal identity preserves every result, score and position in both languages and scopes',async()=>{
 const name=kind==='atlas'?'atlas-query-index.json':'query-index.json',data=unpackSearchIndex(json('search/'+name)),docs=kind==='atlas'?atlasDocuments(data):data.documents;
 const baseline=kind==='atlas'?legacy.atlasSearch(json('search/'+name)):legacy.makeSearch(docs),directoryPath='search/'+(kind==='atlas'?'atlas-':'')+'method-routes.json',directory=json(directoryPath),routes=new Map(directory.queries);
 assert.equal(directory.source_sha256,sha(bytes('search/'+name)));assert.equal(directory.methods,methods.length);assert.equal(directory.raw_queries,queries.length);assert.equal(directory.normalized_queries,new Set(queries.map(row=>row.normalized)).size);
 assert.deepEqual([...routes.keys()],[...new Set(queries.map(row=>row.normalized))]);
 const originalFetch=globalThis.fetch,requests=[];let maxBytes=0,maxQuery='',comparisons=0;
 globalThis.fetch=async value=>{const url=new URL(value,'https://hrkoyama.github.io');assert.equal(url.origin,'https://hrkoyama.github.io');assert.ok(url.pathname==='/'+directoryPath||/^\/search\/terms\/[a-f0-9]{64}\.json$/.test(url.pathname),'complete fallback must not replace a registered query: '+url.pathname);requests.push(url);return new Response(bytes(url.pathname.slice(1)),{status:200});};
 try{
  const engine=await loadPartitionedSearch('/search/'+name+'?v='+directory.source_sha256.slice(0,12)+'&audit=all-literals');
  for(const row of queries){
   const hash=routes.get(row.normalized),path='search/terms/'+hash+'.json',raw=bytes(path);assert.equal(sha(raw),hash);
   const required=gzipSync(bytes(directoryPath),{level:9}).length+gzipSync(bytes('search/method-query-names.mjs'),{level:9}).length+gzipSync(raw,{level:9}).length;
   if(required>maxBytes){maxBytes=required;maxQuery=row.query;}
   for(const language of ['ja','en'])for(const scope of ['atlas','all']){
    const expected=baseline(row.query,language,scope),actual=await engine(row.query,language,scope);
    assert.deepEqual(resultSignature(actual),resultSignature(expected),kind+'/'+language+'/'+scope+'/'+row.query);
    for(const owner of row.owners)assert.ok(actual.some(result=>result.kind==='method'&&result.id===owner),row.query+'/'+owner);
    comparisons++;
   }
  }
  const ordinary=gzipSync(bytes('search/'+name.replace('query-index','route-index')),{level:9}).length;
  assert.ok(maxBytes<ordinary,'every registered name reduces even the old metadata-only bytes');
  assert.equal(requests.filter(url=>url.pathname==='/'+directoryPath).length,1);
  console.log(JSON.stringify({kind,methods:methods.length,raw_queries:queries.length,comparisons,max_cold_gzip_bytes:maxBytes,max_query:maxQuery,previous_metadata_only_gzip_bytes:ordinary,complete_results_and_scores:true}));
 }finally{globalThis.fetch=originalFetch;}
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
