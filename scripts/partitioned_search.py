"""Generate selective browser-search assets after the existing complete indexes.

Only an explicit site-generation operation calls this; no numerical execution.
"""
import json
import hashlib
import subprocess
from compact_search import (encoded, encode_row_strings, encode_row_pool,
                            encode_row_shapes, encode_row_literals, pack_vocabulary,
                            pack_term_memberships, encode_vocabulary_alphabet,
                            encode_vocabulary_columns, order_vocabulary)


def encode_partitioned_search(root):
    for name in ['atlas-route-index.json', 'route-index.json']:
        path = root/'search'/name
        value = json.loads(path.read_text())
        header = value['partitioned_search']
        words = header.pop('fallback')['words']
        rows = [{'search_terms': []} for _ in range(header['records'])]
        for term_id, (_, ids) in enumerate(words):
            for row_id in ids:
                rows[row_id]['search_terms'].append(term_id)
        original = {word: term_id for term_id, (word, _) in enumerate(words)}
        ordered = order_vocabulary(original, rows)
        positions = {word: term_id for term_id, word in enumerate(ordered)}
        remap = {old: positions[word] for word, old in original.items()}
        for row in rows:
            row['search_terms'] = sorted(remap[index] for index in row['search_terms'])
        rows, membership = pack_term_memberships(rows, len(words))
        fallback = {'format': 'compact-search-v1', 'kind': 'site',
                    'documents': rows, 'terms': pack_vocabulary(ordered),
                    'vocabulary_encoding': 'unicode-prefix-flat-v1', **membership}
        raw = encoded(encode_vocabulary_columns(encode_vocabulary_alphabet(fallback)))
        key = hashlib.sha256(raw).hexdigest()
        target = root/'search/terms'/(key+'.json')
        if target.exists():
            assert target.read_bytes() == raw, 'Changed immutable search vocabulary'
        else:
            target.write_bytes(raw)
        header['fallback'] = key
        path.write_bytes(encoded(encode_row_literals(encode_row_shapes(
            encode_row_pool(encode_row_strings(value))))))


def build_partitioned_search(root):
    subprocess.run(['node', str(root/'scripts/build-query-shards.mjs')], cwd=root, check=True)
    encode_partitioned_search(root)
