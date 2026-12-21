# NaN × ModCon xCards / ローカル利用手順

NaN の全1376資源と概要1件を、公式Registryが受け付ける **YAML前付け付きMarkdown** で配布します。JSONはYAMLの部分集合なので、前付けには曖昧さのないJSON表記を使います。同名JSONと構造化情報は完全に一致します。1376 resource cards plus one overview are distributed as native Markdown xCards. JSON front matter is valid YAML and matches the companion JSON exactly.

- [全件カタログ / Browse all resources](https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/)
- [Native xCard tar.gz / 全1377文書](https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/nan-modcon-xcards.tar.gz)
- [Manifest, MIME, paths and SHA-256](https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/native-manifest.json)
- [Pinned contract / 固定した仕様](../numerical-methods-atlas/xcard/schema/modcon-contract.json)

全件を `data`（資源メタデータ）として扱います。手法・方程式・問題・コード等の区別は `atlas.resource_kind`、日本語原文・改訂・元台帳は `atlas`、標準Data Cardは `extension` に保持。恒久IDは変更せず、明示された関連資源は標準の `relationships` (`references`) にも収録します。実行可能エージェント、学習済みモデル、今回の科学的な再検証を意味しません。

Every card describes resource metadata, with `xCard.card_type: data`. Original Japanese records, persistent IDs, revision history and evidence scope are retained. The `atlas` namespace distinguishes resource kinds; `extension` retains all Genesis Data Card fields and also supplies the native flat data fields read by the pinned Engine. The strict Genesis Data Card projection excludes only the seven documented Engine keys (`formats`, `encoding`, `schema_fields`, `coverage`, `product_type`, `citation`, `use_governance`) and is validated independently; the full envelope is validated against the official xCard spine and the native fields against the Atlas profile. Explicit source relationships are exposed as standard `references` edges. No new scientific result, executable agent or trained model is asserted.

## Contract / 仕様の固定

Deployment source: [AI-ModCon/discovery-local at 162659a](https://github.com/AI-ModCon/discovery-local/tree/162659aa0aec6e6926d75c85e2621aecd1153767). It is an integration package; authoritative schemas and executable validators are also checked from the pinned Registry and Discovery API images in the contract lock. Registry and Engine carry the same spine schema (SHA256 `a211d3f94d8999654a54f876c1d43accb47d3dce7836f2066b193ccc1fb3ced0`). Uppercase persistent IDs are permitted by that schema. Standard `relationships` are read by the pinned Engine parser, even though an authoring skill in discovery-local still describes an older behavior.

The route is `/api/current/registry/data_card` and the content type is `text/vnd.genesis.data-card+markdown`. The `x-amsc-user` and `Idempotency-Key` headers are required. Registry-assigned UUIDs are separate from the stable IDs inside the cards. Retrying unchanged content uses the same key; changed content uses a new key and creates another Registry object. Updating an existing Registry object is outside this import demo.

## Run locally / ローカルで試す

Start the pinned discovery-local stack following its README. The complete Docker stack requires more disk/RAM than the small compatibility test; this website does not host that stack. Default UI: `http://localhost:15173`, Engine: `http://localhost:18000`, Registry: `http://localhost:18100`.

Download the tar.gz and [import helper](../scripts/import-modcon-xcards.py). Python 3.12 standard library is sufficient. Default execution only verifies all member hashes, paths, identities and transport metadata and performs zero writes:

```sh
python3 import-modcon-xcards.py nan-modcon-xcards.tar.gz
```

To import into your own running **local** Registry, explicitly use `--apply`. The helper is restricted to loopback HTTP origins. It preserves stable card IDs, writes a JSONL receipt of Registry UUIDs and verifies the original bytes with GET. Use a new receipt filename for each run; interrupted runs can be retried with the same content keys.

```sh
python3 import-modcon-xcards.py nan-modcon-xcards.tar.gz \
  --registry-url http://localhost:18100 --apply --receipt nan-registry-identities.jsonl
curl -X POST http://localhost:18000/api/v1/admin/resync
```

Resync once after the batch, then search for `NMA-P-000001`, `Periodic sine-wave advection`, or `WENO` in the local UI. ローカルへの全件投入後に一度だけresyncし、恒久IDや英語名で検索します。外部ModConへの登録は行っていません。

## Validation / 検証範囲

CI verifies every resource and overview against the pinned official xCard schema, the native Engine data fields, and the strict LinkML-derived Genesis Data Card projection. It checks JSON/Markdown parity, tar.gz member hashes, preserved source records/identities, and relationship closure. It then fetches only digest-verified source layers (under 2 MB compressed) of the pinned official OCI images and runs their unchanged code:

1. Official Registry FastAPI controller/validator: POST each of 1377 documents, GET the original bytes, retry idempotently, and reject missing attribution, wrong card type and missing front matter. Storage is the official **in-memory test repository**; no external Registry, S3 or network service receives cards.
2. Official Discovery Engine parser/schema: preserve stable IDs, type, attribution, sensitivity, I/O, indexable text and typed relationship targets.

Reports are retained in the `modcon-xcard-validation` CI artifact for the exact checked commit. This checks transport and parsing compatibility; it does **not** run a semantic embedding model, OpenSearch, S3 persistence, authorization, or a production ModCon registration. Scientific code, inputs, tolerances, output archives and earlier Linux numerical results retain their original verification scope.

## Maintain / 保守

Generate once per source batch with `python3 -B scripts/build-atlas-xcards.py`. Routine `--check` verifies source/output receipts without rebuilding the whole website. Generator changes also require `--regenerate-check`. The existing Atlas-only CI lane and exact-commit result reuse are preserved. The xCard metadata archive uses tar.gz so the complete reviewed scientific ZIP inventory is unchanged. Unknown/scientific archives still require full scientific selection.

The vendored spine schema is distributed with its upstream [Apache-2.0 LICENSE](licenses/genesis-xcard-LICENSE.txt) and [NOTICE](licenses/genesis-xcard-NOTICE.txt). Each scientific source retains its own rights; this does not relicense the Atlas contents as a whole.

## Distinctive strengths and comparison scope / 特色と比較範囲

NaN links numerical methods, equations, test problems, reference solutions, versioned implementations and saved verification records. Persistent IDs, original Japanese source records, revisions, source hashes and resource-specific limitations are retained. English discovery descriptions quote declared source fields and explicitly linked execution scopes, with source-field pointers; earlier generated descriptions are retained under `atlas.original_metadata_description`. The Engine receives the stable ID as a keyword, JSON/Markdown formats, UTF-8 encoding, metadata schema fields, provider, citation URL and an explicit `NOASSERTION` license rather than an invented blanket license.

A pinned-image review examined the 330 cards bundled with the official Discovery API; 325 supported-type cards were accepted by the actual Registry implementation. Most are models (177) and agents (129); only one is a data card. This is a concrete seed-corpus comparison, not a claim to have inspected every card in a live central Registry. NaN's source/revision/evidence traceability and bilingual numerical-method coverage are useful differentiators. Matching semantic-search relevance, ranking quality and automatic workflow execution have not been demonstrated by schema/parser tests. Explicit relationships remain conservative `references`; they do not assert executable dependencies or universal numerical validation.
