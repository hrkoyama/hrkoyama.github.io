import {createHash} from 'node:crypto';
/** Small valid hashed assets used with the production loader and engine. */
export function genreUINetwork(){
 const assets=new Map(),format='genre-search-v2';
 function asset(genre,kind,data){
  const raw=Buffer.from(JSON.stringify({format,...data})+'\n'),sha256=createHash('sha256').update(raw).digest('hex');
  const url=`/search/genres/${genre}/${kind}.${sha256}.json`,gzip=url+'.gz';
  // HTTP Content-Encoding may already have decoded a gzip response.
  assets.set(url,raw);assets.set(gzip,raw);return {url,gzip,sha256,bytes:raw.length,gzip_bytes:raw.length};
 }
 const genres=['atlas','other'].map(id=>{
  const document=id==='atlas'?{id:'execution-sod',kind:'execution-example',url:'/numerical-methods-atlas/code-and-data/examples/sod/',title:'Sod test',titleEn:'Sod test',text:'Sod test shock tube',lang:'both',routes:{ja:'/numerical-methods-atlas/code-and-data/examples/sod/?lang=ja',en:'/numerical-methods-atlas/code-and-data/examples/sod/?lang=en'}}:{url:'/using/',title:'Sod test',titleEn:'Sod test',text:'Sod test policy',lang:'both'};
  const overview=asset(id,'overview',{documents:[document]});
  const routing=asset(id,'routing',{grams:Object.fromEntries(['sod','tes','est'].map(gram=>[gram,'0000000000000001']))});
  const view=name=>({records:1,routing_shards:1,routing:{0:routing},documents:{0:asset(id,'documents',{view:name,bucket:0,documents:[document]})}});
  const views={site:view('site')};if(id==='atlas')views.atlas=view('atlas');
  return {id,title:{ja:id,en:id},records:1,search_records:1,overview,manifest:asset(id,'manifest',{id,views})};
 });
 const root={format,records:2,overview_gzip_bytes:genres.reduce((n,g)=>n+g.overview.gzip_bytes,0),overview_gzip_budget_bytes:300000,genres};
 assets.set('/search/genres/manifest.json',Buffer.from(JSON.stringify(root)));
 return {pendingPath:genres.find(g=>g.id==='other').overview.gzip,
         response:path=>new Response(assets.get(String(path))||'missing',{status:assets.has(String(path))?200:404})};
}
