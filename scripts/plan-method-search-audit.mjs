import {readFileSync,appendFileSync} from 'node:fs';
import {methodAuditPlan} from './method-search-audit.mjs';
const methods=JSON.parse(readFileSync(new URL('../catalog/atlas-methods.json',import.meta.url))).methods;
const plan=methodAuditPlan(methods,{ids:process.env.ATLAS_METHOD_IDS||'',repetitions:Number(process.env.ATLAS_METHOD_REPETITIONS||1)});
const matrix={include:plan.batches.map(batch=>({batch}))};
if(process.env.GITHUB_OUTPUT)appendFileSync(process.env.GITHUB_OUTPUT,'matrix='+JSON.stringify(matrix)+'\n');
console.log(JSON.stringify({inventory_sha256:plan.inventory_sha256,methods:plan.methods,raw_queries:plan.raw_queries,normalized_queries:plan.normalized_queries,selected_queries:plan.selected_queries,expected_samples:plan.expected_samples,batches:plan.batches,repetitions:plan.repetitions}));
