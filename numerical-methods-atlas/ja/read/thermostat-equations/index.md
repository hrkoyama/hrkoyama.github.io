# 温度制御を式で比較する：揺らぎ・摩擦・対運動量

温度制御を式で比較する：揺らぎ・摩擦・対運動量

物理運動量p、K=Σpᵢ²/(2mᵢ)、有効運動量自由度f、目標温度T₀を共通にします。平均流や拘束を除く自由度の定義をそろえます。温度の平均、正準分布の不変性、有限時間の探索、実時間相関は別の判定です。

単純スケーリング：Kを固定する

瞬間温度から全運動量へ同じ係数を掛けます。運動量の向きはこの操作では変わりません。


$$
T=\frac{2K}{fk_B},\quad\alpha=\sqrt{T_0/T},\quad p_i^+=\alpha p_i,\quad K^+=\frac{fk_BT_0}{2}.
$$

$$
\operatorname{Var}_{\rm canonical}(K)=\frac f2(k_BT_0)^2,\qquad \operatorname{Var}(K^+)=0\quad\text{immediately after rescaling}.
$$
適用間隔とK=0の処理が必要です。目標温度へ合わせても正準の運動エネルギー揺らぎは再現しません。

Berendsen：温度差の緩和を離散化する

熱浴だけの目標温度緩和を前進差分し、Kの比の平方根を速度へ使います。これは制御則で、力とのエネルギー交換を含む全系の緩和時間そのものではありません。


$$
\dot T=(T_0-T)/\tau_T,\quad\alpha=\sqrt{1+\frac h{\tau_T}(T_0/T-1)},\qquad p_i^+=\alpha p_i.
$$
平方根の引数を正に保ち、スケーリング幅の制限を使う場合は明示します。運動温度の揺らぎを抑えるため、そのまま正しいNVT分布の生成器とはしません。

Andersen：独立衝突で運動量を再抽選する

衝突率νのPoisson浴を考えます。1区間hで少なくとも1回衝突する確率を使い、選ばれた粒子の各Cartesian成分を再抽選します。


$$
P_{\rm coll}=1-e^{-\nu h},\qquad p_{i\alpha}^+=\sqrt{m_i k_BT_0}\,R_{i\alpha},\quad R_{i\alpha}\sim N(0,1)\ \text{independently}.
$$
衝突しなければ熱浴操作は恒等写像です。独立な粒子衝突は全運動量を保存せず、速度相関や輸送係数を変えます。正準不変性から有限時間の混合を結論しません。

Langevin：摩擦と雑音の振幅を結ぶ

独立なWiener過程で局所熱浴を表します。Oは力と座標を凍結したOrnstein–Uhlenbeck浴で、ここだけは厳密に進められます。


$$
dq_i=\frac{p_i}{m_i}dt,\qquad dp_i=F_i\,dt-\gamma_i p_i\,dt+\sqrt{2\gamma_i m_i k_BT_0}\,dW_i.
$$

$$
O_h:\quad p_i^+=e^{-\gamma_i h}p_i+\sqrt{m_i k_BT_0(1-e^{-2\gamma_i h})}\,R_i.
$$
BAOAB等はこの浴とkick/driftを合成する別の離散化です。摩擦を増やせば実時間相関も変わります。有限刻みの配置分布・運動量分布の偏りと相関を別々に調べます。

Nosé：拡張Hamiltonianと時間の変換

s>0、仮想運動量π、浴運動量p_s、仮想時間τを使います。g_Nは時間と標本化測度の規約を含む係数で、ここでは次節と同じ実時間の正準不変密度に合わせg_N=fを選びます。Kは物理運動量p=π/sで定義します。


$$
H_N=\sum_i\frac{\pi_i^2}{2m_i s^2}+V(q)+\frac{p_s^2}{2Q}+g_Nk_BT_0\log s,\qquad dt=d\tau/s,\quad p_i=\pi_i/s.
$$

$$
\frac{dq_i}{d\tau}=\frac{\pi_i}{m_i s^2},\quad\frac{d\pi_i}{d\tau}=F_i,\quad\frac{ds}{d\tau}=p_s/Q,\quad\frac{dp_s}{d\tau}=\frac{2K-g_Nk_BT_0}{s}.
$$
原形式の仮想時間で拡張エネルギー面を積分する規約にはf+1が現れます。以下の実時間Nosé–Hooverの正準不変密度にはfの規約を用います。どの時刻で標本化するかを固定せず両者を同じ係数としません。エネルギー保存だけでもエルゴード性は保証されません。

Nosé–Hoover：実時間の摩擦変数を発展させる

摩擦率ζを動的変数にし、Kの目標からの差で加減します。Qは正の浴質量で、温度偏差への応答の時間尺度を決めます。


$$
\dot q_i=p_i/m_i,\quad\dot p_i=F_i-\zeta p_i,\qquad Q\dot\zeta=2K-fk_BT_0.
$$

$$
\rho(q,p,\zeta)\propto\exp[-\beta(H(q,p)+Q\zeta^2/2)],\quad\beta=(k_BT_0)^{-1},\quad\nabla\cdot\dot z=-f\zeta.
$$
定常Liouville式へ代入すると表示密度の不変性を確認できますが、1本の軌道がその密度を十分探索するとは限りません。調和系の非エルゴード性、Q・刻み・初期値依存を確認します。

Nosé–Hoover鎖：浴の変数にも浴をつなぐ

L個の摩擦率ζⱼと正のQⱼを使います。最初の浴はf個の物理運動量を制御し、以後の浴は直前の1自由度を制御します。


$$
\dot p_i=F_i-\zeta_1p_i,\quad\dot q_i=p_i/m_i,\qquad \dot\zeta_1=\frac{2K-fk_BT_0}{Q_1}-\zeta_2\zeta_1,
$$

$$
\dot\zeta_j=\frac{Q_{j-1}\zeta_{j-1}^2-k_BT_0}{Q_j}-\zeta_{j+1}\zeta_j\quad(2\le j\le L),\qquad\zeta_{L+1}=0.
$$
L=1ならζ₂=0として単一浴へ戻ります。鎖の追加は探索を改善し得ますが普遍的なエルゴード性の証明ではありません。鎖の長さ・質量・分割積分とサブステップを合わせて点検します。

Gaussian isokinetic：dK/dt=0から乗数を求める

速度に平行な拘束摩擦−αpを加え、Kを連続時間で一定にします。


$$
\dot q_i=p_i/m_i,\quad\dot p_i=F_i-\alpha p_i,\quad\dot K=\sum_i(p_i/m_i)\cdot F_i-2\alpha K=0,\quad\alpha=\frac{\sum_i(p_i/m_i)\cdot F_i}{2K}.
$$
K=0ではこの比を定義できません。有限自由度でKが揺らぐ正準位相空間分布とは異なり、配置分布の主張には別の自由度・測度の条件が必要です。離散積分での拘束ドリフトも別に測ります。

GLE：記憶核と雑音、または拡張OU系

1成分で畳み込み摩擦を考えます。古典平衡の揺動散逸関係と、補助変数u=(p,s)によるMarkov表現を並べます。


$$
\dot p(t)=F(t)-\int_{-\infty}^{t}K(t-t\prime)p(t\prime)dt\prime+\eta(t),\qquad\langle\eta(t)\eta(t\prime)\rangle=mk_BT_0K(|t-t\prime|).
$$

$$
du=(F,0)^Tdt-Au\,dt+B\,dW,\qquad AC+CA^T=BB^T,\quad C_{pp}=mk_BT_0.
$$
安定なAと正定値C、非負のBBᵀを要し、初期補助変数と雑音も整合させます。補助変数消去が有効な記憶核を作ります。非平衡の量子浴近似は古典正準の揺動散逸設定と区別し、電子状態計算と同一視しません。

DPD：対称な対雑音と散逸を対応させる

eᵢⱼ=(rᵢ−rⱼ)/rᵢⱼ、vᵢⱼ=vᵢ−vⱼです。カットオフ内の対に、同じWᵢⱼ=Wⱼᵢを反対向きに作用させます。


$$
dp_i|_{ij}=-\gamma w_D(r_{ij})(v_{ij}\cdot e_{ij})e_{ij}dt+\sigma w_R(r_{ij})e_{ij}dW_{ij},\qquad dp_j|_{ij}=-dp_i|_{ij}.
$$

$$
w_D=w_R^2,\quad\sigma^2=2\gamma k_BT_0,\qquad d(p_i+p_j)|_{ij}=0.
$$
重みはカットオフ外で0にし、r=0の向きは別処理が必要です。対運動量は保存してもエネルギーは熱浴と交換します。有限刻みの確率積分、重み、摩擦は温度偏りと輸送を変えます。

Lowe–Andersen：対の重心を保ち相対成分を再抽選

近接対に確率1−exp(−νh)で衝突を適用します。相対速度の動径成分uを、換算質量μに対応するMaxwell分布から再抽選します。


$$
\mu=\frac{m_im_j}{m_i+m_j},\quad u=(v_i-v_j)\cdot e_{ij},\quad u^*=\sqrt{k_BT_0/\mu}\,R,\quad R\sim N(0,1),
$$

$$
J=\mu(u^*-u)e_{ij},\qquad p_i^+=p_i+J,\quad p_j^+=p_j-J.
$$
対の全運動量と相対速度の接線成分は変えません。独立粒子Andersen法と異なり、衝突対の順序・近傍半径・頻度が輸送へ影響します。運動量保存だけで元の物理時間相関を再現するとはしません。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[既存のCSVR厳密浴と分布・相関](/numerical-methods-atlas/ja/read/thermostats/) · [浴を加える前のHamiltonian積分](/numerical-methods-atlas/ja/read/symplectic/) · [拘束と有効自由度](/numerical-methods-atlas/ja/read/constrained-time-steps/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- GROMACS developers (2026). Molecular Dynamics: temperature coupling and Nosé–Hoover chains. https://manual.gromacs.org/2026.4/reference-manual/algorithms/molecular-dynamics.html
- LAMMPS developers (2026). fix gle: extended stochastic dynamics and covariance. https://docs.lammps.org/fix_gle.html
- LAMMPS developers (2026). pair_style dpd: pair friction, random forces and fluctuation–dissipation. https://docs.lammps.org/pair_dpd.html

<!-- method-explanations-markdown -->
## 式の補足と適用条件

### 浴の共分散と全系の正準不変性

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#generalized-langevin)

du=−Au dt+B dWだけの定常共分散条件と、Hamiltonianの力F(q)をpへ結合した全系の条件を分けます。1つの物理運動量pと補助変数sなら、十分な平衡設定は次のブロック対角共分散です。

$$
C=\begin{pmatrix}mk_BT_0&0\\0&C_{ss}\end{pmatrix}\succ0,\quad AC+CA^T=BB^T,\quad\operatorname{Re}\lambda(A)>0,\qquad C^{-1}e_p=\frac{e_p}{mk_BT_0}.
$$

最後の関係で、q̇=p/mとṗ=FのLiouville項が正準密度上で打ち消し合います。C_ppだけを合わせ、C_ps≠0を任意に許す条件では、この打消しは一般に得られません。力を凍結した浴部分は次のGaussian核で厳密に進められます。

$$
u^+=e^{-Ah}u+\xi,\qquad\xi\sim N\!\left(0,C-e^{-Ah}Ce^{-A^Th}\right).
$$

これは浴部分だけの厳密性で、力・座標との有限刻み分割や有限時間でのエルゴード性を保証しません。

<!-- /method-explanations-markdown -->
