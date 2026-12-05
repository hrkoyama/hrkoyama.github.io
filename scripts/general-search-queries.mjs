import {createHash} from 'node:crypto';
export const generalSearchQueries=Object.freeze(["conservation","boundary","stability","error","diffusion","energy","保存則","境界条件","安定性","収束","非線形","誤差","boundary condition","conservation error","stability time step","shock boundary","保存則 誤差","境界 条件","衝撃波 境界条件","非線形 方程式","拡散 time","固有値 収束","stability 安定性","zqxv 未収録語"]);
export function generalSearchPlan(batch=null,repetitions=3){
 if(![1,3].includes(repetitions)||batch!==null&&(!Number.isInteger(batch)||batch<0||batch>=8))throw Error('Invalid general-search plan');
 const inventory=generalSearchQueries.map((query,index)=>({id:createHash('sha256').update(query).digest('hex').slice(0,16),query,index}));
 const rows=batch===null?inventory:inventory.filter(row=>row.index%8===batch);
 const cases=rows.flatMap(row=>['atlas','all'].flatMap(scope=>['ja','en'].map(language=>({...row,scope,language}))));
 return {inventory_sha256:createHash('sha256').update(JSON.stringify(inventory)).digest('hex'),raw_queries:inventory.length,batch,repetitions,cases,expected_samples:cases.length*repetitions};
}
// Match the existing UI's direct cards before its related-page disclosure.
// Do not change the complete engine ranking or remove any result.
export function generalSearchDisplayRows(results){const direct=row=>row.kind==='method'||row.executionPriority||row.entityPriority;return[...results.filter(direct),...results.filter(row=>!direct(row))];}
