import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const genreSearchExtension=JSON.parse(readFileSync(new URL('./genre-search-extension-2026-12-08.json',import.meta.url)));
const sha=value=>createHash('sha256').update(value).digest('hex');
// The reviewed fault-injection repair retains its complete immediate predecessor.
export const browserFaultExtension={
  "files": {
    "browser/search-partitions.spec.mjs": {
      "before": "// Browser navigation, complete displayed results and failure recovery only.\nimport {test,expect} from '@playwright/test';\nimport {readFileSync} from 'node:fs';\nimport {atlasSearch,makeSearch} from '../search/engine.mjs';\nimport {unpackSearchIndex} from '../search/compact-index.mjs';\n\ntest('selective search retains all links, Unicode queries and retry behavior',async({page},info)=>{\n const language=info.project.metadata.language,requests=[],errors=[];\n page.on('request',request=>requests.push(new URL(request.url())));\n page.on('pageerror',error=>errors.push(error.message));\n for(const scope of ['atlas','all-full']){\n  const name=scope==='atlas'?'atlas-query-index.json':'query-index.json';\n  const index=JSON.parse(readFileSync(new URL('../search/'+name,import.meta.url)));\n  const baseline=scope==='atlas'?atlasSearch(index):makeSearch(unpackSearchIndex(index).documents);\n  await page.goto('/search/?scope='+scope+'&lang='+language);\n  const input=page.locator('#search-query');await input.fill('Sod test');await input.press('Enter');\n  const first=page.locator('#search-results > li h2 a').first();\n  await expect(first).toHaveAttribute('href','/numerical-methods-atlas/code-and-data/examples/sod/?lang='+language);\n  const disclosure=page.locator('#search-related');if(await disclosure.isVisible())await disclosure.locator('summary').first().click();\n  const more=page.locator('#search-more');while(await more.isVisible()){await more.click();await expect(page.locator('#search-results')).toHaveAttribute('aria-busy','false');}\n  const links=await page.locator('#search-results > li h2 a, #search-related-results > li h2 a').evaluateAll(links=>links.map(link=>link.getAttribute('href')));\n  const rows=baseline('Sod test',language,scope),direct=row=>row.kind==='method'||row.executionPriority||row.entityPriority;\n  // Keep the existing presentation: method cards precede related page mentions.\n  // The separate engine tests compare the complete original ranking and scores.\n  const expected=[...rows.filter(direct),...rows.filter(row=>!direct(row))].map(row=>{const url=new URL(row.routes?.[language]||row.url,'https://hrkoyama.github.io');if(!row.routes?.[language])url.searchParams.set('lang',language);return url.pathname+url.search+url.hash;});\n  expect(links).toEqual(expected);\n  for(const query of ['GMRES','HLLD','DG','MUSCL','WENO','共役勾配法']){\n   const before=requests.length;\n   await input.fill(query);await input.press('Enter');\n   const expected=baseline(query,language,scope)[0],url=new URL(expected.routes?.[language]||expected.url,'https://hrkoyama.github.io');if(!expected.routes?.[language])url.searchParams.set('lang',language);\n   await expect(first).toHaveAttribute('href',url.pathname+url.search+url.hash);\n   expect(requests.slice(before).some(url=>url.pathname.startsWith('/search/terms/'))).toBe(false);\n  }\n }\n expect(requests.some(url=>/^\\/search\\/(?:atlas-)?query-index\\.json$/.test(url.pathname))).toBe(false);\n expect(requests.some(url=>[...url.searchParams.values()].some(value=>value==='Sod test'||value==='共役勾配法'))).toBe(false);\n expect(errors).toEqual([]);\n\n // A fresh document must show a real load failure, then retry the same query.\n let fail=true;\n await page.route(/\\/search\\/genres\\/atlas\\/routing\\.[a-f0-9]{64}\\.json(?:\\.gz)?$/,async route=>{if(fail){fail=false;await route.fulfill({status:503,body:'temporarily unavailable'});}else await route.continue();});\n await page.goto('/search/?scope=atlas&lang='+language);\n const input=page.locator('#search-query');await input.fill('Sod test');await input.press('Enter');\n await expect(page.locator('#search-status')).toContainText(language==='ja'?'読み込めませんでした':'could not be loaded');\n await input.press('Enter');await expect(page.locator('#search-results > li h2 a').first()).toHaveAttribute('href','/numerical-methods-atlas/code-and-data/examples/sod/?lang='+language);\n});\n",
      "before_sha256": "107304ec4c4cccb91a28943ff0d2e0b9d37e91a28cd31a4800e28651f1091655",
      "reviewed_after_sha256": "66189ce528d08f926e6425ea7ed29033795ba6596d9895efaf8b4bdea2b84c70"
    }
  }
};
// Project only the exact new transport/UI revision back to its whole retained
// predecessor. Earlier revisions and unknown edits still face the existing
// strict preservation chain; numerical sources and expectations are untouched.
export const linuxRepairSearchExtension=JSON.parse(readFileSync(new URL('./linux-repair-search-preservation-2026-12-18.json',import.meta.url)));
export const xcardUnification=JSON.parse(readFileSync(new URL('./xcard-search-unification-2026-12-21.json',import.meta.url)));
export function beforeXCardUnification(path,current){
 const unified=xcardUnification.files[path];if(unified){if(sha(unified.before)!==unified.before_sha256)throw Error('Invalid xCard search predecessor');if(sha(current)===unified.reviewed_after_sha256)current=unified.before;}return current;
}
export function projectGenreSearchSource(path,current){
 current=beforeXCardUnification(path,current);
 const repair=linuxRepairSearchExtension.files[path];
 if(repair){
  if(sha(repair.before)!==repair.before_sha256)throw Error('Invalid Linux-repair preservation source');
  if(sha(current)===repair.reviewed_after_sha256)current=repair.before;
 }
 const fault=browserFaultExtension.files[path];
 if(fault){
  if(sha(fault.before)!==fault.before_sha256)throw Error('Invalid browser-fault preservation source');
  if(sha(current)===fault.reviewed_after_sha256)current=fault.before;
 }
 const row=genreSearchExtension.files[path];if(!row)return current;
 if(sha(row.before)!==row.before_sha256)throw Error('Invalid genre-search preservation source');
 return sha(current)===row.reviewed_after_sha256?row.before:current;
}
