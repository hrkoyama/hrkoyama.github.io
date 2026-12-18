#!/usr/bin/env python3
"""Select CI from a complete Git tree diff, not a truncated compare API."""
from pathlib import Path
import json
import os
import re
import subprocess
from site_validation_scope import classify_ci as classify,pipeline_metadata_only,regular_diff_row,atlas_workflow_coordination_only
from site_ci_reuse import find_reusable

POLICY_CHECKOUT = '''/hpci-policy/
/scripts/*.py
/scripts/*.mjs
/scripts/atlas-interface-labels.json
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


ATLAS_CHECKOUT = '''/scripts/
/frontend/
/catalog/
/numerical-methods-atlas/*.css
/numerical-methods-atlas/**/*.css
/numerical-methods-atlas/*.json
/numerical-methods-atlas/*.js
/numerical-methods-atlas/*.mjs
/numerical-methods-atlas/**/*.json
/numerical-methods-atlas/**/*.js
/numerical-methods-atlas/**/*.mjs
/numerical-methods-atlas/**/*.html
/numerical-methods-atlas/xcard/
/numerical-methods-atlas/agent/
/numerical-methods-atlas/skills/
/numerical-methods-atlas/llms.txt
/llms.txt
/search/*.json
/search/*.mjs
/search/*.js
/search/*.css
/search/index.html
/search/details/
/search/genres/atlas/
/search/genres/manifest.json
/search/genres/*/overview.*
/.github/workflows/
/performance/
/site.css
/site.js
/favicon.svg
/assets/home/owl-engraving.png
/styles/
/sitemap.xml
/index.html
/using/
/rights/
/package.json
/package-lock.json
/playwright*.mjs
/browser/
/docs/*.md'''

def git(*args):
    return subprocess.check_output(['git',*args],text=True).strip()


def main():
    event=json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_text())
    base=event.get('pull_request',{}).get('base',{}).get('sha') or event.get('before','')
    # An unsuccessful intermediate candidate must not hide earlier unvalidated changes.
    if os.environ.get('GITHUB_EVENT_NAME')=='push' and os.environ.get('GITHUB_REF','').startswith('refs/heads/codex/'):
        subprocess.run(['git','fetch','--no-tags','--depth=1','origin','main'],check=True)
        base=git('rev-parse','FETCH_HEAD')
    if not re.fullmatch('[a-f0-9]{40}',base) or base=='0'*40:
        subprocess.run(['git','fetch','--no-tags','--depth=1','origin','main'],check=True)
        base=git('rev-parse','FETCH_HEAD')
    elif subprocess.run(['git','cat-file','-e',base+'^{commit}'],capture_output=True).returncode:
        subprocess.run(['git','fetch','--no-tags','--depth=1','origin',base],check=True)
    paths=git('diff','--name-only','--no-renames',base,'HEAD','--').splitlines()
    scope=classify(paths)
    workflow='.github/workflows/atlas-depth-linux.yml'
    if workflow in paths:
        try:
            if not atlas_workflow_coordination_only(git('show',base+':'+workflow),git('show','HEAD:'+workflow)):scope='full'
        except subprocess.CalledProcessError:scope='full'
    if 'catalog/site-build-pipeline.json' in paths:
        try:
            if not pipeline_metadata_only(git('show',base+':catalog/site-build-pipeline.json'),git('show','HEAD:catalog/site-build-pipeline.json')):scope='full'
        except subprocess.CalledProcessError:scope='full'
    modes=git('diff','--raw','--no-renames',base,'HEAD','--').splitlines()
    if not all(regular_diff_row(line) for line in modes):scope='full'
    checkout=POLICY_CHECKOUT if scope=='policy' else ATLAS_CHECKOUT if scope=='atlas' else '/*'
    legacy=scope=='atlas' and any(p in {'scripts/general-query-assertions.mjs','scripts/method-query-assertions.mjs','scripts/partitioned-search.test.mjs','scripts/fixtures/legacy-query-source.mjs','scripts/fixtures/legacy-atlas-query-2026-12-18.json.gz'} for p in paths)
    logic_checkout=checkout+('\n/search/terms/' if legacy else '')
    reuse=find_reusable()
    rebuild=scope=='full' or any(p.startswith('frontend/search/') or p in {'scripts/build-search.py','scripts/genre_search.py','scripts/public_search_documents.py','scripts/export-atlas-genre.mjs','catalog/search-genres.json','package-lock.json'} for p in paths)
    with Path(os.environ['GITHUB_OUTPUT']).open('a') as output:
        output.write('legacy='+('true' if legacy else 'false')+'\nlogic_checkout<<LOGIC_PATHS\n'+logic_checkout+'\nLOGIC_PATHS\n')
        output.write('rebuild='+('true' if rebuild else 'false')+'\n')
        output.write('reuse='+('true' if reuse else 'false')+'\nreuse_url='+reuse+'\n')
        output.write('scope='+scope+'\nbase='+base+'\ncheckout<<CHECKOUT_PATHS\n'+checkout+'\nCHECKOUT_PATHS\n')
    print(json.dumps({'scope':scope,'base':base,'changed_files':len(paths),'complete_git_diff':True}))


if __name__=='__main__':main()
