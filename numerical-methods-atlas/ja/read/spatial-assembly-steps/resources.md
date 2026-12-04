# 空間の構成：有限要素・残差分配・特性線・体積率

この章の関連資料

https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/

この章に登録された手法・問題・実行例の関連資料です。

## 手法

- [連続P1 Galerkin有限要素法](<https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=ja>)
- [スカラー残差分配法](<https://hrkoyama.github.io/numerical-methods-atlas/methods/residual-distribution/?lang=ja>)
- [VOF法／体積率による界面捕獲](<https://hrkoyama.github.io/numerical-methods-atlas/methods/vof/?lang=ja>)
- [Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）](<https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=ja>)
- [セミラグランジュ法：所与球面回転の限定例](<https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=ja>)

## 方程式

章固有の対応は未登録です。全体一覧：[方程式](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja)

## 問題の図

章固有の対応は未登録です。全体一覧：[テスト問題の名前と図](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja)

## 厳密解・参照解

章固有の対応は未登録です。全体一覧：[厳密解・参照解](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja)

## コード・検証

- [2次元Poisson：CG・多重格子とP1 FEM](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-2d-sine/?lang=ja>)
  availability: run

  単位正方形のsin(πx)sin(πy)を参照し、CG/MGは15/31/63内部点、P1 FEMは4/8/16分割で細分化。FDの最大誤差と真の残差、FEMの要素内L2誤差とH1半ノルムを独立に評価する。
- [スペクトル要素法の2D Poisson：P1 FEMとh/p収束を比較](<https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=ja>)
  availability: run

  単位正方形の正弦製造解をGLLスペクトル要素法と既存P1三角形FEMで解きます。自由未知数を揃えたh細分化と、固定要素数でのp=1〜6を分けて測ります。
- [L字領域P1特異解：graded格子と歪みの分離](<https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=ja>)
  availability: run

  再入隅の調和特異解を真の2D P1で解き、同じ未知数の一様/graded格子と、独立した滑らかな正方形の歪みを比較します。
- [環状領域の可変粘性・真2DベクトルMMS](<https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=ja>)
  availability: run

  軸を除く円環で可変粘性の応力発散方程式を実際に解き、速度・歪み・境界tractionと仕事を照合します。
- [回転異方性拡散：完全テンソルQ1とMG・AMG](<https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=ja>)
  availability: run

  非零Kxyを保つQ1弱形式で、解析解への収束と同じ行列のMG・AMG収束を比較します。
- [Williamson型の球面固体回転輸送：傾いた軸と極通過](<https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=ja>)
  availability: run

  所与の固体回転速度で球面上のcosine bellを輸送し、傾いた軸・極通過・1周後の誤差を調べる限定例。
- [連続P1 Galerkin有限要素法：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [スカラー残差分配法：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/residual-distribution/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [セミラグランジュ法：所与球面回転の限定例：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
