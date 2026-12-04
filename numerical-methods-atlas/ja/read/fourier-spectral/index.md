# Fourier法：DFT・スペクトル微分・線形時間発展

Fourier法：DFT・スペクトル微分・線形時間発展

周期格子の点値をFourier係数に変換し、微分を波数ごとの掛け算へ移します。線形移流・拡散では各モードの時間発展も式で解けます。有限体積のセル平均、FFTという計算アルゴリズム、時間積分器を区別して説明します。

式へ進む：[周期格子とDFTの規約](#periodic-grid) · [Fourier微分：係数にikを掛ける](#fourier-differentiation) · [移流・拡散：各モードの時間発展](#linear-evolution) · [一つの正弦波で式を確かめる](#single-mode) · [偶数格子・Nyquistモード・aliasing](#nyquist-aliasing) · [既存の説明・コードへ](#existing-reading)

周期格子とDFTの規約

長さLの周期区間[0,L)にx_j=jL/Nを置きます。まずN=2M+1を奇数とし、端点x=Lは重ねて保存しません。u_jは点値です。波数κ_kは長さの逆数の単位を持ちます。以下の1/Nは順変換へ入れる規約です。


$$
\kappa_k=\frac{2\pi k}{L},\quad \widehat u_k=\frac1N\sum_{j=0}^{N-1}u_j e^{-2\pi i k j/N},\quad u_N(x)=\sum_{k=-M}^{M}\widehat u_k e^{i\kappa_kx},\quad u_N(x_j)=u_j.
$$
FFTはこの離散Fourier変換と逆変換を通常O(N log N)で計算するアルゴリズムです。FFTを呼ぶことだけでは微分法や時間積分法は決まりません。

Fourier微分：係数にikを掛ける

三角補間多項式u_Nを微分して格子へ戻します。q階微分では各係数へ(iκ_k)^qを掛けます。1階ではiκ_k、2階では−κ_k²です。実数データの係数は共役対称で、対応する非Nyquistモードを組にすれば実数の微分が得られます。


$$
(D^{(q)}u)_j=\sum_{k=-M}^{M}(i\kappa_k)^q\widehat u_k e^{2\pi i k j/N},\qquad \widehat{D u}_k=i\kappa_k\widehat u_k,\quad \widehat{D^2u}_k=-\kappa_k^2\widehat u_k.
$$
周期的で滑らかな解では高い収束速度が期待できますが、差分のような固定次数の近傍ステンシルではありません。不連続や周期接続の不整合があればGibbs現象と遅い係数減衰が現れます。

移流・拡散：各モードの時間発展

定数係数の線形移流拡散を代入すると、空間の連立系が波数ごとの独立な常微分方程式になります。ν≥0とします。その式を厳密に積分すれば、各係数を位相回転と減衰の指数因子で進められます。


$$
\partial_tu+a\partial_xu=\nu\partial_{xx}u\quad\Longrightarrow\quad \frac{d\widehat u_k}{dt}=(-ia\kappa_k-\nu\kappa_k^2)\widehat u_k.
$$

$$
\widehat u_k(t+\Delta t)=e^{(-ia\kappa_k-\nu\kappa_k^2)\Delta t}\widehat u_k(t).
$$
ν=0は純移流、a=0は純拡散です。ここで厳密なのは解像されたモードの、この線形・定係数の時間積分です。標本化誤差や丸め誤差が消えるわけではなく、非線形方程式全体が厳密に解けるという主張でもありません。

別の時間積分器を使うなら安定性を改めて調べます。例えば移流を前進Eulerで進めると非零波数の増幅率の絶対値が1を超えます。スペクトル微分を使っただけで陽的時間積分が無条件に安定になることはありません。


$$
G_{\rm FE}=1-ia\kappa_k\Delta t,\qquad |G_{\rm FE}|^2=1+(a\kappa_k\Delta t)^2>1\quad(a\kappa_k\ne0,\ \Delta t>0).
$$
一つの正弦波で式を確かめる

整数1≤m≤M、κ=2πm/Lの正弦波なら、微分と時間発展を次の式で直接追えます。これは解析式の代入による確認で、新たな格子収束試験や計算結果ではありません。


$$
u(x,0)=\sin(\kappa x),\quad \partial_xu(x,0)=\kappa\cos(\kappa x),\quad u(x,t)=e^{-\nu\kappa^2t}\sin\!\left(\kappa(x-at)\right).
$$
偶数格子・Nyquistモード・aliasing

偶数Nでは最高周波数N/2の正負が格子上で区別できません。実数の1階微分はNyquistの余弦成分の格子上の微分を0とする規約が使われます。既存fourier_derivativeは奇数階のNyquist乗数を0にし、2階では−κ²を使います。そのため、このモードでは「1階微分を2回」と「直接の2階微分」は一致しません。

既存spectral_advectionも偶数格子のNyquist移流乗数を0とし、その係数を固定します。上の奇数Nでの全モードの位相式を、Nyquist規約を無視して偶数格子へ広げないようにします。


$$
e^{2\pi i(k+\ell N)j/N}=e^{2\pi i k j/N},\qquad \ell\in\mathbb Z.
$$
標本上で同じになる波数があるため、未解像の振動は低い波数へ折り返します。非線形積は新しい高波数を作るので、例えば2/3切断や3/2パディングなどのdealiasingの選択が必要です。この解説は既存の線形Fourier例に非線形積やdealiasingを追加したものではありません。

既存の説明・コードへ

境界条件と散逸・分散は安定性の章、有限体積の保存則との比較はDG・MUSCL・WENOの章へ進めます。非周期区間のChebyshev近似や粒子格子PoissonでのFFT利用とは、基底・境界・方程式を区別して読みます。

[CFL / stability](/numerical-methods-atlas/ja/read/stability/) · [DG / MUSCL / WENO](/numerical-methods-atlas/ja/read/dg-muscl-weno/) · [advection.py](/code/numerical-methods-atlas/2026-11-21/numart/advection.py)

## 公開範囲

数式解説と導線の追加です。既存の科学コード・固定入力・参照・数値公差・不変配布版を保持しています。本文の代数的・解析的な例を、新しい数値追試とは扱いません。

## 文献

- Lloyd N. Trefethen (1996). Finite Difference and Spectral Methods for Ordinary and Partial Differential Equations, Chapter 7: Fourier spectral methods. https://people.maths.ox.ac.uk/trefethen/7all.pdf
