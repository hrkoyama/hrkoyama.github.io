import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {projectPartitionedSearchSource} from './search-partition-preservation.mjs';

export const searchPerformanceExtension=JSON.parse(readFileSync(new URL('./search-performance-extension-2026-12-05.json',import.meta.url),'utf8'));
const sha=value=>createHash('sha256').update(value).digest('hex');

// Preserve the old immutable fixtures. Only the exact reviewed browser-test
// revision may project back to its complete prior source; unknown edits fail.
export function projectReviewedSearchPerformance(path,current){
 current=projectPartitionedSearchSource(path,current);
 const record=searchPerformanceExtension.files[path];
 if(!record||sha(record.before)!==record.before_sha256)throw Error('Invalid search-performance preservation record');
 const actual=sha(current);
 if(actual!==record.before_sha256&&actual!==record.reviewed_after_sha256)throw Error('Unreviewed search-performance change: '+path);
 return record.before;
}
