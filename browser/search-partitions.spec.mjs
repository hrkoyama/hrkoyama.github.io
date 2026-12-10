// Browser navigation, complete displayed results and failure recovery only.
import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {atlasSearch,makeSearch} from '../search/engine.mjs';
import {unpackSearchIndex} from '../search/compact-index.mjs';

test('selective search retains all links, Unicode queries and retry behavior',async({page},info)=>{
 const language=info.project.metadata.language,requests=[],errors=[];
 page.on('request',request=>requests.push(new URL(request.url())));
 page.on('pageerror',error=>errors.push(error.message));
 for(const scope of ['atlas','all-full']){
  const name=scope==='atlas'?'atlas-query-index.json':'query-index.json';
  const index=JSON.parse(readFileSync(new URL('../search/'+name,import.meta.url)));
  const baseline=scope==='atlas'?atlasSearch(index):makeSearch(unpackSearchIndex(index).documents);
  await page.goto('/search/?scope='+scope+'&lang='+language);
  const input=page.locator('#search-query');await input.fill('Sod test');await input.press('Enter');
  const first=page.locator('#search-results > li h2 a').first();
  await expect(first).toHaveAttribute('href','/numerical-methods-atlas/code-and-data/examples/sod/?lang='+language);
  const disclosure=page.locator('#search-related');if(await disclosure.isVisible())await disclosure.locator('summary').first().click();
  const more=page.locator('#search-more');while(await more.isVisible()){await more.click();await expect(page.locator('#search-results')).toHaveAttribute('aria-busy','false');}
  const links=await page.locator('#search-results > li h2 a, #search-related-results > li h2 a').evaluateAll(links=>links.map(link=>link.getAttribute('href')));
  const rows=baseline('Sod test',language,scope),direct=row=>row.kind==='method'||row.executionPriority||row.entityPriority;
  // Keep the existing presentation: method cards precede related page mentions.
  // The separate engine tests compare the complete original ranking and scores.
  const expected=[...rows.filter(direct),...rows.filter(row=>!direct(row))].map(row=>{const url=new URL(row.routes?.[language]||row.url,'https://hrkoyama.github.io');if(!row.routes?.[language])url.searchParams.set('lang',language);return url.pathname+url.search+url.hash;});
  expect(links).toEqual(expected);
  for(const query of ['GMRES','HLLD','DG','MUSCL','WENO','共役勾配法']){
   const before=requests.length;
   await input.fill(query);await input.press('Enter');
   const expected=baseline(query,language,scope)[0],url=new URL(expected.routes?.[language]||expected.url,'https://hrkoyama.github.io');if(!expected.routes?.[language])url.searchParams.set('lang',language);
   await expect(first).toHaveAttribute('href',url.pathname+url.search+url.hash);
   expect(requests.slice(before).some(url=>url.pathname.startsWith('/search/terms/'))).toBe(false);
  }
 }
 expect(requests.some(url=>/^\/search\/(?:atlas-)?query-index\.json$/.test(url.pathname))).toBe(false);
 expect(requests.some(url=>[...url.searchParams.values()].some(value=>value==='Sod test'||value==='共役勾配法'))).toBe(false);
 expect(errors).toEqual([]);

 // Keep the fault active through the observed error: an in-flight request from
 // the preceding document must not consume a one-shot fault before navigation.
 // A fresh document must show a real load failure, then retry the same query.
 let fail=true,failedRoutingRequests=0;
 await page.route(/\/search\/genres\/atlas\/routing\.[a-f0-9]{64}\.json(?:\.gz)?$/,async route=>{if(fail){failedRoutingRequests++;await route.fulfill({status:503,body:'temporarily unavailable'});}else await route.continue();});
 await page.goto('/search/?scope=atlas&lang='+language);
 await expect(page.locator('main')).toHaveAttribute('data-search-phase','ready');
 const input=page.locator('#search-query');await input.fill('Sod test');await input.press('Enter');
 await expect(page.locator('#search-status')).toContainText(language==='ja'?'読み込めませんでした':'could not be loaded');
 expect(failedRoutingRequests).toBeGreaterThan(0);
 fail=false;
 await input.press('Enter');await expect(page.locator('#search-results > li h2 a').first()).toHaveAttribute('href','/numerical-methods-atlas/code-and-data/examples/sod/?lang='+language);
});
