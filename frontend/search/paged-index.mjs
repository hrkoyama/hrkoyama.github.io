import{unpackSearchIndex}from'./compact-index.mjs?v={{asset:search/compact-index.mjs}}';
import{atlasDocuments,makeSearch,normalize,queryTerms,safePath}from'./engine.mjs?v={{asset:search/engine.mjs}}';
import{loadPartitionedSearch}from'./partitioned-index.mjs?v={{asset:search/partitioned-index.mjs}}';
import{methodQueryNames}from'./method-query-names.mjs?v={{asset:search/method-query-names.mjs}}';
import{gramBucket,DIRECTORY_BUCKETS}from'./partition-routing.mjs?v={{asset:search/partition-routing.mjs}}';
import{UNICODE_GRAM_LENGTH,asciiTerm,unicodeProbeTerms,rankingDocument}from'./paged-routing.mjs?v={{asset:search/paged-routing.mjs}}';
const revision='{{asset:scripts/build-paged-search.mjs}}-{{asset:scripts/paged_search.py}}';
const identities=new Set(methodQueryNames.map(normalize)),hashPattern=/^[a-f0-9]{64}$/,parts=new Map(),pending=new WeakMap(),position=Symbol('result position');
async function mapLimit(values,limit,transform){const output=new Array(values.length);let next=0;await Promise.all(Array.from({length:Math.min(limit,values.length)},async()=>{while(next<values.length){const index=next++;output[index]=await transform(values[index]);}}));return output;}
const stable=value=>JSON.stringify(canonical(value));
function canonical(value){return Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;}
function once(cache,key,load,limit){if(cache.has(key)){const value=cache.get(key);cache.delete(key);cache.set(key,value);return value;}if(cache.size>=limit)cache.delete(cache.keys().next().value);const promise=Promise.resolve().then(load).catch(error=>{if(cache.get(key)===promise)cache.delete(key);throw error;});cache.set(key,promise);return promise;}
async function part(hash){
 if(!hashPattern.test(hash))throw Error('Invalid general-search asset hash');
 return once(parts,hash,async()=>{const response=await fetch('/search/terms/'+hash+'.json',{credentials:'omit'});if(!response.ok)throw Error('Search asset HTTP '+response.status);const raw=await response.arrayBuffer();if(raw.byteLength>16_000_000)throw Error('Search asset exceeds limit');const actual=[...new Uint8Array(await crypto.subtle.digest('SHA-256',raw))].map(n=>n.toString(16).padStart(2,'0')).join('');if(actual!==hash)throw Error('Search asset checksum mismatch');return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw));},128);
}
function directoryURL(source){const origin=globalThis.location?.origin||'https://hrkoyama.github.io',url=new URL(source,origin);if(url.origin!==origin||url.username||url.password||!safePath(url.pathname+url.search))throw Error('Invalid search corpus');if(!/^\/search\/(?:atlas-)?query-index\.json$/.test(url.pathname))return null;url.pathname=url.pathname.replace('query-index','paged-index');url.searchParams.set('parts',revision);return url.pathname+url.search;}
function validateHeader(data,source,url){
 const header=data.paged_search,documents=data.documents,version=new URL(source,'https://hrkoyama.github.io').searchParams.get('v'),kind=url.startsWith('/search/atlas-')?'atlas':'site';
 if(data.kind!=='site'||!header||header.version!==1||header.kind!==kind||header.max_unicode_gram!==UNICODE_GRAM_LENGTH||!hashPattern.test(data.source_sha256)||!Array.isArray(documents)||!documents.length||documents.length>2000||header.records!==documents.length||documents.some(doc=>!doc||typeof doc.text!=='string'||!safePath(doc.url)))throw Error('Invalid paged search index');
 if(version&&(!/^[a-f0-9]{12}$/.test(version)||!data.source_sha256.startsWith(version)))throw Error('Search source version mismatch');
 for(const[field,length]of[['record_hashes',documents.length],['vocabulary_hashes',header.vocabulary_ends?.length],['ascii_directories',DIRECTORY_BUCKETS],['unicode_directories',DIRECTORY_BUCKETS]])if(!Array.isArray(header[field])||header[field].length!==length||header[field].some(value=>!hashPattern.test(value)))throw Error('Invalid paged search directory');
 if(!Number.isInteger(header.word_count)||header.word_count<0||header.word_count>500000||!Array.isArray(header.vocabulary_ends)||header.vocabulary_ends.length>header.word_count||header.vocabulary_ends.some((end,index)=>!Number.isInteger(end)||end<0||end>=header.word_count||index>0&&end<=header.vocabulary_ends[index-1])||(header.vocabulary_ends.at(-1)??-1)!==header.word_count-1)throw Error('Invalid word block directory');
 return{header,documents};
}
/** Rank every record using the unchanged search engine; defer only result
 * metadata that the visitor has not requested to display. The complete engine
 * and all original corpora remain usable by existing consumers.
 */
export function loadPagedSearch(source){
 const url=directoryURL(source);let original,loaded;
 const legacy=()=>original||(original=loadPartitionedSearch(source).catch(error=>{original=null;throw error;}));
 if(!url)return legacy();
 async function load(){
  const response=await fetch(url,{credentials:'omit'});if(response.status===404)return null;if(!response.ok)throw Error('Search index HTTP '+response.status);
  const data=unpackSearchIndex(await response.json()),{header,documents}=validateHeader(data,source,url),maps=new Map(),records=new Map(),vocabularies=new Map();
  const docs=documents.map((doc,index)=>({...doc,[position]:index})),methods=new Map(docs.flatMap((doc,index)=>doc.method?[[doc.method.id,index]]:[]));
  async function statistics(term,unicode=false){
   const bucket=gramBucket(term),key=(unicode?'u':'a')+bucket;
   const map=await once(maps,key,async()=>{
    const value=await part((unicode?header.unicode_directories:header.ascii_directories)[bucket]);
    if(value.format!==(unicode?'search-unicode-grams-v2':'search-ascii-statistics-v1')||value.bucket!==bucket||unicode&&value.max_length!==UNICODE_GRAM_LENGTH||!Array.isArray(value.terms)||value.terms.length>500000)throw Error('Invalid general-search statistics');
    const result=new Map();let previous=null,postings=0;
    for(const row of value.terms){
     if(!Array.isArray(row)||row.length!==(unicode?3:2)||typeof row[0]!=='string'||!row[0]||row[0]!==normalize(row[0])||/\s/.test(row[0])||unicode&&(asciiTerm(row[0])||row[0].length>UNICODE_GRAM_LENGTH)||!unicode&&!/^[a-z0-9]{1,200}$/.test(row[0])||gramBucket(row[0])!==bucket||previous!==null&&row[0]<=previous||!Array.isArray(row[1])||row[1].length>docs.length)throw Error('Invalid search term');
     previous=row[0];let old=-1;
     for(const cell of row[1]){if(!Array.isArray(cell)||cell.length!==(unicode?2:3)||!Number.isInteger(cell[0])||cell[0]<=old||cell[0]>=docs.length||!Number.isInteger(cell[1])||cell[1]<1||cell[1]>255||!unicode&&![0,1].includes(cell[2])||++postings>2_000_000)throw Error('Invalid search posting');old=cell[0];}
     if(unicode){if(!Array.isArray(row[2])||row[2].length>header.word_count||row[2].some((id,index)=>!Number.isInteger(id)||id<0||id>=header.word_count||index>0&&id<=row[2][index-1]))throw Error('Invalid word membership');result.set(row[0],{postings:row[1],words:row[2]});}else result.set(row[0],row[1]);
    }
    return result;
   },64);return map.get(term)||(unicode?{postings:[],words:[]}:[]);
  }
  async function vocabulary(block){return once(vocabularies,block,async()=>{const value=await part(header.vocabulary_hashes[block]),start=block?header.vocabulary_ends[block-1]+1:0;if(value.format!=='search-word-block-v1'||value.start!==start||!Array.isArray(value.words)||value.words.length!==header.vocabulary_ends[block]-start+1)throw Error('Invalid search word block');let old=null;for(const row of value.words){if(!Array.isArray(row)||row.length!==2||typeof row[0]!=='string'||!row[0]||row[0].length>8_200_000||old!==null&&row[0]<=old||!Array.isArray(row[1])||!row[1].length||row[1].length>docs.length||row[1].some((id,index)=>!Number.isInteger(id)||id<0||id>=docs.length||index>0&&id<=row[1][index-1]))throw Error('Invalid search word membership');old=row[0];}return value;},128);}
  async function termStatistics(term){
   if(asciiTerm(term))return statistics(term);
   if(term.length<=UNICODE_GRAM_LENGTH)return(await statistics(term,true)).postings.map(([id,count])=>[id,count,1]);
   const probes=unicodeProbeTerms(term),lists=await Promise.all(probes.map(async probe=>(await statistics(probe,true)).words)),sets=lists.map(list=>new Set(list));lists.sort((a,b)=>a.length-b.length);
   const candidates=lists[0].filter(id=>sets.every(set=>set.has(id))),wanted=new Set(candidates),blocks=new Set(),counts=new Map();
   for(const id of candidates){let low=0,high=header.vocabulary_ends.length-1;while(low<high){const middle=(low+high)>>1;if(header.vocabulary_ends[middle]<id)low=middle+1;else high=middle;}blocks.add(low);}
   await mapLimit([...blocks],8,async block=>{const value=await vocabulary(block);value.words.forEach(([word,ids],offset)=>{if(!wanted.has(value.start+offset))return;const count=Math.min(255,word.split(term).length-1);if(count)for(const id of ids)counts.set(id,Math.min(255,(counts.get(id)||0)+count));});});
   return[...counts].sort(([a],[b])=>a-b).map(([id,count])=>[id,count,1]);
  }
  async function record(index){return once(records,index,async()=>{const value=unpackSearchIndex(await part(header.record_hashes[index]));const rows=value.kind==='atlas'?atlasDocuments(value):value.documents;if(value.kind!==header.kind||value.result_record?.version!==1||!Array.isArray(rows)||rows.length!==1)throw Error('Invalid search result record');const doc=rows[0];if(!doc||typeof doc.text!=='string'||!safePath(doc.url)||stable(rankingDocument(doc))!==stable(rankingDocument(documents[index])))throw Error('Search record metadata mismatch');return doc;},docs.length);}
  return async(query,language,scope)=>{
   const terms=queryTerms(query),stats=docs.map(()=>({counts:new Map(),matches:new Set()}));
   await Promise.all(terms.map(async term=>{for(const[id,count,match]of await termStatistics(term)){stats[id].counts.set(term,count);if(match)stats[id].matches.add(term);}}));
   const results=makeSearch(docs,stats)(query,language,scope);let methodResults;
   const fullMethods=()=>methodResults||(methodResults=(async()=>{
    const ids=[...new Set(results.filter(row=>row[position]===undefined&&row.kind==='method'&&methods.has(row.id)).map(row=>methods.get(row.id)))],full=await mapLimit(ids,8,record);
    const prepared=full.map(()=>({counts:new Map(),matches:new Set()}));
    return new Map(makeSearch(full,prepared)(query,language,scope).filter(row=>row.kind==='method').map(row=>[row.id,row]));
   })().catch(error=>{methodResults=null;throw error;}));
   for(const result of results)pending.set(result,async()=>{
    if(result[position]===undefined&&result.kind==='method'){const actual=(await fullMethods()).get(result.id);if(!actual)throw Error('Missing method result metadata');return actual;}
    const index=result[position];if(!Number.isInteger(index)||index<0||index>=docs.length)throw Error('Invalid result position');
    const doc=await record(index),flags={score:result.score};for(const key of['entityPriority','executionPriority'])if(Object.hasOwn(result,key))flags[key]=result[key];return{...doc,...flags};
   });
   return results;
  };
 }
 const prepared=new Map();
 return Promise.resolve(async(query,language='ja',scope='all')=>{
  const key=normalize(String(query).slice(0,200));if(!queryTerms(query).length)return[];
  if(identities.has(key)||!key.isWellFormed())return(await legacy())(query,language,scope);
  loaded??=load().catch(error=>{loaded=null;throw error;});const engine=await loaded;if(!engine)return(await legacy())(query,language,scope);
  return once(prepared,key+'\0'+language+'\0'+scope,()=>engine(query,language,scope),8);
 });
}
/** Only selected visible rows are hydrated; callers retain all ranked results. */
export function hydrateSearchResults(results){return mapLimit(results,8,result=>pending.has(result)?pending.get(result)():result);}
