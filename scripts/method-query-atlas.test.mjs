import test from 'node:test';
import {verifyMethodQueryCorpus} from './method-query-assertions.mjs';
// Full-source generation freezes every result sequence/score for both languages
// and scopes. Runtime checks reuse those receipts and independently compare all
// metadata fields, with legacy-engine checks for every method ID.
test('atlas: every literal identity preserves results and scores in both languages and scopes',async()=>{await verifyMethodQueryCorpus('atlas');});
