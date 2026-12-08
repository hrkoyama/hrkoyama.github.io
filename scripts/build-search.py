#!/usr/bin/env python3
"""Build independent genre indexes and a bounded overview, or check receipts."""
from pathlib import Path
import argparse
import json
import time
from genre_search import build,check,config,genre_for
from public_search_documents import collect


def main():
 started=time.perf_counter()
 parser=argparse.ArgumentParser(description=__doc__)
 parser.add_argument('--scope',action='append',help='Only rebuild/check this genre; repeat for multiple genres')
 parser.add_argument('--check',action='store_true',help='Read-only source freshness and active-asset integrity')
 parser.add_argument('--bootstrap-from',type=Path,help='One-time migration of an already verified public corpus')
 parser.add_argument('--data-only',action='store_true',help='Do not render browser entry points')
 args=parser.parse_args();root=Path(__file__).resolve().parents[1]
 if args.check:
  result=check(root,args.scope);result['seconds']=round(time.perf_counter()-started,3)
  print(json.dumps(result));return
 if not args.data_only:
  from search_assets import build_search_assets
  build_search_assets(root)
 if args.bootstrap_from:
  source=json.loads(args.bootstrap_from.read_text());documents=source['documents'];cfg=config(root)
  inputs={g['id']:set() for g in cfg['genres']}
  for name in source['sourceSha256']:
   if name=='sitemap.xml':continue
   ident=genre_for({'url':'/'+name},cfg)
   if name.startswith(('search/atlas-','catalog/atlas-')):ident='atlas'
   inputs[ident].add(name)
  inputs['atlas'].add('catalog/atlas-methods.json')
 else:documents,inputs=collect(root,args.scope)
 result=build(root,documents,inputs,args.scope,
              known_input_hashes=source['sourceSha256'] if args.bootstrap_from else None)
 if not args.data_only:
  from search_assets import build_search_assets
  build_search_assets(root)
 print(json.dumps({'format':result['format'],'records':result['records'],'genres':args.scope or 'all',
                   'overview_gzip_bytes':result['overview_gzip_bytes'],
                   'seconds':round(time.perf_counter()-started,3)},ensure_ascii=False))


if __name__=='__main__':main()
