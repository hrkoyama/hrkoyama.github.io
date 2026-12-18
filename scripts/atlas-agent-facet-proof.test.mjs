import test from 'node:test';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
test('immutable facet evidence stays bound to its manifest and exact case while unrelated indexes change',()=>{
 execFileSync(process.env.ATLAS_INDEX_PYTHON||'python3',['-B','-c',String.raw`
import copy,hashlib,json,sys,tempfile
from pathlib import Path
sys.path.insert(0,str(Path(sys.argv[1])/'scripts'))
from atlas_agent_discovery import reviewed_facets,sha
with tempfile.TemporaryDirectory(prefix='facet-proof-')as temporary:
 root=Path(temporary);base='code/validated-examples/2026-11-22/foundations/';folder=root/base;folder.mkdir(parents=True)
 metadata=[{'id':'selected','assumptions':{'en':'Reviewed unit square.'}},{'id':'other','assumptions':{'en':'Reviewed unit square.'}}]
 raw=(json.dumps(metadata)+'\n').encode();(folder/'cases.json').write_bytes(raw)
 manifest={'public_base_url':'https://hrkoyama.github.io/'+base,'case_ids':['selected','other'],'files':{'cases.json':sha(raw)}}
 manifest_raw=(json.dumps(manifest)+'\n').encode();(folder/'source-manifest.json').write_bytes(manifest_raw)
 row={'id':'selected','problem_id':'poisson','release':{'base':manifest['public_base_url'],'manifest':manifest['public_base_url']+'source-manifest.json'},'source_sha256':{base+'source-manifest.json':sha(manifest_raw)}}
 catalog={'cases':[{'kind':'supplemental','id':'selected','problem_id':'poisson','spatial_dimension':2,'governing_equation_ids':['poisson'],'evidence':[{'url':manifest['public_base_url']+'cases.json','sha256':sha(raw),'pointer':'/0/assumptions/en','equals':'Reviewed unit square.'}]}]}
 def check(data=catalog,record=row):return reviewed_facets(root,data,{}, {'selected':record},{'poisson'})
 assert check()['supplemental:selected']['spatial_dimension']==2
 (root/'numerical-methods-atlas/validation').mkdir(parents=True);(root/'numerical-methods-atlas/validation/index.json').write_text('Unrelated new release.')
 assert check()['supplemental:selected']['spatial_dimension']==2
 for mutation in [lambda c:c['cases'][0]['evidence'][0].update(pointer='/1/assumptions/en'),lambda c:c['cases'][0]['evidence'][0].update(sha256='0'*64),lambda c:c['cases'][0]['evidence'][0].update(equals='Unreviewed value.'),lambda c:c['cases'][0]['evidence'][0].update(url=manifest['public_base_url']+'inputs.json')]:
  bad=copy.deepcopy(catalog);mutation(bad)
  try:check(bad)
  except ValueError:pass
  else:raise AssertionError('Unbound facet accepted')
 bad=copy.deepcopy(row);bad['source_sha256'][base+'source-manifest.json']='0'*64
 try:check(record=bad)
 except ValueError:pass
 else:raise AssertionError('Changed manifest accepted')
 (folder/'cases.json').write_bytes(raw+b' ')
 try:check()
 except ValueError:pass
 else:raise AssertionError('Changed immutable case accepted')
` ,root],{cwd:root,stdio:'pipe'});
});
