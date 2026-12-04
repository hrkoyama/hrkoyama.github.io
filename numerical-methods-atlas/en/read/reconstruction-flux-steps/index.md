# Separate reconstruction and flux: PPM, characteristics, AUSM and rotation

Separate reconstruction and flux: PPM, characteristics, AUSM and rotation

For the same conservation law, cell representation, reconstructed components and interface wave models are separate choices. Specify representative variants, rather than equating them with all original formulations or universal robustness.

PPM: construct a parabola and its outgoing average

Interpolate shared edge values from cell averages Qᵢ on a uniform one-dimensional mesh, bounding them by neighboring averages. Denote cell-i edges by L,R and local position by ξ∈[0,1].


$$
q_{i+1/2}^{(0)}=\frac7{12}(Q_i+Q_{i+1})-\frac1{12}(Q_{i-1}+Q_{i+2}),\quad q_{i+1/2}=\operatorname{clip}(q_{i+1/2}^{(0)},\min(Q_i,Q_{i+1}),\max(Q_i,Q_{i+1})).
$$

$$
q_i(\xi)=L+\xi[\Delta q+q_6(1-\xi)],\quad\Delta q=R-L,\quad q_6=6Q_i-3(L+R),\quad\int_0^1q_i(\xi)d\xi=Q_i.
$$

$$
\begin{cases}L=R=Q_i,&(Q_i-L)(R-Q_i)\le0,\\L\leftarrow3Q_i-2R,&\Delta q\,q_6>(\Delta q)^2,\\R\leftarrow3Q_i-2L,&\Delta q\,q_6\lt-(\Delta q)^2.\end{cases}
$$

$$
\sigma=a\Delta t/h,\quad a>0,\quad0\le\sigma\le1:\qquad q^-_{i+1/2}=\frac1\sigma\int_{1-\sigma}^1q_i(\xi)d\xi=R-\frac\sigma2[\Delta q-(1-2\sigma/3)q_6],
$$

$$
Q_i^{n+1}=Q_i^n-\frac{\Delta t}{h}(a q^-_{i+1/2}-a q^-_{i-1/2}).
$$
Flatten extrema first; otherwise apply curvature tests, then recompute Δq and q₆ after changing edges. At σ=0 take the limit R. This is a constant-speed scalar construction. Euler characteristic tracing, contact steepening and shock flattening are additional operations; the original chapter retains separate MOL and wave-traced release scopes.

Characteristic reconstruction: project and restore using a frozen basis

At each face choose a common-state Jacobian Ã and freeze right eigenvectors R and their inverse L. Project conservative deviations into characteristic directions before nonlinear componentwise reconstruction.


$$
\widetilde A=R\Lambda L,\quad LR=I,\quad\delta w_j=L(U_j-U_0),\quad\delta w_f^\pm=\mathcal R^\pm(\{\delta w_j\}),\quad U_f^\pm=U_0+R\delta w_f^\pm.
$$

$$
F_j^\pm=\tfrac12(F(U_j)\pm\alpha U_j),\quad\widehat F_f=R[\mathcal R^+(\{LF_j^+\})+\mathcal R^-(\{LF_j^-\})]\quad\text{(split-flux FD form)}.
$$
Use matching L and R for forward/back transforms. The displays concern two uses—FV states and FD split fluxes—with different evolved quantities. Degenerate eigenbases, normalization, scale-sensitive limiter/WENO ε and density/pressure admissibility need separate treatment.

AUSM-family baseline: separate Mach transport from pressure

For ideal-gas two-dimensional Euler with x-normal faces use a=(a_L+a_R)/2>0, M=u/a and H=(E+p)/ρ. This is the quadratic-Mach/cubic-pressure baseline specified in the original reconstruction chapter.


$$
\mathcal M^\pm(M)=\begin{cases}\tfrac12(M\pm|M|),&|M|\ge1,\\\pm\tfrac14(M\pm1)^2,&|M|\lt1,\end{cases}\quad\mathcal P^\pm(M)=\begin{cases}\tfrac12(1\pm\operatorname{sign}M),&|M|\ge1,\\\tfrac14(M\pm1)^2(2\mp M),&|M|\lt1.\end{cases}
$$

$$
M_f=\mathcal M^+(M_L)+\mathcal M^-(M_R),\quad p_f=p_L\mathcal P^+(M_L)+p_R\mathcal P^-(M_R),
$$

$$
\widehat F=a\left[\max(M_f,0)\begin{pmatrix}\rho\\\rho u\\\rho v\\\rho H\end{pmatrix}_L+\min(M_f,0)\begin{pmatrix}\rho\\\rho u\\\rho v\\\rho H\end{pmatrix}_R\right]+\begin{pmatrix}0\\p_f\\0\\0\end{pmatrix}.
$$
At equal states the Mach splits sum to M and pressure splits to one, recovering the physical flux. AUSM+ and AUSM+-up change splitting, corrections and sound-speed choices. This baseline does not inherit general low-Mach, positivity or carbuncle guarantees.

Rotated hybrid: solve by direction and rotate momentum back

Use a velocity-jump direction n₁ and its perpendicular n₂ for a two-dimensional face normal n. Specify a fallback such as tangential n₁ for a tiny velocity difference. Orient each axis so that its dot product with the face normal is nonnegative.


$$
\alpha_i=n\cdot n_i\ge0,\quad n=\alpha_1n_1+\alpha_2n_2,\qquad T_iU=(\rho,m\cdot n_i,m\cdot t_i,E)^T,
$$

$$
\widehat F_n=\alpha_1T_1^{-1}\mathcal F_{\rm HLLE}(T_1U_L,T_1U_R)+\alpha_2T_2^{-1}\mathcal F_{\rm Roe}(T_2U_L,T_2U_R).
$$
Match direction signs and left/right conventions, rotating momentum back before summation. Equal-state consistency follows from directional linearity of the Euler flux. This is the published educational two-flux composition, not the full optimized 2008 dissipation formula or a general shock-stability proof.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Selected FV/FD variants and code scope](/numerical-methods-atlas/en/read/reconstruction/) · [Wave tracing and AUSM variants](/numerical-methods-atlas/en/read/shock-expansion/) · [Full HLLE, Roe and related formulas](/numerical-methods-atlas/en/read/riemann-fluxes/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- Chi-Wang Shu (1997). Essentially Non-Oscillatory and Weighted Essentially Non-Oscillatory Schemes for Hyperbolic Conservation Laws. https://ntrs.nasa.gov/api/citations/19980007543/downloads/19980007543.pdf
- Bram van Leer (1979). Towards the ultimate conservative difference scheme. V. A second-order sequel to Godunov’s method. https://doi.org/10.1016/0021-9991(79)90145-1
- Yu-Xin Ren (2003). A robust shock-capturing scheme based on rotated Riemann solvers. https://doi.org/10.1016/s0045-7930(02)00114-7
- Nishikawa, Hiroaki and Kitamura, Keiichi (2008). Very simple, carbuncle-free, boundary-layer-resolving, rotated-hybrid Riemann solvers. https://doi.org/10.1016/j.jcp.2007.11.003
