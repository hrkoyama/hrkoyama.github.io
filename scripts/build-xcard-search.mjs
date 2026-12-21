// Build the one xCard-governed Atlas retrieval corpus. No scientific execution.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {unpackSearchIndex} from '../search/compact-index.mjs';
import {configureLocale,translateText} from '../numerical-methods-atlas/i18n.js';
import {goals} from '../search/goals-data.mjs';
import {atlasDocuments} from '../search/engine.mjs';
const root=new URL('../',import.meta.url), folder='numerical-methods-atlas/xcard/catalog/';
const sha=raw=>createHash('sha256').update(raw).digest('hex');
const bytes=path=>readFileSync(new URL(path,root));
const json=path=>JSON.parse(bytes(path));
const normal=value=>String(value||'').normalize('NFKC').toLowerCase().replace(/[‐‑‒–—−-]/g,' ').replace(/\s+/g,' ').trim();
if(process.argv.includes('--receipt-check')){
 const receipt=json(folder+'search-receipt.json');if(receipt.format!=='nan-xcard-search-receipt-v1'||receipt.output.path!=='search-index.json')throw Error('Invalid xCard search receipt');
 for(const [path,expected]of Object.entries(receipt.inputs)){if(sha(bytes(path))!==expected)throw Error('Stale xCard search input: '+path);}
 const raw=bytes(folder+receipt.output.path);if(sha(raw)!==receipt.output.sha256||raw.length!==receipt.output.bytes)throw Error('Stale xCard search corpus');
 console.log(JSON.stringify({checked:'xcard-search-receipt',resource_cards:receipt.resource_cards,source_documents:receipt.source_documents}));process.exit(0);
}
const index=json(folder+'index.json'), files=json(folder+'files.json').files;
const fileMap=new Map(files.map(file=>[file.path,file]));
const nativeBytes=bytes('search/atlas-query-index.json'), native=JSON.parse(nativeBytes);
const documents=atlasDocuments(unpackSearchIndex(native));
const cards=index.cards.map(row=>{
  const raw=bytes(folder+row.url);if(sha(raw)!==row.sha256)throw Error('Card checksum differs: '+row.id);
  const card=JSON.parse(raw);
  return {...row,description:card.description,keywords:card.keywords,urls:card.atlas.urls,publication_types:[...new Set(card.atlas.records.map(record=>record.type).filter(Boolean))]};
});
const overviewPath='numerical-methods-atlas/xcard/cards/genesis_datacard_nan_atlas_agent_resource_catalog.json';
const overviewRaw=bytes(overviewPath),overviewCard=JSON.parse(overviewRaw);
const overview={id:overviewCard.id,kind:'overview',overview:true,name:{ja:'数値計算アトラス総合案内',en:overviewCard.name},status:'source-catalog',legacy_id:overviewCard.id,
  summary:{en:overviewCard.description},description:overviewCard.description,keywords:overviewCard.keywords,
  url:'../cards/genesis_datacard_nan_atlas_agent_resource_catalog.json',sha256:sha(overviewRaw),
  markdown_url:'overview/genesis_datacard_nan_atlas_agent_resource_catalog.md',markdown_sha256:sha(bytes(folder+'overview/genesis_datacard_nan_atlas_agent_resource_catalog.md')),
  registry_type:'data_card',media_type:'text/vnd.genesis.data-card+markdown',urls:{source:overviewCard.persistent_id}};
const ids=new Set([...cards.map(card=>card.id),overview.id]);
const aliases=new Map(), routes=new Map();
function route(value){
  try{const u=new URL(value,'https://hrkoyama.github.io');if(u.origin!=='https://hrkoyama.github.io')return null;u.searchParams.delete('lang');return u.pathname+u.search+u.hash;}catch{return null;}
}
function add(map,key,id){if(!key)return;if(!map.has(key))map.set(key,new Set());map.get(key).add(id);}
for(const card of cards){
  add(aliases,card.kind+':'+normal(card.legacy_id),card.id);
  add(aliases,card.kind+':'+normal(card.id),card.id);
  for(const value of Object.values(card.urls||{}))if(typeof value==='string')add(routes,route(value),card.id);
}
const kinds={method:'method',equation:'equation',problem:'problem',reference:'reference-solution',chapter:'chapter','execution-example':'case'};
const sourceCache=new Map();
function source(value){
  const url=route(value);if(!url)return null;
  const u=new URL(url,'https://hrkoyama.github.io');
  const path=u.pathname.replace(/^\//,'')+(u.pathname.endsWith('/')?'index.html':'');
  const file=fileMap.get(path);const cardInterface=path.startsWith('numerical-methods-atlas/xcard/')&&path.endsWith('.html');if(!file&&!cardInterface)return null;
  if(!sourceCache.has(path)){
    const local=new URL(path,root);
    sourceCache.set(path,{path,...(file?{git_blob_sha1:file.git_blob_sha1}:{source_card:overview.id}),...(existsSync(local)?{sha256:sha(readFileSync(local))}:{})});
  }
  const localized=new URL(value,'https://hrkoyama.github.io');
  return {url:localized.pathname+localized.search+localized.hash,...sourceCache.get(path)};
}
const bindings={},methods={},statistics={typed:0,url:0,file:0,collection:0};
const goalResources=[...new Map(goals.flatMap(goal=>goal.resources||[]).map(resource=>[resource.id,resource])).values()];
const retrievalDocuments=[...documents,...goalResources.map(method=>({id:'goal-resource:'+method.id,kind:'equation',atlasEntry:{id:method.id},method,routes:method.reading}))];
for(const doc of retrievalDocuments){
  let targets=new Set();const kind=kinds[doc.kind];
  const candidates=[doc.method?.id,doc.atlasEntry?.search_navigation?.id,doc.atlasEntry?.id,doc.id,
    String(doc.id).replace(/^(?:reading|equation|reference|problem|execution|example)-/,'')].filter(Boolean);
  if(kind)for(const key of candidates)for(const id of aliases.get(kind+':'+normal(key))||[])targets.add(id);
  if(!targets.size&&Object.values(doc.routes||{}).some(url=>String(url).startsWith('/numerical-methods-atlas/xcard/')))targets.add(overview.id);
  let mode='typed';
  if(!targets.size){mode='url';for(const value of Object.values(doc.routes||{}))for(const id of routes.get(route(value))||[])targets.add(id);}
  if(!targets.size){mode='file';for(const value of Object.values(doc.routes||{})){
    const evidence=source(value);for(const id of fileMap.get(evidence?.path)?.cards||[])targets.add(id);
  }}
  if(!targets.size){mode='collection';targets.add('nma-collection-published-files');}
  if([...targets].some(id=>!ids.has(id)))throw Error('Unbound xCard reference: '+doc.id);
  const evidence=Object.fromEntries(Object.entries(doc.routes||{}).map(([language,url])=>[language,source(url)]).filter(([,value])=>value));
  if(!Object.keys(evidence).length)throw Error('No declared public source file: '+doc.id);
  const binding={card_ids:[...targets].sort(),kind:doc.kind,evidence,binding:mode};
  bindings[doc.id]=binding;if(doc.method?.id)methods[doc.method.id]=binding;statistics[mode]++;
}
// The former bibliography filter had a separate320-record source. Preserve
// every record and its publication-type rule, bound to the containing xCard.
const libraryPath='numerical-methods-atlas/references.json',coveragePath='numerical-methods-atlas/coverage.json';
const publicationTypes=new Map(json(coveragePath).publications.map(record=>[record.id,record.type]));
const librarySource=source('/'+libraryPath);
if(!librarySource)throw Error('Unbound original reference library');
const chapterBinding=Object.values(bindings).find(binding=>binding.kind==='chapter'&&binding.card_ids.includes('nma-chapter-references'));
if(!chapterBinding)throw Error('Missing reference chapter binding');
const referenceBody=bytes('numerical-methods-atlas/en/read/references/index.html').toString('utf8').replace(/<[^>]*>/g,' ').replace(/&(?:amp|quot|apos|lt|gt);/g,' ');
const letters=value=>String(value).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const referenceText=letters(referenceBody);
configureLocale(json('numerical-methods-atlas/locales/messages.json'),'ja');
const library=json(libraryPath).map((record,index)=>{
 const inChapter=referenceText.includes(letters(record.title));
 const recordSource={...librarySource,url:librarySource.url+'#/'+index,pointer:'/'+index};
 const evidence={ja:recordSource,en:recordSource};
 const targets=[...new Set([...(inChapter?chapterBinding.card_ids:[]),...fileMap.get(libraryPath).cards])];
 return {id:'library:'+record.id,xcardIds:targets,title:record.title,titleEn:record.title,
  text:[record.author,record.year,record.title,record.journal,record.publisher,record.institution,record.note,record.doi,record.source].filter(Boolean).join(' · '),
  url:evidence.en.url,lang:'both',kind:'bibliography',headings:'',
  libraryEntry:{id:record.id,translated_note:translateText(record.note),type:publicationTypes.get(record.id)||'',record,evidence,
    original:recordSource,containing_pages:inChapter?chapterBinding.evidence:{}},categoryJa:'文献',categoryEn:'Bibliography'};
});
const inputPaths=['numerical-methods-atlas/i18n.js','numerical-methods-atlas/locales/messages.json',libraryPath,coveragePath,overviewPath,folder+'index.json',folder+'files.json','search/atlas-query-index.json',
  'scripts/build-xcard-search.mjs',folder+'search.mjs','search/engine.mjs','search/method-search.mjs','search/compact-index.mjs','search/navigation.mjs','search/goals-data.mjs',...sourceCache.keys()];
const inputs=Object.fromEntries(inputPaths.map(path=>[path,sha(bytes(path))]));
const corpus={format:'nan-xcard-search-v1',cards,overview,native,bindings,methods,
  library,scope:'Every search result resolves through a published xCard. The source corpus preserves existing Atlas text, aliases and execution/identity ranking. Scientific results are inherited evidence.',
  source_index_sha256:inputs['search/atlas-query-index.json'],card_index_sha256:inputs[folder+'index.json']};
const raw=Buffer.from(JSON.stringify(corpus)+'\n');
if(raw.length>24*1024*1024)throw Error('xCard search corpus exceeds its transfer budget');
const receipt={format:'nan-xcard-search-receipt-v1',inputs,output:{path:'search-index.json',sha256:sha(raw),bytes:raw.length},
  engine_sha256:inputs['search/engine.mjs'],resource_cards:cards.length,source_documents:documents.length,library_records:library.length,statistics};
const receiptRaw=Buffer.from(JSON.stringify(receipt)+'\n');
if(process.argv.includes('--stdout')){process.stdout.write(raw);process.exit(0);}
if(process.argv.includes('--check')){
  for(const [path,data]of [[folder+'search-index.json',raw],[folder+'search-receipt.json',receiptRaw]])if(!bytes(path).equals(data))throw Error('Stale xCard search output: '+path);
}else{
  writeFileSync(new URL(folder+'search-index.json',root),raw);writeFileSync(new URL(folder+'search-receipt.json',root),receiptRaw);
}
console.log(JSON.stringify({resource_cards:cards.length,source_documents:documents.length,bytes:raw.length,bindings:statistics,regenerated:!process.argv.includes('--check')}));
