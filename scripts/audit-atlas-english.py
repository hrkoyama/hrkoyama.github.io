#!/usr/bin/env python3
"""Audit all Atlas HTML English interfaces; preserve original multilingual terms."""
from html.parser import HTMLParser
from pathlib import Path
import argparse,json,re
JAPANESE=re.compile('[ぁ-んァ-ヶ一-龯]')
VOID=set('area base br col embed hr img input link meta param source track wbr'.split())
IMMUTABLE={'agent-kits/rkdg2d/index.html','agent-kits/rkdg2d/results/2026-11-23-v1/index.html'}
# These attributes are set by the page renderer and exercised in browser tests.
DYNAMIC={('xcard/catalog/index.html','query','placeholder'),('xcard/catalog/index.html','cards','aria-label'),('xcard/index.html','','aria-label')}
class English(HTMLParser):
 def __init__(self):
  super().__init__(convert_charrefs=True);self.stack=[];self.hits=[];self.attributes=[];self.fixed='';self.alternate=False;self.metadata=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if JAPANESE.search(a.get('data-ui-en','')):self.hits.append(a['data-ui-en'])
  if tag=='body':self.fixed=a.get('data-content-language','')
  if tag=='link' and a.get('hreflang')=='en':self.alternate=True
  if tag=='meta' and a.get('name')=='description' and JAPANESE.search(a.get('content','')) and not a.get('data-description-en'):self.metadata.append(a['content'])
  blocked=(tag in {'script','style','pre','code','math','title'} or a.get('data-site-language')=='ja' or a.get('data-language')=='ja' or a.get('lang')=='ja' and tag!='html' or a.get('data-site-lang')=='ja' or 'site-chrome' in a.get('class','').split() or 'data-ui-en' in a or a.get('hreflang')=='ja' or a.get('aria-hidden')=='true')
  if not blocked and not any(b for _,b in self.stack):
   for k in ['alt','title','aria-label','placeholder','label']:
    if JAPANESE.search(a.get(k,'')):self.attributes.append((a.get('id',''),k,a[k]))
  if tag not in VOID:self.stack.append((tag,blocked))
 def handle_endtag(self,tag):
  for i in range(len(self.stack)-1,-1,-1):
   if self.stack[i][0]==tag:self.stack=self.stack[:i];break
 def handle_data(self,text):
  text=' '.join(text.split())
  if text and JAPANESE.search(text) and not any(b for _,b in self.stack):self.hits.append(text)
def intentional(text):
 return text.startswith('Other names: ') or 'Chapman–Enskog（チャップマン–エンスコッグ）' in text

def audit(root):
 errors=[];pages=0;english=0;separate=0;original=0
 for p in sorted((root/'numerical-methods-atlas').rglob('*.html')):
  pages+=1;rel=p.relative_to(root/'numerical-methods-atlas').as_posix();s=English()
  # Large rendered equations cannot contain interface labels. Keep their tag so
  # exclusion is still explicit while avoiding repeated parsing of KaTeX trees.
  raw=p.read_text();raw=re.sub(r'<(script|style|math)\b[^>]*>[\s\S]*?</\1\s*>',lambda m:'<'+m[1]+'></'+m[1]+'>',raw)
  s.feed(raw)
  if '/ja/' in '/'+rel or s.fixed=='ja':
   separate+=1
   if not s.alternate:errors.append({'path':rel,'missing':'English alternate'})
   continue
  english+=1
  for text in s.hits:
   if intentional(text):original+=1
   else:errors.append({'path':rel,'text':text[:240]})
  for ident,key,value in s.attributes:
   if (rel,ident,key) not in DYNAMIC:errors.append({'path':rel,'attribute':key,'value':value})
  if rel not in IMMUTABLE:
   for text in s.metadata:
    if not intentional(text):errors.append({'path':rel,'metadata':text[:240]})
 # English names in authoritative bilingual records must not be Japanese
 # placeholders, even when a page explicitly preserves historical Japanese notes.
 def english_fields(value,path,file):
  if isinstance(value,dict):
   for key,child in value.items():
    if key=='en' and isinstance(child,str) and JAPANESE.search(child):errors.append({'path':file,'english_field':path+'.en','text':child[:240]})
    english_fields(child,path+'.'+key,file)
  elif isinstance(value,list):
   for i,child in enumerate(value):english_fields(child,path+'.'+str(i),file)
 for source in sorted((root/'catalog').glob('atlas-*.json')):english_fields(json.loads(source.read_text()),'',source.relative_to(root).as_posix())
 return {'passed':not errors,'html_pages':pages,'english_or_bilingual_pages':english,'separate_japanese_pages':separate,'original_term_nodes':original,'immutable_presentations':len(IMMUTABLE),'errors':errors}
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[1]);parser.add_argument('--output',type=Path);a=parser.parse_args();result=audit(a.root)
 if a.output:a.output.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
 print(json.dumps(result,ensure_ascii=False));raise SystemExit(0 if result['passed'] else 1)
