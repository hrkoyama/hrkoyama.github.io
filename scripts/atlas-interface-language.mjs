/** Localize interface labels without editing scientific records or original aliases. */
const labels = [
 ['量 / metric','量','Metric'], ['判定 / check','判定','Check'],
 ['ファイル目録 / Manifest','ファイル目録','Manifest'],
 ['適用範囲 / Licensing scope','適用範囲','Licensing scope'],
 ['公開コード・データ / Public code and data','公開コード・データ','Public code and data'],
 ['全手法一覧 / All methods','全手法一覧','All methods'],
 ['コード・入力・検証 / Code, inputs and checks','コード・入力・検証','Code, inputs and checks'],
 ['日本語 / English glossary ↗','日英用語集 ↗','Bilingual glossary ↗'],
 ['取得・実行手順 / README','取得・実行手順','README'],
 ['入力 / Input JSON','入力 JSON','Input JSON'],
 ['実行コード / Runner','実行コード','Runner'],
 ['参照出力 / Reference JSON','参照出力 JSON','Reference JSON'],
 ['力のデータ / Force CSV','力のデータ CSV','Force CSV'],
 ['Fixed-input measured checks / 固定入力の実測判定','固定入力の実測判定','Fixed-input measured checks'],
 ['Independent ZIP-extraction receipt / ZIP独立展開の記録','ZIP独立展開の記録','Independent ZIP-extraction receipt'],
];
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
