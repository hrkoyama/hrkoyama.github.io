import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {projectKrylovHlldCatalog,projectKrylovHlldMethod} from './fixtures/atlas-krylov-hlld-projection.mjs';
import {projectReadingCatalog} from './fixtures/atlas-reading-routes-projection.mjs';
const root=new URL('../',import.meta.url),read=p=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
const fixture=read('scripts/fixtures/atlas-krylov-hlld-reading-2026-12-05.json');
const hash=v=>createHash('sha256').update(JSON.stringify(v,null,2)+'\n').digest('hex');
const chapterFor=id=>id==='hlld'?'hlld':'krylov-methods';
test('four methods lead to their own complete bilingual equation construction',()=>{
 const source=read('catalog/atlas-detailed-reading.json'),methods=read('catalog/atlas-methods.json').methods;
 for(const id of ['cg','gmres','bicgstab','hlld'])for(const lang of ['ja','en']){
  const c=source.chapters.find(c=>c.id===chapterFor(id)),m=methods.find(m=>m.id===id);
  assert.equal(m.reading[lang],`/numerical-methods-atlas/${lang}/read/${c.id}/#${id}`);
  assert.ok(c.html[lang].split(`<h2 id="${id}">`)[1]?.split('<h2')[0].includes('math-placeholder'));
 }
 const used=[];
 for(const id of fixture.added_chapters){
  const c=source.chapters.find(c=>c.id===id);
  const ids=lang=>[...c.html[lang].matchAll(/math-placeholder id="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(ids('ja'),ids('en'));assert.equal(new Set(ids('ja')).size,ids('ja').length);used.push(...ids('ja'));
  for(const lang of ['ja','en'])assert.ok(!c.html[lang].includes('href="../'));
 }
 assert.deepEqual(used,fixture.added_formulas);
 for(const id of used)assert.ok(source.formulas[id]);
 const hlld=source.chapters.find(c=>c.id==='hlld');
 for(const id of ['mhd-state','mhd-waves','hlld','hlld-star','hlld-double-star','hlld-flux','hlld-degeneracies'])for(const lang of ['ja','en'])assert.ok(hlld.html[lang].includes(`<h2 id="${id}">`));
 // Review contracts: right-preconditioned basis, both Alfvén energy signs and early-stop discussion.
 assert.match(source.formulas['kl-gmres-relation'],/Z_m=P\^\{-1\}V_m/);
 assert.match(source.formulas['hd-double-energy'],/E_L\^\{\*\*\}=E_L\^\*-\\sigma/);
 assert.match(source.formulas['hd-double-energy'],/E_R\^\{\*\*\}=E_R\^\*\+\\sigma/);
});
test('the exact four-method inverse composes with every previous immutable reading cohort',()=>{
 for(const [path,expected]of Object.entries(fixture.catalogs)){
  const current=read(path),saved=structuredClone(current);
  assert.equal(hash(projectKrylovHlldCatalog(path,current)),expected.before_sha256,path);assert.deepEqual(current,saved);
  projectReadingCatalog(path,current);
  const bad=structuredClone(current);bad.schema_version=999;assert.throws(()=>projectKrylovHlldCatalog(path,bad));
 }
 const rows=read('catalog/atlas-methods.json').methods;
 for(const id of Object.keys(fixture.methods)){const bad=structuredClone(rows.find(m=>m.id===id));bad.reading.en+='#unapproved';assert.throws(()=>projectKrylovHlldMethod(bad));}
});
test('generated method search routes reach rendered defining equations for all four methods',()=>{
 const methods=read('numerical-methods-atlas/methods/index.json').methods;
 const source=read('catalog/atlas-detailed-reading.json');
 for(const id of ['cg','gmres','bicgstab','hlld'])for(const lang of ['ja','en']){
  const chapter=chapterFor(id),expected=`https://hrkoyama.github.io/numerical-methods-atlas/${lang}/read/${chapter}/#${id}`;
  assert.equal(methods.find(m=>m.id===id).reading[lang],expected);
  const html=readFileSync(new URL(`numerical-methods-atlas/${lang}/read/${chapter}/index.html`,root),'utf8');
  const section=html.split(`<h2 id="${id}">`)[1]?.split('<h2')[0];assert.ok(section?.includes('katex-mathml'));assert.ok(!html.includes('katex-error'));
  const markdown=readFileSync(new URL(`numerical-methods-atlas/${lang}/read/${chapter}/index.md`,root),'utf8');
  const formulas=[...source.chapters.find(c=>c.id===chapter).html[lang].matchAll(/math-placeholder id="([^"]+)"/g)].map(m=>source.formulas[m[1]]);
  const blocks=[...markdown.matchAll(/^\$\$\n([\s\S]*?)\n\$\$$/gm)].map(m=>m[1]);
  assert.equal(blocks.length,formulas.length,`${lang}/${chapter}: every Markdown formula remains complete`);
  assert.deepEqual(blocks,formulas,`${lang}/${chapter}: Markdown preserves the exact defining equations`);
 }
});
