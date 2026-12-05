import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

const root=new URL('../',import.meta.url),origin='https://hrkoyama.github.io';
const text=path=>readFileSync(new URL(path,root),'utf8'),json=path=>JSON.parse(text(path));
const guide=json('catalog/atlas-equation-guide.json'),detailed=json('catalog/atlas-detailed-reading.json');
const methods=new Map(json('catalog/atlas-methods.json').methods.map(method=>[method.id,method]));
const previousRaw=readFileSync(new URL('scripts/fixtures/atlas-all-method-equations-2026-12-05.json',root));
assert.equal(createHash('sha256').update(previousRaw).digest('hex'),'e5e914b2313b1a003ed4d9ed4d65dbf9820e1166167321379a273c093ba3cb0d');
const previous=JSON.parse(previousRaw);
const decode=value=>value.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#x27;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>');
const methodLinks=html=>[...html.matchAll(/<a\b[^>]*data-equation-guide-method="([^"]+)"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(m=>({id:m[1],url:decode(m[2]),name:decode(m[3].replace(/<[^>]*>/g,''))}));

test('equation-guide source selects the exact fifteen added chapters and all 98 existing method sections',()=>{
 assert.equal(guide.schema_version,1);assert.deepEqual(guide.chapters,previous.added_chapters);
 const ids=guide.chapters.flatMap(id=>detailed.chapters.find(c=>c.id===id).methods);
 assert.equal(ids.length,98);assert.equal(new Set(ids).size,98);assert.deepEqual(ids.toSorted(),previous.supplemented_methods.toSorted());
 assert.ok(Object.keys(guide.label_overrides).every(id=>ids.includes(id)));
 for(const id of guide.chapters){
  const chapter=detailed.chapters.find(c=>c.id===id);
  for(const method of chapter.methods)for(const lang of ['ja','en']){
   assert.equal(methods.get(method).reading[lang],`/numerical-methods-atlas/${lang}/read/${id}/#${method}`);
   assert.ok(chapter.html[lang].split(`<h2 id="${method}">`)[1]?.split('<h2')[0].includes('math-placeholder'));
  }
 }
});

let rendered;
function render(){
 if(rendered)return rendered;
 const python=String.raw`
import importlib.util,json,pathlib
root=pathlib.Path.cwd();spec=importlib.util.spec_from_file_location('reading_index',root/'scripts/build-atlas-reading-index.py')
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
load=lambda name:json.loads((root/name).read_text())
records=module.equation_guide_records(load('catalog/atlas-equation-guide.json'),load('catalog/atlas-methods.json'),load('catalog/atlas-detailed-reading.json'))
print(json.dumps({lang:dict(record=record,html=module.equation_guide_page(record,'preview'),markdown=module.equation_guide_markdown(record))for lang,record in records.items()}))
`;
 rendered=JSON.parse(execFileSync(process.env.PYTHON||'python3',['-B','-c',python],{cwd:fileURLToPath(root),encoding:'utf8',maxBuffer:1024*1024}));return rendered;
}

function checkLinks(html,record){
 const links=methodLinks(html),expected=record.chapters.flatMap(chapter=>chapter.methods);
 assert.equal(record.chapter_count,15);assert.equal(record.method_count,98);
 assert.deepEqual(links,expected,'every visible method name keeps its exact defining-equation fragment');
 assert.deepEqual([...html.matchAll(/data-equation-guide-chapter="([^"]+)"/g)].map(m=>m[1]),guide.chapters);
 for(const chapter of record.chapters){
  assert.ok(html.includes(`href="${chapter.url}"`));
  for(const method of chapter.methods){
   assert.equal(method.url,methods.get(method.id).reading[record.language]);
   assert.ok(new URL(method.url,origin).hash.length>1);
  }
 }
}

test('equation-guide renderer provides all names as native links with reciprocal language editions',()=>{
 for(const [lang,result]of Object.entries(render())){
  checkLinks(result.html,result.record);
  assert.ok(result.html.includes(`data-content-language="${lang}"`));
  for(const edition of ['ja','en'])assert.ok(result.html.includes(`hreflang="${edition}" href="${origin}/numerical-methods-atlas/${edition}/equation-guide/"`));
  assert.ok(!result.html.includes('<script'),'following method links needs no JavaScript');
  assert.match(result.html,/<details class="equation-guide-toc">/);
  for(const method of result.record.chapters.flatMap(c=>c.methods))assert.ok(result.markdown.includes(`](${origin+method.url})`));
 }
});

test('published equation guides are reachable from contents and retain the same HTML, JSON and Markdown routes',()=>{
 for(const lang of ['ja','en']){
  const prefix=`numerical-methods-atlas/${lang}/equation-guide/`,record=json(prefix+'index.json');
  checkLinks(text(prefix+'index.html'),record);
  const route=`/numerical-methods-atlas/${lang}/equation-guide/`,contents=`numerical-methods-atlas/${lang}/read/`;
  assert.match(text(contents+'index.html'),new RegExp(`data-reading-equation-guide href="${route}"`));
  assert.equal(json(contents+'index.json').equation_guide.url,route);
  assert.ok(text(contents+'index.md').includes(`](${origin+route})`));
  for(const [source,sha]of Object.entries(record.source_sha256))assert.equal(createHash('sha256').update(readFileSync(new URL(source,root))).digest('hex'),sha);
  for(const method of record.chapters.flatMap(c=>c.methods))assert.ok(text(prefix+'index.md').includes(`](${origin+method.url})`));
 }
});
