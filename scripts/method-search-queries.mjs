/** The registered identities are the audit population, never a hand-picked list. */
import {createHash} from 'node:crypto';
import {normalize} from '../search/engine.mjs';

// Metadata are checked separately, field for field. This small digest binds
// the complete result sequence, language choice, priorities and exact scores.
export function methodResultDigest(results){
 const values=results.map(row=>{
  if(!Number.isFinite(row.score))throw Error('Invalid result score');
  return [row.kind??null,row.id??null,row.url??row.method?.url??null,row.title??null,row.titleEn??null,row.locale??null,row.score,!!row.exactMethod,!!row.executionPriority,!!row.entityPriority,row.purposeScope??null];
 });
 return createHash('sha256').update(JSON.stringify(values)).digest('hex');
}

export function methodSearchQueries(methods){
 if(!Array.isArray(methods)||!methods.length||methods.length>2000)throw Error('Invalid method inventory');
 const ids=new Set(),queries=new Map();
 for(const method of methods){
  if(typeof method.id!=='string'||ids.has(method.id)||!method.name?.ja||!method.name?.en||!Array.isArray(method.aliases))throw Error('Invalid method identity');
  ids.add(method.id);
  const values=[['id',method.id],['name.ja',method.name.ja],['name.en',method.name.en],...method.aliases.map(value=>['alias',value])];
  for(const [field,query]of values){
   if(typeof query!=='string'||!query.trim()||query.length>200)throw Error('Invalid registered query');
   if(!queries.has(query))queries.set(query,{id:createHash('sha256').update(query).digest('hex').slice(0,16),query,normalized:normalize(query),owners:[],origins:[]});
   const row=queries.get(query);if(!row.normalized)throw Error('Empty normalized identity');
   if(!row.owners.includes(method.id))row.owners.push(method.id);
   row.origins.push({method:method.id,field});
  }
 }
 return [...queries.values()].sort((a,b)=>a.normalized<b.normalized?-1:a.normalized>b.normalized?1:a.query<b.query?-1:a.query>b.query?1:0);
}

export function methodAuditBatch(queries,batch,batches=16){
 if(!Number.isInteger(batch)||!Number.isInteger(batches)||batches<1||batches>64||batch<0||batch>=batches)throw Error('Invalid method-audit batch');
 return queries.filter((_,index)=>index%batches===batch);
}
