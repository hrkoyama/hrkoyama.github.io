#!/usr/bin/env python3
"""Check active genre data and runtime receipts without historical-corpus scans."""
from pathlib import Path
import argparse
import hashlib
import json
import re
import time
from genre_search import check


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    started=time.perf_counter()
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--scope',action='append')
    args=parser.parse_args();root=Path(__file__).resolve().parents[1]
    result=check(root,args.scope)
    manifest=json.loads((root/'search/asset-manifest.json').read_text())
    for row in manifest['modules']:
        for name,expected in [(row['source'],row['source_sha256']),(row['output'],row['sha256']),*row['dependencies'].items()]:
            if name.startswith('/') or '..' in Path(name).parts or digest(root/name)!=expected:
                raise ValueError('Stale search runtime asset: '+name)
    for row in manifest.get('data_modules',[]):
        if digest(root/row['source'])!=row['source_sha256'] or digest(root/row['output'])!=row['sha256']:
            raise ValueError('Stale search identity data')
    if args.scope and 'atlas' in args.scope:
        runtime=json.loads((root/'numerical-methods-atlas/runtime-asset-manifest.json').read_text())
        for row in runtime['modules']:
            for name,expected in [(row['source'],row['source_sha256']),(row['output'],row['sha256']),*row['dependencies'].items()]:
                if digest(root/name)!=expected:raise ValueError('Stale Atlas runtime asset: '+name)
        for name,expected in runtime['data_sources'].items():
            if digest(root/name)!=expected:raise ValueError('Stale Atlas runtime data: '+name)
        if digest(root/runtime['generated_data']['url'].lstrip('/'))!=runtime['generated_data']['sha256']:
            raise ValueError('Stale Atlas generated runtime data')
    html=(root/'search/index.html').read_text()
    if not re.search(r'data-search-index="/search/genres/manifest.json"',html):
        raise ValueError('Search page is not bound to the genre manifest')
    result.update(runtime_modules=len(manifest['modules']),seconds=round(time.perf_counter()-started,3))
    print(json.dumps(result))


if __name__=='__main__':main()
