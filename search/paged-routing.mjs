// Generated from frontend/search/paged-routing.mjs by scripts/search_assets.py. Edit the source template.
// Shared by the text-index builder and browser; no search query leaves the page.
export const UNICODE_GRAM_LENGTH=4;
export const asciiTerm=term=>/^[a-z0-9]+$/.test(term);
export function unicodeProbeTerms(term){
 if(asciiTerm(term))return [];
 if(term.length<=UNICODE_GRAM_LENGTH)return [term];
 let positions=[];
 for(let length=UNICODE_GRAM_LENGTH;length>=1&&!positions.length;length--)for(let i=0;i<=term.length-length;i++){const value=term.slice(i,i+length);if(!asciiTerm(value)&&value.isWellFormed())positions.push(value);}
 return [...new Set([positions[0],positions[Math.floor(positions.length/2)],positions.at(-1)])];
}
export function rankingDocument(doc){
 return {id:doc.id,url:doc.url,title:doc.title,titleEn:doc.titleEn,title_aliases:doc.title_aliases,headings:doc.headings,lang:doc.lang,kind:doc.kind,routes:doc.routes,
  method:doc.method?{id:doc.method.id,name:doc.method.name,aliases:doc.method.aliases,url:doc.method.url}:undefined,
  execution:doc.execution?{title:doc.execution.title,focus_keywords:doc.execution.focus_keywords}:undefined,
  categoryText:doc.categoryText,name:doc.name,search_navigation:doc.search_navigation?{id:doc.search_navigation.id}:undefined,
  atlasEntry:doc.atlasEntry?{title:doc.atlasEntry.title}:undefined,text:''};
}
