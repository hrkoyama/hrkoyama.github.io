#!/usr/bin/env python3
"""Exercise pinned upstream Registry APIs and Discovery Engine parsing in-process.

The official controller and validator run unchanged. Storage is explicitly the
upstream in-memory test repository; no external registry, S3 or model is called.
"""
import argparse
from contextlib import asynccontextmanager
import hashlib
import importlib.util
import json
import logging
import os
from pathlib import Path
import sys


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1]);parser.add_argument('--registry-source',type=Path,required=True);parser.add_argument('--engine-source',type=Path,required=True);parser.add_argument('--report',type=Path,required=True);args=parser.parse_args()
    root=args.root.resolve();folder=root/'numerical-methods-atlas/xcard';manifest=json.loads((folder/'catalog/native-manifest.json').read_bytes());lock=manifest['contract']
    registry=args.registry_source.resolve();engine=args.engine_source.resolve()
    schema=registry/'vendor/genesis-discovery-engine/src/genesis/card_schema/xcard.schema.json'
    assert hashlib.sha256(schema.read_bytes()).hexdigest()==lock['spine_schema_sha256']
    assert hashlib.sha256((engine/'src/genesis/card_schema/xcard.schema.json').read_bytes()).hexdigest()==lock['spine_schema_sha256']
    sys.path[:0]=[str(registry/'src'),str(engine/'src')]
    os.environ.update(XCARD_ENABLED_TYPES='data_card,model_card,agent_card,resource_card',XCARD_VALIDATION_PROFILES='xcard-genesis-spine',XCARD_CATALOG_ENABLED='false',XCARD_CATALOG_COORDINATION_ENABLED='false',XCARD_CATALOG_REPLAY_ENABLED='false')
    from fastapi.testclient import TestClient
    from hpdf_xcard_registry.registry_api import create_app
    from hpdf_xcard_registry.datacard_repository import InMemoryXCardRepository
    from hpdf_xcard_registry.lifecycle_storage import RepositoryDataCardStore
    from hpdf_xcard_registry.xcard_validator import GENESIS_SCHEMA_REVISION
    from genesis.card_schema import parse_card, validate_xcard
    assert GENESIS_SCHEMA_REVISION==lock['genesis_schema_revision']
    spec=importlib.util.spec_from_file_location('upstream_searchable_text',engine/'src/genesis/knowledge/_embeddings.py');module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
    repository=InMemoryXCardRepository(record_write_version=4)
    @asynccontextmanager
    async def store():yield RepositoryDataCardStore(repository)
    app=create_app(store_context_factory=store)
    logging.disable(logging.CRITICAL)
    parsed={};created=0;edges=0;first=None
    with TestClient(app)as client:
        for row in manifest['cards']:
            path=folder/'catalog'/row['path'];raw=path.read_bytes();assert hashlib.sha256(raw).hexdigest()==row['sha256']
            text=raw.decode();card=parse_card(text,source_path=row['path']);assert not validate_xcard(card.frontmatter)
            assert card.id==row['id']and card.title and card.card_type.value=='dataset'
            assert card.sensitivity.value=='general'and card.developed_by and card.io_contract
            assert set(card.io_contract.output_modes)>={'application/json'}and not card.io_contract.input_modes
            assert card.data_ext.formats==('JSON','Markdown')and card.data_ext.encoding=='UTF-8'
            assert set(card.data_ext.schema_fields)>={'id','name','description'}and card.data_ext.coverage
            assert card.data_ext.citation['url']==card.documentation_url==card.frontmatter['persistent_id']
            assert card.license_id=='NOASSERTION'and card.provider and card.provider.url
            assert {r.target_id for r in card.relationships}=={r['target']for r in card.frontmatter.get('relationships',[])}
            searchable=module.searchable_text(card);assert card.title in searchable and card.description in searchable and card.id in searchable and len(searchable)>=80
            headers={'Content-Type':row['content_type'],'x-amsc-user':'nan-compatibility-test','Idempotency-Key':'nan-'+hashlib.sha256(raw).hexdigest()}
            response=client.post('/api/current/registry/'+row['registry_type'],content=raw,headers=headers)
            if response.status_code!=201:raise AssertionError((row['id'],response.status_code,response.text[:1500]))
            location=response.headers['location'];read=client.get(location,headers={'x-amsc-user':'nan-compatibility-test'});assert read.status_code==200 and read.content==raw
            assert response.json()['id']and response.json()['content_type']==row['content_type']
            if first is None:
                first=(row,raw,headers,location)
                retry=client.post('/api/current/registry/'+row['registry_type'],content=raw,headers=headers);assert retry.status_code==200 and retry.headers['location']==location
            parsed[card.id]=card;created+=1;edges+=len(card.relationships)
        assert len(parsed)==manifest['count']
        assert all(edge.target_id in parsed for card in parsed.values()for edge in card.relationships)
        row,raw,headers,location=first
        bad=raw.replace(b'"developed_by":',b'"unrecognized_developed_by":',1);bad_headers={**headers,'Idempotency-Key':'nan-negative-missing-attribution'}
        rejected=client.post('/api/current/registry/data_card',content=bad,headers=bad_headers);assert rejected.status_code==422
        wrong=client.post('/api/current/registry/agent_card',content=raw,headers={**headers,'Content-Type':'text/vnd.genesis.agent-card+markdown','Idempotency-Key':'nan-negative-wrong-card-type'});assert wrong.status_code==422
        missing=client.post('/api/current/registry/data_card',content=b'# No front matter',headers={**headers,'Idempotency-Key':'nan-negative-no-front-matter'});assert missing.status_code==422
    report={'passed':True,'documents':created,'resource_cards':manifest['resource_cards'],'overview_cards':manifest['overview_cards'],'registry_api_post_read':'passed','idempotent_retry':'passed','registry_storage':'upstream in-memory test repository','external_registry_writes':False,'engine_parse_schema':'passed','engine_indexable_text':'passed','native_data_extension':'passed','license_provider_persistent_url':'passed','stable_id_search_text':'passed','native_relationships':edges,'all_relationship_targets_resolved':True,'negative_api_checks':3,'registry_image':lock['registry_image'],'engine_image':lock['engine_image'],'spine_schema_sha256':lock['spine_schema_sha256'],'semantic_model_or_opensearch_execution':'not-performed'}
    args.report.parent.mkdir(parents=True,exist_ok=True);args.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report))


if __name__=='__main__':main()
