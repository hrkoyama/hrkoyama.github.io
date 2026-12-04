# 同じODEからEuler・Runge–Kutta・陰的中点の式を追う

同じODEからEuler・Runge–Kutta・陰的中点の式を追う

段数や増幅係数の一覧に加え、実際にどの時刻・状態で右辺を評価するかを式で比較します。

共通のODEから、評価点と重みを追う

以下のhは時間刻みです。PDEでは空間離散化と境界処理を含む右辺fを先に定めます。滑らかな解のTaylor展開と段階式を照合すると次数条件が得られます。段階Yᵢは途中時刻の厳密解そのものとは限りません。


$$
\dot y=f(t,y),\qquad t_{n+1}=t_n+h,\quad h>0,\qquad z=h\lambda\ \text{for }\dot y=\lambda y.
$$

$$
y(t+h)=y+h f+\frac{h^2}{2}(f_t+f_yf)+O(h^3).
$$

$$
\begin{gathered}Y_i=y_n+h\sum_{j\lt i}a_{ij}k_j,\quad k_i=f(t_n+c_i h,Y_i),\\y_{n+1}=y_n+h\sum_i b_i k_i,\qquad c=A\boldsymbol1.\end{gathered}
$$
陽的RKではAは狭義下三角です。下の条件は順に1次、2次、3次の条件で、⊙は成分ごとの積です。線形試験式で指数関数の多項式を再現するだけでは、非線形の全次数条件を確認したことになりません。Heun・陽的中点・Ralstonの2段係数族は既存のRK解説で導いています。


$$
\begin{gathered}b^T\boldsymbol1=1,\qquad b^Tc=\tfrac12,\\b^T(c\odot c)=\tfrac13,\qquad b^TAc=\tfrac16.\end{gathered}
$$
前進Euler：古い点の接線で進む

Taylor展開の1次項だけを残し、古い時刻の右辺を1回評価します。滑らかな問題で局所誤差はO(h²)、固定区間の大域誤差は安定性などの仮定のもとでO(h)です。


$$
y_{n+1}=y_n+h f(t_n,y_n),\qquad R_{\rm FE}(z)=1+z.
$$
線形試験式では実軸の−1を中心とする半径1の円盤が絶対安定領域です。負の実固有値ではh|λ|≤2ですが、無減衰の純虚数モードには非零の非増幅刻みがありません。この条件を任意の非線形PDEのCFLへそのまま移しません。


$$
|1+z|\le1,\qquad |R_{\rm FE}(i\omega h)|^2=1+\omega^2h^2.
$$
後退Euler：新しい点の右辺を含む方程式を解く

右辺を新しい時刻・状態で評価すると、未知のYを含む方程式になります。下のNewton補正式はその解き方の一例であり、非線形問題で常に収束する保証ではありません。


$$
G(Y)=Y-y_n-h f(t_n+h,Y)=0,\qquad y_{n+1}=Y.
$$

$$
\begin{gathered}[I-h f_y(t_n+h,Y^{(k)})]\,\delta^{(k)}=-G(Y^{(k)}),\\Y^{(k+1)}=Y^{(k)}+\delta^{(k)},\qquad R_{\rm BE}(z)=\frac1{1-z}.\end{gathered}
$$
線形試験式で左半平面を含むA安定性を持ち、zが負の大きな値へ向かうとRは0となるためL安定です。次数は1です。段階求解の残差、真の時間誤差、非線形の許容状態は別に判断します。公開の振動子ノートは閉形式のRを使う線形例です。

Kutta RK3：3つの評価点と負の段階係数

中間点の傾きを使い、最後の段階は古い傾きを引き、2番目の傾きを2倍加えます。重み(1,4,1)/6と段階の組が3次条件を満たします。負の段階係数があるため、これをSSPRK(3,3)の凸結合と同一視できません。


$$
\begin{gathered}k_1=f(t_n,y_n),\\k_2=f(t_n+h/2,y_n+hk_1/2),\\k_3=f(t_n+h,y_n-hk_1+2hk_2),\\y_{n+1}=y_n+\frac h6(k_1+4k_2+k_3).\end{gathered}
$$
Kutta RK3とSSPRK(3,3)はスカラー線形のR(z)を共有しますが、非線形の内部状態とSSP保証は異なります。右辺の非有限値や問題の許容領域を外れる段階にも注意が必要です。

SSPRK(3,3)：前進Euler更新の凸結合

各角括弧は前進Eulerの1ステップです。非負で和が1の係数で組み合わせるため、前進Eulerの凸安定性をh≤h_FEで継承します。非自律系では第3評価の時刻はtₙ+h/2へ戻ります。


$$
\begin{gathered}Y_1=y_n+h f(t_n,y_n),\\Y_2=\tfrac34y_n+\tfrac14[Y_1+h f(t_n+h,Y_1)],\\y_{n+1}=\tfrac13y_n+\tfrac23[Y_2+h f(t_n+h/2,Y_2)].\end{gathered}
$$
3段3次で、SSP係数は1です。安定な空間演算子・許容刻み・必要な段階の境界と制限処理が前提であり、SSPという名称だけで任意の空間離散化をTVDや正値にするものではありません。

SSPRK(4,3)：半刻みのEuler構成要素を使う

最初の2段と最終段はh/2のEuler更新です。第3段も、古い値とh/2のEuler更新の凸結合に書けます。そのため同じ前進Eulerの条件に対する許容刻みは2h_FEです。


$$
\begin{gathered}Y_1=y_n+\tfrac h2 f(t_n,y_n),\\Y_2=Y_1+\tfrac h2 f(t_n+h/2,Y_1),\\Y_3=\tfrac23y_n+\tfrac13Y_2+\tfrac h6f(t_n+h,Y_2),\\y_{n+1}=Y_3+\tfrac h2 f(t_n+h/2,Y_3).\end{gathered}
$$
段階評価時刻は(0,1/2,1,1/2)hです。4回の右辺評価を使いますが時間3次で、Rにはz⁴/48が加わります。2倍の許容刻みは、全ての実装で2倍の速度になるという意味ではありません。

古典的RK4：4段と4次条件

2つの中間点の傾きを別々の予測状態で評価します。評価時刻が同じでも第2段と第3段の状態は違います。1、2、2、1の重みだけでなく、これらの段階も方法の定義です。


$$
\begin{gathered}k_1=f(t_n,y_n),\qquad k_2=f(t_n+h/2,y_n+hk_1/2),\\k_3=f(t_n+h/2,y_n+hk_2/2),\quad k_4=f(t_n+h,y_n+hk_3),\\y_{n+1}=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4).\end{gathered}
$$
4次には先に示した1〜3次条件に加え、次の4条件が必要です。古典的RK4はこれらを満たします。滑らかな解での4次精度、スカラー絶対安定領域、一般の非線形SSP係数0は別の性質です。


$$
\begin{gathered}b^T(c\odot c\odot c)=\tfrac14,\quad b^T A(c\odot c)=\tfrac1{12},\\b^T\operatorname{diag}(c)Ac=\tfrac18,\qquad b^TA^2c=\tfrac1{24}.\end{gathered}
$$
SSPRK(5,4)：丸めた公刊係数と増分表示

ここだけは自律系L(y)で書きます。非自律系は時刻を状態へ加えた下の系に同じ式を適用するか、Butcher表のc=A1で評価します。著者総説§3.1の5段4次法を、公開コードと同じくyₙからの増分で表します。


$$
\frac d{dt}\begin{pmatrix}t\\y\end{pmatrix}=\begin{pmatrix}1\\f(t,y)\end{pmatrix}.
$$

$$
\begin{aligned}Y_1={}&y_n+0.391752226571890h L(y_n),\\Y_2={}&y_n+0.555629506348765(Y_1-y_n)\\&+0.368410593050371h L(Y_1),\\Y_3={}&y_n+0.379898148511597(Y_2-y_n)\\&+0.251891774271694h L(Y_2).\end{aligned}
$$

$$
\begin{aligned}Y_4={}&y_n+0.821920045606868(Y_3-y_n)\\&+0.544974750228521h L(Y_3),\\y_{n+1}={}&y_n+0.517231671970585(Y_2-y_n)\\&+0.096059710526147(Y_3-y_n)\\&+0.386708617503269(Y_4-y_n)\\&+0.063692468666290h L(Y_3)\\&+0.226007483236906h L(Y_4).\end{aligned}
$$
小数は参照した資料の桁であり、厳密な有理係数ではありません。理論法の4次条件と有限桁表現の検査を区別します。増分表示は、丸めたアフィン重みの和のずれを定数状態へ加えないための規約です。公開コードはこの形をButcher表へ変換し、保守的なSSP係数1.508を記録します。係数、公差、テストは変更しません。

陰的中点則：端点の平均状態で評価する

古い値から予測した陽的中点とは異なり、未知の端点Yとの平均で右辺を評価します。式を満たすまで解くことが必要です。NewtonのJacobianはI−(h/2)fᵧになります。


$$
Y-y_n-h f\!\left(t_n+\frac h2,\frac{y_n+Y}{2}\right)=0,\qquad y_{n+1}=Y.
$$
2次・A安定で、線形の純虚数モードの振幅は保ちます。ただし位相は一般に厳密ではなく、硬い負実モードではRが−1へ近づくためL安定ではありません。Hamilton系でのシンプレクティック性と、任意のエネルギーの厳密保存も区別します。


$$
R_{\rm IM}(z)=\frac{1+z/2}{1-z/2},\qquad |R_{\rm IM}(i\omega h)|=1,\quad\lim_{z\to-\infty}R_{\rm IM}(z)=-1.
$$
比較の条件：線形安定性、凸性、段階の時刻

線形試験式へ段階を代入して消去するとRを得ます。|R|≤1はそのスカラー問題の非増幅条件で、非正規行列の一時的増大や非線形の許容状態まで決めません。


$$
R(z)=1+z b^T(I-zA)^{-1}\boldsymbol1,\qquad R_{\rm RK4}(z)=1+z+\frac{z^2}2+\frac{z^3}6+\frac{z^4}{24}.
$$
凸汎関数Φについて前進Eulerの性質を仮定し、各段をその凸結合へ書けばSSP条件が得られます。α=β=0の項は省略し、βが正ならαも正とします。比の最小値ではβ=0を除きます。ここでの係数は表示した分解に対する十分条件です。CFLの絶対値は空間演算子から決まり、次数・段数とは別です。


$$
\begin{gathered}\Phi(y+\tau L(y))\le\Phi(y)\quad(0\le\tau\le h_{\rm FE}),\\Y_i=\sum_{j:\alpha_{ij}>0}\alpha_{ij}\left[Y_j+h\frac{\beta_{ij}}{\alpha_{ij}}L(Y_j)\right],\\\alpha_{ij}\ge0,\quad\sum_{j:\alpha_{ij}>0}\alpha_{ij}=1,\quad\beta_{ij}\ge0,\quad\alpha_{ij}=0\Longrightarrow\beta_{ij}=0,\\h\le C_{\rm SSP}h_{\rm FE},\qquad C_{\rm SSP}=\min_{\beta_{ij}>0}\frac{\alpha_{ij}}{\beta_{ij}}.\end{gathered}
$$
既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[Heun・陽的中点・Ralstonの係数族](/numerical-methods-atlas/ja/read/runge-kutta/) · [BDF2・SDIRK2・IMEXと適応刻み](/numerical-methods-atlas/ja/read/stiff-integration/) · [Hamilton系の分割合成](/numerical-methods-atlas/ja/read/symplectic/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- S. Gottlieb, D. I. Ketcheson and C.-W. Shu (2008). High Order Strong Stability Preserving Time Discretizations: author preprint. https://www.davidketcheson.info/assets/papers/sspreview.pdf
- D. I. Ketcheson (2026). Numipedia: Classical RK4. https://ketch.github.io/numipedia/methods/RK44.html
- Gkeyll developers (2026). Strong-stability preserving Runge–Kutta time-steppers. https://gkeyll.readthedocs.io/en/latest/dev/ssp-rk.html
