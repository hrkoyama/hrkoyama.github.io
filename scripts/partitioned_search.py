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
    build_method_search(root)
    from paged_search import build_paged_search
    build_paged_search(root)


def build_method_search(root):
    """Pack one proven identity corpus at a time; never retain raw bundle copies."""
    indexes = {}
    checks = {}
    command = ['node', str(root/'scripts/build-method-search.mjs')]
    with subprocess.Popen(command, cwd=root, stdout=subprocess.PIPE, text=True) as process:
        try:
            while True:
                line = process.stdout.readline(16_000_001)
                if not line:
                    break
                if len(line) > 16_000_000 or not line.endswith('\n'):
                    raise ValueError('Oversized method-query corpus')
                record = json.loads(line)
                kind, key, value = record['kind'], record['key'], record['value']
                if kind not in ['atlas', 'site'] or value['method_query']['query'] != key:
                    raise ValueError('Invalid method-query record')
                header = value['method_query']
                raw = encoded(encode_row_literals(encode_row_shapes(
                    encode_row_pool(encode_row_strings(value)))))
                sha = hashlib.sha256(raw).hexdigest()
                target = root/'search/terms'/(sha+'.json')
                if target.exists():
                    assert target.read_bytes() == raw, 'Changed immutable method-query corpus'
                else:
                    target.write_bytes(raw)
                if kind not in indexes:
                    indexes[kind] = {'format': 'method-search-routes-v1', 'kind': kind,
                                     'source_sha256': header['source_sha256'],
                                     'methods': record['methods'], 'raw_queries': record['raw_queries'],
                                     'normalized_queries': record['normalized_queries'], 'queries': []}
                index = indexes[kind]
                if header['source_sha256'] != index['source_sha256']:
                    raise ValueError('Mixed method-query source')
                index['queries'].append([key, sha])
                expected = record['checks']
                if set(expected) != {'ja/atlas', 'ja/all', 'en/atlas', 'en/all'} or any(
                        not isinstance(value, str) or len(value) != 64 or
                        any(c not in '0123456789abcdef' for c in value) for value in expected.values()):
                    raise ValueError('Invalid full-corpus result checks')
                checks.setdefault(kind, []).append([key, expected])
            if process.wait() != 0:
                raise ValueError('Method-query equivalence verification failed')
        except BaseException:
            process.kill()
            process.wait()
            raise
    if set(indexes) != {'atlas', 'site'}:
        raise ValueError('Missing method-query corpus')
    for kind, index in indexes.items():
        if len(index['queries']) != index['normalized_queries']:
            raise ValueError('Incomplete registered-query coverage')
        name = 'atlas-method-routes.json' if kind == 'atlas' else 'method-routes.json'
        (root/'search'/name).write_bytes(encoded(index))
        name = 'atlas-method-checks.json' if kind == 'atlas' else 'method-checks.json'
        (root/'search'/name).write_bytes(encoded({**index, 'format': 'method-search-checks-v1',
                                               'queries': checks[kind]}))
