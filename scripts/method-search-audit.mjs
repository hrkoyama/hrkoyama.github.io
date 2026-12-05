import {createHash} from 'node:crypto';
import {methodSearchQueries,methodAuditBatch} from './method-search-queries.mjs';

export function methodAuditPlan(methods,{batch=null,ids='',repetitions=1}={}){
 if(![1,3].includes(repetitions))throw Error('Invalid method-audit repetitions');
 const all=methodSearchQueries(methods),known=new Set(all.map(row=>row.id));
 const selected=ids?String(ids).split(',').map(id=>id.trim()):[];
 if(new Set(selected).size!==selected.length||selected.length>64||selected.some(id=>!/^[a-f0-9]{16}$/.test(id)||!known.has(id)))throw Error('Unknown or duplicate audit identity');
 const queries=selected.length?all.filter(row=>selected.includes(row.id)):all;
 const digest=createHash('sha256').update(JSON.stringify(all)).digest('hex');
 const positions=new Map(all.map((row,index)=>[row.id,index]));
 const batches=[...new Set(queries.map(row=>positions.get(row.id)%16))].sort((a,b)=>a-b);
 const rows=batch===null?queries:methodAuditBatch(all,batch).filter(row=>!selected.length||selected.includes(row.id));
 return {inventory_sha256:digest,methods:methods.length,raw_queries:all.length,normalized_queries:new Set(all.map(row=>row.normalized)).size,
  selected_queries:queries.length,repetitions,batch,batches,queries:rows,expected_samples:rows.length*2*repetitions,
  cases:rows.flatMap(row=>['atlas','all'].map(scope=>({id:row.id,query:row.query,owners:row.owners,scope})))};
}

// Method results keep their canonical URL inside the method object. Page
// results instead expose a root URL and optional language routes.
export function methodAuditResultURL(result,language='ja'){
 const source=result.kind==='method'?result.method.url:(result.routes?.[language]||result.url);
 const url=new URL(source,'https://hrkoyama.github.io');
 if(result.kind==='method'){if(url.pathname.endsWith('/')||url.pathname.endsWith('.html'))url.searchParams.set('lang',language);}
 else if(!result.routes?.[language])url.searchParams.set('lang',language);
 return url.pathname+url.search+url.hash;
}
