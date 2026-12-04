# 同じAx=bからThomas・Jacobi・Gauss–Seidel・SOR・マルチグリッドを比べる

この章の関連資料

https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/

この章に登録された手法・問題・実行例の関連資料です。

## 手法

- [Thomas法／三重対角消去](<https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja>)
- [Jacobi反復](<https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=ja>)
- [Gauss–Seidel反復](<https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-seidel/?lang=ja>)
- [逐次過緩和法／SOR](<https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=ja>)
- [赤黒Gauss–Seidel法](<https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=ja>)
- [幾何マルチグリッドVサイクル](<https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=ja>)

## 方程式

章固有の対応は未登録です。全体一覧：[方程式](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja)

## 問題の図

章固有の対応は未登録です。全体一覧：[テスト問題の名前と図](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja)

## 厳密解・参照解

章固有の対応は未登録です。全体一覧：[厳密解・参照解](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja)

## コード・検証

- [1次元Poisson：Dirichlet正弦解と2次収束](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-1d-dirichlet/?lang=ja>)
  availability: run

  既存Thomas解法で −u''=π²sin(πx) を15/31/63内部点で解き、解析解sin(πx)、独立な差分残差、格子幅半減の次数を別々に確認する。
- [1D Poisson PINNと独立格子誤差](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=ja>)
  availability: run

  3固定seedの49パラメータPINNを解析解・FDと比較します。
- [解析・中央差分・方向ADによるJacobian不要Newton–Krylov](<https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=ja>)
  availability: run

  非線形Jacobianを組み立てずにBratuの上下枝を3種類のJvで解き、forcingと実際の残差・評価回数を保存します。
- [時間離散拡散の随伴とcheckpoint](<https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=ja>)
  availability: run

  後退Eulerの離散写像を実際に逆伝播し、接線・独立高精度mode解・block replayと比較します。
- [2次元Poisson：CG・多重格子とP1 FEM](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-2d-sine/?lang=ja>)
  availability: run

  単位正方形のsin(πx)sin(πy)を参照し、CG/MGは15/31/63内部点、P1 FEMは4/8/16分割で細分化。FDの最大誤差と真の残差、FEMの要素内L2誤差とH1半ノルムを独立に評価する。
- [係数ジャンプ拡散：共有流束とMG・AMG](<https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=ja>)
  availability: run

  不連続係数のFV解を独立なP1参照と比較し、線形系の残差・前進誤差と連続問題の誤差を分けます。
- [回転異方性拡散：完全テンソルQ1とMG・AMG](<https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=ja>)
  availability: run

  非零Kxyを保つQ1弱形式で、解析解への収束と同じ行列のMG・AMG収束を比較します。
- [Thomas法／三重対角消去：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Jacobi反復：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Gauss–Seidel反復：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-seidel/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [逐次過緩和法／SOR：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [赤黒Gauss–Seidel法：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [幾何マルチグリッドVサイクル：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
