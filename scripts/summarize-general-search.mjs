import {readFile,readdir,mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {isDeepStrictEqual} from 'node:util';
import {generalSearchPlan} from './general-search-queries.mjs';
import {isSearchIndexPath,QUERY_NAMES_PATH,slowSearchConditions} from './search-index-assets.mjs';

const hash=/^[a-f0-9]{64}$/,commit=/^[a-f0-9]{40}$/;
const metrics=['navigation_to_search_ready_ms','input_to_actionable_result_ms','submit_to_actionable_result_ms','navigation_to_actionable_result_ms','index_encoded_bytes','index_decoded_bytes','warm_input_to_actionable_result_ms','warm_submit_to_actionable_result_ms','warm_index_requests'];
export function summarizeGeneralSearch(rows,runner,plan,measuredAt=new Date().toISOString()){
 const errors=[],seen=new Set(),expected=new Map(plan.cases.map(row=>[row.id+'/'+row.scope+'/'+row.language,row]));
 const fail=message=>errors.push(message);
 if(rows.length!==plan.expected_samples)fail('incomplete-sample-count');
 for(const row of rows){
  const key=row.query_id+'/'+row.search_scope+'/'+row.language,identity=expected.get(key),sample=key+'/'+row.repetition;
  if(!identity||row.query!==identity.query||row.language!==identity.language||row.batch!==plan.batch||row.inventory_sha256!==plan.inventory_sha256)fail('unexpected-identity:'+sample);
  if(seen.has(sample)||!Number.isInteger(row.repetition)||row.repetition<0||row.repetition>=plan.repetitions)fail('duplicate-or-invalid-repetition:'+sample);seen.add(sample);
  if(row.passed!==true||!commit.test(row.source_commit)||!commit.test(row.tested_tree)||!['candidate','published'].includes(row.target)||!row.browser||!row.host?.cpu_model||!Number.isInteger(row.result_count)||row.result_count<0||(row.result_count>0?!row.first_result?.startsWith('/'):row.first_result!==null))fail('invalid-sample:'+sample);
  if(!isDeepStrictEqual(row.conditions,slowSearchConditions))fail('changed-conditions:'+sample);
  if(metrics.some(metric=>!Number.isFinite(row.measurements?.[metric])||row.measurements[metric]<0)||row.measurements?.warm_index_requests!==0)fail('invalid-timing-or-warm-refetch:'+sample);
  const assets=row.index_assets,paths=new Set();let encoded=0,decoded=0;
  if(!Array.isArray(assets)||!assets.length){fail('missing-index-assets:'+sample);continue;}
  for(const asset of assets){
   if(!isSearchIndexPath(asset.path)||paths.has(asset.path)||!hash.test(asset.sha256)||!Number.isSafeInteger(asset.encoded_bytes)||asset.encoded_bytes<=0||!Number.isSafeInteger(asset.decoded_bytes)||asset.decoded_bytes<=0||asset.network_rule_applied!==true||(asset.path.includes('/terms/')&&!asset.path.includes(asset.sha256)))fail('invalid-index-asset:'+sample);
   paths.add(asset.path);encoded+=asset.encoded_bytes;decoded+=asset.decoded_bytes;
  }
  if(!paths.has(QUERY_NAMES_PATH)||!paths.has('/search/'+(row.search_scope==='atlas'?'atlas-':'')+(process.env.ATLAS_GENERAL_SOURCE_SHA?'route-index':'paged-index')+'.json')||![...paths].some(p=>p.includes('/terms/'))||encoded!==row.measurements?.index_encoded_bytes||decoded!==row.measurements?.index_decoded_bytes)fail('incomplete-index-accounting:'+sample);
 }
 for(const field of ['source_commit','tested_tree','target','browser'])if(new Set(rows.map(row=>row[field])).size!==1)fail('mixed-'+field);
 for(const row of plan.cases)for(let rep=0;rep<plan.repetitions;rep++)if(!seen.has(row.id+'/'+row.scope+'/'+row.language+'/'+rep))fail('missing-identity:'+row.id+'/'+row.scope+'/'+row.language+'/'+rep);
 if(!runner?.stats||runner.stats.expected!==plan.expected_samples||runner.stats.unexpected!==0||runner.stats.flaky!==0||runner.stats.skipped!==0)fail('incomplete-or-failed-runner');
 const groups=plan.cases.map(identity=>{
  const samples=rows.filter(row=>row.query_id===identity.id&&row.search_scope===identity.scope&&row.language===identity.language),values=samples.map(row=>row.measurements?.input_to_actionable_result_ms).filter(Number.isFinite).sort((a,b)=>a-b);
  return {...identity,samples:samples.length,min_ms:values[0],...(values.length===3?{median_ms:values[1]}:{}),max_ms:values.at(-1)};
 });
 return {format_version:1,passed:errors.length===0,errors,measured_at_utc:measuredAt,source_commit:rows[0]?.source_commit,tested_tree:rows[0]?.tested_tree,target:rows[0]?.target,
  inventory_sha256:plan.inventory_sha256,raw_queries:plan.raw_queries,batch:plan.batch,repetitions:plan.repetitions,
  expected_samples:plan.expected_samples,sample_count:rows.length,conditions:slowSearchConditions,groups,slowest:groups.filter(row=>Number.isFinite(row.max_ms)).sort((a,b)=>b.max_ms-a.max_ms).slice(0,20),samples:rows,
  scope:'Every selected general or multiword query in both scopes and both UI languages, with a fresh context and shaping before navigation. All samples retained; three repetitions do not establish a stable p95. All index data, including the names module loaded before input, are counted; navigation timings retain that cost. No numerical execution.'};
}
async function readSamples(root){
 let entries;try{entries=await readdir(root,{withFileTypes:true});}catch{return [];}
 const rows=[];for(const entry of entries){const file=path.join(root,entry.name);if(entry.isDirectory())rows.push(...await readSamples(file));else if(entry.name==='sample.json')rows.push(JSON.parse(await readFile(file,'utf8')));}return rows;
}
async function main(){
 const plan=generalSearchPlan(Number(process.env.ATLAS_GENERAL_BATCH),Number(process.env.ATLAS_GENERAL_REPETITIONS||3)),root='test-results/general-search-audit/'+plan.batch;
 let runner;try{runner=JSON.parse(await readFile(root+'/playwright-report.json','utf8'));}catch{}
 const report=summarizeGeneralSearch(await readSamples(root+'/samples'),runner,plan);
 await mkdir(root,{recursive:true});await writeFile(root+'/summary.json',JSON.stringify(report)+'\n');
 console.log(JSON.stringify({passed:report.passed,batch:plan.batch,sample_count:report.sample_count,expected_samples:report.expected_samples,errors:report.errors.slice(0,20),slowest:report.slowest.slice(0,3)}));
 if(!report.passed)process.exitCode=1;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url)await main();
