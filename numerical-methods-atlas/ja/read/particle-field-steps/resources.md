# 粒子と遠距離場：割当て・核・展開移動

この章の関連資料

https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/

この章に登録された手法・問題・実行例の関連資料です。

## 手法

- [Cloud-in-cellの割当てと補間](<https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=ja>)
- [FFT粒子格子力](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=ja>)
- [Barnes–Hut八分木](<https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=ja>)
- [単極と2次モーメント展開](<https://hrkoyama.github.io/numerical-methods-atlas/methods/multipole/?lang=ja>)
- [P³M短距離補正](<https://hrkoyama.github.io/numerical-methods-atlas/methods/p3m/?lang=ja>)
- [TreePM力分割](<https://hrkoyama.github.io/numerical-methods-atlas/methods/treepm/?lang=ja>)
- [高速多重極法の移動演算](<https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=ja>)
- [Particle Mesh Ewald（PME）](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=ja>)
- [Smooth PME（SPME）](<https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=ja>)

## 方程式

章固有の対応は未登録です。全体一覧：[方程式](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja)

## 問題の図

章固有の対応は未登録です。全体一覧：[テスト問題の名前と図](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja)

## 厳密解・参照解

章固有の対応は未登録です。全体一覧：[厳密解・参照解](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja)

## コード・検証

- [周期PM粒子群：質量・内力・格子場](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-particles/?lang=ja>)
  availability: run

  入力JSONに保存した19粒子の周期CIC–FFT–CIC計算。質量、内力和、単粒子自己力、整数箱長移動を確認し、別の正弦密度の解析的周期Poisson場と照合。
- [PIC空間演算の独立実装照合](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=ja>)
  availability: run

  ベクトル化CIC/FFTと、別に書いた粒子ループCIC・密なDFTを、それぞれが自己無撞着な場を毎kick計算する軌道全体で照合します。
- [温かいPICの線形Landau減衰](<https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-landau-damping/?lang=ja>)
  availability: run

  熱速度1のMaxwell分布を自己無撞着に動かし、減衰率・周波数・符号付き場の履歴を独立した線形参照で調べます。
- [温かいPICの二流初期成長](<https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-two-stream/?lang=ja>)
  availability: run

  温度を持つ対向Maxwell二流を時間発展し、固定した線形窓の成長率と過渡を分散式・Volterra参照から分けて検査します。
- [Barnes–Hut：192粒子と直接和の比較](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/barnes-hut/?lang=ja>)
  availability: run

  孤立・軟化重力の静的な力の比較。軌道計算・周期系・実行速度の比較ではありません。
- [冷たいPlummer密度由来32粒子の短時間力学](<https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=ja>)
  availability: run

  同じ軟化有限N ODEで時間誤差と木近似誤差を分け、独立DOP853・直接力と収支を比較。
- [2次元対数核のM2M・M2L・L2Lを持つFMM](<https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm/?lang=ja>)
  availability: run

  自由空間の対数ポテンシャルを一様四分木の多重極・局所展開で評価し、直接和と比較します。
- [FMM：直接和・解析配置と展開次数・木の深さ](<https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm-convergence/?lang=ja>)
  availability: run

  96粒子の2次元対数核を別の全対直接和と照合し、展開次数・木の深さ、回転・平行移動、合力の近似誤差を測ります。
- [真3D 1/r FMM：多段変換・力・適応所有権](<https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm3d-inverse-r/?lang=ja>)
  availability: run

  非圧縮Chebyshev FMMを真の葉レベル2/3と別の適応配置で実行し、独立直接和のポテンシャル・加速度と比較します。
- [Bスプラインsmooth PMEの格子・次数収束](<https://hrkoyama.github.io/numerical-methods-atlas/validation/spme/?lang=ja>)
  availability: run

  電荷をBスプラインで格子へ割り当て、FFTでEwald逆空間項を評価するsmooth PME（SPME）の小規模例です。
- [SPME：格子・補間次数・格子位相と保存則](<https://hrkoyama.github.io/numerical-methods-atlas/validation/spme-convergence/?lang=ja>)
  availability: run

  BスプラインSPMEを同じ独立theta参照へ照合し、格子・次数・位相への依存、電荷の保持、エネルギー勾配と合力を測ります。
- [Cloud-in-cellの割当てと補間：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [FFT粒子格子力：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Barnes–Hut八分木：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [単極と2次モーメント展開：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/multipole/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [高速多重極法の移動演算：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Particle Mesh Ewald（PME）：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Smooth PME（SPME）：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
