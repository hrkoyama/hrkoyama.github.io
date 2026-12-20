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
