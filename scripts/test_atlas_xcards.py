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
