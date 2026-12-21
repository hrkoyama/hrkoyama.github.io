import {generateGroundedAnswer} from './answer-core.mjs?v=20261221-8';

const messages = {
  ja: {title:'AIによる出典付き回答',ask:'出典付きで回答',cancel:'中止',working:'資料を確認して回答を生成しています…',
    sources:'回答に使った出典',empty:'上の検索窓に質問を入力してください。',failed:'回答を生成できませんでした。検索結果は引き続き利用できます。もう一度お試しください。',
    invalid:'回答の出典を確認できなかったため、回答を表示しませんでした。検索結果の原資料を確認してください。',
    note:'AIが資料をもとに生成した回答です。引用番号から原資料と適用範囲を確認してください。',
    insufficient:'取得できた資料だけでは十分に答えられません。',notGenerated:'AIによる生成は行っていません。',card:'xCardを開く'},
  en: {title:'AI answer with sources',ask:'Answer with sources',cancel:'Stop',working:'Checking sources and generating an answer…',
    sources:'Sources used in this answer',empty:'Enter a question in the search box above.',failed:'The answer could not be generated. Search results remain available. Please try again.',
    invalid:'The answer was withheld because its source references could not be validated. Please check the original search results.',
    note:'AI-generated from the retrieved material. Follow the citation numbers to check the original sources and applicability.',
    insufficient:'The retrieved material is insufficient for a complete answer.',notGenerated:'No AI generation was performed.',card:'Open xCard'}
};
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
export function installAnswerUI({provider, language, query, filters, beforeAnswer, generate,
  disclosure = '', supported = true, unsupported = '', dispose = () => {}}) {
  const text = messages[language === 'en' ? 'en' : 'ja'];
  const section = element('section', undefined, 'xcard-answer');
  section.id = 'answer'; section.setAttribute('aria-labelledby', 'answer-heading');
  const title = element('h2', text.title); title.id = 'answer-heading';
  const actions = element('div', undefined, 'actions');
  const ask = element('button', text.ask); ask.type = 'button'; ask.id = 'answer-submit';
  const cancel = element('button', text.cancel); cancel.type = 'button'; cancel.hidden = true;
  const notice = element('p', disclosure, 'meta');
  if (!supported) {notice.textContent += ' ' + unsupported; ask.disabled = true;}
  const status = element('p', '', 'meta'); status.setAttribute('role', 'status');
  const body = element('div'); body.id = 'answer-content';
  actions.append(ask, cancel); section.append(title, notice, actions, status, body);
  document.querySelector('.toolbar').after(section);
  let controller, revision = 0;
  function reset() {
    ++revision; controller?.abort(); controller = null;
    cancel.hidden = true; ask.disabled = !supported; section.removeAttribute('aria-busy');
    status.textContent = ''; body.replaceChildren();
  }
  async function answer() {
    if (!supported) return;
    reset();
    const question = query.value.trim();
    if (!question) {status.textContent = text.empty; query.focus(); return;}
    beforeAnswer?.();
    const ticket = revision, active = new AbortController(); controller = active;
    ask.disabled = true; cancel.hidden = false; section.setAttribute('aria-busy', 'true');
    status.textContent = text.working;
    try {
      const result = await generateGroundedAnswer({provider, question, language,
        filters: filters(), signal: active.signal,
        generate: options => generate({...options, onProgress: message => {
          if (revision === ticket && !active.signal.aborted) status.textContent = message;
        }})});
      if (revision !== ticket || active.signal.aborted) return;
      status.textContent = result.generated ? text.note : text.notGenerated;
      if (result.status === 'insufficient_evidence') body.append(element('p', text.insufficient));
      for (const paragraph of result.paragraphs) {
        const p = element('p', paragraph.text);
        p.style.whiteSpace = 'pre-wrap';
        for (const id of paragraph.citations) {
          const a = element('a', ' [' + id.slice(1) + ']');
          a.href = '#answer-source-' + id;
          // Citation scrolling must not replace the catalog's query/card fragment.
          a.addEventListener('click', event => {
            event.preventDefault();
            document.getElementById('answer-source-' + id)?.scrollIntoView({block:'center'});
          });
          p.append(a);
        }
        body.append(p);
      }
      if (result.sources.length) {
        body.append(element('h3', text.sources));
        const list = element('ol');
        for (const source of result.sources) {
          const li = element('li'); li.id = 'answer-source-' + source.id;
          const link = element('a', '[' + source.id.slice(1) + '] ' + source.title);
          link.href = source.url;
          const card = element('a', text.card);
          card.href = '/numerical-methods-atlas/xcard/catalog/?lang=' + language + '#' + source.card_id;
          li.append(link, document.createTextNode(' · '), card,
            element('p', 'SHA-256: ' + source.sha256, 'meta'));
          const details = element('details'); details.append(element('summary', language === 'en' ? 'Passage supplied to the model' : 'AIに渡した出典本文'), element('p', source.context));
          li.append(details); list.append(li);
        }
        body.append(list);
      }
    } catch (error) {
      console.warn('NaN local AI:',error.name,String(error.message).slice(0,500));
      if (revision !== ticket || active.signal.aborted) return;
      status.textContent = error.publicMessage || (/citation|JSON|Answer contains|output budget/.test(error.message) ? text.invalid : text.failed);
    } finally {
      if (revision === ticket) {ask.disabled = !supported; cancel.hidden = true; section.removeAttribute('aria-busy'); controller = null;}
    }
  }
  ask.addEventListener('click', answer); cancel.addEventListener('click', reset);
  query.addEventListener('input', reset);
  for (const id of ['kind', 'state']) document.getElementById(id).addEventListener('input', reset);
  addEventListener('hashchange', () => {
    const next = new URLSearchParams(location.hash.slice(1));
    if ((next.get('q') || '') !== query.value) reset();
  });
  addEventListener('pagehide', () => {reset(); dispose();});
  return {answer, reset, section};
}
