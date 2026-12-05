import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {explanationFixture,projectExplanationCatalog} from './fixtures/atlas-method-explanations-projection.mjs';
const root=new URL('../',import.meta.url),read=p=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
const sha=x=>createHash('sha256').update(x).digest('hex'),encoded=x=>JSON.stringify(x,null,2)+'\n';
test('the equation review covers 171 registered methods and supplements 35 at their unchanged bilingual anchors',()=>{
 const source=read('catalog/atlas-method-explanations.json'),registry=read('catalog/atlas-methods.json').methods;
 assert.equal(sha(readFileSync(new URL('catalog/atlas-method-explanations.json',root))),explanationFixture.explanation_source_sha256);
 assert.equal(registry.length,171);assert.deepEqual(source.reviewed_methods.toSorted(),registry.map(m=>m.id).toSorted());
 assert.equal(source.notes.length,34);assert.equal(source.notes.flatMap(n=>n.methods).length,35);
 assert.equal(new Set(source.notes.flatMap(n=>n.methods)).size,35);
 for(const note of source.notes)for(const id of note.methods)for(const language of ['ja','en'])
  assert.equal(registry.find(m=>m.id===id).reading[language],`/numerical-methods-atlas/${language}/read/${note.chapter}/#${note.anchor}`);
 for(const [path,record]of Object.entries(explanationFixture.catalogs)){
  const original=projectExplanationCatalog(path,read(path));assert.equal(sha(encoded(original)),record.before_sha256);
  const bad=read(path);bad.unreviewed='extra';assert.notEqual(sha(encoded(projectExplanationCatalog(path,bad))),record.before_sha256);
 }
 const guide=read('catalog/atlas-equation-guide.json');for(const id of ['lu-partial-pivoting','pseudopotentials','coupled-cluster'])assert.ok(!Object.hasOwn(guide.label_overrides,id),'full registered scope is visible');
});
test('editorial transformations reject route ambiguity and preserve unrelated content, metadata and repeatability',()=>{
 execFileSync(process.env.PYTHON||'python3',['-B','-m','unittest','discover','-s','scripts','-p','test_atlas_method_explanations.py'],{cwd:root,encoding:'utf8',stdio:['ignore','pipe','pipe']});
});
test('published HTML, application JSON and existing Markdown contain the same authored conditional equations',()=>{
 const source=read('catalog/atlas-method-explanations.json'),documents=Object.fromEntries(['ja','en'].map(l=>[l,read(`numerical-methods-atlas/content.${l}.json`)]));
 for(const note of source.notes)for(const language of ['ja','en']){
  const prefix=`numerical-methods-atlas/${language}/read/${note.chapter}/`;
  const html=readFileSync(new URL(prefix+'index.html',root),'utf8'),fragment=`<!-- method-explanation:${note.id} -->`;
  const start=html.indexOf(fragment),end=html.indexOf(`<!-- /method-explanation:${note.id} -->`,start);
  assert.ok(start>=0&&end>start,`${language}/${note.id}: authored note is actually published`);
  const block=html.slice(start,end),formulas=note.blocks.filter(b=>'formula'in b).map(b=>b.formula);
  assert.ok(!block.includes('katex-error'));assert.equal([...block.matchAll(/<annotation encoding="application\/x-tex">/g)].length,formulas.length);
  assert.ok(documents[language][note.chapter].html.includes(block));
  assert.equal(documents[language][note.chapter].explanation_source_sha256['catalog/atlas-method-explanations.json'],explanationFixture.explanation_source_sha256);
  for(const extension of ['json','md']){
   const url=new URL(prefix+'index.'+extension,root);if(!existsSync(url))continue;
   if(extension==='json')assert.ok(read(prefix+'index.json').html.includes(block));
   else for(const formula of formulas)assert.ok(readFileSync(url,'utf8').includes('$$\n'+formula+'\n$$'),`${language}/${note.id}: complete Markdown TeX`);
  }
 }
 assert.deepEqual(read('numerical-methods-atlas/content.json'),documents.en);
});
