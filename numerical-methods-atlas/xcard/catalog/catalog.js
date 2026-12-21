/* Local, read-only card browser. Source strings are rendered as text nodes. */
'use strict';
const providerModule=import('./search.mjs?v=20261221-1');
let answerUI;
let provider,questionState={query:'',card:'',kind:'',status:''},searchResults=new Map();
const cardURL=id=>!$('query').value&&!$('kind').value&&!$('state').value?'#'+encodeURIComponent(id):'/numerical-methods-atlas/xcard/catalog/?lang='+language+'#'+new URLSearchParams({...($('query').value?{q:$('query').value}:{}),card:id,...($('kind').value?{kind:$('kind').value}:{}),...($('state').value?{state:$('state').value}:{})});
const $ = id => document.getElementById(id);
// Shared site.js resolves the URL/local preference before this deferred script.
const language = document.documentElement.lang === 'en' ? 'en' : 'ja';
const messages = {
  ja: {
    kinds: {method:'手法',equation:'方程式・モデル',problem:'テスト問題','reference-solution':'参照解',case:'実行ケース',source:'実装','release-group':'補助配布群',overview:'総合案内',chapter:'解説章',bibliography:'文献',catalog:'原台帳',collection:'添付資源'},
    states: {documented:'資料あり','educational-example':'教育用実行例','local-example':'実行例あり',planned:'整備予定',reading:'解説あり','reading-only':'解説のみ','saved-output':'保存出力','source-catalog':'原台帳','versioned-source':'版付き実装'},
    query:'質問・キーワード・ID',placeholder:'例：Poisson方程式にはどの手法がよい？',list:'カード一覧',empty:'該当するカードがありません。',unknown:'指定されたカードIDはありません。',
    loadError:'読み込みに失敗しました: ',hashError:'カードのハッシュが一致しません。再読み込みしてください。',fatal:'読み込みを完了できませんでした。再読み込みするか、全件索引を直接開いてください。',
    legacy:'元のID',status:'状態',verification:'検証範囲',rights:'権利',native:'ModCon xCard（Markdown）を取得',nativeView:'登録用Markdown（YAML前付け付き）',download:'JSONをダウンロード',copy:'JSONをコピー',copied:'コピーしました',copyError:'下のJSONを選択してコピーしてください',
    sources:'原資料・公開ページ',related:'関連カード',noRelated:'元台帳に明示された関連カードはありません。',fullJSON:'完全なカード JSON',
    pageNames:{ja:'日本語のページ',en:'英語のページ',source:'原資料のページ'},fallback:'英語のメタデータは未記載です。元の表記を表示しています。',
    verificationScope:'メタデータの変換のみ。保存結果は元資料の検証根拠を引き継ぎ、今回の数値再実行や文献全文の新規確認を意味しません。',
    rightsScope:'各原資料の利用条件に従ってください。一律のライセンスやAI利用許諾は推定していません。'
  },
  en: {
    kinds: {method:'Method',equation:'Equation / model',problem:'Test problem','reference-solution':'Reference solution',case:'Execution case',source:'Implementation','release-group':'Supplemental release group',overview:'Overview',chapter:'Chapter',bibliography:'Bibliography',catalog:'Source catalog',collection:'Attachments'},
    states: {documented:'Documented','educational-example':'Educational example','local-example':'Local example',planned:'Planned',reading:'Reading available','reading-only':'Reading only','saved-output':'Saved output','source-catalog':'Source catalog','versioned-source':'Versioned implementation'},
    query:'Question, keywords or ID',placeholder:'e.g. Which method can solve Poisson equations?',list:'Card list',empty:'No cards match your search.',unknown:'The requested card ID was not found.',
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
  if(!provider)return;
  const result=provider.search($('query').value,language,{kind:$('kind').value,status:$('state').value,limit:2000});
  filtered=result.cards;
  // Search caps the rendered list, while matched reports every matching card.
  searchResults=new Map(filtered.map(row=>[row.id,row.matches||[]]));
  $('cards').replaceChildren();
  for (const row of filtered.slice(0,limit)) {
    const anchor=link('',cardURL(row.id));
    anchor.className='item'; anchor.dataset.id=row.id;
    anchor.append(node('b',localized(row.name,row.id)),node('small',kindLabel(row.kind)+' · '+stateLabel(row.status)),node('small',row.id));
    anchor.setAttribute('aria-current',String(questionState.card===row.id));
    if(row.matches?.length){
      const match=row.matches.find(item=>item.source)||row.matches[0];
      anchor.append(node('small',match.excerpt||match.title,'match-excerpt'));
    }
    $('cards').append(anchor);
  }
  const total=rows.length+(filtered.some(row=>row.overview)?1:0);
  $('status').textContent=language==='en'
    ? `${result.matched} / ${total} cards · ${Math.min(limit,filtered.length)} shown`
    : `${result.matched} / ${total}件 · ${Math.min(limit,filtered.length)}件表示`;
  $('more').hidden=filtered.length<=limit;
  if (!filtered.length) $('cards').append(node('p',text.empty));
}
async function select() {
  const id=questionState.card;
  if (!id) return;
  const row=provider.byId.get(id);
  if (!row) { $('message').textContent=text.unknown; return; }
  const ticket=++sequence;
  $('message').textContent='';
  try {
    const card=await checked(row.url,row.sha256);
    if (ticket!==sequence) return;
    const markdown=await checked(row.markdown_url,row.markdown_sha256,true);
    if(ticket!==sequence)return;
    const atlas=card.atlas||{name:row.name,description:row.summary,legacy_id:card.id,status:row.status,verification_scope:card.extension?.verification_scope||text.verificationScope,rights_scope:text.rightsScope,urls:{source:card.persistent_id},sources:[],related_cards:[]}, detail=$('detail');
    detail.replaceChildren(node('span',kindLabel(row.kind),'pill'),node('h2',localized(atlas.name,card.name)));
    if (language==='ja'&&atlas.name.en) detail.append(node('p',atlas.name.en,'meta'));
    if (language==='en'&&!atlas.name.en) detail.append(node('p',text.fallback,'meta'));
    detail.append(node('p',localized(atlas.description),'lead'));
    const matches=searchResults.get(id)||[];
    if(matches.length){
      const evidence=node('section',undefined,'question-evidence');
      evidence.append(node('h3',language==='en'?'Matches and source context':'検索結果と出典の文脈'));
      for(const match of matches){
        const scope=match.legacy_result?.purposeScope;
        if(scope)evidence.append(node('p',scope));
        if(match.excerpt)evidence.append(node('p',match.excerpt));
        if(match.source){evidence.append(link(match.title||match.source.path,match.source_url),node('p','SHA-256: '+match.source.sha256,'meta'));}
      }
      detail.append(evidence);
    }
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
      related.append(link(target?localized(target.name,cid):cid,cardURL(cid)));
    }
    if (!atlas.related_cards.length) related.append(node('p',text.noRelated,'meta'));
    detail.append(related);
    const disclosure=node('details');
    disclosure.append(node('summary',text.fullJSON),node('pre',JSON.stringify(card,null,2)));
    const nativeDisclosure=node('details');nativeDisclosure.append(node('summary',text.nativeView),node('pre',markdown));detail.append(nativeDisclosure,disclosure); render();
  } catch(error) { $('message').textContent=error.message; }
}
$('query').disabled=true;
$('query').placeholder=text.placeholder;
$('query').setAttribute('aria-label',text.query);
$('cards').setAttribute('aria-label',text.list);
function selectionHint(){const detail=$('detail');detail.replaceChildren(node('h2',language==='en'?'Select a card':'カードを選択'),node('p',language==='en'?'Choose a result to inspect its scope, sources and related resources.':'候補を選ぶと、適用範囲・原資料・関連資源を確認できます。'));}
function synchronize(){
  if(!provider)return;
  questionState={query:$('query').value,kind:$('kind').value,status:$('state').value,card:''};
  providerModule.then(({questionURL})=>history.replaceState(null,'',questionURL({...questionState,language})));
  limit=50;++sequence;render();selectionHint();$('message').textContent='';
}
let debounce;
$('query').addEventListener('input',()=>{clearTimeout(debounce);debounce=setTimeout(synchronize,180);});
$('query').addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();clearTimeout(debounce);synchronize();answerUI?.answer();}});
for(const id of ['kind','state'])$(id).addEventListener('input',synchronize);
$('more').onclick=()=>{limit+=50;render();};
async function navigate(){
  if(!provider)return;
  const {readQuestionState}=await providerModule;questionState=readQuestionState(location.href);
  $('query').value=questionState.query;$('kind').value=questionState.kind;$('state').value=questionState.status;
  render();if(questionState.card)await select();else selectionHint();
}
addEventListener('hashchange',navigate);addEventListener('popstate',navigate);
async function initialize(){
  try {
    const {loadXCardSearch}=await providerModule;provider=await loadXCardSearch();rows=provider.cards;
    for (const kind of [...new Set(rows.map(row=>row.kind))].sort()) $('kind').append(new Option(`${kindLabel(kind)} (${rows.filter(row=>row.kind===kind).length})`,kind));
    for (const state of [...new Set(rows.map(row=>row.status))].sort()) $('state').append(new Option(stateLabel(state),state));
    $('query').disabled=false;
    await navigate();
    if(!answerUI){
      const [{installAnswerUI},{createBrowserGenerator}]=await Promise.all([
        import('./answer-ui.mjs?v=20261221-1'),import('./browser-ai.mjs?v=20261221-1')]);
      const localAI=createBrowserGenerator({language});
      answerUI=installAnswerUI({provider,language,query:$('query'),
        filters:()=>({kind:$('kind').value,status:$('state').value}),beforeAnswer:synchronize,...localAI});
    }
    const coverage=await checked('coverage.json');
    $('coverage').textContent=JSON.stringify(coverage.summary,null,2);
  } catch(error) { $('message').textContent=error.message; $('status').textContent=text.fatal; const retry=node('button',language==='en'?'Retry':'再試行');retry.onclick=()=>{retry.remove();initialize();};$('message').append(retry); }
}
initialize();
