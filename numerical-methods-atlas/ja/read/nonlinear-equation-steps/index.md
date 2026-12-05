# 非線形方程式と最適化：線形化・受理・継続の式

非線形方程式と最適化：線形化・受理・継続の式

F(x)=0と目的関数の最小化を分け、探索方向だけでなく、内側の誤差とステップの受理条件まで追います。式中の逆行列は線形求解の記号です。

Newton法：Taylor展開から補正を解く

滑らかな正方系のJacobianをJとします。一次モデルを零にした方向を求め、残差ノルムの十分減少を満たすまでαを縮めます。下の残差版Armijo条件は既存の小規模Newton例の規約です。


$$
F(x+s)=F(x)+J(x)s+O(\|s\|^2),\qquad J_k s_k=-F_k,\qquad x_{k+1}=x_k+\alpha_k s_k.
$$

$$
\|F(x_k+\alpha_k s_k)\|_2\le(1-c\alpha_k)\|F_k\|_2,\quad 0\lt c\lt1,\quad \alpha_k\in\{1,\beta,\beta^2,\ldots\},\ 0\lt\beta\lt1.
$$
局所的に非特異なJ、十分近い初期値、十分正確な求解等が二次収束の前提です。線探索の失敗、定義域外、特異性、反復上限を収束と区別し、微小なステップだけで根としません。

Newton–Krylov：内側の線形残差を制御する

Newton補正をGMRES等で近似的に解きます。ηは線形方程式の未求解量を外側の残差と比較するforcing termです。明示的にJを組み立ててもNewton–Krylovです。


$$
J_k s_k=-F_k+\ell_k,\qquad \|\ell_k\|_2\le\eta_k\|F_k\|_2,\quad 0\le\eta_k\lt1.
$$

$$
J_kM^{-1}z_k\simeq-F_k,\quad s_k=M^{-1}z_k,\qquad F(x_k+s_k)=\ell_k+O(\|s_k\|^2).
$$
内側を過剰に解いても離散化誤差は消えません。ηの固定下限は漸近的な超一次収束の一般保証を与えません。外側で元のFを再評価し、前処理残差と混同しません。

JFNK：行列を作らずJvを作用させる

前の内側反復に必要なのはJそのものではなくJvです。ここでは中央差分と方向微分ADを示します。εはv方向へ進むスカラー幅で、零ベクトルはJ0=0として別処理します。


$$
J(x)v=\left.\frac{d}{d\epsilon}F(x+\epsilon v)\right|_{\epsilon=0}\simeq\frac{F(x+\epsilon v)-F(x-\epsilon v)}{2\epsilon}.
$$

$$
\|\delta(Jv)\|=O(\epsilon^2)+O(u_{\rm mach}/|\epsilon|)\quad\text{for fixed, scaled }x,v.
$$
小さ過ぎる差分幅は桁落ち、大き過ぎる幅は打切り誤差を増やします。ADも分岐・非滑らかさ・実装した演算の範囲に依存します。行列不要でもKrylov基底と前処理の記憶は必要です。既存Bratu例のη制御・中央差分・ADの実装範囲は元章に残します。

擬似弧長継続：折返し点でも拡大系を解く

F(x,λ)=0の曲線をz=(x,λ)で表し、正定値重みWで単位化した接線tを使います。予測点から、以前の接線に直交する超平面とF=0を同時に満たすよう補正します。


$$
[F_x\ F_\lambda]t=0,\quad t^TWt=1,\quad t_k^TWt_{k-1}>0,\qquad z_p=z_k+\Delta s\,t_k.
$$

$$
G(z)=\begin{pmatrix}F(z)\\t_k^TW(z-z_p)\end{pmatrix}=0,\qquad \begin{pmatrix}F_x&F_\lambda\\(Wt_k)_x^T&(Wt_k)_\lambda\end{pmatrix}\delta z=-G(z).
$$
単純foldではF_xが特異でも拡大行列が可逆になり得ます。分岐点・複数の零方向では追加条件が必要です。弧長は物理時間でなく、Wと刻み幅は追跡の尺度を決めます。

Dogleg：二次モデルと信頼半径で受理する

固定スケールSでr=SF、B=SJ、φ=||r||²/2とします。Newton方向と最急降下のCauchy点を結ぶ折線上で、半径Δの内部にあるステップを選びます。これは表示したEuclid球の定義です。


$$
m(p)=\tfrac12\|r+Bp\|_2^2,\quad g=B^Tr,\quad Bp_N=-r,\quad p_U=-\frac{g^Tg}{\|Bg\|_2^2}g.
$$

$$
p=\begin{cases}p_N,&\|p_N\|\le\Delta,\\-\Delta g/\|g\|,&\|p_U\|\ge\Delta,\\p_U+\theta(p_N-p_U),&\text{otherwise},\end{cases}\quad\|p_U+\theta(p_N-p_U)\|=\Delta,\quad0\lt\theta\lt1.
$$

$$
\rho=\frac{\phi(x)-\phi(x+p)}{m(0)-m(p)}\quad\text{when }m(0)-m(p)>0.
$$
小さいρなら棄却・半径縮小、十分良いρなら受理し必要に応じ半径を広げます。具体的な閾値は配布版の契約に従います。g=0でもF≠0の停留非根、特異なNewton系、予測減少0を処理します。定常なmerit最小値は根の証明ではありません。

勾配法・BFGS：残差の根とは異なる最小化

滑らかな目的関数jを最小化します。勾配方向は−g、BFGSでは正定値な逆Hessian近似Hから方向を作り、反復後の勾配差を使って更新します。


$$
p_k=-H_kg_k,\quad x_{k+1}=x_k+\alpha_kp_k,\quad s_k=x_{k+1}-x_k,\quad y_k=g_{k+1}-g_k,\quad \varrho_k=(y_k^Ts_k)^{-1}.
$$

$$
H_{k+1}=(I-\varrho_ks_ky_k^T)H_k(I-\varrho_ky_ks_k^T)+\varrho_ks_ks_k^T,\qquad H_{k+1}y_k=s_k.
$$

$$
j(x+\alpha p)\le j(x)+c_1\alpha g^Tp,\qquad |g(x+\alpha p)^Tp|\le c_2|g^Tp|,\quad 0\lt c_1\lt c_2\lt1.
$$
最後はstrong Wolfe条件です。下降方向では曲率条件がyᵀs>0を支え、Hの正定値性を保持します。曲率不良時は更新を棄却・減衰する規約が必要です。L-BFGSは少数の(s,y)対から同じ逆作用を再帰計算します。大域最小・識別可能性・統計的信頼性は勾配の小ささだけでは分かりません。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[疎線形・Newtonの実装範囲](/numerical-methods-atlas/ja/read/sparse-nonlinear/) · [継続とJFNKの固定例](/numerical-methods-atlas/ja/read/validation-bratu-continuation-jfnk/) · [受理と失敗の固定対照](/numerical-methods-atlas/ja/read/validation-globalization-controls/) · [観測感度と逆問題](/numerical-methods-atlas/ja/read/bratu-multi-inverse/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- Atilim Gunes Baydin, Barak A. Pearlmutter, Alexey Andreyevich Radul and Jeffrey Mark Siskind (2018). Automatic Differentiation in Machine Learning: a Survey. https://www.jmlr.org/papers/v18/17-468.html
- Larry Armijo (1966). Minimization of functions having Lipschitz continuous first partial derivatives. https://doi.org/10.2140/pjm.1966.16.1
- PETSc developers (2026). SNES nonlinear solvers: Newton, trust regions and termination. https://petsc.org/release/manual/snes/

<!-- method-explanations-markdown -->
## 式の補足と適用条件

### 折返しを通れる条件を境界行列で見る

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#pseudo-arclength-continuation)

F(x,λ)=0の正則な解曲線では、[Fₓ Fλ]の行階数がnです。Wを正定値の弧長計量、tを現在の接線、tₖを前の接線とすると、Newton境界行列はtₖᵀWt≠0の場合に可逆です。

$$
B=\begin{pmatrix}F_x&F_\lambda\\ t_k^TW\end{pmatrix},\qquad \ker[F_x\ F_\lambda]=\operatorname{span}\{t\},\qquad t_k^TWt\ne0.
$$

$$
F(x,\lambda)=x^2-\lambda:\quad (x,\lambda)=(0,0),\quad W=I,\quad t_k=t=(1,0)^T,\quad B=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.
$$

この折返しではFₓ=0でもBは可逆です。一方、分岐点で行階数が落ちる場合や、刻みが大きく接線がほぼ直交する場合に同じ保証はありません。

<!-- /method-explanations-markdown -->
