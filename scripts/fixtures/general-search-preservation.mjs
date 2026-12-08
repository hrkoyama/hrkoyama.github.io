import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
import {projectGenreSearchSource} from './genre-search-preservation.mjs';
export const generalSearchExtension=JSON.parse(readFileSync(new URL('./general-search-extension-2026-12-06.json',import.meta.url)));
const sha=s=>createHash('sha256').update(s).digest('hex');
export function projectGeneralSearchSource(path,current){current=projectGenreSearchSource(path,current);const row=generalSearchExtension.files[path];if(!row)return current;if(sha(row.before)!==row.before_sha256)throw Error('Invalid general-search preservation source');const actual=sha(current);if(actual===row.reviewed_after_sha256)return row.before;if(actual===row.before_sha256||row.preserved_earlier_sha256.includes(actual))return current;throw Error('Unreviewed general-search change: '+path);}
