# 同じ保存則から比べるDG・MUSCL・WENO：未知数・界面値・更新式

同じ保存則から比べるDG・MUSCL・WENO：未知数・界面値・更新式

同じ保存則を解いても、何を未知数として保持し、界面の値をどう作り、何を時間発展させるかは異なります。共通の保存形からMUSCL・有限体積WENO・DGの式を導き、有限差分WENOとの違いも整理します。

式へ進む：[MUSCL](#muscl) · [WENO](#weno) · [DG](#dg) · [DG / MUSCL](#dg-versus-muscl) · [計算例](#worked-example)

同じ保存則とセル平均から始める

1次元のスカラー保存則を、幅hの一様セルIᵢで考えます。uは保存される量の密度、f(u)は右向きの物理流束です。周期境界か、指定された流入・流出境界を用います。線形移流ならf(u)=au、Burgers方程式ならf(u)=u²/2です。以下は空間離散化の比較であり、同じ精度・自由度・計算時間を仮定した優劣表ではありません。


$$
\partial_tu+\partial_x f(u)=0,\quad I_i=[x_{i-1/2},x_{i+1/2}],\quad \bar u_i=\frac1h\int_{I_i}u(x,t)\,dx
$$
セルで積分すると、平均の変化は右端から出る流束と左端から入る流束だけで決まります。不連続を許す計算では、共有界面に一つの数値流束F̂を定めます。有限体積MUSCLと有限体積WENOはこの平均の更新式を使い、DGでも定数の試験関数を選ぶと同じ式になります。


$$
\frac{d\bar u_i}{dt}=-\frac{\widehat F_{i+1/2}-\widehat F_{i-1/2}}h,\qquad \frac d{dt}\sum_i h\bar u_i=\widehat F_{1/2}-\widehat F_{N+1/2}
$$
内部界面の流束は隣接する2セルで符号だけを変えて使うため、総和では相殺します。周期境界なら総量は一定です。この保存構造が共通でも、保持する未知数と界面値の作り方は異なります。

再構成と数値流束を分ける

界面には左セルの右端値u⁻と、右セルの左端値u⁺があります。上付きの−と＋は界面への左右の近づき方であり、値の正負ではありません。MUSCL・WENOでは近傍データから作り、DGでは進めている多項式を端で評価します。整合的な数値流束はF̂(v,v)=f(v)を満たします。


$$
\widehat F_{i+1/2}=\mathcal F(u^-_{i+1/2},u^+_{i+1/2}),\qquad \mathcal F_{\rm Rus}(v,w)=\frac{f(v)+f(w)}2-\frac{\alpha_{i+1/2}}2(w-v)
$$
例としてRusanov流束を示しました。スカラーではαを左右状態を結ぶ範囲の|f′|の上界に選びます。f(u)=auならα=|a|で通常の風上流束となり、a>0ではa u⁻です。同じ流束を選んでも、MUSCL・WENO・DGの内部表現までは同じになりません。Euler系では状態ベクトル・波速・特性変数などの選択がさらに必要です。

MUSCL：平均から制限付きの直線を毎回作る

有限体積MUSCLが時間発展させる未知数は各セルの平均です。ξ=2(x−xᵢ)/hとし、平均を変えない直線を作ります。sᵢは微分ではなく、セル幅に対応する増分です。例としてminmodを用います。


$$
\begin{aligned}a_i&=\bar u_i-\bar u_{i-1},\quad b_i=\bar u_{i+1}-\bar u_i,\quad s_i=\operatorname{minmod}(a_i,b_i),\\u_i^{\rm rec}(\xi)&=\bar u_i+\tfrac12s_i\xi,\quad u^-_{i+1/2}=\bar u_i+\tfrac12s_i,\quad u^+_{i-1/2}=\bar u_i-\tfrac12s_i,\\\operatorname{minmod}(a,b)&=\begin{cases}\operatorname{sign}(a)\min(|a|,|b|),&ab>0,\\0,&ab\le0.\end{cases}\end{aligned}
$$
右側状態u⁺ᵢ₊₁/₂には、隣のセルの平均と勾配sᵢ₊₁を使います。左右状態から数値流束を計算し、共通の平均更新式へ戻します。Runge–Kutta法なら各段の平均から再び勾配を作り、sᵢを独立な未知数として積分しません。MCなど別の制限関数でも、この「平均から再構成する」という役割は同じです。

滑らかな単調領域では通常2次の空間精度を狙えますが、minmodは極値で勾配をゼロにすることがあります。TVDや正値性は制限関数の名前だけでは決まらず、流束・時間積分・境界・CFL条件を含む更新全体で確認します。ここで示すmethod-of-lines版と、半時間予測を組み込むMUSCL–Hancock版は区別します。

有限体積WENO：複数の候補から界面値を作る

ここではMUSCLとの共通点を明確にするため、まずセル平均を未知数とするWENO5を示します。左側界面値には3個ずつの平均を使う3候補p₀,p₁,p₂を作り、全体としてi−2からi+2までを参照します。各候補はその3セルの平均を再現する2次多項式の、右界面での値です。


$$
\begin{aligned}p_0&=(2\bar u_{i-2}-7\bar u_{i-1}+11\bar u_i)/6,\\p_1&=(-\bar u_{i-1}+5\bar u_i+2\bar u_{i+1})/6,\\p_2&=(2\bar u_i+5\bar u_{i+1}-\bar u_{i+2})/6,\\u^-_{i+1/2}&=\sum_{k=0}^2\omega_kp_k,\quad \sum_k\omega_k=1.\end{aligned}
$$
右側状態はステンシルを左右反転して作ります。有限体積WENOも時間発展させるのは平均であり、候補多項式の係数を独立には進めません。5次という名称は滑らかな領域で適切な重みに近づく場合の空間近似を指し、不連続位置での5次精度を意味しません。

滑らかさ指標とJS・Zの重み

Jiang–Shu指標βは各候補の変動を測ります。ここでは一様格子の標準的な指標を明示します。βの単位はuの二乗です。


$$
\begin{aligned}\beta_0&=\tfrac{13}{12}(\bar u_{i-2}-2\bar u_{i-1}+\bar u_i)^2+\tfrac14(\bar u_{i-2}-4\bar u_{i-1}+3\bar u_i)^2,\\\beta_1&=\tfrac{13}{12}(\bar u_{i-1}-2\bar u_i+\bar u_{i+1})^2+\tfrac14(\bar u_{i-1}-\bar u_{i+1})^2,\\\beta_2&=\tfrac{13}{12}(\bar u_i-2\bar u_{i+1}+\bar u_{i+2})^2+\tfrac14(3\bar u_i-4\bar u_{i+1}+\bar u_{i+2})^2.\end{aligned}
$$
線形重みd=(1/10,6/10,3/10)を基に、JSではβの大きい候補を抑えます。Zにはτ₅=|β₀−β₂|を加えます。以下のZは指数2を選んだ変種です。


$$
\begin{gathered}d=(1/10,6/10,3/10),\quad \omega_k=\frac{\alpha_k}{\sum_{j=0}^2\alpha_j},\\\alpha_k^{\rm JS}=\frac{d_k}{(\epsilon+\beta_k)^2},\qquad \alpha_k^{\rm Z}=d_k\left[1+\left(\frac{\tau_5}{\epsilon+\beta_k}\right)^2\right],\quad \tau_5=|\beta_0-\beta_2|.\end{gathered}
$$
ε>0はゼロ除算を避ける正則化で、βと同じ単位を持つ必要があります。振幅・単位・格子幅に対するεの選び方や、導関数が消える臨界点は重みと誤差へ影響します。WENO-Zという名前だけで全臨界点の次数回復、TVD、正値性、エントロピー安定性を保証しません。既存の臨界点検証は、固定された限られた入力を比較したものです。

有限差分WENO：点値から数値流束を再構成する

このアトラスの従来Euler WENO5-JS／Zは、上で説明した有限体積状態再構成ではなく、点値Uᵢを使う有限差分版です。保存形の流束差で書けることと、未知数がセル平均であることは別です。


$$
\frac{du_i}{dt}=-\frac{\widehat f_{i+1/2}-\widehat f_{i-1/2}}h,\quad f_i^\pm=\tfrac12\bigl(f(u_i)\pm\alpha u_i\bigr),\quad \widehat f_{i+1/2}=\widehat f^+_{i+1/2}+\widehat f^-_{i+1/2}
$$
大域LF流束分離ではαを計算領域の適切な波速上界に選び、正流束は左寄り、負流束は右寄りに再構成します。同じ候補係数が現れても、作用させる入力はセル平均ūではなく分離した流束の点値です。非線形流束ではf(ū)は平均f(u)とも一致しません。


$$
f(u(x))=\frac1h\int_{x-h/2}^{x+h/2}H(s)\,ds\quad\Longrightarrow\quad \partial_x f(u(x))=\frac{H(x+h/2)-H(x-h/2)}h
$$
補助流束Hをこのように考えると、流束の点値をHのセル平均として再構成する理由が分かります。Hは物理流束f(u)そのものの界面値とは一般には異なります。Eulerの特性再構成では界面ごとに固定した固有ベクトル基底へ分離流束を射影し、各成分を再構成して戻します。有限体積の状態再構成・リーマン流束との違いを保ったまま比較します。

DG：多項式の係数そのものを時間発展させる

DGでは要素ごとにp次多項式を保持し、隣の要素との連続性を課しません。ここではモード型Legendre基底を選びます。P₀=1、P₁=ξ、P₂=(3ξ²−1)/2です。Uᵢ,₀が平均、Uᵢ,₁以降が要素内部の形を表します。スカラーの自由度はN要素でN(p+1)個です。


$$
u_h|_{I_i}=\sum_{m=0}^p U_{i,m}(t)P_m(\xi),\quad \xi=\frac{2(x-x_i)}h,\quad \int_{-1}^1P_mP_n\,d\xi=\frac{2\delta_{mn}}{2m+1},\quad \bar u_i=U_{i,0}
$$
保存則に、要素内のp次以下の任意の試験関数vを掛けて積分します。流束項を部分積分し、境界の物理流束を共有数値流束へ置き換えると、次の半離散弱形式になります。左端には要素内からの値v(xᵢ₋₁/₂⁺)、右端にはv(xᵢ₊₁/₂⁻)を使います。


$$
\int_{I_i}v\,\partial_tu_h\,dx-\int_{I_i}f(u_h)\partial_xv\,dx+\widehat F_{i+1/2}v(x_{i+1/2}^-)-\widehat F_{i-1/2}v(x_{i-1/2}^+)=0
$$
v=Pₘを順に選び、参照座標へ写します。Legendre直交性により質量行列はこのアフィン1次元・厳密積分の場合には対角です。各モードの式は、体積積分と左右の数値流束を含みます。


$$
\frac{h}{2m+1}\frac{dU_{i,m}}{dt}=\int_{-1}^1 f(u_h(\xi))P_m^{\prime}(\xi)\,d\xi-\widehat F_{i+1/2}+(-1)^m\widehat F_{i-1/2},\quad m=0,\ldots,p
$$
界面状態は端点評価u⁻ᵢ₊₁/₂=ΣₘUᵢ,ₘ、u⁺ᵢ₊₁/₂=Σₘ(−1)ᵐUᵢ₊₁,ₘで得ます。非線形f(u_h)の体積項には求積の次数やaliasingの扱いが必要です。節点型DGでは同じ近似空間を解点の値で表せますが、求積・質量行列・流束・安定化まで含めて対応を確かめます。

p=0の一致と、p=1がMUSCLと異なる理由

m=0ではP₀′=0なので体積項が消え、DGの平均は最初の有限体積更新式を満たします。p=0なら平均以外の自由度がなく、同じ数値流束・初期平均・境界・時間積分を選んだ区分一定有限体積法と一致します。


$$
f(u)=au:\qquad h\dot U_{i,0}=-(\widehat F_{i+1/2}-\widehat F_{i-1/2}),\qquad \frac h3\dot U_{i,1}=2aU_{i,0}-\widehat F_{i+1/2}-\widehat F_{i-1/2}
$$
p=1のDGもセル内では直線ですが、平均U₀と傾きモードU₁の2本の微分方程式を解きます。MUSCLならU₁に相当する量は毎段sᵢ/2へ作り直します。この違いのため、同じ直線を初期化し同じ流束を用いても、次の段の界面値が一般に一致するとは限りません。DGにリミターを加えれば高次モードを修正できますが、素のDGが自動的にTVDになるわけではありません。

同じ平均を使う小さな計算例

まず平均がūᵢ₊ⱼ=2+jと直線状に並ぶ場合です。中央セルのminmod増分は1、MUSCLの右端値は2.5です。WENOの3候補もすべて2.5で、正規化した重みの選択によらず同じ値になります。一方、DGでは平均U₀=2だけでは右端値が定まらず、U₁も必要です。


$$
\bar u_{i+j}=2+j:\quad s_i=1,\quad (p_0,p_1,p_2)=(5/2,5/2,5/2),\quad u_{h,i}(1)=U_{i,0}+U_{i,1}\quad(p=1)
$$
次に幅h=1、セル中心xᵢ=0でu(x)=x²を考えます。ūᵢ₊ⱼ=j²+1/12なので、中央平均は1/12、点値u(0)は0、右界面の厳密値は1/4です。minmodは左右増分の符号が違うためゼロとなり、MUSCLの右端値は1/12です。WENOの各2次候補はこの2次関数を再現するので、すべて1/4になります。


$$
\begin{gathered}\bar u_{i+j}=j^2+1/12,\quad u(1/2)=1/4,\quad u_{\rm MUSCL}^-=1/12,\quad p_0=p_1=p_2=1/4,\\x^2=\frac1{12}P_0(\xi)+\frac16P_2(\xi),\quad \xi=2x.\end{gathered}
$$
正確に射影したp=2のDGはU₀=1/12、U₁=0、U₂=1/6で、この初期多項式をそのまま持てます。p=1では曲率を表せません。ここで比較したのは一つの再構成・表現の代数例であり、時間発展の誤差測定や衝撃波計算の順位ではありません。

時間積分・自由度・安定化をそろえて考える

空間離散化の後はdU/dt=L(U)です。有限体積MUSCL／WENOならUは平均の列、DGなら全モードの列です。同じSSPRK(3,3)を使う例を示します。各段で必要な再構成・流束・境界・制限処理を行います。


$$
\begin{aligned}U^{(1)}&=U^n+\Delta t L(U^n),\\U^{(2)}&=\tfrac34U^n+\tfrac14[U^{(1)}+\Delta t L(U^{(1)})],\\U^{n+1}&=\tfrac13U^n+\tfrac23[U^{(2)}+\Delta t L(U^{(2)})].\end{aligned}
$$
滑らかな解での一般的な空間精度の目安は、MUSCLが2次、WENO5が5次、p次DGがp+1次です。実際にはリミター・臨界点・求積・境界・解の正則性が影響します。SSPRK3をΔt∝hで使えば、WENO5でも時間誤差O(Δt³)が全体を支配し得ます。高い空間次数を測るなら時間誤差を別に抑えます。

Nセルのスカラー有限体積法はN平均、DGはN(p+1)係数を進めます。DGの陽的刻みは次数を上げると通常厳しくなり、よく使う目安は|a|Δt/hが1/(2p+1)程度ですが、定数と有効範囲は積分器・流束・基底・次元で変わります。ステンシルの広さだけでも、同じNだけでも、計算費用はそろいません。

MUSCLは勾配の制限、WENOは候補の非線形重み、DGは多項式モードの発展という役割の違いがあります。組合せも可能で、例えばDGの問題要素だけをWENO型に再構成する方法があります。したがって三つを排他的なソルバー名として扱うのではなく、未知数・再構成・流束・時間積分・安定化を明示して比較します。

既存の解説・計算例へ進む

この章は同じ記号で定式化をつなぐための解説です。新しい科学コード、測定結果、独立参照や精度保証を追加したものではありません。既存の各例は、その版の未知数・入力・境界・公差・時間刻みの範囲で読みます。

[MUSCLの勾配制限](/numerical-methods-atlas/ja/read/limiters/)

[特性変数と有限差分WENO-Z](/numerical-methods-atlas/ja/read/reconstruction/)

[WENOの臨界点・ε依存性](/numerical-methods-atlas/ja/read/validation-weno-critical/)

[Legendre基底・節点基底・質量行列](/numerical-methods-atlas/ja/read/basis-functions/)

[FRとDGの対応](/numerical-methods-atlas/ja/read/flux-reconstruction/)

[既存modal DGとFRの周期移流検証](/numerical-methods-atlas/ja/read/validation-sem-fr/)

[Runge–Kuttaの段・次数・SSP](/numerical-methods-atlas/ja/read/runge-kutta/)

[テスト問題と従来コードの条件](/numerical-methods-atlas/ja/read/benchmarks/)

## 公開範囲

数式による比較解説の追加です。既存の科学コード・固定入力・測定・公差・不変配布版は変更していません。本文の代数例は時間発展の数値検証ではありません。

## 文献

- Chi-Wang Shu (1997). Essentially Non-Oscillatory and Weighted Essentially Non-Oscillatory Schemes for Hyperbolic Conservation Laws. https://ntrs.nasa.gov/api/citations/19980007543/downloads/19980007543.pdf
- Bernardo Cockburn and Chi-Wang Shu (2001). Runge–Kutta Discontinuous Galerkin Methods for Convection-Dominated Problems. https://doi.org/10.1023/A:1012873910884
- H. T. Huynh (2014). On Formulations of Discontinuous Galerkin and Related Methods for Conservation Laws. https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf
- Bram van Leer (1979). Towards the ultimate conservative difference scheme. V. A second-order sequel to Godunov’s method. https://doi.org/10.1016/0021-9991(79)90145-1
- Rafael Borges, Monique Carmona, Bruno Costa and Wai Sun Don (2008). An improved weighted essentially non-oscillatory scheme for hyperbolic conservation laws. https://doi.org/10.1016/j.jcp.2007.11.038

<!-- method-explanations-markdown -->
## 式の補足と適用条件

### TVDを述べるときの流束・制限・CFL

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/#muscl)

一定速度a>0の線形移流、上流流束a(uᵢ+sᵢ/2)、前進Eulerを考えます。Δᵢ=uᵢ−uᵢ₋₁、C=aΔt/Δxとし、Sweby領域の制限が0≤sᵢ/Δᵢ≤2および0≤sᵢ₋₁/Δᵢ≤2を与える場合です。

$$
u_i^+=u_i-c_i\Delta_i,\qquad c_i=C\left(1+\frac{s_i}{2\Delta_i}-\frac{s_{i-1}}{2\Delta_i}\right),\qquad 0\le c_i\le2C\le1\quad(C\le1/2).
$$

$$
\Delta_i^+=(1-c_i)\Delta_i+c_{i-1}\Delta_{i-1}\quad\Longrightarrow\quad \sum_i|\Delta_i^+|\le\sum_i|\Delta_i|\quad\text{(periodic grid)}.
$$

Δᵢ=0なら対応する2つの制限勾配を0として元の更新式を使い、0/0は計算しません。SSP時間積分は許された前進Euler写像の凸結合としてこの十分条件を継承します。これは本文の制限関数章とも共通の十分条件で、任意の系・流束・MUSCL–Hancockに同じCFLを保証する定理ではありません。

### 重みの誤差から界面精度を読む

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/#weno)

滑らかな関数の正確なセル平均、一様格子を仮定します。3つの候補pₖは界面値u_fの3次近似、線形最適重みdₖの和は5次近似です。重みの和が1なら誤差を次のように分けられます。

$$
\sum_k\omega_k p_k-u_f=\left(\sum_kd_kp_k-u_f\right)+\sum_k(\omega_k-d_k)(p_k-u_f),\qquad \sum_k\omega_k=\sum_kd_k=1.
$$

$$
p_k-u_f=O(h^3),\quad \sum_kd_kp_k-u_f=O(h^5),\quad \omega_k-d_k=O(h^2)\quad\Longrightarrow\quad \sum_k\omega_kp_k-u_f=O(h^5).
$$

したがって、βₖ・τ・εと重みの式からωₖ−dₖの次数を調べます。臨界点とεのh依存で評価が変わるため、JSが必ず何次へ落ちる、Zが常に5次を回復すると一律には言えません。これは有限体積の界面再構成の十分条件で、流束差分や時間離散まで含む全体の5次精度の証明ではありません。

### 重みの誤差から界面精度を読む

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/#weno-weights)

滑らかな関数の正確なセル平均、一様格子を仮定します。3つの候補pₖは界面値u_fの3次近似、線形最適重みdₖの和は5次近似です。重みの和が1なら誤差を次のように分けられます。

$$
\sum_k\omega_k p_k-u_f=\left(\sum_kd_kp_k-u_f\right)+\sum_k(\omega_k-d_k)(p_k-u_f),\qquad \sum_k\omega_k=\sum_kd_k=1.
$$

$$
p_k-u_f=O(h^3),\quad \sum_kd_kp_k-u_f=O(h^5),\quad \omega_k-d_k=O(h^2)\quad\Longrightarrow\quad \sum_k\omega_kp_k-u_f=O(h^5).
$$

したがって、βₖ・τ・εと重みの式からωₖ−dₖの次数を調べます。臨界点とεのh依存で評価が変わるため、JSが必ず何次へ落ちる、Zが常に5次を回復すると一律には言えません。これは有限体積の界面再構成の十分条件で、流束差分や時間離散まで含む全体の5次精度の証明ではありません。

### 上流流束が散逸させる量

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/#dg)

周期境界の一定速度aの線形移流に限り、空間積分を厳密に評価する半離散DGを考えます。試験関数をu_hとし、各要素の部分積分と界面寄与を足すと、跳び[u_h]による散逸が残ります。

$$
\frac12\frac{d}{dt}\sum_K\int_K u_h^2\,dx=-\frac{|a|}{2}\sum_{\text{faces}}[u_h]^2\le0.
$$

これはL²エネルギーの安定性です。TVD、節点ごとの正値性、非線形系のエントロピー安定性、任意の時間刻みでの安定性は別の条件を要します。求積のaliasing、流束、制限と時間積分を指定してから一般化します。

<!-- /method-explanations-markdown -->
