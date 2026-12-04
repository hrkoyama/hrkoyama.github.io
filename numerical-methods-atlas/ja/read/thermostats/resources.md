# サーモスタット：温度制御と分布の比較

この章の関連資料

https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostats/

この章に登録された手法・問題・実行例の関連資料です。

## 手法

- [確率的速度リスケーリング（CSVR）](<https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=ja>)

## 方程式

章固有の対応は未登録です。全体一覧：[方程式](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja)

## 問題の図

章固有の対応は未登録です。全体一覧：[テスト問題の名前と図](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja)

## 厳密解・参照解

章固有の対応は未登録です。全体一覧：[厳密解・参照解](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja)

## コード・検証

- [CSVRとLangevin：調和2自由度の分布・揺らぎ・相関](<https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=ja>)
  availability: run

  異なる周波数を持つ2自由度でglobal CSVRとlocal Langevinを同じOBABO分割で比較。位置・運動量・温度・全エネルギーの分布、揺らぎ、相関を記録します。
- [非調和CSVRとLangevin：Boltzmann求積との分布比較](<https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-quartic/?lang=ja>)
  availability: run

  弱い四次ポテンシャルを持つ2自由度で、CSVRとLangevinの分布・温度とエネルギーの揺らぎ・相関を比較。正準分布を独立なBoltzmann求積から得ます。
- [拘束・重心除去と正準統計](<https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja>)
  availability: run

  有効自由度、運動量共分散、過渡分布と時間相関を分けて検証します。
- [確率的速度リスケーリング（CSVR）：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
