// Generated from frontend/search/genre-index.mjs by scripts/search_assets.py. Edit the source template.
/** Genre-local full text and a deliberately small, separately labelled overview.
 * Query text stays in this browser. Network URLs are fixed manifest/hash paths.
 */
import {makeSearch,normalize,queryTerms,searchVocabulary} from './engine.mjs?v=2b5c56b0f8e4';

const FORMAT='genre-search-v2',MAX_BYTES=24*1024*1024,CACHE_BYTES=48*1024*1024;
const intents=new Set(['実行','コード','テスト','入力','検証','再現','ダウンロード','run','code','test','tests','execute','execution','runnable','reproduce','validation','input','download','example']);
const hex=bytes=>Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
const hash=async bytes=>hex(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)));
const utf8=new TextEncoder();
export function routingGrams(query){
 const terms=queryTerms(query).filter(term=>!intents.has(term)),grams=[];
 for(const term of terms){const chars=Array.from(normalize(term));if(chars.length<3)continue;
  grams.push(chars.slice(0,3).join(''),chars.slice(-3).join(''));
 }
 return [...new Set(grams)];
}
async function boundedBytes(stream,limit){
 const reader=stream.getReader(),parts=[];let length=0;
 try{for(;;){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>limit)throw Error('Search response exceeds its declared limit');parts.push(value);}}
 catch(error){await reader.cancel().catch(()=>{});throw error;}finally{reader.releaseLock();}
 const raw=new Uint8Array(length);let offset=0;for(const part of parts){raw.set(part,offset);offset+=part.byteLength;}return raw;
}
function assetPath(path){
 if(typeof path!=='string'||!/^\/search\/genres\/[a-z0-9/._-]+$/.test(path)||path.includes('..')||path.includes('//'))throw Error('Unsafe search asset path');return path;
}
function descriptor(value){
 if(!value||!/^[a-f0-9]{64}$/.test(value.sha256)||!Number.isSafeInteger(value.bytes)||value.bytes<1||value.bytes>MAX_BYTES||!Number.isSafeInteger(value.gzip_bytes)||value.gzip_bytes<1||value.gzip_bytes>MAX_BYTES)throw Error('Invalid search asset descriptor');
 assetPath(value.url);assetPath(value.gzip);if(value.gzip!==value.url+'.gz'||!value.url.endsWith('.'+value.sha256+'.json'))throw Error('Unbound search asset hash');return value;
}
async function parallel(values,operation,limit=4){
 const result=new Array(values.length);let next=0;
 await Promise.all(Array.from({length:Math.min(limit,values.length)},async()=>{for(;;){const index=next++;if(index>=values.length)return;result[index]=await operation(values[index]);}}));return result;
}

export async function loadGenreSearch(url='/search/genres/manifest.json',options={}){
 if(url!=='/search/genres/manifest.json')throw Error('Unknown search manifest');
 const fetcher=options.fetcher||fetch,cache=new Map(),gramShards=new Map();let cachedBytes=0;
 async function response(path,limit,noCache=false){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
  try{const result=await fetcher(assetPath(path),{cache:noCache?'no-cache':'force-cache',signal:controller.signal});if(!result.ok||!result.body)throw Error('Search request failed');return await boundedBytes(result.body,limit);}
  finally{clearTimeout(timer);}
 }
 async function load(value){
  descriptor(value);const key=value.url;
  if(cache.has(key)){const entry=cache.get(key);cache.delete(key);cache.set(key,entry);return entry.promise;}
  const entry={bytes:value.bytes,promise:null};
  entry.promise=(async()=>{
   const zipped=typeof DecompressionStream==='function';let raw=await response(zipped?value.gzip:value.url,Math.max(value.bytes,value.gzip_bytes)+128);
   if(zipped&&raw[0]===31&&raw[1]===139)raw=await boundedBytes(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip')),value.bytes);
   if(raw.byteLength!==value.bytes||await hash(raw)!==value.sha256)throw Error('Search asset integrity mismatch');
   const result=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(raw));if(result.format!==FORMAT)throw Error('Unknown search data format');return result;
  })().catch(error=>{if(cache.get(key)===entry){cache.delete(key);cachedBytes-=entry.bytes;}throw error;});
  cache.set(key,entry);cachedBytes+=entry.bytes;
  while(cachedBytes>CACHE_BYTES&&cache.size>1){const [old,first]=cache.entries().next().value;cache.delete(old);cachedBytes-=first.bytes;}
  return entry.promise;
 }
 const root=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(await response(url,256000,true)));
 if(root.format!==FORMAT||!Array.isArray(root.genres)||root.genres.length>24||root.overview_gzip_bytes>root.overview_gzip_budget_bytes)throw Error('Invalid search manifest');
 const genres=new Map();for(const genre of root.genres){if(!/^[a-z0-9-]+$/.test(genre.id)||genres.has(genre.id))throw Error('Invalid search genre');descriptor(genre.overview);descriptor(genre.manifest);genres.set(genre.id,genre);}
 async function overview(query,language='ja',scope='all'){
  const selected=scope==='all'||scope==='all-full'?root.genres:[genres.get(scope)];if(selected.some(g=>!g))throw Error('Unknown search scope');
  const groups=await parallel(selected,g=>load(g.overview));return makeSearch(groups.flatMap(g=>g.documents))(query,language,'all');
 }
 async function shardFor(gram){
  if(!gramShards.has(gram))gramShards.set(gram,hash(utf8.encode(gram)).then(value=>parseInt(value.slice(0,2),16)));
  const result=await gramShards.get(gram);if(gramShards.size>512)gramShards.delete(gramShards.keys().next().value);return result;
 }
 async function fullGenre(genre,view,query){
  const manifest=await load(genre.manifest),corpus=manifest.views?.[view];if(!corpus)throw Error('Search view unavailable');
  if(![1,2,4,8,16,32].includes(corpus.routing_shards))throw Error('Invalid search routing layout');
  let mask=(1n<<64n)-1n;const grams=routingGrams(query);
  const shards=(await Promise.all(grams.map(shardFor))).map(value=>value%corpus.routing_shards);
  const routes=new Map(await parallel([...new Set(shards)],async id=>[id,corpus.routing[id]?await load(corpus.routing[id]):{grams:{}}]));
  for(let i=0;i<grams.length;i++){const bits=routes.get(shards[i]).grams[grams[i]];if(bits!==undefined&&!/^[a-f0-9]{16}$/.test(bits))throw Error('Invalid search routing mask');mask&=bits?BigInt('0x'+bits):0n;}
  const selected=Object.entries(corpus.documents).filter(([bucket])=>{if(!/^(?:[0-9]|[1-5][0-9]|6[0-3])$/.test(bucket))throw Error('Invalid search bucket');return (mask&(1n<<BigInt(bucket)))!==0n;});
  const groups=await parallel(selected,async([bucket,asset])=>{const result=await load(asset);if(result.bucket!==Number(bucket)||result.view!==view||!Array.isArray(result.documents))throw Error('Mixed search corpus');return result.documents;});
  const identities=corpus.identities?(await load(corpus.identities)).documents:[];
  const merged=new Map(groups.flat().map(document=>[document.url,document]));
  for(const document of identities)if(!merged.has(document.url))merged.set(document.url,document);
  return [...merged.values()].sort((a,b)=>a.url.localeCompare(b.url));
 }
 async function search(query,language='ja',scope='all'){
  if(!queryTerms(query).length)return [];
  if(scope==='all')return overview(query,language,scope);
  const selected=scope==='all-full'?root.genres:[genres.get(scope)];if(selected.some(g=>!g))throw Error('Unknown search scope');
  const groups=await parallel(selected,g=>fullGenre(g,scope==='atlas'?'atlas':'site',query));
  const documents=groups.flat(),vocabulary=documents.map(d=>d._search_vocabulary??searchVocabulary(d.search_text||d.text));
  return makeSearch(documents,vocabulary)(query,language,scope==='atlas'?'atlas':'all');
 }
 async function preview(query,language='ja',scope='all'){
  if(scope==='atlas'){
   const genre=genres.get('atlas'),manifest=await load(genre.manifest),identities=manifest.views?.atlas?.identities;
   if(identities){const found=makeSearch((await load(identities)).documents)(query,language,'atlas');if(found.some(row=>row.kind==='method'))return found;}
  }
  return overview(query,language,scope);
 }
 search.overview=overview;search.preview=preview;search.manifest=root;return search;
}
export const hydrateSearchResults=async results=>results;
