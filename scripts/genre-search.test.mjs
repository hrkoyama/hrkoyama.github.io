import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {makeSearch} from '../search/engine.mjs';
import {loadGenreSearch,routingGrams} from '../search/genre-index.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const methodSource=JSON.parse(readFileSync(new URL('../catalog/atlas-methods.json',import.meta.url))).methods.find(m=>m.id==='muscl');
assert.ok(methodSource);
const method={...methodSource,url:'/numerical-methods-atlas/methods/muscl/'};
const documents=[
 {url:'/hpci-policy/',title:'計算科学政策 Sequoia',titleEn:'Computing policy',text:'Roadrunner remains. セコイア Sequoia was deployed in 2012.',lang:'both'},
 {url:'/hpci-policy/history.html',title:'委員会と予算',text:'平成と研究予算。𠮷野の公開資料。café and nucleus.',lang:'ja'},
 {url:'/numerical-methods-atlas/ja/sod/',title:'Sod shock tube',text:'Sod shock tube: finite volume and conservation laws. 共役勾配法は別の解説。',lang:'ja'},
 {url:'/numerical-methods-atlas/ja/substring/',title:'Boundary cases',text:'xabcy does not include an ASCII word abc. supplementary 𠮷野と café.',lang:'ja'},
 {url:method.url,title:method.name.ja,titleEn:method.name.en,text:'MUSCL reconstruction on shock tubes; conservation laws.',lang:'both',method},
 {url:'/notebooks/notebook.html?id=n1',title:'大学ノート',text:'熱力学と講義ノート thermodynamics.',lang:'ja'}
];

function fixture(t){
 const directory=mkdtempSync(join(process.env.TMPDIR||tmpdir(),'genre-runtime-'));
 t.after(()=>rmSync(directory,{recursive:true,force:true}));
 const source=String.raw`
import json,sys,shutil
from pathlib import Path
sys.path.insert(0,'scripts')
from genre_search import build
payload=json.loads(sys.argv[1]);root=Path(payload['root'])
for name in ['catalog/search-genres.json','scripts/genre_search.py','scripts/build-search.py','scripts/public_search_documents.py','scripts/export-atlas-genre.mjs','frontend/search/engine.mjs']:
 p=root/name;p.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(Path.cwd()/name,p)
urls=sorted({d['url'].split('?')[0] for d in payload['documents']})
(root/'sitemap.xml').write_text('<urlset>'+''.join('<url><loc>https://hrkoyama.github.io'+u+'</loc></url>'for u in urls)+'</urlset>')
build(root,payload['documents'],{},atlas=[d for d in payload['documents']if d['url'].startswith('/numerical-methods-atlas/')])
`;
 execFileSync('python3',['-B','-c',source,JSON.stringify({root:directory,documents})],{cwd:root,env:{...process.env,PYTHONDONTWRITEBYTECODE:'1'}});
 const requests=[];
 const fetcher=async path=>{requests.push(path);return new Response(readFileSync(join(directory,path)),{status:200});};
 return {directory,requests,fetcher};
}
const signature=rows=>rows.map(row=>[row.url,row.score,!!row.executionPriority,!!row.entityPriority]);

test('genre routing preserves independent baseline results, scores and Unicode/ASCII boundaries',async t=>{
 const f=fixture(t),engine=await loadGenreSearch(undefined,{fetcher:f.fetcher});
 for(const scope of ['hpci','atlas','notebooks','all-full']){
  const selected=scope==='all-full'?documents:documents.filter(d=>d.url.startsWith(scope==='atlas'?'/numerical-methods-atlas/':scope==='hpci'?'/hpci-policy/':'/notebooks/'));
  const baseline=makeSearch(selected);
  for(const language of ['ja','en'])for(const query of ['Sequoia','セコイア','𠮷野','ＳＯＤ','shock tube','finite volume','abc','xabcy','MUSCL','café','ノート','共役勾配法','の','Sod code','the','']){
   assert.deepEqual(signature(await engine(query,language,scope)),signature(baseline(query,language,scope==='atlas'?'atlas':'all')),scope+': '+language+' '+query);
  }
 }
 assert.deepEqual(routingGrams('ＳＯＤ 𠮷野と code'),['sod','𠮷野と']);
});

test('a policy query cannot fetch another genre or a monolithic legacy corpus',async t=>{
 const f=fixture(t),engine=await loadGenreSearch(undefined,{fetcher:f.fetcher});
 const found=await engine('Sequoia','ja','hpci');assert.equal(found[0].url,'/hpci-policy/');
 assert.ok(f.requests.every(p=>p==='/search/genres/manifest.json'||p.startsWith('/search/genres/hpci/')));
 assert.ok(f.requests.every(p=>!p.includes('/terms/')&&!p.includes('query-index')));
 const count=f.requests.length;await engine('Sequoia','ja','hpci');assert.equal(f.requests.length,count,'Repeat query must reuse verified genre assets');
});

test('the small overview is explicit and cannot silently stand in for full text',async t=>{
 const f=fixture(t),engine=await loadGenreSearch(undefined,{fetcher:f.fetcher});
 await engine('Sequoia','ja','all');
 assert.ok(f.requests.filter(p=>p!='/search/genres/manifest.json').every(p=>p.includes('/overview.')));
 assert.equal(engine.manifest.records,documents.length);
});

test('a failed fetch is evicted and the same query can be retried',async t=>{
 const f=fixture(t);let failed=false;
 const fetcher=async path=>{if(!failed&&path.includes('/routing.')){failed=true;return new Response('failed',{status:503});}return f.fetcher(path);};
 const engine=await loadGenreSearch(undefined,{fetcher});
 await assert.rejects(()=>engine('Sequoia','ja','hpci'),/request failed/);
 assert.equal((await engine('Sequoia','ja','hpci'))[0].url,'/hpci-policy/');
});

test('corruption fails closed and cannot be hidden by falling back to unverified content',async t=>{
 const f=fixture(t);
 const fetcher=async path=>path.includes('/documents.')?new Response(new TextEncoder().encode('{"altered":true}')):f.fetcher(path);
 const engine=await loadGenreSearch(undefined,{fetcher});
 await assert.rejects(()=>engine('Sequoia','ja','hpci'),/integrity mismatch/);
});

test('unsafe manifest paths and malformed routing layouts are rejected',async t=>{
 const f=fixture(t),path=join(f.directory,'/search/genres/manifest.json'),manifest=JSON.parse(readFileSync(path));
 manifest.genres[0].manifest.url='https://attacker.invalid/data';writeFileSync(path,JSON.stringify(manifest));
 await assert.rejects(()=>loadGenreSearch(undefined,{fetcher:f.fetcher}),/Unsafe search asset/);
 await assert.rejects(()=>loadGenreSearch('https://attacker.invalid/manifest.json'),/Unknown search manifest/);
});
