import {unpackSearchIndex} from './compact-index.mjs?v={{asset:search/compact-index.mjs}}';
import {atlasDocuments,atlasSearch,makeSearch,queryTerms,normalize,safePath} from './engine.mjs?v={{asset:search/engine.mjs}}';
import {gramBucket,DIRECTORY_BUCKETS,unicodeQueryTerms} from './partition-routing.mjs?v={{asset:search/partition-routing.mjs}}';
import {methodQueryNames} from './method-query-names.mjs?v={{asset:search/method-query-names.mjs}}';

const revision='{{asset:scripts/build-query-shards.mjs}}-{{asset:scripts/partitioned_search.py}}-{{asset:scripts/build-method-search.mjs}}-{{asset:scripts/method-search-queries.mjs}}';
const loads=new Map(),methodParts=new Map(),hashPattern=/^[a-f0-9]{64}$/;
const methodQueries=new Set(methodQueryNames.map(name=>normalize(name.slice(0,200))));
function once(key,load,cache=loads,limit=Infinity){
 if(cache.has(key)){const value=cache.get(key);if(cache!==loads){cache.delete(key);cache.set(key,value);}return value;}
 if(cache.size>=limit)cache.delete(cache.keys().next().value);
 const value=Promise.resolve().then(load).catch(error=>{if(cache.get(key)===value)cache.delete(key);throw error;});
 cache.set(key,value);return value;
}
function routeURL(source){
 const origin=globalThis.location?.origin||'https://hrkoyama.github.io',url=new URL(source,origin);
 if(url.origin!==origin||url.username||url.password||!safePath(url.pathname+url.search))throw Error('Invalid search corpus');
 if(!/^\/search\/(?:atlas-)?query-index\.json$/.test(url.pathname))return null;
 url.pathname=url.pathname.replace('query-index','route-index');url.searchParams.set('parts',revision);return url.pathname+url.search;
}
async function hashed(hash,temporary=false){
 if(!hashPattern.test(hash))throw Error('Invalid search partition hash');
 const path='/search/terms/'+hash+'.json';
 return once(path,async()=>{
  const response=await fetch(path,{credentials:'omit'});if(!response.ok)throw Error('Search partition HTTP '+response.status);
  const body=await response.arrayBuffer();if(body.byteLength>16000000)throw Error('Search partition exceeds limit');
  const actual=[...new Uint8Array(await crypto.subtle.digest('SHA-256',body))].map(n=>n.toString(16).padStart(2,'0')).join('');
  if(actual!==hash)throw Error('Search partition checksum mismatch');
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(body));
 },temporary?methodParts:loads,temporary?16:Infinity);
}

/** ASCII and registered Unicode identity terms use exact occurrence counts.
 * Other queries use every original Unicode word. Both paths call the unchanged
 * ranking rules; no partial result is shown while required files are loading.
 */
function loadFullSearch(source){
 const url=routeURL(source);
 const legacy=data=>{
  const rows=data.entries||data.documents;if(!Array.isArray(rows)||rows.length>2000)throw Error('Invalid search index');
  return data.entries?atlasSearch(data):makeSearch(data.documents);
 };
 // Keep the public, unpartitioned corpus format usable by existing consumers.
 // A malformed compact metadata file never falls through to preview-only text.
 if(url===null)return fetch(source,{credentials:'omit'}).then(async response=>{if(!response.ok)throw Error('Search index HTTP '+response.status);return legacy(unpackSearchIndex(await response.json()));});
 return once(url,async()=>{
  const response=await fetch(url,{credentials:'omit'});if(!response.ok)throw Error('Search index HTTP '+response.status);
  const data=unpackSearchIndex(await response.json()),header=data.partitioned_search;
  if(!header&&data.format!=='unpacked-search-v1'){loads.delete(url);return legacy(data);}
  const sourceVersion=new URL(source,'https://hrkoyama.github.io').searchParams.get('v');
  if(sourceVersion&&(!/^[a-f0-9]{12}$/.test(sourceVersion)||!header?.source_sha256?.startsWith(sourceVersion)))throw Error('Search source version mismatch');
  const documents=(data.kind==='atlas'?atlasDocuments(data):data.documents)?.filter(doc=>doc&&typeof doc.text==='string'&&safePath(doc.url));
  if(!documents||documents.length>2000||header?.version!==1||header.records!==documents.length||!hashPattern.test(header.source_sha256)||!Number.isInteger(header.word_count)||header.word_count<0||header.word_count>500000||!hashPattern.test(header.fallback)||!Array.isArray(header.directories)||header.directories.length!==DIRECTORY_BUCKETS||header.directories.some(hash=>!hashPattern.test(hash)))throw Error('Invalid partitioned search index');
  if(header.unicode_directories!==undefined&&(!Array.isArray(header.unicode_directories)||header.unicode_directories.length!==DIRECTORY_BUCKETS||header.unicode_directories.some(hash=>!hashPattern.test(hash))))throw Error('Invalid Unicode search directories');
  const maps=new Map(),prepared=new Map();let unicodeTerms;
  async function directory(bucket,unicode=false){
   const key=(unicode?'u':'a')+bucket;
   if(!maps.has(key))maps.set(key,(async()=>{
    const value=await hashed((unicode?header.unicode_directories:header.directories)[bucket]);
    if(value.format!==(unicode?'search-unicode-statistics-v1':'search-ascii-statistics-v1')||value.bucket!==bucket||!Array.isArray(value.terms)||value.terms.length>500000)throw Error('Invalid search statistics');
    const map=new Map();let previous=null;
    for(const row of value.terms){
     if(!Array.isArray(row)||row.length!==2||typeof row[0]!=='string'||(unicode?(!row[0]||row[0]!==normalize(row[0])||/\s/.test(row[0])||/^[a-z0-9]+$/.test(row[0])):!/^[a-z0-9]{1,200}$/.test(row[0]))||gramBucket(row[0])!==bucket||(previous!==null&&row[0]<=previous)||!Array.isArray(row[1])||row[1].length>documents.length)throw Error('Invalid search term');
     previous=row[0];let old=-1;
     for(const item of row[1]){if(!Array.isArray(item)||item.length!==3||!Number.isInteger(item[0])||item[0]<=old||item[0]>=documents.length||!Number.isInteger(item[1])||item[1]<1||item[1]>255||(unicode?item[2]!==1:![0,1].includes(item[2])))throw Error('Invalid search posting');old=item[0];}
     map.set(row[0],row[1]);
    }
    return map;
   })().catch(error=>{maps.delete(key);throw error;}));
   return maps.get(key);
  }
  async function prepare(query){
   const terms=queryTerms(query);
   if(header.unicode_directories&&terms.some(term=>!/^[a-z0-9]+$/.test(term)))unicodeTerms??=unicodeQueryTerms(documents,queryTerms);
   if(terms.every(term=>/^[a-z0-9]+$/.test(term)||unicodeTerms?.has(term))){
    const stats=documents.map(()=>({matches:new Set(),counts:new Map()}));
    await Promise.all(terms.map(async term=>{for(const [id,count,match]of (await directory(gramBucket(term),!/^[a-z0-9]+$/.test(term))).get(term)||[]){stats[id].counts.set(term,count);if(match)stats[id].matches.add(term);}}));
    return makeSearch(documents,stats);
   }
   const value=unpackSearchIndex(await hashed(header.fallback));
   if(!Array.isArray(value.documents)||value.documents.length!==documents.length||value.documents.some(row=>typeof row.search_text!=='string'))throw Error('Invalid Unicode search vocabulary');
   return makeSearch(documents,value.documents.map(row=>row.search_text));
  }
  return async(query,language='ja',scope='all')=>{
   const key=normalize(String(query).slice(0,200));
   if(!prepared.has(key)){
    if(prepared.size>=8)prepared.delete(prepared.keys().next().value);
    prepared.set(key,prepare(query).catch(error=>{prepared.delete(key);throw error;}));
   }
   return (await prepared.get(key))(query,language,scope);
  };
 });
}

/** Registered identities use a proven subset containing every final result,
 * both language editions, exact-name context, and exact full-body statistics.
 * The ordinary complete search path remains available for every other query.
 */
export function loadPartitionedSearch(source){
 const ordinaryURL=routeURL(source);if(ordinaryURL===null)return loadFullSearch(source);
 const url=ordinaryURL.replace('route-index','method-routes'),kind=url.startsWith('/search/atlas-')?'atlas':'site';
 // The entry point owns this query engine. Only immutable data are shared;
 // a legacy unpartitioned response must not leak into another consumer.
 return Promise.resolve().then(async()=>{
  const prepared=new Map();let full;
  const fullEngine=()=>full||(full=loadFullSearch(source).catch(error=>{full=null;throw error;}));
  async function routes(){
   return once(url,async()=>{
    const response=await fetch(url,{credentials:'omit'});
    // Older deployments can still supply the complete original search path.
    if(response.status===404)return null;
    if(!response.ok)throw Error('Method search index HTTP '+response.status);
    const value=await response.json(),version=new URL(source,'https://hrkoyama.github.io').searchParams.get('v');
    if(value.format!=='method-search-routes-v1'||value.kind!==kind||!hashPattern.test(value.source_sha256)||!Number.isInteger(value.methods)||value.methods<1||value.methods>2000||!Number.isInteger(value.raw_queries)||value.raw_queries<1||value.raw_queries>10000||!Number.isInteger(value.normalized_queries)||value.normalized_queries<1||value.normalized_queries>value.raw_queries||!Array.isArray(value.queries)||value.queries.length!==value.normalized_queries)throw Error('Invalid method search directory');
    if(version&&(!/^[a-f0-9]{12}$/.test(version)||!value.source_sha256.startsWith(version)))throw Error('Method search source version mismatch');
    const entries=new Map();let previous=null,units=0;
    for(const row of value.queries){
     if(!Array.isArray(row)||row.length!==2||typeof row[0]!=='string'||!row[0]||row[0].length>3600||(previous!==null&&row[0]<=previous)||!hashPattern.test(row[1]))throw Error('Invalid method search route');
     units+=row[0].length;if(units>1000000)throw Error('Method search directory exceeds limit');
     previous=row[0];entries.set(row[0],row[1]);
    }
    return {source:value.source_sha256,entries};
   });
  }
  async function prepare(query,key,directory){
   const data=unpackSearchIndex(await hashed(directory.entries.get(key),true)),header=data.method_query;
   const documents=(data.kind==='atlas'?atlasDocuments(data):data.documents)?.filter(doc=>doc&&typeof doc.text==='string'&&safePath(doc.url));
   const terms=queryTerms(query);
   if(data.kind!==kind||!documents||documents.length>2000||header?.version!==1||header.query!==key||header.source_sha256!==directory.source||!Number.isInteger(header.original_records)||header.original_records<documents.length||header.original_records>2000||JSON.stringify(header.terms)!==JSON.stringify(terms)||!Array.isArray(header.statistics)||header.statistics.length!==documents.length)throw Error('Invalid method search corpus');
   const statistics=header.statistics.map(row=>{
    if(!Array.isArray(row)||row.length!==terms.length)throw Error('Invalid method query statistics');
    const counts=new Map(),matches=new Set();
    row.forEach((cell,index)=>{
     if(!Array.isArray(cell)||cell.length!==2||!Number.isInteger(cell[0])||cell[0]<0||cell[0]>255||![0,1].includes(cell[1])||(cell[1]&&!cell[0]))throw Error('Invalid method query count');
     counts.set(terms[index],cell[0]);if(cell[1])matches.add(terms[index]);
    });
    return {counts,matches};
   });
   return makeSearch(documents,statistics);
  }
  return async(query,language='ja',scope='all')=>{
   const key=normalize(String(query).slice(0,200));
   if(methodQueries.has(key)){
    const directory=await routes();
    if(directory?.entries.has(key)){
     if(!prepared.has(key)){
      if(prepared.size>=8)prepared.delete(prepared.keys().next().value);
      prepared.set(key,prepare(query,key,directory).catch(error=>{prepared.delete(key);throw error;}));
     }
     return (await prepared.get(key))(query,language,scope);
    }
   }
   return (await fullEngine())(query,language,scope);
  };
 });
}
