#!/usr/bin/env python3
"""Validate every native Markdown/JSON pair against the real pinned xCard spine."""
import argparse
import copy
import hashlib
import json
from pathlib import Path
import tarfile
import jsonschema
from referencing import Registry, Resource
from atlas_xcard_contract import parse_document, MEDIA_TYPE, genesis_projection


def validate(root):
    folder=root/'numerical-methods-atlas/xcard'
    schema=json.loads((folder/'schema/genesis-datacard.schema.json').read_bytes())
    spine=json.loads((folder/'schema/genesis-xcard.schema.json').read_bytes())
    lock=json.loads((folder/'schema/modcon-contract.json').read_bytes())
    assert hashlib.sha256((folder/'schema/genesis-xcard.schema.json').read_bytes()).hexdigest()==lock['spine_schema_sha256']
    profile=json.loads((folder/'schema/atlas-xcard.schema.json').read_bytes())
    registry=Registry().with_resource('genesis-xcard.schema.json',Resource.from_contents(spine))
    extension=jsonschema.validators.validator_for(schema)(schema)
    atlas=jsonschema.validators.validator_for(profile)(profile,registry=registry)
    native=jsonschema.Draft202012Validator(spine,format_checker=jsonschema.FormatChecker())
    index=json.loads((folder/'catalog/index.json').read_bytes());ids={row['id']for row in index['cards']};edges=0
    for row in index['cards']:
        card=json.loads((folder/'catalog'/row['url']).read_bytes());atlas.validate(card);extension.validate(genesis_projection(card['extension']));native.validate(card)
        md=(folder/'catalog'/row['markdown_url']).read_bytes();parsed,body=parse_document(md)
        assert parsed==card and hashlib.sha256(md).hexdigest()==row['markdown_sha256']and body.strip()
        assert row['media_type']==MEDIA_TYPE and row['registry_type']=='data_card'
        assert {x['target']for x in card['relationships']}==set(card['atlas']['related_cards'])
        assert all(x['target']in ids and x['type']=='references'for x in card['relationships'])
        assert len(card['keywords'])==len(set(card['keywords']))and not any(x.isdigit()for x in card['keywords'])
        edges+=len(card['relationships'])
    overview=json.loads((folder/'cards/genesis_datacard_nan_atlas_agent_resource_catalog.json').read_bytes())
    native.validate(overview);extension.validate(genesis_projection(overview['extension']))
    assert parse_document((folder/'cards/genesis_datacard_nan_atlas_agent_resource_catalog.md').read_bytes())[0]==overview
    manifest=json.loads((folder/'catalog/native-manifest.json').read_bytes());assert manifest['count']==len(ids)+1==len(manifest['cards'])
    with tarfile.open(folder/'catalog/nan-modcon-xcards.tar.gz')as bundle:
        assert len(bundle.getnames())==len(manifest['cards'])+1 and len(set(bundle.getnames()))==len(bundle.getnames())
        assert json.loads(bundle.extractfile('native-manifest.json').read())==manifest
        for row in manifest['cards']:
            content=bundle.extractfile(row['path']).read();assert len(content)==row['bytes']and hashlib.sha256(content).hexdigest()==row['sha256'];assert parse_document(content)[0]['id']==row['id']
    bad=copy.deepcopy(card);bad.pop('developed_by')
    assert list(native.iter_errors(bad))
    bad=copy.deepcopy(card);bad['relationships'][0:]=[{'type':'invented','target':next(iter(ids))}]
    assert list(native.iter_errors(bad))
    bad=copy.deepcopy(card['extension']);bad['supports_discoverability']='perhaps'
    assert list(extension.iter_errors(genesis_projection(bad)))
    bad=copy.deepcopy(card);bad['extension']['formats']='JSON';assert list(atlas.iter_errors(bad))
    bad=copy.deepcopy(card['extension']);bad['unrecognized_native_field']='incorrect';assert list(extension.iter_errors(genesis_projection(bad)))
    return {'resource_cards':len(ids),'overview_cards':1,'native_documents':manifest['count'],'relationships':edges,
            'native_spine':'passed','data_extension':'passed-strict-genesis-projection','native_data_extension':'passed','atlas_profile':'passed','markdown_json_parity':'passed',
            'archive_integrity':'passed','negative_checks':5,'registry_api':'not-run-by-static-validation','engine':'not-run-by-static-validation'}


if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1]);parser.add_argument('--report',type=Path);a=parser.parse_args()
    report=validate(a.root)
    if a.report:a.report.parent.mkdir(parents=True,exist_ok=True);a.report.write_text(json.dumps(report,indent=2)+'\n')
    print(json.dumps(report))
