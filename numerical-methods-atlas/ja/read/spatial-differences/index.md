# 同じ移流方程式から差分法を比べる：Taylor展開・風上性・LF・LW

同じ移流方程式から差分法を比べる：Taylor展開・風上性・LF・LW

定義、離散更新、増幅率の順に式を追い、精度・散逸・分散・上下限を別々に判断します。

出発点：同じ移流方程式とTaylor展開

定速のスカラー移流を一様周期格子で考えます。uⱼは点値、Cは符号を持つCourant数です。空間差分を比べるため、以下の完全離散の例には前進Eulerを組み合わせます。空間の「前進・後退」と時間の「陽・陰」は別の選択です。


$$
\begin{gathered}u_t+a u_x=0,\quad a\in\mathbb R,\quad x_j=jh,\quad t_n=n\Delta t,\\h>0,\quad\Delta t>0,\quad C=a\Delta t/h,\qquad u_j^n=\widehat u^{\,n}e^{ij\theta}.\end{gathered}
$$
滑らかな解を格子点の両側へ展開します。差を取ってhで割ると、どの微分が残り、誤差が何次で始まるかを直接読めます。不連続点でこのTaylor展開による次数を主張することはできません。


$$
\begin{gathered}u(x\pm h)=u\pm h u_x+\frac{h^2}{2}u_{xx}\pm\frac{h^3}{6}u_{xxx}+\frac{h^4}{24}u_{xxxx}+O(h^5).\end{gathered}
$$
空間前進差分：右側との差と伝播方向

右の値から中心の値を引きます。先頭誤差はhに比例し、正の符号の2階微分です。


$$
D_+u_j=\frac{u_{j+1}-u_j}{h}=u_x+\frac h2u_{xx}+\frac{h^2}{6}u_{xxx}+O(h^3).
$$
この差分を前進Eulerへ入れ、フーリエモードを代入します。全ての格子波数で倍率の絶対値が1以下となる範囲は−1≤C≤0です。aが正なら風下側なので増幅し、aが負ならこの前進差分が風上側になります。名称だけから常に不安定とは判断できません。


$$
\begin{gathered}u_j^{n+1}=u_j^n-C(u_{j+1}^n-u_j^n),\\G_+=1-C(e^{i\theta}-1),\\|G_+|^2=1+4C(1+C)\sin^2(\theta/2).\end{gathered}
$$
空間後退差分：左側との差

中心から左を引くと、2階微分の誤差項の符号が反転します。これも空間1次です。


$$
D_-u_j=\frac{u_j-u_{j-1}}{h}=u_x-\frac h2u_{xx}+\frac{h^2}{6}u_{xxx}+O(h^3).
$$
同じ時間積分での非増幅範囲は0≤C≤1です。正の速度では風上側ですが、負の速度でそのまま使うと風下側になります。後退という空間の名称は、未知の新時刻を解くことを意味しません。


$$
\begin{gathered}u_j^{n+1}=u_j^n-C(u_j^n-u_{j-1}^n),\\G_-=1-C(1-e^{-i\theta}),\\|G_-|^2=1-4C(1-C)\sin^2(\theta/2).\end{gathered}
$$
空間中心差分：対称な差と時間積分の影響

左右の展開を引くと偶数階の項が相殺され、微分の誤差はh²から始まります。半離散の周期演算子の固有値は純虚数です。したがって、その半離散モードは減衰しませんが、位相速度はa sinθ/θとなり厳密なaとは一般に異なります。


$$
\begin{gathered}D_0u_j=\frac{u_{j+1}-u_{j-1}}{2h}=u_x+\frac{h^2}{6}u_{xxx}+O(h^4),\\\dot u_j=-aD_0u_j,\qquad\lambda_h=-i\frac ah\sin\theta.\end{gathered}
$$
前進Eulerで時間も離散化すると、sinθがゼロでないモードを増幅します。空間2次精度と安定性は別です。θ=πの交互格子モードは差分がゼロになり、正しく輸送できません。別のRK法や拡散、境界を組み合わせた場合は、その全更新を調べます。


$$
G_{\rm FE+0}=1-iC\sin\theta,\qquad |G_{\rm FE+0}|^2=1+C^2\sin^2\theta.
$$
風上差分：符号で差分を選び、凸結合を読む

正の速度は左から、負の速度は右から情報を運びます。速度を正負の部分へ分ければ、両方向を一つの式で書けます。下の流束差は同じ半離散式になります。


$$
\begin{gathered}a^+=\max(a,0),\quad a^-=\min(a,0),\\\dot u_j=-a^+D_-u_j-a^-D_+u_j,\\\widehat F(u_L,u_R)=a^+u_L+a^-u_R.\end{gathered}
$$
前進Eulerを使うと、更新は3つの格子値の重み付き和です。|C|≤1なら係数は非負で和が1となり、スカラーの上下限を保つことを式から確かめられます。周期の全変動も増やしません。系や高次の再構成へはそのまま一般化できません。


$$
u_j^{n+1}=(1-|C|)u_j^n+\max(C,0)u_{j-1}^n+\max(-C,0)u_{j+1}^n.
$$
時間のTaylor項も含めて整理すると、固定したCourant数での先頭の人工粘性は次式です。滑らかな解に対する修正方程式の漸近式であり、衝撃波の誤差予測ではありません。|C|=1の厳密な1格子移動は特別な場合です。


$$
u_t+a u_x=\frac{|a|h}{2}(1-|C|)u_{xx}+O(h^2)\qquad(\Delta t=O(h)).
$$
Lax–Friedrichs：平均化を流束の粘性へ書き換える

古典的LFは、前進Eulerの中心値を左右の平均で置き換えます。この完全離散の更新を共有流束の差へ書き直すと、粘性の波速係数はh/Δtです。


$$
u_j^{n+1}=\frac{u_{j+1}^n+u_{j-1}^n}{2}-\frac C2(u_{j+1}^n-u_{j-1}^n).
$$

$$
\begin{gathered}\widehat F=\frac{a(u_L+u_R)}2-\frac\alpha2(u_R-u_L),\qquad\alpha=h/\Delta t,\\u_j^{n+1}=u_j^n-\frac{\Delta t}{h}(\widehat F_{j+1/2}-\widehat F_{j-1/2}).\end{gathered}
$$
モード代入から|C|≤1で非増幅となります。νは滑らかな解で、Δtをhに比例させたときの先頭の修正方程式の拡散係数です。θ=πではG=−1となり、全ての非定数モードを減衰させるわけではありません。Rusanovの局所最大波速やWENOの大域LF分離とは粘性係数と構成が異なります。


$$
\begin{gathered}G_{\rm LF}=\cos\theta-iC\sin\theta,\\|G_{\rm LF}|^2=1-(1-C^2)\sin^2\theta,\\\nu_{\rm num}=\frac{h^2}{2\Delta t}(1-C^2).\end{gathered}
$$
Lax–Wendroff：時間のTaylor項を空間微分へ変える

定数aのPDEをもう一度時間微分すると、2階時間微分を2階空間微分へ置き換えられます。ここで初めて2次の時間項が現れます。変係数や非線形流束では、この置換をそのまま使えません。


$$
\begin{gathered}u_t=-a u_x,\quad u_{tt}=a^2u_{xx},\\u(t+\Delta t)=u-a\Delta t\,u_x+\frac{a^2\Delta t^2}{2}u_{xx}+O(\Delta t^3).\end{gathered}
$$
1階微分に中心差分、2階微分に3点差分を入れると更新式が得られます。下の2行目は同じ式の係数を並べ直したものです。0<C<1では右側の係数が負なので、スカラーの凸結合ではなく、振動や上下限逸脱を排除できません。


$$
\begin{gathered}u_j^{n+1}=u_j^n-\frac C2(u_{j+1}^n-u_{j-1}^n)+\frac{C^2}{2}(u_{j+1}^n-2u_j^n+u_{j-1}^n),\\u_j^{n+1}=\frac{C(C+1)}2u_{j-1}^n+(1-C^2)u_j^n+\frac{C(C-1)}2u_{j+1}^n.\end{gathered}
$$
|C|≤1で線形周期問題の非増幅条件を満たしても、位相誤差と振幅誤差は一般に両方残ります。滑らかな低波数で先頭の誤差が分散的であることを、純粋に無散逸という意味へ読み替えません。境界・不連続・非線形保存則の保証は別に必要です。


$$
\begin{gathered}G_{\rm LW}=1-iC\sin\theta+C^2(\cos\theta-1),\\|G_{\rm LW}|^2=1-4C^2(1-C^2)\sin^4(\theta/2).\end{gathered}
$$
既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[安定性・CFLと散逸・分散](/numerical-methods-atlas/ja/read/stability/) · [保存的再構成と高次法](/numerical-methods-atlas/ja/read/dg-muscl-weno/) · [誤差と安定性の共通ガイド](/numerical-methods-atlas/ja/read/accuracy-stability/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- R. R. Rosales (2022). Notes: von Neumann Stability Analysis. https://math.mit.edu/classes/18.300/Notes/Notes_vNSA.pdf
