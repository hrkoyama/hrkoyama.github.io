import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';

test('long-token locality preserves every complete vocabulary token and its text channels', () => {
  const result = execFileSync(process.env.PYTHON || 'python3', ['-B','-c', String.raw`
import sys,json
sys.path.insert(0,'scripts')
from compact_search import order_vocabulary,pack_term_memberships
tokens=['short','別の長い日本語の文章です。'*8,'同じ章にある長い日本語の文章です。'*8,'最後の章の長い日本語の文章です。'*8,'another']
words={word:i for i,word in enumerate(tokens)}
rows=[{'search_terms':{'ja':[0,1,2],'en':[0,4]}},{'search_terms':[2,3,4]}]
order=order_vocabulary(words,rows)
assert set(order)==set(tokens) and len(order)==len(tokens)
old={word:[] for word in words};channel=0
for row in rows:
 values=row['search_terms']
 for indices in (values.values() if isinstance(values,dict) else [values]):
  for i in indices:old[tokens[i]].append(channel)
  channel+=1
positions={word:i for i,word in enumerate(order)}
new={word:[] for word in order};channel=0;remapped=[]
for row in rows:
 values=row['search_terms'];mapping=isinstance(values,dict);out={}
 for language,indices in (values.items() if mapping else [(None,values)]):
  ids=sorted(positions[tokens[i]] for i in indices)
  for i in ids:new[order[i]].append(channel)
  out[language]=ids;channel+=1
 remapped.append({'search_terms':out if mapping else out[None]})
assert old==new
_,header=pack_term_memberships(remapped,len(order))
assert header['term_channel_count']==3
print(json.dumps({'whole_tokens_preserved':True,'memberships_preserved':True,'channels':channel}))
`], {cwd:new URL('../',import.meta.url),encoding:'utf8'});
  assert.deepEqual(JSON.parse(result), {whole_tokens_preserved:true,memberships_preserved:true,channels:3});
});
