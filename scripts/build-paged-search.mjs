/** Complete general-query ranking and selective result metadata from frozen text.
 * No scientific program, reference input, figure or distribution is executed.
 */
import{readFileSync}from'node:fs';import{resolve}from'node:path';import{fileURLToPath}from'node:url';import{createHash}from'node:crypto';import assert from'node:assert/strict';
import{unpackSearchIndex}from'../search/compact-index.mjs';import{atlasDocuments,searchVocabulary,safePath}from'../search/engine.mjs';import{DIRECTORY_BUCKETS,gramBucket}from'../search/partition-routing.mjs';
import{UNICODE_GRAM_LENGTH,asciiTerm,rankingDocument}from'../frontend/search/paged-routing.mjs';
function* grams(body){for(let start=0;start<body.length;start++){if(body[start]===' '||start>0&&/[\uD800-\uDBFF]/.test(body[start-1])&&/[\uDC00-\uDFFF]/.test(body[start]))continue;for(let size=1;size<=UNICODE_GRAM_LENGTH&&start+size<=body.length;size++){if(body[start+size-1]===' ')break;const term=body.slice(start,start+size);if(!asciiTerm(term)&&term.isWellFormed())yield[term,start,start+size];}}}
export function unicodeGramStatistics(bodies){
 const buckets=Array.from({length:DIRECTORY_BUCKETS},()=>new Map()),memberships=new Map();let postings=0,terms=0,wordRefs=0;
 function entry(term){const map=buckets[gramBucket(term)];if(!map.has(term)){map.set(term,{postings:[],words:[]});if(++terms>4_000_000)throw Error('Unicode gram vocabulary exceeds resource limit');}return map.get(term);}
 for(let id=0;id<bodies.length;id++){
  const body=bodies[id],counts=new Map(),ends=new Map();
  for(const[term,start,end]of grams(body)){const count=counts.get(term)||0;if(count>=255||start<(ends.get(term)||0))continue;counts.set(term,count+1);ends.set(term,end);}
  for(const[term,count]of counts){entry(term).postings.push([id,count]);if(++postings>25_000_000)throw Error('Unicode gram postings exceed resource limit');}
  for(const word of new Set(body.split(' ').filter(word=>word&&!asciiTerm(word)))){if(!memberships.has(word))memberships.set(word,[]);memberships.get(word).push(id);}
 }
 const words=[...memberships].sort(([a],[b])=>a<b?-1:a>b?1:0);if(words.length>500000)throw Error('Unicode word vocabulary exceeds resource limit');
 words.forEach(([word],id)=>{for(const term of new Set([...grams(word)].map(row=>row[0]))){entry(term).words.push(id);if(++wordRefs>16_000_000)throw Error('Unicode word memberships exceed resource limit');}});
 return{words,directories:buckets.map((map,bucket)=>({format:'search-unicode-grams-v2',bucket,max_length:UNICODE_GRAM_LENGTH,terms:[...map].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([term,value])=>[term,value.postings,value.words])}))};
}
export function* buildPagedSearch(root=fileURLToPath(new URL('../',import.meta.url))){
 for(const kind of['atlas','site']){
  const prefix=kind==='atlas'?'atlas-':'',raw=readFileSync(resolve(root,'search/'+prefix+'query-index.json')),source=unpackSearchIndex(JSON.parse(raw)),metadata=unpackSearchIndex(JSON.parse(readFileSync(resolve(root,'search/'+prefix+'route-index.json'))));
  const documents=kind==='atlas'?atlasDocuments(source):source.documents,metadataDocs=kind==='atlas'?atlasDocuments(metadata):metadata.documents;
  assert.equal(documents.length,metadataDocs.length);assert.ok(documents.length<=2000&&documents.every(doc=>typeof doc.text==='string'&&safePath(doc.url)));
  const bodies=documents.map(doc=>searchVocabulary(doc.search_text||doc.text));
  for(let index=0;index<documents.length;index++){const{search_text,...row}=(kind==='atlas'?metadata.entries[index]:metadataDocs[index]);if(row.atlasEntry){const{search_text,...entry}=row.atlasEntry;row.atlasEntry=entry;}yield{kind,type:'record',index,value:{format:'compact-search-v1',kind,[kind==='atlas'?'entries':'documents']:[row],terms:[],vocabulary_encoding:'unicode-prefix-flat-v1',result_record:{version:1}}};}
  const{words,directories}=unicodeGramStatistics(bodies),ends=[];let start=0,size=0,block=[];
  function flush(){const value={kind,type:'vocabulary',index:ends.length,value:{format:'search-word-block-v1',start,words:block}};ends.push(start+block.length-1);start+=block.length;size=0;block=[];return value;}
  for(const row of words){const length=Buffer.byteLength(JSON.stringify(row));if(block.length&&(block.length>=32||size+length>24576))yield flush();block.push(row);size+=length;}
  if(block.length)yield flush();
  for(const value of directories)yield{kind,type:'unicode',index:value.bucket,value};
  yield{kind,type:'index',value:{format:'compact-search-v1',kind:'site',documents:metadataDocs.map(rankingDocument),terms:[],vocabulary_encoding:'unicode-prefix-flat-v1',source_sha256:createHash('sha256').update(raw).digest('hex'),paged_search:{version:1,kind,records:documents.length,max_unicode_gram:UNICODE_GRAM_LENGTH,word_count:words.length,vocabulary_ends:ends,ascii_directories:metadata.partitioned_search.directories}}};
 }
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))for(const row of buildPagedSearch())process.stdout.write(JSON.stringify(row)+'\n');
