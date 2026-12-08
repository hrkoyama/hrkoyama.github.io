import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const genreSearchExtension=JSON.parse(readFileSync(new URL('./genre-search-extension-2026-12-08.json',import.meta.url)));
const sha=value=>createHash('sha256').update(value).digest('hex');
// Project only the exact new transport/UI revision back to its whole retained
// predecessor. Earlier revisions and unknown edits still face the existing
// strict preservation chain; numerical sources and expectations are untouched.
export function projectGenreSearchSource(path,current){
 const row=genreSearchExtension.files[path];if(!row)return current;
 if(sha(row.before)!==row.before_sha256)throw Error('Invalid genre-search preservation source');
 return sha(current)===row.reviewed_after_sha256?row.before:current;
}
