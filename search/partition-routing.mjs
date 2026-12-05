// Generated from frontend/search/partition-routing.mjs by scripts/search_assets.py. Edit the source template.
// Routing uses fixed public hashes; no search word is sent to a server.
export const DIRECTORY_BUCKETS=256;
export function gramBucket(text){let hash=2166136261;for(let i=0;i<text.length;i++)hash=Math.imul(hash^text.charCodeAt(i),16777619);return (hash>>>0)%DIRECTORY_BUCKETS;}

// These fields are present in both complete and routing-only metadata. Share
// the extraction between the builder and browser; body text is never guessed
// from a preview. Other Unicode queries retain the complete vocabulary path.
export function identityTexts(doc){
 return [doc.title,doc.titleEn,...(doc.title_aliases||[]),doc.headings,doc.categoryText,
  doc.id,doc.search_navigation?.id,...Object.values(doc.name||{}),
  ...Object.values(doc.method?.name||{}),...(doc.method?.aliases||[]),
  ...Object.values(doc.execution?.title||{}),...(doc.execution?.focus_keywords||[]),
  ...(doc.atlasEntry?.keywords||[])].filter(value=>typeof value==='string');
}
export function unicodeQueryTerms(documents,split){
 return new Set(documents.flatMap(doc=>identityTexts(doc).flatMap(split)).filter(term=>!/^[a-z0-9]+$/.test(term)));
}
