import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {genreSearchExtension,projectGenreSearchSource} from './fixtures/genre-search-preservation.mjs';
import {projectGeneralSearchSource} from './fixtures/general-search-preservation.mjs';
test('the genre rewrite retains complete previous sources and rejects unrelated edits',()=>{
 for(const [path,row]of Object.entries(genreSearchExtension.files)){
  const current=readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.equal(projectGenreSearchSource(path,current),row.before,path);
  assert.equal(projectGeneralSearchSource(path,current),projectGeneralSearchSource(path,row.before),path);
  assert.throws(()=>projectGeneralSearchSource(path,current+'\nrun: python code/solver.py\n'));
  assert.throws(()=>projectGeneralSearchSource(path,current.replace('import','changed import').replace('name:','changed name:')));
 }
});
