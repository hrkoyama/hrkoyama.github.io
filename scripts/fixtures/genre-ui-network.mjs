import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
/** Small valid hashed assets used with the production loader and engine. */
export function genreUINetwork(options={}){
 const assets=new Map(),format='genre-search-v2';
 function asset(genre,kind,data){
  const raw=Buffer.from(JSON.stringify({format,...data})+'\n'),sha256=createHash('sha256').update(raw).digest('hex');
  const url=`/search/genres/${genre}/${kind}.${sha256}.json`,gzip=url+'.gz';
  const compressed=gzipSync(raw);
  assets.set(url,raw);assets.set(gzip,compressed);return {url,gzip,sha256,bytes:raw.length,gzip_bytes:compressed.length};
 }
 const genres=['atlas','other'].map(id=>{
  const document=id==='atlas'?{id:'execution-sod',kind:'execution-example',url:'/numerical-methods-atlas/code-and-data/examples/sod/',title:'Sod test',titleEn:'Sod test',text:'Sod test shock tube',lang:'both',routes:{ja:'/numerical-methods-atlas/code-and-data/examples/sod/?lang=ja',en:'/numerical-methods-atlas/code-and-data/examples/sod/?lang=en'}}:{url:'/using/',title:'Sod test',titleEn:'Sod test',text:'Sod test policy',lang:'both'};
  const documents=options[id]||[document];
  const overview=asset(id,'overview',{documents});
  const text=Array.from(JSON.stringify(documents).normalize('NFKC').toLowerCase().replace(/[‐‑‒–—−-]/g,' ').replace(/\s+/g,' '));
  const grams=[...new Set(text.slice(2).map((_,i)=>text.slice(i,i+3).join('')))];
  const routing=asset(id,'routing',{grams:Object.fromEntries(grams.map(gram=>[gram,'0000000000000001']))});
  const view=name=>({records:documents.length,routing_shards:1,routing:{0:routing},documents:{0:asset(id,'documents',{view:name,bucket:0,documents})}});
  const views={site:view('site')};if(id==='atlas')views.atlas=view('atlas');
  return {id,title:{ja:id,en:id},records:documents.length,search_records:documents.length,overview,manifest:asset(id,'manifest',{id,views})};
 });
 const root={format,records:genres.reduce((n,g)=>n+g.records,0),overview_gzip_bytes:genres.reduce((n,g)=>n+g.overview.gzip_bytes,0),overview_gzip_budget_bytes:300000,genres};
 assets.set('/search/genres/manifest.json',Buffer.from(JSON.stringify(root)));
 return {pendingPath:genres.find(g=>g.id==='other').overview.gzip,
         response:path=>new Response(assets.get(String(path))||'missing',{status:assets.has(String(path))?200:404})};
}
