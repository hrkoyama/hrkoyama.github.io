#!/usr/bin/env python3
"""Select CI from a complete Git tree diff, not a truncated compare API."""
from pathlib import Path
import json
import os
import re
import subprocess
from site_validation_scope import classify,pipeline_metadata_only

POLICY_CHECKOUT = '''/hpci-policy/
/scripts/*.py
/scripts/*.mjs
/frontend/search/
/catalog/search-genres.json
/catalog/atlas-methods.json
/site.css
/site.js
/favicon.svg
/sitemap.xml
/search/*.mjs
/search/*.js
/search/*.css
/search/index.html
/search/asset-manifest.json
/search/genres/manifest.json
/search/genres/hpci/
/search/genres/*/overview.*
/numerical-methods-atlas/home-search.js
/numerical-methods-atlas/home-overview.js
/package.json
/package-lock.json
/playwright.genre-search.config.mjs'''


def git(*args):
    return subprocess.check_output(['git',*args],text=True).strip()


def main():
    event=json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_text())
    base=event.get('pull_request',{}).get('base',{}).get('sha') or event.get('before','')
    if not re.fullmatch('[a-f0-9]{40}',base) or base=='0'*40:
        subprocess.run(['git','fetch','--no-tags','--depth=1','origin','main'],check=True)
        base=git('rev-parse','FETCH_HEAD')
    elif subprocess.run(['git','cat-file','-e',base+'^{commit}'],capture_output=True).returncode:
        subprocess.run(['git','fetch','--no-tags','--depth=1','origin',base],check=True)
    paths=git('diff','--name-only','--no-renames',base,'HEAD','--').splitlines()
    scope=classify(paths)
    if 'catalog/site-build-pipeline.json' in paths:
        try:
            if not pipeline_metadata_only(git('show',base+':catalog/site-build-pipeline.json'),git('show','HEAD:catalog/site-build-pipeline.json')):scope='full'
        except subprocess.CalledProcessError:scope='full'
    modes=git('diff','--raw','--no-renames',base,'HEAD','--').splitlines()
    if any(any(mode not in {'000000','100644'}for mode in line.split('\t',1)[0].lstrip(':').split()[:2])for line in modes):scope='full'
    checkout=POLICY_CHECKOUT if scope=='policy' else '/*'
    with Path(os.environ['GITHUB_OUTPUT']).open('a') as output:
        output.write('scope='+scope+'\nbase='+base+'\ncheckout<<CHECKOUT_PATHS\n'+checkout+'\nCHECKOUT_PATHS\n')
    print(json.dumps({'scope':scope,'base':base,'changed_files':len(paths),'complete_git_diff':True}))


if __name__=='__main__':main()
