#!/usr/bin/env python3
"""Generate and checkpoint search data on an explicitly requested remote candidate.

No generated patch or corpus needs to be downloaded to the development Mac.
The parent source commit and exact output tree are recorded before committing.
"""
import datetime
import gzip
import hashlib
import json
import os
from pathlib import Path
import subprocess
import time
from site_validation_scope import classify, pipeline_metadata_only, regular_diff_row
from site_generation_scope import scoped_commands


def git(*args):
    return subprocess.check_output(['git', *args], text=True).strip()



def generation_commands(scope, full_requested=False, event=''):
    """Full metadata generation requires an explicit manual candidate request."""
    if scope == 'full':
        assert full_requested and event == 'workflow_dispatch', 'Full generation requires explicit manual opt-in'
        return [['python3', 'scripts/check-atlas-identities.py'],
                ['python3', 'scripts/prepare-indexes.py', '--full'],
                ['python3', 'scripts/check-atlas-index-receipt.py', '--write'],
                ['python3', 'scripts/build-atlas-xcards.py']]
    return scoped_commands('python3', scope)


def full_generated_path(path):
    # Scientific distributions and authored generator/catalog sources are inputs.
    # Only derived public pages, indexes and the generated release registry leave
    # the full pipeline. All changed paths, including staged outputs, are checked.
    parts = Path(path).parts
    if not parts or Path(path).is_absolute() or any(p.startswith('.') or p == '..' for p in parts):
        return False
    if path in {'numerical-methods-atlas/xcard/catalog/nan-modcon-xcards.zip',
                'numerical-methods-atlas/xcard/cards/genesis_datacard_nan_atlas_agent_resource_catalog.yaml', 'llms.txt', 'sitemap.xml', 'index.html', 'guide/index.json',
                'guide/packs/all.md', 'guide/packs/numerical.md', 'guide/packs/thermal.md'}:
        return True
    return (path.startswith(('numerical-methods-atlas/', 'search/', 'hpci-policy/'))
            and Path(path).suffix in {'.html','.json','.md','.js','.mjs','.txt','.xml','.gz'})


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
              if not regular_diff_row(line)]
    if abnormal:scope='full'
    print(json.dumps({'scope':scope,'changed_paths':len(paths),'pipeline_metadata_only':pipeline_safe,
                      'nonregular_changes':abnormal[:3]}),flush=True)
    full_requested = os.environ.get('ATLAS_FULL_GENERATION') == 'true'
    assert not abnormal, 'Full generation does not authorize nonregular input changes'
    if full_requested: scope='full'
    if not Path('search/genres/manifest.json').exists():scope='search'
    record.update(baseline=baseline,scope=scope)
    commands = generation_commands(scope, full_requested, os.environ.get('GITHUB_EVENT_NAME',''))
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
        changed = sorted(set(git('diff', 'HEAD', '--name-only').splitlines()
                             + git('ls-files', '--others', '--exclude-standard').splitlines()))
        if scope == 'full':
            rejected = [p for p in changed if not full_generated_path(p)]
            record.update(rejected_output_count=len(rejected), rejected_output_paths=rejected[:20])
            assert not rejected, 'Unapproved generated paths: ' + ', '.join(rejected[:8])
            allowed = changed
        else:
            rejected = [p for p in changed if not (p in allowed or p.startswith('search/genres/'))]
            assert not rejected, 'Unapproved generated paths: ' + ', '.join(rejected[:8])
        staged = [p for p in allowed if Path(p).exists()]
        if staged: subprocess.run(['git', 'add', '--', *staged], check=True)
        record.update(output_tree=git('write-tree'), changed_paths=git('diff', '--cached', '--name-only').splitlines())
        # Keep a source-bound recovery patch without copying the full checkout.
        patch_path = output/'generated.patch.gz'
        patch_hash, patch_bytes = hashlib.sha256(), 0
        process = subprocess.Popen(['git', 'diff', '--cached', '--binary'], stdout=subprocess.PIPE)
        try:
            with patch_path.open('wb') as raw_file:
                with gzip.GzipFile(filename='', mode='wb', fileobj=raw_file, mtime=0) as compressed:
                    while chunk := process.stdout.read(262144):
                        patch_bytes += len(chunk)
                        assert patch_bytes <= 512*1024*1024, 'Generated patch exceeds recovery budget'
                        patch_hash.update(chunk); compressed.write(chunk)
            assert process.wait() == 0, 'Cannot retain generated patch'
        finally:
            process.stdout.close()
            if process.poll() is None: process.kill(); process.wait()
        record['generated_patch'] = {'file':patch_path.name, 'raw_bytes':patch_bytes,
                                     'raw_sha256':patch_hash.hexdigest(),
                                     'gzip_bytes':patch_path.stat().st_size,
                                     'gzip_sha256':hashlib.sha256(patch_path.read_bytes()).hexdigest()}
        assert all(not p.startswith('code/') and (not p.endswith('.zip') or p == 'numerical-methods-atlas/xcard/catalog/nan-modcon-xcards.zip') for p in record['changed_paths'])
        subprocess.run(['git', 'config', 'user.name', 'github-actions[bot]'], check=True)
        subprocess.run(['git', 'config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com'], check=True)
        message = ('Build complete public metadata from reviewed frozen releases' if scope == 'full' else 'Build isolated genre search indexes from reviewed sources') + ' [skip ci]'
        subprocess.run(['git', 'commit', '-m', message], check=True)
        record['generated_commit'] = git('rev-parse', 'HEAD')
        subprocess.run(['git', 'push', 'origin', 'HEAD:refs/heads/'+branch], check=True)
        record['passed'] = True
    finally:
        record.update(seconds=round(time.monotonic()-started, 3),
                      completed_at_utc=datetime.datetime.now(datetime.timezone.utc).isoformat())
        (output/'generation.json').write_text(json.dumps(record, indent=2)+'\n')
        print(json.dumps({k:v for k,v in record.items() if k != 'changed_paths'}))


if __name__ == '__main__': main()
