#!/usr/bin/env python3
"""Generate bounded AI discovery metadata from current public registries."""
from pathlib import Path
import argparse
import json
from atlas_agent_discovery import build

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    print(json.dumps(build(Path(__file__).resolve().parents[1], check=args.check)))
