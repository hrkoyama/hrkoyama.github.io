#!/usr/bin/env python3
"""Remote-only verification of every active published genre asset, in memory."""
from concurrent.futures import ThreadPoolExecutor
import gzip
import hashlib
import json
import os
from pathlib import Path
import re
import time
import urllib.request


def main():
    assert os.environ.get('GITHUB_ACTIONS') == 'true'
    started=time.monotonic()
    manifest=json.loads(Path('search/genres/manifest.json').read_text())
    seen=set();total=0;pending=[]
    def descriptors(value):
        if isinstance(value,dict):
            if {'url','gzip','sha256','bytes','gzip_bytes'}<=value.keys():
                if value['url'] not in seen:seen.add(value['url']);pending.append(value)
            else:
                for child in value.values():descriptors(child)
        elif isinstance(value,list):
            for child in value:descriptors(child)
    def fetch(asset):
        path=asset['url']
        assert re.fullmatch(r'/search/genres/[a-z-]+/[a-z]+\.[a-f0-9]{64}\.json',path)
        assert path.endswith('.'+asset['sha256']+'.json') and asset['gzip']==path+'.gz'
        assert 0<asset['bytes']<=24*1024*1024 and 0<asset['gzip_bytes']<=asset['bytes']+128
        with urllib.request.urlopen('https://hrkoyama.github.io'+asset['gzip'],timeout=30)as response:
            raw=response.read(asset['gzip_bytes']+1)
        assert len(raw)==asset['gzip_bytes'],path+' gzip size'
        data=gzip.decompress(raw)
        assert len(data)==asset['bytes'] and hashlib.sha256(data).hexdigest()==asset['sha256'],path+' digest'
        value=json.loads(data);assert value['format']=='genre-search-v2'
        return len(raw),value
    descriptors(manifest)
    with ThreadPoolExecutor(max_workers=4)as pool:
        while pending:
            batch=pending[:];pending.clear()
            for size,value in pool.map(fetch,batch):total+=size;descriptors(value)
    result={'passed':True,'assets':len(seen),'encoded_bytes':total,'seconds':round(time.monotonic()-started,3)}
    output=Path('test-results/search-quality-build');output.mkdir(parents=True,exist_ok=True)
    (output/'public-assets.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result))


if __name__=='__main__':main()
