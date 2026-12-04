# 確率過程と学習：遷移則・損失・更新を明示する

この章の関連資料

https://hrkoyama.github.io/numerical-methods-atlas/ja/read/probability-learning-steps/

この章に登録された手法・問題・実行例の関連資料です。

## 手法

- [PINN・ニューラル演算子](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=ja>)
- [Gillespie直接確率シミュレーション（SSA）](<https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=ja>)

## 方程式

章固有の対応は未登録です。全体一覧：[方程式](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja)

## 問題の図

章固有の対応は未登録です。全体一覧：[テスト問題の名前と図](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja)

## 厳密解・参照解

章固有の対応は未登録です。全体一覧：[厳密解・参照解](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja)

## コード・検証

- [小型FNOの問題単位検証](<https://hrkoyama.github.io/numerical-methods-atlas/validation/fno-periodic-heat/?lang=ja>)
  availability: run

  同じ重みで32/64点・未見関数・OODを分けて評価します。
- [1D Poisson PINNと独立格子誤差](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=ja>)
  availability: run

  3固定seedの49パラメータPINNを解析解・FDと比較します。
- [移入–死亡SSA：有限時刻の厳密分布](<https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja>)
  availability: run

  1本の軌跡と12,288本の固定アンサンブルを分けて検証します。
- [PINN・ニューラル演算子：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Gillespie直接確率シミュレーション（SSA）：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
