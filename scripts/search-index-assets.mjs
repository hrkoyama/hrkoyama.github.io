export const QUERY_NAMES_PATH='/search/method-query-names.mjs';
export const isSearchIndexPath=path=>/^\/search\/(?:(?:atlas-)?(?:route-index|paged-index|method-routes)\.json|method-query-names\.mjs|terms\/[a-f0-9]{64}\.json)$/.test(path);
export function searchMetadataPath(scope,registered=false){
 if(!['atlas','all'].includes(scope))throw Error('Unknown search scope');
 return '/search/'+(scope==='atlas'?'atlas-':'')+(registered?'method-routes':'paged-index')+'.json';
}
export const slowSearchConditions={download_bits_per_second:1_600_000,upload_bits_per_second:750_000,latency_ms:150,cpu_slowdown_multiplier:4,viewport:{width:390,height:844},cache:'fresh context, HTTP cache disabled, service workers blocked',scope:'All page requests shaped before navigation. Synthetic Chromium on a shared Linux runner; not a physical smartphone.'};
