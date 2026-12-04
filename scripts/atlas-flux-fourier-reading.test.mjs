import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {projectFluxFourierCatalog,projectFluxFourierMethod} from './fixtures/atlas-flux-fourier-projection.mjs';
import {projectReadingCatalog} from './fixtures/atlas-reading-routes-projection.mjs';
const root=new URL('../',import.meta.url);
const read=p=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
const fixture=read('scripts/fixtures/atlas-flux-fourier-reading-2026-12-04.json');
const hash=v=>createHash('sha256').update(JSON.stringify(v,null,2)+'\n').digest('hex');

test('all six methods point to distinct defining-equation sections in both languages',()=>{
  const methods=read('catalog/atlas-methods.json').methods;
  const source=read('catalog/atlas-detailed-reading.json');
  for(const id of ['godunov','hll','hlle','hllc','roe','fourier'])for(const lang of ['ja','en']){
    const chapter=id==='fourier'?'fourier-spectral':'riemann-fluxes';
    const anchor=id==='fourier'?'fourier-differentiation':id;
    const method=methods.find(m=>m.id===id),c=source.chapters.find(c=>c.id===chapter);
    assert.equal(method.reading[lang],`/numerical-methods-atlas/${lang}/read/${chapter}/#${anchor}`);
    const section=c.html[lang].split(`<h2 id="${anchor}">`)[1]?.split('<h2')[0];
    assert.ok(section?.includes('math-placeholder'),id+' needs equations in its own target section');
    assert.ok(c.methods.includes(id));
  }
  for(const id of fixture.added_chapters){
    const c=source.chapters.find(c=>c.id===id);
    const slots=lang=>[...c.html[lang].matchAll(/math-placeholder id="([^"]+)"/g)].map(m=>m[1]);
    assert.deepEqual(slots('ja'),slots('en'));
    for(const key of slots('ja'))assert.ok(source.formulas[key]);
    for(const lang of ['ja','en'])assert.ok(!c.html[lang].includes('href="../'),'links also work inside the reading SPA');
  }
});

test('the exact documentation inverse preserves complete previous catalogs and rejects other changes',()=>{
  for(const [path,expected]of Object.entries(fixture.catalogs)){
    const current=read(path),saved=structuredClone(current);
    const previous=projectFluxFourierCatalog(path,current);
    assert.equal(hash(previous),expected.before_sha256,path);
    assert.deepEqual(current,saved);
    projectReadingCatalog(path,current); // Existing dated inverse still composes.
    const bad=structuredClone(current);bad.schema_version=999;
    assert.throws(()=>projectFluxFourierCatalog(path,bad));
  }
  const methods=read('catalog/atlas-methods.json').methods;
  for(const id of Object.keys(fixture.methods)){
    const bad=structuredClone(methods.find(m=>m.id===id));bad.reading.en+='#unapproved';
    assert.throws(()=>projectFluxFourierMethod(bad));
  }
});

test('the authored formulas retain the implemented Euler and Nyquist conventions',()=>{
  const source=read('catalog/atlas-detailed-reading.json'),f=source.formulas;
  assert.match(f['rf-hll-state'],/S_RU_R-S_LU_L\+F_L-F_R/);
  assert.match(f['rf-hll-flux'],/S_LS_R\(U_R-U_L\)/);
  assert.match(f['rf-contact-speed'],/p_R-p_L/);
  assert.match(f['rf-star'],/S_K-S_M/);
  assert.match(f['rf-strengths'],/tfrac12\\widetilde u\^2/);
  assert.match(f['fs-derivatives'],/i\\kappa_k/);
  for(const lang of ['ja','en']){
    const html=source.chapters.find(c=>c.id==='fourier-spectral').html[lang];
    assert.ok(html.includes('Nyquist'));
    assert.ok(html.includes('spectral_advection'));
  }
});

test('generated search method routes reach rendered equations at all six target anchors',()=>{
  const methods=read('numerical-methods-atlas/methods/index.json').methods;
  for(const id of ['godunov','hll','hlle','hllc','roe','fourier'])for(const lang of ['ja','en']){
    const chapter=id==='fourier'?'fourier-spectral':'riemann-fluxes';
    const anchor=id==='fourier'?'fourier-differentiation':id;
    const url=`https://hrkoyama.github.io/numerical-methods-atlas/${lang}/read/${chapter}/#${anchor}`;
    assert.equal(methods.find(m=>m.id===id).reading[lang],url);
    const html=readFileSync(new URL(`numerical-methods-atlas/${lang}/read/${chapter}/index.html`,root),'utf8');
    const section=html.split(`<h2 id="${anchor}">`)[1]?.split('<h2')[0];
    assert.ok(section?.includes('katex-mathml'),id+' renders its defining equations at the linked section');
    assert.ok(!section.includes('katex-error'));
  }
});
