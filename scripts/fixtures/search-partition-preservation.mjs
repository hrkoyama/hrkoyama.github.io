import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const partitionedSearchExtension=JSON.parse(readFileSync(new URL('./search-partition-extension-2026-12-05.json',import.meta.url),'utf8'));
const sha=value=>createHash('sha256').update(value).digest('hex');
export function projectPartitionedSearchSource(path,current){
 const record=partitionedSearchExtension.files[path];if(!record)return current;
 if(sha(record.before)!==record.before_sha256)throw Error('Invalid selective-search preservation record');
 const actual=sha(current);
 if(actual===record.reviewed_after_sha256)return record.before;
 if(actual===record.before_sha256||record.preserved_earlier_sha256.includes(actual))return current;
 throw Error('Unreviewed selective-search change: '+path);
}
