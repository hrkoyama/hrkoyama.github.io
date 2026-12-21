/* Browser-local inference only: no hosted completion API, key or billing path. */
export const modelRecord = Object.freeze({
  model_id: 'Qwen3-1.7B-q4f16_1-MLC',
  model: 'https://huggingface.co/mlc-ai/Qwen3-1.7B-q4f16_1-MLC/resolve/80b3abcec6c3b3f5355dc0cc99cc4fb578f192bc/',
  model_lib: 'https://raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/b8abdcc3cf23f1ad9ad72c865377d246961ffdc4/web-llm-models/v0_2_87/base/Qwen3-1.7B-q4f16_1_cs1k-webgpu.wasm',
  overrides: {context_window_size: 8192},
  integrity: {
    config: 'sha256-9ecmtQNj/6roPwY61A3bZzlOfaCQ0lHPVJpp1fiZ1Yo=',
    model_lib: 'sha256-Nj9Nu3ifBRjlIpXR9GhdLWH+rkrE4qapViHkrylFC9c=',
    tokenizer: {'tokenizer.json': 'sha256-rrEzB6cazY/oGGHZStVKtonfdzMYgJ7tPL55S0SS2uQ='},
    onFailure: 'error'
  }
});
const messages = {
  ja: {
    disclosure:'API利用料・登録・APIキーは不要です。「出典付きで回答」を押すと、初回のみ約1GBのAIモデルを取得し、この端末で回答を生成します。質問・出典本文は回答用サーバーへ送信しません。モデルはQwen3-1.7Bです。',
    unsupported:'端末内AIにはWebGPUとshader-f16に対応したブラウザ・端末が必要です。通常のxCard検索は利用できます。',
    storage:'AIモデルを保存する空き容量が不足しています。通常のxCard検索をご利用ください。',
    loading:'端末内AIを準備しています。初回は約1GBをダウンロードします…',
    progress:percent=>'端末内AIを準備中：'+percent+'%（初回は約1GB）',
    generating:'この端末で出典付き回答を生成しています…',
    tooLong:'この小型モデルで扱える資料量を超えました。手法名や資源IDを指定して質問を絞ってください。',
    timeout:'端末内AIの処理が時間内に完了しませんでした。検索結果を利用するか、もう一度お試しください。'
  },
  en: {
    disclosure:'No API fees, account or API key. “Answer with sources” downloads about 1 GB on first use and runs the model on this device. Questions and source passages are not sent to an answer server. Model: Qwen3-1.7B.',
    unsupported:'Local AI needs a browser and device supporting WebGPU and shader-f16. Normal xCard search remains available.',
    storage:'Not enough storage is available for the AI model. Normal xCard search remains available.',
    loading:'Preparing local AI. First use downloads about 1 GB…',
    progress:percent=>'Preparing local AI: '+percent+'% (about 1 GB on first use)',
    generating:'Generating a source-linked answer on this device…',
    tooLong:'The source context exceeds this small model’s limit. Narrow the question with a method name or resource ID.',
    timeout:'Local AI did not finish within the time limit. Use the search results or try again.'
  }
};
function publicError(message) {const error = Error(message); error.publicMessage = message; return error;}
export function createBrowserGenerator({language = 'ja', gpu = globalThis.navigator?.gpu,
  storage = globalThis.navigator?.storage,
  makeWorker = () => new Worker(new URL('./browser-ai-worker.mjs?v=20261221-8', import.meta.url), {type:'module'}),
  importRuntime = () => import('./vendor/webllm-0.2.89.mjs')
} = {}) {
  const text = messages[language === 'en' ? 'en' : 'ja'];
  let session, busy = false;
  function dispose() {
    const previous = session; session = undefined;
    previous?.worker.terminate();
  }
  async function generate({messages: prompt, schema, signal, onProgress = () => {}}) {
    if (!gpu) throw publicError(text.unsupported);
    if (busy) throw Error('Local AI is already running');
    busy = true;
    let timer;
    const aborted = () => {dispose();};
    const cancelled = new Promise((_, reject) => {
      const cancel = () => {aborted(); reject(signal.reason || new DOMException('Aborted', 'AbortError'));};
      if (signal?.aborted) cancel();
      else signal?.addEventListener('abort', cancel, {once:true});
      aborted.cleanup = () => signal?.removeEventListener('abort', cancel);
    });
    const timedOut = new Promise((_, reject) => {
      timer = setTimeout(() => {dispose(); reject(publicError(text.timeout));}, 600000);
    });
    const guard = promise => Promise.race([promise, cancelled, timedOut]);
    try {
      signal?.throwIfAborted();
      if (!session) {
        const adapter = await guard(gpu.requestAdapter());
        if (!adapter?.features.has('shader-f16')) throw publicError(text.unsupported);
        const estimate = await guard(storage?.estimate?.() || Promise.resolve({}));
        if (estimate.quota && estimate.quota - (estimate.usage || 0) < 1100000000) throw publicError(text.storage);
        onProgress(text.loading);
        const runtime = await guard(importRuntime());
        signal?.throwIfAborted();
        const current = {worker:makeWorker(), engine:null}; session = current;
        current.engine = await guard(runtime.CreateWebWorkerMLCEngine(current.worker, modelRecord.model_id, {
          appConfig:{model_list:[modelRecord],cacheBackend:'indexeddb'}, logLevel:'ERROR',
          initProgressCallback:progress=>onProgress(text.progress(Math.max(0, Math.min(100, Math.round(progress.progress * 100)))))
        }, {context_window_size:8192}));
      }
      const engine = session.engine;
      // Count real tokenizer tokens before inference; reserve space for JSON output.
      const tokens = await guard(engine.tokenize(prompt.map(message=>message.content).join('\n')));
      if (tokens.length > 6800) throw publicError(text.tooLong);
      onProgress(text.generating);
      const result = await guard(engine.chat.completions.create({messages:prompt,
        temperature:0.1, max_tokens:768, enable_thinking:false,
        response_format:{type:'json_object',schema:JSON.stringify(schema)}}));
      signal?.throwIfAborted();
      if (result.choices?.[0]?.finish_reason !== 'stop') throw Error('Answer output budget exceeded');
      return result.choices[0].message.content;
    } catch (error) {
      dispose(); throw error instanceof Error ? error : Error(typeof error === 'string' ? error : JSON.stringify(error));
    } finally {
      clearTimeout(timer); aborted.cleanup?.(); busy = false;
    }
  }
  return {generate, dispose, supported:!!gpu, disclosure:text.disclosure, unsupported:text.unsupported};
}
