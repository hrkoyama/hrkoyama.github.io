import {test,expect} from '@playwright/test';

const language=testInfo=>testInfo.project.metadata.language;
async function completed(page,query){
 await expect(page.locator('[data-search-index]')).toHaveAttribute('data-search-phase','complete');
 await expect(page.locator('#search-status')).toContainText(query);
 await expect(page.locator('#search-results')).toHaveAttribute('aria-busy','false');
}
async function submit(page,query){await page.locator('#search-query').fill(query);await page.locator('#search-query').press('Enter');}
async function policyResult(page){
 // Shared chrome legitimately normalizes relative links to absolute URLs.
 // Assert the actual same-origin destination and selected language in either form.
 await expect.poll(()=>page.locator('#search-results a').evaluateAll(links=>links
  .map(link=>new URL(link.href,location.href))
  .filter(url=>url.origin===location.origin&&url.pathname==='/hpci-policy/')
  .map(url=>url.searchParams.get('lang')))).toEqual([new URL(page.url()).searchParams.get('lang')]);
}

test('the policy comparison retains Roadrunner and adds Sequoia with sourced dates',async({page},info)=>{
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto(`/hpci-policy/?lang=${language(info)}#japan-us`);
 await expect(page.locator('.sc-row[data-sc-select]')).toHaveCount(14);
 await expect(page.locator('.sc-row[data-sc-select="road"]')).toBeVisible();
 const sequoia=page.locator('.sc-row[data-sc-select="sequoia"]');await expect(sequoia).toBeVisible();
 await expect(sequoia).toContainText('2009—2012');await sequoia.click();
 await expect(page.locator('#japan-us')).toContainText('Sequoia');
 expect(errors).toEqual([]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false);
});

test('HPCI full text finds both Sequoia and Roadrunner without another genre body',async({page},info)=>{
 const requests=[],errors=[];let bytes=0;
 page.on('request',request=>{const path=new URL(request.url()).pathname;if(path.startsWith('/search/genres/'))requests.push(path);});
 page.on('response',async response=>{if(new URL(response.url()).pathname.startsWith('/search/genres/'))bytes+=(await response.body().catch(()=>Buffer.alloc(0))).byteLength;});
 page.on('pageerror',error=>errors.push(error.message));
 await page.goto(`/search/?lang=${language(info)}&scope=hpci#q=Sequoia`);await completed(page,'Sequoia');
 await policyResult(page);
 await submit(page,'Roadrunner');await completed(page,'Roadrunner');
 await policyResult(page);
 expect(requests.every(path=>path==='/search/genres/manifest.json'||path.startsWith('/search/genres/hpci/'))).toBe(true);
 expect(bytes).toBeLessThan(300000);
 expect(errors).toEqual([]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false);
 await info.attach('policy-search-network',{body:JSON.stringify({bytes,requests},null,2),contentType:'application/json'});
});

test('the overview uses bounded metadata and labels its scope',async({page},info)=>{
 const requests=[];
 page.on('request',request=>{const path=new URL(request.url()).pathname;if(path.startsWith('/search/genres/'))requests.push(path);});
 await page.goto(`/search/?lang=${language(info)}&scope=all#q=Sequoia`);await completed(page,'Sequoia');
 await expect(page.locator('#search-scope option:checked')).toContainText(language(info)==='ja'?'見出し・要約':'titles and summaries');
 await policyResult(page);
 // Exercise both serialized forms deterministically instead of relying on observer timing.
 for(const absolute of [true,false]){
  await page.locator('#search-results a').evaluateAll((links,absolute)=>{
   for(const link of links){const url=new URL(link.href,location.href);link.setAttribute('href',absolute?url.href:url.pathname+url.search+url.hash);}
  },absolute);
  await policyResult(page);
 }
 expect(requests.every(path=>path==='/search/genres/manifest.json'||path.includes('/overview.'))).toBe(true);
});

test('a failed chunk can be retried without a page reload',async({page},info)=>{
 let failed=false;
 await page.route('**/search/genres/hpci/routing.*',async route=>{if(!failed){failed=true;await route.abort('failed');}else await route.continue();});
 await page.goto(`/search/?lang=${language(info)}&scope=hpci#q=Sequoia`);
 await expect(page.locator('[data-search-index]')).toHaveAttribute('data-search-phase','error');
 await submit(page,'Sequoia');await completed(page,'Sequoia');
 await policyResult(page);
});

test('an older delayed query cannot repopulate a newer empty result',async({page},info)=>{
 let delayed=false;
 await page.route('**/search/genres/hpci/documents.*',async route=>{if(!delayed){delayed=true;await new Promise(resolve=>setTimeout(resolve,600));}await route.continue();});
 const first=page.waitForRequest(request=>new URL(request.url()).pathname.includes('/hpci/documents.'));
 await page.goto(`/search/?lang=${language(info)}&scope=hpci#q=Sequoia`);await first;
 await submit(page,'zxqvnewquerynotfound123');await completed(page,'zxqvnewquerynotfound123');
 await page.waitForTimeout(800);
 await expect(page.locator('#search-results li')).toHaveCount(0);
 await expect(page.locator('#search-status')).toContainText('zxqvnewquerynotfound123');
});

test('registered method aliases retain real code and test links',async({page},info)=>{
 test.skip(process.env.SITE_VALIDATION_SCOPE==='policy','Policy checkout intentionally excludes atlas full text');
 await page.goto(`/search/?lang=${language(info)}&scope=atlas#q=${encodeURIComponent('ＫＥＥＰ法')}`);
 const card=page.locator('.method-search-card[data-method-id="keep"]');await expect(card).toBeVisible();
 await expect(card.locator('a[href*="/methods/keep/"]')).not.toHaveCount(0);
 await expect(card.locator('a[href$="/numart/keep.py"]')).toHaveCount(1);
 await expect(card.locator('a[href$="/tests/test_keep.py"]')).toHaveCount(1);
 await completed(page,'ＫＥＥＰ法');
});
