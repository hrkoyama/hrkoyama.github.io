import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {performancePlan,performanceQuery,summarizePerformance} from './summarize-search-performance.mjs';
import {projectMethodLatencySource,methodLatencyExtension} from './fixtures/search-method-latency-preservation.mjs';
import {projectReviewedSearchPerformance,searchPerformanceExtension} from './fixtures/search-performance-projection.mjs';
import {projectPartitionedSearchSource,partitionedSearchExtension} from './fixtures/search-partition-preservation.mjs';
import {projectMethodQuerySource,methodQueryExtension} from './fixtures/method-query-preservation.mjs';
const metrics={navigation_to_search_ready_ms:100,input_to_actionable_result_ms:15000,submit_to_actionable_result_ms:14900,navigation_to_actionable_result_ms:15100,index_transfer_ms:10000,index_encoded_bytes:2000000,index_decoded_bytes:6000000,index_response_to_json_ready_ms:200,json_ready_to_actionable_result_ms:4500,search_long_task_ms:4000,warm_input_to_actionable_result_ms:200,warm_submit_to_actionable_result_ms:150,warm_index_requests:0};
function fixture(scope,profile='default'){
 const plan=performancePlan(scope,profile),rows=plan.groups.flatMap(({language,entry})=>[0,1,2].map(repetition=>({passed:true,source_commit:'a'.repeat(40),tested_tree:'b'.repeat(40),index_sha256:'c'.repeat(64),target:'candidate',search_scope:scope,query_profile:profile,language,entry,repetition,conditions:{download_bits_per_second:1600000},measurements:{...metrics,input_to_actionable_result_ms:15000+repetition}})));
 for(const row of rows){row.source_index_sha256='d'.repeat(64);row.index_assets=[{path:scope==='atlas'?'/search/atlas-route-index.json':'/search/route-index.json',sha256:'c'.repeat(64),encoded_bytes:1870000,decoded_bytes:5870000},{path:'/search/method-query-names.mjs',sha256:'f'.repeat(64),encoded_bytes:30000,decoded_bytes:30000},{path:'/search/terms/'+'e'.repeat(64)+'.json',sha256:'e'.repeat(64),encoded_bytes:100000,decoded_bytes:100000}];}
 return {rows,runner:{stats:{expected:plan.expectedSamples,unexpected:0,flaky:0,skipped:0}}};
}
test('the original twelve Atlas cases remain, and whole-site search has six separate cases',()=>{
 const atlas=performancePlan(),site=performancePlan('all');assert.equal(atlas.expectedSamples,12);assert.equal(site.expectedSamples,6);
 assert.deepEqual(atlas.groups,[{language:'ja',entry:'home'},{language:'ja',entry:'global'},{language:'en',entry:'home'},{language:'en',entry:'global'}]);
 assert.deepEqual(site.groups,[{language:'ja',entry:'global'},{language:'en',entry:'global'}]);assert.notEqual(atlas.outputRoot,site.outputRoot);
 assert.throws(()=>performancePlan('unreviewed'));
 assert.throws(()=>performancePlan('atlas','unreviewed'));
 for(const scope of ['atlas','all']){
  const plan=performancePlan(scope,'unicode');assert.equal(plan.expectedSamples,6);assert.ok(plan.groups.every(group=>group.entry==='global'));
  const {rows,runner}=fixture(scope,'unicode');assert.equal(summarizePerformance(rows,runner,scope,undefined,'unicode').passed,true);
  rows[0].query_profile='default';assert.equal(summarizePerformance(rows,runner,scope,undefined,'unicode').passed,false);
 }
});
test('both scope reports retain every sample, medians, warm timings and slow outliers',()=>{
 for(const scope of ['atlas','all']){
  const {rows,runner}=fixture(scope);rows[2].measurements.input_to_actionable_result_ms=900000;
  const report=summarizePerformance(rows,runner,scope,'2026-12-05T00:00:00Z');assert.equal(report.passed,true);assert.equal(report.samples.length,rows.length);
  assert.deepEqual(report.groups[0].measurements.input_to_actionable_result_ms,{min:15000,median:15001,max:900000});
  assert.equal(report.groups[0].measurements.warm_input_to_actionable_result_ms.median,200);
 }
});
test('DG, MUSCL and WENO have independent complete language/scope reports',()=>{
 const outputs=new Set();
 for(const scope of ['atlas','all'])for(const profile of ['default','unicode','dg','muscl','weno']){
  const plan=performancePlan(scope,profile);assert.ok(!outputs.has(plan.outputRoot));outputs.add(plan.outputRoot);
  if(['dg','muscl','weno'].includes(profile)){
   assert.equal(plan.expectedSamples,6);assert.ok(plan.groups.every(group=>group.entry==='global'));
   assert.equal(performanceQuery(profile).query,profile.toUpperCase());
   const {rows,runner}=fixture(scope,profile);
   assert.equal(summarizePerformance(rows,runner,scope,undefined,profile).passed,true);
   rows[0].query_profile='unicode';assert.equal(summarizePerformance(rows,runner,scope,undefined,profile).passed,false);
  }
 }
 assert.equal(performanceQuery('unicode').query,'共役勾配法');
 assert.throws(()=>performanceQuery('__proto__'));
});
test('missing, duplicate, mixed, failed or invalid measurements fail without discarding evidence',()=>{
 for(const scope of ['atlas','all'])for(const damage of ['missing','duplicate','mixed-sha','mixed-index','wrong-scope','failed','flaky','skipped','missing-runner','nonfinite','warm-refetch','missing-assets','incomplete-bytes','duplicate-asset','mixed-source']){
  const {rows,runner}=fixture(scope);let actualRunner=runner;
  if(damage==='missing')rows.pop();else if(damage==='duplicate')rows[0].repetition=1;
  else if(damage==='mixed-sha')rows[0].source_commit='d'.repeat(40);else if(damage==='mixed-index')rows[0].index_sha256='d'.repeat(64);
  else if(damage==='wrong-scope')rows[0].search_scope=scope==='all'?'atlas':'all';else if(damage==='failed')rows[0].passed=false;
  else if(damage==='flaky')runner.stats.flaky=1;else if(damage==='skipped')runner.stats.skipped=1;else if(damage==='missing-runner')actualRunner=undefined;
  else if(damage==='nonfinite')rows[0].measurements.warm_input_to_actionable_result_ms=NaN;
  else if(damage==='missing-assets')delete rows[0].index_assets;
  else if(damage==='incomplete-bytes')rows[0].index_assets.pop();
  else if(damage==='duplicate-asset')rows[0].index_assets.push(rows[0].index_assets[0]);
  else if(damage==='mixed-source')rows[0].source_index_sha256='f'.repeat(64);
  else rows[0].measurements.warm_index_requests=1;
  const report=summarizePerformance(rows,actualRunner,scope);assert.equal(report.passed,false,scope+'/'+damage);assert.equal(report.samples.length,rows.length);
 }
});
test('reviewed measurement changes retain complete historical sources and reject extra edits',()=>{
 const sha=value=>createHash('sha256').update(value).digest('hex');
 for(const [path,record]of Object.entries(searchPerformanceExtension.files)){
  const current=readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.equal(sha(projectReviewedSearchPerformance(path,current)),record.before_sha256);
  assert.equal(projectReviewedSearchPerformance(path,record.before),record.before);
  assert.throws(()=>projectReviewedSearchPerformance(path,current+'\nrun: python solver.py\n'));
  assert.throws(()=>projectReviewedSearchPerformance(path,current.replace('import','changed import').replace('name:','changed name:')));
 }
 const prefix=searchPerformanceExtension.historical_document_prefix;
 assert.equal(sha(readFileSync(new URL('../docs/search-performance.md',import.meta.url)).subarray(0,prefix.bytes)),prefix.sha256);
 assert.throws(()=>projectReviewedSearchPerformance('code/solver.py','unknown'));
});
test('selective-search revisions preserve the complete previous sources and reject unrelated edits',()=>{
 for(const [path,record]of Object.entries(partitionedSearchExtension.files)){
  const current=readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.equal(projectPartitionedSearchSource(path,current),record.before);
  assert.equal(projectPartitionedSearchSource(path,record.before),record.before);
  assert.throws(()=>projectPartitionedSearchSource(path,current+'\n// unreviewed extra change\n'));
 }
});
test('individual-query measurements retain the complete previous harness sources',()=>{
 for(const [path,record]of Object.entries(methodLatencyExtension.files)){
  const current=readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.equal(projectMethodLatencySource(path,current),record.before);
  assert.equal(projectMethodLatencySource(path,record.before),record.before);
  assert.throws(()=>projectMethodLatencySource(path,current+'\n// unrelated revision\n'));
 }
});
test('all-identity measurement changes preserve the full preceding harness and reject extra edits',()=>{
 const sha=value=>createHash('sha256').update(value).digest('hex');
 for(const [path,record]of Object.entries(methodQueryExtension.files)){
  assert.equal(sha(record.before),record.before_sha256);
  const current=readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.equal(projectMethodQuerySource(path,current),record.before);
  assert.equal(projectMethodQuerySource(path,record.before),record.before);
  assert.throws(()=>projectMethodQuerySource(path,current+'\n// unreviewed change\n'));
 }
});
