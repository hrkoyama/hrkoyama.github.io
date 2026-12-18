import unittest
from datetime import datetime,timezone,timedelta
from site_ci_reuse import eligible,actual_checks,REQUIRED
class ReuseTests(unittest.TestCase):
 def test_identity_trust_and_actual_execution(self):
  now=datetime.now(timezone.utc);sha='a'*40
  good={'head_sha':sha,'event':'push','status':'completed','conclusion':'success','path':'.github/workflows/site-checks.yml','head_repository':{'full_name':'hrkoyama/hrkoyama.github.io'},'head_branch':'codex/test','updated_at':now.isoformat()}
  self.assertTrue(eligible(good,sha,now))
  for key,value in [('head_sha','b'*40),('event','pull_request'),('conclusion','failure'),('status','in_progress'),('head_branch','untrusted'),('updated_at',(now-timedelta(days=1)).isoformat()),('head_repository',{'full_name':'fork/site'}),('path','another.yml')]:
   with self.subTest(key=key):self.assertFalse(eligible({**good,key:value},sha,now))
  jobs=[{'name':name,'conclusion':'success','steps':[{'name':step,'conclusion':'success'}]} for name,step in REQUIRED.items()]
  self.assertTrue(actual_checks(jobs));self.assertFalse(actual_checks(jobs[:-1]))
  jobs[0]['steps'][0]['conclusion']='skipped';self.assertFalse(actual_checks(jobs))

class CheckoutClosureTests(unittest.TestCase):
 def test_all_bootstrap_and_skill_fixtures_are_available(self):
  import fnmatch,json,runpy
  from pathlib import Path
  from urllib.parse import urlsplit
  root=Path(__file__).resolve().parents[1]
  patterns=runpy.run_path(str(root/'scripts/plan-site-validation.py'))['ATLAS_CHECKOUT'].splitlines()
  manifest=json.loads((root/'numerical-methods-atlas/agent/manifest.json').read_text())
  urls=[url for key in ['start','registries','task_profiles','executable_kits'] for url in manifest[key].values()]
  for skill in json.loads((root/'numerical-methods-atlas/skills/index.json').read_text())['skills']:
   urls.extend(skill[key] for key in ['page','skill','manifest','archive'])
  paths=['llms.txt','assets/home/owl-engraving.png']
  for url in urls:
   path=urlsplit(url).path.lstrip('/');paths.append(path+'index.html' if path.endswith('/') else path)
  for path in paths:
   with self.subTest(path=path):
    self.assertTrue(any(path.startswith(p.lstrip('/')) if p.endswith('/') else fnmatch.fnmatchcase('/'+path,p) for p in patterns),path)
