import {test,expect} from '@playwright/test';

// The static census covers every HTML file; these routes exercise live locale
// application, authored metadata and JavaScript-generated navigation.
test('Atlas English labels and metadata follow the selected language across resource types',async({page},info)=>{
 const lang=info.project.metadata.language;
 const routes=['','methods/barnes-hut/','methods/ewald/','code-and-data/','code-and-data/examples/sod/','validation/zalesak-rotation/','problems/sod/','explore/','agent/','backlog/','share/','en/read/chapman-enskog/'];
 for(const route of routes){
  await page.goto('/numerical-methods-atlas/'+route+'?lang='+lang);
  await expect(page.locator('main h1:visible').first()).toBeVisible();
  if(await page.locator('[data-ui-en="Manifest"]').count())await expect(page.locator('[data-ui-en="Manifest"]').first()).toHaveText(lang==='en'?'Manifest':'ファイル目録');
  const labels=await page.locator('main [data-ui-en]').evaluateAll((nodes,lang)=>nodes.filter(node=>node.getClientRects().length).map(node=>({actual:node.textContent,expected:node.getAttribute('data-ui-'+lang)})),lang);
  for(const label of labels)expect(label.actual).toBe(label.expected);
  const description=page.locator('meta[name="description"][data-description-en]');
  if(await description.count()){
   expect(await description.getAttribute('content')).toBe(await description.getAttribute('data-description-'+lang));
   if(lang==='en')expect(await description.getAttribute('content')).not.toMatch(/[ぁ-んァ-ヶ一-龯]/);
  }
  if(route==='backlog/' && lang==='en'){
   const names=await page.locator('[data-backlog-root="en"] .backlog-item-heading,[data-backlog-root="en"] [data-backlog-filter="field"] option').allTextContents();
   expect(names.length).toBe(140);
   for(const name of names)expect(name).not.toMatch(/[ぁ-んァ-ヶ一-龯]/);
  }
  if(route==='validation/zalesak-rotation/'){
   await expect(page.locator('main th:visible').filter({hasText:lang==='en'?/^Metric$/:/^量$/}).first()).toBeVisible();
   await expect(page.locator('main th:visible').filter({hasText:lang==='en'?/^Check$/:/^判定$/}).first()).toBeVisible();
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false);
 }
});

test('dynamic Atlas pages keep English headings and controls, with Japanese term aliases retained',async({page},info)=>{
 const lang=info.project.metadata.language;
 for(const route of ['methods','references','coverage','glossary','equations']){
  await page.goto('/numerical-methods-atlas/?lang='+lang+'#/'+route);
  await expect(page.locator('main h1:visible').first()).toBeVisible();
  if(lang==='en'){
   expect(await page.locator('main h1:visible').first().innerText()).not.toMatch(/[ぁ-んァ-ヶ一-龯]/);
   const controls=await page.locator('main button:visible,main label:visible').allTextContents();
   for(const text of controls)expect(text).not.toMatch(/[ぁ-んァ-ヶ一-龯]/);
  }
 }
});

test('English survey notes can be read and searched alongside the preserved Japanese original',async({page},info)=>{
 const language=info.project.metadata.language;
 await page.goto('/numerical-methods-atlas/backlog/?lang='+language+'#compressible-fluid-1-'+language);
 const item=page.locator('[data-backlog-root="'+language+'"] [data-backlog-id="compressible-fluid-1"]');
 await expect(item.locator('details.backlog-item')).toHaveAttribute('open','');
 if(language==='en'){
  const translated=item.locator('[data-backlog-translation="en"]');await expect(translated).toBeVisible();
  await expect(translated).toContainText('zero-initial-pressure');await expect(translated).toContainText('gamma=5/3');
  expect(await translated.innerText()).not.toMatch(/[ぁ-んァ-ヶ一-龯]/);
  const original=item.locator('[data-backlog-original]');
  await expect(original.locator('.backlog-item-body')).toBeHidden();
  await original.locator(':scope > summary').click();await expect(original.locator('.backlog-item-body')).toBeVisible();
  await expect(original).toContainText('初期圧力ゼロ');await expect(original).toContainText('gamma=5/3');
  await item.locator('.backlog-baseline').first().locator(':scope > summary').click();await expect(translated).toContainText('No Noh ID');
  const markdown=await page.request.get('/numerical-methods-atlas/backlog/index.en.md');expect(markdown.ok()).toBe(true);const markdownText=await markdown.text();expect(markdownText).toContain('Sources and review scope');expect(markdownText).not.toMatch(/[ぁ-んァ-ヶ一-龯]/);
  const notes=await page.locator('[data-backlog-root="en"] .backlog-completion-note').allTextContents();expect(notes).toHaveLength(39);for(const note of notes)expect(note).not.toMatch(/[ぁ-んァ-ヶ一-龯]/);
 }else{
  await expect(item.locator('.backlog-item-body')).toContainText('初期圧力ゼロ');await expect(item.locator('[data-backlog-translation]')).toHaveCount(0);
 }
 await page.locator('[data-backlog-root="'+language+'"] [data-backlog-query]').fill('wall heating');
 await expect(item).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false);
});
