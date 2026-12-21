# 更新と復元の手順

## xCard検索への入口統合（2026-12-21）

アトラスの自由入力は `/numerical-methods-atlas/xcard/catalog/` の `query` 一つに統一する。ホーム・各一覧・共通ヘッダー・原文保存版の旧入力欄はxCardへのリンクに移行し、旧 `/search/?scope=atlas#q=...` は質問と言語を引き継ぐ。他分野のサイト検索、構造化された分類選択、科学計算のパラメータ、readonlyの配布文面は維持する。不変の旧版HTMLは変更せず共有runtimeで入力を無効化する。

検索は `xcard/catalog/search.mjs` が担当する。元の本文・名称・目的別案内を `build-xcard-search.mjs` で全件xCardへ結び付け、原資料URLとSHA256を伴う候補として示す。生成AIの回答も同じ窓で提供する。利用者が明示的に開始したときだけWebLLMと固定版Qwen3-0.6Bを読み込み、Web Worker内のWebGPUで生成する。API利用料・アカウント・APIキー・回答サーバーは不要。初回モデル取得は約400MB。質問はfragmentに保持し、質問・出典本文を外部の回答APIへ送信しない。検索・出典取得は共有し、別の質問窓を作らない。未対応端末・中止・生成失敗でも通常検索を維持し、未知の引用番号や引用欠落は回答を表示せずエラーにする。モデル取得は公開配布元からの通信であり、回答は端末内処理。固定版・ライセンスは `xcard/catalog/vendor/`、詳細は `docs/xcard-browser-ai.md`。

本文・カード・共通ナビゲーションの変更をまとめて一度生成し、その後は `search-receipt.json` の入力・出力照合を使う。通常CIでnative索引を毎回再生成しない。xCardの再生成一致検査には派生検索corpusの一致も含める。

## xCardとCIの効率化（2026-12-18）

xCardは `scripts/build-atlas-xcards.py` で公開台帳からまとめて生成する。通常は `--check` で入力と出力のSHA256、原レコード、恒久IDと関連カードを照合し、生成器変更時には `--regenerate-check` も行う。カードの独自項目は `atlas`、標準Data Card項目は `extension`。`validate-atlas-xcard-schema.py` は双方と公式spineを検証する。固定版の公式Registry APIのメモリ内登録・読み戻しとEngine解析も既存CI内で全件確認する。外部登録、S3永続化、検索モデル実行とは区別する。[ModCon用xCardの利用・仕様](docs/modcon-xcards.md)を参照。

Public site checksの `atlas` scopeはアトラス・必要な検索資産だけを取得する。科学ZIPを取得せず、atlas分野のreceipt検査・カード全件照合・対象Node検査・日英と画面幅のブラウザー検査を行う。未知のファイルと科学入力は既存のfull判定を維持する。科学追試は既存の専用workflowで独立した判定を続ける。これらを一つの全サイト再生成へ戻さない。

候補とmainの**完全に同じSHA**に対し、このリポジトリの同workflow・信頼するpush元・6時間以内の実チェック成功をAPIで確認できる場合だけ再利用する。失敗・中断・PR/fork・別SHA・再利用しただけのジョブは証拠にしない。API取得失敗時は通常検査へ戻る。mainのPagesと公開HTTPの確認は継続する。

旧partition/paged検索の回帰検査は、旧方式の不変資産に対応する凍結corpusを使う。現行genre/native索引とその新規資源は別の現行テストで検証する。旧資産を新corpusで書き換えない。

## Linux追試とPages公開の順序（2026-12-18）

Atlas公開ZIP追試は、同SHAのPublic site checks合格と変更範囲判定の後、必要な計算に限って `wait-atlas-pages.py` が同じコミットのPages build・deploy成功をAPIで確認してから始める。公開処理を固定240秒の配信反映待ちへ押し込まない。Pages未作成・実行中は最大20分待ち、失敗・別SHA・不完全な応答を成功扱いにしない。手動・週次実行も同じ公開確認を通す。科学job本体、ハッシュ確認、依存、固定入力・公差・実行時間枠は保持する。Pagesのrun/attemptとbuild・deployの記録をscope artifactへ保存する。

## 原調査記録の日英対照（2026-12-18）

拡充候補の原文は `catalog/atlas-benchmark-backlog.json`、英訳は `catalog/translations/atlas-benchmark-survey.en.json`。英訳は原文文字列のSHA256に結び、`build-atlas-benchmark-backlog.py` が欠落・原文不一致を拒否する。原文・状態・受入条件を英訳で上書きしない。英語画面は訳文と開閉できる日本語原文を示し、`index.json` の `survey_english` と `index.en.md` にも出力する。日本語 `index.md` は保持する。修正をまとめて本文生成し、影響するアトラス索引を更新する。

## 2026-12-08以降の検索更新

検索はジャンル別の本文索引と、gzip合計300,000 bytesを上限とする見出し・要約の総合索引へ移行した。
検索基盤の現行手順は[ジャンル別検索とリモート生成](docs/genre-search.md)を優先する。
大きな生成・全体検証・ブラウザー依存の導入はGitHub上で行い、生成コミットも候補ブランチへ直接保存する。
Macへの全索引・巨大patchの取り込みは不要。下の旧patch取得手順は過去の復元用に保持する。
通常のHPCI更新はHPCIの本文索引だけを更新し、他ジャンルのハッシュ付き本文を変更しない。
同じ最終候補SHAでPublic site checksの4 jobs（plan/check/logic/browser-smoke）を確認してから公開する。
未知・科学入力の変更は従来の全検証へ戻り、検索更新という理由で科学側の検査を省略しない。

このページは現行の保守ガイド。過去の検証・追加経緯は[保存履歴](docs/maintenance-history/README.md)に分離した。旧原文と各配布版の成功・失敗記録を保持し、過去の件数を現在の総数へ書き換えない。 [候補28〜37の公開確認補遺](docs/maintenance-history/batch28-37-public-confirmation-2026-11-24.md)も参照。

## 公開先と保持するもの

公開用リポジトリは **`hrkoyama/hrkoyama.github.io`**、公開ブランチは **`main`**、Pagesの配信元はそのルート。公開先は **https://hrkoyama.github.io/** 配下だけで、アトラスは **https://hrkoyama.github.io/numerical-methods-atlas/**。常時適用する[AGENTS.md](AGENTS.md)と利用者の最新指示を併せて確認する。

**`koyamarium` 配下へはpush・PR作成/マージ・リリース・アップロード・公開ワークフロー起動を行わない。** `koyamarium.github.io` と旧 `koyamahr.github.io` も公開先にしない。過去の取り込み記録や旧remoteは公開の許可ではない。

既存の数値計算、固定入力、独立参照、数値公差、受入条件、golden、保存結果、図、配布ZIP、manifest、検証履歴、URL・節IDを保持する。公開済みの不変editionや内容ハッシュ付き検索detailsを上書き・削除しない。公開側独自の表示・資料・導線と他作業の未コミット変更も保持し、上流の `website/dist/` 全体では置き換えない。

## 現行件数と照合方法

次は **2026-11-24に公開コミット `9dde48159c568f985170506ef2eb0a7008f1c4ea` で確認したスナップショット**。将来の固定合格値ではない。更新後は下の読み取り専用コマンドと対象SHAを記録し、現行台帳で再確認する。

- 手法台帳：**152手法**。`educational-example` 122、`reading-only` 15、`planned` 15。
- 共通実行台帳：**22例**。補助配布の登録：**38群・83ケースID**。両者は別の集計で、物理問題の総数として足し合わせない。
- 補助配布台帳に記録されたテスト数：**1047 pytest**。これは保存された登録値であり、この件数確認コマンドが科学計算を再実行したことを意味しない。
- 問題台帳：**113問題**、ギャラリー：**113主図**、方程式・モデル台帳：**60項目**。問題と図はそれぞれの台帳で数える。

`coverage.json` などの集計には別の対象範囲がある。部分集合の件数を全手法数へ合わせたり、「解説あり」を「実装・検証済み」へ格上げしたりしない。現行総数は共通inventoryから検査し、旧editionの件数・SHA・数値基準はその版の固定値で検査する。

公開用作業コピーのルートで実行する（Python標準ライブラリのみ、数値実行なし）。

```sh
git rev-parse HEAD
python3 - <<'PY'
import json, sys
from pathlib import Path
sys.path.insert(0, 'scripts')
from atlas_registration import inventory
r = Path('.')
def load(path):
    return json.loads((r / path).read_text())
i = inventory(r)
releases = load('numerical-methods-atlas/validation/releases.json')['releases']
assert len(releases) == len(i['supplement_groups'])
assert {x['group'] for x in releases} == set(i['supplement_groups'])
assert {c for x in releases for c in x['case_ids']} == set(i['supplement_case_ids'])
print(json.dumps({
    'methods': len(i['method_ids']), 'statuses': i['method_status_counts'],
    'common_examples': len(load('numerical-methods-atlas/code-and-data/examples.json')['examples']),
    'supplement_groups': len(releases),
    'supplement_cases': len(i['supplement_case_ids']),
    'registered_pytest_tests': sum(x['tests'] for x in releases),
    'problems': len(load('catalog/atlas-test-problems.json')['problems']),
    'primary_figures': len(load('numerical-methods-atlas/gallery/preview-manifest.json')['items']),
    'equations_and_models': len(load('catalog/atlas-equations.json')['equations'])
}, ensure_ascii=False, indent=2))
PY
```

## 編集元と生成物の境界

### 問題・固定ケース・ソースの恒久ID

現行の外部対応は `catalog/atlas-identities.json`。初回8 IDの履歴 `catalog/atlas-identity-history.json` と、全体展開の `catalog/atlas-identity-expansion-history.json` は変更禁止。
2026-11-27の対象は174問題・181ケース登録単位・84実装単位（85版）。配布元は `catalog/atlas-identity-sources.json` で全97 ZIPを区分する。命名・改訂・正確な検証範囲は [ID保守ガイド](docs/atlas-identities.md) を参照。
`python3 -B scripts/check-atlas-identities.py` でID/参照/ハッシュ/保存物を照合する。
これは数値計算の再実行ではない。新改訂は追記し、旧版・公差・ZIPを上書きしない。
ZIP内しかないソースは外部manifestと正確なmember binding、単独解析は実在するmanifest・依存ファイルへ結び、配布物を後から編集しない。
`python3 -B scripts/build-atlas-identities.py --check` で新規採番・snapshotの不足を検出する。`--write` はレビュー前の候補作成用であり、既存改訂・チェックポイントを上書きしない。
次回以降の変更では `--baseline` に変更前の承認済み台帳を指定し、初回以後の既存改訂も保持する。

### 既存の編集元

- **登録と公開状態**：入口は `catalog/atlas-registration.json`、契約は `catalog/schemas/atlas-registration.schema.json`。手法は `catalog/atlas-methods.json`、補助群・現行editionは `catalog/atlas-depth-expansion.json` を編集する。`scripts/atlas_registration.py` と `scripts/fixtures/atlas-inventory.mjs` が共通のID・件数を読む。群ID・総数を各機能へ手で複製しない。手法一覧のHTML/JSON/Markdownは `scripts/build-atlas-resources.py` などの生成物。
- **本文と導線**：目的別入口は `catalog/atlas-goals.json` と `catalog/atlas-purpose.json`、詳説章は `catalog/atlas-detailed-reading.json` など該当分野のcatalog。式は `catalog/atlas-equations.json`、問題は `catalog/atlas-test-problems.json`。実行例への関係は `scripts/atlas_execution_routes.py` が公開台帳・直接対応から解決する。一般モデルの説明と実装した範囲、文献を読んだ範囲と未確認事項を分けて記す。
- **検索と共通画面**：編集用JSは `frontend/search/` と `frontend/atlas/app.js`。`scripts/search_assets.py` と `scripts/atlas_runtime_assets.py` が公開モジュールと資産manifestを生成する。可変文言は `atlas-runtime-data.mjs` へ生成される。生成済みJSや索引の直接編集、ビルダーによる意味的なJS文字列置換での補修を行わない。既存の手書き `numerical-methods-atlas/coverage.js` は編集元として扱う。
- **生成順**：`catalog/site-build-pipeline.json` が順序・依存・検索境界、`scripts/site_pipeline.py` が事前検査を定める。purposeの2回の生成は、検索前の本文確定と検索後の資産版伝播という別の役割を持つ。依存注記は差分生成の自動skip機構ではない。
- **科学配布と追試**：`code/` の版固有の入力・参照・結果・manifest・verificationと、対応するpackager/validatorを確認する。追加計算は各caseの入力・独立参照・受入条件をreview/freezeしてから行う。新規版と旧版を分け、失敗も保存し、全固定入力とZIP単体での再現性を確認する。公開独立verifierの編集元は `scripts/templates/verify-depth-public.py.tmpl`。群allowlist・配信registry・workflowのSHA pinは既存パイプラインで揃える。

ホームと共通案内は `index.html`・`using/`、共通chromeは `scripts/site-chrome.mjs`・`site.js`・`site.css`。HPCI等の公開側独自資料は[README](README.md)の分野別手順を使う。取り込み元・対象版は `research-imports.json` 等で確認し、公開側の追加内容を保持する。

## 開始からローカル確認まで

1. 利用者の最新指示と、教材元ルートにあるローカル専用の `LOCAL-WORK-QUEUE.md`、`outputs/atlas-private-work-queue.json`、指定された進捗を読む。実際のHEAD・公開/CIレシートで状態を照合する。準備・実装・実行・公開を区別する。これら私用ファイルをpublisher・サイト・ZIPへ取り込まない。
2. `atlas-search-publisher/` で `git status`、`git remote get-url --push origin`、`git fetch origin main` を確認する。他作業があれば、最新のHR `origin/main` から `codex/` ブランチの隔離worktreeを作り、今回の変更だけを編集する。既存作業コピーをresetしない。
3. 正本・本文を編集し、必要な変更をステージする。**索引に入る本文・catalog・frontend・生成器が変わるときだけ、対象をまとめて明示生成する。** 容量制約時は下記の既存CIによる候補生成を使い、ローカル全生成を重ねない。ローカル生成を選ぶ場合は `python3 scripts/prepare-indexes.py` を使う。原則1日1回程度に集約し、通常コミットや変更のない対象では全再生成しない。公開前の変更・修正・鮮度未確認は、理由・実際の成功時刻・対象tree・ログを私用キューへ記録する例外とする。
4. ローカルの `prepare-indexes.py` はステージしたsnapshotから隔離生成し、生成差分をステージする。生成中の実質的なindex変更・生成先の未ステージ変更を拒否する。stat/cacheだけの更新は許す。生成中は元の内容・ステージを変更せず、終了後に `git diff --cached` を読む。CI生成を選ぶ場合は、次節の入力tree・patch・出力tree照合で取り込む。
5. 現行の `MAINTENANCE.md`・ルート `README.md`・`docs/` のMarkdownだけの変更は、検索入力の公開HTML・明示metadataを変えない。全索引のローカル再生成を省く理由を記録し、同じ候補SHAのCIによる `--check` で鮮度を照合する。入力外という判断を将来の別のMarkdown生成元へ無条件で広げない。
6. 下の静的検査とNode検査、差分・保存物の照合を行う。画面変更時は日本語・英語、狭幅・標準幅の実画面と対象図を確認する。一時previewは自分のプロセスを特定して停止し、変更したviewportも戻す。

```sh
python3 scripts/check-site.py
node --test scripts/*.test.mjs
git diff --check
git diff --cached --check
git status --short
```

CIの基準環境は **Python 3.12、Node.js 22**。上の静的検査・Node検査は標準機能で実行できる。ブラウザー検査だけは `package-lock.json` の固定依存と対応Chromiumを使う（`npm ci --ignore-scripts`、`npx --no-install playwright install chromium`、`npm run test:browser`）。科学ZIPの追試は別の固定依存・受入条件を使う。

ローカルのブラウザー検査が残す自分のHTML reportは、次の直接のsite検査前に作業コピー外の一時領域へ保存する。Gitでignoreされていても静的walkerに見えるためで、他作業のファイルを消したり検査対象を緩めたりしない。

pre-commitは既定で全索引生成をskipする。`ATLAS_REFRESH_INDEXES_ON_COMMIT=1` は実際にprepareを起動するopt-in。日付で自動skipする機構や私用キューを読むガードはない。通常コミットごとの有効化はしない。CIの通常更新はreceiptによる入力・生成物・gzip・参照の照合を使う。生成器・抽出器・スキーマ・未知の変更は必要な範囲の再生成照合へ戻す。日付やcommit数だけを理由に全再生成しない。

容量制約に対応する今回の運用では、このローカル全生成のopt-inも使わず、既定skipを保って次節のGitHub `candidate-build` を使う。既存のopt-in実装は保持する。

## 容量制約時の既存CIによる候補生成

既存の **Atlas cold-search performance verification** の `candidate-build` を、HRの固定した `codex/` 候補に明示指定する。新workflow・定期処理・追加worktreeは作らず、通常の全生成をGitHub上で一度行う。公開mainへの更新ではない。別作業の公開leaseがあれば、その必須確認後まで候補push・統合を直列に待つ。

1. 正本の変更を未公開のsource checkpointとしてコミットし、実際のsource SHAとtree、clean、HRのpush先を確認する。科学配布の版・固定入力・参照・図・ZIPは再生成しない。索引が古いsource checkpointをmainへ送らない。
2. 既存候補CIを確認してから `candidate-build` を一回だけ起動する。`[atlas-search-build]` はjobの条件であり、pushのpathsフィルターを越えない。catalog等だけの変更では既存の明示dispatchを使う。mainではこの生成stageは動かない。操作例と根拠は[検索性能の手順](docs/search-performance.md#容量制約時の候補生成と取得)を参照する。
3. 同source SHA・候補ref・run attemptのartifactから、`generation.json`、`prepare.log`、`generated.patch` の必要メンバーだけをHTTP Rangeで取得する。大きなartifact ZIP全体やtrace・画像を一括保存しない。patchはCRC検査と復号後SHA-256確認を行いながら圧縮保存できる。取得helperは適用・stage・dispatchをしないものを使う。
4. `passed`、`source_commit`、`input_tree`、patch/logのSHA、変更パスを照合する。`code/`・ZIP・科学ソース・私用ファイルを含む差分は取り込まない。許可した生成物の差分をreviewし、patchの保存分だけでなく生成物・Git blob・一時indexの追加分も容量予算へ含める。必要量が不明なら適用前に止める。
5. 対象のHEAD/treeとindexがそのsource checkpointのままcleanであることを再確認する。圧縮patchを標準入力から `git apply --index --binary --check` で確認してから適用し、`git write-tree` と `generation.json` の `output_tree` を完全一致させる。失敗時はreceipt・ログ・部分取得物を保持し、別のsourceへ同じpatchを流用しない。
6. 生成差分をreview・コミットしてHR候補へpushし、最終候補の同SHAで **Public site checks** の標準 `prepare --check`・全Node検査・日英4ブラウザー条件を確認する。初回source CIの索引未更新失敗、遠隔生成の成功、最終候補全CIの成功を別記する。容量制約を理由に検査を除外しない。生成の実日時・source/input/output tree・run・圧縮patchと復号SHA・ログを私用記録へ残す。

この経路では、手元の全snapshot再生成や全Node fixtureの展開を繰り返さず、最終候補のGitHub全CIで同じ検査を完走させる。必要な差分・軽量検査・保存物照合は手元で行う。artifactは恒久バックアップではないので、小さい生成receipt・ログ・検証済み圧縮patchを保持する。公開後のPages・HTTP・実画面・公開ZIP Linux追試は下記のとおり省略しない。

## 候補固定・公開・実配信の確認

1. 変更をコミットし、HRの `codex/` ブランチで **Public site checks** の3 jobsすべての成功を確認する。`check` jobは全生成の鮮度・参照、並列の `logic` jobは全Node検査、`browser-smoke` jobは日英×390/1280pxの4profileを確認する。ブラウザー検査は数値計算の追試を代替しない。検証中のSHAと作業コピーはcleanに固定する。
2. 公開直前に最新の `origin/main` と私用キューの実公開中状態を再確認し、他作業の公開に重ねない。差があれば今回の変更だけを統合し、影響する検査を再実行する。実際のpush URLが `hrkoyama/hrkoyama.github.io`、Pages設定が `main` のルート・`https://hrkoyama.github.io/` であることを再確認する。
3. 固定候補を **`git push origin HEAD:refs/heads/main`** で公開する。隔離ブランチから古いローカル `main` を誤って送らない。force pushはしない。
4. 公開した同じSHAで **Pages build and deployment** と **Public site checks** の成功を確認する。匿名HTTPで変更したページ・文書・図・ダウンロードのURL、内容、版・ハッシュを照合する。保存物の照合と、新たな数値実行を区別して記録する。
5. mainのPublic site checks成功後に自動起動する **Atlas lightweight public Linux verification**（`.github/workflows/atlas-depth-linux.yml`）のscope判定を確認する。[Linux追試の実行条件](docs/atlas-depth-ci-scope.md)に従い、科学コード・固定入力・参照値・公差・ZIP・科学検証器・実行環境の変更は、従来どおり同SHA/公開registryのSHA/ソースcheckoutなし/全登録群・全固定case/pytest失敗・error・skipなしをreportと全JUnitで確認する。文書・数式解説・リンク・サイト索引とその表示用生成物だけなら `mode=not-required` と科学jobのskipを確認し、科学計算の完了を待ったり再試行したりしない。同SHAの通常サイト検査は省かない。完全な差分を取得できない場合は判定jobを失敗にして止め、判定不能を全科学計算の起動理由にはしない。過去の科学追試の失敗はレシートへ残し、新しい科学実行の成功とは扱わない。手動・週次の全追試は維持し、数値側に未検証の変更があれば文書変更が続いても全追試する。
6. 実行・配信・CIの実レシート、実際の日時と対象SHA/treeをローカル専用の進捗へ保存して完了を記録する。未確認の日付や成功を補わない。公開確認後のpublishedラベル・公開記録・索引だけの変更は、最新の日次集約指示に従って根拠付きの私用提案へ残し、次の許可済み集約でHEAD/blobを再照合する。自動反映・二回目の索引更新/公開は行わない。

軽量Linuxの自動起動と週次設定は既存workflowにある。共通22例を対象とする手動の **Atlas public Linux verification**（`atlas-public-linux.yml`）やRKDG専用検査は対象が異なる。全体を同じ件数・同じ実行として記録しない。今回の変更に必要な検証範囲を確認し、重い科学実行を追加しない。

軽量Linuxジョブの外枠は45分とし、配信一致待ち・依存導入・全登録群の検証・結果保存の時間を含める。共通検証器の1群当たりの外側の待ち時間は240秒で、pytest・固定ファイル照合・driver実行が同じ枠を共有する。2026年11月28日に、従来の120秒枠が変更のないforward-step・DSMCの固定計算を環境の速度差で途中停止していたため、実行記録に基づいて外側の資源保護枠を改訂した。各ZIP内の入力、科学計算側の既存時間・ステップ上限、参照値、公差、受入条件は変更しない。詳細は[外側の実行時間枠](docs/atlas-depth-ci-scope.md#外側の実行時間枠)を参照。

外部CI中は、別の隔離workspaceで次batchの調査・独立実装・軽量検査を進めてよい。数値実行前のreview/freezeは必要。現在のCI失敗修正を優先し、公開backlog登録・索引統合・次のpushは現在の必須公開確認後に直列化する。定期ジョブ・常駐処理・容量の定期監視を新設しない。

量子化学の追加開発は小さな教育用モデルと少数の固定入力を基本にする。大規模な基底/k点走査、重い独立参照の再生成、長時間の第一原理MD、実物質の精密計算は利用者の改めての指定範囲で扱う。保存結果の照合・代表固定caseの再実行・詳細収束検証を区別し、既存の成功履歴・配布版・公差を保持する。

## 科学配布の修正時の明示した遠隔生成

科学入力・条件・旧版は維持し、新版ZIPをローカルで独立検証してから、版・ID改訂・registry/pinを候補へ保存する。大きな派生サイトの生成には、既存 `atlas-search-quality.yml` の `target=candidate-build` と `full_generation=true` を同時に明示する。非mainの `codex/` 候補でだけ動作し、ID照合、標準の全体生成、xCard生成を一括で行う。科学ソース・ZIP・正本catalogへの生成差分を拒否し、入力SHAと出力treeを記録する。通常の検索生成は従来の限定範囲を保つ。生成コミットの同SHAで通常CIを別途通してから公開する。

## 他資料の保護と復元の入口

大学ノートの公開済み画像・PDF・ページ選択・マスクを保持する。非公開原本・全文OCR・マスク前画像・個人情報・アカウント情報を取り込まない。公開書誌と対応は `notebooks/bibliography.json`・`notebooks/material-links.json` を使い、未確認の講義・担当・年を補わない。変更時は既存の個別確認と `scripts/check-notebook-material-links.py` を用いる。詳細な既往判断は保存原文を参照する。

公開履歴の控えが必要なら、作業コピー外へ `git bundle create ../hrkoyama-site.bundle --all` で保存し、`git bundle verify ../hrkoyama-site.bundle` で確認する。既存の控えは上書きしない。復元先を分けてcloneし、静的検査・保存物の照合を行う。非公開の教材元・書籍原稿の保管も別途保持する。

公開の取り消しは対象コミットを `git revert` し、差分・保存物・検査を確認して同じHR公開手順を使う。共有履歴の強制上書きや旧サイトの再公開を行わない。`google0b2aef3d9ae4b856.html` と既存のSearch Console対象・`sitemap.xml` URLを保持し、配信成功とGoogleへの登録/順位を区別する。検索語・訪問者入力を収集する仕組みは追加しない。

## 旧見出しの互換案内

<details>
<summary>以前の見出しへのリンク（すべて保存原文の履歴）</summary>

以下の見出しは旧フラグメントURLを残すための案内。現行の件数・手順は上記を使い、当時の記述は保存原文で読む。

## 優先度2の保守境界と検査（2026-11-23）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 候補28〜37の集約追加（2026-11-23）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 実装範囲の表示と軽量な共通検索（2026-11-23）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 公開先の固定ルール

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 通常の更新

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 編集する正本

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 資料の見せ方・読みやすさ

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 大学ノートと非公開資料の対応

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 公開前の自動確認

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## バックアップと復元

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 検索登録

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 数値計算アトラスの手法情報とコード版

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 分野ごとの実装・検証の深さ（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## H₂分子RHF（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 周期HeのKS-LDA（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 分野をつなぐ入口（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 自動微分の共通基盤とBratu検証

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 多原子DFTの原子間力（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## Bratuの陰関数感度と離散随伴

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## Bratuの合成観測による逆問題

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 2次元TMzのYee FDTD（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## Bratuの複数パラメータ推定・正則化・識別可能性

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 6分野の軽量な補助検証（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## FDTDの媒質界面・左右x方向PML（第2版、2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## FDTDの四辺・角PML（第3版、2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## アトラスの検索と3つの入口

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 表示同期とCSVR／Langevin比較（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## FDTDの媒質界面への斜め入射（第4版、2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 非線形反応拡散・パターン形成の独立検証（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## FDTDのp偏光・Brewster角・全反射（第5版、2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 解説章の統一目次

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 教科書・参考文献と章ナビゲーション

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 多峰性MCMCと診断の独立照合（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 索引のまとめ更新と公開前の鮮度確認

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 式・問題図・厳密解の補助索引

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 図から問題別の方程式・参照・コードへ進む

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 手法から方程式・問題図・参照・コードへ進む

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## CT／GLMの同条件比較と格子・時間収束（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 基盤手法の条件数・残差・収束（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## FDTDの損失・分散媒質（第6版、2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## Lie–Trotter／Strangの比較解説（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 同条件のLie–Trotter／Strang反応拡散比較（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 粒子・輸送の独立参照・保存則・統計誤差（2026-11-22）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 利用者のAIエージェント向け開発基盤の年末計画（2026-11-23）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 全候補の逐次実装と図版化（2026-11-23）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 2D RKDGのAIエージェント向け開発キット（2026-11-23）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 球対称Nohの追加版

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 軽量2D Cartesian Noh（2026年11月23日）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 軽量Sedov–Taylor爆発（2026年11月23日）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

### Sedov r2：警告をエラーとする公開追試への修正

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## Double Mach反射の軽量な多格子比較（2026年11月23日）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 前向きステップの軽量な2D検証（2026年11月23日）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 低Machの等エントロピー渦と空間流束前処理（2026年11月23日）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## Guderley収束衝撃波の軽量な球対称検証（2026年11月23日）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## Euler二重膨張波の段階正値性（2026年11月23日）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## Zalesak型2D回転輸送（2026年11月23日）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## RKDGの開発・修正プロンプト（2026-11-23）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 候補13〜17の5件一括追加（2026-11-23）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## レベルセット法とVOF比較・軽量2D円の移流（2026年11月23日）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 同時期のLevel Set追加と5候補の統合

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## スペクトル要素法とFR法の軽量な比較（2026年11月23日）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## RKDGの実測した組み立て・修正プロンプト試験（2026-11-23）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 候補18〜27の10項目をまとめる運用（2026-11-23）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 候補18〜27の実公開確認（2026-11-23）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

## 候補28〜37とDSMC性能改訂（2026-11-24）

[当時の記録を読む](docs/maintenance-history/through-9dde4815.md)。

</details>

### 初学者向け19章教材（2026-11-24版）

`catalog/atlas-foundations-course.json` が本文・数式・例題・図の説明・38問の解答の共通原稿。公開入口は `/numerical-methods-atlas/learn/numerical-foundations/`。日本語のWeb/PDF教材であり、英語目次では言語を明記して案内する。既存の読み物章数や科学検証群数へ19章・19図を加算しない。

`build-atlas-foundations-course.py` は固定PDF/図/ZIPのSHAと原稿の一致を確認し、Webだけを生成する。通常の `refresh-site.py` は科学計算、MathJax、ReportLab、PDF生成を実行しない。公開版の原稿を変えるときは、先に小さな計算例の固定条件をレビューし、`scripts/foundations-course/` の実行・テスト・独立ZIP展開確認、共通数式SVG、PDFの再生成・全ページの目視確認、`verify-foundations-book.py` の抽出照合を行う。既刊PDFとZIPは保存し、公開済み版を黙って差し替えず版を追加する。

本教材の計算はPython 3.12標準ライブラリのみ。25計算テスト・2照合テスト・34固定判定・15CSVを `verify_release.py` で照合する。最初の風上法の粗い格子系列の失敗は履歴へ保存し、閾値を変えず系列を細かくした。意図的な不安定・低次対照の検出合格と、高精度法の合格を区別する。PDF制作時のみReportLab 4.4.9・svglib 1.6.0・MathJax 3.2.2・日本語TrueTypeフォントを使う。図は保存CSVから描き、WebとPDFで同じSVGを使う。公開前は `Foundations course candidate Linux verification` が候補ZIPをLinuxで実行する。公開ZIPだけのLinux追試は `Foundations course public Linux verification` に記録する。 文書・リンクのみの自動更新では科学計算を起動しない。公開用はAtlasの同SHAの判定に連動し、候補用・RKDG用もpush全体の差分を判定する。数値コード・入力・公差・科学実行条件の変更と、明示的な手動追試は維持する。

初公開前R2では、丸めの影響を観察するderivative.csvのOS間等値照合を、80桁の独立Taylor参照とULP由来の境界へ修正した。初候補ZIPとLinux失敗を保持し、元の25計算テスト・34条件・他14CSVの公差・保存値・図を保持した。新しい2照合テストは両OSの記録値の検査と破損値の拒否を確認する。Pythonのlibm全般に1ULP精度を仮定せず、固定入力のsin/cosを参照式で検査する。


## English edition of the 19-chapter foundations course

`catalog/atlas-foundations-course.en.json` is the shared English Web/PDF manuscript. The English route is `/numerical-methods-atlas/learn/numerical-foundations/en/`; both language controls retain the current chapter. The English reading directory links the English edition. The existing chapter registry and scientific group counts are unchanged.

The English source is bound to the Japanese source SHA. `scripts/foundations_en_contract.py` checks the same 19 chapters, 38 answered questions, 36 TeX formulas, data-file identities, and equivalent Python syntax trees (comments alone are translated). English prose, captions, and answers are translated; the 19 existing plots, 36 SVG equations, Japanese PDF, inputs, saved results, scientific tolerances, and code ZIP remain unchanged. The English course supplies execution instructions; the shared archive retains its Japanese README and provenance.

`.github/workflows/foundations-course-english-authoring.yml` generates the English PDF on an isolated GitHub candidate, using ReportLab 4.4.9, svglib 1.6.0, pypdf 6.21.4 and embedded DejaVu fonts. It extracts every shared manuscript fragment, renders every page with Poppler, and retains source-bound PDF/PNG/contact-sheet hashes. Review the complete rendered output before publication. Ordinary index refresh only validates the frozen PDF/assets and generates HTML; it never builds a PDF or reruns science. English book assets are versioned separately, and Japanese frozen edition bytes are preserved. Revisions to a published English PDF require a new immutable edition, not a silent replacement.

Use the existing explicit GitHub candidate-build for index generation; retrieve only the verified compressed patch, source-bound PDF and selected QA evidence. The course browser scenario checks all 19 English chapters, loaded images, horizontal overflow, answer toggles, and chapter-preserving language links in the four existing locale/viewport profiles. Run all normal candidate and same-SHA main checks, then verify public English pages, shared figures, PDF and language navigation. Existing public-ZIP Linux workflows still run; do not dispatch duplicates. Preserve failures and record actual receipts in the private queue, with no metadata-only second publication.


## 候補48〜57の実公開確認（表示更新は次回集約）

最終 f08147fa21f89bf5a1d13d8ae34fcd35090a1c79 をHR mainで公開。追加5群9科学例・108pytest/511判定、公開ZIP Linux全52群106例1352pytestと全52JUnit、実サイトNode 603件・ブラウザ16件、匿名HTTP 1823件、実HR日英390/1280の12表示と実際の代表画面目視が合格。55は選択原典の文献読解であり、Arnoldi原本画像・式記号の未確認とAMS403を保持し、数値例を追加しない。実験・参照・失敗履歴は各配布に保持する。

published表示・この公開記録・対応索引だけの更新は日次集約方針により次回の承認済み集約へ保留。科学公開の必須作業に未完了はなく、残る候補53件とは区別する。詳細は /numerical-methods-atlas/validation/verification/2026-11-24-batch48-57-public.json 。


## 候補58〜67のローカル科学検証と登録（2026-11-24）

非線形解法の大域化、逆モード/VJP・Hessian-vector積・非滑らか点、時間離散随伴・離散fold近傍感度・分布係数、GN/LM・BFGS/L-BFGS・雑音/正則化の4補助群10候補を登録。固定入力の主計算と独立展開ZIPの再実行で、104pytest・883固定判定が合格し、主図とギャラリー用の20PNG（各SVG/PDFも配布）を確認した。これはローカルの正規配布確認時点の記録で、公開後の同一SHA CI/Linux/HTTP/UIの完了宣言ではない。各版のverification.jsonが実行環境・合否・ハッシュを記録する。

Bratuの状態補正では、通常精度で指定残差に届かなかった2主試行と固定線形比較の未達を保持した。新しい状態専用法は補正をhi+loで持ち、積和の内部拡張精度を使って元の目標を満たす。物理状態の保存はfloat64のままとし、通常の感度/随伴GMRES、独立参照、入力、公差・反復上限・受入条件は保持。射影した通常精度ベクトルの未達を拡張候補の成功へ読み替えない。Python 3.12で確認し、詳しい数値範囲と過去入力の説明文の上書き規約は、[随伴配布のREADME](code/validated-examples/2026-11-24/adjoint/README.md)とpre-run-contract.jsonに明示した。

新しい有限次元モデル2項目は物理空間の次元を割り当てず、既存モデル・手法の科学記述と配布版を保持する。専用dogleg例の範囲を明示し、出典は実際の選択閲読範囲と未読原典を区別する。雑音の標準偏差sigmaと共分散Sigma、直接参照の有限残差、選択後の局所線形共分散の限界も区別する。

索引・派生ページ生成と全体検査は、既存の明示GitHub candidate-buildへ集約する。今回の追加10候補の反映を同日集約の例外理由として私用キューに残す。検索の圧縮表現を改善するが、内容・AI JSON/Markdown・旧形式の読取り・検索/性能予算は保持する。公開後のpublished表示と確認記録だけの更新は、実必須確認後に私用提案へ保存し、次の承認済み集約へ送る。


## 候補58〜67の実公開確認（表示更新は次回集約）

最終 c89776f807fc0137d3aa46aba172a784dabc61aa をHR mainで公開。追加4群10科学例・104pytest/883判定。公開ZIP Linux全56群116例1456pytestと全56JUnit、実サイトNode 621件・ブラウザ 20件、匿名HTTP 1653件/363919929bytes、実HR日英390/1280の16表示と代表画像の目視が合格。原典の選択読解範囲・入力・参照・包装改訂と失敗履歴を保持する。

published表示・公開記録・対応索引だけの更新は日次集約方針により次回の承認済み集約へ保留。今回10候補の科学公開必須確認と、残る候補43件を区別する。詳細は /numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json 。


## 候補68〜77の実公開確認（表示更新は次回集約）

最終 35e34ae130d47cc43445765b88e99c0c556c38bb をHR mainで公開。追加4群11実行例・10候補・8新physical primary・116pytest。公開Linux全60群127例1572pytestと全60JUnit、実24browser、12cold-search、匿名HTTP 2089件、実HR UI 16表示と代表画像目視の証跡を保存。元の未達目標を成功へ変更せず、旧科学・出典・失敗履歴を保持する。残33候補。published表示と公開記録だけの更新は次回の承認済み集約へ保留。詳細は /numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json 。


## 2026-11-25 batch78–87 public confirmation (daily aggregate)

Published 9e594d215f9646443b1facc44b09b93d7f19f05e on hrkoyama.github.io: 3 groups/11 cases/87 new pytest, 25 saved PNGs; source86 is references only. All6 main workflows, full63-group/138-case/1659-pytest public-ZIP Linux, Node660/browser28/Cold12, HTTP, nativeUI16 and root9-image review passed. Original accuracy study goals remain mixed: quadrature75 met/27 unmet/3 unresolved (no numeric return); small-models60/65. Scientific packets and15069 earlier immutable files remain unchanged. Record: /numerical-methods-atlas/validation/verification/2026-11-25-batch78-87-public.json
