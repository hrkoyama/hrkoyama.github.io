import test from 'node:test';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
test('full candidate metadata generation requires explicit manual opt-in and rejects scientific outputs',()=>{
 execFileSync(process.env.ATLAS_INDEX_PYTHON||'python3',['-B','-c',String.raw`
import runpy,sys
sys.path.insert(0,'scripts')
m=runpy.run_path('scripts/remote-search-build.py')
for requested,event in [(False,'workflow_dispatch'),(True,'push'),(False,'push')]:
 try:m['generation_commands']('full',requested,event)
 except AssertionError:pass
 else:raise AssertionError('Implicit full generation accepted')
assert m['generation_commands']('full',True,'workflow_dispatch')==[['python3','scripts/check-atlas-identities.py'],['python3','scripts/prepare-indexes.py','--full'],['python3','scripts/check-atlas-index-receipt.py','--write'],['python3','scripts/build-atlas-xcards.py']]
for path in ['code/release/results.json','code/release/archive.zip','scripts/depth-example/run.py','catalog/atlas-depth-expansion.json','.github/workflows/site-checks.yml','/search/index.html','search/../code/run.json','numerical-methods-atlas/.hidden.json','guide/inputs.json','guide/packs/unknown.md']:
 assert not m['full_generated_path'](path),path
for path in ['numerical-methods-atlas/validation/releases.json','numerical-methods-atlas/validation/example/index.html','search/genres/atlas/documents.abcd.json.gz','search/atlas-native-receipt.json','sitemap.xml','guide/index.json','guide/packs/all.md','guide/packs/numerical.md','guide/packs/thermal.md']:
 assert m['full_generated_path'](path),path
`],{cwd:root,stdio:'pipe'});
});
