import {legacyQueryBytes} from './fixtures/legacy-query-source.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {unpackSearchIndex} from '../search/compact-index.mjs';
import {atlasDocuments,atlasSearch,makeSearch,searchVocabulary,queryTerms} from '../search/engine.mjs';
import {loadPartitionedSearch} from '../search/partitioned-index.mjs';
import {gramBucket,DIRECTORY_BUCKETS,unicodeQueryTerms} from '../search/partition-routing.mjs';
import {partitionWords,counter} from './build-query-shards.mjs';

const root=new URL('../',import.meta.url),bytes=legacyQueryBytes;
const json=path=>JSON.parse(bytes(path));
const sha=raw=>createHash('sha256').update(raw).digest('hex');
const legacySource=json('scripts/fixtures/search-engine-before-partitions-2026-12-05.json');
assert.equal(sha(legacySource.source),legacySource.sha256);
const legacy=await import('data:text/javascript,'+encodeURIComponent(legacySource.source.replace(/\?v=\{\{asset:[^}]+\}\}/g,'').replace(/from '\.\//g,"from '"+new URL('search/',root).href)));
const termsPath=hash=>'search/terms/'+hash+'.json';
const signature=rows=>rows.map(({search_text,atlasEntry,...row})=>({...row,...(atlasEntry?{atlasEntry:Object.fromEntries(Object.entries(atlasEntry).filter(([key])=>key!=='search_text'))}:{})}));

test('statistics preserve boundaries, overlaps, saturation and full Unicode words',()=>{
 const docs=[{text:'DG roe Roe xroe 日本語の長い解説 a.b ∂u/∂t 😀 日本語の長い解説',title:'日本語の長い解説 😀'},
  {text:'MUSCL WENO 日本語の長い解説 Roe test'},{text:'',search_text:'NFKC ＧＭＲＥＳ — 保 存'}];
 const result=partitionWords(docs),restored=docs.map(()=>[]);
 for(const [word,ids]of result.words)for(const id of ids)restored[id].push(word);
 assert.deepEqual(restored.map(words=>words.sort().join(' ')),docs.map(doc=>searchVocabulary(doc.search_text||doc.text)));
 assert.equal(result.directories.length,DIRECTORY_BUCKETS);
 const patterns=['a','aa','aaa','roe','oe','test','tests','日本','😀','😀😀','\ud800','∂u/∂t'];
 for(const text of ['aaaaa roe xroe test tests 日本語 😀😀😀 \ud800 ∂u/∂t','a'.repeat(1000)]){
  const counts=counter(patterns)(text);
  patterns.forEach((pattern,id)=>assert.equal(counts.get(id)||0,Math.min(255,text.split(pattern).length-1)));
 }
 assert.deepEqual(new Map(result.directories[gramBucket('roe')].terms).get('roe'),[[0,2,1],[1,1,1]]);
 assert.deepEqual(new Map(result.unicodeDirectories[gramBucket('😀')].terms).get('😀'),[[0,1,1]]);
 assert.deepEqual(new Map(result.unicodeDirectories[gramBucket('日本語の長い解説')].terms).get('日本語の長い解説'),[[0,1,1],[1,1,1]]);
 assert.deepEqual(queryTerms('The ＤＧ and WENO-Z'),['dg','weno','z']);
});

for(const kind of ['atlas','site'])test(`${kind}: every word remains searchable; full results and scores match`,async()=>{
 const name=kind==='atlas'?'atlas-query-index.json':'query-index.json',route=name.replace('query-index','route-index');
 const original=json('search/'+name),data=unpackSearchIndex(original),fastData=unpackSearchIndex(json('search/'+route));
 const field=kind==='atlas'?'entries':'documents',header=fastData.partitioned_search;
 assert.equal(header.source_sha256,sha(bytes('search/'+name)));
 assert.deepEqual(fastData[field].map(({search_text,...row})=>row),data[field].map(({search_text,...row})=>row));
 assert.deepEqual(fastData.details,data.details);
 const documents=kind==='atlas'?atlasDocuments(data):data.documents;
 const knownUnicode=unicodeQueryTerms(documents,queryTerms);
 assert.ok(knownUnicode.has('共役勾配法'));
 assert.equal(header.unicode_directories.length,DIRECTORY_BUCKETS);
 const bodies=documents.map(doc=>searchVocabulary(doc.search_text||doc.text));
 const unicodeStatistics=new Map();
 for(const [bucket,hash]of header.unicode_directories.entries()){
  const raw=bytes(termsPath(hash));assert.equal(sha(raw),hash);const value=JSON.parse(raw);
  assert.equal(value.format,'search-unicode-statistics-v1');assert.equal(value.bucket,bucket);
  for(const [term,postings]of value.terms){
   assert.ok(knownUnicode.has(term));assert.equal(gramBucket(term),bucket);
   assert.ok(!unicodeStatistics.has(term));unicodeStatistics.set(term,postings);
  }
 }
 for(const term of knownUnicode){
  const expected=bodies.flatMap((body,id)=>{const count=Math.min(255,body.split(term).length-1);return count?[[id,count,1]]:[];});
  assert.deepEqual(unicodeStatistics.get(term)||[],expected,'exact full-body Unicode counts: '+term);
 }
 const restored=documents.map(()=>[]),directories=header.directories.map((hash,bucket)=>{
  const raw=bytes(termsPath(hash));assert.equal(sha(raw),hash);const value=JSON.parse(raw);assert.equal(value.bucket,bucket);return new Map(value.terms);
 });
 const hash=header.fallback,raw=bytes(termsPath(hash));assert.equal(sha(raw),hash);
 const fallback=unpackSearchIndex(JSON.parse(raw));
 fallback.documents.forEach((row,id)=>restored[id].push(...row.search_text.split(' ').filter(Boolean)));
 const count=new Set(restored.flat()).size;
 assert.equal(count,header.word_count);
 assert.deepEqual(restored.map(words=>words.sort().join(' ')),documents.map(doc=>searchVocabulary(doc.search_text||doc.text)));
 restored.forEach((words,id)=>{for(const run of new Set(words.join(' ').match(/[a-z0-9]+/g)||[]))if(run.length<=200)assert.equal(directories[gramBucket(run)].get(run)?.find(item=>item[0]===id)?.[2],1,'missing full ASCII word '+run);});
 const originalFetch=globalThis.fetch,requests=[];
 globalThis.fetch=async value=>{const url=new URL(value,'https://hrkoyama.github.io');assert.equal(url.origin,'https://hrkoyama.github.io');assert.ok(/^\/search\/(?:atlas-)?(?:route-index|method-routes)\.json$|^\/search\/terms\/[a-f0-9]{64}\.json$/.test(url.pathname));requests.push(url);return new Response(bytes(url.pathname.slice(1)),{status:200});};
 try{
  const baseline=kind==='atlas'?legacy.atlasSearch(original):legacy.makeSearch(documents),scope=kind==='atlas'?'atlas':'all';
  const fast=await loadPartitionedSearch('/search/'+name+'?v='+header.source_sha256.slice(0,12));
  const first=await fast('Sod test','ja',scope);
  assert.deepEqual(signature(first),signature(baseline('Sod test','ja',scope)));
  const coldRequests=requests.length,coldBytes=requests.reduce((n,url)=>n+gzipSync(bytes(url.pathname.slice(1)),{level:9}).length,0);
  assert.ok(coldBytes<gzipSync(bytes('search/'+name),{level:9}).length*0.60,'selective first search must reduce total index bytes');
  await fast('Sod test','ja',scope);assert.equal(requests.length,coldRequests,'repeat query uses the in-memory index');
  for(const query of ['DG','MUSCL','WENO','共役勾配法']){
   const start=requests.length;
   assert.deepEqual(signature(await fast(query,'ja',scope)),signature(baseline(query,'ja',scope)));
   assert.ok(requests.slice(start).every(url=>url.pathname!=='/'+termsPath(header.fallback)),'method names must not load the full vocabulary');
   const methodRoute='search/'+(kind==='atlas'?'atlas-':'')+'method-routes.json',methodIndex=json(methodRoute),selected=new Map(methodIndex.queries).get(query.toLowerCase());
   assert.ok(selected);
   const required=gzipSync(bytes(methodRoute),{level:9}).length+gzipSync(bytes(termsPath(selected)),{level:9}).length+gzipSync(bytes('search/method-query-names.mjs'),{level:9}).length;
   assert.ok(required<gzipSync(bytes('search/'+name),{level:9}).length*0.60,'complete method result metadata and counts must reduce cold bytes');
  }
  const bodyOnly=[...new Set(bodies.flatMap(body=>body.split(' ')))].find(term=>term.length>=4&&term.length<80&&!/^[a-z0-9]+$/.test(term)&&!knownUnicode.has(term));
  assert.ok(bodyOnly,'retain queries outside the identity statistics');
  const beforeFallback=requests.length;
  assert.deepEqual(signature(await fast(bodyOnly,'ja',scope)),signature(baseline(bodyOnly,'ja',scope)));
  assert.ok(requests.slice(beforeFallback).some(url=>url.pathname==='/'+termsPath(header.fallback)),'unregistered terms still use every full-text word');
  const methods=json('catalog/atlas-methods.json').methods;
  const queries=new Set(['DG','MUSCL','WENO','共役勾配法','共役勾配法 実行','共役勾配法 CG','共役勾配法 未登録語','WENO-Z','Godunov','Fourier','HLL','HLLC','Roe','HLLE','HLLD','CG','GMRES','BiCGSTAB','Sod test','Roe run','量子化学','保存則','数値','a','the and','oe','xroe','∂u/∂t','c++','0.25','日本語','反応 拡散','😀','\ud800','thisworddoesnotexistxyz']);
  for(const method of methods){queries.add(method.id);for(const language of ['ja','en'])if(method.name?.[language])queries.add(method.name[language]);}
  let rare=0;
  for(const doc of documents){
   if(rare>=12)break;
   const visible=searchVocabulary([doc.title,doc.titleEn,doc.text,doc.headings,doc.categoryText].join(' '));
   const word=searchVocabulary(doc.search_text||doc.text).split(' ').find(word=>word.length>=8&&word.length<80&&!visible.includes(word));
   if(word){queries.add(word);rare++;}
  }
  assert.ok(rare>0,'include words absent from the displayed previews');
  for(const query of queries)for(const language of ['ja','en']){
   assert.deepEqual(signature(await fast(query,language,scope)),signature(baseline(query,language,scope)),kind+'/'+language+'/'+query);
  }
  console.log(JSON.stringify({kind,records:documents.length,words:count,queries:queries.size,languages:2,cold_requests:coldRequests,cold_gzip_bytes:coldBytes,complete_results_and_scores:true}));
 }finally{globalThis.fetch=originalFetch;}
});

test('older routing metadata without Unicode statistics still uses the complete vocabulary',async()=>{
 const original=json('search/atlas-query-index.json'),metadata=json('search/atlas-route-index.json');
 delete metadata.partitioned_search.unicode_directories;
 const oldFetch=globalThis.fetch;
 globalThis.fetch=async value=>{
  const path=new URL(value,'https://hrkoyama.github.io').pathname;
  if(path==='/search/atlas-method-routes.json')return new Response('older deployment',{status:404});
  return path==='/search/atlas-route-index.json'?Response.json(metadata):new Response(bytes(path.slice(1)),{status:200});
 };
 try{
  const engine=await loadPartitionedSearch('/search/atlas-query-index.json?compat=prior-identity-statistics');
  assert.deepEqual(signature(await engine('共役勾配法','ja','atlas')),signature(legacy.atlasSearch(original)('共役勾配法','ja','atlas')));
 }finally{globalThis.fetch=oldFetch;}
});

test('failed or corrupt partitions show a load failure and allow a successful retry',async()=>{
 const values=new Map(),put=value=>{const raw=Buffer.from(JSON.stringify(value));const hash=sha(raw);values.set('/'+termsPath(hash),raw);return hash;};
 const shard=put({format:'search-word-shard-v1',words:[['onlybodyword',[0]]]}),bucket=gramBucket('onlybodyword');
 const directories=Array.from({length:DIRECTORY_BUCKETS},(_,id)=>put({format:'search-ascii-statistics-v1',bucket:id,terms:id===bucket?[['onlybodyword',[[0,1,1]]]]:[]}));
 const unicodeBucket=gramBucket('日本語'),unicode_directories=Array.from({length:DIRECTORY_BUCKETS},(_,bucket)=>put({format:'search-unicode-statistics-v1',bucket,terms:bucket===unicodeBucket?[['日本語',[[0,1,1]]]]:[]}));
 const header={version:1,records:1,word_count:1,source_sha256:'f'.repeat(64),fallback:shard,directories,unicode_directories};
 const metadata={format:'compact-search-v1',kind:'site',terms:[],vocabulary_encoding:'unicode-prefix-flat-v1',documents:[{url:'/example/',title:'Example 日本語',text:'Preview'}],partitioned_search:header};
 const originalFetch=globalThis.fetch;let corrupt=true,fail=false,selected=directories[bucket];
 globalThis.fetch=async value=>{
  const path=new URL(value,'https://hrkoyama.github.io').pathname;
  if(path==='/search/route-index.json')return Response.json(metadata);
  if(path==='/'+termsPath(selected)){if(fail){fail=false;throw Error('temporary offline');}if(corrupt){corrupt=false;return Response.json({wrong:'checksum'});}}
  return new Response(values.get(path),{status:200});
 };
 try{
  const engine=await loadPartitionedSearch('/search/query-index.json?v='+header.source_sha256.slice(0,12));
  await assert.rejects(engine('onlybodyword'),/checksum mismatch/);
  fail=true;await assert.rejects(engine('onlybodyword'),/temporary offline/);
  assert.equal((await engine('onl')).length,0,'ASCII word boundaries remain exact');
  assert.equal((await engine('onlybodyword')).length,1,'retry returns the complete matching result');
  selected=unicode_directories[unicodeBucket];corrupt=true;
  await assert.rejects(engine('日本語'),/checksum mismatch/);
  assert.equal((await engine('日本語')).length,1,'Unicode statistics can be retried after a corrupt response');
  assert.throws(()=>loadPartitionedSearch('https://example.org/search/query-index.json'),/Invalid search corpus/);
 }finally{globalThis.fetch=originalFetch;}
});
