import unittest,json
from atlas_xcards import ROOT,OUT,raw,sha,check
from site_validation_scope import classify_ci as classify
class CardTests(unittest.TestCase):
 def test_sources_and_graph(self):
  result=check();self.assertEqual(result['identity_entities'],result['identity_entities_mapped']);self.assertEqual(result['unmapped_records'],0);self.assertEqual(result['unresolved_required_card_references'],0)
 def test_scientific_changes_cannot_enter_card_scope(self):
  for path in ['code/a/inputs.json','catalog/atlas-methods.json','numerical-methods-atlas/xcard/../../code/a.py','numerical-methods-atlas/xcard/run.py','unrecognized.json']:
   self.assertEqual(classify(['numerical-methods-atlas/xcard/catalog/index.json',path]),'full')
  self.assertEqual(classify(['numerical-methods-atlas/xcard/catalog/index.json','numerical-methods-atlas/xcard/catalog/catalog.js']),'atlas')
 def test_revision_records_unchanged(self):
  entities=json.loads((ROOT/'catalog/atlas-identities.json').read_text())['entities']
  for entity in entities:
   card=json.loads((ROOT/OUT/'cards'/(entity['id']+'.json')).read_text())
   self.assertEqual(card['atlas']['identity'],entity)

 def test_native_bundle_import_is_read_only_by_default_and_bounded(self):
  import importlib.util,io,tempfile,tarfile
  from contextlib import redirect_stdout
  from unittest.mock import patch
  spec=importlib.util.spec_from_file_location('native_import',ROOT/'scripts/import-modcon-xcards.py');module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
  bundle=ROOT/OUT/'nan-modcon-xcards.tar.gz';cards=module.documents(bundle)
  self.assertEqual(len(cards),1377);self.assertEqual(len({row['id']for row,body in cards}),1377)
  for value in ['https://example.com','http://localhost.evil.test','http://user@localhost','http://localhost/path','file:///tmp/local']:
   with self.assertRaises(ValueError):module.local_url(value)
  with patch('sys.argv',['import-modcon-xcards.py',str(bundle)]),patch.object(module,'urlopen',side_effect=AssertionError('dry run must not access the network')),redirect_stdout(io.StringIO())as output:module.main()
  self.assertEqual(json.loads(output.getvalue())['writes'],0)
  with tempfile.TemporaryDirectory()as folder:
   broken=__import__('pathlib').Path(folder)/'broken.tar.gz'
   with tarfile.open(bundle)as source,tarfile.open(broken,'w:gz')as target:
    for member in source.getmembers():
     raw=source.extractfile(member).read()+(b'changed'if member.name==cards[0][0]['path']else b'');member.size=len(raw);target.addfile(member,io.BytesIO(raw))
   with self.assertRaises(ValueError):module.documents(broken)
 def test_native_transport_and_scientific_scope_are_distinct(self):
  from atlas_xcard_contract import parse_document
  row=json.loads((ROOT/OUT/'index.json').read_bytes())['cards'][0]
  card,body=parse_document((ROOT/OUT/row['markdown_url']).read_bytes())
  self.assertEqual(card,json.loads((ROOT/OUT/row['url']).read_bytes()));self.assertTrue(card['developed_by']);self.assertIn('Sources and evidence',body)
  for invalid in [b'# Old prose only',b'---\n[]\n---\n\ntext']:
   with self.assertRaises(ValueError):parse_document(invalid)
  self.assertEqual(classify(['numerical-methods-atlas/xcard/catalog/nan-modcon-xcards.tar.gz','scripts/import-modcon-xcards.py']),'atlas')
  self.assertEqual(classify(['numerical-methods-atlas/xcard/catalog/unknown.zip']),'full')

 def test_metadata_bundle_is_the_only_new_archive_exemption(self):
  import importlib.util
  from atlas_science_scope import documentation_kind
  exact='numerical-methods-atlas/xcard/catalog/nan-modcon-xcards.tar.gz'
  self.assertEqual(documentation_kind(exact),'site-tool')
  for path in ['code/release.zip','numerical-methods-atlas/xcard/catalog/unreviewed.zip']:
   self.assertIsNone(documentation_kind(path))
  spec=importlib.util.spec_from_file_location('remote_generation',ROOT/'scripts/remote-search-build.py');module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
  self.assertTrue(module.full_generated_path(exact))
  for path in ['code/release.zip','numerical-methods-atlas/other.zip','catalog/atlas-identities.json']:
   self.assertFalse(module.full_generated_path(path))

 def test_discovery_fields_reach_the_engine_without_changing_original_records(self):
  from atlas_xcard_contract import genesis_projection
  for cid in ['NMA-P-000001','NMA-S-000001','nma-reference-solution-ale-nonuniform-transport']:
   card=json.loads((ROOT/OUT/'cards'/(cid+'.json')).read_bytes());a=card['atlas']
   self.assertNotIn('Source-preserving metadata for ',card['description']);self.assertIn(cid,card['keywords'])
   self.assertEqual(a['description']['en'],card['description']);self.assertEqual(a['description'].get('ja'),a['original_metadata_description'].get('ja'))
   self.assertEqual(card['extension']['formats'],['JSON','Markdown']);self.assertNotIn('formats',genesis_projection(card['extension']))
  reference=json.loads((ROOT/OUT/'cards/nma-reference-solution-ale-nonuniform-transport.json').read_bytes())
  self.assertIn('DOP853',reference['description']);self.assertIn(reference['atlas']['records'][0]['reference_scope'],reference['description'])
