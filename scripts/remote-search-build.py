#!/usr/bin/env python3
"""Generate and checkpoint search data on an explicitly requested remote candidate.

No generated patch or corpus needs to be downloaded to the development Mac.
The parent source commit and exact output tree are recorded before committing.
"""
import datetime
import json
import os
from pathlib import Path
import subprocess
import time
from site_validation_scope import classify, pipeline_metadata_only
from site_generation_scope import scoped_commands


def git(*args):
    return subprocess.check_output(['git', *args], text=True).strip()


def main():
    assert os.environ.get('GITHUB_ACTIONS') == 'true', 'Remote execution only'
    assert os.environ.get('GITHUB_REPOSITORY') == 'hrkoyama/hrkoyama.github.io'
    branch = os.environ['GITHUB_REF_NAME']
    assert branch.startswith('codex/') and git('status', '--porcelain') == ''
    output = Path('test-results/search-quality-build'); output.mkdir(parents=True, exist_ok=True)
    record = {'passed': False, 'source_commit': git('rev-parse', 'HEAD'),
              'input_tree': git('rev-parse', 'HEAD^{tree}'),
              'started_at_utc': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'stages': []}
    started = time.monotonic()
    subprocess.run(['git','fetch','--no-tags','--depth=1','origin','main'],check=True)
    baseline=git('rev-parse','FETCH_HEAD')
    paths=git('diff','--name-only','--no-renames',baseline,'HEAD','--').splitlines()
    scope=classify(paths)
    pipeline_safe=True
    if 'catalog/site-build-pipeline.json' in paths:
        pipeline_safe=pipeline_metadata_only(git('show',baseline+':catalog/site-build-pipeline.json'),
                                             git('show','HEAD:catalog/site-build-pipeline.json'))
        if not pipeline_safe:scope='full'
    abnormal=[line for line in git('diff','--raw','--no-renames',baseline,'HEAD','--').splitlines()
              if any(mode not in {'000000','100644'} for mode in line.split('\t',1)[0].lstrip(':').split()[:2])]
    if abnormal:scope='full'
    print(json.dumps({'scope':scope,'changed_paths':len(paths),'pipeline_metadata_only':pipeline_safe,
                      'nonregular_changes':abnormal[:3]}),flush=True)
    assert scope != 'full', ('Unrelated/scientific changes require the full-site generation workflow: '+
                            ', '.join(p for p in paths if classify([p])=='full')[:1000])
    if not Path('search/genres/manifest.json').exists():scope='search'
    record.update(baseline=baseline,scope=scope)
    commands = scoped_commands('python3',scope)
    try:
        with (output/'prepare.log').open('w') as log:
            for command in commands:
                tick = time.monotonic()
                subprocess.run(command, check=True, stdout=log, stderr=subprocess.STDOUT)
                record['stages'].append({'command': command, 'seconds': round(time.monotonic()-tick, 3)})
        allowed = ['hpci-policy/index.html', 'hpci-policy/comparison-data.csv', 'hpci-policy/history.html',
                   'search/genres', 'search/asset-manifest.json', 'search/index.html',
                   'search/search.js', 'search/genre-index.mjs', 'search/method-query-names.mjs',
                   'numerical-methods-atlas/home-search.js', 'numerical-methods-atlas/home-overview.js',
                   'numerical-methods-atlas/app.js', 'numerical-methods-atlas/index.html',
                   'numerical-methods-atlas/runtime-asset-manifest.json']
        changed = git('diff', '--name-only').splitlines()
        assert all(p in allowed or p.startswith('search/genres/') for p in changed), changed
        for path in allowed:
            if Path(path).exists(): subprocess.run(['git', 'add', '--', path], check=True)
        record.update(output_tree=git('write-tree'), changed_paths=git('diff', '--cached', '--name-only').splitlines())
        assert all(not p.startswith('code/') and not p.endswith('.zip') for p in record['changed_paths'])
        subprocess.run(['git', 'config', 'user.name', 'github-actions[bot]'], check=True)
        subprocess.run(['git', 'config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com'], check=True)
        subprocess.run(['git', 'commit', '-m', 'Build isolated genre search indexes from reviewed sources [skip ci]'], check=True)
        record['generated_commit'] = git('rev-parse', 'HEAD')
        subprocess.run(['git', 'push', 'origin', 'HEAD:refs/heads/'+branch], check=True)
        record['passed'] = True
    finally:
        record.update(seconds=round(time.monotonic()-started, 3),
                      completed_at_utc=datetime.datetime.now(datetime.timezone.utc).isoformat())
        (output/'generation.json').write_text(json.dumps(record, indent=2)+'\n')
        print(json.dumps({k:v for k,v in record.items() if k != 'changed_paths'}))


if __name__ == '__main__': main()
