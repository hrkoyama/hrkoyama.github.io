import {defineConfig} from '@playwright/test';
const port=4198;
const published=process.env.GENRE_SEARCH_BASE_URL;
export default defineConfig({
 testDir:'./scripts',testMatch:'genre-search-browser.spec.mjs',
 timeout:45000,globalTimeout:240000,expect:{timeout:20000},workers:2,retries:0,
 forbidOnly:!!process.env.CI,outputDir:'test-results/genre-search',
 reporter:[['list'],['json',{outputFile:'test-results/genre-search-report.json'}]],
 use:{baseURL:published||`http://127.0.0.1:${port}`,browserName:'chromium',trace:'retain-on-failure',screenshot:'only-on-failure'},
 webServer:published?undefined:{command:`python3 -m http.server ${port} --bind 127.0.0.1`,url:`http://127.0.0.1:${port}/`,reuseExistingServer:false,gracefulShutdown:{signal:'SIGTERM',timeout:1000}},
 projects:['ja','en'].flatMap(language=>[390,1280].map(width=>({name:`${language}-${width}`,metadata:{language},use:{viewport:{width,height:844},locale:language==='ja'?'ja-JP':'en-US'}})))
});
