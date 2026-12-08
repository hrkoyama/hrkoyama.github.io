"""Isolation, freshness and completeness contracts for the new search format."""
import gzip
import hashlib
import json
import os
from pathlib import Path
import shutil
import tempfile
import unittest

from genre_search import build, check, normalize, FORMAT, ROOT_MANIFEST

SOURCE = Path(__file__).resolve().parents[1]


class GenreSearchTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory(prefix='genre-search-', dir=os.environ.get('TMPDIR'))
        self.addCleanup(self.temporary.cleanup)
        self.root = Path(self.temporary.name)
        for name in ['catalog/search-genres.json', 'scripts/genre_search.py', 'scripts/build-search.py',
                     'scripts/public_search_documents.py', 'scripts/export-atlas-genre.mjs', 'frontend/search/engine.mjs']:
            target = self.root/name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(SOURCE/name, target)
        self.inputs = {'hpci': {'hpci-policy/comparison.json'}, 'atlas': {'catalog/atlas-example.json'}}
        for name in set().union(*self.inputs.values()):
            target = self.root/name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text('{}')
        self.urls = ['/hpci-policy/', '/numerical-methods-atlas/ja/example/']
        self.sitemap()
        self.documents = [
            {'url': self.urls[0], 'title': '計算科学政策 Sequoia', 'titleEn': 'Computing policy',
             'text': 'Roadrunnerを保持。セコイア Sequoia は2012年。', 'lang': 'both'},
            {'url': self.urls[1], 'title': '共役勾配法 conjugate gradient',
             'text': 'Unicode 𠮷野と共役勾配法、Sod shock tube and café.', 'lang': 'ja'}]

    def sitemap(self):
        (self.root/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
            ''.join('<url><loc>https://hrkoyama.github.io'+url+'</loc></url>' for url in self.urls)+'</urlset>')

    def initial(self):
        return build(self.root, self.documents, self.inputs, atlas=[])

    def asset(self, value):
        return json.loads((self.root/value['url'].lstrip('/')).read_text())

    def test_policy_edit_cannot_change_another_genre(self):
        before = self.initial()
        old = {g['id']: g for g in before['genres']}
        paths = {p for p in self.root.rglob('*') if p.is_file()}
        changed = dict(self.documents[0], text='RoadrunnerとSequoiaを掲載。2013年の機密業務も区別。')
        after = build(self.root, [changed], self.inputs, selected=['hpci'])
        current = {g['id']: g for g in after['genres']}
        self.assertNotEqual(old['hpci'], current['hpci'])
        self.assertEqual({k:v for k,v in old.items() if k!='hpci'}, {k:v for k,v in current.items() if k!='hpci'})
        additions = {p for p in self.root.rglob('*') if p.is_file()} - paths
        self.assertTrue(all('/hpci/' in str(p) for p in additions))
        self.assertLessEqual(len(additions), 12)
        self.assertTrue(all(p.exists() for p in paths), 'Published immutable files must be retained')
        self.assertEqual(check(self.root)['genres'], sorted(old))

    def test_receipts_reject_changed_sources_without_regenerating(self):
        self.initial()
        before = (self.root/ROOT_MANIFEST).read_bytes()
        (self.root/'hpci-policy/comparison.json').write_text('{"changed":true}')
        with self.assertRaisesRegex(ValueError, 'Stale search input'):
            check(self.root, ['hpci'])
        self.assertEqual(before, (self.root/ROOT_MANIFEST).read_bytes())
        check(self.root, ['atlas'])

    def test_page_inventory_is_projected_by_genre(self):
        self.initial()
        self.urls.append('/hpci-policy/new.html')
        self.sitemap()
        check(self.root, ['atlas'])
        with self.assertRaisesRegex(ValueError, 'Changed genre page inventory'):
            check(self.root, ['hpci'])

    def test_assets_are_hash_bound_and_compressed_bytes_recover_exactly(self):
        result = self.initial()
        for entry in result['genres']:
            descriptor = entry['overview']
            raw = (self.root/descriptor['url'].lstrip('/')).read_bytes()
            self.assertEqual(hashlib.sha256(raw).hexdigest(), descriptor['sha256'])
            self.assertEqual(gzip.decompress((self.root/descriptor['gzip'].lstrip('/')).read_bytes()), raw)
        descriptor = result['genres'][0]['overview']
        (self.root/descriptor['url'].lstrip('/')).write_bytes(b'corrupt')
        with self.assertRaisesRegex(ValueError, 'integrity mismatch'):
            check(self.root)

    def test_unicode_grams_include_supplementary_characters_and_nfkc(self):
        result = self.initial()
        entry = next(g for g in result['genres'] if g['id']=='atlas')
        corpus = self.asset(entry['manifest'])['views']['site']
        for bucket, desc in corpus['documents'].items():
            document = self.asset(desc)['documents'][0]
            for gram in ['𠮷野と', '共役勾', 'sod']:
                shard = int(hashlib.sha256(gram.encode()).hexdigest()[:2], 16) % corpus['routing_shards']
                route = self.asset(corpus['routing'][str(shard)])
                self.assertTrue(int(route['grams'][gram], 16) & (1 << int(bucket)))
            self.assertIn('sod', document['_search_vocabulary'])
        self.assertEqual(normalize('ＳＯＤ—Shock\u3000ＴＵＢＥ'), 'sod shock tube')

    def test_overview_has_an_explicit_budget_and_never_contains_full_body(self):
        doc = dict(self.documents[0], text='Sequoia '+('private-to-full-text '*1000))
        result = build(self.root, [doc], self.inputs, atlas=[])
        entry = next(g for g in result['genres'] if g['id']=='hpci')
        overview = self.asset(entry['overview'])['documents'][0]
        self.assertLessEqual(len(overview['text']), 180)
        self.assertLessEqual(result['overview_gzip_bytes'], result['overview_gzip_budget_bytes'])
        self.assertNotIn('source_sha256', json.dumps(self.asset(entry['manifest'])))
        cfg = self.root/'catalog/search-genres.json'
        data = json.loads(cfg.read_text()); data['overview_gzip_budget_bytes'] = 1
        cfg.write_text(json.dumps(data))
        with self.assertRaisesRegex(ValueError, 'Overview exceeds'):
            build(self.root, [doc], self.inputs, atlas=[])

    def test_external_or_traversal_targets_are_rejected(self):
        for url in ['https://attacker.invalid/page', '//attacker.invalid/page', '/hpci-policy/../private']:
            with self.subTest(url=url), self.assertRaises(ValueError):
                build(self.root, [dict(self.documents[0], url=url)], self.inputs, atlas=[])


if __name__ == '__main__':
    unittest.main()
