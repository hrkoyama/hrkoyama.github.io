# 粒子と遠距離場：割当て・核・展開移動

粒子と遠距離場：割当て・核・展開移動

重力と電荷系、3次元1/rと2次元対数核、周期と孤立の境界は別の問題です。各節の核と規約を固定し、場の近似と時間積分の精度を混同しません。

CIC：線形の雲を格子へ分ける

1次元格子幅hで粒子xₚ/h=i+ξ、0≤ξ<1とします。高次元は各軸の重みの積です。周期端では添字を折り返します。


$$
W_i(x_p)=1-\xi,\quad W_{i+1}(x_p)=\xi,\quad W_j=0\ \text{otherwise},\quad\sum_jW_j=1.
$$

$$
\rho_j=\frac1{\Delta V}\sum_p m_pW_j(x_p),\quad a_p=\sum_jW_j(x_p)a_j,\quad\sum_j\rho_j\Delta V=\sum_p m_p.
$$
1の分割が質量保存と定数補間を与えます。割当てと補間の両方が平滑化に寄与します。重みの和だけで自己力・エネルギー整合・運動量保存をすべて保証するものではありません。

PM：割当てからPoisson、力、補間まで

一様な3次元周期格子、k=2π(nₓ/Lₓ,nᵧ/Lᵧ,n_z/L_z)、G>0を使います。DFTは前向きに和、逆向きに格子点数N_gで割る規約です。


$$
\widehat\rho_k=\sum_j\rho_j e^{-ik\cdot x_j},\quad\widehat\phi_k=-\frac{4\pi G}{|k|^2}\widehat\rho_k\ (k\ne0),\quad\widehat\phi_0=0.
$$

$$
\widehat a_k=-ik\widehat\phi_k,\quad a_j=\frac1{N_g}\sum_k\widehat a_ke^{ik\cdot x_j},\quad a_p=\sum_jW_j(x_p)a_j.
$$
零モードは平均密度の除去とポテンシャルのゲージです。偶数格子の各微分方向の非対のNyquist因子は0にします。これは連続Laplacian記号で、差分Poissonのsin²記号とは違います。近接対の誤差・aliasing・格子異方性は残ります。

Barnes–Hut：受理したセルを多重極で置き換える

孤立・Plummer軟化重力で、標的xからセル重心cへのR=x−cを使います。辺長sと距離d=|R|で開口判定します。


$$
M=\sum_{j\in C}m_j,\quad c=M^{-1}\sum_{j\in C}m_jx_j,\quad s/d\lt\theta,\quad x\notin C,
$$

$$
a_C^{(0)}=-\frac{GM R}{(R^2+\epsilon^2)^{3/2}},\quad a_{\rm leaf}=-G\sum_{j\ne i}m_j\frac{x_i-x_j}{(|x_i-x_j|^2+\epsilon^2)^{3/2}}.
$$
受理できなければ子へ降り、葉で直接対力を使います。自己を含むセルは必ず開きます。小θは一般に仕事を増やしますが各粒子誤差の単調性や最悪O(N log N)は保証しません。標的ごとの非対称な受理は対運動量の厳密保存を失い得ます。

多重極：同じ軟化核をTaylor展開して微分する

δⱼ=xⱼ−c、S=Σmⱼδⱼδⱼᵀ、s²=R²+ε²、A=RᵀSRとします。重心では双極子Σmδが0です。


$$
\phi(R)\simeq-G\left[\frac Ms+\frac{3R^TSR}{2s^5}-\frac{\operatorname{tr}S}{2s^3}\right],
$$

$$
a=-\nabla\phi\simeq G\left[-\frac{MR}{s^3}+\frac{3SR}{s^5}-\frac{15A R}{2s^7}+\frac{3(\operatorname{tr}S)R}{2s^5}\right].
$$
二階Taylor項を集め、同じ式をRで微分した力です。ε≠0ではトレース項を非軟化の四重極式へ黙って置換できません。源の広がりに対して十分遠い標的が必要で、軟化そのものの物理的誤差は展開次数を上げても消えません。

P³M：格子力の近距離分を引いてから加える

PMが1個の源粒子jから標的iへ返す離散応答をK_h(i,j)と書きます。格子核G_h、差分D、同じ割当重みWを固定すれば、この応答を定義できます。


$$
K_h(i,j)=-\sum_{a,b}W_a(x_i)D_{ab}(G_hW(x_j))_b,\quad a_i^{\rm PM}=\sum_jm_jK_h(i,j),
$$

$$
a_i=a_i^{\rm PM}+\sum_{j\in\mathcal N_i}m_j[K_{\rm target}(x_i-x_j)-K_h(i,j)].
$$
K_hには密度への体積係数と境界の規約も含めます。近傍では二重計上を除き、遠方ではPMを保ちます。未修正Newton力を完全なPMへ足す方法とは違います。補正表の位置依存・近傍半径・打切り誤差を明示し、既存の独立PM/Tree例をP³M実装と読み替えません。

TreePM：分割した短距離力をツリーで評価する

3次元1/rポテンシャルのGaussian分割を選び、長距離はFFT格子、短距離はツリーへ渡します。下式は非軟化の短距離核です。


$$
\widehat\phi_L=\widehat\phi e^{-k^2r_s^2},\quad\phi_S(r)=-\frac{Gm}{r}\operatorname{erfc}(r/(2r_s)),
$$

$$
a_S(R)=-\frac{GmR}{r^3}\left[\operatorname{erfc}(r/(2r_s))+\frac r{r_s\sqrt\pi}e^{-r^2/(4r_s^2)}\right],\quad r=|R|.
$$
erfcだけをNewton力へ掛けると微分の第2項を落とします。開口条件・短距離打切り・周期像・軟化を分割と整合させます。独立な完全PMと完全Treeをそのまま足してもTreePMにはなりません。

FMM：M2M・M2L・L2Lでセル間相互作用を再利用

式を閉じるため2次元自由空間の負の対数核を使います。複素座標zと源zⱼでφ=Re F、F=−Σqⱼlog(z−zⱼ)です。源中心c_sまわりの生モーメントmₖを定義します。


$$
m_k=\sum_jq_j(z_j-c_s)^k,\quad Z=z-c_s,\qquad F(z)\simeq-m_0\log Z+\sum_{k=1}^{p}\frac{m_k}{kZ^k}.
$$

$$
\text{M2M:}\quad m_k^{\rm parent}=\sum_{\rm children}\sum_{l=0}^k\binom{k}{l}(c_s-c_{\rm parent})^{k-l}m_l\quad(k=0,\ldots,p).
$$

$$
\begin{aligned}R&=c_t-c_s,\quad F(z)\simeq\sum_{n=0}^pL_n(z-c_t)^n,\\L_0&=-m_0\log R+\sum_{k=1}^p\frac{m_k}{kR^k},\\L_n&=(-1)^n\left[\frac{m_0}{nR^n}+\sum_{k=1}^p\binom{k+n-1}{n}\frac{m_k}{kR^{k+n}}\right]\quad(n\ge1)\qquad\text{(M2L)}.\end{aligned}
$$

$$
\text{L2L:}\quad L_n^{\rm child}=\sum_{k=n}^p\binom{k}{n}L_k^{\rm parent}(c_{\rm child}-c_t)^{k-n},\qquad n=0,\ldots,p.
$$
log(1−w)の級数と二項定理から各式を得ます。源・標的半径a,bに対しa+b<|R|のような十分な分離を要します。上向きにモーメントを集め、二重計上しない相互作用リストから局所展開を加算し、下向きに移動します。近傍は直接和、遠方は局所多項式とその微分です。3次元1/rや周期FMMは別の展開・境界で、ここへそのまま移しません。

PME：Lagrange割当てから逆空間エネルギーへ

中性3次元周期Coulomb系、定数1です。格子座標u=r/hの局所節点集合SでLagrange重みを作り、3方向に積を取ります。次式は解析的エネルギー勾配を選んだ説明用の補間構成です。


$$
W_m(u)=\prod_{l\in S,l\ne m}\frac{u-l}{m-l},\quad Q_m=\sum_iq_iW_m(u_i),\quad\widehat Q_k=\sum_mQ_me^{-ik\cdot x_m}.
$$

$$
E_{{\rm rec},h}=\frac{2\pi}{V}\sum_{k\in\mathcal K,k\ne0}\frac{e^{-k^2/(4\alpha^2)}}{k^2}|\widehat Q_k|^2,\quad F_i=-\nabla_{r_i}E_{{\rm rec},h}=-q_i\sum_m\frac{\partial E_{{\rm rec},h}}{\partial Q_m}\nabla_{r_i}W_m(u_i).
$$
和Kは格子で表す逆格子モードです。FFTはこの離散畳み込みを速め、原1993年の全ての微分・最適化をこの2式へ同一視しません。実空間と自己項はEwaldから加えます。現行の公開コードは次のB-spline採用形であり、Lagrange原法を検証したという意味ではありません。

SPME：B-spline応答を逆空間で補正する

M₁を[0,1)の指示関数とするcardinal B-splineを使います。pはorder、次数はp−1です。奇数orderのNyquist特異性を避けるため、ここは偶数p≥4、十分な格子点数に固定します。


$$
M_p(u)=\frac{u}{p-1}M_{p-1}(u)+\frac{p-u}{p-1}M_{p-1}(u-1),\quad M_p\prime(u)=M_{p-1}(u)-M_{p-1}(u-1).
$$

$$
Q_{m_xm_ym_z}=\sum_iq_i\prod_d M_p(u_{id}-m_d),\quad B(k)=\prod_d\left|\sum_{l=0}^{p-2}M_p(l+1)e^{i\theta_d l}\right|^{-2},\quad\theta_d=k_dh_d.
$$

$$
E_{{\rm rec},h}=\frac{2\pi}{V}\sum_{k\in\mathcal K,k\ne0}\frac{e^{-k^2/(4\alpha^2)}}{k^2}B(k)|\widehat Q_k|^2,\qquad F_i=-\nabla_{r_i}E_{{\rm rec},h}.
$$
周期的に重みを加算し、微分には1/hとB-spline微分を使います。Bは位相を除いた離散spline応答の逆二乗で、無補正CICの核とは違います。自己項と実空間項は残し、有限格子のaliasing、エネルギー勾配整合と厳密な総運動量保存を区別します。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[従来の重力例と境界の範囲](/numerical-methods-atlas/ja/read/particle-gravity/) · [孤立・スラブの核](/numerical-methods-atlas/ja/read/gravity-boundaries/) · [完全なEwald和](/numerical-methods-atlas/ja/read/ewald/) · [SPME配布版の範囲](/numerical-methods-atlas/ja/read/spme/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- U. Essmann, L. Perera, M. L. Berkowitz, T. Darden, H. Lee and L. G. Pedersen (1995). A smooth particle mesh Ewald method: selected interpolation equations. https://biomolmd.org/mw/images/e/e0/Spme.pdf
- L. Greengard and V. Rokhlin (1987). A Fast Algorithm for Particle Simulations: expansions and translations. https://web.stanford.edu/class/cme324/classics/greengard-rokhlin.pdf

<!-- method-explanations-markdown -->
## 式の補足と適用条件

### 近傍の除外と自己力の規約

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/#p3m)

近傍集合Nᵢからj=iを除きます。一般の離散PM応答では自己応答K_h(i,i)が零とは限らないため、自己項も明記した形は次です。

$$
a_i=a_i^{\rm PM}-m_iK_h(i,i)+\sum_{\substack{j\in\mathcal N_i\\j\ne i}}m_j\{K_{\rm target}(x_i-x_j)-K_h(i,j)\}.
$$

同じ割当て・補間の重みwᵢを使い、格子の微分とGreen作用素の積DG_hが反対称なら、下式により自己応答は零となり、この引算は消えます。周期・並進不変な対称G_hと可換な中心差分Dはその例です。境界・核・微分を変えた場合は零自己力を仮定し直さず、PMに何が含まれるかを確認します。

$$
(DG_h)^T=-DG_h\quad\Longrightarrow\quad K_h(i,i)=-w_i^T DG_hw_i=0.
$$

<!-- /method-explanations-markdown -->
