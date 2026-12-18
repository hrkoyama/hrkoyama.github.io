/** Localize interface labels without editing scientific records or original aliases. */
import {readFileSync} from 'node:fs';
const labels = JSON.parse(readFileSync(new URL('./atlas-interface-labels.json',import.meta.url),'utf8'));
const exact = new Map(labels.map(([source,ja,en])=>[source,{ja,en}]));
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const plain = value => value.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
export function decorateAtlasInterface(html) {
 // Treat executable, original and already-localized regions as opaque. Default
 // text stays byte-for-byte bilingual; shared site.js applies the chosen locale.
 html = html.replace(/<(script|style|pre|code|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>|<span\b[^>]*data-ui-en="[^"]*"[^>]*>[\s\S]*?<\/span>|>([^<>]+)</g,(match,opaque,value)=>{
  const entry = exact.get(value?.trim());
  if(!entry)return match;
  return '>'+value.replace(value.trim(),`<span data-ui-ja="${escape(entry.ja)}" data-ui-en="${escape(entry.en)}">${value.trim()}</span>`)+'<';
 });
 // Many older bilingual pages had only Japanese search/social descriptions.
 // Reuse their authored English introduction instead of synthesizing a summary.
 const english = html.match(/data-site-language="en"[\s\S]*?<h1\b[^>]*>[\s\S]*?<\/h1>([\s\S]*?)(?:<nav\b|<h2\b|<\/section>)/)?.[1];
 const introduction = english && [...english.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/g)].find(([,attributes,body])=>!/(?:eyebrow|status)/.test(attributes)&&plain(body));
 const description = introduction && plain(introduction[2]);
 if(description && !/[ぁ-んァ-ヶ一-龯]/.test(description)) {
  html = html.replace(/<meta\s+name="description"\s+content="([^"]*)"([^>]*)>/,(match,ja,attributes)=>{
   if(attributes.includes('data-description-en=') || !/[ぁ-んァ-ヶ一-龯]/.test(ja))return match;
   // Authored HTML entities remain entities; escape only literal quote/angles.
   const en = description.replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
   return `<meta name="description" content="${ja}"${attributes} data-description-ja="${ja}" data-description-en="${en}">`;
  });
 }
 return html;
}
