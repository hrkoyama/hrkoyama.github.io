# 拘束時間積分：DAE・SHAKE・RATTLE

拘束時間積分：DAE・SHAKE・RATTLE

代数拘束はODEの刻みを小さくするだけでは消えません。整合する初期値と、どの時刻・変数へ拘束を課すかを式で明示します。

DAE：微分変数と代数変数を同時に解く

g_zが可逆な半陽的index-1系を例に、後退Eulerの残差とNewton行列を書きます。高indexを同じ仮定で扱う説明ではありません。


$$
\dot x=f(t,x,z),\quad 0=g(t,x,z),\qquad G(X,Z)=\begin{pmatrix}X-x_n-hf(t_{n+1},X,Z)\\g(t_{n+1},X,Z)\end{pmatrix}=0.
$$

$$
\begin{pmatrix}I-hf_x&-hf_z\\g_x&g_z\end{pmatrix}\begin{pmatrix}\delta X\\\delta Z\end{pmatrix}=-G(X,Z).
$$
初期値にg=0を要し、初期微分も微分した拘束と整合させます。微分変数と代数変数の単位・残差尺度を分けます。g_zの特異化は局所消去の前提を壊し、非線形残差が小さくても離散化誤差は残ります。

SHAKE：位置Verletへ拘束力を加える

一定SPD質量M、ポテンシャルV、独立な位置拘束g(q)=0、G=g_qを考えます。λを新しい位置が拘束を満たすように選びます。


$$
q_{n+1}=2q_n-q_{n-1}-h^2M^{-1}[\nabla V(q_n)+G(q_n)^T\lambda_n],\qquad g(q_{n+1})=0.
$$

$$
p_n^c=M\frac{q_{n+1}-q_{n-1}}{2h},\qquad G(q_n)M^{-1}p_n^c\ne0\quad\text{in general}.
$$
拘束方程式の非線形解を局所的に選び、整合した開始位置対を与えます。中心速度は内部点だけに定まり、位置拘束の成立から接線速度拘束は導けません。有限公差での拘束残差と軌道誤差を分けます。

RATTLE：位置と接線運動量の両方を拘束する

SHAKEと同じ力を1刻みのkick–drift–kickへ書き直し、最後の運動量へ別の乗数μを加えます。初期値にもg(qₙ)=0、G(qₙ)M⁻¹pₙ=0を要求します。


$$
\begin{aligned}p_{n+1/2}&=p_n-\frac h2[\nabla V(q_n)+G(q_n)^T\lambda_n],\\q_{n+1}&=q_n+hM^{-1}p_{n+1/2},\qquad g(q_{n+1})=0,\\p_{n+1}&=p_{n+1/2}-\frac h2[\nabla V(q_{n+1})+G(q_{n+1})^T\mu_n],\\0&=G(q_{n+1})M^{-1}p_{n+1}.\end{aligned}
$$
λは位置、μは最終接線条件から決まります。GM⁻¹Gᵀが可逆で滑らかな拘束、十分小さい固定刻み、正確な拘束求解のもとで2次・時間対称・拘束多様体上のシンプレクティック性を議論できます。元エネルギーの厳密保存は別です。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[一般DAEとindexの注意](/numerical-methods-atlas/ja/read/dae/) · [拘束振り子の既存例](/numerical-methods-atlas/ja/read/validation-geometric-controls/) · [拘束のない正準写像](/numerical-methods-atlas/ja/read/symplectic/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- E. Hairer (2010). Geometric Numerical Integration, Lecture2. https://www.unige.ch/~hairer/poly_geoint/week2.pdf
