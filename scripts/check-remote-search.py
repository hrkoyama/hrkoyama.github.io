#!/usr/bin/env python3
"""Validate an immutable CI checkout without copying/rebuilding full corpora."""
import argparse
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import sys
import time


def main():
    assert os.environ.get('GITHUB_ACTIONS')=='true'
    assert os.environ.get('GITHUB_REPOSITORY')=='hrkoyama/hrkoyama.github.io'
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--scope',choices=['policy','search'],required=True)
    args=parser.parse_args();started=time.monotonic()
    assert not subprocess.check_output(['git','status','--porcelain']), 'CI input must be clean'
    # A partial clone can contain the baseline tree without this old blob.
    # Materialize only the named metadata before entering the no-lazy-fetch
    # staged transaction; missing metadata must never start a full rebuild.
    subprocess.run(['git','show',os.environ['SITE_VALIDATION_BASE_SHA']+':catalog/site-build-pipeline.json'],
                   check=True,stdout=subprocess.DEVNULL)
    spec=importlib.util.spec_from_file_location('remote_staged_inputs','scripts/prepare-indexes.py')
    module=importlib.util.module_from_spec(spec);sys.modules[spec.name]=module;spec.loader.exec_module(module)
    from site_generation_scope import generation_scope
    repository=module.Repository();tree=repository.git('write-tree').decode().strip()
    decision,inputs=generation_scope(repository,tree,repository.entries(tree),os.environ['SITE_VALIDATION_BASE_SHA'])
    print(json.dumps({'planned_scope':args.scope,'staged_scope':decision,'source_inputs':len(inputs)}),flush=True)
    assert decision==args.scope, 'Complete staged scope disagrees with the CI plan'
    commands=[['node','scripts/build-policy.mjs'],['node','scripts/build-history.mjs'],
              ['python3','-B','-c','from pathlib import Path;import sys;sys.path.insert(0,"scripts");from search_assets import build_search_assets;build_search_assets(Path.cwd())'],
              ['git','diff','--exit-code','--'],
              ['python3','-B','scripts/check-search-update.py',*(['--scope','hpci'] if args.scope=='policy' else [])]]
    if args.scope=='search':commands.append(['node','scripts/remote-genre-verify.mjs'])
    stages=[]
    for command in commands:
        tick=time.monotonic();subprocess.run(command,check=True)
        stages.append({'command':command[:3],'seconds':round(time.monotonic()-tick,3)})
    print(json.dumps({'passed':True,'scope':args.scope,'seconds':round(time.monotonic()-started,3),'stages':stages}))


if __name__=='__main__':main()
