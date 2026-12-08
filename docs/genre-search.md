# ジャンル別検索とリモート生成

総合検索の初期範囲は「全サイトの見出し・要約」。本文まで探す場合はジャンルを選ぶか、明示的に全サイト本文を選ぶ。
本文はアトラス、計算科学政策、宇宙物理、熱的不安定性、大学ノート等で分離する。
総合索引の本文抜粋は1件120文字、全ジャンルのgzip合計は300,000 bytes以下。
名称・別名と公開コード／テストへの導線を保持する。総合の要約結果を本文検索の完了と表示しない。

## 保存形式と更新範囲

入口は`search/genres/manifest.json`。各ジャンルのreceiptは実入力のSHA256と、そのジャンルのサイトマップ項目を記録する。
本文はURLから決まる64個のbucketへ分け、Unicode正規化後の文字trigramで候補bucketを選ぶ。
本文・ルーティング・見出し要約は内容ハッシュ付きJSONとgzipで保存する。本文leafに全サイトの入力ハッシュを埋め込まない。
別ジャンルの変更でアトラス本文や全検索語のファイルを一斉に作り直さない。旧ハッシュ付き公開資産は保持する。
従来のランキング・日本語／英語の名称・別名処理を共通エンジンで維持し、検索語はブラウザー内だけで処理する。

実行時のキャッシュ予算は宣言された非圧縮データ量で48MiB、各読み込みバッチの並列数は4。
全ジャンル検索では複数バッチが動く。ブラウザー全体のメモリー上限ではない。サイズ・SHA256・UTF-8・gzipを確認する。
失敗した読み込みは再試行でき、古い検索の完了で新しい結果を上書きしない。
1〜2文字や一般語は多数のbucketが必要になる場合がある。明示的な全サイト本文検索の通信量まで300KBと約束するものではない。

## 容量を増やさない候補生成

1. 許可された`hrkoyama/hrkoyama.github.io`の`codex/`候補へソースだけを保存する。mainへ索引未生成の候補を送らない。
2. 既存のAtlas cold-search performance verificationを`target=candidate-build`で明示起動する。
3. `scripts/remote-search-build.py`がHPCIの表示と検索索引を生成し、入力・出力treeを記録して候補へ生成コミットをpushする。
   GITHUB_TOKENによるpushから後続CIは自動起動しないため、候補の生成コミットを確認してPublic site checksを明示dispatchする。
4. 小さな生成receiptは生成直後にartifactへ保存する。後続の本文比較やブラウザー検査の完了を待たず取得できる。
   Macへ索引、binary patch、artifact ZIP全体、Node依存やChromiumを取り込まない。
5. 全公開本文の移行照合、独立した従来エンジンとの実クエリ比較、日英×390/1280px、障害時再試行と通信範囲の検査をリモートで行う。
6. 公開mainが開始時から進んでいないことを照合し、確認済みの出力treeからmain直上の公開用コミットを作る。
   作業中の履歴はcodexの作業枝に保持する。`[skip ci]`付きの作業コミットをmainのpush範囲へ混ぜない。
   mainに別作業があれば全treeをそのまま採用せず、変更範囲を統合して再検証する。
   最終候補の同じSHAでPublic site checksのplan/check/logic/browser-smokeすべてを確認する。
   ソース候補の鮮度未完了と、生成後の候補の成功を混同しない。
7. 公開先・最新main・差分を照合してfast-forwardで公開する。Pagesと同SHAの検査、実配信を確認する。

ローカルには編集ソースと短いreceiptを残す。リモートの大きな生成物はGitの生成コミットで永続化する。
artifactの保存期限だけを復元手段にしない。入力source SHA、生成SHA、output treeを控えれば必要時に再取得できる。

## 通常更新の範囲判定

`site_validation_scope.py`は完全なGit差分からpolicy/search/fullを選ぶ。
HPCIだけなら他ジャンルの入力を展開せず、HPCIのreceiptと表示用runtimeを照合する。
検索基盤の更新は全ジャンルの入力・全Node検査・既存画面検査も対象にする。
未知のファイル、科学コード・固定入力・公差・配布物の変更はfullへ戻す。
pipelineの説明注記だけの変更と、実行コマンドの変更を区別する。
CIのpolicy/search検査は`check-remote-search.py`を使う。隔離済みCI checkoutで小さな表示用出力だけを再現してGit差分なしを確認し、
全入力・出力のreceiptを読み取り専用で照合する。search変更時は全公開本文と従来エンジンとの独立比較も行う。
確認のために全索引を再生成・再展開しない。未知・科学変更のfull検査は従来の完全パイプラインを維持する。
部分cloneで比較元のpipeline JSONだけが未取得なら、リモート側でその小さなmetadataだけを明示取得する。
比較元を取得できないことを全体生成の起動理由にせず、失敗として停止する。
手動の`prepare-indexes.py --check --base <SHA>`は隔離したstaged snapshotで再生成を照合し、実worktreeとindexを変更しない。
`build-search.py --check`は再生成せずreceiptと有効資産を照合する。
初回移行・基盤変更の実測時間とHPCI単独更新の実測時間は、対象範囲が違うため別記する。
