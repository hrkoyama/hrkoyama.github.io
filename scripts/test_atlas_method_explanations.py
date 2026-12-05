"""Editorial transformation checks: synthetic HTML/JSON, no scientific runner."""
import copy
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import atlas_method_explanations as m

ROOT = Path(__file__).resolve().parents[1]


class EditorialNotes(unittest.TestCase):
    def setUp(self):
        self.note = {'id': 'example', 'methods': ['example'], 'chapter': 'chapter', 'anchor': 'kept',
                     'title': {'ja': '条件', 'en': 'Condition'},
                     'blocks': [{'paragraph': {'ja': '<入力は本文>', 'en': '<input is prose>'}}, {'formula': 'x=y'}],
                     'references': []}
        self.rendered = {'example': ['<span class="katex">math</span>']}

    def apply(self, value):
        return m.apply_html(value, [self.note], 'en', self.rendered, {'example'})

    def test_section_boundaries_and_exact_reversibility(self):
        for original in [
            '<article><h2 id="kept">A</h2><p>Saved result 1.2345.</p><h3>B</h3><p>Kept.</p><h2 id="next">C</h2></article>',
            '<article><section><h2 id="kept">A</h2><p>Kept.</p></section><section><h2 id="next">B</h2></section></article>',
            '<h2 id="kept">A</h2><p>Kept.</p>',
        ]:
            updated = self.apply(original)
            self.assertEqual(m.strip_html_notes(updated, {'example'}), original)
            self.assertEqual(self.apply(updated), updated)
            self.assertEqual(updated.count('id="kept"'), 1)
            self.assertLess(updated.index('id="kept"'), updated.index('id="equation-note-example"'))
            if 'id="next"' in original:
                self.assertLess(updated.index('id="equation-note-example"'), updated.index('id="next"'))
            if '<section>' in original:
                self.assertLess(updated.index('id="equation-note-example"'), updated.index('</section>'))
            self.assertIn('&lt;input is prose&gt;', updated)
            self.assertNotIn('<input ', updated)

    def test_ambiguous_or_missing_anchor_fails(self):
        for value in ['<h2 id="other">A</h2>', '<h2 id="kept">A</h2><h2 id="kept">B</h2>']:
            with self.assertRaises(ValueError):
                self.apply(value)

    def test_unknown_or_unpaired_note_fails(self):
        known = '<!-- method-explanation:example -->math<!-- /method-explanation:example -->'
        for value in ['<!-- method-explanation:other --><p>x</p><!-- /method-explanation:other -->',
                      '<!-- method-explanation:example -->unclosed', known+known]:
            with self.assertRaises(ValueError):
                m.strip_html_notes(value, {'example'})

    def test_markdown_keeps_original_bytes_and_complete_tex(self):
        original = '# Saved chapter\n\n$$\nz<2\n$$\n'
        block = m.markdown_notes([self.note], 'en')
        updated = original+block
        self.assertEqual(m.strip_markdown_notes(updated), original)
        self.assertEqual(m.strip_markdown_notes(updated)+block, updated)
        self.assertIn('$$\nx=y\n$$', updated)
        self.assertIn('https://hrkoyama.github.io/numerical-methods-atlas/en/read/chapter/#kept', updated)
        with self.assertRaises(ValueError):
            m.strip_markdown_notes(updated+block)

    def test_registry_coverage_and_canonical_routes_are_required(self):
        valid = m.load_catalog(ROOT)
        registry = json.loads((ROOT/'catalog/atlas-methods.json').read_text())
        with tempfile.TemporaryDirectory(prefix='editorial-schema-') as temporary:
            root = Path(temporary); (root/'catalog').mkdir()
            (root/'catalog/atlas-methods.json').write_text(json.dumps(registry))
            for kind in ['missing-review', 'changed-anchor', 'executable-block', 'missing-language']:
                value = copy.deepcopy(valid)
                if kind == 'missing-review': value['reviewed_methods'].pop()
                elif kind == 'changed-anchor': value['notes'][0]['anchor'] = 'unreviewed'
                elif kind == 'executable-block': value['notes'][0]['blocks'].append({'script': 'run()'})
                else: del value['notes'][0]['title']['ja']
                (root/m.SOURCE).write_text(json.dumps(value))
                with self.assertRaises(ValueError): m.load_catalog(root)

    def test_all_formats_share_notes_and_retain_scientific_metadata(self):
        data = {'notes': [self.note]}
        original = '<article><h2 id="kept">A</h2><p>Original.</p></article>'
        with tempfile.TemporaryDirectory(prefix='editorial-formats-') as temporary:
            root = Path(temporary); (root/'catalog').mkdir(); (root/m.SOURCE).write_text('source')
            atlas = root/'numerical-methods-atlas'
            scientific = {'source_sha256': 'historical', 'implementation_status': {'example': 'planned'},
                          'measurements': [1.2345], 'headings': [{'id': 'kept', 'title': 'A'}]}
            for language in m.LANGUAGES:
                directory = atlas/language/'read/chapter'; directory.mkdir(parents=True)
                (directory/'index.html').write_text(original)
                (directory/'index.json').write_text(json.dumps({**scientific, 'html': original}))
                (directory/'index.md').write_text('# Original\n')
                (atlas/f'content.{language}.json').write_text(json.dumps({'chapter': {**scientific, 'html': original}}))
            with patch.object(m, 'load_catalog', return_value=data), patch.object(m, 'render_math', return_value=self.rendered):
                m.build(root)
                once = {str(p.relative_to(root)): p.read_bytes() for p in root.rglob('*') if p.is_file()}
                m.build(root)
                self.assertEqual(once, {str(p.relative_to(root)): p.read_bytes() for p in root.rglob('*') if p.is_file()})
            for language in m.LANGUAGES:
                directory = atlas/language/'read/chapter'
                for entry in [json.loads((directory/'index.json').read_text()), json.loads((atlas/f'content.{language}.json').read_text())['chapter']]:
                    for key, value in scientific.items(): self.assertEqual(entry[key], value)
                    self.assertEqual(m.strip_html_notes(entry['html'], {'example'}), original)
                    self.assertIn('equation-note-example', entry['html'])
                    self.assertIn(m.SOURCE, entry['explanation_source_sha256'])
            self.assertEqual((atlas/'content.json').read_bytes(), (atlas/'content.en.json').read_bytes())


if __name__ == '__main__':
    unittest.main()
