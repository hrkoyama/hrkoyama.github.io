# 再構成と流束を式で分ける：PPM・特性基底・AUSM・回転

再構成と流束を式で分ける：PPM・特性基底・AUSM・回転

同じ保存則∂ₜU+∇·F(U)=0でも、セル内の表現、再構成する成分、面流束の波モデルは別の選択です。代表的な採用形を明示し、元の全変種や普遍的な頑健性とは区別します。

PPM：セル平均から放物線と流出平均を作る

一様1次元格子のセル平均Qᵢから共有端値を補間し、隣接平均の範囲へ制限します。セルiの端値をL,R、局所座標をξ∈[0,1]とします。


$$
q_{i+1/2}^{(0)}=\frac7{12}(Q_i+Q_{i+1})-\frac1{12}(Q_{i-1}+Q_{i+2}),\quad q_{i+1/2}=\operatorname{clip}(q_{i+1/2}^{(0)},\min(Q_i,Q_{i+1}),\max(Q_i,Q_{i+1})).
$$

$$
q_i(\xi)=L+\xi[\Delta q+q_6(1-\xi)],\quad\Delta q=R-L,\quad q_6=6Q_i-3(L+R),\quad\int_0^1q_i(\xi)d\xi=Q_i.
$$

$$
\begin{cases}L=R=Q_i,&(Q_i-L)(R-Q_i)\le0,\\L\leftarrow3Q_i-2R,&\Delta q\,q_6>(\Delta q)^2,\\R\leftarrow3Q_i-2L,&\Delta q\,q_6\lt-(\Delta q)^2.\end{cases}
$$

$$
\sigma=a\Delta t/h,\quad a>0,\quad0\le\sigma\le1:\qquad q^-_{i+1/2}=\frac1\sigma\int_{1-\sigma}^1q_i(\xi)d\xi=R-\frac\sigma2[\Delta q-(1-2\sigma/3)q_6],
$$

$$
Q_i^{n+1}=Q_i^n-\frac{\Delta t}{h}(a q^-_{i+1/2}-a q^-_{i-1/2}).
$$
極値平坦化を先に適用し、それ以外で曲率条件を順に判定、端値の変更後にΔqとq₆を作り直します。σ=0の流出平均はRの極限です。これは一定速度スカラーで式を追う構成です。Eulerの波追跡・接触急峻化・衝撃波平坦化は別の追加操作で、既存のMOL版と波追跡版の範囲は元章に残します。

特性再構成：同じ行列で射影し、戻す

面ごとに共通状態のJacobian Ãを選び、右固有ベクトルRとその逆Lを固定します。保存変数の偏差を特性方向へ射影し、各成分で非線形再構成を行います。


$$
\widetilde A=R\Lambda L,\quad LR=I,\quad\delta w_j=L(U_j-U_0),\quad\delta w_f^\pm=\mathcal R^\pm(\{\delta w_j\}),\quad U_f^\pm=U_0+R\delta w_f^\pm.
$$

$$
F_j^\pm=\tfrac12(F(U_j)\pm\alpha U_j),\quad\widehat F_f=R[\mathcal R^+(\{LF_j^+\})+\mathcal R^-(\{LF_j^-\})]\quad\text{(split-flux FD form)}.
$$
LとRを逆方向変換で一致させる必要があります。上はFV状態とFD分離流束の2つの用途で、同じ未知量ではありません。特性値が分離しない場合の基底選択、規格化、εを含むlimiter/WENOの尺度、密度・圧力の正値性は別に扱います。

AUSM系列基準形：Mach輸送と圧力を分ける

理想気体の2次元Eulerで法線をxとし、共通面音速a=(a_L+a_R)/2>0、M=u/a、全比エンタルピーH=(E+p)/ρを使います。以下は元の再構成章にある二次Mach・三次圧力の基準形です。


$$
\mathcal M^\pm(M)=\begin{cases}\tfrac12(M\pm|M|),&|M|\ge1,\\\pm\tfrac14(M\pm1)^2,&|M|\lt1,\end{cases}\quad\mathcal P^\pm(M)=\begin{cases}\tfrac12(1\pm\operatorname{sign}M),&|M|\ge1,\\\tfrac14(M\pm1)^2(2\mp M),&|M|\lt1.\end{cases}
$$

$$
M_f=\mathcal M^+(M_L)+\mathcal M^-(M_R),\quad p_f=p_L\mathcal P^+(M_L)+p_R\mathcal P^-(M_R),
$$

$$
\widehat F=a\left[\max(M_f,0)\begin{pmatrix}\rho\\\rho u\\\rho v\\\rho H\end{pmatrix}_L+\min(M_f,0)\begin{pmatrix}\rho\\\rho u\\\rho v\\\rho H\end{pmatrix}_R\right]+\begin{pmatrix}0\\p_f\\0\\0\end{pmatrix}.
$$
一様状態ではMach分割の和がM、圧力分割の和が1となり物理流束を回復します。AUSM+やAUSM+-upは分割・拡散補正と音速の選択が異なります。この基準式へ低Mach補正、正値性やcarbuncle除去の一般保証を移しません。

回転hybrid：方向別に解いて元の運動量へ戻す

2次元面法線nに対し、速度差方向n₁とその直交方向n₂を使います。速度差が微小なら接線をn₁に取る等、選択規約が必要です。各軸の符号を面法線との内積が非負となるよう選びます。


$$
\alpha_i=n\cdot n_i\ge0,\quad n=\alpha_1n_1+\alpha_2n_2,\qquad T_iU=(\rho,m\cdot n_i,m\cdot t_i,E)^T,
$$

$$
\widehat F_n=\alpha_1T_1^{-1}\mathcal F_{\rm HLLE}(T_1U_L,T_1U_R)+\alpha_2T_2^{-1}\mathcal F_{\rm Roe}(T_2U_L,T_2U_R).
$$
各方向の符号と左右状態の規約をそろえ、運動量を元へ回してから加算します。一様状態ではEuler流束の方向線形性から整合します。これは公開教育例の二流束合成で、2008年の最適化散逸式全体の再現でも一般的な衝撃波安定性の証明でもありません。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[採用したFV・FDとコード範囲](/numerical-methods-atlas/ja/read/reconstruction/) · [波追跡とAUSMの発展形](/numerical-methods-atlas/ja/read/shock-expansion/) · [HLLE・Roe等の完全な式](/numerical-methods-atlas/ja/read/riemann-fluxes/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- Chi-Wang Shu (1997). Essentially Non-Oscillatory and Weighted Essentially Non-Oscillatory Schemes for Hyperbolic Conservation Laws. https://ntrs.nasa.gov/api/citations/19980007543/downloads/19980007543.pdf
- Bram van Leer (1979). Towards the ultimate conservative difference scheme. V. A second-order sequel to Godunov’s method. https://doi.org/10.1016/0021-9991(79)90145-1
- Yu-Xin Ren (2003). A robust shock-capturing scheme based on rotated Riemann solvers. https://doi.org/10.1016/s0045-7930(02)00114-7
- Nishikawa, Hiroaki and Kitamura, Keiichi (2008). Very simple, carbuncle-free, boundary-layer-resolving, rotated-hybrid Riemann solvers. https://doi.org/10.1016/j.jcp.2007.11.003
