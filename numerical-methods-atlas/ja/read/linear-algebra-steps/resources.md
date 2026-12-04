# 線形代数：分解・前処理・固有空間を作る式

この章の関連資料

https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/

この章に登録された手法・問題・実行例の関連資料です。

## 手法

- [Jacobi／対角前処理](<https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-preconditioner/?lang=ja>)
- [ピボット選択なしILU(0)](<https://hrkoyama.github.io/numerical-methods-atlas/methods/ilu0/?lang=ja>)
- [代数的マルチグリッド（AMG）](<https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=ja>)
- [QR・SVD・最小二乗](<https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=ja>)
- [Krylov固有値解法](<https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=ja>)
- [部分ピボットLUと混合精度反復改良](<https://hrkoyama.github.io/numerical-methods-atlas/methods/lu-partial-pivoting/?lang=ja>)
- [Cholesky分解と三角代入](<https://hrkoyama.github.io/numerical-methods-atlas/methods/cholesky/?lang=ja>)
- [対称不定値系の教育用MINRES](<https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=ja>)
- [SciPy LOBPCGによる一般化固有値比較](<https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=ja>)

## 方程式

章固有の対応は未登録です。全体一覧：[方程式](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja)

## 問題の図

章固有の対応は未登録です。全体一覧：[テスト問題の名前と図](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja)

## 厳密解・参照解

章固有の対応は未登録です。全体一覧：[厳密解・参照解](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja)

## コード・検証

- [行列から粗視化するAMG：残差と解誤差を分ける](<https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=ja>)
  availability: run

  正方形Poisson問題から得たSPD行列だけを階層構築へ渡し、平滑化集約AMGのV-cycleを実行します。7²・15²・31²未知数で独立疎行列直接解、解析的な離散正弦モード、連続解への2次収束を分けて検査します。
- [係数ジャンプ拡散：共有流束とMG・AMG](<https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=ja>)
  availability: run

  不連続係数のFV解を独立なP1参照と比較し、線形系の残差・前進誤差と連続問題の誤差を分けます。
- [回転異方性拡散：完全テンソルQ1とMG・AMG](<https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=ja>)
  availability: run

  非零Kxyを保つQ1弱形式で、解析解への収束と同じ行列のMG・AMG収束を比較します。
- [Householder QRと片側Jacobi SVD：直交性・階数・最小二乗](<https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-factorization/?lang=ja>)
  availability: run

  実の縦長行列に対するHouseholder QRと片側Jacobi SVDを自作し、通常行列・列スケール差10⁶の行列・階数落ち行列を検査します。独立LAPACKの特異値と最小ノルム最小二乗解を照合します。
- [QR/SVD：既定特異値・摂動増幅・数値階数](<https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-conditioning/?lang=ja>)
  availability: run

  二進で厳密に表現できる16×4行列の条件数を1から2³⁶まで変え、再構成誤差と解誤差を分けます。実際のbinary64入力に対し別環境で実行した80/120桁参照とLAPACKを比較します。
- [Lanczos・Arnoldi：Ritz値と固有対残差の収束](<https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigenvalues/?lang=ja>)
  availability: run

  32・48次の対称／非対称行列でLanczosとArnoldiを自作し、Krylov次元4・8・16による最大実部の固有対の収束を測ります。行列全体を解く独立LAPACK参照と照合します。
- [Krylov固有値：クラスター部分空間と非正規感度](<https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigen-conditioning/?lang=ja>)
  availability: run

  48次のクラスター固有値と強い非正規上三角行列で、次元4/8/16/32のLanczos・Arnoldiを測ります。残差・前進誤差・固有値条件数・不変部分空間を分けます。
- [明示的再始動Krylovと内部固有値](<https://hrkoyama.github.io/numerical-methods-atlas/validation/restarted-shift-invert/?lang=ja>)
  availability: run

  固定長の明示的再始動とshift-invertを、元の固有値問題の残差と作用回数で比較します。
- [整合質量FEM弦の一般化固有値](<https://hrkoyama.github.io/numerical-methods-atlas/validation/fem-mass-eigen/?lang=ja>)
  availability: run

  整合質量のP1弦で、M内積Krylovと実際のSciPy LOBPCGを独立離散スペクトルへ照合します。
- [部分ピボットLU・Choleskyと反復改良](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=ja>)
  availability: run

  独立の厳密有理数解と比較し、条件数・前進誤差・後退誤差・ピボット増大を分けます。
- [対称不定値鞍点系とSchur前処理](<https://hrkoyama.github.io/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=ja>)
  availability: run

  同じ元残差の基準でMINRESとGMRESを比較し、理想Schurの三点スペクトルを検査します。
- [Jacobi／対角前処理：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-preconditioner/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [ピボット選択なしILU(0)：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/ilu0/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [代数的マルチグリッド（AMG）：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [QR・SVD・最小二乗：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Krylov固有値解法：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [部分ピボットLUと混合精度反復改良：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/lu-partial-pivoting/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Cholesky分解と三角代入：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/cholesky/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [対称不定値系の教育用MINRES：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [SciPy LOBPCGによる一般化固有値比較：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
