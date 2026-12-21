/** Run changed search contracts first, then every remaining test exactly once. */
import {readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const scope=process.env.SITE_VALIDATION_SCOPE;
assert.ok(['policy','atlas','search','full'].includes(scope));
const all=readdirSync('scripts').filter(name=>name.endsWith('.test.mjs')).map(name=>'scripts/'+name).sort();
const priority=['genre-preservation','genre-search','search-failure-order','atlas-discovery-search',
 'atlas-priority1','atlas-search-navigation','atlas-compact-codec','general-search-audit','search-performance'].map(name=>'scripts/'+name+'.test.mjs');
assert.ok(priority.every(path=>all.includes(path)));
// Source-to-scientific-archive graph contracts run in full scope; Atlas metadata cannot alter their protected inputs.
const atlasFiles=['scripts/xcard-answer.test.mjs','scripts/xcard-browser-ai.test.mjs','scripts/xcard-search.test.mjs',...priority.filter(path=>!['scripts/atlas-search-navigation.test.mjs','scripts/atlas-discovery-search.test.mjs'].includes(path)),'scripts/site-language.test.mjs','scripts/atlas-agent-bootstrap.test.mjs','scripts/atlas-search-inventory.test.mjs',...(process.env.ATLAS_LEGACY_CHANGED==='true'?['scripts/general-query-atlas.test.mjs','scripts/method-query-atlas.test.mjs','scripts/partitioned-search.test.mjs']:[])];
const first=scope==='policy'?['scripts/genre-search.test.mjs']:scope==='atlas'?atlasFiles:priority;
const remaining=['policy','atlas'].includes(scope)?[]:all.filter(path=>!first.includes(path));
assert.equal(new Set([...first,...remaining]).size,first.length+remaining.length);
if(!['policy','atlas'].includes(scope))assert.equal(first.length+remaining.length,all.length);
console.log(JSON.stringify({scope,priority_files:first.length,remaining_files:remaining.length,total_files:first.length+remaining.length}));
for(const files of [first,remaining].filter(group=>group.length)){
 const result=spawnSync(process.execPath,['--test',...files],{stdio:'inherit'});
 if(result.status!==0)process.exit(result.status||1);
}
