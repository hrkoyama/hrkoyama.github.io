# 連成場と粒子：共有する辺・壁・力・衝突

連成場と粒子：共有する辺・壁・力・衝突

同じ保存量を扱っていても、変数の置き場、境界反射、粒子への力、衝突の確率モデルは異なります。各節の最小の定義と、成り立つ保存・制約の範囲を追います。

CT：同じ辺電場で離散発散を打ち消す

2D Cartesian格子でBxをx面、Byをy面、Ezを角へ置きます。法線磁束はFaraday則の共有する線積分で更新します。


$$
\begin{aligned}B_{x,i+1/2,j}^{n+1}&=B_{x,i+1/2,j}^{n}-\frac{\Delta t}{\Delta y}(E_{z,i+1/2,j+1/2}-E_{z,i+1/2,j-1/2}),\\B_{y,i,j+1/2}^{n+1}&=B_{y,i,j+1/2}^{n}+\frac{\Delta t}{\Delta x}(E_{z,i+1/2,j+1/2}-E_{z,i-1/2,j+1/2}).\end{aligned}
$$

$$
(D_h\cdot B)_{ij}=\frac{B_{x,i+1/2,j}-B_{x,i-1/2,j}}{\Delta x}+\frac{B_{y,i,j+1/2}-B_{y,i,j-1/2}}{\Delta y},\quad\frac{D_h\cdot(B^{n+1}-B^n)}{\Delta t}=-D_xD_yE_z+D_yD_xE_z=0.
$$
同じ角の電場が同じ数として両方向へ入るため、混合差分が相殺します。初期発散が非零ならそれを保存し、自動的には除去しません。電場の算術平均と風上CT、セル中心の発散診断、MHD流束の安定性は別の選択です。

GLM：発散を波として輸送し減衰する

一定ch>0、α≥0のcleaning部分だけをまず取り出します。これを通常の誘導更新へ加えます。


$$
\partial_t B+\nabla\psi=0,\quad\partial_t\psi+c_h^2\nabla\cdot B=-\alpha\psi,\quad d=\nabla\cdot B,
$$

$$
\partial_t^2d+\alpha\partial_td-c_h^2\Delta d=0,\qquad \psi(t+h)=e^{-\alpha h}\psi(t)\quad\text{for the isolated damping substep}.
$$
一式目の発散と二式目の微分から波動方程式を得ます。CTの離散恒等式による制約保存とは異なります。chのCFL、分離減衰と数値拡散の区別、ψを含むかどうかのエネルギー定義を固定し、全てのGLM/EGLMへ同じ保証を広げません。

中間壁bounce-back：反対向きの分布を返す

格子単位Δx=Δt=1、静止した平面壁を考えます。流体節点x_fから固体へ向かう速度c_qの分布を衝突後に反射し、同じ節点の反対速度へ戻します。


$$
c_{\bar q}=-c_q,\quad x_w=x_f+c_q/2,\qquad f_{\bar q}(x_f,t+1)=f_q^{\rm post}(x_f,t).
$$
壁位置は流体節点そのものではなく半格子先です。運動量交換は向きの反転から得ます。移動壁補正、曲面の交点補間、BGK以外の衝突や力項の境界との整合は追加の設計で、単なる配列反転だけへ一般化しません。

静電PIC：電荷割当て・場・leapfrogを閉じる

周期静電系でCIC重みSᵢを使い、静止背景ρ_bgを含めます。下のPoissonと微分は採用した格子記号・境界へ一貫して定義します。


$$
\rho_i=\rho_{\rm bg}+\frac1{\Delta V}\sum_pw_pq_pS_i(x_p),\quad-\epsilon_0\Delta_h\phi=\rho,\quad E_h=-D_h\phi,\quad E_p=\sum_iS_i(x_p)E_i.
$$

$$
v_p^{n+1/2}=v_p^{n-1/2}+\Delta t\,(q_p/m_p)E_p^n,\quad x_p^{n+1}=x_p^n+\Delta t\,v_p^{n+1/2}.
$$
周期Poissonには正味電荷0と平均電位の規約が必要です。半時刻速度の開始を整合させ、プラズマ振動・有限格子加熱・粒子雑音を分けます。CICの電荷保存だけで軌道精度や厳密エネルギー保存は導けません。既存例は1D cold-electron静電系で電磁PICではありません。

GSPH：対Riemann状態と対称な重なりを使う

Gaussian核の線形比体積近似を示します。ρᵢ=ΣⱼmⱼW(xᵢ−xⱼ,hᵢ)、Vᵢ=1/ρᵢ、対距離rᵢⱼ>0とし、Riemann圧力P*と向きを整合した物理速度v*を対で共有します。


$$
C_{ij}=(V_i-V_j)/r_{ij},\quad D_{ij}=(V_i+V_j)/2,\quad V_{ij}^2(h)=D_{ij}^2+h^2C_{ij}^2/4,
$$

$$
A_{ij}=V_{ij}^2(h_i)\nabla_iW(x_i-x_j,\sqrt2h_i)+V_{ij}^2(h_j)\nabla_iW(x_i-x_j,\sqrt2h_j),\quad A_{ji}=-A_{ij},
$$

$$
\dot v_i=-\sum_{j\ne i}m_jP_{ij}^*A_{ij},\quad\dot e_i=-\sum_{j\ne i}m_jP_{ij}^*v_{ij}^*\cdot A_{ij},\quad e_i=u_i+|v_i|^2/2,\quad\dot x_i=v_i.
$$

$$
\frac d{dt}\sum_i m_i v_i=0,\quad\frac d{dt}\sum_i m_ie_i=0\quad\text{for pair-symmetric stars and closed pair sums}.
$$
∇はその対でhを固定した核勾配です。共通hではAが2V²∇Wへ戻ります。最後の相殺は半離散の対反対称性で、有限刻みには時間中心化等も整合させます。hの選択・密度の反復・境界・対の向き・粒子配置の誤差を別に点検し、標準SPHの圧力だけをP*へ置換する方式とは区別します。

輻射輸送：角度の離散化とモーメント閉包

灰色・静止媒質のη、κ≥0で、cを光速、Iを強度とします。角度を直接離散化する方法と、E,Fだけを進めPを閉じる方法は違う近似です。


$$
c^{-1}I_t+\Omega\cdot\nabla I=\eta-\kappa I,\quad E=c^{-1}\int I\,d\Omega,\quad F=\int\Omega I\,d\Omega,\quad P=c^{-1}\int\Omega\Omega^T I\,d\Omega.
$$

$$
\mu_m>0:\quad\frac{\mu_m}{h}(I_{m,i}-I_{m,i-1})+\kappa_iI_{m,i}=\eta_i,\quad I_{m,i}=\frac{\eta_i+(\mu_m/h)I_{m,i-1}}{\kappa_i+\mu_m/h}\quad\text{(steady upwind sweep)}.
$$

$$
P=DE,\quad D=\frac{1-\chi}{2}I_3+\frac{3\chi-1}{2}nn^T,\quad\chi=\frac{3+4f^2}{5+2\sqrt{4-3f^2}},\quad f=|F|/(cE),\quad n=F/|F|\quad\text{(M1)}.
$$
μ<0は右からsweepします。M1はE>0、0≤f≤1を要し、F=0ではD=I₃/3を使います。灰色は周波数積分の選択で、拡散・M1・VEFの同義語ではありません。M1の交差ビーム、厚い領域の拡散極限、散乱反復や気体とのエネルギー交換は別に検証します。

DSMC：移動と確率的衝突を分ける

同じ代表分子数F_Nを持つN_c個の粒子が体積V_cのセルにあるとします。gσの上界を使うno-time-counterの代表構成と、等質量弾性散乱を示します。


$$
N_{\rm cand}^*=\frac{N_c(N_c-1)}2\frac{F_N(g\sigma)_{\max}\Delta t}{V_c},\qquad P_{\rm accept}=\frac{g\sigma(g)}{(g\sigma)_{\max}}.
$$

$$
V=(v_i+v_j)/2,\quad g=|v_i-v_j|,\quad v_i^*=V+(g/2)n,\quad v_j^*=V-(g/2)n,\quad |n|=1,
$$

$$
v_i^*+v_j^*=v_i+v_j,\qquad |v_i^*|^2+|v_j^*|^2=|v_i|^2+|v_j|^2.
$$
候補数は整数部と小数部のBernoulli抽選等で不偏に丸め、対と散乱方向をモデルに従い選びます。等方散乱ならnを球面上一様に引きます。上界違反を黙って受理確率1へ切り詰めません。セル・衝突時間の解像が必要です。既存の等質Maxwell分子roundは空間NTC輸送の実装とは区別します。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[既存CT・GLMの実装範囲](/numerical-methods-atlas/ja/read/mhd/) · [BGK・Guoの完全な更新](/numerical-methods-atlas/ja/read/lattice-boltzmann/) · [GSPHの原典と拡張](/numerical-methods-atlas/ja/read/gsph/) · [粒子の固定例](/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/) · [輻射モデルと配布版](/numerical-methods-atlas/ja/read/radiation-transport/) · [衝突模型の範囲](/numerical-methods-atlas/ja/read/dsmc/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- L. H. Auer and Dimitri Mihalas (1970). On the Use of Variable Eddington Factors in Non-LTE Stellar Atmospheres Computations. https://doi.org/10.1093/mnras/149.1.65
- M. Aaron Skinner and Eve C. Ostriker (2013). A Two-moment Radiation Hydrodynamics Module in Athena Using a Time-explicit Godunov Method. https://doi.org/10.1088/0067-0049/206/2/21
- Shu-ichiro Inutsuka (2002). Reformulation of Smoothed Particle Hydrodynamics with Riemann Solver: author preprint. https://arxiv.org/pdf/astro-ph/0206401

<!-- method-explanations-markdown -->
## 式の補足と適用条件

### 輸送式を積分して得るモーメントの発展

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#radiation-transport)

本文の定義E=c⁻¹∫I dΩ、F=∫ΩI dΩ、P=c⁻¹∫ΩΩI dΩを使います。ηが等方的、吸収係数κが方向に依存しない、散乱を含まないモデルを角度積分します。

$$
\frac1c\partial_tI+\Omega\cdot\nabla I=\eta-\kappa I\quad\Longrightarrow\quad \partial_tE+\nabla\cdot F=4\pi\eta-c\kappa E,\qquad \partial_tF+c^2\nabla\cdot P=-c\kappa F.
$$

$$
P=DE,\quad D\simeq I_3/3,\quad\partial_tF\simeq0\quad\Longrightarrow\quad F\simeq-\frac{c}{3\kappa}\nabla E\quad(\kappa>0).
$$

最後の拡散則には光学的に厚くほぼ等方・準定常な流束という追加近似があります。M1は本文のDで閉じますが、交差ビーム等の角度構造を一般に再現しません。散乱を加えるとモーメントの源項も変わり、この連続極限だけでは離散法の漸近保存性は証明されません。

### 衝突を局所に扱える時間・空間尺度

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#dsmc)

DSMCの代表モデルは希薄気体の二体Boltzmann衝突です。1模擬粒子がF_N個の分子を表し、セル体積VにN_c粒子があるとき、密度と平均衝突時間の尺度を次のように見積もります。

$$
n\simeq F_NN_c/V,\qquad \tau_{\rm coll}^{-1}\simeq n\langle g\sigma(g)\rangle,\qquad \Delta t/\tau_{\rm coll}\ll1.
$$

粒子のセル通過時間も分離します。衝突セルは平均自由行程程度以下とし、さらに流れの変化長を十分解像する必要があります。局所衝突の精度条件であって、任意の断面積・非平衡分布に共通の単一の定数閾値ではありません。セル内粒子数と統計誤差も別に評価します。

[SPARTA compute dt/grid](https://sparta.github.io/doc/compute_dt_grid.html) 平均衝突時間とセル通過時間から刻みを制約する説明を確認。

<!-- /method-explanations-markdown -->
