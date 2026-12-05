import {projectGeneralSearchSource} from './general-search-preservation.mjs';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const methodQueryExtension=JSON.parse(readFileSync(new URL('./method-query-extension-2026-12-06.json',import.meta.url),'utf8'));
const sha=value=>createHash('sha256').update(value).digest('hex');
export function projectMethodQuerySource(path,current){
 current=projectGeneralSearchSource(path,current);
 const record=methodQueryExtension.files[path];if(!record)return current;
 if(sha(record.before)!==record.before_sha256)throw Error('Invalid method-query preservation record');
 const actual=sha(current);
 if(actual===record.reviewed_after_sha256)return record.before;
 if(actual===record.before_sha256||record.preserved_earlier_sha256.includes(actual))return current;
 throw Error('Unreviewed method-query change: '+path);
}
