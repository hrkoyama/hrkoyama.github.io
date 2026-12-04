# 硬いODEと適応刻み：段階式・誤差・棄却

この章の関連資料

https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-adaptive-steps/

この章に登録された手法・問題・実行例の関連資料です。

## 手法

- [BDF2](<https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=ja>)
- [L安定なSDIRK2](<https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja>)
- [IMEX Euler](<https://hrkoyama.github.io/numerical-methods-atlas/methods/imex-euler/?lang=ja>)
- [適応SDIRK2／ステップ倍分割](<https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=ja>)
- [Dormand–Prince RK45](<https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja>)

## 方程式

章固有の対応は未登録です。全体一覧：[方程式](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja)

## 問題の図

章固有の対応は未登録です。全体一覧：[テスト問題の名前と図](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja)

## 厳密解・参照解

章固有の対応は未登録です。全体一覧：[厳密解・参照解](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja)

## コード・検証

- [Robertson反応系の初期剛性と実誤差](<https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=ja>)
  availability: run

  短い固定区間でBDF2・SDIRK2・倍分割適応法を、資格済みRadau/BDF参照と比較します。
- [van der Polの短時間剛性遷移](<https://hrkoyama.github.io/numerical-methods-atlas/validation/van-der-pol-stiff-transition/?lang=ja>)
  availability: run

  局所制御と大域誤差を分離します。初回は元209目標中208達成で、μ=1の厳しい適応設定は大域目標2e-5に未達でした。
- [硬い余弦追従ODE：SDIRK2](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=ja>)
  availability: run

  既存のL安定2段SDIRK2でy′=−1000(y−cos t)−sin t、y(0)=1をt=1まで解く。解析解、固定刻み細分化、別の強減衰1段問題を検査。
- [酵素反応の保存と準定常近似](<https://hrkoyama.github.io/numerical-methods-atlas/validation/enzyme-qssa/?lang=ja>)
  availability: run

  全4状態と準定常近似を比較し、初期層と積分誤差を分けます。
- [RK45の埋込み推定・補間・イベント](<https://hrkoyama.github.io/numerical-methods-atlas/validation/rk45-dense-events/?lang=ja>)
  availability: run

  減衰回転の解析解を使い、受理/棄却・FSAL・区間内補間・向き付き交差時刻を分けて検査します。
- [Hodgkin–Huxley：電位固定・静止平衡・発火](<https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=ja>)
  availability: run

  固定電位の解析ゲート解と、区分電流下の4状態系を照合します。
- [Fisher–KPP：特殊波速の厳密前線](<https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=ja>)
  availability: run

  波形・位置・格子誤差・時間誤差・有限領域の影響を分けます。
- [Schnakenberg：2D境界と初期モード](<https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=ja>)
  availability: run

  2つのNeumann摂動とDirichlet摂動を独立な非線形Galerkin参照と比較します。
- [Keller–Segel：連成流束の製造解](<https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=ja>)
  availability: run

  滑らかな2D厳密場で、交差流束・段時刻・収支を検証します。
- [BDF2：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [L安定なSDIRK2：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [IMEX Euler：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/imex-euler/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [適応SDIRK2／ステップ倍分割：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Dormand–Prince RK45：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
