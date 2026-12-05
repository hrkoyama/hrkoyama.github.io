# 線形代数：分解・前処理・固有空間を作る式

線形代数：分解・前処理・固有空間を作る式

実行列を基本に、Ax=bの分解と近似逆作用、Ax=λMxの射影を区別します。既存の保存結果ではなく、アルゴリズムを定める式を比較する章です。

部分ピボットLU：行を選んで消去する

第k列で残る成分の絶対値が最大の行を選び交換します。既に保存したLの先行列も同じように交換します。下式のaは、その段階まで更新した作業行列です。


$$
p_k=\arg\max_{i\ge k}|a_{ik}|,\quad \text{swap rows }p_k,k,\quad l_{ik}=a_{ik}/a_{kk},\quad a_{ij}\leftarrow a_{ij}-l_{ik}a_{kj}\quad(i,j>k).
$$

$$
PA=LU,\quad \operatorname{diag}L=1,\quad Ly=Pb,\quad Ux=y.
$$
零ピボットでは非特異分解を続けられません。部分ピボットは一般に有用ですが要素増大を完全には抑えません。残差・後退誤差と条件数に依存する前進誤差を別に調べます。

Cholesky：正定値性を平方根で使う

実対称正定値Aで下三角Lを列ごとに求めます。既に得た列の内積を引くと、対角の平方根とその下側が決まります。


$$
l_{kk}=\sqrt{a_{kk}-\sum_{j\lt k}l_{kj}^2},\qquad l_{ik}=\frac{a_{ik}-\sum_{j\lt k}l_{ij}l_{kj}}{l_{kk}}\quad(i>k).
$$

$$
A=LL^T,\qquad Ly=b,\quad L^Tx=y.
$$
平方根の中が非正なら、この正定値用算法の適用条件または丸め精度を再確認します。不定値行列にそのまま適用せず、必要ならピボット付きLDLᵀ等を使います。

Jacobi前処理：対角の逆作用を1回使う

非零対角Dだけを残し、各残差成分を対角で割ります。これを何度も単独反復するJacobi法と、Krylov法の中で使う前処理は用途が違います。


$$
M=D=\operatorname{diag}(a_{ii}),\qquad z=M^{-1}r,\quad z_i=r_i/a_{ii}.
$$

$$
A=A^T>0\quad\Longrightarrow\quad D^{-1/2}AD^{-1/2}\text{ is SPD}.
$$
SPDでは対称スケーリングが対称性を保ちます。右前処理AD⁻¹はEuclid内積では一般に対称ではありません。小さい対角・非正対角や、強い非対角結合を残す場合の効果に注意します。

ILU(0)：元の非零パターンで消去を打ち切る

対角を含む許可位置集合Sを固定します。Lの対角を1とし、各行で次の和を既存因子の許可位置だけに取ります。S外の因子は0です。


$$
l_{ij}=\frac{a_{ij}-\sum_{k\lt j}l_{ik}u_{kj}}{u_{jj}}\quad(i>j,(i,j)\in S),\qquad u_{ij}=a_{ij}-\sum_{k\lt i}l_{ik}u_{kj}\quad(j\ge i,(i,j)\in S).
$$

$$
M=LU\simeq A,\qquad Ly=r,\quad Uz=y,\qquad z=M^{-1}r.
$$
脱落させたfillが近似誤差になります。順序・パターン・ピボットに依存し、零・微小ピボットで失敗します。一般ILU(0)はSPD前処理ではなく、CGへ無条件に渡せません。

AMG：行列から補間を作り粗問題を解く

smoothed aggregationの代表構成を示します。強結合グラフから作る集合への所属をTの列で表し、定数近零モードを保つtentative補間を緩和します。集合の作り方自体も算法の選択です。


$$
P=(I-\omega D^{-1}A)T,\quad A_c=P^TAP,\quad r=b-Ax,\quad A_ce_c=P^Tr,\quad x\leftarrow x+Pe_c.
$$

$$
E_{2g}=S_{\rm post}(I-PA_c^{-1}P^TA)S_{\rm pre}.
$$
前後緩和と粗補正を再帰させるのがサイクルです。Pが表さない低エネルギーモードは粗補正で消せません。弾性には剛体モード等が必要で、異方性・非対称・鞍点へ普遍的な頑健性を主張しません。既存固定例の集合・緩和係数は元の契約に従います。

QR・SVD：直交変換から最小二乗へ

列ベクトルaの下側を消すHouseholder反射を示します。σ=sign(a₁)、a₁=0ではσ=1とすれば、減算の桁落ちを避ける向きになります。これを残りの列へ順に適用してRを作ります。


$$
v=a+\sigma\|a\|_2e_1,\quad H=I-2vv^T/(v^Tv),\quad H^TH=I,\quad Ha=-\sigma\|a\|_2e_1.
$$

$$
A=QR,\quad Q^TQ=I,\quad Rx=Q^Tb\quad(m\ge n,\ \operatorname{rank}A=n).
$$

$$
Av_i=\sigma_i u_i,\quad A^Tu_i=\sigma_i v_i,\quad A=U\Sigma V^T,\quad x_\tau=\sum_{\sigma_i>\tau}v_i\frac{u_i^Tb}{\sigma_i}.
$$
a=0なら反射を省きます。SVDはこの特異対の分解であり、QRと同じ因子ではありません。二重対角化や片側Jacobi等の構成があり、上の恒等式だけで全算法を同一視しません。切捨て閾値τはランクと正則化を変えます。正規方程式は条件数を二乗します。

Arnoldi・Lanczos：小さな固有値問題を作る

単位ベクトルv₁から始め、w=Avⱼを既存基底に直交化します。以下の和は厳密算術の表示で、実装では逐次MGSと再直交化等を使います。


$$
w=Av_j,\quad h_{ij}=v_i^Tw,\quad w\leftarrow w-\sum_{i=1}^jh_{ij}v_i,\quad h_{j+1,j}=\|w\|_2,\quad v_{j+1}=w/h_{j+1,j}.
$$

$$
AV_m=V_mH_m+h_{m+1,m}v_{m+1}e_m^T,\quad H_my=\theta y,\quad x=V_my,\quad\|Ax-\theta x\|_2=|h_{m+1,m}e_m^Ty|\quad(\|y\|=1).
$$

$$
A=A^T:\quad w=Av_j-\beta_jv_{j-1},\quad\alpha_j=v_j^Tw,\quad w\leftarrow w-\alpha_jv_j,\quad\beta_{j+1}=\|w\|,\quad v_{j+1}=w/\beta_{j+1}.
$$
対称なら射影は三重対角でLanczosの三項式です。零の次係数は不変部分空間を示し得ます。有限精度の直交性喪失、小残差でも非正規固有値が敏感なこと、再始動・shift-invertの求解誤差を区別します。

MINRES：対称不定値でも残差を最小にする

対称AにLanczosを適用し、r₀=b−Ax₀、β₁=||r₀||とします。長方形三重対角行列への最小二乗が、Krylov空間上の真の残差最小化と等しくなります。


$$
AV_m=V_{m+1}\overline T_m,\quad y_m=\arg\min_y\|\beta_1e_1-\overline T_my\|_2,\quad x_m=x_0+V_my_m.
$$

$$
M=LL^T>0:\quad\widetilde A=L^{-1}AL^{-T},\quad\widetilde b=L^{-1}b,\quad x=L^{-T}\widetilde x.
$$
CGの正曲率の仮定を要求しませんが対称性は必要です。前処理にはSPD合同変換を用い、変換後の残差と元の残差を分けます。特異・不適合問題の最小ノルム解まで、通常のMINRESの名だけでは保証しません。既存例は全基底保存の教育用LSです。

LOBPCG：現在値・残差・前方向で局所最適化

Aが対称、MがSPDの一般化問題を考えます。M直交なXに対し、前処理残差Wと前方向Pを加えた試行空間で小さなRayleigh–Ritz問題を解きます。


$$
X^TMX=I,\quad\Theta=X^TAX,\quad R=AX-MX\Theta,\quad W=TR,\quad S=[X,W,P].
$$

$$
(S^TAS)C=(S^TMS)C\Theta_+,\quad C^TS^TMSC=I,\quad X_+=SC,\quad P_+=WC_W+PC_P.
$$
選ぶ最低固有対の列をCに残します。初回Pは空、重複方向はM直交化で除きます。固定SPDのTは典型的な選択ですが一般の高速収束保証ではありません。近接固有値では個々のベクトルより部分空間と元の固有残差を見ます。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[定常反復と幾何MG](/numerical-methods-atlas/ja/read/stationary-linear/) · [CG・GMRES・BiCGSTAB](/numerical-methods-atlas/ja/read/krylov-methods/) · [固定した線形・固有値の例](/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/) · [QR・SVD・AMGの採用形](/numerical-methods-atlas/ja/read/validation-foundations/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- P. Vaněk, M. Brezina, J. Mandel (2001). Convergence of algebraic multigrid based on smoothed aggregation. https://doi.org/10.1007/s002110000226
- LAPACK authors (1999). Further Details: Error Bounds for Linear Least Squares Problems. https://netlib.org/lapack/lug/node83.html
- LAPACK authors (1999). Error Bounds for the Nonsymmetric Eigenproblem; Overview. https://www.netlib.org/lapack/lug/node91.html
- R. Barrett et al. (1994). Templates for the Solution of Linear Systems: stationary iterations and multigrid. https://netlib.org/templates/templates.html
- R. Barrett et al. (1994). Templates for the Solution of Linear Systems: CG template and theory. https://netlib.org/templates/cpp/cg.h

<!-- method-explanations-markdown -->
## 式の補足と適用条件

### 混合精度反復改良をLUと組み合わせる

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#lu-partial-pivoting)

低精度の部分ピボット分解を補正方程式の近似解法として再利用し、残差と解の加算を高い精度で行います。Bは保存した因子と置換による近似逆作用です。

$$
PA\simeq L_{\ell}U_{\ell},\quad r_k=b-Ax_k\ \text{(higher precision)},\quad L_{\ell}z_k=Pr_k,\quad U_{\ell}d_k=z_k,\quad x_{k+1}=x_k+d_k.
$$

$$
e_k=x_*-x_k,\qquad e_{k+1}=(I-BA)e_k\quad\text{(idealized fixed }B\text{)},\qquad\rho(I-BA)<1.
$$

最後の条件は固定B・丸めを除いた誤差反復の判定です。κ(A)u_low<1は因子の後退誤差や成長率も小さい場合の目安で、普遍的な保証ではありません。残差の丸め、解への加算精度、スケーリングで到達精度が制限されます。これは説明用の精度区分で、既存の計算例の精度・公差を変更しません。

### 小さい特異値が解へ入る場所

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#qr-svd)

実行列Aの階数をrとし、非零特異値をσᵢとします。直交分解すると最小二乗目的が成分ごとに分かれます。フル列階数ならQRとSVDは同じ最小二乗解を与えます。

$$
\|Ax-b\|_2^2=\sum_{i=1}^{r}(\sigma_i v_i^Tx-u_i^Tb)^2+\|(I-U_rU_r^T)b\|_2^2,\qquad x^\dagger=\sum_{i=1}^{r}\frac{u_i^Tb}{\sigma_i}v_i.
$$

$$
\delta x^\dagger=\sum_{i=1}^{r}\frac{u_i^T\delta b}{\sigma_i}v_i,\qquad x_\tau=\sum_{\sigma_i>\tau}\frac{u_i^Tb}{\sigma_i}v_i.
$$

小さいσᵢはデータ誤差を拡大します。打切りSVDはその成分を捨てる正則化であり、一般には元の無制約最小二乗問題の厳密解とは異なります。階数判定・閾値・雑音モデルを分けて示します。

### Lanczosの開始と正常終了

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#eigensolvers)

Hermitian Aに対して、零でない開始ベクトルを正規化します。最初の反復を明記すると、存在しない前のベクトルを参照したり、零で割ったりする必要はありません。

$$
v_1=v/\|v\|_2,\quad\alpha_1=v_1^\dagger A v_1,\quad w=Av_1-\alpha_1v_1,\quad\beta_2=\|w\|_2,\quad v_2=w/\beta_2\ \text{only if }\beta_2>0.
$$

β₂=0ならAv₁=α₁v₁であり、不変部分空間が見つかった正常終了です。後続の残差ノルムが零の場合も同様です。有限精度の直交性喪失と再直交化は別の問題です。MINRES等でβ₁を初期残差ノルムと書く規約とは、局所の添字を区別します。

<!-- /method-explanations-markdown -->
