import {legacyQueryBytes} from './fixtures/legacy-query-source.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {unpackSearchIndex} from '../search/compact-index.mjs';
import {atlasDocuments} from '../search/engine.mjs';
import {loadPartitionedSearch} from '../search/partitioned-index.mjs';
import {methodQueryNames} from '../search/method-query-names.mjs';
import {methodSearchQueries,methodResultDigest} from './method-search-queries.mjs';
import {resultSignature} from './build-method-search.mjs';
const root=new URL('../',import.meta.url),bytes=legacyQueryBytes,json=path=>JSON.parse(bytes(path)),sha=raw=>createHash('sha256').update(raw).digest('hex');
const methods=json('catalog/atlas-methods.json').methods,queries=methodSearchQueries(methods);
const saved=json('scripts/fixtures/search-engine-before-partitions-2026-12-05.json');assert.equal(sha(saved.source),saved.sha256);
const legacy=await import('data:text/javascript,'+encodeURIComponent(saved.source.replace(/\?v=\{\{asset:[^}]+\}\}/g,'').replace(/from '\.\//g,"from '"+new URL('search/',root).href)));
const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
const rowKey=({search_text,...row})=>JSON.stringify(canonical(row));
export async function verifyMethodQueryCorpus(kind){
 const name=kind==='atlas'?'atlas-query-index.json':'query-index.json',data=unpackSearchIndex(json('search/'+name)),docs=kind==='atlas'?atlasDocuments(data):data.documents;
 const baseline=kind==='atlas'?legacy.atlasSearch(json('search/'+name)):legacy.makeSearch(docs),directoryPath='search/'+(kind==='atlas'?'atlas-':'')+'method-routes.json',directory=json(directoryPath),routes=new Map(directory.queries);
 assert.equal(directory.source_sha256,sha(bytes('search/'+name)));assert.equal(directory.methods,methods.length);assert.equal(directory.raw_queries,queries.length);assert.equal(directory.normalized_queries,new Set(queries.map(row=>row.normalized)).size);
 assert.deepEqual([...routes.keys()],[...new Set(queries.map(row=>row.normalized))]);
 const checkData=json(directoryPath.replace('method-routes','method-checks')),checks=new Map(checkData.queries),sourceRows=new Set(data[kind==='atlas'?'entries':'documents'].map(rowKey));
 assert.equal(checkData.format,'method-search-checks-v1');assert.equal(checkData.source_sha256,directory.source_sha256);assert.deepEqual([...checks.keys()],[...routes.keys()]);
 const baseBytes=gzipSync(bytes(directoryPath),{level:9}).length+gzipSync(bytes('search/method-query-names.mjs'),{level:9}).length,verified=new Set();
 const originalFetch=globalThis.fetch,requests=[];let maxBytes=0,maxQuery='',comparisons=0,legacyComparisons=0;
 globalThis.fetch=async value=>{const url=new URL(value,'https://hrkoyama.github.io');assert.equal(url.origin,'https://hrkoyama.github.io');assert.ok(url.pathname==='/'+directoryPath||/^\/search\/terms\/[a-f0-9]{64}\.json$/.test(url.pathname),'complete fallback must not replace a registered query: '+url.pathname);requests.push(url);return new Response(bytes(url.pathname.slice(1)),{status:200});};
 try{
  const engine=await loadPartitionedSearch('/search/'+name+'?v='+directory.source_sha256.slice(0,12)+'&audit=all-literals');
  for(const row of queries){
   const hash=routes.get(row.normalized),path='search/terms/'+hash+'.json',raw=bytes(path);assert.equal(sha(raw),hash);
   if(!verified.has(hash)){
    const packed=unpackSearchIndex(JSON.parse(raw));for(const record of packed[kind==='atlas'?'entries':'documents'])assert.ok(sourceRows.has(rowKey(record)),'every metadata field must match its full-source record');verified.add(hash);
   }
   const required=baseBytes+gzipSync(raw,{level:9}).length;
   if(required>maxBytes){maxBytes=required;maxQuery=row.query;}
   for(const language of ['ja','en'])for(const scope of ['atlas','all']){
    const actual=await engine(row.query,language,scope);
    assert.equal(methodResultDigest(actual),checks.get(row.normalized)[language+'/'+scope],kind+'/'+language+'/'+scope+'/'+row.query);
    if(language==='ja'&&scope===(kind==='atlas'?'atlas':'all')&&row.origins.some(origin=>origin.field==='id')){
     assert.deepEqual(resultSignature(actual),resultSignature(baseline(row.query,language,scope)));legacyComparisons++;
    }
    for(const owner of row.owners)assert.ok(actual.some(result=>result.kind==='method'&&result.id===owner),row.query+'/'+owner);
    comparisons++;
   }
  }
  const ordinary=gzipSync(bytes('search/'+name.replace('query-index','route-index')),{level:9}).length;
  assert.ok(maxBytes<ordinary,'every registered name reduces even the old metadata-only bytes');
  assert.equal(requests.filter(url=>url.pathname==='/'+directoryPath).length,1);
  assert.equal(legacyComparisons,methods.length);
  console.log(JSON.stringify({kind,methods:methods.length,raw_queries:queries.length,comparisons,legacyComparisons,max_cold_gzip_bytes:maxBytes,max_query:maxQuery,previous_metadata_only_gzip_bytes:ordinary,complete_results_and_scores:true}));
 }finally{globalThis.fetch=originalFetch;}
}
