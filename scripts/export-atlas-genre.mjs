// Export the canonical bilingual corpus without creating any per-query assets.
import {readFileSync} from 'node:fs';
import {unpackSearchIndex} from '../search/compact-index.mjs';
import {atlasDocuments} from '../search/engine.mjs';
const index=unpackSearchIndex(JSON.parse(readFileSync(new URL('../search/atlas-query-index.json',import.meta.url),'utf8')));
for(const document of atlasDocuments(index))process.stdout.write(JSON.stringify(document)+'\n');
