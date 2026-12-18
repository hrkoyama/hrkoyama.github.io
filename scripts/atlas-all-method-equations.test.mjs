import {projectRuntimeEditionMethod} from './fixtures/atlas-runtime-edition-projection.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {projectAllMethodsCatalog,projectAllMethodsMethod} from './fixtures/atlas-all-method-equations-projection.mjs';
import {projectKrylovHlldCatalog} from './fixtures/atlas-krylov-hlld-projection.mjs';
import {stripExplanationMarkdown} from './fixtures/atlas-method-explanations-projection.mjs';
const root=new URL('../',import.meta.url),read=p=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
const fixture=read('scripts/fixtures/atlas-all-method-equations-2026-12-05.json');
const sha=x=>createHash('sha256').update(x).digest('hex'),hash=x=>sha(JSON.stringify(x)),bytesHash=x=>sha(JSON.stringify(x,null,2)+'\n');
const formulas=c=>[...c.matchAll(/math-placeholder id="([^"]+)"/g)].map(m=>m[1]);
test('all-method source audit covers every registry entry with direct bilingual defining-equation routes',()=>{
 const source=read('catalog/atlas-detailed-reading.json'),methods=read('catalog/atlas-methods.json').methods;
 assert.equal(methods.length,171);assert.equal(fixture.supplemented_methods.length,98);assert.equal(fixture.reviewed_existing_methods.length,59);assert.equal(fixture.previously_reviewed_methods.length,14);
 const reviewed=[...fixture.supplemented_methods,...fixture.reviewed_existing_methods,...fixture.previously_reviewed_methods];
 assert.deepEqual(reviewed.toSorted(),methods.map(m=>m.id).toSorted());assert.equal(new Set(reviewed).size,methods.length);
 for(const method of methods){assert.equal(hash(projectRuntimeEditionMethod(method)),fixture.all_method_hashes[method.id]);assert.deepEqual(method.reading,fixture.all_routes[method.id]);for(const lang of ['ja','en'])assert.match(method.reading[lang],new RegExp(`^/numerical-methods-atlas/${lang}/read/[a-z0-9-]+/#[a-z0-9-]+$`));}
 const used=[];
 for(const id of fixture.added_chapters){
  const c=source.chapters.find(c=>c.id===id);assert.ok(c.references.length);
  if(c.linked_from?.length)for(const lang of ['ja','en'])assert.ok(c.followup_note?.[lang]);
  assert.deepEqual(formulas(c.html.ja),formulas(c.html.en));used.push(...formulas(c.html.ja));
  for(const lang of ['ja','en'])for(const method of c.methods){
   assert.equal(fixture.all_routes[method][lang],`/numerical-methods-atlas/${lang}/read/${id}/#${method}`);
   assert.ok(c.html[lang].split(`<h2 id="${method}">`)[1]?.split('<h2')[0].includes('math-placeholder'),`${lang}/${method}: defining construction at its own entry`);
  }
 }
 assert.deepEqual(used.toSorted(),fixture.added_formulas.toSorted());assert.equal(used.length,234);assert.equal(new Set(used).size,used.length);
 for(const id of used){assert.ok(source.formulas[id]);assert.ok(!source.formulas[id].includes('<'),'historical Markdown extraction must not truncate TeX');}
});
test('all-method exact inverse retains previous science and composes with historical source guards',()=>{
 for(const [path,expected]of Object.entries(fixture.catalogs)){
  const value=read(path),saved=structuredClone(value);
  assert.equal(bytesHash(projectAllMethodsCatalog(path,value)),expected.before_sha256,path);
  assert.deepEqual(value,saved);projectKrylovHlldCatalog(path,value);
  const tampered=structuredClone(value);tampered.schema_version=999;
  assert.throws(()=>projectAllMethodsCatalog(path,tampered),path+'/unreviewed changes rejected');
 }
 for(const method of read('catalog/atlas-methods.json').methods){
  if(!fixture.methods[method.id])continue;
  const bad=structuredClone(method);bad.reading.en+='#unreviewed';assert.throws(()=>projectAllMethodsMethod(bad));
  const scientific=structuredClone(method);scientific.status='unreviewed';assert.throws(()=>projectAllMethodsMethod(scientific));
 }
});
test('all generated canonical method routes reach visible equations and every new Markdown block stays complete',()=>{
 const methods=read('numerical-methods-atlas/methods/index.json').methods,source=read('catalog/atlas-detailed-reading.json');
 for(const [id,routes]of Object.entries(fixture.all_routes))for(const lang of ['ja','en']){
  const route=routes[lang],entry=methods.find(m=>m.id===id);
  assert.equal(entry.reading[lang],'https://hrkoyama.github.io'+route);
  const [path,anchor]=route.split('#'),html=readFileSync(new URL(path.slice(1)+'index.html',root),'utf8');
  assert.ok(!html.includes('katex-error'),`${lang}/${id}: no rendering errors`);
  const start=html.match(new RegExp(`<h([1-6])\\b[^>]*\\bid="${anchor}"[^>]*>`));assert.ok(start,`${lang}/${id}: actual heading anchor`);
  const body=html.slice(start.index+start[0].length),next=[...body.matchAll(/<h([1-6])\b/g)].find(m=>Number(m[1])<=Number(start[1]));
  const section=body.slice(0,next?.index??body.length);assert.ok(section.includes('katex-mathml'),`${lang}/${id}: visible defining math at destination`);
 }
 for(const id of fixture.added_chapters)for(const lang of ['ja','en']){
  const c=source.chapters.find(c=>c.id===id),md=stripExplanationMarkdown(readFileSync(new URL(`numerical-methods-atlas/${lang}/read/${id}/index.md`,root),'utf8'),id,lang);
  const blocks=[...md.matchAll(/^\$\$\n([\s\S]*?)\n\$\$$/gm)].map(m=>m[1]);
  assert.deepEqual(blocks,formulas(c.html[lang]).map(id=>source.formulas[id]),`${lang}/${id}: exact complete Markdown equations`);
 }
});
