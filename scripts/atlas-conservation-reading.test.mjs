import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const text = path => fs.readFileSync(new URL(path, root), 'utf8');
const json = path => JSON.parse(text(path));

test('DG, MUSCL and WENO explanation links reach their defining equations instead of the benchmark catalog', () => {
  const methods = json('numerical-methods-atlas/methods/index.json').methods;
  const source = json('catalog/atlas-detailed-reading.json');
  const chapter = source.chapters.find(c => c.id === 'dg-muscl-weno');
  const targets = {dg:'dg', muscl:'muscl', 'weno-js':'weno', 'weno-z':'weno-weights'};
  for (const language of ['ja', 'en']) {
    for (const [id, anchor] of Object.entries(targets)) {
      const method = methods.find(m => m.id === id);
      assert.equal(method.reading[language], `/numerical-methods-atlas/${language}/read/dg-muscl-weno/#${anchor}`);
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
