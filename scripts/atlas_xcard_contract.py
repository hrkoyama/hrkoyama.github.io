"""Registry-native Markdown transport for NaN metadata cards (no network writes)."""
import json
import re

MEDIA_TYPE = 'text/vnd.genesis.data-card+markdown'
REGISTRY_TYPE = 'data_card'
SCHEMA_VERSION = '2.0.0'


def markdown_document(card):
    """JSON is a YAML subset: use one unambiguous, reproducible front matter."""
    a=card.get('atlas',{})
    lines=['# '+card['name'],'',card['description'],'',
           '## Identity and scope','',
           '- Card ID: '+card['id'],
           '- Record type: '+a.get('resource_kind','catalog'),
           '- Status: '+a.get('status','published-metadata'),'',
           a.get('verification_scope','Metadata description only. No Registry registration or new numerical run is asserted.'),'',
           a.get('rights_scope','Original per-resource rights apply. No blanket licence or AI-use permission is inferred.'),'',
           '## Sources and evidence','']
    if not a.get('sources'):
        source=card.get('persistent_id')or card.get('extension',{}).get('discoverability',{}).get('identification',{}).get('primary_id',{}).get('value')
        if source:lines.extend([source,''])
    for s in a.get('sources',[]):
        lines.extend([s['url'],'','- JSON pointer: '+(s['pointer']or'/'),'- Source SHA256: '+s['sha256'],''])
    if a.get('name',{}).get('ja'):
        lines+=['## 日本語','',a['name']['ja'],'',a.get('description',{}).get('ja',''),'',
                '原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。','']
    if card.get('relationships'):
        lines+=['## Referenced cards','']+[('- '+x['target']+' — '+x.get('target_label',x['target']))for x in card['relationships']]+['']
    return ('---\n'+json.dumps(card,ensure_ascii=False,sort_keys=True,indent=2)+'\n---\n\n'+'\n'.join(lines).rstrip()+'\n').encode()


def parse_document(data):
    text=data.decode()if isinstance(data,bytes)else data
    match=re.fullmatch(r'---\n(.*?)\n---\n\n(.*)',text,re.S)
    if not match:raise ValueError('Missing native xCard front matter')
    obj=json.loads(match.group(1))
    if not isinstance(obj,dict):raise ValueError('Card front matter must be a mapping')
    return obj,match.group(2)


def keywords(kind,key,names,record):
    """Search only actual source labels/aliases; never invent scientific claims."""
    words=[kind,key,*names.values()]
    for field in ['keywords','aliases','method_ids','equation_ids']:
        value=record.get(field,[])
        if isinstance(value,dict):value=list(value.values())
        if isinstance(value,str):value=[value]
        if isinstance(value,list):words.extend(v for v in value if isinstance(v,str))
    result=[]
    for value in words:
        value=' '.join(value.split())[:160]
        if value and not value.isdigit()and value not in result:result.append(value)
    return result[:64]


# Native data fields consumed by the pinned Engine coexist with the complete
# Genesis DataCard fields; validate each projection independently.
ENGINE_DATA_KEYS=frozenset({'formats','encoding','schema_fields','coverage','product_type','citation','use_governance'})


def genesis_projection(extension):
    """Strict Genesis DataCard view inside the open xCard extension envelope."""
    return {key:value for key,value in extension.items()if key not in ENGINE_DATA_KEYS}


def _english(value):
    if isinstance(value,dict):value=value.get('en','')
    if not isinstance(value,str)or re.search('[ぁ-んァ-ヶ一-龯]',value):return ''
    return ' '.join(value.split())


def _specific_description(card,cards,load):
    a=card['atlas'];record=a['records'][0];kind=a['resource_kind'];parts=[];used=['/atlas/name']
    original=card['description']
    if 'Source-preserving metadata for 'not in original:
        parts.append(original)
    else:parts.append('NaN metadata entry for the '+kind.replace('-',' ')+' "'+card['name']+'".')
    def add(value,pointer,label=''):
        text=_english(value)
        if not text or len(text)>1800 or text in ' '.join(parts):return
        sentence=(label+text).rstrip()
        if sentence[-1]not in '.!?':sentence+='.'
        if sum(map(len,parts))+len(sentence)>5000:return
        parts.append(sentence);used.append(pointer)
    for field in ['summary','description','scope','intro','assumptions','reference_scope','limitations','note']:
        add(record.get(field),'/atlas/records/0/'+field)
    if kind=='problem':
        for field,label in [('group','Problem family: '),('chapter','Reading chapter: '),('availability','Published availability label: ')]:add(record.get(field),'/atlas/records/0/'+field,label)
        for i,example in enumerate(record.get('supplemental_examples',[])):
            if isinstance(example,dict):add(example.get('name'),'/atlas/records/0/supplemental_examples/'+str(i)+'/name','Related fixed execution: ')
    if kind=='reference-solution':
        for field,label in [('kind','Reference type: '),('model','Model identifier: '),('formula','Reference formula: ')]:add(record.get(field),'/atlas/records/0/'+field,label)
        if isinstance(record.get('parameters'),dict):add(json.dumps(record['parameters'],ensure_ascii=False,sort_keys=True),'/atlas/records/0/parameters','Published parameters: ')
    if kind=='source':
        revision=next((x for x in record.get('revisions',[])if x.get('revision')==record.get('current_revision')),None)
        if revision:
            add(revision.get('revision'),'/atlas/records/0/current_revision','Persistent source revision: ')
            paths=[x['path']for x in revision.get('bindings',[])if x.get('role')=='source']
            if paths:add('; '.join(paths[:4]),'/atlas/records/0/revisions','Published source bindings (selected paths): ')
            targets=[cards[x.split('@')[0]]['name']for x in revision.get('problem_refs',[])if x.split('@')[0]in cards]
            if targets:add('; '.join(targets),'/atlas/records/0/revisions','Explicitly associated problem records: ')
            parts.append('Bindings retain their own hashes and historical revision; this entry does not run the code.')
    if kind=='chapter':
        groups=record.get('resource_navigation',{}).get('groups',{})
        for group in ['methods','equations','references','code','figures']:
            entries=groups.get(group,[])
            if not isinstance(entries,list):continue
            labels=[_english(x.get('name'))for x in entries if isinstance(x,dict)]
            if any(labels):add('; '.join(x for x in labels if x),'/atlas/records/0/resource_navigation/groups/'+group,'Linked '+group+': ')
            note=next((x.get('note')for x in entries if isinstance(x,dict)and _english(x.get('note'))),None)
            add(note,'/atlas/records/0/resource_navigation/groups/'+group,'Scope of linked resources: ')
    if kind=='release-group':
        add(record.get('edition'),'/atlas/records/0/edition','Published edition: ')
        add('; '.join(record.get('case_ids',[])),'/atlas/records/0/case_ids','Fixed case identifiers: ')
        if 'passed_tests'in record:add(str(record['passed_tests']),'/atlas/records/0/passed_tests','Tests reported by the existing release record: ')
    if kind=='bibliography':
        for field,label in [('author','Authors as recorded: '),('year','Publication year: '),('journal','Publication venue: '),('doi','DOI: ')]:
            value=record.get(field);add(str(value)if isinstance(value,(int,float))else value,'/atlas/records/0/'+field,label)
        review=record.get('source_review',{})
        if isinstance(review,dict):add(review.get('scope'),'/atlas/records/0/source_review/scope','Recorded source review scope: ')
        parts.append('This is a bibliographic metadata record; it does not grant access or assert reproduction of the cited work.')
    if kind=='catalog':
        path=record['path'];source=load(path)
        add(path,'/atlas/records/0/path','Authoritative public JSON registry: ')
        if isinstance(source,dict):
            for field in ['title','description','scope','purpose']:add(source.get(field),'source:'+path+'#/'+field)
            sections=[key for key,value in source.items()if isinstance(value,(list,dict))]
            add('; '.join(sections),'source:'+path+'#','Structured registry sections: ')
        parts.append('The exact source bytes and original registry structure remain available through the recorded path and SHA-256.')
    if 'Source-preserving metadata for 'in original:
        # Explicit associations enrich discovery, without claiming that the full
        # mathematical problem or every method was validated by a linked case.
        for target in a.get('related_cards',[]):
            related=cards[target]
            if related['atlas']['resource_kind']!='case':continue
            description=_english(related['atlas'].get('original_metadata_description',related['atlas']['description']).get('en',''))
            if description and 'Source-preserving metadata for 'not in description:
                add(related['name']+': '+description,'card:'+target+'#/atlas/original_metadata_description/en','Related execution scope (not a general validation claim): ')
                break
    a['discovery_description_sources']=used
    return ' '.join(parts)


def enrich_native(card,cards=None,load=None):
    """Project only declared metadata into fields the official Engine consumes."""
    if 'atlas'in card:
        card['description']=_specific_description(card,cards,load)
        a=card['atlas'];a.setdefault('original_metadata_description',dict(a['description']));a['description']={**a['description'],'en':card['description']}
        coverage='Resource metadata for '+a['resource_kind']+' '+a['legacy_id']+'. Original Japanese/English records and scientific evidence scope are retained.'
    else:coverage='Overview metadata for the public Numerical Methods Atlas resource catalog.'
    card.setdefault('provider',{'organization':'NaN — Numerical Methods Atlas','url':'https://hrkoyama.github.io/numerical-methods-atlas/'})
    card.setdefault('license',{'spdx_id':'NOASSERTION','name':'Per-resource terms; no blanket license asserted','url':'https://hrkoyama.github.io/rights/'})
    if card['id']not in card['keywords']:card['keywords'].append(card['id'])
    extension=card['extension'];extension.update({
        'formats':['JSON','Markdown'],'encoding':'UTF-8',
        'schema_fields':['xCard','id','name','description','science','keywords','developed_by','persistent_id','relationships','io_contract','extension']+(['atlas']if'atlas'in card else []),
        'coverage':coverage,'product_type':'Data',
        'citation':{'title':card['name'],'url':card['persistent_id'],'scope':'Metadata entry; underlying sources retain their own authorship and citations.'},
        'use_governance':{'policy_url':'https://hrkoyama.github.io/rights/','scope':'Consult original per-resource terms before reuse. No blanket permission for AI training or third-party redistribution is inferred.'}})
    extension['discoverability']['dataset_description']['dataset_summary']=card['description']

    extension['discoverability']['dataset_description']['keywords']=card['keywords']
