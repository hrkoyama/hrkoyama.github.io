// General words and multiword searches; all samples retained, no numerical execution.
import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import os from 'node:os';
import {atlasSearch,makeSearch} from '../search/engine.mjs';
import {unpackSearchIndex} from '../search/compact-index.mjs';
import {methodAuditResultURL as resultURL} from '../scripts/method-search-audit.mjs';
import {generalSearchPlan,generalSearchDisplayRows} from '../scripts/general-search-queries.mjs';
import {isSearchIndexPath,searchMetadataPath,slowSearchConditions as conditions,QUERY_NAMES_PATH} from '../scripts/search-index-assets.mjs';

const json=path=>JSON.parse(readFileSync(new URL('..'+path,import.meta.url))),sha=value=>createHash('sha256').update(value).digest('hex');
const plan=generalSearchPlan(Number(process.env.ATLAS_GENERAL_BATCH),Number(process.env.ATLAS_GENERAL_REPETITIONS||3));
const harness=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const variants=[{"id": "before", "sha": "b51700592b417423043c286c1018368890c07bcd", "tree": "ef57d5e53361d8882f2a9da6630ca0f17b37324a", "port": 4199}, {"id": "after", "sha": "40c5dc922f55abb0c701f6110060522d0e6ecf8b", "tree": "5f9beb755d7c7645cebecbead37bb2807f65ed2c", "port": 4198}];
const atlas=json('/search/atlas-query-index.json'),site=json('/search/query-index.json');
const engines={atlas:atlasSearch(atlas),all:makeSearch(unpackSearchIndex(site).documents)},hashes=new Map();
const expectedHash=(variant,path)=>{const key=variant.id+':'+path;if(!hashes.has(key))hashes.set(key,sha(variant.id==='before'?execFileSync('git',['show',variant.sha+':'+path.slice(1)],{maxBuffer:64*1024*1024}):readFileSync(new URL('..'+path,import.meta.url))));return hashes.get(key);};


async function measure(row,browser,info,variant,order){
 const context=await browser.newContext({baseURL:'http://127.0.0.1:'+variant.port,serviceWorkers:'block',viewport:conditions.viewport});
 try{
 const page=await context.newPage(),source=variant.sha,tree=variant.tree;
 const expected=generalSearchDisplayRows(engines[row.scope](row.query,row.language,row.scope));
 const indexPath=variant.id==='before'?'/search/'+(row.scope==='atlas'?'atlas-':'')+'route-index.json':searchMetadataPath(row.scope,false),ordinaryPath=searchMetadataPath(row.scope,true),sourcePath=row.scope==='atlas'?'/search/atlas-query-index.json':'/search/query-index.json';
 const client=await page.context().newCDPSession(page),requests=[],requestNames=new Map(),applied=new Map(),responses=new Map(),errors=[],failed=[];
 await client.send('Network.enable');await client.send('Network.setCacheDisabled',{cacheDisabled:true});
 const {ruleIds}=await client.send('Network.emulateNetworkConditionsByRule',{matchedNetworkConditions:[{urlPattern:'',latency:conditions.latency_ms,downloadThroughput:conditions.download_bits_per_second/8,uploadThroughput:conditions.upload_bits_per_second/8,connectionType:'cellular3g'}]});
 await client.send('Emulation.setCPUThrottlingRate',{rate:conditions.cpu_slowdown_multiplier});
 client.on('Network.requestWillBeSent',e=>requestNames.set(e.requestId,e.request.url));
 client.on('Network.requestWillBeSentExtraInfo',e=>applied.set(e.requestId,e.appliedNetworkConditionsId));
 page.on('request',request=>requests.push(request.url()));page.on('pageerror',error=>errors.push(error.message));
 page.on('requestfailed',request=>failed.push(request.url()+': '+request.failure()?.errorText));
 page.on('response',response=>{if(response.status()>=400)failed.push(response.status()+' '+response.url());if(isSearchIndexPath(new URL(response.url()).pathname))responses.set(new URL(response.url()).pathname,response);});
 await page.addInitScript(()=>{
  const s={input:null,submit:null,warm:false,warmInput:null,warmSubmit:null};window.__methodAudit=s;
  document.addEventListener('input',()=>{s.input??=performance.now();if(s.warm)s.warmInput??=performance.now();},true);
  document.addEventListener('submit',()=>{s.submit??=performance.now();if(s.warm)s.warmSubmit??=performance.now();},true);
 });
 await page.goto('/search/?lang='+row.language+'&scope='+row.scope,{waitUntil:'domcontentloaded'});
 const input=page.locator('#search-query'),first=page.locator('#search-results > li h2 a').first();
 await expect(input).toBeVisible();await expect(page.locator('#search-status')).toHaveText(row.language==='ja'?/公開ページ・資料/:/Search .*public pages/);
 const ready=await page.evaluate(()=>performance.now());expect(requests.some(url=>new URL(url).pathname===indexPath)).toBe(false);
 await input.fill(row.query);await input.press('Enter');if(expected.length){await expect(first).toHaveAttribute('href',resultURL(expected[0],row.language));await first.click({trial:true});}else{await expect(page.locator('#search-status')).toHaveText(row.language==='ja'?/一致するページはありません/:/No results/);await expect(first).toHaveCount(0);}
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 const timing=await page.evaluate(()=>({end:performance.now(),input:window.__methodAudit.input,submit:window.__methodAudit.submit,resources:performance.getEntriesByType('resource').map(resource=>resource.toJSON())}));
 const assets=[];
 for(const resource of timing.resources.filter(resource=>isSearchIndexPath(new URL(resource.name).pathname))){
  const path=new URL(resource.name).pathname,response=responses.get(path),body=await response.body(),hash=sha(body);
  expect(hash).toBe(expectedHash(variant,path));expect(resource.encodedBodySize).toBeGreaterThan(0);expect(resource.decodedBodySize).toBe(body.length);
  expect(['gzip','br','zstd']).toContain(response.headers()['content-encoding']);
  const request=[...requestNames].find(([,url])=>new URL(url).pathname===path);expect(ruleIds).toContain(applied.get(request?.[0]));
  assets.push({path,sha256:hash,encoded_bytes:resource.encodedBodySize,decoded_bytes:body.length,network_rule_applied:true});
 }
 expect(assets.some(asset=>asset.path===QUERY_NAMES_PATH)).toBe(true);expect(assets.some(asset=>asset.path===indexPath)).toBe(true);
 const header=JSON.parse(await responses.get(indexPath).text());expect(header.source_sha256||header.partitioned_search?.source_sha256).toBe(expectedHash(variant,sourcePath));
 expect(requests.some(url=>[ordinaryPath,sourcePath].includes(new URL(url).pathname))).toBe(false);
 for(const request of requests.filter(url=>isSearchIndexPath(new URL(url).pathname))){
  const url=new URL(request);expect([...url.searchParams.keys()].every(key=>['v','parts'].includes(key))).toBe(true);expect(url.hash).toBe('');
 }
 expect(errors).toEqual([]);expect(failed).toEqual([]);expect(timing.input).not.toBeNull();expect(timing.submit).not.toBeNull();
 await input.fill('');await input.press('Enter');await expect(first).toHaveCount(0);
 const beforeWarm=requests.filter(url=>isSearchIndexPath(new URL(url).pathname)).length;
 await page.evaluate(()=>{window.__methodAudit.warm=true;});await input.fill(row.query);await input.press('Enter');
 if(expected.length){await expect(first).toHaveAttribute('href',resultURL(expected[0],row.language));await first.click({trial:true});}else{await expect(page.locator('#search-status')).toHaveText(row.language==='ja'?/一致するページはありません/:/No results/);await expect(first).toHaveCount(0);}
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 const warm=await page.evaluate(()=>({end:performance.now(),input:window.__methodAudit.warmInput,submit:window.__methodAudit.warmSubmit}));
 const warmRequests=requests.filter(url=>isSearchIndexPath(new URL(url).pathname)).length-beforeWarm;expect(warmRequests).toBe(0);expect(errors).toEqual([]);expect(failed).toEqual([]);
 const sample={passed:true,source_commit:source,tested_tree:tree,harness_commit:harness,target:'candidate',variant:variant.id,pair_order:order,pair_key:row.id+'/'+row.scope+'/'+row.language+'/'+info.repeatEachIndex,inventory_sha256:plan.inventory_sha256,batch:plan.batch,
  query_id:row.id,query:row.query,search_scope:row.scope,language:row.language,repetition:info.repeatEachIndex,first_result:expected.length?resultURL(expected[0],row.language):null,result_count:expected.length,
  measurements:{navigation_to_search_ready_ms:ready,input_to_actionable_result_ms:timing.end-timing.input,submit_to_actionable_result_ms:timing.end-timing.submit,navigation_to_actionable_result_ms:timing.end,index_encoded_bytes:assets.reduce((n,asset)=>n+asset.encoded_bytes,0),index_decoded_bytes:assets.reduce((n,asset)=>n+asset.decoded_bytes,0),warm_input_to_actionable_result_ms:warm.end-warm.input,warm_submit_to_actionable_result_ms:warm.end-warm.submit,warm_index_requests:warmRequests},
  index_assets:assets,conditions,browser:browser.version(),host:{platform:os.platform(),arch:os.arch(),cpu_model:os.cpus()[0]?.model,node:process.version},
  caveat:'Before and after alternate on the same CI worker; three samples of 24 general/multiword queries, two UI languages and two scopes. Not a stable p95 or physical-device SLA. All requests shaped before navigation; every search asset counted, including the names module loaded before input. No numerical execution.'};
 await writeFile(info.outputPath('sample-'+variant.id+'.json'),JSON.stringify(sample)+'\n');await client.detach();
 }finally{await context.close();}
}
for(const row of plan.cases)test(`paired ${row.scope} ${row.language} ${row.id}`,async({browser},info)=>{const order=(row.index+info.repeatEachIndex)%2?[...variants].reverse():variants;for(let i=0;i<order.length;i++)await measure(row,browser,info,order[i],i);});
