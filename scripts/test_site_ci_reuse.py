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
