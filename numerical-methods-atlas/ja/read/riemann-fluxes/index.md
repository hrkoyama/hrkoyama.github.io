# Godunov・HLL・HLLE・HLLC・Roe：保存則から数値流束を作る

Godunov・HLL・HLLE・HLLC・Roe：保存則から数値流束を作る

有限体積法の共通の更新式から出発し、界面Riemann問題をどう近似するかを式で比較します。Godunov原法、2波のHLLと波速を選んだHLLE、接触波を戻すHLLC、特性分解を使うRoe法を区別します。

式へ進む：[共通の保存形とEuler状態](#balance) · [Godunov：局所Riemann解を界面で読む](#godunov) · [HLL：2本の波と保存則から中間流束を決める](#hll) · [HLLE：HLLの波速をEinfeldt型に選ぶ](#hlle) · [HLLC：接触波を戻して左右の中間状態を作る](#hllc) · [Roe：平均Jacobianの特性波で散逸を組み立てる](#roe) · [定常接触面で違いを式から見る](#contact-example) · [再構成・時間積分・既存コードへ](#existing-reading)

共通の保存形とEuler状態

一様幅hのセル平均Ūを用います。内部界面では両側のセルで同じ数値流束を逆符号で使うため、総和で相殺します。以下の1ステップ式は前進Eulerです。高次の再構成や別の時間積分は、この界面流束の選択と分けて考えます。


$$
\partial_tU+\partial_xF(U)=0,\qquad \bar U_i^{n+1}=\bar U_i^n-\frac{\Delta t}{h}\left(\widehat F_{i+1/2}-\widehat F_{i-1/2}\right),\qquad \widehat F_{i+1/2}=\mathcal F(U_L,U_R).
$$
具体例は1次元の理想気体Euler系です。Eは単位体積あたりの全エネルギー、Hは単位質量あたりの全エンタルピー、cは音速です。ρ>0、p>0、γ>1とします。左右状態には以下の添字L、Rを付けます。


$$
U=\begin{pmatrix}\rho\\\rho u\\E\end{pmatrix},\quad F(U)=\begin{pmatrix}\rho u\\\rho u^2+p\\u(E+p)\end{pmatrix},\quad E=\frac p{\gamma-1}+\frac12\rho u^2,\quad H=\frac{E+p}\rho,\quad c=\sqrt{\frac{\gamma p}\rho}.
$$
Godunov：局所Riemann解を界面で読む

区分一定の左右状態から、各界面でRiemann初期値問題を作ります。自己相似解Uᴿ(ξ;U_L,U_R)、ξ=(x−x界面)/tを求め、そのξ=0の物理流束を使うのがGodunov原法です。これは単に左右の物理流束を平均する式ではありません。


$$
U(x,0)=\begin{cases}U_L,&x0,\end{cases}\qquad \widehat F_G=F\!\left(U^{\rm R}(0;U_L,U_R)\right).
$$
スカラーの線形移流F(U)=aUならRiemann解を読むだけで風上流束になります。区分一定なら空間1次です。「Godunov型」は近似Riemann流束を使う方法も含む広い呼び方です。既存の公開Godunov型例は、区分一定再構成・近似流束・SSPRK3の組合せで、すべての界面を厳密Riemann解で更新した原法とは区別します。


$$
F(U)=aU:\qquad \widehat F_G=\begin{cases}aU_L,&a\ge0,\\aU_R,&aHLL：2本の波と保存則から中間流束を決める

最左・最右の信号を近似する速度S_L<S_Rを選び、その間を一つの定数状態U_HLLで置き換えます。両波での保存の跳躍条件を等置すると中間状態と中間流束が求まります。F_HLLは一般にF(U_HLL)とは一致しません。


$$
\begin{gathered}F_{\rm HLL}=F_L+S_L(U_{\rm HLL}-U_L)=F_R+S_R(U_{\rm HLL}-U_R),\\U_{\rm HLL}=\frac{S_RU_R-S_LU_L+F_L-F_R}{S_R-S_L}.\end{gathered}
$$

$$
\widehat F_{\rm HLL}=\begin{cases}F_L,&0\le S_L,\\\dfrac{S_RF_L-S_LF_R+S_LS_R(U_R-U_L)}{S_R-S_L},&S_L公開HLLのEuler例は、左右状態のu±cを両方含むDavis型min/max推定を使います。HLLという名前だけでは波速推定は一意に定まりません。接触波を独立に表さないため、接触面を拡散させやすい構成です。


$$
S_L=\min(u_L-c_L,u_R-c_R),\qquad S_R=\max(u_L+c_L,u_R+c_R).
$$
HLLE：HLLの波速をEinfeldt型に選ぶ

HLLEはHLLと同じ2波の流束式を使い、波速の選び方を指定します。ここでは既存公開版と同じ、平方根密度で平均した速度・全エンタルピーと、そこから求めた音速を用います。HLLとの違いは、流束式の形ではなく、ここで選ぶ外側速度です。


$$
\widetilde u=\frac{\sqrt{\rho_L}u_L+\sqrt{\rho_R}u_R}{\sqrt{\rho_L}+\sqrt{\rho_R}},\quad \widetilde H=\frac{\sqrt{\rho_L}H_L+\sqrt{\rho_R}H_R}{\sqrt{\rho_L}+\sqrt{\rho_R}},\quad \widetilde c^2=(\gamma-1)\left(\widetilde H-\tfrac12\widetilde u^2\right).
$$

$$
S_L=\min(u_L-c_L,\widetilde u-\widetilde c),\qquad S_R=\max(u_R+c_R,\widetilde u+\widetilde c),\qquad \widehat F_{\rm HLLE}=\widehat F_{\rm HLL}(S_L,S_R).
$$
低密度・強い膨張での正値性を考えるときにも波速評価が重要です。ここで示す式だけから、任意の再構成・時間積分・境界・CFL条件での正値性を主張しません。接触波を独立に戻す操作はHLLEにはなく、次のHLLCと区別します。

HLLC：接触波を戻して左右の中間状態を作る

外側波の間に接触速度S_Mを置き、左右の中間状態で速度と圧力を共通にします。左右の運動量跳躍条件から得るp*を等置すると次のS_Mになります。公開版は上のDavis型外側速度を使います。


$$
S_M=\frac{p_R-p_L+\rho_Lu_L(S_L-u_L)-\rho_Ru_R(S_R-u_R)}{\rho_L(S_L-u_L)-\rho_R(S_R-u_R)},\qquad p^*=p_K+\rho_K(S_K-u_K)(S_M-u_K),\quad K\in\{L,R\}.
$$
質量・運動量・エネルギーの跳躍条件を解きます。E*_Kは単位体積あたりの全エネルギーです。星付き流束はF(U*_K)へ直接代入する代わりに、保存の跳躍条件から構成します。


$$
\begin{gathered}\rho_K^*=\rho_K\frac{S_K-u_K}{S_K-S_M},\quad U_K^*=\begin{pmatrix}\rho_K^*\\\rho_K^*S_M\\E_K^*\end{pmatrix},\\E_K^*=\rho_K^*\left[\frac{E_K}{\rho_K}+(S_M-u_K)\left(S_M+\frac{p_K}{\rho_K(S_K-u_K)}\right)\right],\quad F_K^*=F_K+S_K(U_K^*-U_K).\end{gathered}
$$

$$
\widehat F_{\rm HLLC}=\begin{cases}F_L,&0\le S_L,\\F_L^*,&S_Lこれは理想気体・1次元・非退化な波速の説明です。分母が小さい場合や非物理的中間状態への頑健な処理は別途必要です。既存公開HLLCに一般の真空処理や正値性保証があるとはしていません。

Roe：平均Jacobianの特性波で散逸を組み立てる

保存的な線形化は、平均行列ÃにF_R−F_L=Ã(U_R−U_L)を満たさせます。上のRoe平均で固有値・右固有ベクトルを作り、状態差を3本の特性波へ分解して流束を組み立てます。


$$
\widetilde A\Delta U=\Delta F,\quad \Delta U=\sum_{k=1}^3\alpha_kr_k,\quad \widehat F_{\rm Roe}=\frac{F_L+F_R}{2}-\frac12\sum_{k=1}^3|\lambda_k|\alpha_kr_k,\quad \lambda=(\widetilde u-\widetilde c,\widetilde u,\widetilde u+\widetilde c).
$$

$$
r_1=\begin{pmatrix}1\\\widetilde u-\widetilde c\\\widetilde H-\widetilde u\widetilde c\end{pmatrix},\quad r_2=\begin{pmatrix}1\\\widetilde u\\\tfrac12\widetilde u^2\end{pmatrix},\quad r_3=\begin{pmatrix}1\\\widetilde u+\widetilde c\\\widetilde H+\widetilde u\widetilde c\end{pmatrix}.
$$
Δは右状態から左状態を引いた差です。以下のΔpはこの理想気体の圧力差と等しく、公開版の計算式でもあります。rΔuという記号は別の未知数ではなく、運動量差から平均移流分を引いた値です。


$$
\begin{gathered}\Delta p=(\gamma-1)\left(\Delta E-\widetilde u\Delta(\rho u)+\tfrac12\widetilde u^2\Delta\rho\right),\quad r\Delta u=\Delta(\rho u)-\widetilde u\Delta\rho,\\\alpha_1=\frac{\Delta p-\widetilde c\,r\Delta u}{2\widetilde c^2},\quad \alpha_2=\Delta\rho-\frac{\Delta p}{\widetilde c^2},\quad \alpha_3=\frac{\Delta p+\widetilde c\,r\Delta u}{2\widetilde c^2}.\end{gathered}
$$
生のRoe流束は遷音速膨張でエントロピー条件に反する解を生じ得ます。公開版は音響固有値だけに次の二次平滑化を用い、δ=0.1c̃です。接触固有値|ũ|は変えません。これは密度・圧力の正値性保証とは別です。


$$
|\lambda|_\delta=\begin{cases}(\lambda^2+\delta^2)/(2\delta),&|\lambda|0,\quad k=1,3.
$$
定常接触面で違いを式から見る

u_L=u_R=0、p_L=p_R=p₀、ρ_L≠ρ_Rを考えます。E₀=p₀/(γ−1)は両側で同じです。対称な外側速度S_R=−S_L=s>0を選んだHLLでは次の質量流束が生じます。HLLCはS_M=0となり、Roeでは密度差を運ぶ接触波の固有値が0です。どちらもこの接触面の流束(0,p₀,0)を保ちます。


$$
F_L=F_R=\begin{pmatrix}0\\p_0\\0\end{pmatrix},\quad (\widehat F_{\rm HLL})_\rho=-\frac{s}{2}(\rho_R-\rho_L),\quad (\widehat F_{\rm HLLC})_\rho=(\widehat F_{\rm Roe})_\rho=0.
$$
これは一つの界面での代数的比較です。衝撃波・低密度・多次元での万能な優劣や、新しい数値追試の結果を意味しません。

再構成・時間積分・既存コードへ

MUSCL・WENO・DGは界面状態の作り方と保持する未知数の違いを学ぶ章へ、CFL条件は安定性の章へ進めます。ここでの流束の式と、それらの高次化を組み合わせた更新全体を区別して読みます。

[DG / MUSCL / WENO](/numerical-methods-atlas/ja/read/dg-muscl-weno/#numerical-flux) · [CFL](/numerical-methods-atlas/ja/read/stability/) · [riemann.py](/code/numerical-methods-atlas/2026-11-21/numart/riemann.py)

## 公開範囲

数式解説と導線の追加です。既存の科学コード・固定入力・参照・数値公差・不変配布版を保持しています。本文の代数的・解析的な例を、新しい数値追試とは扱いません。

## 文献

- Eleuterio F. Toro (2012). The HLLC Riemann Solver. https://www.prague-sum.com/download/2012/Toro_2-HLLC-RiemannSolver.pdf
- David I. Ketcheson, Randall J. LeVeque and Mauricio J. del Razo (2020). Riemann Problems and Jupyter Solutions: Approximate solvers for the Euler equations of gas dynamics. https://www.clawpack.org/riemann_book/html/Euler_approximate.html
- S. K. Godunov (1959). A difference method for numerical calculation of discontinuous solutions of the equations of hydrodynamics. https://www.mathnet.ru/eng/sm4873

<!-- method-explanations-markdown -->
## 式の補足と適用条件

### 弱解からエントロピー解を選ぶ

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/riemann-fluxes/#godunov)

Riemann問題の弱解だけでは流束が一意に定まらない場合があります。凸なスカラー流束fに対するGodunov流束は、エントロピー解の界面値から次のように書けます。

$$
\widehat f_G(u_L,u_R)=\begin{cases}\displaystyle\min_{u\in[u_L,u_R]}f(u),&u_L\le u_R,\\\displaystyle\max_{u\in[u_R,u_L]}f(u),&u_L>u_R.\end{cases}
$$

$$
f(u)=u^2/2,\quad u_L<0<u_R\quad\Longrightarrow\quad \widehat f_G=0.
$$

最後はBurgers方程式の原点をまたぐ希薄波です。左右の流束を単に平均したり、膨張衝撃波を選んだりする値とは異なります。スカラー凸流束の式をEuler・MHDの全Riemann解へそのまま拡張しません。

<!-- /method-explanations-markdown -->
