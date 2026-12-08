/** Remote-only real-corpus comparison against the retained ranking engine. */
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {makeSearch} from '../search/engine.mjs';
import {loadGenreSearch} from '../search/genre-index.mjs';
assert.equal(process.env.GITHUB_ACTIONS,'true');
const started=performance.now();
const documents=JSON.parse(execFileSync('python3',['-B','-c',"import sys,json;from pathlib import Path;sys.path.insert(0,'scripts');from public_search_documents import collect;print(json.dumps(collect(Path.cwd())[0],ensure_ascii=False))"],{maxBuffer:128*1024*1024}));
const atlas=execFileSync('node',['scripts/export-atlas-genre.mjs'],{maxBuffer:64*1024*1024,encoding:'utf8'}).trim().split('\n').map(JSON.parse);
const manifest=JSON.parse(readFileSync('search/genres/manifest.json'));
const loaded=[];
for(const genre of manifest.genres){const meta=JSON.parse(readFileSync('.'+genre.manifest.url));for(const asset of Object.values(meta.views.site.documents))loaded.push(...JSON.parse(readFileSync('.'+asset.url)).documents);}
const clean=rows=>rows.map(({_search_vocabulary,...row})=>row).sort((a,b)=>a.url.localeCompare(b.url)||String(a.id||'').localeCompare(String(b.id||'')));
assert.deepEqual(clean(loaded),clean(documents),'Every public record and its full body must survive migration');
const engine=await loadGenreSearch(undefined,{fetcher:async path=>new Response(readFileSync('.'+path))});
const queries=['Sequoia','セコイア','Roadrunner','ＭＵＳＣＬ','ＫＥＥＰ法','shock tube','共役勾配法','finite volume','WENO code','Runge Kutta','熱的不安定性','𠮷野'];
let comparisons=0;
const sig=rows=>rows.map(row=>[row.url,row.score,!!row.executionPriority,!!row.entityPriority]);
for(const scope of ['hpci','atlas','all-full']){
 const source=scope==='hpci'?documents.filter(d=>d.url.startsWith('/hpci-policy/')):scope==='atlas'?atlas:documents;
 const baseline=makeSearch(source);
 for(const language of ['ja','en'])for(const query of queries){
  assert.deepEqual(sig(await engine(query,language,scope)),sig(baseline(query,language,scope==='atlas'?'atlas':'all')),`${scope} ${language} ${query}`);comparisons++;
 }
}
mkdirSync('test-results/search-quality-build',{recursive:true});
const result={passed:true,public_records:documents.length,atlas_records:atlas.length,comparisons,overview_gzip_bytes:manifest.overview_gzip_bytes,seconds:(performance.now()-started)/1000};
writeFileSync('test-results/search-quality-build/corpus-verification.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
