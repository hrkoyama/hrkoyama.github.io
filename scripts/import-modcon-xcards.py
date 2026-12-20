#!/usr/bin/env python3
"""Verify the native bundle; --apply imports it to an explicitly local Registry.

Default is read-only. The scientific payloads are links, not part of this archive.
The output receipt distinguishes stable card IDs from Registry-assigned UUIDs.
"""
import argparse, hashlib, json, re, tarfile
from pathlib import Path, PurePosixPath
from urllib.parse import urlsplit, urljoin
from urllib.request import Request, urlopen

def local_url(value):
    url=urlsplit(value)
    if url.scheme!='http' or url.hostname not in {'localhost','127.0.0.1','::1'} or url.username or url.password or url.query or url.fragment or url.path not in {'','/'}:
        raise ValueError('Use a loopback HTTP origin for this local demonstration')
    return value.rstrip('/')

def documents(bundle):
    with tarfile.open(bundle,'r:gz')as archive:
        names=archive.getnames()
        if len(names)!=len(set(names))or len(names)>2000:raise ValueError('Invalid bundle members')
        if sum(row.size for row in archive.getmembers())>128*1024*1024:raise ValueError('Bundle exceeds metadata budget')
        if any(not row.isfile()for row in archive.getmembers()):raise ValueError('Non-regular archive member')
        manifest=json.loads(archive.extractfile('native-manifest.json').read());rows=manifest['cards']
        if manifest['count']!=len(rows)or set(names)!={'native-manifest.json',*[row['path']for row in rows]}:raise ValueError('Bundle inventory differs')
        result=[];ids=set()
        for row in rows:
            path=PurePosixPath(row['path'])
            if path.is_absolute()or '..'in path.parts or path.suffix!='.md':raise ValueError('Unsafe card path')
            raw=archive.extractfile(row['path']).read()
            if len(raw)!=row['bytes']or hashlib.sha256(raw).hexdigest()!=row['sha256']:raise ValueError('Card digest differs')
            match=re.fullmatch(rb'---\n(.*?)\n---\n\n(.*)',raw,re.S)
            if not match:raise ValueError('Missing native front matter')
            card=json.loads(match[1])
            if card['id']!=row['id']or card['id']in ids or card['xCard']['card_type']!='data':raise ValueError('Card identity differs')
            if row['registry_type']!='data_card'or row['content_type']!='text/vnd.genesis.data-card+markdown':raise ValueError('Invalid Registry route/MIME')
            ids.add(card['id']);result.append((row,raw))
        return result

def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('bundle',type=Path);parser.add_argument('--registry-url',default='http://localhost:18100');parser.add_argument('--actor',default='nan-local-demo');parser.add_argument('--apply',action='store_true');parser.add_argument('--receipt',type=Path);args=parser.parse_args()
    origin=local_url(args.registry_url);cards=documents(args.bundle)
    if not args.apply:print(json.dumps({'verified_documents':len(cards),'writes':0,'mode':'dry-run'}));return
    if not args.receipt:parser.error('--apply requires --receipt to retain Registry identities')
    if args.receipt.exists():parser.error('Choose a new receipt path; existing receipts are preserved')
    args.receipt.parent.mkdir(parents=True,exist_ok=True)
    with args.receipt.open('x')as receipt:
        for row,raw in cards:
            headers={'Content-Type':row['content_type'],'x-amsc-user':args.actor,'Idempotency-Key':'nan-'+row['sha256']}
            with urlopen(Request(origin+'/api/current/registry/data_card',data=raw,headers=headers,method='POST'),timeout=60)as response:
                status=response.status;metadata=json.load(response);location=urljoin(origin,response.headers['Location'])
            if status not in {200,201}or urlsplit(location).netloc!=urlsplit(origin).netloc:raise ValueError('Unexpected Registry response')
            # Flush the assigned UUID before read-back so a failed read still leaves
            # the operation key and identity available for inspection/retry.
            receipt.write(json.dumps({'card_id':row['id'],'registry_id':metadata['id'],'location':location,'sha256':row['sha256'],'idempotency_key':headers['Idempotency-Key'],'status':status})+'\n');receipt.flush()
            with urlopen(Request(location,headers={'x-amsc-user':args.actor}),timeout=60)as response:
                if response.read(len(raw)+1)!=raw:raise ValueError('Registry read-back differs')
    print(json.dumps({'verified_documents':len(cards),'mode':'local-import','receipt':str(args.receipt)}))

if __name__=='__main__':main()
