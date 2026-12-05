import {readdir,readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {isSearchIndexPath,QUERY_NAMES_PATH} from './search-index-assets.mjs';

const queries={
 default:{query:'Sod test',expectedFirst:'/numerical-methods-atlas/code-and-data/examples/sod/'},
 unicode:{query:'共役勾配法',expectedFirst:'/numerical-methods-atlas/methods/cg/'},
 dg:{query:'DG',expectedFirst:'/numerical-methods-atlas/methods/dg/'},
 muscl:{query:'MUSCL',expectedFirst:'/numerical-methods-atlas/methods/muscl/'},
 weno:{query:'WENO',expectedFirst:'/numerical-methods-atlas/methods/weno-js/'},
};
export function performanceQuery(profile='default'){
 if(!Object.hasOwn(queries,profile))throw Error('Unknown query profile');
 return {...queries[profile]};
}
export function performancePlan(scope='atlas',profile='default'){
 if(!['atlas','all'].includes(scope))throw Error('Unknown search scope');
 performanceQuery(profile);
 const entries=scope==='atlas'&&profile==='default'?['home','global']:['global'];
 const groups=['ja','en'].flatMap(language=>entries.map(entry=>({language,entry})));
 return {scope,profile,groups,expectedSamples:groups.length*3,outputRoot:'test-results/'+(scope==='atlas'?'search-performance':'site-search-performance')+(profile==='default'?'':'-'+profile)};
}
const metricNames=['navigation_to_search_ready_ms','input_to_actionable_result_ms','submit_to_actionable_result_ms','navigation_to_actionable_result_ms','index_transfer_ms','index_encoded_bytes','index_decoded_bytes','index_response_to_json_ready_ms','json_ready_to_actionable_result_ms','search_long_task_ms','warm_input_to_actionable_result_ms','warm_submit_to_actionable_result_ms'];
function validAssets(row){
 const assets=row.index_assets;
 return /^[a-f0-9]{64}$/.test(row.source_index_sha256)&&Array.isArray(assets)&&assets.some(asset=>asset.path===QUERY_NAMES_PATH)&&new Set(assets.map(a=>a.path)).size===assets.length&&
  assets.every(a=>isSearchIndexPath(a.path)&&/^[a-f0-9]{64}$/.test(a.sha256)&&Number.isInteger(a.encoded_bytes)&&a.encoded_bytes>0&&Number.isInteger(a.decoded_bytes)&&a.decoded_bytes>0)&&
  assets.reduce((n,a)=>n+a.encoded_bytes,0)===row.measurements?.index_encoded_bytes&&assets.reduce((n,a)=>n+a.decoded_bytes,0)===row.measurements?.index_decoded_bytes;
}

export function summarizePerformance(rows,runner,scope='atlas',measuredAt=new Date().toISOString(),profile='default'){
 const plan=performancePlan(scope,profile),groups=[];
 for(const {language,entry}of plan.groups){
  const values=rows.filter(r=>r.language===language&&r.entry===entry&&r.search_scope===scope).sort((a,b)=>a.repetition-b.repetition),measurements={};
  for(const key of metricNames){
   const a=values.map(v=>v.measurements?.[key]).filter(Number.isFinite).sort((a,b)=>a-b);
   if(a.length)measurements[key]={min:a[0],median:a[Math.floor(a.length/2)],max:a.at(-1)};
  }
  groups.push({language,entry,samples:values.length,repetitions:values.map(v=>v.repetition),measurements});
 }
 const one=key=>new Set(rows.map(r=>r[key])).size===1;
 const passed=rows.length===plan.expectedSamples&&groups.every(g=>JSON.stringify(g.repetitions)==='[0,1,2]')&&
  rows.every(r=>r.passed===true&&r.search_scope===scope&&r.query_profile===profile&&/^[a-f0-9]{40}$/.test(r.source_commit)&&/^[a-f0-9]{40}$/.test(r.tested_tree)&&/^[a-f0-9]{64}$/.test(r.index_sha256)&&['candidate','published'].includes(r.target)&&metricNames.every(key=>Number.isFinite(r.measurements?.[key])&&r.measurements[key]>=0)&&r.measurements.warm_index_requests===0)&&
  rows.every(validAssets)&&['source_commit','tested_tree','target','index_sha256','source_index_sha256'].every(one)&&runner?.stats.expected===plan.expectedSamples&&runner?.stats.unexpected===0&&runner?.stats.flaky===0&&runner?.stats.skipped===0;
 return {format_version:4,passed,measured_at_utc:measuredAt,source_commit:rows[0]?.source_commit,tested_tree:rows[0]?.tested_tree,target:rows[0]?.target,search_scope:scope,query_profile:profile,conditions:rows[0]?.conditions,expected_samples:plan.expectedSamples,sample_count:rows.length,groups,samples:rows,index_transfer_accounting:'All requested query-name data, metadata and partitions, summed encoded/decoded bytes. The transfer span starts at the earliest data request, including the query-name module loaded before input; navigation-to-ready and navigation-to-result retain that cost. JSON timings refer to primary metadata, so the following phase includes partition transfer as well as CPU/rendering.',scope:'Synthetic fixed-condition first and parsed-index repeat searches; no numerical solvers or references rerun. Three samples do not establish a reliable p95. No arbitrary latency pass threshold.'};
}

async function samples(dir){
 let entries=[];try{entries=await readdir(dir,{withFileTypes:true});}catch{return [];}
 const rows=[];for(const x of entries){const p=path.join(dir,x.name);if(x.isDirectory())rows.push(...await samples(p));else if(x.name==='sample.json')rows.push(JSON.parse(await readFile(p,'utf8')));}return rows;
}
async function main(){
 const scope=process.env.ATLAS_PERF_SCOPE||'atlas',profile=process.env.ATLAS_PERF_QUERY||'default',plan=performancePlan(scope,profile),root=plan.outputRoot;
 const rows=await samples(path.join(root,'samples'));let runner;
 try{runner=JSON.parse(await readFile(path.join(root,'playwright-report.json'),'utf8'));}catch{}
 const report=summarizePerformance(rows,runner,scope,undefined,profile);
 await mkdir(root,{recursive:true});await writeFile(path.join(root,'summary.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({passed:report.passed,sample_count:rows.length,source_commit:report.source_commit,target:report.target,search_scope:scope,groups:report.groups},null,2));
 if(!report.passed)process.exitCode=1;
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url)await main();
