/* Local, read-only card browser. Source strings are rendered as text nodes. */
'use strict';
const $ = id => document.getElementById(id);
// Shared site.js resolves the URL/local preference before this deferred script.
const language = document.documentElement.lang === 'en' ? 'en' : 'ja';
const messages = {
  ja: {
    kinds: {method:'手法',equation:'方程式・モデル',problem:'テスト問題','reference-solution':'参照解',case:'実行ケース',source:'実装','release-group':'補助配布群',chapter:'解説章',bibliography:'文献',catalog:'原台帳',collection:'添付資源'},
    states: {documented:'資料あり','educational-example':'教育用実行例','local-example':'実行例あり',planned:'整備予定',reading:'解説あり','reading-only':'解説のみ','saved-output':'保存出力','source-catalog':'原台帳','versioned-source':'版付き実装'},
    query:'名称・ID・説明',placeholder:'例：Poisson、WENO、NMA-P-000001',list:'カード一覧',empty:'該当するカードがありません。',unknown:'指定されたカードIDはありません。',
    loadError:'読み込みに失敗しました: ',hashError:'カードのハッシュが一致しません。再読み込みしてください。',fatal:'読み込みを完了できませんでした。再読み込みするか、全件索引を直接開いてください。',
    legacy:'元のID',status:'状態',verification:'検証範囲',rights:'権利',native:'ModCon xCard（Markdown）を取得',nativeView:'登録用Markdown（YAML前付け付き）',download:'JSONをダウンロード',copy:'JSONをコピー',copied:'コピーしました',copyError:'下のJSONを選択してコピーしてください',
    sources:'原資料・公開ページ',related:'関連カード',noRelated:'元台帳に明示された関連カードはありません。',fullJSON:'完全なカード JSON',
    pageNames:{ja:'日本語のページ',en:'英語のページ',source:'原資料のページ'},fallback:'英語のメタデータは未記載です。元の表記を表示しています。',
    verificationScope:'メタデータの変換のみ。保存結果は元資料の検証根拠を引き継ぎ、今回の数値再実行や文献全文の新規確認を意味しません。',
    rightsScope:'各原資料の利用条件に従ってください。一律のライセンスやAI利用許諾は推定していません。'
  },
  en: {
    kinds: {method:'Method',equation:'Equation / model',problem:'Test problem','reference-solution':'Reference solution',case:'Execution case',source:'Implementation','release-group':'Supplemental release group',chapter:'Chapter',bibliography:'Bibliography',catalog:'Source catalog',collection:'Attachments'},
    states: {documented:'Documented','educational-example':'Educational example','local-example':'Local example',planned:'Planned',reading:'Reading available','reading-only':'Reading only','saved-output':'Saved output','source-catalog':'Source catalog','versioned-source':'Versioned implementation'},
    query:'Name, ID or description',placeholder:'e.g. Poisson, WENO, NMA-P-000001',list:'Card list',empty:'No cards match your search.',unknown:'The requested card ID was not found.',
    loadError:'Could not load the resource: ',hashError:'The card checksum does not match. Please reload the page.',fatal:'Loading could not be completed. Reload the page or open the complete index directly.',
    legacy:'Legacy ID',status:'Status',verification:'Verification scope',rights:'Rights',native:'Download ModCon xCard (Markdown)',nativeView:'Registry Markdown with YAML front matter',download:'Download JSON',copy:'Copy JSON',copied:'Copied',copyError:'Select and copy the JSON below.',
    sources:'Sources and public pages',related:'Related cards',noRelated:'The source registry declares no related cards.',fullJSON:'Complete card JSON',
    pageNames:{ja:'Japanese page',en:'English page',source:'Source page'},fallback:'English metadata is not available; the original wording is shown.',
    verificationScope:'Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.',
    rightsScope:'Original per-resource rights apply. No blanket license or AI-use permission is inferred.'
  }
};
const text = messages[language];
const localized = (value, fallback='') => typeof value === 'string' ? value : value?.[language] || value?.en || value?.ja || fallback;
const kindLabel = kind => text.kinds[kind] || kind;
const stateLabel = status => text.states[status] || status;
let rows = [], filtered = [], limit = 50, sequence = 0;
function node(tag, value, cls) {
  const element = document.createElement(tag);
  if (value !== undefined) element.textContent = value;
  if (cls) element.className = cls;
  return element;
}
function link(value, url) { const element=node('a',value); element.href=url; return element; }
function safeURL(value) {
  try { const url=new URL(value,location.href); return ['http:','https:'].includes(url.protocol) ? url.href : null; }
  catch { return null; }
}
async function checked(url, expected, plain=false) {
  const response=await fetch(url);
  if (!response.ok) throw Error(text.loadError+response.status);
  const bytes=await response.arrayBuffer();
  if (expected) {
    const digest=await crypto.subtle.digest('SHA-256',bytes);
    const hex=[...new Uint8Array(digest)].map(value=>value.toString(16).padStart(2,'0')).join('');
    if (hex!==expected) throw Error(text.hashError);
  }
  const value=new TextDecoder().decode(bytes); return plain?value:JSON.parse(value);
}
function render() {
  const query=$('query').value.normalize('NFKC').toLowerCase(), kind=$('kind').value, state=$('state').value;
  filtered=rows.filter(row=>(!kind||row.kind===kind)&&(!state||row.status===state)&&JSON.stringify([row.id,row.legacy_id,row.name,row.summary]).normalize('NFKC').toLowerCase().includes(query));
  $('cards').replaceChildren();
  for (const row of filtered.slice(0,limit)) {
    const anchor=link('','#'+encodeURIComponent(row.id));
    anchor.className='item'; anchor.dataset.id=row.id;
    anchor.append(node('b',localized(row.name,row.id)),node('small',kindLabel(row.kind)+' · '+stateLabel(row.status)),node('small',row.id));
    anchor.setAttribute('aria-current',String(decodeURIComponent(location.hash.slice(1))===row.id));
    $('cards').append(anchor);
  }
  $('status').textContent=language==='en'
    ? `${filtered.length} / ${rows.length} cards · ${Math.min(limit,filtered.length)} shown`
    : `${filtered.length} / ${rows.length}件 · ${Math.min(limit,filtered.length)}件表示`;
  $('more').hidden=filtered.length<=limit;
  if (!filtered.length) $('cards').append(node('p',text.empty));
}
async function select() {
  const id=decodeURIComponent(location.hash.slice(1));
  if (!id) return;
  const row=rows.find(value=>value.id===id);
  if (!row) { $('message').textContent=text.unknown; return; }
  const ticket=++sequence;
  $('message').textContent='';
  try {
    const card=await checked(row.url,row.sha256);
    if (ticket!==sequence) return;
    const markdown=await checked(row.markdown_url,row.markdown_sha256,true);
    if(ticket!==sequence)return;
    const atlas=card.atlas, detail=$('detail');
    detail.replaceChildren(node('span',kindLabel(row.kind),'pill'),node('h2',localized(atlas.name,card.name)));
    if (language==='ja'&&atlas.name.en) detail.append(node('p',atlas.name.en,'meta'));
    if (language==='en'&&!atlas.name.en) detail.append(node('p',text.fallback,'meta'));
    detail.append(node('p',localized(atlas.description),'lead'));
    const fields=node('dl');
    for (const [key,value] of [['ID',card.id],[text.legacy,atlas.legacy_id],[text.status,stateLabel(atlas.status)],
      [text.verification,language==='ja'&&atlas.verification_scope===messages.en.verificationScope?text.verificationScope:atlas.verification_scope],
      [text.rights,language==='ja'&&atlas.rights_scope===messages.en.rightsScope?text.rightsScope:atlas.rights_scope]]) {
      fields.append(node('dt',key),node('dd',value));
    }
    detail.append(fields);
    const actions=node('div',undefined,'actions'), download=link(text.download,row.url);
    download.download=card.id+'.json'; const native=link(text.native,row.markdown_url);native.download=card.id+'.md'; actions.append(native,download);
    const copy=node('button',text.copy);
    copy.onclick=async()=>{
      try { await navigator.clipboard.writeText(JSON.stringify(card,null,2)); copy.textContent=text.copied; }
      catch { copy.textContent=text.copyError; }
    };
    actions.append(copy); detail.append(actions,node('h3',text.sources));
    for (const [pageLanguage,value] of Object.entries(atlas.urls)) {
      const url=safeURL(value);
      if (url) {
        const anchor=link(text.pageNames[pageLanguage]||pageLanguage,url);
        if (['ja','en'].includes(pageLanguage)) anchor.hreflang=pageLanguage;
        detail.append(anchor,node('br'));
      }
    }
    for (const source of atlas.sources) detail.append(link(source.path+(source.pointer||''),source.url),node('p','SHA-256: '+source.sha256,'meta'));
    detail.append(node('h3',text.related));
    const related=node('div',undefined,'related');
    for (const cid of atlas.related_cards) {
      const target=rows.find(value=>value.id===cid);
      related.append(link(target?localized(target.name,cid):cid,'#'+encodeURIComponent(cid)));
    }
    if (!atlas.related_cards.length) related.append(node('p',text.noRelated,'meta'));
    detail.append(related);
    const disclosure=node('details');
    disclosure.append(node('summary',text.fullJSON),node('pre',JSON.stringify(card,null,2)));
    const nativeDisclosure=node('details');nativeDisclosure.append(node('summary',text.nativeView),node('pre',markdown));detail.append(nativeDisclosure,disclosure); render();
  } catch(error) { $('message').textContent=error.message; }
}
$('query').placeholder=text.placeholder;
$('query').setAttribute('aria-label',text.query);
$('cards').setAttribute('aria-label',text.list);
for (const id of ['query','kind','state']) $(id).addEventListener('input',()=>{limit=50;render();});
$('more').onclick=()=>{limit+=50;render();};
addEventListener('hashchange',select);
(async()=>{
  try {
    const index=await checked('index.json'); rows=index.cards;
    for (const kind of [...new Set(rows.map(row=>row.kind))].sort()) $('kind').append(new Option(`${kindLabel(kind)} (${rows.filter(row=>row.kind===kind).length})`,kind));
    for (const state of [...new Set(rows.map(row=>row.status))].sort()) $('state').append(new Option(stateLabel(state),state));
    render();
    if (location.hash) await select();
    else if (rows.length) {
      history.replaceState(null,'','#'+encodeURIComponent(rows.find(row=>row.kind==='problem')?.id||rows[0].id));
      await select();
    }
    const coverage=await checked('coverage.json');
    $('coverage').textContent=JSON.stringify(coverage.summary,null,2);
  } catch(error) { $('message').textContent=error.message; $('status').textContent=text.fatal; }
})();
