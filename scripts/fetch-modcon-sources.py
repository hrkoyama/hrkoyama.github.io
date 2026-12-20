#!/usr/bin/env python3
"""Fetch only bounded source layers of the contract-pinned official OCI images.

No Docker daemon, dependency layer, external registry write or model download.
Pinned manifest and layer hashes are verified before reading regular tar members.
"""
import argparse, hashlib, io, json, re, tarfile
from pathlib import Path, PurePosixPath
from urllib.request import Request, urlopen

def fetch(lock, destination):
    destination=Path(destination);destination.mkdir(parents=True,exist_ok=True)
    receipt={'images':{},'compressed_bytes':0,'source_bytes':0}
    for name in ['registry','engine']:
        image=lock[name+'_image'];match=re.fullmatch(r'ghcr.io/(ai-modcon/[a-z-]+)@(sha256:[a-f0-9]{64})',image)
        if not match:raise ValueError('Invalid pinned image')
        repository,digest=match.groups();base='https://ghcr.io/'
        with urlopen(base+'token?service=ghcr.io&scope=repository:'+repository+':pull',timeout=45)as response:
            token=json.loads(response.read(65537))['token']
        def read(path, limit, expected):
            request=Request(base+'v2/'+repository+'/'+path,headers={'Authorization':'Bearer '+token,'Accept':'application/vnd.oci.image.manifest.v1+json','User-Agent':'NaN-xCard-compatibility'})
            with urlopen(request,timeout=60)as response:raw=response.read(limit+1)
            if len(raw)>limit or 'sha256:'+hashlib.sha256(raw).hexdigest()!=expected:raise ValueError('OCI digest/size mismatch')
            return raw
        manifest=json.loads(read('manifests/'+digest,2000000,digest));layers=lock['source_layers'][name]
        for layer in layers:
            if not any(item['digest']==layer['digest']and item['size']==layer['size']for item in manifest['layers']):raise ValueError('Source layer absent from pinned manifest')
            if not 0<layer['size']<5000000:raise ValueError('Source layer too large')
            raw=read('blobs/'+layer['digest'],layer['size'],layer['digest']);receipt['compressed_bytes']+=len(raw)
            with tarfile.open(fileobj=io.BytesIO(raw),mode='r:gz')as archive:
                for member in archive:
                    path=PurePosixPath(member.name)
                    if path.is_absolute()or '..'in path.parts:raise ValueError('Unsafe source path')
                    source=str(path)
                    allowed=(source.startswith('app/src/')or source in {
                        'app/pyproject.toml',
                        'app/vendor/genesis-discovery-engine/src/genesis/card_schema/xcard.schema.json',
                        'app/vendor/data-cards/datacard_schema/src/genesis_datacard/schema/genesis_datacard.yaml'})
                    if not allowed or not member.isfile():continue
                    if member.size>2000000:raise ValueError('Source file too large')
                    receipt['source_bytes']+=member.size
                    if receipt['source_bytes']>15000000:raise ValueError('Source budget exceeded')
                    data=archive.extractfile(member).read();target=destination/name/source
                    target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(data)
        receipt['images'][name]=image
    (destination/'source-receipt.json').write_text(json.dumps(receipt,indent=2)+'\n')
    return receipt

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--contract',type=Path,default=Path(__file__).resolve().parents[1]/'numerical-methods-atlas/xcard/schema/modcon-contract.json');parser.add_argument('--destination',type=Path,required=True);args=parser.parse_args()
    print(json.dumps(fetch(json.loads(args.contract.read_text()),args.destination)))
