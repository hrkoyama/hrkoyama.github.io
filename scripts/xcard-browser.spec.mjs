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

test('home and agent entries lead to the one xCard search and retain source links',async({page},info)=>{
 const language=info.project.metadata.language,requests=[];page.on('request',r=>requests.push(new URL(r.url())));
 await page.goto('/numerical-methods-atlas/?lang='+language);
 await expect(page.locator('input[type="search"]:visible')).toHaveCount(0);
 await page.locator('.home-search-static').click();
 await expect(page.locator('#status')).toContainText('/ '+index.count);
 await page.locator('#query').fill('Sod run');
 await expect(page.locator('#cards .item').first()).toHaveAttribute('data-id','NMA-C-000155');
 await page.locator('#cards .item').first().click();
 await expect(page.locator('#detail a[href*="/examples/sod/"]').first()).toBeVisible();
 expect(requests.some(u=>/\/search\/(?:genres|terms|details)\//.test(u.pathname))).toBe(false);
 expect(requests.some(u=>[...u.searchParams.values()].includes('Sod run'))).toBe(false);
 await page.goto('/numerical-methods-atlas/agent/?lang='+language);
 await page.locator('main a[href*="/xcard/"]:visible').first().click();
 await page.getByRole('link',{name:language==='en'?'Open the complete xCard catalog →':'全件xCardカタログを開く →'}).click();
 await expect(page.locator('#query')).toBeVisible();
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
 await expect(page.getByRole('searchbox',{name:language==='en'?'Question, keywords or ID':'質問・キーワード・ID',exact:true})).toBeVisible();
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

test('all retired locations expose links and no active question box, including frozen editions',async({page},info)=>{
 const language=info.project.metadata.language,errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const path of ['','methods/','gallery/','backlog/',language+'/read/','agent-kits/rkdg2d/','agent-kits/rkdg2d/results/2026-11-23-v1/']){
  await page.goto('/numerical-methods-atlas/'+path+'?lang='+language);
  await expect(page.locator('a[data-xcard-entry]:visible').first()).toBeVisible();
  await expect(page.locator('input[type="search"]:visible,textarea:not([readonly]):visible')).toHaveCount(0);
  await expect(page.locator('[data-xcard-retired]:visible')).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)).toBe(false);
 }
 await page.goto('/numerical-methods-atlas/?lang='+language+'#/references');
 await expect(page.locator('#reference-results')).toBeVisible();
 await expect(page.locator('input[type="search"]:visible')).toHaveCount(0);
 expect(errors).toEqual([]);
});

test('legacy URLs preserve the question, language and selected xCard through reload and language switching',async({page},info)=>{
 const language=info.project.metadata.language,other=language==='en'?'ja':'en',q='Poisson Neumann';
 await page.goto('/search/?lang='+language+'&scope=atlas#q='+encodeURIComponent(q));
 await expect(page).toHaveURL(/\/xcard\/catalog\//);
 await expect(page.locator('#query')).toHaveValue(q);
 await expect(page.locator('#cards .item').first()).toHaveAttribute('data-id','NMA-C-000122');
 await expect(page.locator('input[type="search"]:visible')).toHaveCount(1);
 await page.locator('#cards .item').first().click();
 await expect(page.locator('.question-evidence')).toContainText('SHA-256:');
 await page.getByRole('link',{name:other==='en'?'English':'日本語',exact:true}).click();
 await expect(page.locator('#query')).toHaveValue(q);
 await expect(page.locator('#detail')).toContainText('NMA-C-000122');
 await page.reload();await expect(page.locator('#query')).toHaveValue(q);
 expect(new URL(page.url()).searchParams.has('q')).toBe(false);
});

test('natural questions use scoped xCard sources and a broken corpus is visible',async({page},info)=>{
 const language=info.project.metadata.language;
 await page.goto('/numerical-methods-atlas/xcard/catalog/?lang='+language);
 await expect(page.locator('#status')).toContainText('/ '+index.count);
 await page.locator('#query').fill(language==='en'?'Which method should I use to solve Poisson equations?':'ポアソン方程式を解くにはどの手法がよいですか');
 await expect(page.locator('#cards .item').first()).toHaveAttribute('data-id','nma-method-thomas');
 await page.locator('#cards .item').first().click();
 await expect(page.locator('.question-evidence a').first()).toHaveAttribute('href',new RegExp('(?:/'+language+'/read/|[?&]lang='+language+')'));
 await page.route('**/catalog/search-index.json*',route=>route.fulfill({status:200,body:'{}'}));
 await page.reload();await expect(page.locator('#message')).toContainText('checksum');
 await page.unroute('**/catalog/search-index.json*');await page.reload();
 await expect(page.locator('#query')).toHaveValue(language==='en'?'Which method should I use to solve Poisson equations?':'ポアソン方程式を解くにはどの手法がよいですか');
});


test('local AI is lazy and its source-linked answer preserves the sole query and citation state',async({page},info)=>{
 const language=info.project.metadata.language,downloads=[];
 page.on('request',request=>{if(/vendor\/webllm|huggingface\.co|binary-mlc-llm-libs/.test(request.url()))downloads.push(request.url());});
 await page.route('**/browser-ai.mjs*',route=>route.fulfill({contentType:'text/javascript',body:`
 export function createBrowserGenerator(){return {supported:true,disclosure:'Local test transport',dispose(){},
 generate:async({messages})=>{const source=JSON.parse(messages[1].content).evidence[0];
 return JSON.stringify({status:'answered',paragraphs:[{text:source.context.slice(0,100),citations:[source.id]}]});}};}
 `}));
 await page.goto('/numerical-methods-atlas/xcard/catalog/?lang='+language);
 await expect(page.locator('#answer-submit')).toBeVisible();
 await page.locator('#query').fill('Poisson');
 await expect(page.locator('#cards .item').first()).toBeVisible();
 expect(downloads).toEqual([]);
 await page.locator('#answer-submit').click();
 await expect(page.locator('#answer-content ol li').first()).toContainText('SHA-256:');
 await expect(page.locator('#answer-content')).toContainText('[1]');
 expect(await page.locator('input[type="search"]:visible').count()).toBe(1);
 const url=page.url();await page.locator('#answer-content > p a').first().click();expect(page.url()).toBe(url);
 await expect(page.locator('#answer-content ol li').first()).toBeVisible();
 await page.locator('#query').fill('NMA-P-000001');await expect(page.locator('#answer-content')).toBeEmpty();
 expect(downloads).toEqual([]);
});

test('local AI errors and invalid citations keep search usable and allow retry',async({page},info)=>{
 const language=info.project.metadata.language;
 await page.route('**/browser-ai.mjs*',route=>route.fulfill({contentType:'text/javascript',body:`
 let count=0;export function createBrowserGenerator(){return {supported:true,disclosure:'Local test transport',dispose(){},
 generate:async()=>{if(++count===1)throw Error('GPU failed');
 return JSON.stringify({status:'answered',paragraphs:[{text:'Do not display this claim',citations:['S99']}]});}};}
 `}));
 await page.goto('/numerical-methods-atlas/xcard/catalog/?lang='+language);
 await expect(page.locator('#answer-submit')).toBeVisible();await page.locator('#query').fill('Poisson');
 await page.locator('#answer-submit').click();
 await expect(page.locator('#answer [role=status]')).toContainText(language==='en'?'could not be generated':'生成できません');
 await expect(page.locator('#answer-submit')).toBeEnabled();
 await page.locator('#answer-submit').click();
 await expect(page.locator('#answer [role=status]')).toContainText(language==='en'?'withheld':'表示しません');
 await expect(page.locator('#answer-content')).toBeEmpty();await expect(page.locator('#cards .item').first()).toBeVisible();
});
