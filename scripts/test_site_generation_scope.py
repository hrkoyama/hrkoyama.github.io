"""Exercise the real staged-snapshot transaction on a small policy checkout."""
import importlib.util
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

SOURCE=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(SOURCE/'scripts'))
spec=importlib.util.spec_from_file_location('genre_prepare_indexes',SOURCE/'scripts/prepare-indexes.py')
prepare_module=importlib.util.module_from_spec(spec)
sys.modules[spec.name]=prepare_module
spec.loader.exec_module(prepare_module)


class MissingBaselineTests(unittest.TestCase):
    def test_missing_baseline_metadata_stops_instead_of_selecting_a_full_build(self):
        from site_generation_scope import generation_scope
        class Missing:
            def git(self,*args):
                if args[0]=='diff':return b'catalog/site-build-pipeline.json\0'
                raise OSError('baseline metadata is not materialized')
        with self.assertRaises(OSError):
            generation_scope(Missing(),'a'*40,{'search/genres/manifest.json':object()},'b'*40)


@unittest.skipUnless((SOURCE/'search/genres/manifest.json').is_file(),'requires generated genre data')
class ScopedPreparationTests(unittest.TestCase):
    def setUp(self):
        self.temporary=tempfile.TemporaryDirectory(prefix='genre-transaction-',dir=os.environ.get('TMPDIR'))
        self.addCleanup(self.temporary.cleanup)
        self.root=Path(self.temporary.name)
        files=['scripts/atlas-interface-labels.json','site.css','site.js','favicon.svg','sitemap.xml','catalog/search-genres.json',
               'catalog/atlas-methods.json','search/genres/manifest.json',
               'numerical-methods-atlas/home-overview.js']
        for directory in ['hpci-policy','frontend/search','search/genres/hpci']:
            files += [p.relative_to(SOURCE).as_posix()for p in (SOURCE/directory).rglob('*')if p.is_file()]
        for directory in ['scripts','search']:
            files += [p.relative_to(SOURCE).as_posix()for p in (SOURCE/directory).iterdir()
                      if p.is_file()and p.suffix in {'.py','.mjs','.css','.js'}]
        files += ['search/index.html','search/asset-manifest.json']
        files += [row['output']for row in json.loads((SOURCE/'search/asset-manifest.json').read_text())['modules']]
        for name in set(files):
            path=self.root/name;path.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(SOURCE/name,path)
        from search_assets import build_search_assets
        build_search_assets(self.root)
        (self.root/'README.md').write_text('tracked baseline\n')
        self.git('init','-q');self.git('config','user.name','Search test');self.git('config','user.email','search-test@example.invalid')
        self.git('add','.');self.git('commit','-qm','fixture baseline')
        self.before=json.loads((self.root/'search/genres/manifest.json').read_text())
        comparison=self.root/'hpci-policy/comparison.json';data=json.loads(comparison.read_text())
        next(m for m in data['machines']if m['id']=='road')['note']+=' Scoped transaction test.'
        comparison.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
        self.git('add','hpci-policy/comparison.json')
        (self.root/'README.md').write_text('uncommitted work must be preserved\n')

    def git(self,*args):
        return subprocess.check_output(['git',*args],cwd=self.root,text=True,stderr=subprocess.PIPE).strip()

    def run_prepare(self,check,baseline=None):
        previous=Path.cwd()
        os.chdir(self.root)
        try:return prepare_module.prepare(check,baseline)
        finally:os.chdir(previous)

    def test_scoped_update_stages_only_policy_and_its_index(self):
        self.assertEqual(self.run_prepare(False),0)
        self.assertEqual((self.root/'README.md').read_text(),'uncommitted work must be preserved\n')
        after=json.loads((self.root/'search/genres/manifest.json').read_text())
        self.assertEqual([g for g in self.before['genres']if g['id']!='hpci'],
                         [g for g in after['genres']if g['id']!='hpci'])
        changed=self.git('diff','--cached','--name-only').splitlines()
        self.assertTrue(all(p.startswith(('hpci-policy/','search/genres/hpci/'))or p=='search/genres/manifest.json'for p in changed),changed)
        self.assertNotEqual(self.before,after)
        self.git('commit','-qm','scoped prepared update')
        self.assertEqual(self.run_prepare(True,self.git('rev-parse','HEAD^')),0)

    def test_failed_freshness_check_preserves_working_files_and_index(self):
        before=self.git('write-tree')
        files={name:(self.root/name).read_bytes()for name in ['hpci-policy/index.html','search/genres/manifest.json','README.md']}
        with self.assertRaises(prepare_module.PreparationError):self.run_prepare(True)
        self.assertEqual(self.git('write-tree'),before)
        for name,raw in files.items():self.assertEqual((self.root/name).read_bytes(),raw)


if __name__=='__main__':unittest.main()
