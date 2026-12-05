import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

const root=new URL('../',import.meta.url),origin='https://hrkoyama.github.io';
const text=path=>readFileSync(new URL(path,root),'utf8'),json=path=>JSON.parse(text(path));
const guide=json('catalog/atlas-equation-guide.json');
const methods=new Map(json('catalog/atlas-methods.json').methods.map(method=>[method.id,method]));
const directory=json('catalog/atlas-reading-index.json');
const chapterIds=[...new Set([...methods.values()].map(m=>m.reading.ja.split('/read/')[1].split('/')[0]))];
const orderedChapters=directory.groups.flatMap(g=>g.chapters.filter(id=>chapterIds.includes(id)));
const previousRaw=readFileSync(new URL('scripts/fixtures/atlas-all-method-equations-2026-12-05.json',root));
assert.equal(createHash('sha256').update(previousRaw).digest('hex'),'e5e914b2313b1a003ed4d9ed4d65dbf9820e1166167321379a273c093ba3cb0d');
const previous=JSON.parse(previousRaw);
const decode=value=>value.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#x27;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>');
const methodLinks=html=>[...html.matchAll(/<a\b[^>]*data-equation-guide-method="([^"]+)"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(m=>({id:m[1],url:decode(m[2]),name:decode(m[3].replace(/<[^>]*>/g,''))}));

test('equation-guide source includes the whole registry and retains the published fifteen chapter anchors',()=>{
 assert.equal(guide.schema_version,2);assert.equal(guide.selection,'all-methods');
 assert.deepEqual(guide.retained_chapter_anchors,previous.added_chapters);
 assert.equal(new Set(orderedChapters).size,chapterIds.length);
 assert.ok(Object.keys(guide.label_overrides).every(id=>methods.has(id)));
 for(const chapter of previous.added_chapters)assert.ok(chapterIds.includes(chapter));
 for(const [id,routes]of Object.entries(previous.all_routes))assert.deepEqual(methods.get(id).reading,routes);
 for(const method of methods.values())for(const lang of ['ja','en']){
  const route=new URL(method.reading[lang],origin);
  assert.equal(route.origin,origin);assert.match(route.hash,/^#[a-z0-9-]+$/);
  assert.ok(route.pathname.startsWith('/numerical-methods-atlas/'+lang+'/read/'));
 }
});

let rendered;
function render(){
 if(rendered)return rendered;
 const python=[
  'import importlib.util,json,pathlib',
  'root=pathlib.Path.cwd();spec=importlib.util.spec_from_file_location("reading_index",root/"scripts/build-atlas-reading-index.py")',
  'module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)',
  'load=lambda name:json.loads((root/name).read_text())',
  'titles={}',
  'for lang in ["ja","en"]:',
  ' for field in load("numerical-methods-atlas/"+lang+"/read/index.json")["groups"]:',
  '  for chapter in field["chapters"]:titles.setdefault(chapter["id"],{})[lang]=chapter["title"]',
  'records=module.equation_guide_records(load("catalog/atlas-equation-guide.json"),load("catalog/atlas-methods.json"),load("catalog/atlas-detailed-reading.json"),load("catalog/atlas-reading-index.json"),titles)',
  'print(json.dumps({lang:dict(record=record,html=module.equation_guide_page(record,"preview"),markdown=module.equation_guide_markdown(record))for lang,record in records.items()}))'
 ].join('\n');
 rendered=JSON.parse(execFileSync(process.env.PYTHON||'python3',['-B','-c',python],{cwd:fileURLToPath(root),encoding:'utf8',maxBuffer:2*1024*1024}));
 return rendered;
}
function checkLinks(html,record){
 const expected=record.chapters.flatMap(c=>c.methods),links=methodLinks(html);
 assert.equal(record.chapter_count,chapterIds.length);assert.equal(record.method_count,methods.size);
 assert.deepEqual(links,expected,'every visible method keeps its own exact defining-equation fragment');
 assert.deepEqual(links.map(x=>x.id).toSorted(),[...methods.keys()].toSorted());
 assert.deepEqual(record.chapters.map(c=>c.id),orderedChapters);
 assert.deepEqual(record.fields.flatMap(f=>f.chapters),orderedChapters);
 assert.deepEqual([...html.matchAll(/data-equation-guide-chapter="([^"]+)"/g)].map(m=>m[1]),orderedChapters);
 for(const chapter of record.chapters){
  assert.ok(html.includes('href="'+chapter.url+'"'));
  assert.ok(html.includes('id="chapter-'+chapter.id+'"'));
  for(const method of chapter.methods)assert.equal(method.url,methods.get(method.id).reading[record.language]);
 }
}
test('equation-guide renderer links every existing and added method without JavaScript',()=>{
 for(const [lang,result]of Object.entries(render())){
  checkLinks(result.html,result.record);
  assert.ok(result.html.includes('data-content-language="'+lang+'"'));
  for(const edition of ['ja','en'])assert.ok(result.html.includes('hreflang="'+edition+'" href="'+origin+'/numerical-methods-atlas/'+edition+'/equation-guide/"'));
  assert.ok(!result.html.includes('<script'));
  assert.match(result.html,/<details class="equation-guide-toc">/);
  assert.ok(!result.markdown.endsWith('\n\n'));
  for(const method of result.record.chapters.flatMap(c=>c.methods))assert.ok(result.markdown.includes(']('+origin+method.url+')'));
 }
});
test('published full equation guides agree with JSON, Markdown and complete chapter-index entries',()=>{
 for(const lang of ['ja','en']){
  const prefix='numerical-methods-atlas/'+lang+'/equation-guide/',record=json(prefix+'index.json');
  checkLinks(text(prefix+'index.html'),record);
  const route='/numerical-methods-atlas/'+lang+'/equation-guide/',contents='numerical-methods-atlas/'+lang+'/read/';
  assert.ok(text(contents+'index.html').includes('data-reading-equation-guide href="'+route+'"'));
  assert.equal(json(contents+'index.json').equation_guide.method_count,methods.size);
  assert.ok(text(contents+'index.md').includes(']('+origin+route+')'));
  for(const [source,sha]of Object.entries(record.source_sha256))assert.equal(createHash('sha256').update(readFileSync(new URL(source,root))).digest('hex'),sha);
  for(const method of record.chapters.flatMap(c=>c.methods))assert.ok(text(prefix+'index.md').includes(']('+origin+method.url+')'));
 }
});
test('site home, static and dynamic atlas home, and search retain direct bilingual guide entries',()=>{
 const renderedHome=JSON.parse(execFileSync(process.execPath,['scripts/render-atlas-landing.mjs'],{cwd:fileURLToPath(root),encoding:'utf8',maxBuffer:2*1024*1024}));
 const copy=json('catalog/atlas-home.json').landing;
 for(const lang of ['ja','en']){
  const route='/numerical-methods-atlas/'+lang+'/equation-guide/';
  assert.equal(copy[lang].equation_guide.href,route);assert.equal(copy[lang].equation_guide.label,guide.title[lang]);
  assert.ok(text('index.html').includes('data-equation-guide-entry="site-home" href="'+route+'"'));
  assert.ok(renderedHome[lang].includes('data-equation-guide-entry="atlas-home" href="'+route+'"'));
  assert.ok(text('numerical-methods-atlas/index.html').includes('data-equation-guide-entry="atlas-home" href="'+route+'"'));
  const search=text('search/index.html');
  assert.ok(search.includes('data-equation-guide-entry="search" data-site-language="'+lang+'" lang="'+lang+'" href="'+route+'"'));
  assert.ok(search.indexOf('data-equation-guide-entry="search"')<search.indexOf('id="search-status"'),'the guide stays outside query-dependent results and examples');
 }
});
test('every method remains searchable with a direct bilingual equation route in the regenerated atlas index',async()=>{
 const {atlasSearch}=await import('../search/engine.mjs');
 const {unpackSearchIndex}=await import('../search/compact-index.mjs');
 const search=atlasSearch(unpackSearchIndex(json('search/atlas-query-index.json')));
 for(const method of methods.values())for(const lang of ['ja','en']){
  const own=search(method.id,lang,'atlas').find(row=>row.kind==='method'&&row.method?.id===method.id);
  assert.ok(own,method.id+' '+lang+' canonical search card');
  assert.equal(new URL(own.method.reading[lang],origin).href,origin+method.reading[lang]);
 }
});
