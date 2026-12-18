#!/usr/bin/env python3
"""Bind native index artifacts to exact public metadata, prose and generator inputs.

--write is used once after affected native->genre generation. Checks do not rebuild
indexes or rehash scientific archives. Scientific source changes retain full CI.
"""
from pathlib import Path
import argparse,hashlib,json
r=Path(__file__).resolve().parents[1];p=r/'search/atlas-native-receipt.json'
def digest(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def snapshot():
 inputs={}
 paths=[*r.glob('catalog/atlas-*.json'),*r.glob('numerical-methods-atlas/**/*.html'),r/'scripts/build-atlas-search.py',r/'scripts/atlas-interface-labels.json',r/'search/atlas-navigation.json']
 for path in paths:
  inputs[path.relative_to(r).as_posix()]=digest(path)
 outputs={path:digest(r/path) for path in ['numerical-methods-atlas/home-search-index.json','search/atlas-query-index.json','search/atlas-detail-references.json'] if (r/path).exists()}
 return {'version':1,'inputs':inputs,'outputs':outputs}
a=argparse.ArgumentParser();a.add_argument('--write',action='store_true');args=a.parse_args();current=snapshot()
if args.write:p.write_text(json.dumps(current,sort_keys=True,separators=(',',':'))+'\n')
else:
 saved=json.loads(p.read_text())
 if saved!=current:raise ValueError('Native search source/output receipt differs; batch the affected generation before publication.')
 print(json.dumps({'native_inputs':len(current['inputs']),'native_outputs':len(current['outputs']),'regeneration':False}))
