import {legacyQueryBytes} from './fixtures/legacy-query-source.mjs';
import assert from'node:assert/strict';import{readFileSync}from'node:fs';import{gzipSync}from'node:zlib';import{createHash}from'node:crypto';
import{unpackSearchIndex}from'../search/compact-index.mjs';import{atlasDocuments,makeSearch,searchVocabulary}from'../search/engine.mjs';import{loadPagedSearch,hydrateSearchResults}from'../search/paged-index.mjs';import{generalSearchQueries}from'./general-search-queries.mjs';import{resultSignature}from'./build-method-search.mjs';
const root=new URL('../',import.meta.url),bytes=legacyQueryBytes,json=path=>JSON.parse(bytes(path)),sha=raw=>createHash('sha256').update(raw).digest('hex');
export async function verifyGeneralQueries(kind){
 const prefix=kind==='atlas'?'atlas-':'',source=json('search/'+prefix+'query-index.json'),data=unpackSearchIndex(source),docs=kind==='atlas'?atlasDocuments(data):data.documents,baseline=makeSearch(docs),metadataPath='search/'+prefix+'paged-index.json',header=unpackSearchIndex(json(metadataPath));
 assert.equal(header.source_sha256,sha(bytes('search/'+prefix+'query-index.json')));assert.equal(header.paged_search.records,docs.length);
 const long=[...new Set(docs.flatMap(doc=>searchVocabulary(doc.search_text||doc.text).split(' ')).filter(word=>word.length>16&&/[^a-z0-9]/.test(word)&&word.length<100))].slice(0,6);
 const queries=[...generalSearchQueries,'法','the','BOUNDARY condition','境界条件 境界条件','ｂｏｕｎｄａｒｙ','boundary 条件 誤差',...long],requests=[],original=globalThis.fetch;
 globalThis.fetch=async value=>{const url=new URL(value,'https://hrkoyama.github.io');assert.equal(url.origin,'https://hrkoyama.github.io');assert.ok(url.pathname==='/'+metadataPath||/^\/search\/terms\/[a-f0-9]{64}\.json$/.test(url.pathname),'general queries must not load the old full index');requests.push(url.pathname);return new Response(bytes(url.pathname.slice(1)));};
 let comparisons=0;
 try{const engine=await loadPagedSearch('/search/'+prefix+'query-index.json?v='+header.source_sha256.slice(0,12)+'&verification=general');
  for(const q of queries)for(const language of['ja','en'])for(const scope of['atlas','all']){
   const ranked=await engine(q,language,scope),actual=await hydrateSearchResults(ranked),expected=baseline(q,language,scope);
   assert.deepEqual(resultSignature(actual),resultSignature(expected),kind+'/'+q+'/'+language+'/'+scope);comparisons++;
  }
  assert.equal(requests.filter(path=>path==='/'+metadataPath).length,1);assert.ok(gzipSync(bytes(metadataPath)).length<gzipSync(bytes('search/'+prefix+'route-index.json')).length);
  console.log(JSON.stringify({kind,queries:queries.length,comparisons,records:docs.length,complete_results_scores_order_and_metadata:true,old_full_index_requests:0,small_metadata_gzip_bytes:gzipSync(bytes(metadataPath)).length,previous_metadata_gzip_bytes:gzipSync(bytes('search/'+prefix+'route-index.json')).length}));
 }finally{globalThis.fetch=original;}
}
