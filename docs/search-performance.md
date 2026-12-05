# 初回検索の性能検証

固定条件の合成負荷で初回操作を測る。実スマートフォンや実利用者の速度保証とは区別する。数値ソルバー・独立参照・配布ZIPは再実行・再包装しない。

- 対象：日英それぞれ、ホーム検索とアトラス範囲の全体検索。固定語は `Sod test`、各3回、計12標本。390×844px、1 worker、再試行なし。
- ブラウザー：既存lockfileのPlaywrightと対応Chromium。Linux runnerのCPU型・OS・Node・ブラウザー版・入力commit・測定treeを各標本へ保存する。
- 条件：新しいcontext、HTTP cache無効、service worker禁止。移動前から全要求へ下り1.6Mbps・上り0.75Mbps・最小ヘッダー遅延150msを適用し、CPU速度を4倍のslowdownへ設定する。これはCPU使用率4倍という意味ではない。
- 時間：移動開始→検索入力可能、DOMのinput/submit→先頭結果が操作可能、移動開始→結果まで。候補URLの正しさ・クリックのactionabilityと2描画frameを確認する。
- 内訳：実際のencoded/decoded body、索引転送時間、受信→JSON利用可能、JSON利用可能→結果、long taskを残す。後二者は複合区間で、解凍・解析・検索・描画それぞれの厳密なCPU profileではない。計測用fetch timingとobserverの小さな負荷も含む。
- 集計：全標本と最小・中央値・最大。3回から安定したp95や利用者全体の速度を主張しない。測定前の根拠のない速度合格値は設定しない。12標本・正しい結果・同一索引SHA・通信/ページエラーなし・スキップなしを確認する。

候補は `scripts/serve-atlas-gzip.py` のloopback fixture、公開後は **https://hrkoyama.github.io/** のCDNを使う。候補fixtureは主要HTML・索引・言語文書の圧縮cacheを先に用意するが、ブラウザーは毎回cold contextにする。OSのdisk cacheまでcoldにする試験ではない。公開側は測定前に、このcheckoutの主要6資産とのSHA一致を待つ。

`npm run test:search-performance` は通常の `test:browser` と別の設定。`ATLAS_PERF_TARGET=published` が公開側、それ以外の既定は候補fixture。結果は `test-results/search-performance/`、集計は `node scripts/summarize-search-performance.mjs`。失敗時の標本・traceもworkflow artifactへ保持する。

`Atlas cold-search performance verification` は定期実行しない。関連変更のmain pushでは公開版を測定する。候補ブランチでは明示dispatchかcommit中の `[atlas-search-measure]` で測定する。全索引生成まで必要な場合だけ `[atlas-search-build]` または `candidate-build` を明示指定し、生成ログ・入力tree・出力tree・patchを別に保持する。通常コミットごとの全再生成には使わない。ローカル容量不足時も、公開前に生成treeと取り込むpatchを照合する。

使用APIは [Playwright CDPSession](https://playwright.dev/docs/api/class-cdpsession)、[DevTools Network](https://chromedevtools.github.io/devtools-protocol/tot/Network/)、[DevTools Emulation](https://chromedevtools.github.io/devtools-protocol/tot/Emulation/) を参照する。計測は独立したテストcontextで行い、訪問者向けJSへの計測・送信機能は追加しない。

## 容量制約時の候補生成と取得

[運用追記前の文書（旧全文保存版）](search-performance-before-remote-generation-2026-11-24.md)を同じdocs階層に保持しています。以下は容量制約時の運用追記です。

[既存workflow](../.github/workflows/atlas-search-quality.yml)の `candidate-build` は、非main候補で標準の `prepare-indexes.py` を一回実行し、生成差分をstaged treeへ含めた状態で12標本を測る。`candidate` は生成せず候補を測り、`published` はmainの配信版を測る。ローカルの全snapshot作成を避けるための経路であり、科学計算・図・配布ZIPの再生成stageではない。

公開先・他作業のlease・固定source SHA/treeを確認し、検証対象のHR `codex/` 候補をpushした後、既存runとの重複がないことを確認して明示dispatchする。次は既に`gh`を使える環境での操作例で、refは実際の固定候補へ置き換える。認証情報をコマンド・ログ・ファイルへ書かない。

```sh
gh workflow run atlas-search-quality.yml \
  --repo hrkoyama/hrkoyama.github.io \
  --ref codex/reviewed-candidate \
  -f target=candidate-build
```

同じ操作のAPIは `POST /repos/hrkoyama/hrkoyama.github.io/actions/workflows/atlas-search-quality.yml/dispatches`、入力は `ref` と `inputs.target: candidate-build`。担当者がどちらか一方を一回だけ使う。容量確認やartifact取得のhelperからdispatchしない。

完了した同source SHA・ref・run attemptの `atlas-cold-search-…` artifactから、生成メンバーだけを選ぶ。格納名は通常 `search-quality-build/{generation.json,prepare.log,generated.patch}` で、先頭の `test-results/` が付く場合や単独名の場合もあるため、実際のZIP directoryを読み、候補が重複したら拒否する。全artifact ZIP、全trace、全画像は保存しない。

- `generation.json`：`passed`、`source_commit`、`input_tree`、`output_tree`、`changed_paths`、patch/logのSHA-256と実生成時刻を保存する。sourceのSHA/treeが手元のclean候補と一致しなければ適用しない。
- `prepare.log`：小さいログとして保存し、`log_sha256` と照合する。失敗runのログも成功に付け替えない。
- `generated.patch`：ZIPメンバーのCRCと、復号したpatchの `patch_sha256` を確認する。streamでgzipへ保存すれば、大きなZIP本体・raw patch・別checkoutを追加する必要はない。全artifactのSHAを取得済みとは主張せず、取得メンバーと転送量を記録する。

差分は既存の生成物だけかをreviewし、科学 `code/`・ZIP・科学ソース・私用記録を含めない。適用前に残り容量と追加量の予算を確認する。圧縮ファイルが小さくても、生成物・Git blob・一時indexの容量は別に要る。

圧縮patchは標準入力で二回読む。最初は `git apply --index --binary --check`、review後に `--check` を外して適用する。これは手動のGit変更であり、取得helperは実行しない。適用先は同じsource SHA/treeで、staged・unstaged・未保存ファイルを混ぜない。直後の `git write-tree` が生成receiptの `output_tree` と完全一致しなければ、別のsourceへ調整適用して成功扱いにしない。

生成差分をコミットした最終候補をpushし、その同SHAで標準の **Public site checks**（索引鮮度・全Node・日英4ブラウザー）を通す。遠隔生成runが成功しても、最終候補CIや公開後確認の代替にはならない。失敗・中断・部分取得は保持する。生成後に正本を変更したら古いpatchを使い回さず、必要性と理由を記録して再度reviewする。公開までの残りの確認は[保守手順](../MAINTENANCE.md#候補固定公開実配信の確認)に従う。

これらのcommit markerだけではworkflowのpush pathsフィルターを越えない。

## 検索語の可逆な格納形式

`compact_search.py` は、語彙IDと各レコード・言語の所属関係を転置し、同じ所属リストを共有する `inverted-membership-varint-base64-v1` を生成する。クラスID列は符号なしvarint、各所属リストは昇順のchannel IDの差分varintである。語彙のUnicode接頭辞符号化と、重複行文字列を共有する既存形式を使い、4文字以上の反復文字列を共有候補にする。ブラウザーの `compact-index.mjs` は語順を復元し、旧形式と同じ全文検索語・レコード・見出し・URLを返す。旧数値配列と旧base64差分列も引き続き読み込める。

復元時はchannelの重複・欠落、非正規varint、範囲外ID、重複クラス、未使用クラスを拒否する。所属の総数と展開後文字数にも上限を設け、共有リストの反復参照による過大な展開を防ぐ。公開AI JSON・Markdown・長文detailsは維持する。保存済み旧索引での同値比較に加え、更新した索引のサイズ・日英検索結果・実ブラウザーの初回性能は同じ候補SHAのGitHub CIと公開後の実HR測定で確認する。

## 収録拡張時の転送量予算（2026-11-25）

最終23候補の統合で、アトラスの検索対象は945章・資料エントリーとなった。生成候補 `bbf83f98dfeeff4d3a093ca7dfe5f8054ac80ae0` の索引はUTF-8で5,431,370バイト、Node.js22のgzip level9で1,942,579バイトだった。従来の1,700,000バイト予算を超え、[生成後の容量検査が失敗した記録](https://github.com/hrkoyama/hrkoyama.github.io/actions/runs/45613038674)を保持する。これは科学計算の数値誤差や固定入力の失敗ではない。

検索語・出典・順序・レコードと既存の検索結果を保持して収録を完了するため、`search/budgets.json` のアトラスgzip予算を **2,000,000バイト**へ改訂する。アトラスの展開後6,000,000バイト、サイト全体の展開後8,200,000バイト／gzip2,600,000バイト、復元時の個別上限は維持する。試測した可逆圧縮は十分な削減に至らず、新しい複雑な復号形式は今回導入しない。

予算の改訂は速度向上や初回応答時間の保証を意味しない。上記の12標本・通信／CPU制約・全件保存・正しい結果・SHA照合・エラーなしの条件を保ち、同じ最終候補と公開SHAで実測する。従来の[公開版812f0e1aの12標本](https://github.com/hrkoyama/hrkoyama.github.io/actions/runs/45585831164)を比較基準として、入力から結果までの時間・実転送量・long taskを対比する。候補fixtureと公開CDN、runnerの違いは区別し、CIの成功だけを速度改善の根拠にしない。科学ソルバーの受入条件・公差・保存済み配布版は変更しない。

## Atlas・全体検索と再検索の測定（2026-12-05現行）

従来の測定条件・操作可能性・SHA照合・通信とページのエラー検査は保つ。上の初回Atlas測定12標本をそのまま残し、次の測定を追加する。過去の12標本に未計測の値を補わない。

- サイト全体範囲の検索ページを日英各3回、計6標本測る。Atlasの12標本とは別に集計する。固定語は同じ `Sod test`、390×844px、1 worker、再試行なし。
- 各初回測定後、検索語を空にして送信し、古い結果がなくなったことを確認してから同じ語を再入力する。input/submitから操作可能な結果までを別記録する。HTTP cacheは無効のまま、同じページ内の解析済み索引と検索エンジンを再利用し、索引の追加通信が0件であることを確認する。別ページやHTTP cacheの温まりの測定とは区別する。
- 全標本と最小・中央値・最大を保存する。Atlas12標本・全体検索6標本それぞれで、欠落・重複・異なる入力SHAや索引SHA・不正な時間値・再検索時の索引再取得を不合格にする。遅い標本も削らず、3回から安定したp95を主張せず、根拠のない速度合格値を新設しない。

`npm run test:search-performance` と `node scripts/summarize-search-performance.mjs` の既定は従来のAtlas測定。`ATLAS_PERF_SCOPE=all` を両方へ付けると全体検索を測り、`test-results/site-search-performance/` へ別保存する。既存workflowで両方を順に実行し、失敗時の標本・traceも保持する。訪問者向けJSには測定や送信処理を追加しない。

## 解説追加の余裕を持たせる予算（2026-12-05）

171手法の式・適用条件の点検後の公開版 `b67b72b0ce5615d13858660053b5f82d716f0ab2` は、Atlasが977レコード、全体検索が1,415レコード。Node.js 22のgzip level9でそれぞれ **1,997,302／2,565,085バイト**、UTF-8 JSONでは **5,841,622／7,339,580バイト**だった。旧予算の残りはAtlasの圧縮後2,698バイト、展開後158,378バイトしかなく、圧縮後だけの改訂では解説追加の余裕が残らない。

[この公開版の12標本](https://github.com/hrkoyama/hrkoyama.github.io/actions/runs/47503509187)では、上記の低速回線・CPU制約でAtlasのinputから操作可能な結果までの中央値が各群 **15.14〜15.30秒**、索引転送が **10.31〜10.36秒**だった。実配信のencoded bodyは2,031,611バイトであり、CIで容量予算と比べるgzip level9のサイズとは区別する。これは初回の待ち時間が短いという結果ではない。従来測定はAtlas範囲だけだったため、全体検索6標本と同一画面の再検索も追加して判断材料をそろえる。

`search/budgets.json` を、Atlasは **UTF-8 JSON 8,000,000／gzip level9 2,500,000バイト**、全体検索は **10,000,000／3,250,000バイト**へ改訂する。圧縮後の予算は両方とも旧値の25%増。現在の索引に対する残りは **502,698バイト（約25.2%）／684,915バイト（約26.7%）**となる。文字列長・行数・所属展開量など、復号時の個別の資源上限は維持する。

この改訂は容量の運用設定と測定範囲の更新であり、索引・検索語・検索結果・解説本文を作り替えない。旧予算から増やした500,000／650,000バイトの転送時間だけを下り1.6Mbpsで単純換算すると、追加は2.50／3.25秒となる。実配信の圧縮率、解析・検索・描画、内容構成の影響を含む将来の速度保証ではない。余裕を無制限に広げず、以後も両索引と予算ファイルの変更を既存の性能CIの起動対象にする。数値ソルバー・入力・公差・保存結果・図・配布ZIPの変更時に行う追試は維持する。

## 初回検索の選択読み込み（2026-12-05）

本文、数式、節ID、全977／1,415レコード、既存の完全索引と不変detailsを保持して、ブラウザーの初回読み込みを分離する。`scripts/build-query-shards.mjs` と `scripts/partitioned_search.py` が従来の完全なcompact索引から `search/{atlas-,}route-index.json` と内容ハッシュ付き `search/terms/*.json` を明示生成する。ローカルでサイト全体を展開せず、既存の隔離候補生成を使う。

英数字の検索語は、従来と同じ正規化・ASCII単語境界の一致フラグと本文中の出現回数を、固定256分割から必要なファイルだけ読む。出現回数は従来の得点 `min(8, log2(1 + count))` が同じ値になる255で飽和させ、重なりを数えない `split` の規則も保つ。大文字小文字や全角英数字を正規化し、別の長い単語の一部に現れる回数も得点用に保持する。本文・表題・分類・優先IDに単独のASCII連続語として存在しない検索語は、本文にも同じ単語境界で一致しない。手法・目的・実行意図・方程式等の優先順位は従来の関数を共用する。

日本語、句読点、数式記号などを含む検索には、全Unicode語彙と全レコードへの所属を可逆に格納した一つのファイルを読む。従来の文字列・語数・行数・所属展開量の資源上限を保ち、本文の省略表示を検索対象の代わりにしない。必要なファイルを読み終えてから全結果を表示する。失敗やチェックサム不一致は読み込みエラーとし、同じ語で再試行できる。検索語はURLのフラグメントとブラウザー内だけで処理し、追加取得先も固定された公開ファイルのハッシュ名となる。

`partitioned-search.test.mjs` は変更前の公開エンジン全文をSHA付きで保持し、全Unicode語彙・所属・表示用メタデータの一致、全171手法のID・日英名を含む結果・得点・順序、プレビューにはない本文語、単語境界、重複・重なり・出現回数飽和、失敗後の再試行を検査する。ブラウザーでも日英・狭幅／標準幅で全検索リンク、Unicode語、再試行を確認する。科学ソルバー、入力・公差・参照・図・ZIPは実行も変更もしない。

従来のAtlas12標本と全体検索6標本、下り1.6Mbps・遅延150ms・CPU4倍制約・新規コンテキスト・HTTPキャッシュ無効を継続する。追加の `ATLAS_PERF_QUERY=unicode` は「共役勾配法」を日英UIの共通検索入口で測り、Atlas6標本と全体6標本を別の `*-performance-unicode` ディレクトリへ保存する。合計30回の初回検索と同数の再検索で、英数字経路だけを測らない。

報告形式3では `index_encoded_bytes` と `index_decoded_bytes` は共通索引と**実際に取得した全語彙分割の合計**、`index_transfer_ms` は最初の索引要求から最後の語彙分割受信までの経過とする。各ファイルの配信SHA・圧縮・回線制限適用も確認する。JSON時刻は共通索引の解析終了を指すため、その後の区間には追加取得と検索・描画が含まれる。共通部分だけを測って高速化としない。再検索は古い結果を消してから行い、全索引ファイルへの追加要求がゼロであることを検査する。3回ずつの中央値・最小・最大を全て残し、共有ランナーの変動と候補サーバー／公開CDNの違いを区別する。任意の待ち時間閾値や、信頼できないp95は導入しない。

## DG・MUSCL・WENOの個別測定（2026-12-05）

`ATLAS_PERF_QUERY=dg`、`muscl`、`weno` を追加し、それぞれの語を日本語・英語UIとAtlas・サイト全体の両範囲で3回ずつ測る。最初の結果はDG、MUSCL、WENO5-JSの各手法であることを確認する。従来のSod test 18標本と「共役勾配法」12標本を削らず、新しい36標本を加え、合計66回の初回検索と66回の同一画面再検索を別々に保存する。各語・範囲の出力先を分け、遅い標本や失敗を除外しない。

通信・CPU制限、完全な取得量の合算、配信SHA、再検索の追加通信ゼロ、入力から操作可能な結果までの時刻の定義は上記と同じ。候補fixture同士の前後比較と公開CDN同士の比較を区別し、候補サーバーの測定値を公開CDNの実測値として記さない。既存の完全な測定ソースと不変fixtureは保存し、追加した測定だけを検証する差分fixtureで連結する。科学計算、固定入力、公差、図、配布ZIPの生成・実行は含まない。

日本語を含む手法名・別名・表題・見出し・実行例の識別語にも、同じ全文語彙から一致情報を事前生成する。抽出規則は生成器とブラウザーで共有し、Unicodeの部分文字列一致と重なりを数えない出現回数を保つ。英数字用とは別の固定256分割に保存し、「共役勾配法」のような登録語では、その分割だけを読む。ASCIIの単語境界や既存の得点計算を変更しない。

登録語以外を一つでも含む検索は、従来の完全なUnicode語彙で検索する。本文だけにある語、記号、未登録の語、複合検索を削らず、部分一致を完全一致へ狭めない。Unicode統計のない旧routing metadataも全文語彙で読める。全登録語の出現回数を本文から独立に照合し、旧エンジンとの全結果・得点・順序の一致、補助文字・不正サロゲート・再試行、登録外の本文語が全文経路で見つかることを検査する。

## 全登録名・別名の初回検索（2026-12-06）

母集団は `catalog/atlas-methods.json` の全手法の日本語名・英語名・ID・全別名。
現在は171手法・別名780登録、重複する文字列をまとめて1,255表記、正規化後は1,166キー。
測定では正規化前の全表記を残し、日本語UIのアトラス範囲・全サイト範囲の両方で
計2,510条件を確認する。共有される別名は関係する全手法への到達を検査する。

登録名には、全検索結果を含む小さなコーパスを明示生成する。
元の文書順、日英両版、検索意図を判定する完全一致の手法情報、全文の出現数・語境界を保持する。
生成時には全表記×日英×両範囲について、完全索引との全結果・得点・順位の一致を要求する。
実行時も従来の検索関数を使用する。部分結果を先に表示しない。
元の完全索引・全文語彙・不変detailsと、登録外の語を扱う経路も保持する。
名前だけのデータモジュールはcatalogから生成し、検索前に読み込む。
形式4の通常性能レポートと全表記のレポートは、このモジュールも索引通信量に加算する。
転送区間の始点もその取得を含め、ページ遷移から入力準備・結果表示までの時間を併記する。
登録名のコーパスはSHA-256で照合し、一時データ16件・準備済み検索8件を上限に保持する。

全表記の実測は既存 `atlas-search-quality.yml` の明示dispatchでのみ起動する。
`method_audit=true`、mainでは `target=published`、候補では `target=candidate` を指定する。
生成モードとは併用しない。16の独立した小バッチを最大4並列で実行し、各条件に新しい
ブラウザーcontextを使う。条件は既存の1.6Mbps下り・750kbps上り・150ms遅延・CPU4倍、
390×844px、HTTPキャッシュ無効・Service Worker無効。遷移前から全リクエストに適用する。
同じ検索を続けて入力し、解析済み索引の再利用と追加索引通信ゼロも確認する。
各取得資産のハッシュ・適用したネットワーク規則・直接リンク先・対象手法を検査し、
全バッチの欠落・重複・SHA混在・失敗・skipを許さない。

初回は全表記を1回ずつ測る悉皆検査であり、安定した百分位の推定ではない。
遅い表記は出力されたquery IDを `audit_ids` に指定し、`audit_repetitions=3` で追加測定する。
元の悉皆検査、遅い標本、失敗を残したまま追加分を別記する。
3回でも安定したp95とは扱わず、任意の待ち時間を合格閾値にしない。
各バッチの小さなJSONを個別に保持し、ローカルへのブラウザー導入・全環境展開・
数値計算・固定入力や公差の変更は行わない。

旧形式の索引を使う独立した検索画面へ、別の画面の検索関数を持ち越さない。
画面ごとの解析済み検索と、不変データの共有キャッシュを分けて検査する。
全表記の日英・両範囲の10,040通りの生成時照合は維持し、その完全索引から得た
全結果の順序・得点の小さな照合記録を `search/*method-checks.json` に保存する。
実行時の全表記検査は照合記録と、全文索引に対する全metadataフィールドの一致を検査する。
全手法IDでは従来engineとも独立に照合し、既存の日英・全文語彙検査も保持する。
同じ全文の再走査を重ねず、アトラスと全サイトの検査を分けて実行する。
照合記録はブラウザー検索では取得しない。数値計算の条件・公差・実行選択は変更しない。
