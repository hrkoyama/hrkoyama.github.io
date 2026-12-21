"""Select numerical ZIP execution from complete immutable Git snapshots.

Documentation is checked by Public site checks, not by rerunning unrelated
physical cases. Unknown executable/data changes still require full execution.
An unreadable/incomplete comparison blocks the selector instead of starting an
expensive calculation to compensate for a failed change detector.
"""
from __future__ import annotations

from datetime import datetime, timezone
import base64
import hashlib
from html.parser import HTMLParser
import os
from pathlib import Path
import re
import subprocess
import time

from atlas_depth_scope import (InvalidEvent, ScopeError, SHA, REPOSITORY,
                               _event_target, _verified_site_check, _baseline,
                               canonical_digest, require, safe_path, strict_json)
from atlas_presentation_scope import GENERATED_PRESENTATION_PATHS, CACHE_IMPORTS

MAX_DIFF_BYTES = 32 * 1024 * 1024
MAX_CHANGED_FILES = 100000
WORKFLOW_PATH = ".github/workflows/atlas-depth-linux.yml"
WORKFLOW_JOBS = {WORKFLOW_PATH: "public-supplements",
    ".github/workflows/foundations-course-public.yml": "public-course",
    ".github/workflows/foundations-course-candidate.yml": "candidate-course",
    ".github/workflows/rkdg-agent-kit-linux.yml": "downloaded-kit"}
DOC_CATALOGS = frozenset("catalog/" + name for name in (
    "atlas-equation-guide.json",
    "atlas-method-explanations.json",
    "atlas-detailed-reading.json", "atlas-reading-index.json", "atlas-methods.json",
    "atlas-home.json", "atlas-purpose.json", "atlas-sharing.json", "atlas-goals.json",
    "atlas-test-problems.json", "atlas-equations.json", "atlas-identities.json",
    "atlas-identity-history.json",
    "atlas-foundations-course.json", "atlas-foundations-course.en.json", "atlas-foundations-books.json",
))
# These tools/tests transform or check site text and CI selection, and are never
# imported by the public-only numerical job. Numerical tests inside code/ and
# the public verifier/template/registry/packagers are deliberately not exempt.
SITE_TOOLS = frozenset("scripts/" + name for name in (
    "atlas-agent-bootstrap.test.mjs",
    "fixtures/atlas-agent-chrome-scope-2026-12-11.json",
    "build-atlas-reading-index.py", "atlas-equation-guide.test.mjs",
    "atlas_method_explanations.py", "atlas-method-explanations.test.mjs",
    "test_atlas_method_explanations.py",
    "fixtures/atlas-method-explanations-projection.mjs",
    "fixtures/atlas-method-explanations-2026-12-05.json",
    "atlas-bratu-multinverse.test.mjs", "atlas-operator-splitting.test.mjs",
    "atlas-periodic.test.mjs", "atlas-resources.test.mjs",
    "fixtures/legacy_overlay_presentation.py",
    "atlas-all-method-equations.test.mjs",
    "fixtures/atlas-all-method-equations-2026-12-05.json",
    "fixtures/atlas-all-method-equations-projection.mjs",
    "atlas-krylov-hlld-reading.test.mjs",
    "fixtures/atlas-krylov-hlld-reading-2026-12-05.json",
    "fixtures/atlas-krylov-hlld-projection.mjs",
    "atlas-flux-fourier-reading.test.mjs",
    "fixtures/atlas-flux-fourier-reading-2026-12-04.json",
    "fixtures/atlas-flux-fourier-projection.mjs",
    "atlas-batch18-27.test.mjs",
    "atlas_science_scope.py", "atlas_depth_scope.py", "atlas_presentation_scope.py",
    "plan-atlas-depth-ci.py", "wait-atlas-pages.py", "test_atlas_science_scope.py",
    "test_atlas_depth_scope.py", "test_atlas_presentation_scope.py",
    "atlas-depth-scope.test.mjs", "compact_search.py", "compact-search-locality.test.mjs",
    "summarize-search-performance.mjs", "search-performance.test.mjs",
    "build-paged-search.mjs", "paged_search.py", "paged-search.test.mjs",
    "general-query-assertions.mjs", "general-query-atlas.test.mjs", "general-query-site.test.mjs",
    "general-search-audit.test.mjs", "general-search-queries.mjs", "summarize-general-search.mjs",
    "fixtures/general-search-preservation.mjs", "fixtures/general-search-extension-2026-12-06.json",
    "build-method-search.mjs", "method-search-queries.mjs", "method-query-search.test.mjs",
    "method-query-assertions.mjs", "method-query-atlas.test.mjs", "method-query-site.test.mjs",
    "atlas-search-methods.test.mjs", "fixtures/search-dom.mjs",
    "method-search-audit.mjs", "method-search-audit.test.mjs", "plan-method-search-audit.mjs",
    "summarize-method-search.mjs", "wait-method-search.py", "search-index-assets.mjs",
    "fixtures/method-query-preservation.mjs", "fixtures/method-query-extension-2026-12-06.json",
    "build-query-shards.mjs", "partitioned_search.py", "partitioned-search.test.mjs",
    "fixtures/search-engine-before-partitions-2026-12-05.json",
    "fixtures/search-partition-preservation.mjs", "fixtures/search-partition-extension-2026-12-05.json",
    "fixtures/search-method-latency-preservation.mjs", "fixtures/search-method-latency-extension-2026-12-05.json",
    "search_assets.py", "build-search.py", "wait-search-publication.py",
    "search-failure-order.test.mjs",
    "search-assets.test.mjs", "atlas-compact-codec.test.mjs", "atlas-search-inventory.test.mjs", "atlas-discovery-search.test.mjs", "atlas-search-navigation.test.mjs",
    "atlas-priority1.test.mjs",
    "atlas-batch38-47.test.mjs", "fixtures/search-performance-projection.mjs",
    "fixtures/search-performance-extension-2026-12-05.json",
    "atlas-conservation-reading.test.mjs", "atlas-detailed-reading.test.mjs",
    "atlas-vef-vet-history.test.mjs",
    "fixtures/atlas-reading-routes-2026-12-04.json",
    "fixtures/atlas-reading-routes-projection.mjs",
    "fixtures/atlas-conservation-chapter-2026-12-04.json",
    "fixtures/atlas-conservation-contents-2026-12-04.json",
    "fixtures/atlas-vef-vet-projection.mjs",
))
# These exact files configure browser-search measurements, not physical models.
# Unknown performance/data files still require review by the scientific selector.
SITE_PERFORMANCE = frozenset({
    "search/budgets.json", "performance/atlas-search.spec.mjs",
    "performance/general-search.spec.mjs", "playwright.general-search-performance.config.mjs",
    "performance/method-identities.spec.mjs", "playwright.method-search-performance.config.mjs",
    "search/method-query-names.mjs", "search/atlas-method-routes.json", "search/method-routes.json",
    "search/atlas-method-checks.json", "search/method-checks.json",
    "playwright.search-performance.config.mjs", ".github/workflows/atlas-search-quality.yml",
    "frontend/search/paged-index.mjs", "frontend/search/paged-routing.mjs",
    "search/paged-index.mjs", "search/paged-routing.mjs", "search/atlas-paged-index.json", "search/paged-index.json",
    "frontend/search/engine.mjs", "frontend/search/partitioned-index.mjs",
    "frontend/search/partition-routing.mjs", "search/partition-routing.mjs",
    "frontend/search/home-search.js", "frontend/search/search.js",
    "search/engine.mjs", "search/partitioned-index.mjs", "search/search.js",
    "search/atlas-route-index.json", "search/route-index.json",
    "browser/atlas-smoke.spec.mjs", "browser/search-partitions.spec.mjs",
})
GENERATED_DOCS = frozenset(GENERATED_PRESENTATION_PATHS) | frozenset({
    *(f"numerical-methods-atlas/{language}/equation-guide/index.{extension}"
      for language in ["ja", "en"] for extension in ["html", "json", "md"]),
    "guide/index.json", "sitemap.xml", "numerical-methods-atlas/sitemap.xml",
    "numerical-methods-atlas/content.json", "numerical-methods-atlas/content.ja.json",
    "numerical-methods-atlas/content.en.json", "numerical-methods-atlas/coverage.json",
    "numerical-methods-atlas/assets/site-coverage.json", "numerical-methods-atlas/reading-resources.json",
    "numerical-methods-atlas/connections/index.json", "numerical-methods-atlas/backlog/index.json",
    "numerical-methods-atlas/equations/index.json", "numerical-methods-atlas/solutions/index.json",
    "numerical-methods-atlas/translation-status.json", "numerical-methods-atlas/home-overview-data.js",
    "numerical-methods-atlas/chapter-resources.mjs",
    "numerical-methods-atlas/methods/navigation.json", "numerical-methods-atlas/methods/reviewed.json",
})
DOC_PAGES = frozenset({"index.html", "using/index.html", "rights/index.html",
                       "numerical-methods-atlas/index.html", "numerical-methods-atlas/start/index.html",
                       "search/index.html"})
SCIENCE_PREFIXES = ("code/", "numart/", "tests/", "validation/", "agent-kits/", "experiments/")
NONEXECUTABLE_TYPES = {"application/json", "application/ld+json", "application/mathml+xml",
                       "text/plain", "math/tex", "math/tex; mode=display"}


class GitSnapshot:
    """Fetch only missing commit/tree metadata; never check out or execute files."""
    def __init__(self, root, client=None):
        self.root = Path(root).resolve()
        self.client = client
        self.deadline = time.monotonic() + 90
        self.env = {**os.environ, "GIT_TERMINAL_PROMPT": "0", "GIT_NO_LAZY_FETCH": "1",
                    "GIT_OPTIONAL_LOCKS": "0"}

    def git(self, *args, limit=MAX_DIFF_BYTES, check=True):
        remaining = self.deadline - time.monotonic()
        require(remaining > 0, "git-comparison-deadline-exceeded")
        try:
            result = subprocess.run(["git", *args], cwd=self.root, env=self.env,
                                    stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                                    timeout=min(60, remaining), check=False)
        except (OSError, subprocess.TimeoutExpired):
            raise ScopeError("git-comparison-unavailable") from None
        require(len(result.stdout) <= limit and len(result.stderr) <= 65536,
                "git-response-budget-exceeded")
        if check:
            require(result.returncode == 0, "git-comparison-failed")
        return result

    def ensure(self, revision):
        require(isinstance(revision, str) and SHA.fullmatch(revision), "invalid-git-revision")
        if self.git("cat-file", "-e", revision + "^{commit}", check=False).returncode:
            self.git("fetch", "--quiet", "--no-tags", "--depth=1", "--filter=blob:none",
                     "--no-write-fetch-head", "--recurse-submodules=no",
                     "https://github.com/" + REPOSITORY + ".git", revision, limit=65536)
        require(self.git("cat-file", "-t", revision, limit=100).stdout == b"commit\n",
                "git-object-is-not-commit")

    def changes(self, before, after):
        self.ensure(before)
        self.ensure(after)
        raw = self.git("diff-tree", "-r", "--raw", "-z", "--no-commit-id", "--no-abbrev",
                       "--no-renames", "--no-ext-diff", "--no-textconv", "--ignore-submodules=none",
                       before, after, "--").stdout
        fields = raw.split(b"\0")
        require(fields[-1] == b"" and len(fields) % 2 == 1, "incomplete-git-diff")
        rows, names = [], set()
        for header, name in zip(fields[0:-1:2], fields[1:-1:2]):
            try:
                old_mode, new_mode, old_sha, new_sha, status = header.decode("ascii").lstrip(":").split(" ")
                path = name.decode("utf-8", errors="strict")
            except (ValueError, UnicodeError):
                raise ScopeError("invalid-git-diff-record") from None
            require(header.startswith(b":") and safe_path(path) and path not in names
                    and re.fullmatch(r"[0-7]{6}", old_mode) and re.fullmatch(r"[0-7]{6}", new_mode)
                    and SHA.fullmatch(old_sha) and SHA.fullmatch(new_sha)
                    and status in {"A", "M", "D", "T"}, "invalid-git-diff-record")
            names.add(path)
            rows.append({"filename": path, "status": status, "before_mode": old_mode,
                         "after_mode": new_mode, "before_sha": old_sha, "after_sha": new_sha})
            require(len(rows) <= MAX_CHANGED_FILES, "git-diff-file-budget-exceeded")
        return rows

    def blob(self, revision, path):
        require(SHA.fullmatch(revision or "") and safe_path(path), "invalid-git-blob-request")
        if self.client is not None:
            oid = self.git("rev-parse", revision + ":" + path, limit=100).stdout.decode().strip()
            require(SHA.fullmatch(oid), "invalid-git-blob-identity")
            value = self.client.get("/git/blobs/" + oid)
            require(value.get("sha") == oid and value.get("encoding") == "base64"
                    and type(value.get("size")) is int and 0 <= value["size"] <= 4 * 1024 * 1024,
                    "documentation-blob-budget-or-identity")
            raw = base64.b64decode("".join(value["content"].split()), validate=True)
            require(len(raw) == value["size"] and hashlib.sha1(
                b"blob " + str(len(raw)).encode() + b"\0" + raw).hexdigest() == oid,
                "documentation-blob-content-mismatch")
            return raw
        return self.git("show", revision + ":" + path, limit=4 * 1024 * 1024).stdout


class _ActiveHTML(HTMLParser):
    def __init__(self, search_page=False, agent_page=False):
        super().__init__(convert_charrefs=False)
        self.events, self.script = [], False
        self.search_page = search_page
        self.input_text = 0
        self.agent_page, self.bootstrap_version = agent_page, False

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        handlers = [(k, v) for k, v in attrs if k.startswith("on") or
                    isinstance(v, str) and re.sub(r"\s+", "", v).lower().startswith("javascript:")]
        if handlers:
            self.events.append([tag, handlers])
        if tag == "script" and (values.get("type", "").lower() not in NONEXECUTABLE_TYPES
                                or values.get("type", "").lower() == "application/json"):
            self.script = True
            self.events.append([tag, [(k, re.sub(r"([?&]v=)[0-9a-f]{12}(?=&|$)", r"\1<cache>", v)
                                        if isinstance(v, str) else v) for k, v in attrs]])
        if tag in {"iframe", "object", "embed"}:
            self.events.append([tag, attrs])
        if tag in {"input", "select", "textarea", "option", "canvas"}:
            self.events.append(["input", tag, attrs])
        if tag == "textarea":
            self.bootstrap_version = (self.agent_page and "readonly" in values and
                values.get("aria-label") in {"AIへ渡すbootstrap", "Bootstrap to give an AI agent"})
        if tag in {"textarea", "option"}:
            self.input_text += 1
        search_data = {
            "data-search-index": r"/search/(?:query-index\.json\?v=[0-9a-f]{12}|genres/manifest\.json)",
            "data-atlas-search-index": r"/search/(?:atlas-query-index\.json\?v=[0-9a-f]{12}|genres/manifest\.json)",
            "data-search-count": r"[0-9]{1,8}", "data-atlas-search-count": r"[0-9]{1,8}",
        }
        data = [(k, v) for k, v in attrs if k.startswith("data-") and not (
            self.search_page and k in search_data and isinstance(v, str)
            and re.fullmatch(search_data[k], v))]
        if data:
            self.events.append(["data", tag, data])

    handle_startendtag = handle_starttag

    def handle_endtag(self, tag):
        if tag == "script":
            self.script = False
        if tag in {"textarea", "option"}:
            self.input_text = max(0, self.input_text - 1)
        if tag == "textarea":
            self.bootstrap_version = False

    def handle_data(self, data):
        if self.script:
            self.events.append(["script-data", data])
        if self.input_text:
            # Only the version heading in the known readonly copy cards is prose.
            # Instructions, editable values and every other input remain bound.
            if self.bootstrap_version:
                data = re.sub(r"\ANaN AGENT BOOTSTRAP [0-9]+\.[0-9]+\.[0-9]+\n",
                              "NaN AGENT BOOTSTRAP <version>\n", data)
            self.events.append(["input-data", data])

    handle_entityref = lambda self, name: self.handle_data("&" + name + ";")
    handle_charref = lambda self, name: self.handle_data("&#" + name + ";")


OLD_XCARD_HEADER='<form class="site-search" action="/search/" role="search" aria-label="サイト内検索 / Site search" data-site-search-form><input type="search" data-site-search-input aria-label="サイト内検索 / Search this site" placeholder="サイト内検索 / Search this site" maxlength="200" autocomplete="off" enterkeyhint="search"><button type="submit"><span data-ui-ja="検索" data-ui-en="Search">検索 / Search</span></button></form>'
NEW_XCARD_HEADER='<a class="site-search" data-xcard-entry href="/numerical-methods-atlas/xcard/catalog/"><span data-ui-ja="xCardで検索" data-ui-en="Search with xCards">xCardで検索 / Search with xCards</span></a>'

def xcard_question_presentation(text, path):
    if not path or not path.startswith('numerical-methods-atlas/'):
        return text
    # The header transformation is exact; altered handlers or controls do not match.
    text=text.replace(NEW_XCARD_HEADER, OLD_XCARD_HEADER)
    def restore(match):
        tag=match.group()
        if not re.search(r'(?:^|\s)id="(?:method-query-(?:ja|en)|gallery-query-(?:ja|en)|backlog-query-(?:ja|en)|reading-filter)"',tag):return tag
        return tag.replace('type="hidden" disabled hidden data-xcard-retired','type="search"')
    text=re.sub(r'<input\b[^>]*>',restore,text)
    # This link marker only invokes navigation. Every other data attribute stays bound.
    text=re.sub(r'(<a\b[^>]*?) data-xcard-entry(?=[ >])',r'\1',text)
    return text


def active_content(raw, json_document=False, path=None):
    """Math, numbers, links and code examples are prose; executable HTML is not."""
    def strings(value):
        if isinstance(value, str):
            yield value
        elif isinstance(value, list):
            for item in value:
                yield from strings(item)
        elif isinstance(value, dict):
            for key in sorted(value):
                yield from strings(value[key])
    values = strings(strict_json(raw)) if json_document else [raw.decode("utf-8")]
    events = []
    for text in values:
        parser = _ActiveHTML(search_page=path == "search/index.html",
                             agent_page=path == "numerical-methods-atlas/agent/index.html")
        parser.feed(xcard_question_presentation(text, path))
        parser.close()
        events.extend(parser.events)
    digest = canonical_digest(events)
    # f7379dbe -> a1d32570 removed duplicate shared chrome on this exact page.
    # Bind only the two reviewed active signatures, retaining every other input,
    # script and data attribute. The retained HTML fixture verifies both pins.
    if path == "numerical-methods-atlas/agent/index.html" and digest == (
            "edb7dc864a25413f0d230655d66634e13956ea6b756d56b0fb603ecc283a97b7"):
        return "6d1159ce62c03d2567cdb695b550481a19306833a2704d96b5d39466841c342e"
    return digest


# Exact identity of the decorative home-page frontispiece approved on 2026-12-08.
# This is a single pinned Git blob, not an image-directory or PNG exemption.
# Any different bytes, path, or simultaneous scientific change still require
# full numerical verification. The image has no scientific meaning.
DECORATIVE_HOME_IMAGES = {
    "assets/home/owl-engraving.png": "81275b57a44ea3ec42ce34b4b4deeed289690ca9",
}

# These exact files implement public search/policy presentation. They do not
# broaden the treatment of arbitrary CSV, executable or scientific paths.
GENRE_SEARCH_TOOLS = frozenset({
    'catalog/search-genres.json', '.github/workflows/site-checks.yml',
    'frontend/search/genre-index.mjs', 'search/genre-index.mjs',
    'playwright.genre-search.config.mjs',
    *('scripts/'+name for name in (
        'genre_search.py','public_search_documents.py','export-atlas-genre.mjs','remote-search-build.py','remote-genre-verify.mjs',
        'genre-preservation.test.mjs','check-public-genre.py','check-remote-search.py','run-site-logic.mjs','fixtures/genre-ui-network.mjs','fixtures/genre-search-preservation.mjs',
        'fixtures/genre-search-extension-2026-12-08.json','fixtures/general-search-preservation.mjs',
        'test_genre_search.py','genre-search.test.mjs','genre-search-browser.spec.mjs',
        'site_validation_scope.py','test_site_validation_scope.py','site_generation_scope.py',
        'test_site_generation_scope.py','plan-site-validation.py','check-search-update.py',
        'prepare-indexes.py','check-site.py')),
    *('hpci-policy/'+name for name in (
        'index.html','content.json','committees.json','comparison.json','comparison-render.mjs',
        'comparison.js','comparison.css','comparison-data.csv','history.html','history.json',
        'history-render.mjs','history.js','history.css','budget-chart.mjs','budget-data.csv',
        'spending-render.mjs','site.js','style.css')),
})


def pipeline_commands(raw):
    try:
        data = strict_json(raw)
        return {**{k:v for k,v in data.items()if k not in {'scope','stages'}},
                'stages':[{k:v for k,v in stage.items()if k not in {'inputs','outputs','checks','purpose'}}for stage in data['stages']]}
    except (KeyError,TypeError,ValueError,AttributeError):return None


AGENT_ROUTING_JSON = frozenset({
    "numerical-methods-atlas/agent/manifest.json",
    "numerical-methods-atlas/agent/tasks/reproduce-example.json",
})


XCARD_SITE_TOOLS = frozenset(('scripts/fixtures/legacy-search-ui.mjs','scripts/atlas-agent-bootstrap.test.mjs','scripts/atlas-priority1.test.mjs','scripts/search-failure-order.test.mjs')) | frozenset(('scripts/genre-preservation.test.mjs','scripts/atlas-home-landing.test.mjs','browser/atlas-smoke.spec.mjs','browser/search-partitions.spec.mjs')) | frozenset(('site.js', 'scripts/site-chrome.mjs', 'frontend/atlas/app.js', 'frontend/search/home-search.js', 'frontend/search/search.js', 'scripts/build-xcard-search.mjs', 'scripts/xcard-search.test.mjs', 'scripts/fixtures/xcard-search-unification-2026-12-21.json', 'scripts/fixtures/genre-search-preservation.mjs', 'numerical-methods-atlas/xcard/entrypoints.mjs', 'numerical-methods-atlas/xcard/catalog/search.mjs', 'numerical-methods-atlas/xcard/catalog/search-index.json', 'numerical-methods-atlas/xcard/catalog/search-receipt.json')) | frozenset({
    'scripts/atlas_xcard_contract.py','scripts/fetch-modcon-sources.py','scripts/verify-modcon-xcards.py','scripts/import-modcon-xcards.py',
    'docs/licenses/genesis-xcard-LICENSE.txt','docs/licenses/genesis-xcard-NOTICE.txt',
    'numerical-methods-atlas/xcard/demo.js','numerical-methods-atlas/xcard/catalog/native-manifest.json',
    'numerical-methods-atlas/xcard/catalog/nan-modcon-xcards.tar.gz','numerical-methods-atlas/xcard/catalog/overview/genesis_datacard_nan_atlas_agent_resource_catalog.md',
    'scripts/atlas_xcards.py','scripts/build-atlas-xcards.py','scripts/validate-atlas-xcard-schema.py',
    'scripts/test_atlas_xcards.py','scripts/site_ci_reuse.py','scripts/test_site_ci_reuse.py',
    'scripts/xcard-browser.spec.mjs','scripts/fixtures/legacy-query-source.mjs',
    'scripts/check-atlas-index-receipt.py','search/atlas-native-receipt.json','playwright.xcard.config.mjs',
    'scripts/fixtures/legacy-atlas-query-2026-12-18.json.gz',
    'numerical-methods-atlas/xcard/index.html','numerical-methods-atlas/xcard/catalog/index.html',
    'numerical-methods-atlas/xcard/catalog/catalog.js',
    'numerical-methods-atlas/xcard/schema/genesis-datacard.linkml.yaml',
})

XCARD_SITE_TOOLS = XCARD_SITE_TOOLS | frozenset(('numerical-methods-atlas/xcard/catalog/answer-core.mjs', 'numerical-methods-atlas/xcard/catalog/answer-ui.mjs', 'numerical-methods-atlas/xcard/catalog/browser-ai-worker.mjs', 'numerical-methods-atlas/xcard/catalog/browser-ai.mjs', 'numerical-methods-atlas/xcard/catalog/vendor/webllm-0.2.89.mjs', 'numerical-methods-atlas/xcard/catalog/vendor/webllm-LICENSE.txt', 'numerical-methods-atlas/xcard/catalog/vendor/model-provenance.json', 'numerical-methods-atlas/xcard/catalog/vendor/NOTICE.txt', 'scripts/xcard-answer.test.mjs', 'scripts/xcard-browser-ai.test.mjs', 'numerical-methods-atlas/xcard/catalog/catalog.js', 'numerical-methods-atlas/xcard/catalog/index.html', 'scripts/run-site-logic.mjs'))

def documentation_kind(path):
    if path in XCARD_SITE_TOOLS:return 'site-tool'
    if re.fullmatch(r'numerical-methods-atlas/xcard/(?:cards/[a-zA-Z0-9_.-]+\.(?:json|yaml|md)|schema/[a-zA-Z0-9_.-]+\.json|catalog/(?:cards/[a-zA-Z0-9_.-]+\.(?:json|md)|(?:index|receipt|coverage|files)\.json))',path):return 'generated-document'

    if path in GENRE_SEARCH_TOOLS:
        return 'site-tool'
    if path == 'catalog/site-build-pipeline.json':
        return 'site-build-metadata'
    if path == 'search/genres/manifest.json' or re.fullmatch(
            r'search/genres/(?:atlas|hpci|astronomy|thermal|notebooks|gordon-bell|guide|roots|other)/'
            r'(?:receipt\.json|(?:documents|routing|identities|overview|manifest)\.[a-f0-9]{64}\.json(?:\.gz)?)',path):
        return 'generated-document'
    if path.startswith(SCIENCE_PREFIXES) or path.lower().endswith((".zip", ".npz", ".npy", ".csv", ".h5")):
        return None
    if path in DECORATIVE_HOME_IMAGES:
        return "decorative-home-image"
    if path in WORKFLOW_JOBS:
        return "workflow-selector"
    if path in SITE_TOOLS or path in SITE_PERFORMANCE:
        return "site-tool"
    # Static routing metadata is not imported by any numerical runner.
    # Keep the same active-content checks as other document catalogs.
    if path in AGENT_ROUTING_JSON:
        return "catalog"
    if path == "numerical-methods-atlas/agent/bootstrap.txt":
        return "document"
    if path in DOC_CATALOGS:
        return "catalog"
    if path in DOC_PAGES:
        return "html"
    if re.fullmatch(r"numerical-methods-atlas/learn/numerical-foundations/.+\.(?:pdf|png|svg|jpg|webp)", path):
        return "course-document"
    if path in {"scripts/foundations-course/build_book.py", "scripts/foundations-course/build_book_en.py"}:
        return "site-tool"
    if path.endswith(('.md', '.rst')) or re.fullmatch(r"docs/(?!.*(?:inputs?|tolerances?|acceptance|golden|requirements)[^/]*\.txt$).+\.txt", path):
        return "document"
    if path in GENERATED_DOCS or path in CACHE_IMPORTS or re.fullmatch(
        r"numerical-methods-atlas/(?:(?:ja|en)/read|methods|problems)(?:/[^/]+)?/(?:index\.(?:html|json|md)|resources\.(?:json|md))", path
    ) or re.fullmatch(r"numerical-methods-atlas/(?:code-and-data/examples|validation)(?:/[^/]+)?/index\.(?:html|json|md)", path
    ) or re.fullmatch(r"guide/packs/[^/]+\.md", path) or re.fullmatch(r"search/(?:details|terms)/[0-9a-f]{64}\.json", path):
        return "generated-document"
    if path.endswith('.html'):
        return "html"
    if path == "site.css" or re.fullmatch(r"styles/[^/]+\.css", path) or path in {"search/search.css", "search/navigation.css", "search/methods.css"}:
        return "stylesheet"
    if re.fullmatch(r"catalog/identity-snapshots/NMA-P-[0-9]{6,}/[0-9A-F]{2,}\.json", path):
        return "identity-metadata"
    return None


def scientific_workflow(raw, path=WORKFLOW_PATH):
    text = raw.decode("utf-8")
    marker = "\n  " + WORKFLOW_JOBS[path] + ":"
    require(text.count(marker) == 1, "unknown-scientific-workflow-layout")
    # Job runtime, pins, wheels, permissions, environment and execution steps
    # must stay exact. Only the independent selector job may change.
    job = text[text.index(marker):].replace(
        "      needs.classify-changes.outputs.run_full != 'false' &&",
        "      needs.classify-changes.outputs.run_full == 'true' &&")
    if path != WORKFLOW_PATH:
        job = job.replace("\n    needs: classify-changes", "").replace(
            "needs.classify-changes.outputs.run_full == 'true' && ", "")
        if path.endswith("foundations-course-public.yml"):
            job = job.replace(" && (github.event_name == 'workflow_dispatch' || github.event.workflow_run.conclusion == 'success')", "")
    header = text.split("\njobs:", 1)[0]
    if path.endswith("foundations-course-public.yml"):
        header = header.replace("workflows: [Public site checks]", "workflows: ['Atlas lightweight public Linux verification']")
    return header, job


def compare_scope(snapshot, base, sha):
    rows = snapshot.changes(base, sha)
    comparison = {"source": "complete-git-tree-diff", "base": base,
                  "head": sha, "files": len(rows), "sha256": canonical_digest(rows)}
    changed = [{**row, "kind": documentation_kind(row["filename"]),
                "regular": (all(row[key] in {"000000", "100644"} for key in ("before_mode", "after_mode"))
                    or (row['filename']=='scripts/prepare-indexes.py' and
                        row['before_mode']==row['after_mode']=='100755'))}
               for row in rows]
    if any(not row["kind"] or not row["regular"] for row in changed):
        return "full", "scientific-or-unclassified-change", comparison, changed
    for row in changed:
        path, kind = row["filename"], row["kind"]
        if kind == "decorative-home-image":
            approved = DECORATIVE_HOME_IMAGES[path]
            for side in ("before", "after"):
                absent = row[side + "_mode"] == "000000"
                if row[side + "_sha"] != ("0" * 40 if absent else approved):
                    return "full", "unapproved-decorative-image", comparison, changed
            continue
        if kind not in {"catalog", "html", "workflow-selector", "site-build-metadata"}:
            continue
        before = b"" if row["status"] == "A" else snapshot.blob(base, path)
        after = b"" if row["status"] == "D" else snapshot.blob(sha, path)
        if kind == 'site-build-metadata':
            if not before or not after or pipeline_commands(before) is None or pipeline_commands(before) != pipeline_commands(after):
                return 'full','site-build-commands-changed',comparison,changed
        elif kind == "workflow-selector":
            if not before or not after or scientific_workflow(before, path) != scientific_workflow(after, path):
                return "full", "scientific-workflow-changed", comparison, changed
        elif active_content(before or b"{}", kind == "catalog", path) != active_content(after or b"{}", kind == "catalog", path):
            return "full", "executable-document-content-changed", comparison, changed
    return "not-required", "only-documentation-links-or-site-selection-changes", comparison, changed


def auxiliary_plan(scope, event_name, event, sha, ref, repo, run_id, client, run_attempt=1, snapshot=None):
    """Scope path-triggered jobs and consume the upstream Atlas decision.

    A complete push range covers all commits in a push. A new branch compares
    against immutable current main. Public course execution follows the trusted
    Atlas classifier, including when its full scientific job fails; it never
    mistakes a skipped scientific job for a new full success.
    """
    require(type(run_attempt) is int and run_attempt > 0 and repo == REPOSITORY and SHA.fullmatch(sha or "") and
            (ref == "refs/heads/main" or ref.startswith("refs/heads/codex/")), "unsupported-repository-ref-or-sha")
    result = {"schema_version": 2, "mode": "blocked", "run_full": False, "target_sha": sha,
              "event": event_name, "run_attempt": run_attempt, "repository": repo,
              "numerical_execution_performed_by_planner": False}
    try:
        if event_name == "workflow_dispatch":
            mode, reason = "full", "manual-always-full"
        elif scope == "push" and event_name == "push":
            require(event.get("repository", {}).get("full_name") == repo and event.get("after") == sha
                    and event.get("ref") == ref, "untrusted-push")
            base = event.get("before", "")
            require(SHA.fullmatch(base), "missing-push-base")
            if base == "0" * 40:
                base = client.get("/git/ref/heads/main").get("object", {}).get("sha", "")
                require(SHA.fullmatch(base), "missing-new-branch-base")
            mode, reason, result["comparison"], result["changed_files"] = compare_scope(
                snapshot or GitSnapshot(Path.cwd(), client), base, sha)
        elif scope == "upstream-atlas" and event_name == "workflow_run":
            source = event.get("workflow_run", {})
            require(ref == "refs/heads/main" and type(source.get("id")) is int, "invalid-upstream-event")
            run = client.get(f'/actions/runs/{source["id"]}')
            require(run.get("id") == source["id"] and type(run.get("run_attempt")) is int
                    and run["run_attempt"] == source.get("run_attempt") and source.get("head_branch") == "main"
                    and run.get("head_sha") == sha == source.get("head_sha") and
                    run.get("head_branch") == "main" and run.get("head_repository", {}).get("full_name") == repo
                    and run.get("path") == WORKFLOW_PATH and run.get("status") == "completed"
                    and source.get("head_repository", {}).get("full_name") == repo, "untrusted-upstream-run")
            require(client.get("/git/ref/heads/main").get("object", {}).get("sha") == sha, "target-is-not-current-main")
            value = client.get(f'/actions/runs/{source["id"]}/attempts/{run["run_attempt"]}/jobs?per_page=100')
            jobs = value.get("jobs", [])
            require(value.get("total_count") == len(jobs) < 100, "incomplete-upstream-jobs")
            gate = [j for j in jobs if j.get("name") == "classify-changes"]
            science = [j for j in jobs if j.get("name") == "public-supplements"]
            require(len(gate) == len(science) == 1 and all(j.get("head_sha") == sha and j.get("run_id") == source["id"] for j in gate + science), "upstream-job-identity-mismatch")
            require(gate[0].get("conclusion") == "success", "upstream-classifier-did-not-succeed")
            conclusion = science[0].get("conclusion")
            require(conclusion in {"skipped", "success", "failure", "timed_out"}, "upstream-science-decision-unavailable")
            mode = "not-required" if conclusion == "skipped" else "full"
            reason = "upstream-atlas-science-" + conclusion
            result["upstream"] = {"run_id": source["id"], "run_attempt": run["run_attempt"], "scientific_job": conclusion}
        else:
            raise ScopeError("unsupported-event-or-scope")
        result.update(mode=mode, run_full=mode == "full", reason=reason)
    except Exception as error:
        result.update(reason=str(error) if isinstance(error, ScopeError) else "scope-proof-unavailable", error_type=type(error).__name__)
    return result


def plan(event_name, event, sha, ref, repo, run_id, client, run_attempt=1, snapshot=None):
    _event_target(event_name, event, sha, ref, repo, run_id)
    if type(run_attempt) is not int or run_attempt < 1:
        raise InvalidEvent("invalid-run-attempt")
    result = {"schema_version": 2, "mode": "blocked", "run_full": False, "target_sha": sha,
              "repository": REPOSITORY, "event": event_name, "run_attempt": run_attempt,
              "created_at_utc": datetime.now(timezone.utc).isoformat(),
              "baseline": None, "previous_science_failures": [], "changed_files": [],
              "numerical_execution_performed_by_planner": False}
    def decision(mode, reason):
        result.update(mode=mode, run_full=mode == "full", reason=reason, reasons=[reason],
                      science_execution="scheduled-full" if mode == "full" else "not-run-" + mode)
        return result
    if event_name in {"workflow_dispatch", "schedule"}:
        return decision("full", "manual-always-full" if event_name == "workflow_dispatch" else "weekly-always-full")
    try:
        if client.get("/git/ref/heads/main").get("object", {}).get("sha") != sha:
            raise InvalidEvent("target-is-not-current-main")
        baseline = _baseline(client, run_id, failed_attempts=result["previous_science_failures"])
        result["baseline"] = baseline
        snapshot = snapshot or GitSnapshot(Path.cwd(), client)
        mode, reason, result["comparison"], result["changed_files"] = compare_scope(snapshot, baseline["sha"], sha)
        if mode == "full":
            return decision(mode, reason)
        result["public_site_check"] = _verified_site_check(client, event, sha)
        if client.get("/git/ref/heads/main").get("object", {}).get("sha") != sha:
            raise InvalidEvent("target-is-not-current-main")
        # Past failures stay explicit; this is a change-scope decision, never a
        # new scientific success or a relabelling of a failed full execution.
        return decision("not-required", "only-documentation-links-or-site-selection-changes")
    except InvalidEvent:
        raise
    except Exception as error:
        result["error_type"] = type(error).__name__
        reason = str(error) if isinstance(error, ScopeError) and re.fullmatch(r"[a-z0-9-]+", str(error)) else "scope-proof-unavailable"
        return decision("blocked", reason)
