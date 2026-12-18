#!/usr/bin/env python3
"""Validate the Data Card extension and the explicit Atlas profile, not a Registry."""
import copy
import json
from pathlib import Path
import jsonschema
r=Path(__file__).resolve().parents[1];folder=r/'numerical-methods-atlas/xcard'
schema=json.loads((folder/'schema/genesis-datacard.schema.json').read_text())
profile=json.loads((folder/'schema/atlas-xcard.schema.json').read_text())
extension=jsonschema.validators.validator_for(schema)(schema)
atlas=jsonschema.validators.validator_for(profile)(profile)
index=json.loads((folder/'catalog/index.json').read_text())
for row in index['cards']:
    card=json.loads((folder/'catalog'/row['url']).read_text());atlas.validate(card);extension.validate(card['extension'])
# Guard that the schema is actually enforced, not just parsed.
invalid=copy.deepcopy(card);invalid['atlas']['resource_kind']='invented'
try:atlas.validate(invalid)
except jsonschema.ValidationError:pass
else:raise ValueError('Invalid profile accepted')
invalid=copy.deepcopy(card['extension']);invalid['supports_discoverability']='perhaps'
try:extension.validate(invalid)
except jsonschema.ValidationError:pass
else:raise ValueError('Invalid standard extension accepted')
print(json.dumps({'cards':len(index['cards']),'atlas_profile':'passed','data_extension':'passed','negative_checks':2,'registry':'not-performed'}))
