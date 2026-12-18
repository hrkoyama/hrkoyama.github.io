import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {decorateAtlasInterface} from './atlas-interface-language.mjs';
import {decorateSite,immutablePresentations} from './site-chrome.mjs';
import {readFileSync} from 'node:fs';
test('Atlas labels localize idempotently while code, recorded values and existing translations stay intact',()=>{
 const input='<main><table><th>量 / metric</th><td>0.000125</td><th>判定 / check</th></table><a>ファイル目録 / Manifest</a><pre><code>量 / metric</code></pre><script>const label="<b>量 / metric</b>";</script><span data-ui-ja="量" data-ui-en="Metric">量 / metric</span></main>';
 const result=decorateAtlasInterface(input);
 assert.ok(result.includes('<th><span data-ui-ja="量" data-ui-en="Metric">量 / metric</span></th>'));
 assert.ok(result.includes('<td>0.000125</td>'));
 assert.ok(result.includes('<pre><code>量 / metric</code></pre>'));
 assert.ok(result.includes('<script>const label="<b>量 / metric</b>";</script>'));
 assert.equal(decorateAtlasInterface(result),result);
});
test('English descriptions reuse authored introductions, escape attributes and leave Japanese text intact',()=>{
 const input='<meta name="description" content="日本語の説明"><section data-site-language="en"><h1>Test</h1><p class="resource-status">Planned</p><p class="intro">Read &quot;x&quot; and <strong>its conditions</strong>.</p><nav></nav></section>';
 const result=decorateAtlasInterface(input);
 assert.ok(result.includes('data-description-ja="日本語の説明"'));
 assert.ok(result.includes('data-description-en="Read &quot;x&quot; and its conditions ."'));
 assert.equal(decorateAtlasInterface(result),result);
});
test('Atlas-only decoration preserves unrelated pages and frozen presentation bytes',()=>{
 const input='<html><head><title>Fixture</title></head><body><main><a>量 / metric</a></main></body></html>';
 assert.ok(!decorateSite(input,{pagePath:'hpci-policy/index.html'}).includes('data-ui-en="Metric"'));
 assert.ok(decorateSite(input,{pagePath:'numerical-methods-atlas/example/index.html'}).includes('data-ui-en="Metric"'));
 for(const [path,{sha256}]of immutablePresentations){
  const html=readFileSync(new URL('../'+path,import.meta.url),'utf8');assert.equal(decorateSite(html,{pagePath:path}),html);
 }
});
test('every published Atlas HTML route has an English interface or an English counterpart',()=>{
 const result=spawnSync(process.env.PYTHON||'python3',['-B','scripts/audit-atlas-english.py'],{encoding:'utf8',maxBuffer:1024*1024});
 assert.equal(result.status,0,result.stdout+result.stderr);
 const report=JSON.parse(result.stdout);assert.ok(report.html_pages>=946);assert.equal(report.errors.length,0);
});

test('native search extracts localized interface labels while retaining numerical and original text',()=>{
 const code=String.raw`
import runpy,sys
sys.path.insert(0,'scripts')
parser=runpy.run_path('scripts/build-atlas-search.py')['PublishedText']
for language,label in [('en','Metric'),('ja','量')]:
 p=parser(language);p.feed('<main><h1>Reference</h1><table><th><span data-ui-ja="量" data-ui-en="Metric">量 / metric</span></th><td>0.125</td></table><p>Original alias</p></main>')
 text=''.join(p.parts)
 assert label in text and '0.125' in text and 'Original alias' in text
 assert '量 / metric' not in text
 if language=='en':assert '量' not in text
 raw=parser(language);raw.feed('<main><h1>Reference</h1><table><th>量 / metric</th><td>0.125</td></table><p>Original alias</p></main>')
 assert ''.join(raw.parts)==text, 'Index differs before and after chrome decoration'
print('localized search extraction passed')
`;
 const result=spawnSync(process.env.PYTHON||'python3',['-B','-c',code],{encoding:'utf8'});
 assert.equal(result.status,0,result.stdout+result.stderr);
});
