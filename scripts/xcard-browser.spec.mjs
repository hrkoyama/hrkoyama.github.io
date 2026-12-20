import{test,expect}from'@playwright/test';
import{readFileSync}from'node:fs';
const index=JSON.parse(readFileSync(new URL('../numerical-methods-atlas/xcard/catalog/index.json',import.meta.url)));
test('all-card catalog filters, follows identities, downloads and fits the viewport',async({page},info)=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/numerical-methods-atlas/xcard/catalog/?lang='+info.project.metadata.language);
 await expect(page.locator('#status')).toContainText('/ '+index.count+(info.project.metadata.language==='en'?' cards':'件'));
 await page.locator('#query').fill('NMA-P-000001');await expect(page.locator('#cards .item')).toHaveCount(1);
 await page.locator('#cards .item').click();await expect(page.locator('#detail')).toContainText('NMA-P-000001');
 await expect(page.locator('#detail h2')).toHaveText(info.project.metadata.language==='en'?'Periodic sine-wave advection':'周期正弦波の線形移流');
 await expect(page.locator('#detail dd').nth(2)).toHaveText(info.project.metadata.language==='en'?'Saved output':'保存出力');
 const pending=page.waitForEvent('download');await page.locator('#detail a[download$=".json"]').click();const download=await pending;expect(download.suggestedFilename()).toBe('NMA-P-000001.json');
 await page.locator('#query').fill('');await page.locator('#kind').selectOption('method');
 await expect(page.locator('#status')).toContainText(index.counts.method+' /');
 await page.locator('#query').fill('存在しないカードを探す');await expect(page.locator('#cards')).toContainText(info.project.metadata.language==='en'?'No cards match your search.':'該当するカードがありません');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false);expect(errors).toEqual([]);
});
test('card failure is visible and retryable',async({page},info)=>{
 let fail=true;await page.route('**/catalog/cards/*.json',route=>fail?route.fulfill({status:503,body:'temporarily unavailable'}):route.continue());
 await page.goto('/numerical-methods-atlas/xcard/catalog/?lang='+info.project.metadata.language+'#NMA-P-000001');await expect(page.locator('#message')).toHaveText((info.project.metadata.language==='en'?'Could not load the resource: ':'読み込みに失敗しました: ')+'503');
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
 const catalog=page.getByRole('link',{name:language==='en'?'Open the complete xCard catalog →':'全件xCardカタログを開く →'});
 await expect(catalog).toBeVisible();await catalog.click();
 await expect(page).toHaveURL(/\/xcard\/catalog\/(?:[?#]|$)/);await expect(page.locator('#status')).toContainText('/ '+index.count+(language==='en'?' cards':'件'));
});

test('catalog content follows the language and switching preserves the selected ID and download',async({page},info)=>{
 const language=info.project.metadata.language,other=language==='en'?'ja':'en';
 const headings={en:'Explore the Atlas through resource cards.',ja:'アトラスを、カードからたどる。'};
 const names={en:'Periodic sine-wave advection',ja:'周期正弦波の線形移流'};
 await page.goto('/numerical-methods-atlas/xcard/catalog/?lang='+language+'#NMA-P-000001');
 await expect(page.locator('html')).toHaveAttribute('lang',language);
 await expect(page.getByRole('heading',{level:1})).toHaveText(headings[language],{useInnerText:true});
 await expect(page.locator('#detail h2')).toHaveText(names[language]);
 await expect(page.locator('h1 [data-site-language="'+language+'"]')).toBeVisible();
 await expect(page.locator('h1 [data-site-language="'+other+'"]')).toBeHidden();
 await expect(page).toHaveTitle(language==='en'?'Complete xCard Catalog | Numerical Methods Atlas':'全件xCardカタログ | 数値計算アトラス');
 await expect(page.locator('.site-content-note')).toHaveCount(0);
 await expect(page.getByRole('button',{name:language==='en'?'Show 50 more':'さらに50件表示',exact:true})).toBeVisible();
 await expect(page.getByRole('searchbox',{name:language==='en'?'Name, ID or description':'名称・ID・説明',exact:true})).toBeVisible();
 await expect(page.locator('#kind option[value="method"]')).toHaveText((language==='en'?'Method':'手法')+' ('+index.counts.method+')');
 await expect(page.locator('#detail h3').first()).toHaveText(language==='en'?'Sources and public pages':'原資料・公開ページ');
 await expect(page.locator('#detail .related a').first()).toHaveText(index.cards.find(row=>row.id==='NMA-C-000001').name[language]);
 await expect(page.locator('#detail a[download$=".md"]')).toHaveAttribute('href',index.cards.find(row=>row.id==='NMA-P-000001').markdown_url);
 await expect(page.locator('#detail button')).toHaveText(language==='en'?'Copy JSON':'JSONをコピー');
 const download=await page.locator('#detail a[download$=".json"]').getAttribute('href');
 await page.getByRole('link',{name:other==='en'?'English':'日本語',exact:true}).click();
 await expect(page).toHaveURL(new RegExp('[?]lang='+other+'#NMA-P-000001$'));
 await expect(page.locator('html')).toHaveAttribute('lang',other);
 await expect(page.getByRole('heading',{level:1})).toHaveText(headings[other],{useInnerText:true});
 await expect(page.locator('#detail h2')).toHaveText(names[other]);
 await expect(page.locator('#detail a[download$=".json"]')).toHaveAttribute('href',download);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false);
});

test('single-card demo localizes its content, tabs and save notices without changing the card',async({page},info)=>{
 const language=info.project.metadata.language,other=language==='en'?'ja':'en';
 const expected=JSON.parse(readFileSync(new URL('../numerical-methods-atlas/xcard/cards/genesis_datacard_nan_atlas_agent_resource_catalog.json',import.meta.url)));
 const title={ja:'数値計算アトラスのxCardデモ | NaN',en:'Numerical Methods Atlas xCard Demo | NaN'};
 const headings={ja:/数値計算アトラスを、\s*機械にも読める資源へ。/,en:/The Numerical Methods Atlas,\s*machine-readable\./};
 await page.goto('/numerical-methods-atlas/xcard/?lang='+language);
 await expect(page.locator('html')).toHaveAttribute('lang',language);
 await expect(page).toHaveTitle(title[language]);
 await expect(page.getByRole('heading',{level:1})).toHaveText(headings[language],{useInnerText:true});
 await expect(page.getByRole('heading',{level:3,name:language==='en'?'Validation scope':'何を検証したか',exact:true})).toBeVisible();
 await expect(page.locator('.site-content-note')).toHaveCount(0);
 await expect(page.getByRole('tablist',{name:language==='en'?'Card display format':'カードの表示形式',exact:true})).toBeVisible();
 await expect(page.locator('#tab-key')).toHaveText(language==='en'?'Key fields':'主要フィールド',{useInnerText:true});
 await expect(page.locator('html')).toHaveAttribute('data-card-ready','true');
 await page.locator('#tab-json').click();await expect(page.locator('#tab-json')).toHaveAttribute('aria-selected','true');
 expect(JSON.parse(await page.locator('#code').textContent())).toEqual(expected);
 for(const [id,extension]of [['yaml','yaml'],['md','md']]){
  await page.locator('#tab-'+id).click();
  expect(await page.locator('#code').textContent()).toBe(readFileSync(new URL('../numerical-methods-atlas/xcard/cards/genesis_datacard_nan_atlas_agent_resource_catalog.'+extension,import.meta.url),'utf8'));
 }
 await expect(page.locator('#copy-code')).toHaveText(language==='en'?'Copy':'コピー',{useInnerText:true});
 const pending=page.waitForEvent('download',{timeout:10000});await page.locator('#download-json').click();const download=await pending;
 expect(JSON.parse(readFileSync(await download.path(),'utf8'))).toEqual(expected);
 await expect(page.locator('#toast')).toHaveText(language==='en'?'JSON saved':'JSONを保存しました');
 await page.getByRole('link',{name:other==='en'?'English':'日本語',exact:true}).click();
 await expect(page).toHaveURL(new RegExp('/xcard/[?]lang='+other+'$'));
 await expect(page.locator('html')).toHaveAttribute('lang',other);
 await expect(page.getByRole('heading',{level:1})).toHaveText(headings[other],{useInnerText:true});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false);
});
