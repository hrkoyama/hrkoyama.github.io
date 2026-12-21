import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import * as engine from '../search/engine.mjs';
import {goals} from '../search/goals-data.mjs';
import {unpackSearchIndex} from '../search/compact-index.mjs';
import {createXCardSearch,questionURL,readQuestionState} from '../numerical-methods-atlas/xcard/catalog/search.mjs';
import {decorateSite,immutablePresentations} from './site-chrome.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const corpus=JSON.parse(read('numerical-methods-atlas/xcard/catalog/search-index.json'));
const service=createXCardSearch(corpus,engine);
test('every legacy method, goal and source identity resolves through xCards without changing result order or scientific scope',()=>{
 const docs=engine.atlasDocuments(unpackSearchIndex(corpus.native));
 const queries=[...new Set([...docs.flatMap(d=>[d.method?.id,...Object.values(d.method?.name||{}),d.execution?.id,d.atlasEntry?.id]),...goals.flatMap(g=>g.terms), 'Sod run','Poisson Neumann','KEEP','WENO-Z','NMA-P-000001','半陰的','vorticity','eigenvalue'].filter(Boolean))];
 const original=engine.atlasSearch(corpus.native);
 for(const language of ['ja','en'])for(const query of queries){
  const expected=original(query,language,'atlas'),actual=service.nativeResults(query,language);
  assert.deepEqual(actual.map(r=>r.legacy_result),expected,language+': '+query);
  for(const row of actual){assert.ok(row.card_ids.length);assert.ok(row.card_ids.every(id=>service.byId.has(id)));assert.match(row.source.sha256,/^[a-f0-9]{64}$/);}
 }
 console.log(JSON.stringify({legacy_queries:queries.length,languages:2,documents:docs.length,cards:service.cards.length}));
});
test('natural questions, aliases, IDs and filtering use the same verified card identities',()=>{
 for(const [query,id]of [['ポアソン方程式を解くにはどの手法がよいですか','nma-method-thomas'],['Which method should I use to solve Poisson equations?','nma-method-thomas'],['ＫＥＥＰ法','nma-method-keep'],['Sod run','NMA-C-000155']]){
  for(const language of ['ja','en'])assert.equal(service.search(query,language).cards[0].id,id);
 }
 assert.deepEqual(service.search('NMA-P-000001','en').cards.map(r=>r.id),['NMA-P-000001']);
 const books=service.search('type:book','en',{kind:'bibliography',limit:2000});
 const preservedBooks=books.cards.flatMap(row=>row.matches).filter(match=>match.legacy_result?.libraryEntry?.type==='book');
 assert.equal(new Set(preservedBooks.map(match=>match.source_id)).size,25);
 const originals=JSON.parse(read('numerical-methods-atlas/references.json'));
 assert.equal(corpus.library.length,originals.length);
 assert.equal(new Set(corpus.library.map(entry=>entry.id)).size,originals.length);
 assert.deepEqual(corpus.library.map(entry=>entry.libraryEntry.record),originals);
 for(const entry of corpus.library){assert.ok(entry.xcardIds.every(id=>service.byId.has(id)));assert.ok(service.search(entry.libraryEntry.id,'en',{limit:2000}).results.some(match=>match.source_id===entry.id));}
 assert.ok(service.search('type:book','en',{kind:'bibliography',limit:2000}).matched>0);
 assert.equal(service.search('a-query-that-does-not-exist-87123','en').matched,0);
 assert.ok(service.search('','en',{kind:'method'}).cards.every(r=>r.kind==='method'));
 const broken=structuredClone(corpus);broken.bindings[Object.keys(broken.bindings)[0]].card_ids=['missing'];assert.throws(()=>createXCardSearch(broken,engine));
});
test('questions remain in fragments and language/card state and old bookmarks survive',()=>{
 for(const language of ['ja','en']){
  const state={query:'Poisson 日本語 & boundary?',card:'NMA-P-000001',kind:'problem',status:'saved-output'};
  const url=questionURL({...state,language}),parsed=new URL(url,'https://hrkoyama.github.io');
  assert.deepEqual(readQuestionState(url),state);assert.deepEqual([...parsed.searchParams.keys()],['lang']);
  assert.equal(readQuestionState('/?lang='+language+'#NMA-P-000001').card,state.card);
 }
 assert.equal(readQuestionState('/#%').card,'');
});
test('Atlas chrome has a link, unrelated subjects keep search, and frozen editions remain exact',()=>{
 const shell='<html><head></head><body></body></html>';
 assert.ok(!decorateSite(shell,{pagePath:'numerical-methods-atlas/ja/read/test/index.html'}).includes('type="search"'));
 assert.ok(decorateSite(shell,{pagePath:'rights/index.html'}).includes('type="search"'));
 for(const [path,pin]of immutablePresentations)assert.equal(createHash('sha256').update(read(path)).digest('hex'),pin.sha256);
});
test('source-bound retrieval receipt is current without regenerating native indexes',()=>{
 execFileSync(process.execPath,['scripts/build-xcard-search.mjs','--receipt-check']);
});
