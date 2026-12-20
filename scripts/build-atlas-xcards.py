#!/usr/bin/env python3
"""Build once per source batch; --check only verifies receipts and source bindings."""
import argparse
import json
from atlas_xcards import ROOT, OUT, generate, check, primary_outputs
p=argparse.ArgumentParser(description=__doc__);p.add_argument('--check',action='store_true');p.add_argument('--regenerate-check',action='store_true');args=p.parse_args()
if args.check or args.regenerate_check:
    print(json.dumps(check(regenerate=args.regenerate_check),ensure_ascii=False))
else:
    for path,data in primary_outputs().items():
        target=ROOT/'numerical-methods-atlas/xcard'/path;target.parent.mkdir(parents=True,exist_ok=True)
        if not target.exists()or target.read_bytes()!=data:target.write_bytes(data)
    for path,data in generate().items():
        target=ROOT/OUT/path;target.parent.mkdir(parents=True,exist_ok=True)
        if not target.exists() or target.read_bytes()!=data:target.write_bytes(data)
    print(json.dumps(check(),ensure_ascii=False))
