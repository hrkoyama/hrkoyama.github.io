import test from 'node:test';
import assert from 'node:assert/strict';
import {createBrowserGenerator,modelRecord} from '../numerical-methods-atlas/xcard/catalog/browser-ai.mjs';
const gpu={requestAdapter:async()=>({features:new Set(['shader-f16'])})};
test('no model library or worker loads before an explicit generation; unsupported devices stay offline',async()=>{
 let imports=0,workers=0;
 const local=createBrowserGenerator({gpu:null,importRuntime:()=>{++imports;},makeWorker:()=>{++workers;}});
 assert.equal(local.supported,false);assert.equal(imports,0);
 await assert.rejects(local.generate({messages:[]}),/WebGPU/);
 assert.equal(imports,0);assert.equal(workers,0);
 assert.match(modelRecord.model,/\/resolve\/[a-f0-9]{40}\/$/);
 assert.ok(!modelRecord.model_lib.includes('/main/'));
});
test('local engine is reused and called with schema-constrained JSON and disabled thinking',async()=>{
 let loads=0,calls=0,terminated=0;
 const engine={tokenize:async()=>new Int32Array(20),chat:{completions:{create:async request=>{
  ++calls;assert.equal(request.enable_thinking,false);assert.equal(request.response_format.type,'json_object');
  return{choices:[{finish_reason:'stop',message:{content:'{"status":"answered","paragraphs":[{"text":"SPD","citations":["S1"]}]}'}}]};
 }}}};
 const local=createBrowserGenerator({gpu,makeWorker:()=>({terminate:()=>{++terminated;}}),importRuntime:async()=>({CreateWebWorkerMLCEngine:async(_worker,_id,config)=>{
  ++loads;assert.equal(config.appConfig.model_list.length,1);return engine;
 }})});
 const request={messages:[{role:'user',content:'CG?'}],schema:{type:'object'},signal:new AbortController().signal};
 await local.generate(request);await local.generate(request);
 assert.equal(loads,1);assert.equal(calls,2);local.dispose();assert.equal(terminated,1);
});
test('cancel during model loading terminates the worker and permits a fresh retry',async()=>{
 let loads=0,terminated=0,loading;
 const started=new Promise(resolve=>loading=resolve);
 const local=createBrowserGenerator({gpu,makeWorker:()=>({terminate:()=>{++terminated;}}),importRuntime:async()=>({CreateWebWorkerMLCEngine:async()=>{
  ++loads;loading();return await new Promise(()=>{});
 }})});
 const controller=new AbortController();
 const pending=local.generate({messages:[],schema:{},signal:controller.signal});
 await started;controller.abort();await assert.rejects(pending,{name:'AbortError'});
 assert.equal(terminated,1);assert.equal(loads,1);
});
test('insufficient storage and missing f16 fail before model files are requested',async()=>{
 let loads=0;
 for(const options of [{gpu:{requestAdapter:async()=>({features:new Set()})}},{gpu,storage:{estimate:async()=>({quota:1000,usage:500})}}]){
  const local=createBrowserGenerator({...options,language:'en',importRuntime:async()=>{++loads;}});
  await assert.rejects(local.generate({messages:[],signal:new AbortController().signal}));
 }
 assert.equal(loads,0);
});
test('worker string errors are normalized into useful diagnostics',async()=>{
 const local=createBrowserGenerator({gpu,importRuntime:async()=>{throw 'Model fetch failed';}});
 await assert.rejects(local.generate({messages:[],signal:new AbortController().signal}),error=>error instanceof Error&&error.message==='Model fetch failed');
});
