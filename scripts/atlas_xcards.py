"""Deterministic, source-preserving metadata cards. No numerical execution."""
from pathlib import Path
from collections import Counter, defaultdict
from urllib.parse import urlsplit, unquote
import copy
import hashlib
import json
import re
import subprocess
import io
import tarfile
import gzip
import calendar
from atlas_xcard_contract import markdown_document, parse_document, keywords as card_keywords, enrich_native

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://hrkoyama.github.io/'
OUT = 'numerical-methods-atlas/xcard/catalog/'
DATE = '2026-12-21'

def raw(value):
    return (json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':'))+'\n').encode()

def sha(value):
    return hashlib.sha256(value).hexdigest()

def label(value, fallback):
    if isinstance(value, dict):
        return {k: str(v) for k,v in value.items() if k in {'ja','en'}} or {'en':fallback}
    return {'en':str(value or fallback)}

def tree_files(root):
    data=subprocess.check_output(['git','ls-tree','-r','--full-tree','HEAD'],cwd=root,text=True)
    result={p:head.split()[2] for line in data.splitlines() for head,p in [line.split('\t',1)]}
    for path in subprocess.check_output(['git','diff','--name-only','HEAD','--'],cwd=root,text=True).splitlines():
        target=Path(root)/path
        if path in result and target.is_file():result[path]=hashlib.sha1(b'blob '+str(target.stat().st_size).encode()+b'\0'+target.read_bytes()).hexdigest()
    return result

def primary_outputs(root=ROOT):
    card=json.loads((Path(root)/'numerical-methods-atlas/xcard/schema/card-template.json').read_bytes())
    card['last_updated']=DATE
    card['persistent_id']=card['extension']['discoverability']['identification']['primary_id']['value']
    card['relationships']=[{'type':'references','target':'nma-collection-published-files','target_label':'Published NaN files and attachments'}]
    dc=card['extension']['discoverability']['datacard'];dc['updated_date']=DATE;dc['datacard_version']='1.1.0'
    dc['change_log'].append({'change_date':DATE,'datacard_version':'1.1.0','summary':'Registry-native NaN overview; linked to the complete native resource-card collection.'})
    enrich_native(card)
    stem='cards/genesis_datacard_nan_atlas_agent_resource_catalog'
    return {stem+'.json':raw(card),stem+'.yaml':raw(card),stem+'.md':markdown_document(card)}


def generate(root=ROOT):
    root=Path(root); inputs={}; cards={}; coverage=[]; trees=tree_files(root)
    def load(path):
        data=(root/path).read_bytes();inputs[path]=sha(data);return json.loads(data)
    contract=load('numerical-methods-atlas/xcard/schema/modcon-contract.json')
    load('numerical-methods-atlas/xcard/schema/genesis-xcard.schema.json')
    load('numerical-methods-atlas/xcard/schema/card-template.json')
    identities=load('catalog/atlas-identities.json')['entities']
    identity={(x['kind'],alias):x for x in identities for alias in x['legacy_ids']}
    def ident(kind,key):
        entity=identity.get((kind,key))
        return entity['id'] if entity else 'nma-'+kind+'-'+re.sub('[^a-zA-Z0-9_.-]','-',key)
    def add(kind,key,record,path,pointer,title=None,summary=None,urls=None,status=None):
        cid=ident(kind,key)
        if cid in cards: raise ValueError('Duplicate resource: '+cid)
        names=label(title or record.get('name') or record.get('title'),key)
        description=label(summary or record.get('summary') or record.get('scope') or record.get('note'),
                          'Source-preserving metadata for '+kind+' '+key+'. See the original record for evidence and limitations.')
        source={'path':path,'url':BASE+path,'pointer':pointer,'sha256':inputs[path], 'record_sha256':sha(raw(record))}
        card={'xCard':{'card_type':'data','version':'0.1'},'id':cid,'name':names.get('en',next(iter(names.values()))),
              'description':'Metadata record describing an atlas '+kind+' resource. '+description.get('en',next(iter(description.values()))),
              'science':['applied-mathematics','computational-science'],'keywords':card_keywords(kind,key,names,record), 'sensitivity':'general',
              'developed_by':['Hiroshi Koyama (NaN metadata)'],
              'persistent_id':BASE+OUT+'?lang=en#'+cid,
              'version':'1.1.0','last_updated':DATE,
              'io_contract':{'input_modes':[],'output_modes':['application/json','text/markdown'],'modalities':['text'],'task_tags':['resource-discovery'],'dataset_role':'final'},
              'relationships':[],
              'extension':{'supports_discoverability':'Yes','supports_accessibility':'Yes','supports_interoperability':'No',
                           'supports_reusability':'No','supports_governed_use':'No','supports_ai_usability':'No',
                           'discoverability':{'identification':{'name':names.get('en',next(iter(names.values()))),'primary_id':{'type':'url','value':BASE+path},'version':'1.0.0'},
                           'dataset_description':{'dataset_summary':'Metadata record for '+kind+' '+key+'. Original scientific scope and rights are retained.','keywords':[kind,key]},'product_type':'Collection',
                           'sensitivity':{'overall_sensitivity':'Public','source_marking_string':'not_applicable','source_marking_scheme':'None','classified_status':'No','cui_status':'No','ucni_status':'No'}},
                           'accessibility':{'access_policy':{'access_level':'Open'},'access':{'current_location':BASE+path}}},
              'atlas':{'schema_version':'2.0.0','resource_kind':kind,'legacy_id':key,'name':names,'description':description,
                       'status':status or record.get('status') or record.get('availability') or 'documented',
                       'urls':urls or {},'sources':[source], 'records':[record],
                       'verification_scope':'Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.',
                       'rights_scope':'Original per-resource rights apply. No blanket license or AI-use permission is inferred.',
                       'missing_metadata':['Resource-specific rights must be read at the original source.'],
                       'related_cards':[]}}
        if (kind,key) in identity:card['atlas']['identity']=copy.deepcopy(identity[(kind,key)])
        cards[cid]=card;coverage.append({'source':path,'pointer':pointer,'source_id':key,'card_id':cid,'disposition':'card'})
        return card
    specs=[('method','catalog/atlas-methods.json','methods'),('equation','catalog/atlas-equations.json','equations'),
           ('problem','catalog/atlas-test-problems.json','problems'),('reference-solution','numerical-methods-atlas/solutions/index.json','cases'),
           ('case','numerical-methods-atlas/code-and-data/examples.json','examples'),('case','numerical-methods-atlas/validation/index.json','cases'),
           ('release-group','numerical-methods-atlas/validation/index.json','groups')]
    for kind,path,key in specs:
        for i,row in enumerate(load(path)[key]):
            add(kind,row['id'],copy.deepcopy(row),path,'/'+key+'/'+str(i),urls=row.get('reading') or row.get('view') or ({'source':row['url']} if isinstance(row.get('url'),str) else {}))
    for i,row in enumerate(identities):
        if row['id'] in cards:continue
        latest=next(x for x in row['revisions'] if x['revision']==row['current_revision'])
        add(row['kind'],row['legacy_ids'][0],copy.deepcopy(row),'catalog/atlas-identities.json','/entities/'+str(i),title=latest['label'],status='versioned-source')
    path='numerical-methods-atlas/reading-resources.json'
    for key,row in load(path)['chapters'].items():
        card=add('chapter',key,copy.deepcopy(row),path,'/chapters/'+key,urls=row.get('routes'))
        # The original chapter prose/formulae are published in bilingual HTML; link, do not duplicate it.
    # Deduplicate bibliography by DOI, otherwise by exact URL or normalized title.
    references=defaultdict(list)
    for p in sorted(root.glob('catalog/atlas-*.json')):
        name=p.relative_to(root).as_posix();data=load(name)
        if not isinstance(data,dict) or not isinstance(data.get('references'),list):continue
        for i,row in enumerate(data['references']):
            if not isinstance(row,dict):continue
            key=str(row.get('doi') or row.get('source') or row.get('url') or row.get('title') or row.get('label') or row.get('id') or '')
            key=unquote(key).strip().lower().removeprefix('https://doi.org/').removeprefix('http://dx.doi.org/')
            if not key:raise ValueError('Unidentified reference: '+name)
            references[key].append((name,i,row))
    for key,rows in sorted(references.items()):
        path,i,record=rows[0];cid=sha(key.encode())[:24]
        card=add('bibliography',cid,copy.deepcopy(record),path,'/references/'+str(i),title=record.get('title') or record.get('label'))
        card['atlas']['bibliographic_key']=key
        for path,i,record in rows[1:]:
            card['atlas']['sources'].append({'path':path,'url':BASE+path,'pointer':'/references/'+str(i),'sha256':inputs[path],'record_sha256':sha(raw(record))})
            card['atlas']['records'].append(copy.deepcopy(record));coverage.append({'source':path,'pointer':'/references/'+str(i),'source_id':key,'card_id':card['id'],'disposition':'merged-bibliography'})
    template=load('numerical-methods-atlas/xcard/schema/card-template.json')['extension']['discoverability']
    # Every canonical atlas catalog is represented, including specialized domain notes not in the seven registries.
    for path in sorted(inputs):
        if path.startswith('catalog/atlas-'):
            add('catalog',Path(path).stem,{'path':path,'sha256':inputs[path]},path,'',title={'ja':Path(path).stem,'en':Path(path).stem},status='source-catalog')
    add('collection','published-files',{'scope':'Every tracked atlas file, scientific distribution file and atlas catalog; xCard output excluded to avoid recursion.'},
        'catalog/atlas-identities.json','',title={'ja':'公開ファイル・添付資源','en':'Published files and attachments'})
    # Exact identity revision edges retain revision numbers; card graph resolves entity part only.
    for card in cards.values():
        a=card['atlas']; related=set(); record=a['records'][0]
        for key,kind in [('method_ids','method'),('problem_ids','problem'),('reference_ids','reference-solution')]:
            for value in record.get(key,[]):
                if isinstance(value,str) and ident(kind,value) in cards:related.add(ident(kind,value))
        if isinstance(record.get('problem_id'),str) and ident('problem',record['problem_id']) in cards:related.add(ident('problem',record['problem_id']))
        for revision in a.get('identity',{}).get('revisions',[]):
            related.update(x.split('@')[0] for key in ['problem_refs','source_refs'] for x in revision.get(key,[]))
        for x in record.get('supplemental_examples',[]):
            key=x if isinstance(x,str) else x['id']
            if ident('case',key) in cards:related.add(ident('case',key))
        a['related_cards']=sorted(related-{card['id']})
        card['relationships']=[{'type':'references','target':target,'target_label':cards[target]['name']} for target in a['related_cards']]
        card['atlas']['modcon']={'registry_type':contract['registry_type'],'content_type':contract['media_type'],'schema_sha256':contract['spine_schema_sha256'],'upstream_commit':contract['upstream_commit']}
        card['extension']['discoverability']['dataset_description']['keywords']=card['keywords']
    for card in cards.values():enrich_native(card,cards,load)
    bindings=defaultdict(set)
    for card in cards.values():
        for source in card['atlas']['sources']:bindings[source['path']].add(card['id'])
        for rev in card['atlas'].get('identity',{}).get('revisions',[]):
            for binding in rev['bindings']:bindings[binding['path']].add(card['id'])
        for route in card['atlas']['urls'].values():
            if isinstance(route,str):
                p=urlsplit(route).path.lstrip('/');p=p+'index.html' if p.endswith('/') else p
                if p:bindings[p].add(card['id'])
    files=[]
    for path,blob in sorted(trees.items()):
        if not (path.startswith(('numerical-methods-atlas/','code/')) or path.startswith('catalog/atlas-')) or path.startswith('numerical-methods-atlas/xcard/'):continue
        # Git object IDs identify exact bytes without loading scientific ZIPs or images.
        files.append({'path':path,'url':BASE+path,'git_blob_sha1':blob,'cards':sorted(bindings.get(path) or {'nma-collection-published-files'}),
                      'disposition':'linked-attachment'})
    index=[];outputs={}
    for cid,card in sorted(cards.items()):
        a=card['atlas'];d=card['extension']['discoverability']
        for key in ['datacard','release_status','contact','sponsor_organizations','research_organizations','workflow','authors','dataset_publisher']:
            d[key]=copy.deepcopy(template[key])
        d['datacard']['filename']='genesis_datacard_'+re.sub('[^a-z0-9]+','_',cid.lower()).strip('_')+'.md'
        d['datacard']['id']['value']=cid+'-metadata'
        d['datacard']['datacard_version']='1.1.0'
        d['datacard']['updated_date']=DATE
        d['datacard']['change_log']=[{'change_date':DATE,'datacard_version':'1.1.0','summary':'Registry-native Markdown and standard relationship conversion from the public Atlas. No new scientific run or external Registry registration.'}]
        a['metadata_author_scope']='Authors/contact describe the atlas metadata, not authorship of third-party publications or software.'
        body=raw(card);path='cards/'+cid+'.json';outputs[path]=body
        mdpath='cards/'+d['datacard']['filename'];md=markdown_document(card);outputs[mdpath]=md
        index.append({'id':cid,'kind':a['resource_kind'],'name':a['name'],'status':a['status'],'legacy_id':a['legacy_id'],
                      'summary':{k:v[:300] for k,v in a['description'].items()},'url':path,'sha256':sha(body),'bytes':len(body),
                      'markdown_url':mdpath,'markdown_sha256':sha(md),'markdown_bytes':len(md),'registry_type':contract['registry_type'],'media_type':contract['media_type']})
    counts=dict(sorted(Counter(row['kind'] for row in index).items()))
    report={'schema_version':'1.0.0','source_records':len(coverage),'mapped_records':len(coverage),'unmapped_records':0,
            'identity_entities':len(identities),'identity_entities_mapped':sum(x['id'] in cards for x in identities),
            'bibliography_raw_records':sum(len(x) for x in references.values()),'bibliography_unique_cards':len(references),
            'counts':counts,'files':len(files),'unresolved_required_card_references':sum(x not in cards for c in cards.values() for x in c['atlas']['related_cards']),
            'numerical_execution':'not-performed','registry_validation':'not-performed',
            'scope':'All records in declared authoritative registries, all atlas catalogs, all tracked atlas/code files as linked attachments. Files are not copied or rerun.'}
    outputs['index.json']=raw({'schema_version':'1.0.0','count':len(index),'counts':counts,'cards':index})
    outputs['coverage.json']=raw({'summary':report,'records':coverage})
    outputs['files.json']=raw({'files':files})
    primary=primary_outputs(root);overview=primary['cards/genesis_datacard_nan_atlas_agent_resource_catalog.md']
    native_rows=[{'id':row['id'],'path':row['markdown_url'],'sha256':row['markdown_sha256'],'bytes':row['markdown_bytes'],
                  'registry_type':row['registry_type'],'content_type':row['media_type']}for row in index]
    overview_path='overview/genesis_datacard_nan_atlas_agent_resource_catalog.md';outputs[overview_path]=overview
    native_rows.append({'id':'nan-atlas-agent-resource-catalog','path':overview_path,'sha256':sha(overview),'bytes':len(overview),
                        'registry_type':contract['registry_type'],'content_type':contract['media_type']})
    outputs['native-manifest.json']=raw({'schema_version':1,'contract':contract,'count':len(native_rows),'resource_cards':len(index),'overview_cards':1,'cards':native_rows})
    bundle=io.BytesIO()
    with gzip.GzipFile(fileobj=bundle,mode='wb',compresslevel=9,mtime=0)as compressed:
        with tarfile.open(fileobj=compressed,mode='w',format=tarfile.USTAR_FORMAT)as archive:
            for name in ['native-manifest.json',*[row['path']for row in native_rows]]:
                info=tarfile.TarInfo(name);info.size=len(outputs[name]);info.mode=0o644
                info.mtime=calendar.timegm(tuple(int(x)for x in DATE.split('-'))+(0,0,0))
                archive.addfile(info,io.BytesIO(outputs[name]))
    outputs['nan-modcon-xcards.tar.gz']=bundle.getvalue()

    receipt={'schema_version':1,'inputs':inputs,'generator_sha256':sha((root/'scripts/atlas_xcards.py').read_bytes()),
             'outputs':{k:sha(v) for k,v in outputs.items()},'summary':report,
             'contract_generator_sha256':sha((root/'scripts/atlas_xcard_contract.py').read_bytes()),
             'primary_outputs':{k:sha(v)for k,v in primary.items()},'native_cards':len(native_rows),'native_relationships':sum(len(c['relationships'])for c in cards.values()),'native_bundle_sha256':sha(outputs['nan-modcon-xcards.tar.gz'])}
    outputs['receipt.json']=raw(receipt)
    return outputs

def check(root=ROOT, regenerate=False):
    root=Path(root);folder=root/OUT;receipt=json.loads((folder/'receipt.json').read_bytes())
    for path,expected in receipt['inputs'].items():
        if sha((root/path).read_bytes())!=expected:raise ValueError('Stale xCard input: '+path)
    if sha((root/'scripts/atlas_xcards.py').read_bytes())!=receipt['generator_sha256']:raise ValueError('Changed xCard generator')
    if sha((root/'scripts/atlas_xcard_contract.py').read_bytes())!=receipt['contract_generator_sha256']:raise ValueError('Changed native card transport generator')
    for path,expected in receipt['outputs'].items():
        if sha((folder/path).read_bytes())!=expected:raise ValueError('Changed xCard output: '+path)
    for path,expected in receipt['primary_outputs'].items():
        if sha((root/'numerical-methods-atlas/xcard'/path).read_bytes())!=expected:raise ValueError('Changed overview card transport')
    cache={}
    def original_json(path):
        if path not in cache:cache[path]=json.loads((root/path).read_bytes())
        return cache[path]
    index=json.loads((folder/'index.json').read_bytes());ids={c['id'] for c in index['cards']}
    if len(ids)!=index['count']:raise ValueError('Duplicate card IDs')
    for entry in index['cards']:
        card=json.loads((folder/entry['url']).read_bytes());a=card['atlas']
        if entry['id']!=card['id'] or card['xCard']!={'card_type':'data','version':'0.1'}:raise ValueError('Card identity mismatch')
        if set(a['related_cards'])-ids:raise ValueError('Broken card edge')
        if not card.get('developed_by'):raise ValueError('Missing standard metadata attribution')
        if [r['target']for r in card['relationships']]!=a['related_cards']or any(r['type']!='references'for r in card['relationships']):raise ValueError('Lost native relationship')
        md=(folder/entry['markdown_url']).read_bytes()
        if sha(md)!=entry['markdown_sha256']or parse_document(md)[0]!=card:raise ValueError('Native Markdown differs from JSON')

        for source,record in zip(a['sources'],a['records']):
            original=original_json(source['path'])
            for part in source['pointer'].split('/')[1:]:
                part=part.replace('~1','/').replace('~0','~');original=original[int(part)] if isinstance(original,list) else original[part]
            # Catalog cards describe the file as a whole; all scientific record cards preserve exact records.
            if a['resource_kind'] not in {'catalog','collection'} and original!=record:raise ValueError('Altered source record: '+card['id'])
    tracked=tree_files(root)
    for row in json.loads((folder/'files.json').read_bytes())['files']:
        if tracked.get(row['path'])!=row['git_blob_sha1']:raise ValueError('Changed attachment: '+row['path'])
        if set(row['cards'])-ids:raise ValueError('Broken attachment edge')
    if regenerate:
        expected=generate(root)
        if any((folder/p).read_bytes()!=data for p,data in expected.items()):raise ValueError('xCard regeneration differs')
    return receipt['summary']
