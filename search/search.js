// Generated from frontend/search/search.js by scripts/search_assets.py. Edit the source template.
import {excerpt,safePath} from './engine.mjs?v=2b5c56b0f8e4';
import {loadSearchDetail} from './compact-index.mjs?v=5ac38c56172d';
import {loadGenreSearch,hydrateSearchResults} from './genre-index.mjs?v=c2127f4656d5';
import {appendMethodCard} from './method-search.mjs?v=4e232938761d';
import {appendSearchNavigation,publicNavigationPath} from './navigation.mjs?v=cbd24e09fe05';
const main = document.querySelector('[data-search-index]');
const input = document.querySelector('#search-query');
const status = document.querySelector('#search-status');
const results = document.querySelector('#search-results');
const more = document.querySelector('#search-more');
const examples = document.querySelector('#search-examples');
const scopeControl=document.querySelector('#search-scope');
const related=document.querySelector('#search-related');
const relatedTitle=document.querySelector('#search-related-title');
const relatedRows=document.querySelector('#search-related-results');
const locale = () => ['ja','en'].includes(new URLSearchParams(location.search).get('lang')) ? new URLSearchParams(location.search).get('lang') : document.documentElement.lang === 'en' ? 'en' : 'ja';
const phrases = {
  ja: {loading:'検索対象を読み込んでいます…',ready:'公開ページ・資料 {count} 件を検索できます。',found:'「{query}」：{count} 件',none:'「{query}」に一致するページはありません。短い語や別の表記でお試しください。',failed:'検索データを読み込めませんでした。接続を確認して、もう一度お試しください。',ja:'日本語',en:'English',both:'日本語・English'},
  en: {loading:'Loading the search index…',ready:'Search {count} public pages and resources.',found:'{count} results for “{query}”',none:'No results for “{query}”. Try a shorter term or another spelling.',failed:'The search index could not be loaded. Check your connection and try again.',ja:'日本語',en:'English',both:'Japanese / English'}
};
const words = (key,values={}) => {
 let text=phrases[locale()][key];
 if(locale()==='en'&&key==='found'&&values.count===1)text=text.replace('{count} results','{count} result');
 return Object.entries(values).reduce((text,[key,value])=>text.replaceAll('{'+key+'}',String(value)),text);
};
let matches=[], query='', shown=20, version=0, relatedExcerpts=[];
const engines=new Map();
function readQuery() {
  return (new URLSearchParams(location.hash.slice(1)).get('q') || '').trim().slice(0,200);
}
function label(doc) { return locale()==='en' && doc.titleEn ? doc.titleEn : doc.title; }
let rowVersion=0;
async function showRows() {
  const ticket=version,view=++rowVersion;
  relatedExcerpts=[];
  const direct=matches.filter(doc=>doc.kind==='method' || doc.executionPriority || doc.entityPriority);
  const pages=matches.filter(doc=>doc.kind!=='method' && !doc.executionPriority && !doc.entityPriority);
  results.setAttribute('aria-busy','true');more.disabled=true;
  let visible;
  try{visible=await hydrateSearchResults([...direct,...pages.slice(0,shown)]);}finally{if(ticket===version&&view===rowVersion){results.setAttribute('aria-busy','false');more.disabled=false;}}
  if(ticket!==version||view!==rowVersion)return;
  const fragment = document.createDocumentFragment(),secondary=document.createDocumentFragment();
  for (const doc of visible) {
    if(doc.kind==='method'){
      const item=document.createElement('li');appendMethodCard(item,doc,locale());fragment.append(item);continue;
    }
    const path = publicNavigationPath(doc.routes?.[locale()] || doc.url);
    if (!path) continue;
    const item=document.createElement('li');
    const heading=document.createElement('h2');
    const link=document.createElement('a');
    const url=new URL(path,location.origin);
    if(!doc.routes?.[locale()])url.searchParams.set('lang',locale());
    link.href=url.pathname+url.search+url.hash;
    link.textContent=label(doc);
    heading.append(link);
    const meta=document.createElement('p');meta.className='search-meta';
    const entityType={equation:{ja:'方程式',en:'Equation'},reference:{ja:'厳密解・参照解',en:'Exact / reference solution'}}[doc.kind];
    meta.textContent=doc.executionPriority?(locale()==='ja'?'固定入力の実行・検証例':'Runnable input and validation example'):entityType?entityType[locale()]:(locale()==='en' ? doc.categoryEn : doc.categoryJa)+' · '+words(doc.lang);
    const summary=document.createElement('p');summary.className='search-excerpt';
    summary.textContent=doc.snippet?.[locale()] || (doc.executionPriority && doc.execution?.snippet?.[locale()] ? doc.execution.snippet[locale()] : excerpt(doc.atlasEntry?.text?.[locale()]||doc.text,query));
    item.append(meta,heading,summary);appendSearchNavigation(item,doc,locale());(direct.length&&!doc.executionPriority&&!doc.entityPriority?secondary:fragment).append(item);
    if(doc.text_ref&&!doc.snippet?.[locale()]){
      const ticket=version,phrase=query,language=locale();let started=false;
      const update=()=>{
        if(started)return;started=true;
        loadSearchDetail(doc.text_ref).then(data=>{
          if(ticket!==version||!summary.isConnected)return;
          const text=typeof data.text==='string'?data.text:data.text?.[language]||data.text?.en||'';
          if(text)summary.textContent=excerpt(text,phrase);
        }).catch(()=>{});
      };
      if(direct.length&&!doc.executionPriority&&!doc.entityPriority){relatedExcerpts.push(update);if(related.open)update();}else update();
    }
  }
  results.replaceChildren(fragment);
  relatedRows.replaceChildren(secondary);
  related.hidden=!direct.length || !pages.length;
  relatedTitle.textContent=locale()==='ja'?`関連資料 ${pages.length}件`:`Related pages (${pages.length})`;
  more.hidden=shown>=pages.length;
  // Keep extra matches inside the disclosure when a method already answers the query.
  (direct.length?related:results.parentElement).append(more);
}
async function load(scope) {
  const url='/search/genres/manifest.json';
  if(engines.has(url))return engines.get(url);
  const loading=loadGenreSearch(url);
  engines.set(url,loading);
  try {return await loading;} catch(error){engines.delete(url);throw error;}
}
async function render() {
  if(new URLSearchParams(location.search).get('scope')==='atlas'){
    const url=new URL('/numerical-methods-atlas/xcard/catalog/',location.origin);url.searchParams.set('lang',locale());
    const question=readQuery();if(question)url.hash=new URLSearchParams({q:question}).toString();location.replace(url);return;
  }
  const ticket=++version;
  query=readQuery();input.value=query;shown=20;
  const requested=new URLSearchParams(location.search).get('scope')||'all';
  let engine;
  try{engine=await load(requested);}catch{if(ticket===version){status.textContent=words('failed');main.dataset.searchPhase='error';results.replaceChildren();related.hidden=true;more.hidden=true;}return;}
  if(ticket!==version)return;
  const scope=requested==='all-full'||requested==='all'||engine.manifest.genres.some(g=>g.id===requested)?requested:'all';
  const overviewLabel=locale()==='ja'?'総合案内（見出し・要約）':'Overview (titles and summaries)';
  const allLabel=locale()==='ja'?'全ジャンルの本文':'Full text across all subjects';
  const choices=[['all',overviewLabel],...engine.manifest.genres.filter(g=>g.records).map(g=>[g.id,g.title[locale()]||g.title.en]),['all-full',allLabel]];
  scopeControl.replaceChildren(...choices.map(([value,label])=>{const option=document.createElement('option');option.value=value;option.textContent=label;return option;}));
  scopeControl.value=scope;related.open=false;
  document.querySelectorAll('.site-search input').forEach(field => {field.value=query;});
  examples.hidden=!!query;
  if(!query){
    const genre=engine.manifest.genres.find(g=>g.id===scope);
    const count=scope==='all'||scope==='all-full'?engine.manifest.records:(scope==='atlas'?genre.search_records:genre.records);
    matches=[];status.textContent=words('ready',{count});main.dataset.searchPhase='ready';await showRows();return;
  }
  status.textContent=words('loading');main.dataset.searchPhase='loading';
  let found;
  try {
    if(scope!=='all'){
      const preview=await engine.preview(query,locale(),scope);if(ticket!==version)return;
      if(preview.length){matches=preview;status.textContent=locale()==='ja'?'見出し・要約の結果を表示しています。本文も検索中…':'Showing title and summary matches. Searching full text…';main.dataset.searchPhase='preview';await showRows();}
    }
    found=await engine(query,locale(),scope);
  } catch {
    if (ticket!==version)return;
    status.textContent=words('failed');main.dataset.searchPhase='error';results.replaceChildren();related.hidden=true;more.hidden=true;return;
  }
  // Ignore an earlier response if the user changed the fragment during the fetch.
  if (ticket!==version)return;
  if (query!==readQuery()) {render();return;}
  matches=found;
  main.dataset.searchPhase='complete';
  const methods=matches.filter(row=>row.kind==='method').length;
  const executions=matches.filter(row=>row.executionPriority).length;
  const equations=matches.filter(row=>row.entityPriority&&row.kind==='equation').length;
  const references=matches.filter(row=>row.entityPriority&&row.kind==='reference').length;
  const purpose=matches.some(row=>row.purposeScope);
  const counts=locale()==='ja'?[methods?`${purpose?'候補':'手法'} ${methods}件`:'',executions?`実行例 ${executions}件`:'',equations?`方程式 ${equations}件`:'',references?`厳密解・参照解 ${references}件`:'']:[methods?`${methods} ${purpose?'candidate'+(methods===1?'':'s'):'method'+(methods===1?'':'s')}`:'',executions?`${executions} runnable example${executions===1?'':'s'}`:'',equations?`${equations} equation${equations===1?'':'s'}`:'',references?`${references} exact / reference solution${references===1?'':'s'}`:''];
  status.textContent=methods||executions||equations||references ? (locale()==='ja'?`「${query}」：${counts.filter(Boolean).join('・')}。公開済みの資料へ直接進めます。`:`${counts.filter(Boolean).join(', ')} for “${query}”. Open the available resources directly.`) : words(matches.length?'found':'none',{query,count:matches.length});
  if(query && !matches.length && scope==='atlas')status.textContent+=(locale()==='ja'?' 検索範囲を「サイト全体」に変えることもできます。':' You can also change the scope to the whole site.');
  if(query&&!matches.length&&scope==='all')status.textContent+=(locale()==='ja'?' 分野を選ぶと本文を検索できます。「全ジャンルの本文」も選べます。':' Choose a subject to search full text, or select “Full text across all subjects”.');
  try{await showRows();}catch{if(ticket===version){status.textContent=words('failed');results.replaceChildren();related.hidden=true;more.hidden=true;}}
}
related.addEventListener('toggle',()=>{if(related.open)relatedExcerpts.forEach(update=>update());});
// The shared chrome predates genre scopes and normalizes submissions to two
// choices. Own submissions on this page so retrying/changing a query retains
// the selected genre, including submissions from the shared header form.
document.addEventListener('submit',event=>{
  const form=event.target.closest('[data-site-search-form]');if(!form)return;
  event.preventDefault();event.stopPropagation();
  const query=form.querySelector('[data-site-search-input]').value.trim().slice(0,200);
  const url=new URL('/search/',location.origin);
  url.searchParams.set('lang',locale());url.searchParams.set('scope',scopeControl.value||'all');
  if(query)url.hash=new URLSearchParams({q:query}).toString();
  if(url.href!==location.href)history.pushState(null,'',url);
  document.dispatchEvent(new CustomEvent('site-search-query'));
},true);
scopeControl.addEventListener('change',()=>{
  const url=new URL(location.href);url.searchParams.set('scope',scopeControl.value);
  history.pushState(null,'',url);document.dispatchEvent(new CustomEvent('site-search-query'));
});
more.addEventListener('click',async() => {const ticket=version;shown+=20;try{await showRows();}catch{if(ticket===version)status.textContent=words('failed');}});
document.addEventListener('site-search-query',render);
addEventListener('hashchange',render);
addEventListener('popstate',render);
render();
