import {loadLegacySearchUI} from './fixtures/legacy-search-ui.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {searchDOM,flushSearch,descendants} from './fixtures/search-dom.mjs';
import {genreUINetwork} from './fixtures/genre-ui-network.mjs';
const first=dom=>descendants(dom.nodes('search-results')).find(x=>x.tag==='a')?.href;
let sequence=0;
async function until(predicate){const end=Date.now()+5000;while(!predicate()){if(Date.now()>end)assert.fail('Search UI did not reach the expected state');await new Promise(resolve=>setTimeout(resolve,2));}}
const settled=async()=>{await flushSearch();await new Promise(resolve=>setTimeout(resolve,20));};
async function boot(){await loadLegacySearchUI();}
function delayed(language){
 const net=genreUINetwork();let yes,no,started=false;
 const pending=new Promise((resolve,reject)=>{yes=resolve;no=reject;});
 const dom=searchDOM({kind:'site',language,query:'Sod test',fetch:async path=>{if(path===net.pendingPath){started=true;return pending;}return net.response(path);}});
 dom.location.search='?scope=all&lang='+language;
 return {dom,started:()=>started,reject:no,resolve:()=>yes(net.response(net.pendingPath))};
}
async function atlas(dom,language){dom.location.search='?scope=atlas&lang='+language;dom.fireWindow('popstate');await until(()=>dom.nodes('search-main').dataset.searchPhase==='complete');}
for(const language of ['ja','en']){
 test(language+': obsolete all-site failure cannot erase the newer atlas result',async()=>{
  const f=delayed(language),{dom}=f;
  try{
   await boot();await until(f.started);await atlas(dom,language);
   const expected=first(dom),status=dom.nodes('search-status').textContent;
   assert.equal(expected,'/numerical-methods-atlas/code-and-data/examples/sod/?lang='+language);
   f.reject(Error('obsolete request failed'));await settled();
   assert.equal(first(dom),expected);assert.equal(dom.nodes('search-status').textContent,status);
  }finally{dom.restore();}
 });
 test(language+': obsolete failure cannot replace the ready state after clearing the query',async()=>{
  const f=delayed(language),{dom}=f;
  try{
   await boot();await until(f.started);dom.location.hash='';dom.fireWindow('hashchange');
   await until(()=>dom.nodes('search-main').dataset.searchPhase==='ready');const ready=dom.nodes('search-status').textContent;
   f.reject(Error('obsolete request failed'));await settled();
   assert.equal(dom.nodes('search-status').textContent,ready);assert.equal(dom.nodes('search-results').children.length,0);
  }finally{dom.restore();}
 });
 test(language+': a current failure remains visible and the same query can retry',async()=>{
  const net=genreUINetwork();let attempts=0;
  const dom=searchDOM({kind:'site',language,query:'Sod test',fetch:async path=>{if(path==='/search/genres/manifest.json'&&++attempts===1)throw Error('current failure');return net.response(path);}});
  try{
   await boot();await until(()=>dom.nodes('search-main').dataset.searchPhase==='error');
   assert.match(dom.nodes('search-status').textContent,language==='ja'?/読み込めませんでした/:/could not be loaded/);
   dom.fireWindow('popstate');await until(()=>dom.nodes('search-main').dataset.searchPhase==='complete');
   assert.ok(first(dom)?.includes('/sod/'));assert.equal(attempts,2);
  }finally{dom.restore();}
 });
 test(language+': obsolete successful response cannot replace a newer scope',async()=>{
  const f=delayed(language),{dom}=f;
  try{
   await boot();await until(f.started);await atlas(dom,language);const expected=first(dom);
   f.resolve();await settled();assert.equal(first(dom),expected);
   dom.nodes('search-more').fire('click');await settled();
   assert.equal(first(dom),expected,'an obsolete response must not replace the list used by Show more');
  }finally{dom.restore();}
 });
}
