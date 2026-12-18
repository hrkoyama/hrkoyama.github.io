"""Reuse an actual successful push check for the exact immutable SHA, within 6h.

Same SHA binds all inputs, generators, schemas, workflow and dependency lockfiles.
Only this repository, workflow, trusted codex/main push refs and actual check steps qualify.
API trouble or incomplete evidence runs the checks normally.
"""
from datetime import datetime, timezone, timedelta
import json, os, urllib.request
REPO='hrkoyama/hrkoyama.github.io'
REQUIRED={'check':'Check scoped freshness or rebuild the full site','logic':'Check browser-local research and search logic','browser-smoke':'Check genre search, loading failures and transfer bounds'}
def eligible(run,sha,now):
    try:
        age=now-datetime.fromisoformat(run['updated_at'].replace('Z','+00:00'))
        return (run['head_sha']==sha and run['event']=='push' and run['status']=='completed' and run['conclusion']=='success'
                and run['path']=='.github/workflows/site-checks.yml'
                and run['head_repository']['full_name']==REPO
                and (run['head_branch']=='main' or run['head_branch'].startswith('codex/'))
                and timedelta(0)<=age<=timedelta(hours=6))
    except (KeyError,TypeError,ValueError):return False

def actual_checks(jobs):
    for name,step in REQUIRED.items():
        matching=[j for j in jobs if j.get('name')==name]
        if len(matching)!=1 or matching[0].get('conclusion')!='success':return False
        if not any(s.get('name')==step and s.get('conclusion')=='success' for s in matching[0].get('steps',[])):return False
    return True

def find_reusable():
    if os.environ.get('GITHUB_REPOSITORY')!=REPO or os.environ.get('GITHUB_EVENT_NAME')!='push':return ''
    sha=os.environ['GITHUB_SHA'];token=os.environ.get('GH_TOKEN','')
    def get(path):
        request=urllib.request.Request('https://api.github.com/repos/'+REPO+path,headers={'Authorization':'Bearer '+token,'Accept':'application/vnd.github+json'})
        with urllib.request.urlopen(request,timeout=15) as response:return json.load(response)
    try:
        runs=get('/actions/workflows/site-checks.yml/runs?head_sha='+sha+'&status=success&event=push&per_page=20')['workflow_runs']
        for run in runs:
            if str(run['id'])==os.environ.get('GITHUB_RUN_ID'):continue
            if eligible(run,sha,datetime.now(timezone.utc)) and actual_checks(get('/actions/runs/'+str(run['id'])+'/jobs?per_page=100')['jobs']):
                return 'https://github.com/'+REPO+'/actions/runs/'+str(run['id'])
    except (OSError,ValueError,KeyError):pass
    return ''

if __name__=='__main__':
    source=find_reusable()
    if not source:raise SystemExit('Exact-commit successful validation could not be re-verified')
    print('Re-verified immutable successful validation: '+source)
