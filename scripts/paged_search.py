"""Pack the general-query search layer one immutable text asset at a time."""
import hashlib
import json
import subprocess
from compact_search import encoded, encode_row_strings, encode_row_pool, encode_row_shapes, encode_row_literals


def pack(value):
    return encoded(encode_row_literals(encode_row_shapes(encode_row_pool(encode_row_strings(value)))))


def build_paged_search(root):
    rows = {kind: dict(record={}, vocabulary={}, unicode={}) for kind in ['atlas', 'site']}
    command = ['node', str(root/'scripts/build-paged-search.mjs')]
    with subprocess.Popen(command, cwd=root, stdout=subprocess.PIPE, text=True) as process:
        try:
            while True:
                line = process.stdout.readline(16_000_001)
                if not line:
                    break
                if len(line) > 16_000_000 or not line.endswith('\n'):
                    raise ValueError('Oversized general-search asset')
                record = json.loads(line)
                kind, category, value = record['kind'], record['type'], record['value']
                if kind not in rows or category not in ['record', 'vocabulary', 'unicode', 'index']:
                    raise ValueError('Invalid general-search asset')
                if category == 'index':
                    header = value['paged_search']
                    count = header['records']
                    for name, size in [('record', count), ('vocabulary', len(header['vocabulary_ends'])), ('unicode', 256)]:
                        if set(rows[kind][name]) != set(range(size)):
                            raise ValueError('Incomplete general-search layer')
                    header.update(record_hashes=[rows[kind]['record'][i] for i in range(count)],
                                  vocabulary_hashes=[rows[kind]['vocabulary'][i] for i in range(len(header['vocabulary_ends']))],
                                  unicode_directories=[rows[kind]['unicode'][i] for i in range(256)])
                    name = ('atlas-' if kind == 'atlas' else '') + 'paged-index.json'
                    (root/'search'/name).write_bytes(pack(value))
                    continue
                raw = pack(value) if category == 'record' else encoded(value)
                digest = hashlib.sha256(raw).hexdigest()
                target = root/'search/terms'/(digest+'.json')
                if target.exists():
                    if target.read_bytes() != raw:
                        raise ValueError('Changed immutable general-search asset')
                else:
                    target.write_bytes(raw)
                position = record['index']
                if position in rows[kind][category]:
                    raise ValueError('Duplicate general-search asset')
                rows[kind][category][position] = digest
            if process.wait() != 0:
                raise ValueError('General-search generation failed')
        except BaseException:
            process.kill()
            process.wait()
            raise
