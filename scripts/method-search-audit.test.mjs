import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {methodAuditPlan,methodAuditResultURL} from './method-search-audit.mjs';
import {summarizeMethodSearch} from './summarize-method-search.mjs';
import {slowSearchConditions} from './search-index-assets.mjs';
import {methodResultDigest} from './method-search-queries.mjs';
const methods=JSON.parse(readFileSync(new URL('../catalog/atlas-methods.json',import.meta.url))).methods;
test('result receipts bind every score, position, language and priority',()=>{
 const values=[{kind:'method',id:'a',method:{url:'/a/'},title:'A',locale:'ja',score:10000,exactMethod:true},{kind:'chapter',id:'b',url:'/b/',title:'B',score:10}];
 const expected=methodResultDigest(values);
 for(const field of ['score','locale','title','url','exactMethod','executionPriority','entityPriority']){
  const changed=structuredClone(values);changed[0][field]=field==='score'?999:field.includes('Priority')?true:field==='exactMethod'?false:'changed';assert.notEqual(methodResultDigest(changed),expected,field);
 }
 assert.notEqual(methodResultDigest([...values].reverse()),expected);assert.notEqual(methodResultDigest(values.slice(0,1)),expected);
 assert.throws(()=>methodResultDigest([{score:NaN}]));
});
test('sixteen disjoint small batches cover every raw identity and both scopes',()=>{
 const all=methodAuditPlan(methods),batches=Array.from({length:16},(_,batch)=>methodAuditPlan(methods,{batch}));
 assert.equal(batches.reduce((n,plan)=>n+plan.expected_samples,0),all.raw_queries*2);
 assert.equal(new Set(batches.flatMap(plan=>plan.queries.map(row=>row.id))).size,all.raw_queries);
 assert.ok(all.raw_queries>all.normalized_queries,'normalization must not remove literal measurements');
 assert.ok(batches.every(plan=>plan.queries.length<=Math.ceil(all.raw_queries/16)));
 const id=all.queries[0].id,repeat=methodAuditPlan(methods,{ids:id,repetitions:3});assert.equal(repeat.expected_samples,6);assert.equal(repeat.batches.length,1);
 for(const ids of ['unknown',id+','+id,'f'.repeat(16)])assert.throws(()=>methodAuditPlan(methods,{ids}));
 for(const batch of [-1,16,NaN])assert.throws(()=>methodAuditPlan(methods,{batch}));
});
function fixture(){
 const all=methodAuditPlan(methods),id=all.queries[0].id,plan=methodAuditPlan(methods,{batch:0,ids:id,repetitions:3});
 const rows=plan.cases.flatMap(identity=>[0,1,2].map(repetition=>({passed:true,source_commit:'a'.repeat(40),tested_tree:'b'.repeat(40),target:'published',inventory_sha256:plan.inventory_sha256,batch:0,query_id:identity.id,query:identity.query,owners:identity.owners,search_scope:identity.scope,language:'ja',repetition,first_result:'/method/',result_count:1,conditions:structuredClone(slowSearchConditions),browser:'test',host:{cpu_model:'test'},measurements:{navigation_to_search_ready_ms:2000,input_to_actionable_result_ms:1000+repetition,submit_to_actionable_result_ms:900,navigation_to_actionable_result_ms:3000,index_encoded_bytes:600,index_decoded_bytes:600,warm_input_to_actionable_result_ms:30,warm_submit_to_actionable_result_ms:20,warm_index_requests:0},index_assets:[{path:'/search/method-query-names.mjs',sha256:'d'.repeat(64),encoded_bytes:100,decoded_bytes:100,network_rule_applied:true},{path:'/search/'+(identity.scope==='atlas'?'atlas-':'')+'method-routes.json',sha256:'e'.repeat(64),encoded_bytes:200,decoded_bytes:200,network_rule_applied:true},{path:'/search/terms/'+'f'.repeat(64)+'.json',sha256:'f'.repeat(64),encoded_bytes:300,decoded_bytes:300,network_rule_applied:true}]})));
 return {plan,rows,runner:{stats:{expected:rows.length,unexpected:0,flaky:0,skipped:0}}};
}
test('audit reports retain all outliers and do not invent a stable percentile',()=>{
 const {plan,rows,runner}=fixture();rows[2].measurements.input_to_actionable_result_ms=900000;
 const report=summarizeMethodSearch(rows,runner,plan);assert.equal(report.passed,true);assert.equal(report.samples.length,6);assert.equal(report.slowest[0].max_ms,900000);assert.equal(report.groups[0].median_ms,1001);assert.equal('p95_ms' in report,false);
});
test('audit rejects missing, duplicated, mixed, unshaped or unaccounted samples',()=>{
 for(const damage of ['missing','duplicate','mixed-sha','mixed-tree','mixed-inventory','wrong-query','wrong-owner','failed','conditions','warm-refetch','missing-keys','partial-bytes','unshaped','missing-runner','skipped','nonfinite']){
  const {plan,rows,runner}=fixture();let actualRunner=runner;
  if(damage==='missing')rows.pop();else if(damage==='duplicate')rows[1]=rows[0];else if(damage==='mixed-sha')rows[0].source_commit='c'.repeat(40);else if(damage==='mixed-tree')rows[0].tested_tree='c'.repeat(40);else if(damage==='mixed-inventory')rows[0].inventory_sha256='c'.repeat(64);else if(damage==='wrong-query')rows[0].query='other';else if(damage==='wrong-owner')rows[0].owners=[];else if(damage==='failed')rows[0].passed=false;else if(damage==='conditions')rows[0].conditions.latency_ms=0;else if(damage==='warm-refetch')rows[0].measurements.warm_index_requests=1;else if(damage==='missing-keys')rows[0].index_assets.shift();else if(damage==='partial-bytes')rows[0].measurements.index_encoded_bytes=1;else if(damage==='unshaped')rows[0].index_assets[0].network_rule_applied=false;else if(damage==='missing-runner')actualRunner=null;else if(damage==='skipped')runner.stats.skipped=1;else if(damage==='nonfinite')rows[0].measurements.input_to_actionable_result_ms=NaN;
  const report=summarizeMethodSearch(rows,actualRunner,plan);assert.equal(report.passed,false,damage);assert.equal(report.samples.length,rows.length);
 }
});

test('the audit follows method-card URLs and language-specific page routes',()=>{
 assert.equal(methodAuditResultURL({kind:'method',method:{url:'/numerical-methods-atlas/methods/dg/'}}),'/numerical-methods-atlas/methods/dg/?lang=ja');
 assert.equal(methodAuditResultURL({kind:'chapter',url:'/fallback/',routes:{ja:'/numerical-methods-atlas/ja/read/example/'}}),'/numerical-methods-atlas/ja/read/example/');
 assert.equal(methodAuditResultURL({kind:'page',url:'/example/'}),'/example/?lang=ja');
});
