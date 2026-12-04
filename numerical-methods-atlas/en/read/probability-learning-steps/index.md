# Stochastic processes and learning: transitions, losses and updates

Stochastic processes and learning: transitions, losses and updates

Generating a stochastic-process path and learning a PDE approximation or solution operator are different tasks. Specify each updated unknown and the meaning of its error.

Gillespie direct SSA: draw a waiting time and reaction channel

Let aⱼ(x)≥0 be reaction propensities and νⱼ state changes. For a time-homogeneous, well-mixed Markov jump process the propensities remain fixed until the next reaction.


$$
a_0(x)=\sum_ja_j(x),\quad\Pr(\tau>s\mid x)=e^{-a_0(x)s},\quad p(\tau,j\mid x)=a_j(x)e^{-a_0(x)\tau}.
$$

$$
r_1,r_2\overset{\rm iid}{\sim}U(0,1),\quad\tau=-\log(r_1)/a_0,\quad j=\min\left\{k:\sum_{l=1}^ka_l(x)\ge r_2a_0(x)\right\},\quad(t,x)\leftarrow(t+\tau,x+\nu_j).
$$
If a₀=0 the state is absorbing; do not fabricate an event. Retain pending events across observation times rather than redrawing. “Exact” concerns the declared jump-process law, not removal of finite-grid RNG, rounding or sampling error. Time-dependent rates require an integrated hazard or another suitable construction.

PINNs and FNOs: learn a residual solution versus an operator

For a concrete PINN take −u″=f with zero endpoint values and enforce them through uθ=x(1−x)Nθ. θ contains network parameters rather than nodal field values.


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
The first construction optimizes one PDE residual; the second is an FNO learning an input-function-to-solution map using finite modes K. Use compatible differentiable activations and spatial/parameter derivatives. Small sampled residuals, small in-distribution training loss or transfer to another mesh do not guarantee global error, conservation or correctness outside training distributions.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Fixed immigration–death SSA example](/numerical-methods-atlas/en/read/validation-biology-ode-controls/) · [Sources and small educational releases](/numerical-methods-atlas/en/read/pinn-operators/) · [Chain rule and automatic differentiation](/numerical-methods-atlas/en/read/automatic-differentiation/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- M. Raissi, P. Perdikaris and G. E. Karniadakis (2017). Physics Informed Deep Learning (Part I): Data-driven Solutions of Nonlinear Partial Differential Equations. https://arxiv.org/pdf/1711.10561
- Z. Li et al. (2021). Fourier Neural Operator for Parametric Partial Differential Equations. https://arxiv.org/html/2010.08895v3
- Daniel T. Gillespie (1977). Exact stochastic simulation of coupled chemical reactions. https://www.cl.cam.ac.uk/teaching/2526/Bioinfo/papers/DanielGillespie1.pdf
