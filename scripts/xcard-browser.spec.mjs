import{test,expect}from'@playwright/test';
import{readFileSync}from'node:fs';
const index=JSON.parse(readFileSync(new URL('../numerical-methods-atlas/xcard/catalog/index.json',import.meta.url)));
test('all-card catalog filters, follows identities, downloads and fits the viewport',async({page},info)=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/numerical-methods-atlas/xcard/catalog/?lang='+info.project.metadata.language);
 await expect(page.locator('#status')).toContainText('/ '+index.count+'件');
 await page.locator('#query').fill('NMA-P-000001');await expect(page.locator('#cards .item')).toHaveCount(1);
 await page.locator('#cards .item').click();await expect(page.locator('#detail')).toContainText('NMA-P-000001');
 await expect(page.locator('#detail')).toContainText('saved-output');
 const pending=page.waitForEvent('download');await page.locator('#detail a[download]').click();const download=await pending;expect(download.suggestedFilename()).toBe('NMA-P-000001.json');
 await page.locator('#query').fill('');await page.locator('#kind').selectOption('method');
 await expect(page.locator('#status')).toContainText(index.counts.method+' /');
 await page.locator('#query').fill('存在しないカードを探す');await expect(page.locator('#cards')).toContainText('該当するカードがありません');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false);expect(errors).toEqual([]);
});
test('card failure is visible and retryable',async({page})=>{
 let fail=true;await page.route('**/catalog/cards/*.json',route=>fail?route.fulfill({status:503,body:'temporarily unavailable'}):route.continue());
 await page.goto('/numerical-methods-atlas/xcard/catalog/#NMA-P-000001');await expect(page.locator('#message')).toContainText('503');
 fail=false;await page.reload();await expect(page.locator('#detail')).toContainText('NMA-P-000001');
});

test('Atlas existing search and agent entry remain connected to the xCard demo',async({page},info)=>{
 const language=info.project.metadata.language,responses=[],requests=[];
 page.on('request',r=>requests.push(new URL(r.url()).pathname));
 page.on('response',r=>{if(new URL(r.url()).pathname.startsWith('/search/genres/'))responses.push(r);});
 await page.goto('/numerical-methods-atlas/?lang='+language);
 await page.locator('#home-search-input').fill('Sod test');
 await page.locator('#home-search-form').evaluate(form=>form.requestSubmit());
 await expect(page.locator('#home-search-form')).toHaveAttribute('data-search-phase','complete');
 await expect(page.locator('#home-search-results > li').first().locator('a').first()).toHaveAttribute('href',new RegExp('/examples/sod/[?]lang='+language));
 const sizes=await Promise.all(responses.map(async r=>({path:new URL(r.url()).pathname,bytes:(await r.body()).length})));
 expect(sizes.every(r=>r.path==='/search/genres/manifest.json'||r.path.startsWith('/search/genres/atlas/'))).toBe(true);
 expect(sizes.every(r=>r.bytes<=24*1024*1024+128)).toBe(true);expect(sizes.reduce((n,r)=>n+r.bytes,0)).toBeLessThanOrEqual(48*1024*1024);
 expect(requests.some(p=>/\/search\/(?:atlas-)?(?:query|route|paged)-index[.]json/.test(p))).toBe(false);
 await page.goto('/numerical-methods-atlas/agent/?lang='+language);
 await page.locator('a[href*="/xcard/"]:visible').click();
 const catalog=page.getByRole('link',{name:'全件xCardカタログを開く →'});
 await expect(catalog).toBeVisible();await catalog.click();
 await expect(page).toHaveURL(/\/xcard\/catalog\/(?:[?#]|$)/);await expect(page.locator('#status')).toContainText('/ '+index.count+'件');
});
