// Retired partition/paged search keeps its original corpus; live genre search has independent tests.
import{readFileSync}from'node:fs';import{gunzipSync}from'node:zlib';import{createHash}from'node:crypto';
const frozen=gunzipSync(readFileSync(new URL('./legacy-atlas-query-2026-12-18.json.gz',import.meta.url)));
if(createHash('sha256').update(frozen).digest('hex')!=='028633a17908c969b8b64b18af47698f8dbce4e929b6dc199210d4998d581353')throw Error('Changed legacy search corpus');
export const legacyQueryBytes=path=>path==='search/atlas-query-index.json'?frozen:readFileSync(new URL('../../'+path,import.meta.url));
