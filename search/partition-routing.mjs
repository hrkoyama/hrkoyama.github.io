// Generated from frontend/search/partition-routing.mjs by scripts/search_assets.py. Edit the source template.
// Routing uses fixed public hashes; no search word is sent to a server.
export const DIRECTORY_BUCKETS=256;
export function gramBucket(text){let hash=2166136261;for(let i=0;i<text.length;i++)hash=Math.imul(hash^text.charCodeAt(i),16777619);return (hash>>>0)%DIRECTORY_BUCKETS;}
