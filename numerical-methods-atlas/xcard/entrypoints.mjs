/* Compatibility for frozen editions and dynamically rendered legacy views. */
const canonical='/numerical-methods-atlas/xcard/catalog/';
const language=()=>document.documentElement.lang==='en'?'en':'ja';
const destination=(query='',kind='')=>{
 const url=new URL(canonical,location.origin);url.searchParams.set('lang',language());
 const hash=new URLSearchParams();if(query)hash.set('q',query.slice(0,500));if(kind)hash.set('kind',kind);if(hash.size)url.hash=hash.toString();return url;
};
function migrate(){
 const url=new URL(location.href),hash=url.hash.slice(1);
 if(url.pathname==='/search/'&&url.searchParams.get('scope')==='atlas'){
  location.replace(destination(new URLSearchParams(hash).get('q')||url.searchParams.get('q')||''));return true;
 }
 if(url.pathname.startsWith('/numerical-methods-atlas/')&&!url.pathname.startsWith(canonical)&&(/^q=/.test(hash)||url.searchParams.has('q'))){
  location.replace(destination(new URLSearchParams(hash).get('q')||url.searchParams.get('q')||''));return true;
 }
 if(url.pathname==='/numerical-methods-atlas/'&&/^\/references\?/.test(hash)){
  const q=new URLSearchParams(hash.split('?')[1]).get('q')||'';
  if(q){location.replace(destination(q,'bibliography'));return true;}
 }
 return false;
}
function entry(kind=''){
 const a=document.createElement('a');a.dataset.xcardEntry='';a.dataset.xcardGeneric='true';a.href=destination('',kind);
 a.textContent=language()==='en'?'Search with xCards →':'xCardで検索 →';return a;
}
function retire(){
 if(migrate())return;
 const isCatalog=location.pathname===canonical||location.pathname===canonical+'index.html';
 const retired=new Set();
 document.querySelectorAll('input[type="search"],textarea:not([readonly])').forEach(field=>{
  if(isCatalog&&field.id==='query')return;
  if(field.closest('[data-xcard-retired]'))return;
  let container=field.closest('[data-site-search-form]')||field.closest('.backlog-query-row,.gallery-search-row,.reading-filter-row,.home-search-controls,.search-wrap')||field.parentElement;
  // Preserve old DOM IDs used by archive scripts, while removing every active
  // input/listener from the interface. The disabled copies cannot take input.
  const replacement=field.cloneNode(true);replacement.disabled=true;replacement.hidden=true;replacement.style.setProperty('display','none','important');replacement.tabIndex=-1;
  if(replacement.tagName==='INPUT')replacement.type='hidden';else replacement.readOnly=true;
  replacement.dataset.xcardRetired='';field.replaceWith(replacement);
  const label=document.querySelector('label[for="'+CSS.escape(field.id)+'"]');if(label)label.hidden=true;
  if(!retired.has(container)&&!container.querySelector('[data-xcard-entry]')){
   const kind=field.id.startsWith('method-query')?'method':field.id.startsWith('gallery-query')?'problem':field.id==='reading-filter'?'chapter':field.id==='reference-search'?'bibliography':'';
   const jump=entry(kind);if(field.id==='home-search-input')jump.classList.add('home-search-static');container.prepend(jump);retired.add(container);
  }
  if(container.matches('[data-site-search-form]')||field.id==='home-search-input'){container.querySelectorAll('button').forEach(button=>{button.hidden=true;button.disabled=true;button.style.setProperty('display','none','important');});}
 });
 // Some older rendered shells already contain a disabled hidden search input.
 // Finish retiring that shell even when there is no remaining search-type input.
 document.querySelectorAll('#home-search-form').forEach(form=>{
  const controls=form.querySelector('.home-search-controls')||form;
  let jump=controls.querySelector('[data-xcard-entry]');if(!jump){jump=entry();controls.prepend(jump);}
  jump.classList.add('home-search-static');
  controls.querySelectorAll('button').forEach(button=>{button.hidden=true;button.disabled=true;button.style.setProperty('display','none','important');});
 });
 document.querySelectorAll('a[href]').forEach(a=>{
  const u=new URL(a.getAttribute('href'),location.href);
  if(u.origin===location.origin&&u.pathname==='/search/'&&(location.pathname.startsWith('/numerical-methods-atlas/')||u.searchParams.get('scope')==='atlas')){
   const q=new URLSearchParams(u.hash.slice(1)).get('q')||u.searchParams.get('q')||'';
   a.href=destination(q);a.dataset.xcardEntry='';
  }
 });
 document.querySelectorAll('[data-xcard-entry]').forEach(a=>{
  if(a.dataset.xcardGeneric==='true'){const label=language()==='en'?'Search with xCards →':'xCardで検索 →';if(a.textContent!==label)a.textContent=label;}
 });
}
let scheduled=false;function schedule(){if(!scheduled){scheduled=true;queueMicrotask(()=>{scheduled=false;retire();});}}
retire();new MutationObserver(records=>{if(records.some(record=>record.addedNodes.length))schedule();}).observe(document.body,{childList:true,subtree:true});
addEventListener('hashchange',schedule);addEventListener('popstate',schedule);document.addEventListener('archive-language-change',schedule);
