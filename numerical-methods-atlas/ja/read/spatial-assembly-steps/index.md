# 空間の構成：有限要素・残差分配・特性線・体積率

空間の構成：有限要素・残差分配・特性線・体積率

弱形式から行列を組む方法と、特性線で値を運ぶ方法、界面の体積を運ぶ方法を区別します。最小の具体例で未知数と更新を定義し、多次元・曲線格子・保存性の条件を明示します。

P1 FEM：重心座標から局所行列と大域系へ

三角形Kの頂点x₀,x₁,x₂を参照三角形からアフィン写像します。−Δu=fの零Dirichlet問題で、試験関数を同じP1空間から選びます。


$$
x=x_0+J\begin{pmatrix}\xi\\\eta\end{pmatrix},\quad N=(1-\xi-\eta,\xi,\eta),\quad\nabla_xN_a=J^{-T}\nabla_{\xi,\eta}N_a,\quad u_h|_K=\sum_{a=0}^2U_aN_a.
$$

$$
K^K_{ab}=|K|\nabla N_a\cdot\nabla N_b,\quad b^K_a=\int_KN_af\,dx,\qquad M^K=\frac{|K|}{12}\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}.
$$

$$
K=\sum_eE_e^TK^eE_e,\quad b=\sum_eE_e^Tb^e,\qquad K_{II}U_I=b_I-K_{IB}g_B.
$$
Eは大域自由度を要素へ抜き出す写像です。境界値g=0なら最後の項は0。質量Mは時間項や反応項に必要な場合の行列です。退化したJ、求積、境界、連続解の正則性を点検し、連立系の小残差と離散化誤差を分けます。

Q1 FEM：双線形基底と極座標の物理勾配

Nₐ(ξ,η)を4頂点の双線形基底とします。既存の円環例に合わせ、r=r_c+b_rξ、θ=θ_c+b_θη、x=(r cosθ,r sinθ)、未知量はCartesian速度2成分です。


$$
N_{s,t}(\xi,\eta)=\tfrac14(1+s\xi)(1+t\eta),\quad s,t\in\{-1,1\},\qquad |\det J|=r b_r b_\theta.
$$

$$
\partial_xN=\frac{\cos\theta}{b_r}N_\xi-\frac{\sin\theta}{rb_\theta}N_\eta,\quad\partial_yN=\frac{\sin\theta}{b_r}N_\xi+\frac{\cos\theta}{rb_\theta}N_\eta.
$$

$$
B_a=\begin{pmatrix}N_{a,x}&0\\0&N_{a,y}\\N_{a,y}&N_{a,x}\end{pmatrix},\quad C=\operatorname{diag}(2\mu,2\mu,\mu),\quad K^e_{ab}=\int_{[-1,1]^2}B_a^TCB_b\,r b_r b_\theta\,d\xi d\eta.
$$
これは−∇·(2με(u))=fの結合したひずみ弱形式で、engineering shearを使うためCの第3成分はμです。r>0の円環・θ周期・内外Dirichletに限り、r=0や非圧縮圧力拘束を含みません。別配布のスカラー異方性Q1では∫∇NₐᵀA∇N_bを使います。P1のコードをQ1実装とは呼びません。

残差分配：要素の残差を保存的に節点へ渡す

1次元P1のu_t+a u_x=0を使います。要素端値の差から全残差を作り、下流の節点へ渡す最小の風上分配です。


$$
\Phi_{[i,i+1]}=\int_{x_i}^{x_{i+1}}a\partial_xu_h\,dx=a(u_{i+1}-u_i),\quad\Phi_j^K=\beta_j^K\Phi_K,\quad\sum_{j\in K}\beta_j^K=1.
$$

$$
a>0:\quad\beta_i^{[i,i+1]}=0,\quad\beta_{i+1}^{[i,i+1]}=1,\quad m_i\dot u_i=-\sum_{K\ni i}\Phi_i^K,\quad m_i=h\ \Rightarrow\ \dot u_i=-a(u_i-u_{i-1})/h.
$$
a<0では分配先を反転します。この場合は一次風上差分へ一致しますが、多次元のN/LDA・非線形blend全体が同じ方法になるわけではありません。残差和の保存だけでTVD・正値性・時間精度は保証されません。

Semi-Lagrangian：出発点を求めて補間する

非保存形のスカラー移流を考えます。到着格子点を終端にして特性線を逆向きにたどり、旧時刻の補間値を新しい値とします。


$$
\frac{dX}{ds}=u(X(s),s),\quad X(t_{n+1})=x_i,\qquad q_i^{n+1}=I_h[q^n](X(t_n)).
$$

$$
x_d=x_j+\xi h,\quad0\le\xi\le1:\qquad I_h[q](x_d)=(1-\xi)q_j+\xi q_{j+1}.
$$

$$
\text{rigid spherical rotation:}\qquad X_d=\mathcal R_{\hat a}(-\Omega\Delta t)X_i,\quad q^{n+1}_{ij}=\sum_{a,b=0}^1 w_a(\xi)w_b(\eta)q^n_{j+a,k+b},\quad w_0(s)=1-s,\ w_1(s)=s.
$$
最後は既存球面例の厳密な剛体回転の出発点と双線形補間です。極・経度周期の規約が必要です。補間が凸なら値の範囲を抑えますが一般の面積重み付き質量保存は別です。大きいCourant数で走れても軌道・補間の精度は別に制限され、厳密出発点の例は時間次数の測定ではありません。

VOF：再構築した流体と掃過領域の交わりを運ぶ

体積率Fᵢ∈[0,1]を、1次元セルIᵢ内の流体領域Cᵢの長さで表します。一定a>0、0≤aΔt/h≤1、説明用にCᵢを左端から長さFᵢhの区間へ再構築します。


$$
C_i=[x_{i-1/2},x_{i-1/2}+F_i h],\qquad \ell_{i+1/2}=|C_i\cap[x_{i+1/2}-a\Delta t,x_{i+1/2}]|=\max(0,F_i h-h+a\Delta t),
$$

$$
F_i^{n+1}=F_i^n-\frac{\ell_{i+1/2}-\ell_{i-1/2}}h,\qquad h\sum_iF_i^{n+1}=h\sum_iF_i^n\quad\text{(periodic)}.
$$
同じ掃過流体量を隣のセルへ渡すため和が保存され、この1次元・同一方向再構築ではCFLの下で有界です。2D/3DのPLICでは法線と平面切断で体積を合わせ、多方向の流束を整合させる追加構成が必要です。これはVOFの幾何学的更新を示す式の例で、専用ソルバーや比較実験を今回追加したものではありません。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[既存P1有限要素の範囲](/numerical-methods-atlas/ja/read/fem/) · [円環Q1の固定例](/numerical-methods-atlas/ja/read/validation-mesh-boundary/) · [球面移流の固定例](/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/) · [ゼロ集合と体積率の違い](/numerical-methods-atlas/ja/read/level-set/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- A. T. Patera (1984). A spectral element method for fluid dynamics: Laminar flow in a channel expansion. https://doi.org/10.1016/0021-9991(84)90128-1
- C. W. Hirt and B. D. Nichols (1981). Volume of fluid (VOF) method for the dynamics of free boundaries. https://doi.org/10.1016/0021-9991(81)90145-5
