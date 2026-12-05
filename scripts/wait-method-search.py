#!/usr/bin/env python3
"""Bind an explicit, small method-audit batch to the reviewed HR publication."""
import datetime,gzip,hashlib,json,os,pathlib,time,urllib.request
ROOT=pathlib.Path(__file__).resolve().parents[1]
FILES=['search/index.html','search/search.js','search/partitioned-index.mjs',
       'search/method-query-names.mjs','search/atlas-method-routes.json','search/method-routes.json']
def main():
    batch=int(os.environ['ATLAS_METHOD_BATCH'])
    if not 0<=batch<16:raise ValueError('Invalid audit batch')
    expected={p:hashlib.sha256((ROOT/p).read_bytes()).hexdigest() for p in FILES}
    deadline=time.monotonic()+360;attempts=0
    while True:
        attempts+=1;rows=[]
        try:
            for path,digest in expected.items():
                request=urllib.request.Request('https://hrkoyama.github.io/'+path,headers={'User-Agent':'Atlas-method-search-audit','Accept-Encoding':'gzip','Cache-Control':'no-cache'})
                with urllib.request.urlopen(request,timeout=30) as response:
                    raw=response.read((ROOT/path).stat().st_size+1000000)
                    if response.headers.get('Content-Encoding')=='gzip':raw=gzip.decompress(raw)
                actual=hashlib.sha256(raw).hexdigest();rows.append({'path':path,'sha256':actual,'passed':actual==digest})
            if all(row['passed'] for row in rows):break
        except OSError as error:rows.append({'passed':False,'error':type(error).__name__})
        if time.monotonic()>=deadline:raise RuntimeError('Expected HR publication not reached: '+json.dumps(rows))
        print('Waiting for reviewed method-search assets, attempt',attempts,flush=True);time.sleep(10)
    output=ROOT/'test-results/method-search-audit'/str(batch);output.mkdir(parents=True,exist_ok=True)
    (output/'public-version-check.json').write_text(json.dumps({'passed':True,'checked_at_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'attempts':attempts,'origin':'https://hrkoyama.github.io','files':rows},indent=2)+'\n')
if __name__=='__main__':main()
