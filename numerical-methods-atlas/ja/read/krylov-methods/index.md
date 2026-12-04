# CG・GMRES・BiCGSTAB：同じAx=bから反復式を比較する

CG・GMRES・BiCGSTAB：同じAx=bから反復式を比較する

残差・探索空間から出発し、CGのエネルギー最小化、GMRESの残差最小化、BiCGSTABの二段更新を導きます。前処理の向き、再始動、停止判定、破綻する条件まで、式を追って比較します。

式へ進む：[共通の問題：残差とKrylov空間](#linear-system) · [CG：共役方向とエネルギー最小化](#cg) · [GMRES：Arnoldi関係から最小二乗へ](#gmres) · [BiCGSTAB：BiCG型の更新と局所残差最小化](#bicgstab) · [正則でも停滞・破綻する例を式で判断する](#algebraic-example) · [停止条件・真の残差・既存APIの違い](#stopping) · [離散化・前処理・既存コードへ](#existing-reading)

共通の問題：残差とKrylov空間

実数の線形方程式Ax=bを解きます。Aは行列そのものでも、ベクトルvからAvを返す作用素でもかまいません。x_*を厳密解、x_kを反復値、r_kを真の残差とします。残差が小さいことと解の誤差が小さいことは、条件数を介して結ばれます。


$$
Ax=b,\qquad r_k=b-Ax_k=A(x_*-x_k),\qquad A\in\mathbb R^{n\times n}.
$$
前処理なしの場合、Krylov法は初期残差とAによる像から作る空間の中で補正を選びます。同じ空間を用いても、何を最小化するか、どの直交条件を課すか、どのベクトルを保存するかによって手法が分かれます。


$$
\mathcal K_m(A,r_0)=\operatorname{span}\{r_0,Ar_0,\ldots,A^{m-1}r_0\},\qquad x_m\in x_0+\mathcal K_m(A,r_0).
$$
CG：共役方向とエネルギー最小化

CGの標準形ではA=Aᵀが正定値であることが必要です。この条件で二次汎関数φは厳密に凸となり、その最小点がAx=bの解です。r_k=0ならすでに収束しているので、以下の割り算へ進まず停止します。


$$
\phi(x)=\tfrac12x^TAx-b^Tx,\quad \nabla\phi(x_k)=-r_k,\quad \phi(x)-\phi(x_*)=\tfrac12\|x-x_*\|_A^2,\quad \|e\|_A^2=e^TAe.
$$
探索方向p_kに沿うφの微分を0にするとステップ幅が出ます。最後の等号はCGの直交関係p_kᵀr_k=r_kᵀr_kを使います。正定値性により、非零p_kの分母p_kᵀAp_kは正です。


$$
\frac{d}{d\alpha}\phi(x_k+\alpha p_k)=-p_k^Tr_k+\alpha p_k^TAp_k=0\quad\Longrightarrow\quad\alpha_k=\frac{p_k^Tr_k}{p_k^TAp_k}=\frac{r_k^Tr_k}{p_k^TAp_k}.
$$
更新後の残差を計算し、前の探索方向をβ_k倍して加えます。β_kは次の方向をAに関して共役にする条件から得られます。1回の反復で主にAp_k、内積、ベクトル更新を行います。


$$
\begin{gathered}r_0=b-Ax_0,\quad p_0=r_0,\\x_{k+1}=x_k+\alpha_kp_k,\quad r_{k+1}=r_k-\alpha_kAp_k,\\\beta_k=\frac{r_{k+1}^Tr_{k+1}}{r_k^Tr_k},\qquad p_{k+1}=r_{k+1}+\beta_kp_k.\end{gathered}
$$

$$
r_i^Tr_j=0,\quad p_i^TAp_j=0\ (i\ne j),\qquad x_k=\mathop{\arg\min}_{x\in x_0+\mathcal K_k(A,r_0)}\|x-x_*\|_A.
$$
上の直交性と最小化は丸め誤差のない場合の性質です。単調に減るのはAノルムの誤差であり、2ノルムの残差が毎回減るとは限りません。有限次元で高々n回という性質も厳密算術のもので、浮動小数点計算の終了回数の保証ではありません。


$$
\|e_k\|_A\le 2\left(\frac{\sqrt{\kappa}-1}{\sqrt{\kappa}+1}\right)^k\|e_0\|_A,\qquad \kappa=\frac{\lambda_{\max}(A)}{\lambda_{\min}(A)}.
$$
条件数κが大きいとこの上界は遅い収束を許します。対称正定値な前処理行列Pを使うPCGでは、Pz=rを解き、残差内積をrᵀzへ置き換えます。一般の非対称な前処理をそのままこの式へ入れることはできません。公開linear.poisson_2dの例は、この拡張ではなくP=Iの行列非構成CGです。


$$
\begin{gathered}z_k=P^{-1}r_k,\quad p_0=z_0,\quad\alpha_k=\frac{r_k^Tz_k}{p_k^TAp_k},\\x_{k+1}=x_k+\alpha_kp_k,\quad r_{k+1}=r_k-\alpha_kAp_k,\\\beta_k=\frac{r_{k+1}^Tz_{k+1}}{r_k^Tz_k},\quad p_{k+1}=z_{k+1}+\beta_kp_k,\quad A=A^T\succ0,\quad P=P^T\succ0.\end{gathered}
$$
GMRES：Arnoldi関係から最小二乗へ

GMRESはAの対称正定値性を要求しません。ここでは既存実装に合わせ、固定で正則な右前処理Pを用います。各サイクルの開始値をx_s、残差をr_sとし、β=0なら直ちに終了します。P=Iなら前処理なしです。

正規直交ベクトルv_jを右前処理でz_jへ写し、Az_jを既存の基底へ直交化します。以下は1回の逐次Gram–Schmidtによる式です。公開krylov.gmresは、直交性を保つため既存基底への射影・除去を2回行います。


$$
\begin{gathered}\beta=\|r_s\|_2,\quad v_1=r_s/\beta,\quad z_j=P^{-1}v_j,\quad w=Az_j,\\h_{ij}=v_i^Tw,\quad w\leftarrow w-h_{ij}v_i\ (i=1,\ldots,j),\\h_{j+1,j}=\|w\|_2,\qquad v_{j+1}=w/h_{j+1,j}.\end{gathered}
$$
列をまとめると、巨大なAの作用が小さい上Hessenberg行列H̄_mに結び付きます。右前処理なので、解の補正に用いる列はV_mではなくZ_mです。


$$
Z_m=P^{-1}V_m,\quad AZ_m=V_{m+1}\bar H_m,\quad V_{m+1}^TV_{m+1}=I,\quad \bar H_m\in\mathbb R^{(m+1)\times m}.
$$
x=x_s+Z_myを代入すると残差が次の形になります。Vの列が正規直交なので残差の2ノルムは小さい最小二乗問題のノルムと等しく、これを最小にするyを選ぶのがGMRESです。公開版は小問題をnumpy.linalg.lstsqで解きます。正規方程式を作って条件数を二乗することは、この定義に必要ありません。


$$
\begin{gathered}x_m=x_s+Z_my_m,\quad r_m=V_{m+1}(\beta e_1-\bar H_my_m),\\y_m=\mathop{\arg\min}_{y\in\mathbb R^m}\|\beta e_1-\bar H_my\|_2,\qquad r_m\perp A\operatorname{range}(Z_m).\end{gathered}
$$
基底を伸ばすと保存量はO(nm)、直交化の仕事は1サイクルでO(nm²)となります。GMRES(m)はm段でx_sを更新して基底を捨て、次の空間を作ります。各サイクルの最小化は保ちますが、full GMRESが持っていた全探索空間は失われ、停滞する場合があります。既存のrestartはサイクル長、maxiterは内側反復の総数です。


$$
x_s\leftarrow x_m,\qquad r_s\leftarrow b-Ax_s,\qquad \mathcal K_m(AP^{-1},r_s)\ \text{is rebuilt for the next cycle}.
$$
h_{j+1,j}=0で新しい基底が作れなくても、最小二乗解の真の残差が許容値内なら終了できます。公開版は許容値外でのArnoldi破綻を成功にしません。左前処理のP⁻¹(b−Ax)の最小化とは、測っている残差が異なる点にも注意します。

BiCGSTAB：BiCG型の更新と局所残差最小化

BiCGSTABも非対称行列に使えますが、任意の正則行列で破綻しない保証はありません。以下は実数・固定右前処理の形です。最初に真の残差が十分小さいか確かめ、影の残差r̂を固定します。転置行列との積は使いません。


$$
r_0=b-Ax_0,\quad\widehat r=r_0\ \text{(fixed)},\quad\rho_k=\widehat r^{\,T}r_{k-1},\quad p_1=r_0.
$$
まずρ_kと影の残差に対する内積からα_kを決め、途中残差s_kと途中解を作ります。k=1ではp_1=r_0を使い、βの式はk>1に用います。


$$
\begin{gathered}\beta_k=\frac{\rho_k}{\rho_{k-1}}\frac{\alpha_{k-1}}{\omega_{k-1}},\quad p_k=r_{k-1}+\beta_k(p_{k-1}-\omega_{k-1}v_{k-1})\ (k>1),\\\widehat p_k=P^{-1}p_k,\quad v_k=A\widehat p_k,\quad\alpha_k=\frac{\rho_k}{\widehat r^{\,T}v_k},\\s_k=r_{k-1}-\alpha_kv_k,\qquad x_{k-1/2}=x_{k-1}+\alpha_k\widehat p_k.\end{gathered}
$$
途中解が真の残差の停止条件を満たせば、この時点で終了します。特にs_k=0で後続の0/0を作らないために重要です。継続する場合だけ、もう1回Aを作用させてω_kの更新へ進みます。


$$
\begin{gathered}\widehat s_k=P^{-1}s_k,\quad t_k=A\widehat s_k,\quad\omega_k=\frac{t_k^Ts_k}{t_k^Tt_k},\\x_k=x_{k-1/2}+\omega_k\widehat s_k,\qquad r_k=s_k-\omega_kt_k.\end{gathered}
$$
ω_kはs_k−ωt_kのノルムを局所的に最小化します。微分すると次の式になり、上の商が得られます。これは全Krylov空間でのGMRESの最小化とは異なり、反復全体の残差ノルムが単調に減ることは保証しません。


$$
\frac{d}{d\omega}\|s_k-\omega t_k\|_2^2=-2t_k^Ts_k+2\omega t_k^Tt_k=0,\quad t_k\ne0.
$$
ρ_k、r̂ᵀv_k、t_kᵀt_k、継続時のω_kがゼロまたは数値的に小さい場合の処理が必要です。基本反復の行列ベクトル積は2回で、保存するベクトル数は反復数に依存しません。公開版はこれに加えて停止判定用の真の残差を再評価するため、その追加のA作用を含めた実際の計算量は区別します。

正則でも停滞・破綻する例を式で判断する

次の2×2行列は正則ですが対称正定値ではありません。P=Iとし、以下は式の代入による理論例として読みます。新しい反復実行や測定結果ではありません。


$$
A=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\quad b=e_1,\quad x_0=0,\quad P=I,\quad Ae_1=e_2,\quad A(-e_2)=e_1.
$$

$$
\min_y\|e_1-yAe_1\|_2^2=\min_y(1+y^2)=1,\qquad e_1^TAe_1=0.
$$
GMRES(1)が選べる補正はy e₁だけです。最小はy=0なので、再始動しても同じ状態に戻り停滞します。full GMRESではK₂=span{e₁,e₂}となり、解x_*=−e₂を含みます。CGはp₀ᵀAp₀=0で定義式の分母が消え、適用条件も満たしません。r̂=r₀のBiCGSTABも最初のr̂ᵀv₁=0でαが定義できません。

したがって「非対称行列に対応」「再始動で省メモリ」「残差を安定化」という名称だけでは手法を選べません。Aの性質、前処理、再始動長、許容できる保存量、破綻時の方針を、この更新式に照らして判断します。

停止条件・真の残差・既存APIの違い

一般に確認したい残差はb−Ax_kです。GMRES・BiCGSTABの公開APIは、以下の絶対・相対許容値の大きい方を使います。条件数が大きい問題では、同じ残差でも解の誤差が大きくなり得ます。誤差の上界はAが正則でb≠0の場合の式です。


$$
\tau=\max(\mathrm{atol},\mathrm{rtol}\|b\|_2),\quad \|b-Ax_k\|_2\le\tau,\qquad \frac{\|x_k-x_*\|_2}{\|x_*\|_2}\le\kappa_2(A)\frac{\|b-Ax_k\|_2}{\|b\|_2}\quad(b\ne0).
$$
一方、公開linear.poisson_2dは次の閾値で再帰更新した残差を判定します。CGの履歴を、毎回b−Axを評価した履歴と混同しません。公開GMRESとBiCGSTABは真の残差を各反復の履歴・判定へ再計算し、BiCGSTABは内部の再帰残差も別に保持します。今回これらの入力・公差・実装は変更していません。


$$
\tau_{\rm CG}=\mathrm{tolerance}\,\max(1,\|r_0\|_2).
$$
離散化・前処理・既存コードへ

Poisson問題の離散化、疎な非線形問題の線形化、AMG前処理は既存の章へ進めます。ここでの反復式と、保存された検証記録を区別して読みます。

[楕円型問題](/numerical-methods-atlas/ja/read/elliptic/) · [疎行列・非線形問題](/numerical-methods-atlas/ja/read/sparse-nonlinear/) · [AMG](/numerical-methods-atlas/ja/read/amg/) · [linear.py / CG](/code/numerical-methods-atlas/2026-11-21/numart/linear.py) · [krylov.py / GMRES・BiCGSTAB](/code/numerical-methods-atlas/2026-11-21/numart/krylov.py)

## 公開範囲

式の導出と検索・関連解説への導線を追加しました。既存の数値コード・入力・公差・配布版・保存結果を保持し、新しいソルバー実行や数値追試は行っていません。本文の代数的な例を測定結果とは扱いません。

## 文献

- M. R. Hestenes and E. Stiefel (1952). Methods of Conjugate Gradients for Solving Linear Systems. https://math.nist.gov/~JBernal/JBernal_Cgm.html
- R. Barrett et al. (1994). Templates for the Solution of Linear Systems: CG template and theory. https://netlib.org/templates/cpp/cg.h
- Y. Saad and M. H. Schultz (1986). GMRES: A generalized minimal residual algorithm for solving nonsymmetric linear systems. https://doi.org/10.1137/0907058
- Y. Saad (2021). Krylov subspace methods: Arnoldi, GMRES and implementation details, CSCI8314 S21 archive. https://www-users.cse.umn.edu/~saad/csci8314_S21/FILES/LecN13.pdf
- H. A. van der Vorst (1992). Bi-CGSTAB: A Fast and Smoothly Converging Variant of Bi-CG for the Solution of Nonsymmetric Linear Systems. https://doi.org/10.1137/0913035
- R. Barrett et al. (1994). Templates for the Solution of Linear Systems: BiCGSTAB C++ template. https://netlib.org/templates/cpp/bicgstab.h
