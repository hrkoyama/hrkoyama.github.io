# 硬いODEと適応刻み：段階式・誤差・棄却

硬いODEと適応刻み：段階式・誤差・棄却

y′=f(t,y)から陰的な段階式と誤差推定を区別します。安定であること、非線形方程式を解けたこと、時間精度が足りることは別です。

BDF2：3時刻の微分近似を使う

等間隔hの2次後退微分です。新しい値の非線形方程式をNewton法等で解きます。係数は不等間隔のまま使えません。


$$
\dot y(t_{n+1})=\frac{3y_{n+1}-4y_n+y_{n-1}}{2h}+O(h^2),\quad 3Y-4y_n+y_{n-1}-2hf(t_{n+1},Y)=0.
$$

$$
[3I-2hJ_f(t_{n+1},Y)]\delta=-[3Y-4y_n+y_{n-1}-2hf(t_{n+1},Y)],\quad Y\leftarrow Y+\delta.
$$

$$
y\prime=\lambda y:\quad (3-2z)\xi^2-4\xi+1=0,\quad z=h\lambda.
$$
初回は後退Euler等で開始します。z=0の根1と1/3が整合モードと減衰する寄生モードです。A安定性は剛性域で常に一様2次の精度を意味せず、開始誤差と求解誤差を区別します。

SDIRK2：同じ対角係数の2段を解く

γ=1−1/√2のAlexander型を選びます。各段の未知状態にfが依存するので、2回の陰的求解が必要です。


$$
\gamma=1-1/\sqrt2,\quad Y_1=y_n+\gamma h f(t_n+\gamma h,Y_1),
$$

$$
Y_2=y_n+(1-\gamma)h f(t_n+\gamma h,Y_1)+\gamma h f(t_n+h,Y_2),\quad y_{n+1}=Y_2.
$$

$$
R(z)=\frac{1+(1-2\gamma)z}{(1-\gamma z)^2},\quad R(z)=1+z+z^2/2+O(z^3),\quad\lim_{z\to-\infty}R(z)=0.
$$
A安定性に加えて硬い減衰モードの倍率が0へ向かうL安定性があります。正確な段階求解を仮定した性質で、Newton停止誤差・非自律の段階時刻・stiff order reductionを別に点検します。

IMEX Euler：陽の項と陰の項を同じ刻みで結ぶ

f=f_E+f_Iに分け、新状態でf_Iだけを評価します。部分問題の厳密流を合成するLie/Strangとは異なる加法的更新です。


$$
y_{n+1}=y_n+h f_E(t_n,y_n)+h f_I(t_n+h,y_{n+1}),
$$

$$
f_E=\lambda_Ey,\ f_I=\lambda_Iy:\quad R(z_E,z_I)=\frac{1+z_E}{1-z_I},\quad z_E=h\lambda_E,\ z_I=h\lambda_I.
$$
全体は1次です。陰的な減衰を持たせても陽の項の安定制限は残り、どの物理項をどちらへ分けるかで性質が変わります。

刻み倍増：差をそのまま誤差としない

p次の1刻み写像Φで1全刻みと2半刻みを比較します。局所誤差の先頭がh^(p+1)なら、半刻み2回の誤差は全刻みの2^(−p)倍です。


$$
y_f=\Phi_h(y_n),\quad y_h=\Phi_{h/2}(\Phi_{h/2}(y_n)),\quad e=\frac{y_h-y_f}{2^p-1}.
$$

$$
p=2:\quad E=\frac{|e|}{\mathrm{atol}+\mathrm{rtol}\max(|y_n|,|y_h|)},\quad h_{\rm trial}=h\,\operatorname{clip}(\sigma E^{-1/3},f_{\min},f_{\max}).
$$
表示は既存のスカラーSDIRK2例の尺度です。E≤1なら半刻み解を受理し、超えれば同じ旧状態から再試行します。外挿補正は加えていません。安全率σ、増減幅、試行上限を明示し、E=0を上限増加へ、時間が進まない極小刻みを失敗へ分岐します。ベクトルでは成分尺度と採用ノルムの定義も必要です。

Dormand–Prince RK45：同じ段階から5次と4次を作る

以下の非零係数で7段の陽的RKを定めます。cはAの行和、上三角は0、最終行a₇ⱼはbⱼと等しいものとします。5次解と4次解の差で局所誤差を推定します。


$$
Y_i=y_n+h\sum_{j\lt i}a_{ij}k_j,\quad k_i=f(t_n+c_ih,Y_i),\quad y_5=y_n+h\sum_{i=1}^7b_ik_i,\quad y_4=y_5+h\sum_{i=1}^7e_ik_i.
$$

$$
\begin{aligned}c&=(0,1/5,3/10,4/5,8/9,1,1),\\a_{21}&=1/5,\\(a_{31},a_{32})&=(3/40,9/40),\\(a_{41},a_{42},a_{43})&=(44/45,-56/15,32/9),\\(a_{51},a_{52},a_{53},a_{54})&=(19372/6561,-25360/2187,64448/6561,-212/729),\\(a_{61},a_{62},a_{63},a_{64},a_{65})&=(9017/3168,-355/33,46732/5247,49/176,-5103/18656).\end{aligned}
$$

$$
\begin{aligned}b&=(35/384,0,500/1113,125/192,-2187/6784,11/84,0),\\e&=(-71/57600,0,71/16695,-71/1920,17253/339200,-22/525,1/40).\end{aligned}
$$

$$
d=y_4-y_5=O(h^5),\quad s_j=\mathrm{atol}_j+\mathrm{rtol}\max(|y_{n,j}|,|y_{5,j}|),\quad E=\sqrt{\frac1m\sum_{j=1}^m(d_j/s_j)^2},\quad h_{\rm trial}\propto h E^{-1/5}.
$$
最後は一般的なRMS尺度の例で、公差の数値は変更しません。受理するのは5次解です。FSALは受理状態のk₇を次のk₁へ再利用し、棄却端点へ時刻や状態を進めません。dense outputは別の連続拡張係数を要し、符号区間のイベント検出は接する零点や区間内の複数交差を見落とし得ます。硬い問題に陰的方法の安定性は与えません。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[既存の硬いODE例](/numerical-methods-atlas/ja/read/stiff-integration/) · [RK45・補間・イベントの固定例](/numerical-methods-atlas/ja/read/validation-ode-adaptivity/) · [RKの一般段階式](/numerical-methods-atlas/ja/read/runge-kutta/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- S. Gottlieb, D. I. Ketcheson and C.-W. Shu (2008). High Order Strong Stability Preserving Time Discretizations: author preprint. https://www.davidketcheson.info/assets/papers/sspreview.pdf
- SciPy developers (2026). RK45 documentation and v1.16.2 coefficient source. https://raw.githubusercontent.com/scipy/scipy/v1.16.2/scipy/integrate/_ivp/rk.py
