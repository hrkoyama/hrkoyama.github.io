/** Exact search statistics and a complete Unicode fallback, from existing text.
 * This is a text-index builder. No scientific source or solver is executed.
 */
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {unpackSearchIndex} from '../search/compact-index.mjs';
import {atlasDocuments,searchVocabulary,safePath,normalize,queryTerms} from '../search/engine.mjs';
import {gramBucket,DIRECTORY_BUCKETS,identityTexts,unicodeQueryTerms} from '../search/partition-routing.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const bytes=value=>Buffer.from(JSON.stringify(value)+'\n');
const sha=value=>createHash('sha256').update(value).digest('hex');
const runs=text=>[...String(text).matchAll(/[a-z0-9]+/g)].map(match=>match[0]);

// Aho-Corasick counts all known ASCII query terms in linear text order. The
// per-pattern end offset makes counts non-overlapping, exactly like split().
export function counter(patterns){
 const nodes=[{next:new Map(),fail:0,out:[]}];
 patterns.forEach((pattern,id)=>{let n=0;for(let offset=0;offset<pattern.length;offset++){const char=pattern[offset];if(!nodes[n].next.has(char)){nodes[n].next.set(char,nodes.length);nodes.push({next:new Map(),fail:0,out:[]});}n=nodes[n].next.get(char);}nodes[n].out.push(id);});
 const queue=[...nodes[0].next.values()];
 for(let i=0;i<queue.length;i++){const n=queue[i];for(const [char,child]of nodes[n].next){queue.push(child);let f=nodes[n].fail;while(f&&!nodes[f].next.has(char))f=nodes[f].fail;nodes[child].fail=nodes[f].next.get(char)||0;nodes[child].out.push(...nodes[nodes[child].fail].out);}}
 return text=>{
  const counts=new Map(),ends=new Map();let state=0;
  for(let offset=0;offset<text.length;offset++){
   const char=text[offset];while(state&&!nodes[state].next.has(char))state=nodes[state].fail;state=nodes[state].next.get(char)||0;
   for(const id of nodes[state].out){const end=offset+1;if(end-patterns[id].length<(ends.get(id)||0)||(counts.get(id)||0)>=255)continue;counts.set(id,(counts.get(id)||0)+1);ends.set(id,end);}
  }
  return counts;
 };
}

export function partitionWords(documents){
 const bodies=documents.map(doc=>searchVocabulary(doc.search_text||doc.text));
 const inverted=new Map(),known=unicodeQueryTerms(documents,queryTerms);
 documents.forEach((doc,id)=>{
  for(const word of bodies[id].split(' ').filter(Boolean)){if(!inverted.has(word))inverted.set(word,[]);inverted.get(word).push(id);}
  const identities=identityTexts(doc);
  for(const word of runs(bodies[id]+' '+normalize(identities.join(' '))))if(word.length<=200)known.add(word);
 });
 const words=[...inverted].sort(([a],[b])=>a<b?-1:a>b?1:0);
 if(words.length>500000||words.reduce((n,[word])=>n+word.length,0)>8200000)throw Error('Vocabulary exceeds existing limits');
 const patterns=[...known].sort(),count=counter(patterns),buckets=Array.from({length:DIRECTORY_BUCKETS},()=>new Map()),unicodeBuckets=Array.from({length:DIRECTORY_BUCKETS},()=>new Map());
 bodies.forEach((body,id)=>{
  const matches=new Set(runs(body));
  for(const [termId,occurrences]of count(body)){
   const term=patterns[termId],ascii=/^[a-z0-9]+$/.test(term),bucket=(ascii?buckets:unicodeBuckets)[gramBucket(term)];if(!bucket.has(term))bucket.set(term,[]);
   bucket.get(term).push([id,occurrences,ascii?(matches.has(term)?1:0):1]);
  }
 });
 const directories=buckets.map((map,bucket)=>({format:'search-ascii-statistics-v1',bucket,terms:[...map].sort(([a],[b])=>a<b?-1:a>b?1:0)}));
 const unicodeDirectories=unicodeBuckets.map((map,bucket)=>({format:'search-unicode-statistics-v1',bucket,terms:[...map].sort(([a],[b])=>a<b?-1:a>b?1:0)}));
 return {words,directories,unicodeDirectories,wordCount:words.length};
}

export function buildQueryShards(directory=root){
 const folder=resolve(directory,'search/terms');mkdirSync(folder,{recursive:true});
 function store(value){const raw=bytes(value),hash=sha(raw),path=resolve(folder,hash+'.json');if(existsSync(path)){if(!readFileSync(path).equals(raw))throw Error('Changed immutable term asset');}else writeFileSync(path,raw);return hash;}
 for(const kind of ['atlas','site']){
  const original=readFileSync(resolve(directory,'search',kind==='atlas'?'atlas-query-index.json':'query-index.json'));
  const data=unpackSearchIndex(JSON.parse(original));
  const documents=(kind==='atlas'?atlasDocuments(data):data.documents).filter(doc=>doc&&typeof doc.text==='string'&&safePath(doc.url));
  const {words,directories,unicodeDirectories,wordCount}=partitionWords(documents),field=kind==='atlas'?'entries':'documents';
  const output={format:'compact-search-v1',kind,[field]:data[field].map(({search_text,...row})=>row),terms:[],vocabulary_encoding:'unicode-prefix-flat-v1',details:data.details,source_index:data.source_index,
   partitioned_search:{version:1,source_sha256:sha(original),records:documents.length,word_count:wordCount,
    fallback:{words},directories:directories.map(store),unicode_directories:unicodeDirectories.map(store)}};
  writeFileSync(resolve(directory,'search',kind==='atlas'?'atlas-route-index.json':'route-index.json'),bytes(output));
 }
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))buildQueryShards();
