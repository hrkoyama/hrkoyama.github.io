# 同じAx=bからThomas・Jacobi・Gauss–Seidel・SOR・マルチグリッドを比べる

同じAx=bからThomas・Jacobi・Gauss–Seidel・SOR・マルチグリッドを比べる

消去・古い値による更新・逐次更新・粗格子補正を、右辺を含む式から区別します。

同じAx=bから始め、更新と誤差を分ける

Dは対角、LとUはそれぞれ狭義の下・上三角部分で、Aの実際の符号を含めます。残差と解誤差を同じ量とは扱いません。ここで三重対角のbᵢを使う節だけは、bᵢが行列の対角係数、dᵢが右辺です。


$$
\begin{gathered}Ax=b,\quad A=D+L+U,\quad r_k=b-Ax_k,\quad e_k=x_*-x_k,\\Ae_k=r_k,\qquad D=\operatorname{diag}(a_{11},\ldots,a_{nn}).\end{gathered}
$$
分割A=M−NでMを容易に解けるように選ぶと、残差にMの逆作用を加える反復になります。未知の真の誤差を更新式へ代入すれば、反復行列T=I−M⁻¹Aが現れます。M⁻¹は式の記号であり、実装で逆行列を明示的に作る指示ではありません。


$$
\begin{gathered}A=M-N,\qquad Mx_{k+1}=Nx_k+b,\\x_{k+1}=x_k+M^{-1}r_k,\qquad e_{k+1}=(I-M^{-1}A)e_k.\end{gathered}
$$
Thomas法：行の消去から前進・後退の式を得る

三重対角系では、前の行だけを使って現在行の下側成分を消せます。初期行を保ち、第i行から前の消去済み行のmᵢ倍を引くと、下の更新です。


$$
a_i x_{i-1}+b_i x_i+c_i x_{i+1}=d_i\qquad(i=0,\ldots,n-1),\quad a_0=c_{n-1}=0.
$$

$$
\begin{gathered}\widetilde b_0=b_0,\quad\widetilde d_0=d_0,\\m_i=\frac{a_i}{\widetilde b_{i-1}},\quad\widetilde b_i=b_i-m_i c_{i-1},\\\widetilde d_i=d_i-m_i\widetilde d_{i-1}\qquad(i=1,\ldots,n-1).\end{gathered}
$$
上三角となった最後の行から逆向きに代入します。各行の仕事と必要な配列数は一定で、全体はO(n)です。消去途中または後退代入のピボットがゼロ・小さいと破綻します。対称正定値や狭義対角優位は安全に適用できる重要な条件ですが、一般の三重対角系にピボット選択なしの安全性を主張しません。


$$
x_{n-1}=\widetilde d_{n-1}/\widetilde b_{n-1},\qquad x_i=(\widetilde d_i-c_i x_{i+1})/\widetilde b_i.
$$
Jacobi反復：全成分で古い値を使う

M=Dを選びます。各成分の右辺は古い反復値だけなので同時に更新できます。対角がゼロならこの形は定義できず、非ゼロでも収束条件は別に必要です。


$$
\begin{gathered}Dx_{k+1}=b-(L+U)x_k,\\x_i^{k+1}=\frac{b_i-\sum_{j\ne i}a_{ij}x_j^k}{a_{ii}},\\T_J=-D^{-1}(L+U)=I-D^{-1}A.\end{gathered}
$$
狭義対角優位は収束の十分条件です。一方、SPDだけではJacobiの収束は保証されません。次の対称行列は、行和方向の固有値が5/2、成分和ゼロの部分空間では1/4で正ですが、Tの固有値−3/2が誤差を増幅します。これは表示行列の代数的な反例で、新しい計算実験ではありません。


$$
\begin{gathered}A=\begin{pmatrix}1&3/4&3/4\\3/4&1&3/4\\3/4&3/4&1\end{pmatrix},\\\lambda(A)=\{5/2,1/4,1/4\},\qquad\lambda(T_J)=\{-3/2,3/4,3/4\}.\end{gathered}
$$
Gauss–Seidel：計算済みの成分を直ちに使う

M=D+Lを選ぶと、1回の前進三角代入に相当します。j<iは新しい値、j>iは古い値です。未知数を並べ替えるとLとUが変わるので、結果の写像と収束速度も一般に変わります。


$$
\begin{gathered}(D+L)x_{k+1}=b-Ux_k,\\x_i^{k+1}=\frac{b_i-\sum_{j\lt i}a_{ij}x_j^{k+1}-\sum_{j\gt i}a_{ij}x_j^k}{a_{ii}},\\T_{\rm GS}=-(D+L)^{-1}U.\end{gathered}
$$
実SPD行列なら収束します。別の十分条件は、すべての行で成り立つ狭義対角優位です。Jacobiの並列更新を単に順番に実行するだけではなく、代入する反復時刻が異なる方法です。

SOR：Gauss–Seidelの補正を緩和する

各成分で得たGauss–Seidel候補と古い値を、重みωで組み合わせます。成分式をまとめると、右辺にはωbが必要です。ω=1でGauss–Seidelに戻ります。


$$
\begin{gathered}x_i^{k+1}=(1-\omega)x_i^k+\frac\omega{a_{ii}}\left(b_i-\sum_{j\lt i}a_{ij}x_j^{k+1}-\sum_{j\gt i}a_{ij}x_j^k\right),\\(D+\omega L)x_{k+1}=\big[(1-\omega)D-\omega U\big]x_k+\omega b.\end{gathered}
$$
SPDでは0<ω<2で収束しますが、その範囲だけで任意の行列の収束を保証できません。過緩和を大きくすれば常に速いわけでもありません。最適ωの特別なPoisson公式には格子・順序・演算子の仮定があり、一般問題へ流用しません。

赤黒Gauss–Seidel：同色に依存しないブロック更新

5点Poisson格子を(i+j)の偶奇で分けます。同色間に非対角の結合がないため、赤の全成分を古い黒から更新し、その赤を使って黒を更新できます。


$$
\begin{gathered}A=\begin{pmatrix}D_R&B\\C&D_B\end{pmatrix},\\x_R^{k+1}=D_R^{-1}(b_R-Bx_B^k),\\x_B^{k+1}=D_B^{-1}(b_B-Cx_R^{k+1}).\end{gathered}
$$
これは赤黒の順に並べたGauss–Seidelで、辞書順と同じ反復行列ではありません。9点ステンシルや非構造格子で同色の結合が残るなら、この対角ブロックの式をそのまま並列に使えません。多色化またはブロック内の求解が必要になります。

幾何マルチグリッド：残差から粗格子の誤差を補正する

単位正方形の零Dirichlet Poisson系を例にします。平滑化で減りにくい誤差を粗格子で表すため、未知の誤差の方程式Aₕeₕ=rₕを制限します。粗格子では解そのものではなく誤差を求め、補間して足します。


$$
(A_hu)_{ij}=\frac{4u_{ij}-u_{i-1,j}-u_{i+1,j}-u_{i,j-1}-u_{i,j+1}}{h^2},\qquad -\Delta u=f.
$$

$$
\begin{gathered}r_h=b_h-A_hx_h,\qquad A_h e_h=r_h,\\r_H=Rr_h,\qquad A_H e_H=r_H,\\x_h\leftarrow x_h+Pe_H.\end{gathered}
$$
既存の幾何Vサイクルは全重み付けと双線形補間を使います。次のコロンは対応する9要素の積の和です。補間の残る辺の式は座標を入れ替えた形です。


$$
r_{H,IJ}=\frac1{16}\left[\begin{array}{ccc}1&2&1\\2&4&2\\1&2&1\end{array}\right]\!:\!\left[r_{h,2I+\delta_i,2J+\delta_j}\right]_{\delta_i,\delta_j=-1}^{1},
$$

$$
\begin{gathered}(Pe_H)_{2I,2J}=e_{H,IJ},\\(Pe_H)_{2I+1,2J}=\tfrac12(e_{H,IJ}+e_{H,I+1,J}),\\(Pe_H)_{2I+1,2J+1}=\tfrac14(e_{H,IJ}+e_{H,I+1,J}+e_{H,I,J+1}+e_{H,I+1,J+1}).\end{gathered}
$$
前後の平滑化の間に粗格子補正を挟むと、2格子の誤差写像は次式になります。Vサイクルは粗格子の求解をさらに同じ処理で再帰化し、最粗格子を直接解きます。


$$
\begin{gathered}E_{\rm TG}=S_{\rm post}(I-PA_H^{-1}RA_h)S_{\rm pre},\\A_H^{\rm Galerkin}=RA_hP,\qquad R=\tfrac14P^T\quad\text{(2D bilinear/full weighting)}.\end{gathered}
$$
Galerkin粗演算子RAPと、粗格子で5点式を再離散化する演算子は一般には同じではありません。既存の基本幾何例は再離散化です。固定スイープと有界ステンシルなら1サイクルの仕事は幾何級数でO(N)ですが、任意の異方性・係数ジャンプに対する格子独立収束や全求解O(N)までは示しません。

判断する量：反復行列、真の残差、離散化誤差

有限次元の固定された定常反復では、すべての初期誤差がゼロへ向かうこととρ(T)<1が同値です。非正規なTでは途中でノルムが増えることがあり、ρだけから単調な履歴は結論できません。


$$
\rho(T)=\max_i|\lambda_i(T)|\lt1,\qquad e_k=T^ke_0.
$$
真の残差b−Axで停止を判断しても、解誤差には条件数が掛かります。b=0では相対残差を割らず絶対基準を別に用います。ここでの線形系を解く誤差と、連続PDEへの格子誤差は別です。公開済み比較の入力・停止基準・保存履歴は変更しません。


$$
\frac{\|x_k-x_*\|_2}{\|x_*\|_2}\le\kappa_2(A)\frac{\|b-Ax_k\|_2}{\|b\|_2}\qquad(A\text{ nonsingular},\ b\ne0).
$$
既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[拡散・境界条件と既存Poisson比較](/numerical-methods-atlas/ja/read/elliptic/) · [CG・GMRES・BiCGSTAB](/numerical-methods-atlas/ja/read/krylov-methods/) · [代数的な粗視化とSA-AMG](/numerical-methods-atlas/ja/read/amg/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- R. Barrett et al. (1994). Templates for the Solution of Linear Systems: stationary iterations and multigrid. https://netlib.org/templates/templates.html

<!-- method-explanations-markdown -->
## 式の補足と適用条件

### 狭義対角優位と、弱い条件の反例

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#gauss-seidel)

$$
|a_{ii}|>\sum_{j\ne i}|a_{ij}|\quad(i=1,\ldots,n).
$$

すべての行での狭義対角優位は十分条件です。等号を許す弱い対角優位だけでは、正則でも不十分です。次の代数的な反例は、誤差の符号を交互に変える固有値−1を持ちます。

$$
A=\begin{pmatrix}1&1\\-1&1\end{pmatrix},\quad\det A=2,\quad T_{\rm GS}=-(D+L)^{-1}U=\begin{pmatrix}0&-1\\0&-1\end{pmatrix},\quad\rho(T_{\rm GS})=1.
$$

一般の行列では、本文の反復行列に対するρ(T)<1で判断します。

[Netlib Templates §2.4](https://netlib.org/templates/templates.html) 定常反復の適用条件の節を確認。

<!-- /method-explanations-markdown -->
