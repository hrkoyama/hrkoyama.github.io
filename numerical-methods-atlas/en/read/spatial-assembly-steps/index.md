# Spatial constructions: finite elements, residuals, characteristics and fractions

Spatial constructions: finite elements, residuals, characteristics and fractions

Separate weak-form matrix assembly, transporting values along characteristics and transporting interface volumes. Minimal concrete constructions define unknowns and updates, with explicit dimensional, geometry and conservation conditions.

P1 FEM: barycentric bases, element matrices and assembly

Map the reference triangle affinely to vertices x₀,x₁,x₂ of K. For −Δu=f with zero Dirichlet data, use the same P1 space for test functions.


$$
x=x_0+J\begin{pmatrix}\xi\\\eta\end{pmatrix},\quad N=(1-\xi-\eta,\xi,\eta),\quad\nabla_xN_a=J^{-T}\nabla_{\xi,\eta}N_a,\quad u_h|_K=\sum_{a=0}^2U_aN_a.
$$

$$
K^K_{ab}=|K|\nabla N_a\cdot\nabla N_b,\quad b^K_a=\int_KN_af\,dx,\qquad M^K=\frac{|K|}{12}\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}.
$$

$$
K=\sum_eE_e^TK^eE_e,\quad b=\sum_eE_e^Tb^e,\qquad K_{II}U_I=b_I-K_{IB}g_B.
$$
E restricts global degrees of freedom to an element. The boundary term vanishes for g=0; M applies when a time or reaction term needs mass. Check degenerate maps, quadrature, boundaries and solution regularity, separating linear residual from discretization error.

Q1 FEM: bilinear bases and physical polar gradients

Use four bilinear vertex bases Nₐ. Match the existing annular example with r=r_c+b_rξ, θ=θ_c+b_θη and x=(r cosθ,r sinθ); unknowns are two Cartesian velocity components.


$$
N_{s,t}(\xi,\eta)=\tfrac14(1+s\xi)(1+t\eta),\quad s,t\in\{-1,1\},\qquad |\det J|=r b_r b_\theta.
$$

$$
\partial_xN=\frac{\cos\theta}{b_r}N_\xi-\frac{\sin\theta}{rb_\theta}N_\eta,\quad\partial_yN=\frac{\sin\theta}{b_r}N_\xi+\frac{\cos\theta}{rb_\theta}N_\eta.
$$

$$
B_a=\begin{pmatrix}N_{a,x}&0\\0&N_{a,y}\\N_{a,y}&N_{a,x}\end{pmatrix},\quad C=\operatorname{diag}(2\mu,2\mu,\mu),\quad K^e_{ab}=\int_{[-1,1]^2}B_a^TCB_b\,r b_r b_\theta\,d\xi d\eta.
$$
This assembles the coupled strain weak form for −∇·(2με(u))=f; engineering shear makes the third entry of C equal μ. The annulus has r>0, periodic θ and radial Dirichlet boundaries, without an axis or incompressible-pressure constraint. Separate scalar anisotropic Q1 uses ∫∇NₐᵀA∇N_b. P1 code is not a Q1 implementation.

Residual distribution: conservatively distribute element residuals

For one-dimensional P1 advection u_t+a u_x=0, form each element residual from its endpoint difference and assign it to the downstream node.


$$
\Phi_{[i,i+1]}=\int_{x_i}^{x_{i+1}}a\partial_xu_h\,dx=a(u_{i+1}-u_i),\quad\Phi_j^K=\beta_j^K\Phi_K,\quad\sum_{j\in K}\beta_j^K=1.
$$

$$
a>0:\quad\beta_i^{[i,i+1]}=0,\quad\beta_{i+1}^{[i,i+1]}=1,\quad m_i\dot u_i=-\sum_{K\ni i}\Phi_i^K,\quad m_i=h\ \Rightarrow\ \dot u_i=-a(u_i-u_{i-1})/h.
$$
Reverse the destination for a<0. This example equals first-order upwind differences, without equating multidimensional N/LDA or nonlinear blends with that scheme. Residual-sum conservation alone does not establish TVD, positivity or temporal order.

Semi-Lagrangian: trace departures and interpolate

For advective scalar transport, trace a characteristic backward from each arrival node and interpolate the old field at its departure.


$$
\frac{dX}{ds}=u(X(s),s),\quad X(t_{n+1})=x_i,\qquad q_i^{n+1}=I_h[q^n](X(t_n)).
$$

$$
x_d=x_j+\xi h,\quad0\le\xi\le1:\qquad I_h[q](x_d)=(1-\xi)q_j+\xi q_{j+1}.
$$

$$
\text{rigid spherical rotation:}\qquad X_d=\mathcal R_{\hat a}(-\Omega\Delta t)X_i,\quad q^{n+1}_{ij}=\sum_{a,b=0}^1 w_a(\xi)w_b(\eta)q^n_{j+a,k+b},\quad w_0(s)=1-s,\ w_1(s)=s.
$$
The last formula gives exact rigid-rotation departures and bilinear interpolation for the existing sphere example. Handle poles and periodic longitude explicitly. Convex interpolation bounds values without generally conserving area-weighted mass. Large-Courant operation does not remove trajectory/interpolation error; exact departures do not measure temporal convergence.

VOF: transport intersections of reconstructed fluid and swept volumes

Represent Fᵢ∈[0,1] by the length of fluid region Cᵢ in one-dimensional cell Iᵢ. For constant a>0 and 0≤aΔt/h≤1, reconstruct Cᵢ as a left-filled interval of length Fᵢh.


$$
C_i=[x_{i-1/2},x_{i-1/2}+F_i h],\qquad \ell_{i+1/2}=|C_i\cap[x_{i+1/2}-a\Delta t,x_{i+1/2}]|=\max(0,F_i h-h+a\Delta t),
$$

$$
F_i^{n+1}=F_i^n-\frac{\ell_{i+1/2}-\ell_{i-1/2}}h,\qquad h\sum_iF_i^{n+1}=h\sum_iF_i^n\quad\text{(periodic)}.
$$
Sharing each swept fluid volume conserves the sum; this one-dimensional, consistently oriented reconstruction is bounded under the stated CFL. Multidimensional PLIC needs normal estimation, a plane cut matching volume and compatible multidirectional fluxes. These equations explain geometric VOF updates without adding a dedicated solver or numerical comparison.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Existing P1 FEM scope](/numerical-methods-atlas/en/read/fem/) · [Fixed annular Q1 example](/numerical-methods-atlas/en/read/validation-mesh-boundary/) · [Fixed spherical transport example](/numerical-methods-atlas/en/read/validation-continuum-particle-controls/) · [Zero sets versus volume fractions](/numerical-methods-atlas/en/read/level-set/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- A. T. Patera (1984). A spectral element method for fluid dynamics: Laminar flow in a channel expansion. https://doi.org/10.1016/0021-9991(84)90128-1
- C. W. Hirt and B. D. Nichols (1981). Volume of fluid (VOF) method for the dynamics of free boundaries. https://doi.org/10.1016/0021-9991(81)90145-5
