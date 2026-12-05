# 補間・求積・変換：係数と重みを作る式

補間・求積・変換：係数と重みを作る式

節点で一致すること、区間全体で近いこと、積分が正しいことは異なります。以下の代表構成では節点・境界条件・重みを明示し、打切りと丸め、誤差指標の限界を分けます。

三次スプライン：連続性から三重対角系を作る

x₀<…<xₙ、hᵢ=xᵢ₊₁−xᵢ、δᵢ=(yᵢ₊₁−yᵢ)/hᵢとします。節点二階微分Mᵢを未知数にすると、区間の両端補間と二階微分の線形補間から次の三次式になります。


$$
S_i(x)=\frac{M_i(x_{i+1}-x)^3+M_{i+1}(x-x_i)^3}{6h_i}+\left(y_i-\frac{M_i h_i^2}{6}\right)\frac{x_{i+1}-x}{h_i}+\left(y_{i+1}-\frac{M_{i+1}h_i^2}{6}\right)\frac{x-x_i}{h_i}.
$$

$$
h_{i-1}M_{i-1}+2(h_{i-1}+h_i)M_i+h_iM_{i+1}=6(\delta_i-\delta_{i-1})\quad(1\le i\lt n),\quad M_0=M_n=0.
$$
内部の一階微分連続性が三重対角系を与え、最後は自然境界です。clampedなら端点一階微分の2条件へ置き換えます。B-spline基底で同じ空間を表す配置行列法も元章にあります。C²連続性は単調性・非負性を保証せず、境界規約を変えると補間曲線も変わります。

PCHIP：形状を守る端点微分を選ぶ

hとδは前節と同じです。内部微分dᵢは、隣接割線が同符号のときだけ重み付き調和平均にし、それ以外は0とします。選んだ微分から三次Hermite式を評価します。


$$
d_i=\begin{cases}0,&\delta_{i-1}\delta_i\le0,\\\dfrac{w_1+w_2}{w_1/\delta_{i-1}+w_2/\delta_i},&\delta_{i-1}\delta_i>0,\end{cases}\quad w_1=2h_i+h_{i-1},\quad w_2=h_i+2h_{i-1}.
$$

$$
\begin{aligned}s&=(x-x_i)/h_i,\\S_i&=(2s^3-3s^2+1)y_i+(s^3-2s^2+s)h_id_i+(-2s^3+3s^2)y_{i+1}+(s^3-s^2)h_id_{i+1}.\end{aligned}
$$

$$
\widetilde d_0=\frac{(2h_0+h_1)\delta_0-h_0\delta_1}{h_0+h_1},\quad d_0=\begin{cases}0,&\widetilde d_0\delta_0\le0,\\3\delta_0,&\delta_0\delta_1\lt0,\ |\widetilde d_0|>3|\delta_0|,\\\widetilde d_0,&\text{otherwise}.\end{cases}
$$
右端は反転した添字で同様に制限し、2点なら両微分を割線にします。単調なデータ区間の形状を保つC¹補間で、一般にC²ではありません。領域外の外挿、ノイズの平滑化、任意データに対する最良近似は別です。

Chebyshev：cos変換からClenshaw評価へ

Lobatto点xⱼ=cos(jπ/n)で標本化します。二重プライムは和の両端を半分にする記号です。係数の端の1/2を評価時まで一貫して扱います。


$$
c_k=\frac2n\sum_{j=0}^{n}{}^{\prime\prime}f(x_j)\cos(kj\pi/n),\quad a_0=c_0/2,\quad a_n=c_n/2,\quad a_k=c_k\ (0\lt k\lt n).
$$

$$
b_{n+1}=b_{n+2}=0,\quad b_k=a_k+2xb_{k+1}-b_{k+2}\ (k=n,\ldots,1),\quad p_n(x)=a_0+xb_1-b_2.
$$
Tₖ(cosθ)=cos(kθ)と離散直交性から係数を得ます。Clenshawは三項漸化式の逆向き評価です。標本間の狭い構造やGibbs振動は係数計算だけでは解決せず、格子外点での誤差も確認します。

Haar例で追うMallat変換：和差と逆変換

長さ2^Jの実数列をa⁰とし、各段で隣接2成分を和差へ変換します。この節は最小のHaar構成で、長いフィルターすべての公式ではありません。


$$
a^{\ell+1}_k=(a^\ell_{2k}+a^\ell_{2k+1})/\sqrt2,\quad d^{\ell+1}_k=(a^\ell_{2k}-a^\ell_{2k+1})/\sqrt2.
$$

$$
a^\ell_{2k}=(a^{\ell+1}_k+d^{\ell+1}_k)/\sqrt2,\quad a^\ell_{2k+1}=(a^{\ell+1}_k-d^{\ell+1}_k)/\sqrt2.
$$

$$
\|a^0\|_2^2=\|a^J\|_2^2+\sum_{\ell=1}^J\|d^\ell\|_2^2,\qquad\|a^0-\widetilde a^0\|_2^2=\sum_{\text{discarded details}}|d|^2.
$$
2×2の変換行列が直交なので、再帰後も正規直交性と表示誤差恒等式を持ちます。奇数長のpaddingや一般の対称境界拡張では正方直交変換とは限りません。元の追加配布の17点と32点はこの点を区別しています。

Gauss–Legendre：Jacobi行列から節点・重みを得る

重み1の区間[−1,1]のn点則です。正規直交Legendreの漸化係数を対称三重対角行列Jへ並べ、単位固有ベクトルvⱼから重みを得ます。


$$
J_{kk}=0,\quad J_{k,k+1}=J_{k+1,k}=\frac{k}{\sqrt{4k^2-1}}\ (1\le k\lt n),\quad Jv_j=x_jv_j,\quad\omega_j=2(v_j)_1^2.
$$

$$
\int_a^b f(x)dx\simeq\frac{b-a}{2}\sum_{j=1}^n\omega_j f\!\left(\frac{a+b}{2}+\frac{b-a}{2}x_j\right).
$$
正の重みで次数2n−1まで厳密です。求積点を増やすことと区間分割は別の精度調整です。非滑らかさ・強い振動・未解像のピークでは滑らかな誤差公式の前提を再確認し、相殺の強い積分には絶対誤差も使います。

Gauss–Kronrod：節点を共有して誤差指標を作る

既存G7の7点をK15の15点に含めますが、共有点でも重みは一般に異なります。対称な節点・重みで下のモーメントを満たすのが、重み1のG7/K15構成です。


$$
G_7f=\sum_{i=1}^7w_i f(x_i),\quad P_7(x_i)=0,\quad w_i=\frac{2}{(1-x_i^2)[P_7\prime(x_i)]^2},\qquad K_{15}f=\sum_{j=1}^{15}v_j f(\xi_j).
$$

$$
\{x_i\}\subset\{\xi_j\},\quad\sum_{j=1}^{15}v_j\xi_j^r=\begin{cases}2/(r+1),&r\text{ even},\\0,&r\text{ odd},\end{cases}\quad r=0,\ldots,23.
$$

$$
Q=\sum_{K\in\mathcal P}K_{15,K}f,\quad E_{\rm ind}=\sum_{K\in\mathcal P}|K_{15,K}f-G_{7,K}f|,\quad E_{\rm ind}\le\max(\mathrm{atol},\mathrm{rtol}|Q|).
$$
区間を写像し、指標が大きい区間を二分して和を更新します。表示は基本的な差の指標で、QUADPACK等の追加尺度・丸め処理まで同じとはしません。両則の差は誤差上界ではなく、両方が同じピークを見落とせます。分割・評価上限や丸め停滞を失敗として残します。

tanh–sinh：二重指数変換後に台形則を使う

まず[−1,1]を考え、実直線のtから端点へ密集する写像を使います。求積の重みには必ずJacobianを掛けます。


$$
x(t)=\tanh\!\left(\frac\pi2\sinh t\right),\quad x\prime(t)=\frac{(\pi/2)\cosh t}{\cosh^2((\pi/2)\sinh t)},\quad\int_{-1}^1 f(x)dx=\int_{-\infty}^{\infty}f(x(t))x\prime(t)dt.
$$

$$
Q_{h,N}=h\sum_{k=-N}^{N}f(x(kh))x\prime(kh).
$$
hを細かくする離散化と、Nhを広げる尾部打切りを分けます。端点特異性が積分可能でも浮動小数点ではx=±1への丸めと0×∞を避ける評価が必要です。内点特異性や振動の解像は別に確認し、単なるQの差を厳密上界とはしません。

Smolyak：全テンソル積を差分階層の和へ変える

1次元則Uᵢ、U₀=0、階層差Δᵢを使います。q≥d、各iⱼ≥1の規約で、和の上限が次元を含むことを明示します。


$$
\Delta_i=U_i-U_{i-1},\qquad A(q,d)=\sum_{i_1+\cdots+i_d\le q}\Delta_{i_1}\otimes\cdots\otimes\Delta_{i_d}.
$$

$$
A(q,d)=\sum_{q-d+1\le|i|\le q}(-1)^{q-|i|}\binom{d-1}{q-|i|}\,U_{i_1}\otimes\cdots\otimes U_{i_d},
$$

$$
A(3,2)=U_1\otimes U_2+U_2\otimes U_1-U_1\otimes U_1.
$$
差を展開して同じテンソル積をまとめると2つの表示は一致します。入れ子節点なら共有評価を再利用し、同一点の符号付き重みを合算します。必要なのは混合方向の滑らかさ等で、次元の呪いを任意の関数から消す保証はありません。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[B-spline基底と条件](/numerical-methods-atlas/ja/read/splines/) · [補間・Haarの固定対照](/numerical-methods-atlas/ja/read/validation-approximation-controls/) · [G7/K15・DE・Smolyakの固定対照](/numerical-methods-atlas/ja/read/validation-quadrature-controls/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- F. W. J. Olver and A. B. Olde Daalhuis and D. W. Lozier and B. I. Schneider and R. F. Boisvert and C. W. Clark and B. R. Miller and B. V. Saunders and H. S. Cohl and M. A. McClain (eds.) (2010). NIST Digital Library of Mathematical Functions. https://dlmf.nist.gov/
- Carl de Boor (1972). On calculating with B-splines. https://doi.org/10.1016/0021-9045(72)90080-9
- SciPy developers (2026). PchipInterpolator: weighted harmonic slopes and shape conditions. https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.PchipInterpolator.html
- Sandia National Laboratories / Dakota developers (2026). Stochastic Expansion Methods: Smolyak hierarchical and combination rules. https://snl-dakota.github.io/docs/6.17.0/users/usingdakota/theory/stochastic.html

<!-- method-explanations-markdown -->
## 式の補足と適用条件

### 幾何収束には解析接続の条件がある

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#chebyshev)

次数nのLobatto補間を考えます。fが焦点±1のBernstein楕円Eρ（ρ>1）の近傍まで解析的に続き、その閉領域で|f|≤Mなら、次の一様誤差評価が使えます。

$$
E_\rho:\quad z=\tfrac12(w+w^{-1}),\ |w|=\rho,\qquad\|f-p_n\|_\infty\le\frac{4M\rho^{-n}}{\rho-1}.
$$

近い複素特異点は使えるρを小さくします。無限回微分可能でも、この解析性がなければ幾何収束を自動では主張できません。節点で捉えられない細いピークと、丸めによる停滞も別に考えます。

[Chebfun Guide §4.5, Theorem 3](https://www.chebfun.org/docs/guide/guide04.html) 解析関数の補間誤差評価を確認。

### どの仮定で評価回数を減らせるか

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#smolyak-sparse-grid)

本文と同じ|i|≤qの階層和を使います。完全なテンソル階層展開が絶対収束し、混合方向の各増分が次のように減ると仮定します。これは任意の高次元関数に成り立つ仮定ではありません。

$$
\left|(\Delta_{i_1}\otimes\cdots\otimes\Delta_{i_d})f\right|\le C2^{-r|i|},\quad r>0,\qquad |If-A(q,d)f|\le C\sum_{s>q}\binom{s-1}{d-1}2^{-rs}=O(q^{d-1}2^{-rq}).
$$

Ifは完全な積分則の極限です。1次元レベルiの節点数がO(2ⁱ)なら、この打切り和の評価回数の上界はO(2^q q^(d−1))です。入れ子性で評価を共有できますが、混合正則性を欠く関数の誤差や大きな次元定数は消えません。符号付き重みなので、正の関数から正の近似積分が得られる保証もありません。

<!-- /method-explanations-markdown -->
