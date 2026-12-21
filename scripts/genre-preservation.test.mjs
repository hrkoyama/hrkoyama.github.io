import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {beforeXCardUnification,xcardUnification,genreSearchExtension,browserFaultExtension,linuxRepairSearchExtension,projectGenreSearchSource} from './fixtures/genre-search-preservation.mjs';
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

test('the fault-injection repair is chained to the exact reviewed predecessor',()=>{
 const sha=value=>createHash('sha256').update(value).digest('hex');
 for(const [path,row]of Object.entries(browserFaultExtension.files)){
  assert.equal(sha(row.before),row.before_sha256);
  assert.equal(row.before_sha256,genreSearchExtension.files[path].reviewed_after_sha256);
  const current=readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.equal(sha(beforeXCardUnification(path,current)),row.reviewed_after_sha256);
  assert.equal(projectGenreSearchSource(path,current),projectGenreSearchSource(path,row.before));
  assert.throws(()=>projectGeneralSearchSource(path,current+'\n// unrelated change\n'));
 }
});

test('Linux repair retains the exact previous workflow and tests while rejecting unrelated edits',()=>{
 const sha=value=>createHash('sha256').update(value).digest('hex');
 for(const [path,row]of Object.entries(linuxRepairSearchExtension.files)){
  const current=readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.equal(sha(row.before),row.before_sha256);
  assert.equal(sha(beforeXCardUnification(path,current)),row.reviewed_after_sha256);
  assert.equal(projectGenreSearchSource(path,current),projectGenreSearchSource(path,row.before));
  assert.throws(()=>projectGeneralSearchSource(path,current+'\nrun: python code/solver.py\n'));
 }
});

test('xCard consolidation retains complete prior UI sources and rejects any additional edits',()=>{
 const sha=value=>createHash('sha256').update(value).digest('hex');
 for(const [path,row]of Object.entries(xcardUnification.files)){
  const current=readFileSync(new URL('../'+path,import.meta.url),'utf8');
  assert.equal(sha(row.before),row.before_sha256);assert.equal(sha(current),row.reviewed_after_sha256);
  assert.equal(beforeXCardUnification(path,current),row.before);
  assert.throws(()=>projectGeneralSearchSource(path,current+'\n// unrelated change\n'));
 }
});
