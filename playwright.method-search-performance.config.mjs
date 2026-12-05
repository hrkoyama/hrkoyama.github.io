import {defineConfig} from '@playwright/test';
const target=process.env.ATLAS_PERF_TARGET||'published';
const batch=Number(process.env.ATLAS_METHOD_BATCH),repetitions=Number(process.env.ATLAS_METHOD_REPETITIONS||1);
if(!['candidate','published'].includes(target)||!Number.isInteger(batch)||batch<0||batch>=16||![1,3].includes(repetitions))throw Error('Invalid method-audit configuration');
const root=`test-results/method-search-audit/${batch}`;
export default defineConfig({
 testDir:'./performance',testMatch:'method-identities.spec.mjs',timeout:120_000,globalTimeout:1_020_000,expect:{timeout:90_000},
 workers:1,retries:0,repeatEach:repetitions,forbidOnly:!!process.env.CI,outputDir:root+'/samples',
 reporter:[['list'],['json',{outputFile:root+'/playwright-report.json'}]],
 use:{baseURL:target==='published'?'https://hrkoyama.github.io':'http://127.0.0.1:4198',browserName:'chromium',serviceWorkers:'block',viewport:{width:390,height:844},locale:'ja-JP',trace:'retain-on-failure',screenshot:'only-on-failure'},
 ...(target==='candidate'?{webServer:{command:'python3 -B scripts/serve-atlas-gzip.py --port 4198',url:'http://127.0.0.1:4198/',timeout:120_000,reuseExistingServer:false,gracefulShutdown:{signal:'SIGTERM',timeout:1000}}}:{}),
 projects:[{name:'ja-method-identities'}],
});
