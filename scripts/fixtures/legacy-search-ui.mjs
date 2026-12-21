// Historical race/transport contracts run the exact retained predecessor.
// The current Atlas redirect and xCard interface are tested independently.
import {xcardUnification} from './genre-search-preservation.mjs';
export const legacyHomeSearchSource=xcardUnification.files['frontend/search/home-search.js'].before;
let sequence=0;
export async function loadLegacySearchUI(){
 const source=xcardUnification.files['frontend/search/search.js'].before;
 const code=source.replace(/from '(\.\/[^'?]+)(?:\?[^']*)?'/g,(_,path)=>"from '"+new URL('../../search/'+path.slice(2),import.meta.url).href+"'");
 return import('data:text/javascript;base64,'+Buffer.from(code).toString('base64')+'#legacy-search-ui-'+sequence++);
}
