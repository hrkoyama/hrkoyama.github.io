(async function(){
'use strict';
const stem='cards/genesis_datacard_nan_atlas_agent_resource_catalog';
async function read(url,json=false){const response=await fetch(url);if(!response.ok)throw Error('HTTP '+response.status);return json?response.json():response.text();}
const [card,yaml,markdown,manifest]=await Promise.all([read(stem+'.json',true),read(stem+'.yaml'),read(stem+'.md'),read('../agent/manifest.json',true)]);
const data={card,yaml,markdown,manifest},c=card;
const code=document.getElementById('code');
let format='key';
const core={xCard:c.xCard,id:c.id,name:c.name,description:c.description,version:c.version,keywords:c.keywords,io_contract:c.io_contract,primary_resource:c.extension.discoverability.identification.primary_id,access:c.extension.accessibility};
function displayed(){return format==='key'?JSON.stringify(core,null,2):format==='json'?JSON.stringify(c,null,2):data[format];}
function render(){document.querySelector('[role=tablist]').setAttribute('aria-label',document.documentElement.lang==='en'?'Card display format':'カードの表示形式');code.textContent=displayed();for(const b of document.querySelectorAll('[data-format]'))b.setAttribute('aria-selected',String(b.dataset.format===format));document.getElementById('code-panel').setAttribute('aria-labelledby','tab-'+(format==='markdown'?'md':format));}
for(const button of document.querySelectorAll('[data-format]'))button.addEventListener('click',()=>{format=button.dataset.format;render();});
const tabs=Array.from(document.querySelectorAll('[data-format]'));
for(const button of tabs)button.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const i=tabs.indexOf(button);const n=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[n].click();tabs[n].focus();}});
let timeout;
function toast(message){const el=document.getElementById('toast');el.textContent=message;el.hidden=false;clearTimeout(timeout);timeout=setTimeout(()=>el.hidden=true,2800);}
function download(value,mime,extension){const blob=new Blob([value],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='genesis_datacard_nan_atlas_agent_resource_catalog.'+extension;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast(document.documentElement.lang==='en'?extension.toUpperCase()+' saved':extension.toUpperCase()+'を保存しました');}
document.getElementById('download-json').addEventListener('click',()=>download(JSON.stringify(c,null,2)+'\n','application/json;charset=utf-8','json'));
document.getElementById('download-md').addEventListener('click',()=>download(data.markdown,'text/vnd.genesis.data-card+markdown;charset=utf-8','md'));
document.getElementById('copy-code').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(displayed());toast(document.documentElement.lang==='en'?'Copied the displayed card':'表示中のカードをコピーしました');}catch{const selection=window.getSelection(),range=document.createRange();range.selectNodeContents(code);selection.removeAllRanges();selection.addRange(range);toast(document.documentElement.lang==='en'?'Content selected. Use Copy to copy it.':'内容を選択しました。コピー操作で取得できます');}});
document.getElementById('resource-version').textContent='v'+c.version;
document.getElementById('methods-link').href=data.manifest.registries.methods;
document.getElementById('examples-link').href=data.manifest.registries.execution_examples;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render,{once:true});else render();
document.documentElement.dataset.cardReady='true';
})().catch(error=>{document.getElementById('code').textContent=(document.documentElement.lang==='en'?'Could not load the card. Reload to retry. ':'カードを読み込めませんでした。再読み込みしてください。 ')+error.message;});
