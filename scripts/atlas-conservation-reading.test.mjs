import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {projectReadingCatalog, projectReadingMethod} from './fixtures/atlas-reading-routes-projection.mjs';
import {equationReadingRoute} from './fixtures/atlas-all-method-equations-projection.mjs';

const root = new URL('../', import.meta.url);
const text = path => fs.readFileSync(new URL(path, root), 'utf8');
const json = path => JSON.parse(text(path));

test('DG, MUSCL and WENO explanation links reach their defining equations instead of the benchmark catalog', () => {
  const methods = json('numerical-methods-atlas/methods/index.json').methods;
  const source = json('catalog/atlas-detailed-reading.json');
  const chapter = source.chapters.find(c => c.id === 'dg-muscl-weno');
  const targets = {dg:'dg', muscl:'muscl', 'weno-js':'weno', 'weno-z':'weno-weights', rusanov:'numerical-flux'};
  for (const language of ['ja', 'en']) {
    for (const [id, anchor] of Object.entries(targets)) {
      const method = methods.find(m => m.id === id);
      assert.equal(method.reading[language], `https://hrkoyama.github.io/numerical-methods-atlas/${language}/read/dg-muscl-weno/#${anchor}`);
      const url = new URL(method.reading[language], 'https://hrkoyama.github.io');
      const page = text(url.pathname.slice(1)+'index.html');
      const section = page.split(`<h2 id="${anchor}">`)[1]?.split('<h2')[0];
      assert.ok(section?.includes('katex-mathml'), id+' has rendered equations in its target section');
    }
    for (const id of chapter.linked_from) {
      const page = text(`numerical-methods-atlas/${language}/read/${id}/index.html`);
      assert.ok(page.includes(`href="/numerical-methods-atlas/${language}/read/dg-muscl-weno/`), id+' links to the comparison');
    }
    const md = text(`numerical-methods-atlas/${language}/read/dg-muscl-weno/index.md`);
    assert.ok(md.includes('\\partial_tu') && md.includes('\\partial_xv') && md.includes('\\beta_0'));
    assert.ok(md.includes('\\frac h3') && md.includes('1/12'));
  }
});

test('five corrected method links retain their example sections and reach reviewed equation sections in both languages', () => {
  const methods = json('numerical-methods-atlas/methods/index.json').methods;
  const targets = {
    pchip:['validation-approximation-controls','spline-shape-controls-algorithm'],
    'tanh-sinh':['validation-quadrature-controls','gk15-double-exponential-algorithm'],
    'smolyak-sparse-grid':['validation-quadrature-controls','tensor-smolyak-dimensions-algorithm'],
    shake:['validation-geometric-controls','shake-rattle-pendulum-algorithm'],
    rattle:['validation-geometric-controls','shake-rattle-pendulum-algorithm'],
  };
  for (const language of ['ja','en']) for (const [id,[chapter,anchor]] of Object.entries(targets)) {
    const expected = 'https://hrkoyama.github.io'+equationReadingRoute(id,language,`/numerical-methods-atlas/${language}/read/${chapter}/#${anchor}`);
    assert.equal(methods.find(m => m.id === id).reading[language], expected);
    assert.ok(text(`numerical-methods-atlas/${language}/read/${chapter}/index.html`).includes(`id="${anchor}"`));
  }
});

test('dated reading-route inverse rejects unrelated science and unapproved explanation links', () => {
  const source = json('catalog/atlas-methods.json'), copy = structuredClone(source);
  projectReadingCatalog('catalog/atlas-methods.json', source);
  assert.deepEqual(source, copy, 'current source stays untouched');
  const bad = structuredClone(source); bad.methods[0].status = 'unreviewed';
  assert.throws(() => projectReadingCatalog('catalog/atlas-methods.json', bad));
  const row = structuredClone(source.methods.find(m => m.id === 'dg'));
  row.reading.en += '#unreviewed';
  assert.throws(() => projectReadingMethod(row));
});


test('dated chapter inverse preserves all previous equations and rejects unknown content', () => {
  const path = 'catalog/atlas-detailed-reading.json', source = json(path);
  const old = projectReadingCatalog(path, source);
  assert.equal(old.chapters.length,35);
  assert.equal(old.formulas['dmw-law'],undefined);
  assert.deepEqual(source.chapters.slice(0,35),old.chapters);
  for (const [id,formula] of Object.entries(old.formulas)) assert.deepEqual(source.formulas[id],formula);
  assert.deepEqual(source.references.slice(0,old.references.length),old.references);
  const bad = structuredClone(source); bad.chapters[0].title.ja += ' changed';
  assert.throws(() => projectReadingCatalog(path,bad));
  const changed = structuredClone(source); changed.formulas['dmw-law'] += ' changed';
  assert.throws(() => projectReadingCatalog(path,changed));
});


test('dated contents inverse permits exactly the new chapter insertion', () => {
  const path = 'catalog/atlas-reading-index.json', source = json(path);
  const old = projectReadingCatalog(path,source);
  assert.equal(old.groups.flatMap(g => g.chapters).includes('dg-muscl-weno'),false);
  const bad = structuredClone(source); bad.groups[0].title.ja += ' changed';
  assert.throws(() => projectReadingCatalog(path,bad));
});
