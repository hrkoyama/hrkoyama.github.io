# 確率過程と学習：遷移則・損失・更新を明示する

確率過程と学習：遷移則・損失・更新を明示する

確率過程の標本経路を生成することと、PDEの近似関数・解作用素を学習することは別です。各々で更新する未知量と誤差の意味を式で固定します。

Gillespie direct SSA：待ち時間と反応番号を引く

状態xの反応jのpropensityをaⱼ(x)≥0、状態変化をνⱼとします。時間に陽に依存しないwell-mixedなMarkov跳躍過程で、次の反応までpropensityは変わりません。


$$
a_0(x)=\sum_ja_j(x),\quad\Pr(\tau>s\mid x)=e^{-a_0(x)s},\quad p(\tau,j\mid x)=a_j(x)e^{-a_0(x)\tau}.
$$

$$
r_1,r_2\overset{\rm iid}{\sim}U(0,1),\quad\tau=-\log(r_1)/a_0,\quad j=\min\left\{k:\sum_{l=1}^ka_l(x)\ge r_2a_0(x)\right\},\quad(t,x)\leftarrow(t+\tau,x+\nu_j).
$$
a₀=0なら吸収状態として次の反応を作りません。観測点を挟む待ちイベントを保持し、観測のたびに引き直しません。「exact」は宣言した跳躍過程の遷移則に関する意味で、有限乱数格子・丸め・標本誤差を消す意味ではありません。時間依存率には積分hazard等が必要です。

PINNとFNO：残差関数の学習と作用素の学習

PINNの具体例として−u″=f、u(0)=u(1)=0を取り、uθ=x(1−x)Nθで境界を厳密に入れます。θは場の節点値ではなくネットワークのパラメータです。


$$
u_\theta(x)=x(1-x)N_\theta(x),\quad r_\theta(x)=-\partial_x^2u_\theta(x)-f(x),\quad L_r(\theta)=\frac1N\sum_{j=1}^N r_\theta(x_j)^2.
$$

$$
\nabla_\theta L_r=\frac2N\sum_j r_\theta(x_j)\nabla_\theta r_\theta(x_j),\quad\theta_{k+1}=\theta_k-\eta_k\nabla_\theta L_r.
$$

$$
v_{l+1}(x)=\sigma\!\left(W_lv_l(x)+\sum_{k\in\mathcal K}K_l(k)\widehat v_l(k)e^{2\pi ik\cdot x}+b_l(x)\right),\quad v_0=P(a),\quad G_\theta(a)=Q(v_L).
$$

$$
L_{\rm op}(\theta)=\frac1M\sum_{s=1}^M\|G_\theta(a_s)-u_s\|_h^2\quad\text{(supervised operator training)}.
$$
前半は1つのPDE残差を微分して最適化する例、後半は有限モード集合Kを使い入力関数aから解uへの写像を学ぶFNOです。微分可能な活性化・空間微分・パラメータ微分を整合させます。学習点の小残差、訓練分布上の小損失、別解像度への転送だけで領域全体の誤差・保存則・分布外の正しさは保証されません。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[移入・死亡の固定SSA例](/numerical-methods-atlas/ja/read/validation-biology-ode-controls/) · [原典の範囲と小規模配布](/numerical-methods-atlas/ja/read/pinn-operators/) · [連鎖律と自動微分](/numerical-methods-atlas/ja/read/automatic-differentiation/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- M. Raissi, P. Perdikaris and G. E. Karniadakis (2017). Physics Informed Deep Learning (Part I): Data-driven Solutions of Nonlinear Partial Differential Equations. https://arxiv.org/pdf/1711.10561
- Z. Li et al. (2021). Fourier Neural Operator for Parametric Partial Differential Equations. https://arxiv.org/html/2010.08895v3
- Daniel T. Gillespie (1977). Exact stochastic simulation of coupled chemical reactions. https://www.cl.cam.ac.uk/teaching/2526/Bioinfo/papers/DanielGillespie1.pdf
