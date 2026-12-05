// Synthetic browser measurement. No scientific solver, reference or ZIP is run.
import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import os from 'node:os';
import {performanceQuery} from '../scripts/summarize-search-performance.mjs';
import {methodQueryNames} from '../search/method-query-names.mjs';
import {normalize} from '../search/engine.mjs';
import {isSearchIndexPath,searchMetadataPath,slowSearchConditions,QUERY_NAMES_PATH} from '../scripts/search-index-assets.mjs';
const profile=process.env.ATLAS_PERF_QUERY||'default';
const {query,expectedFirst}=performanceQuery(profile);
const scope=process.env.ATLAS_PERF_SCOPE||'atlas';
if(!['atlas','all'].includes(scope))throw Error('Unknown search scope');
const sourcePath=scope==='all'?'/search/query-index.json':'/search/atlas-query-index.json';
const registered=new Set(methodQueryNames.map(name=>normalize(name))).has(normalize(query));
const indexPath=searchMetadataPath(scope,registered),isIndex=isSearchIndexPath;
const conditions=slowSearchConditions;
const expectedHash=createHash('sha256').update(readFileSync(new URL('..'+indexPath,import.meta.url))).digest('hex');
const sourceHash=createHash('sha256').update(readFileSync(new URL('..'+sourcePath,import.meta.url))).digest('hex');

test(`cold navigation and first actionable ${scope} search result`,async({page,browser},info)=>{
 const {language,entry,search_scope}=info.project.metadata;expect(search_scope).toBe(scope);
 const client=await page.context().newCDPSession(page),errors=[],resourcesFailed=[],requestURLs=[],requestNames=new Map(),applied=new Map(),responses=new Map();
 await client.send('Network.enable');await client.send('Network.setCacheDisabled',{cacheDisabled:true});
 const {ruleIds}=await client.send('Network.emulateNetworkConditionsByRule',{matchedNetworkConditions:[{urlPattern:'',latency:conditions.latency_ms,downloadThroughput:conditions.download_bits_per_second/8,uploadThroughput:conditions.upload_bits_per_second/8,connectionType:'cellular3g'}]});
 await client.send('Emulation.setCPUThrottlingRate',{rate:conditions.cpu_slowdown_multiplier});
 client.on('Network.requestWillBeSent',e=>requestNames.set(e.requestId,e.request.url));
 client.on('Network.requestWillBeSentExtraInfo',e=>applied.set(e.requestId,e.appliedNetworkConditionsId));
 page.on('pageerror',e=>errors.push(e.message));
 page.on('requestfailed',r=>resourcesFailed.push(r.url()+': '+r.failure()?.errorText));
 page.on('request',r=>requestURLs.push(r.url()));
 page.on('response',r=>{if(r.status()>=400)resourcesFailed.push(r.status()+' '+r.url());if(isIndex(new URL(r.url()).pathname))responses.set(new URL(r.url()).pathname,r);});
 await page.addInitScript(({indexPath})=>{
  const state={input:null,submit:null,json:[],longTasks:[],warmArmed:false,warmInput:null,warmSubmit:null};window.__atlasSearchPerformance=state;
  document.addEventListener('input',()=>{state.input??=performance.now();if(state.warmArmed)state.warmInput??=performance.now();},true);
  document.addEventListener('submit',()=>{state.submit??=performance.now();if(state.warmArmed)state.warmSubmit??=performance.now();},true);
  if(PerformanceObserver.supportedEntryTypes.includes('longtask'))new PerformanceObserver(list=>{for(const x of list.getEntries())state.longTasks.push({start:x.startTime,duration:x.duration});}).observe({type:'longtask',buffered:true});
  const original=window.fetch.bind(window);
  window.fetch=(...args)=>original(...args).then(response=>{
   const path=new URL(response.url,location.href).pathname;
   if(path===indexPath){
    const json=response.json.bind(response);response.json=async()=>{
     const mark={path,start:performance.now(),end:null};state.json.push(mark);
     try{return await json();}finally{mark.end=performance.now();}
    };
   }
   return response;
  });
 },{indexPath});
 const indexPromise=page.waitForResponse(r=>new URL(r.url()).pathname===indexPath);
 const start=entry==='home'?`/numerical-methods-atlas/?lang=${language}`:`/search/?scope=${scope}&lang=${language}`;
 await page.goto(start,{waitUntil:'domcontentloaded'});
 const input=page.locator(entry==='home'?'#home-search-input':'#search-query');
 await expect(input).toBeVisible();
 if(entry==='global')await expect(page.locator('#search-status')).toHaveText(language==='ja'?/公開ページ・資料/:/Search .*public pages/);
 const ready=await page.evaluate(()=>performance.now());
 expect(requestURLs.some(u=>new URL(u).pathname===indexPath)).toBe(false);
 await input.fill(query);await input.press('Enter');
 const first=page.locator(entry==='home'?'#home-search-results > li':'#search-results > li').first().locator(entry==='home'?'a':'h2 a').first();
 await expect(first).toHaveAttribute('href',expectedFirst+'?lang='+language);
 await first.click({trial:true});
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 const metric=await page.evaluate(()=>({end:performance.now(),state:window.__atlasSearchPerformance,navigation:performance.getEntriesByType('navigation')[0].toJSON(),resources:performance.getEntriesByType('resource').map(x=>x.toJSON())}));
 const indexResponse=await indexPromise,body=await indexResponse.body();
 const actualHash=createHash('sha256').update(body).digest('hex');expect(actualHash).toBe(expectedHash);
 const header=JSON.parse(body);expect(header.partitioned_search?.source_sha256||header.source_sha256).toBe(sourceHash);
 const transfer=metric.resources.find(r=>new URL(r.name).pathname===indexPath);
 expect(transfer.encodedBodySize).toBeGreaterThan(0);expect(transfer.decodedBodySize).toBe(body.length);
 const indexRequest=[...requestNames].find(([,u])=>new URL(u).pathname===indexPath);
 expect(ruleIds).toContain(applied.get(indexRequest?.[0]));
 expect(['gzip','br','zstd']).toContain(indexResponse.headers()['content-encoding']);
 const transfers=metric.resources.filter(r=>isIndex(new URL(r.name).pathname)),assets=[];
 for(const resource of transfers){
  const path=new URL(resource.name).pathname,response=responses.get(path),raw=await response.body();
  const hash=createHash('sha256').update(raw).digest('hex');
  expect(hash).toBe(createHash('sha256').update(readFileSync(new URL('..'+path,import.meta.url))).digest('hex'));
  expect(resource.encodedBodySize).toBeGreaterThan(0);expect(resource.decodedBodySize).toBe(raw.length);
  expect(['gzip','br','zstd']).toContain(response.headers()['content-encoding']);
  const request=[...requestNames].find(([,url])=>new URL(url).pathname===path);expect(ruleIds).toContain(applied.get(request?.[0]));
  assets.push({path,sha256:hash,encoded_bytes:resource.encodedBodySize,decoded_bytes:raw.length,network_rule_applied:applied.get(request[0])});
 }
 expect(assets.length).toBeGreaterThan(1);
 expect(assets.some(asset=>asset.path===QUERY_NAMES_PATH)).toBe(true);
 expect(requestURLs.some(url=>new URL(url).pathname===sourcePath)).toBe(false);
 expect(requestURLs.some(url=>new URL(url).pathname===searchMetadataPath(scope,!registered))).toBe(false);
 expect(errors).toEqual([]);expect(resourcesFailed).toEqual([]);
 expect(requestURLs.some(u=>[...new URL(u).searchParams.values()].some(value=>value.includes(query)))).toBe(false);
 expect(metric.state.input).not.toBeNull();expect(metric.state.submit).not.toBeNull();
 const jsonEnd=metric.state.json.at(-1)?.end;expect(jsonEnd).toBeGreaterThan(0);
 // Clear and submit first, so the previous matching row cannot satisfy a warm
 // result assertion. HTTP cache stays disabled; only the page's engine is warm.
 await input.fill('');await input.press('Enter');await expect(first).toHaveCount(0);
 const beforeWarm=requestURLs.filter(u=>isIndex(new URL(u).pathname)).length;
 await page.evaluate(()=>{window.__atlasSearchPerformance.warmArmed=true;});
 await input.fill(query);await input.press('Enter');
 await expect(first).toHaveAttribute('href',expectedFirst+'?lang='+language);
 await first.click({trial:true});
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 const warm=await page.evaluate(()=>({end:performance.now(),input:window.__atlasSearchPerformance.warmInput,submit:window.__atlasSearchPerformance.warmSubmit}));
 expect(warm.input).not.toBeNull();expect(warm.submit).not.toBeNull();
 const warmIndexRequests=requestURLs.filter(u=>isIndex(new URL(u).pathname)).length-beforeWarm;
 expect(warmIndexRequests).toBe(0);expect(errors).toEqual([]);expect(resourcesFailed).toEqual([]);
 expect(requestURLs.some(u=>[...new URL(u).searchParams.values()].some(value=>value.includes(query)))).toBe(false);
 const source=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
 const row={passed:true,source_commit:source,tested_tree:process.env.ATLAS_PERF_TREE||execFileSync('git',['write-tree'],{encoding:'utf8'}).trim(),target:process.env.ATLAS_PERF_TARGET||'candidate',search_scope:scope,query_profile:profile,language,entry,repetition:info.repeatEachIndex,query,conditions,
  measurements:{navigation_to_search_ready_ms:ready,input_to_actionable_result_ms:metric.end-metric.state.input,submit_to_actionable_result_ms:metric.end-metric.state.submit,navigation_to_actionable_result_ms:metric.end,index_transfer_ms:Math.max(...transfers.map(r=>r.responseEnd))-Math.min(...transfers.map(r=>r.startTime)),index_encoded_bytes:assets.reduce((n,a)=>n+a.encoded_bytes,0),index_decoded_bytes:assets.reduce((n,a)=>n+a.decoded_bytes,0),index_response_to_json_ready_ms:Math.max(0,jsonEnd-transfer.responseEnd),json_ready_to_actionable_result_ms:metric.end-jsonEnd,search_long_task_ms:metric.state.longTasks.filter(t=>t.start>=metric.state.input).reduce((n,t)=>n+t.duration,0),warm_input_to_actionable_result_ms:warm.end-warm.input,warm_submit_to_actionable_result_ms:warm.end-warm.submit,warm_index_requests:warmIndexRequests},
  index_sha256:actualHash,source_index_sha256:sourceHash,index_assets:assets,index_content_encoding:indexResponse.headers()['content-encoding'],first_result:await first.getAttribute('href'),network_rule_ids:ruleIds,index_rule_applied:applied.get(indexRequest[0]),
  browser:browser.version(),host:{platform:os.platform(),arch:os.arch(),release:os.release(),cpus:os.cpus().length,cpu_model:os.cpus()[0]?.model,node:process.version,runner_image:process.env.ImageOS||'',runner_image_version:process.env.ImageVersion||''},
  diagnostics:metric,request_paths:requestURLs.map(u=>new URL(u).pathname),
  caveats:['Three repetitions per language/entry; report min/median/max, not a stable tail percentile.','Test-only fetch timing and long-task observers add instrumentation overhead. Response-to-JSON and JSON-to-actionable are combined phases, not an independent solver or exact CPU/decompression profile.','Candidate uses a loopback gzip fixture; published target uses the actual HR CDN. HTTP-cache cold does not mean a cold operating-system disk cache.','Warm means a repeat search in the same page with its parsed index/engine in memory, after clearing the old results; HTTP cache remains disabled.']};
 await writeFile(info.outputPath('sample.json'),JSON.stringify(row,null,2)+'\n');
 await client.detach();
});
