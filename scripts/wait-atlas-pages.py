#!/usr/bin/env python3
"""Wait for successful Pages deployment of the exact trusted scope-plan SHA."""
import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import time

from atlas_depth_scope import Client, REPOSITORY, SHA, ScopeError, require

PAGES_NAME = 'pages build and deployment'
PAGES_PATH = 'dynamic/pages/pages-build-deployment'


def trusted_run(run, target):
    require(isinstance(run, dict), 'invalid-pages-run')
    require(run.get('name') == PAGES_NAME and run.get('path') == PAGES_PATH,
            'untrusted-pages-workflow')
    require(run.get('repository', {}).get('full_name') == REPOSITORY and
            run.get('head_repository', {}).get('full_name') == REPOSITORY,
            'untrusted-pages-repository')
    require(run.get('head_sha') == target and run.get('head_branch') == 'main' and
            run.get('event') == 'dynamic', 'pages-commit-or-event-mismatch')
    require(type(run.get('id')) is int and run['id'] > 0 and
            type(run.get('run_attempt')) is int and run['run_attempt'] > 0,
            'invalid-pages-run-identity')


def pages_state(client, target):
    value = client.get('/actions/runs?head_sha='+target+'&event=dynamic&per_page=100')
    rows = value.get('workflow_runs')
    require(isinstance(rows, list) and type(value.get('total_count')) is int and
            value['total_count'] == len(rows) < 100, 'incomplete-pages-history')
    matches = [r for r in rows if isinstance(r, dict) and
               (r.get('name') == PAGES_NAME or r.get('path') == PAGES_PATH)]
    if not matches:
        return {'ready': False, 'reason': 'pages-run-not-created'}
    for run in matches:
        trusted_run(run, target)
    # A newer failed or pending deployment must never reuse an older success.
    run = max(matches, key=lambda r: (r['id'], r['run_attempt']))
    if run.get('status') != 'completed':
        require(run.get('status') in {'queued','in_progress','waiting','pending','requested'},
                'unknown-pages-run-state')
        return {'ready': False, 'reason': 'pages-deployment-running', 'run_id': run['id']}
    require(run.get('conclusion') == 'success', 'pages-deployment-unsuccessful')
    fresh = client.get('/actions/runs/'+str(run['id']))
    trusted_run(fresh, target)
    require((fresh['id'], fresh['run_attempt']) == (run['id'], run['run_attempt']) and
            fresh.get('status') == 'completed' and fresh.get('conclusion') == 'success',
            'pages-run-changed-during-check')
    value = client.get(f"/actions/runs/{run['id']}/attempts/{run['run_attempt']}/jobs?per_page=100")
    jobs = value.get('jobs')
    require(isinstance(jobs, list) and type(value.get('total_count')) is int and
            value['total_count'] == len(jobs) < 100, 'incomplete-pages-jobs')
    checked = []
    for name in ['build', 'deploy']:
        selected = [j for j in jobs if isinstance(j, dict) and j.get('name') == name]
        require(len(selected) == 1, 'missing-or-ambiguous-pages-'+name)
        job = selected[0]
        require(job.get('run_id') == run['id'] and job.get('head_sha') == target and
                job.get('status') == 'completed' and job.get('conclusion') == 'success',
                'pages-'+name+'-not-successful')
        checked.append({'name': name, 'id': job['id'], 'completed_at': job.get('completed_at')})
    return {'ready': True, 'reason': 'exact-commit-pages-deployed',
            'run_id': run['id'], 'attempt': run['run_attempt'], 'jobs': checked}


def wait_for_pages(client, target, report, save, *, seconds=1200, interval=15,
                   clock=time.monotonic, sleep=time.sleep):
    require(isinstance(target, str) and SHA.fullmatch(target), 'invalid-pages-target')
    start = clock()
    while True:
        require(clock()-start < seconds, 'pages-deployment-wait-expired')
        state = pages_state(client, target)
        report.update(state)
        report.setdefault('observations', []).append({**state, 'elapsed_seconds': round(clock()-start, 3)})
        save(report)
        if state['ready']:
            return report
        sleep(min(interval, max(0, seconds-(clock()-start))))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--target-sha', required=True)
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    report = {'schema_version': 1, 'ready': False, 'target_sha': args.target_sha,
              'numerical_execution': False, 'wait_limit_seconds': 1200,
              'started_at': datetime.now(timezone.utc).isoformat()}
    def save(value):
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(json.dumps(value, indent=2)+'\n')
    try:
        require(os.environ.get('GITHUB_REPOSITORY') == REPOSITORY and
                os.environ.get('GITHUB_REF') == 'refs/heads/main', 'untrusted-pages-gate-context')
        client = Client(os.environ.get('GITHUB_TOKEN', ''))
        # Only this read-only publication gate has a 20-minute API wait. The
        # existing per-response/total byte caps, TLS and redirect guards remain.
        client.deadline = time.monotonic()+1200
        wait_for_pages(client, args.target_sha, report, save)
    except Exception as error:
        report.update(ready=False, reason=str(error) if isinstance(error, ScopeError)
                      else 'invalid-pages-api-response')
    report['finished_at'] = datetime.now(timezone.utc).isoformat()
    save(report)
    print(json.dumps({k: v for k, v in report.items() if k != 'observations'}))
    return 0 if report['ready'] else 1


if __name__ == '__main__':
    raise SystemExit(main())
