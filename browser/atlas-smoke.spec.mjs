// UI/resource checks only. Scientific solvers, references and ZIP bodies are
// covered by their independent immutable-release and public-Linux checks.
import {test,expect} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
import {methodCount,methodStatusCounts} from '../scripts/fixtures/atlas-inventory.mjs';

test('home → search → execution, method filter and mathematical article',async({page},info)=>{
 const language=info.project.metadata.language;
 const assetErrors=[],pageErrors=[],requests=[],genreResponses=[];
 page.on('pageerror',error=>pageErrors.push(error.message));
 page.on('request',request=>requests.push(request.url()));
 page.on('response',response=>{
  if(new URL(response.url()).pathname.startsWith('/search/genres/'))genreResponses.push(response);
  if(response.status()>=400&&['document','script','stylesheet','image','font','fetch'].includes(response.request().resourceType()))assetErrors.push(`${response.status()} ${response.url()}`);
 });
 const noOverflow=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
 const stylesApplied=async(path)=>expect.poll(()=>page.evaluate(path=>Array.from(document.styleSheets).some(sheet=>sheet.href?.includes(path)&&sheet.cssRules.length>0),path)).toBe(true);

 await page.goto(`/numerical-methods-atlas/?lang=${language}`);
 await expect(page.locator('input[type="search"]:visible')).toHaveCount(0);
 await stylesApplied('/numerical-methods-atlas/home-overview.css');await noOverflow();
 await page.locator('.home-search-static').click();
 await expect(page.locator('#status')).toContainText('/ 1376');
 await page.locator('#query').fill('Sod test');
 const first=page.locator('#cards .item').first();await expect(first).toHaveAttribute('data-id','NMA-C-000155');await first.click();
 await expect(page.locator('.question-evidence')).toContainText('SHA-256:');
 await noOverflow();await page.screenshot({path:info.outputPath('search-result.png')});
 await page.locator('#detail a[href*="/examples/sod/"]').first().click();
 await expect(page).toHaveURL(/\/code-and-data\/examples\/sod\//);
 await expect(page.getByRole('heading',{level:1,name:/Sod/})).toBeVisible();
 const download=page.locator('a[href$=".zip"]:visible').first();await expect(download).toBeVisible();
 const downloadPath=new URL(await download.getAttribute('href'),page.url()).pathname;
 expect((await page.request.head(downloadPath)).ok()).toBe(true);

 await page.goto(`/numerical-methods-atlas/methods/?lang=${language}`);
 const map=page.locator(`[data-method-map][lang="${language}"]`);await expect(map).toBeVisible();
 await stylesApplied('/styles/atlas-methods.css');await expect(map.locator('.method-filter-fields')).toHaveCSS('display','grid');
 await expect(map.locator('[data-method-query]')).toBeDisabled();
 await map.locator('[data-method-status]').selectOption('planned');await expect(map.locator('[data-method-id]:visible')).toHaveCount(methodStatusCounts.planned);for(const row of await map.locator('[data-method-id]:visible').all())expect(await row.getAttribute('data-status')).toBe('planned');
 await map.locator('[data-method-reset]').click();await expect(map.locator('[data-method-query]')).toHaveValue('');await expect(map.locator('[data-method-status]')).toHaveValue('all');await expect(map.locator('[data-method-id]:visible')).toHaveCount(methodCount);
 await noOverflow();

 await page.goto(`/numerical-methods-atlas/${language}/read/spectral-element/`);
 await expect(page.getByRole('heading',{level:1,name:language==='ja'?/スペクトル要素/:/Spectral elements/})).toBeVisible();
 await expect(page.locator('.katex').first()).toBeVisible();await expect(page.locator('.katex-error,.katex .merror')).toHaveCount(0);
 const table=page.locator('article [role="region"][tabindex="0"]').filter({has:page.locator('table')}).first();await expect(table).toBeVisible();
 await table.focus();await expect(table).toBeFocused();
 const dimensions=await table.evaluate(node=>({content:node.scrollWidth,viewport:node.clientWidth}));
 if(info.project.use.viewport.width===390){expect(dimensions.content).toBeGreaterThan(dimensions.viewport);await page.keyboard.press('ArrowRight');await expect.poll(()=>table.evaluate(node=>node.scrollLeft)).toBeGreaterThan(0);}
 await noOverflow();await page.screenshot({path:info.outputPath('article.png')});
 expect(requests.some(url=>/\/(?:search\/index|numerical-methods-atlas\/home-search-index)[.]json/.test(url))).toBe(false);
 expect(requests.some(url=>new URL(url).search.includes('Sod%20test'))).toBe(false);
 expect(assetErrors).toEqual([]);expect(pageErrors).toEqual([]);
});
