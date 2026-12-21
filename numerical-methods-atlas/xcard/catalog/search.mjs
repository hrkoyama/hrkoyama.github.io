/* The single Atlas question/search provider: xCard IDs and source evidence. */
const ID=/^[A-Za-z0-9][A-Za-z0-9_.-]{0,199}$/;
const HEX=/^[a-f0-9]{64}$/;
const kindMap={method:'method',equation:'equation',problem:'problem',reference:'reference-solution',chapter:'chapter','execution-example':'case'};
const questionWords=new Set('what which when where why how should could would can do does is are the a an to of for in with and or please tell me about want need recommend suitable best use using solve find show explain compare method methods equation equations problem problems'.split(' '));
export function readQuestionState(value){
  const url=new URL(value,'https://hrkoyama.github.io');
  const hash=url.hash.slice(1);let state;
  if(/^(?:q|card|kind|state)=/.test(hash))state=new URLSearchParams(hash);
  else {let card='';try{card=decodeURIComponent(hash||'');}catch{}state=new URLSearchParams({card});}
  return {query:(state.get('q')||url.searchParams.get('q')||'').slice(0,500),card:state.get('card')||'',
    kind:state.get('kind')||url.searchParams.get('kind')||'',status:state.get('state')||''};
}
export function questionURL({query='',card='',kind='',status='',language='ja'}={}){
  const url=new URL('https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/');
  url.searchParams.set('lang',language==='en'?'en':'ja');
  if(!query&&!kind&&!status){if(card)url.hash=card;}
  else{const hash=new URLSearchParams();if(query)hash.set('q',String(query).slice(0,500));if(card)hash.set('card',card);if(kind)hash.set('kind',kind);if(status)hash.set('state',status);url.hash=hash.toString();}
  return url.pathname+url.search+url.hash;
}
function validateCorpus(corpus){
  if(corpus?.format!=='nan-xcard-search-v1'||!Array.isArray(corpus.cards)||!corpus.native||!corpus.bindings||!corpus.methods||!Array.isArray(corpus.library))throw Error('Invalid xCard retrieval corpus');
  const ids=new Set();
  for(const card of [...corpus.cards,...(corpus.overview?[corpus.overview]:[])]){
    if(!ID.test(card.id)||ids.has(card.id)||!HEX.test(card.sha256)||!(card.url==='cards/'+card.id+'.json'||card.overview&&card.id==='nan-atlas-agent-resource-catalog'&&card.url==='../cards/genesis_datacard_nan_atlas_agent_resource_catalog.json')||!Array.isArray(card.keywords))throw Error('Invalid xCard retrieval identity');
    ids.add(card.id);
  }
  for(const entry of corpus.library||[]){if(!entry.xcardIds?.length||entry.xcardIds.some(id=>!ids.has(id))||!HEX.test(entry.libraryEntry?.original?.sha256||''))throw Error('Invalid source-library xCard binding');}
  for(const binding of [...Object.values(corpus.bindings),...Object.values(corpus.methods),...corpus.library.map(entry=>({card_ids:entry.xcardIds,evidence:entry.libraryEntry.evidence}))]){
    if(!binding.card_ids?.length||binding.card_ids.some(id=>!ids.has(id)))throw Error('Unresolved xCard retrieval binding');
    for(const item of Object.values(binding.evidence||{})){
      if(!item.url?.startsWith('/numerical-methods-atlas/')||item.url.includes('..')||!item.path?.startsWith('numerical-methods-atlas/')||!HEX.test(item.sha256||''))throw Error('Unverified xCard source binding');
    }
  }
}
export function createXCardSearch(corpus,engineModule){
  validateCorpus(corpus);
  const {atlasSearch,makeSearch,normalize,excerpt}=engineModule;
  const cards=[...corpus.cards,...(corpus.overview?[corpus.overview]:[])],byId=new Map(cards.map(card=>[card.id,card]));
  const original=atlasSearch(corpus.native);
  const metadataDocuments=cards.map(card=>({
    id:'xcard:'+card.id,xcardId:card.id,url:questionURL({card:card.id}),
    title:card.name.ja||card.name.en,titleEn:card.name.en||card.name.ja,
    text:card.description,search_text:[card.id,card.legacy_id,card.description,...card.keywords].join(' '),
    headings:'',lang:card.name.ja&&card.name.en?'both':card.name.ja?'ja':'en',kind:card.kind,
    categoryJa:'数値計算資源',categoryEn:'Numerical computing resource',categoryText:'数値計算 Numerical computing'
  }));
  const libraryDocuments=(corpus.library||[]).map(row=>({...row,search_text:[row.libraryEntry.id,row.text,row.libraryEntry.translated_note].join(' ')}));
  const metadata=makeSearch([...metadataDocuments,...libraryDocuments]);
  const aliases=[...new Set(cards.flatMap(card=>[...Object.values(card.name),...card.keywords])
    .filter(value=>typeof value==='string'&&value.length>=2&&value.length<=100&&!questionWords.has(normalize(value))&&!['source','catalog','chapter','bibliography','collection','data','metadata','numerical','nan'].includes(normalize(value))))].sort((a,b)=>b.length-a.length);
  function binding(result){
    if(result.libraryEntry)return {card_ids:result.xcardIds,evidence:result.libraryEntry.evidence,kind:'bibliography',binding:'source-library'};
    if(result.xcardId)return {card_ids:[result.xcardId],evidence:{},kind:byId.get(result.xcardId).kind,binding:'card-metadata'};
    return result.method?.id?corpus.methods[result.method.id]:corpus.bindings[result.id];
  }
  function wrap(result,query,language){
    const bound=binding(result);if(!bound)throw Error('Search result has no xCard binding');
    const evidence=bound.evidence?.[language]||bound.evidence?.en||bound.evidence?.ja;
    return {source_id:result.id||result.method?.id,card_ids:bound.card_ids,source_kind:result.kind,
      source_url:evidence?.url||result.url,source:evidence||null,
      title:language==='en'?(result.titleEn||result.title||result.method?.name?.en):(result.title||result.titleEn||result.method?.name?.ja),
      excerpt:excerpt(result.text||result.method?.summary?.[language]||'',query,350),
      binding:bound.binding,score:result.score||0,legacy_result:result};
  }
  function nativeResults(query,language='ja'){
    return original(query,language,'atlas').map(row=>wrap(row,query,language));
  }
  function search(query='',language='ja',{kind='',status='',limit=50}={}){
    query=String(query).trim().slice(0,500);
    if(!['ja','en'].includes(language)||!Number.isInteger(limit)||limit<1||limit>2000)throw Error('Invalid xCard search options');
    const inputQuery=query,booksOnly=/(?:^|\s)type:book(?=\s|$)/i.test(query),papersOnly=/(?:^|\s)type:paper(?=\s|$)/i.test(query);
    query=query.replace(/(?:^|\s)type:(?:book|paper)(?=\s|$)/ig,' ').trim();
    const eligible=(card,match)=>(!kind||card.kind===kind||kind==='bibliography'&&match?.legacy_result?.libraryEntry)&&(!status||card.status===status)&&(!booksOnly||(match?.legacy_result?.libraryEntry?.type==='book'||card.publication_types?.includes('book')))&&(!papersOnly||(['article','inproceedings'].includes(match?.legacy_result?.libraryEntry?.type)||card.publication_types?.some(type=>['article','inproceedings'].includes(type))));
    if(!query&&!booksOnly&&!papersOnly)return {query:inputQuery,mode:'browse',cards:corpus.cards.filter(card=>eligible(card)),results:[],matched:corpus.cards.filter(card=>eligible(card)).length};
    const exact=cards.find(card=>normalize(card.id)===normalize(query));
    if(exact)return {query:inputQuery,mode:'identity',cards:eligible(exact)?[{...exact,matches:[]}]:[],matched:eligible(exact)?1:0,results:[]};
    let rows=query?nativeResults(query,language):libraryDocuments.map(row=>wrap(row,query,language)),mode='keywords';
    if(!rows.length&&/(?:[?？]|どう|どの|したい|には|解く|教えて|適した|\b(?:what|which|how|where|why|should|could|would|recommend)\b)/i.test(query)){
      const normalized=normalize(query);
      const recognized=aliases.filter(alias=>{
        const value=normalize(alias);if(!normalized.includes(value))return false;
        return /[\u3040-\u30ff\u3400-\u9fff]/.test(value)||new RegExp('(?:^|[^a-z0-9])'+value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?:$|[^a-z0-9])').test(normalized);
      }).slice(0,5);
      const tokens=[...new Set(normalized.split(' ').filter(word=>word.length>2&&!questionWords.has(word)))].slice(0,8);
      const probes=[...new Set([...recognized,...tokens])];
      const merged=new Map();
      for(const probe of probes)for(const result of nativeResults(probe,language)){
        const key=result.source_id||result.source_url;
        if(!merged.has(key))merged.set(key,{...result,question_matches:[],question_score:0});
        const entry=merged.get(key);entry.question_matches.push(probe);entry.question_score+=1+Math.min(2,(result.score||0)/20000);
      }
      rows=[...merged.values()].sort((a,b)=>b.question_score-a.question_score||(b.score-a.score));
      if(rows.length)mode='question-keywords';
    }
    const metaRows=metadata(query,language,'atlas').map(row=>wrap(row,query,language));
    const all=[...rows,...metaRows],selected=new Map();
    if(exact&&eligible(exact))selected.set(exact.id,{...exact,matches:[]});
    for(const result of all)for(const id of result.card_ids){
      const card=byId.get(id);if(!card||!eligible(card,result))continue;
      if(!selected.has(id))selected.set(id,{...card,matches:[]});
      const matches=selected.get(id).matches;
      if(matches.length<(result.legacy_result?.libraryEntry?1000:5)&&!matches.some(item=>item.source_id===result.source_id))matches.push(result);
    }
    return {query:inputQuery,mode,cards:[...selected.values()].slice(0,limit),matched:selected.size,results:all};
  }
  return {cards:corpus.cards,byId,search,nativeResults,sourceIndexSHA256:corpus.source_index_sha256,cardIndexSHA256:corpus.card_index_sha256};
}
let currentPromise;
export function loadXCardSearch({fetcher=globalThis.fetch,base=new URL('./',import.meta.url)}={}){
  if(currentPromise)return currentPromise;
  currentPromise=(async()=>{
    async function read(name,limit){
      const response=await fetcher(new URL(name,base),{cache:name.startsWith('search-receipt.')?'no-cache':'force-cache'});
      if(!response.ok)throw Error('xCard search resource unavailable: '+response.status);
      if(!response.body)throw Error('Empty xCard search response');
      const reader=response.body.getReader(),chunks=[];let length=0;
      try{for(;;){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>limit)throw Error('xCard search transfer budget exceeded');chunks.push(value);}}
      catch(error){await reader.cancel().catch(()=>{});throw error;}finally{reader.releaseLock();}
      const raw=new Uint8Array(length);let offset=0;for(const chunk of chunks){raw.set(chunk,offset);offset+=chunk.byteLength;}return raw;
    }
    const receipt=JSON.parse(new TextDecoder().decode(await read('search-receipt.json',512*1024)));
    if(receipt.format!=='nan-xcard-search-receipt-v1'||receipt.output.path!=='search-index.json'||!HEX.test(receipt.output.sha256)||!HEX.test(receipt.engine_sha256))throw Error('Invalid xCard search receipt');
    const raw=await read('search-index.json?v='+receipt.output.sha256.slice(0,12),24*1024*1024);
    const digest=await crypto.subtle.digest('SHA-256',raw);
    const hash=[...new Uint8Array(digest)].map(value=>value.toString(16).padStart(2,'0')).join('');
    if(hash!==receipt.output.sha256||raw.byteLength!==receipt.output.bytes)throw Error('xCard search checksum differs; reload to retry');
    const engine=await import('../../../search/engine.mjs?v='+receipt.engine_sha256.slice(0,12));
    return createXCardSearch(JSON.parse(new TextDecoder().decode(raw)),engine);
  })().catch(error=>{currentPromise=null;throw error;});
  return currentPromise;
}
