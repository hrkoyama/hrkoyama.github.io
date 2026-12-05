# Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation

Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation

Start with one finite-volume balance and compare the approximations used at a cell interface: exact Godunov fluxes, two-wave HLL and its HLLE speed choice, contact-restoring HLLC, and the characteristic decomposition in Roe fluxes.

Equations: [The common balance and Euler states](#balance) · [Godunov: sample a local Riemann solution](#godunov) · [HLL: two waves and one intermediate state](#hll) · [HLLE: an Einfeldt speed choice for HLL](#hlle) · [HLLC: restore the contact and two star states](#hllc) · [Roe: characteristic dissipation at an averaged state](#roe) · [A stationary-contact algebraic check](#contact-example) · [Reconstruction, time stepping and existing code](#existing-reading)

The common balance and Euler states

Use cell averages on a uniform mesh of width h. One shared flux enters adjacent balances with opposite signs. The displayed step is forward Euler; reconstruction and time integration are separate choices.


$$
\partial_tU+\partial_xF(U)=0,\qquad \bar U_i^{n+1}=\bar U_i^n-\frac{\Delta t}{h}\left(\widehat F_{i+1/2}-\widehat F_{i-1/2}\right),\qquad \widehat F_{i+1/2}=\mathcal F(U_L,U_R).
$$
The example is the one-dimensional perfect-gas Euler system. E is total energy per volume, H is total enthalpy per mass, and c is sound speed. Assume positive density and pressure and gamma greater than one; L and R label interface states.


$$
U=\begin{pmatrix}\rho\\\rho u\\E\end{pmatrix},\quad F(U)=\begin{pmatrix}\rho u\\\rho u^2+p\\u(E+p)\end{pmatrix},\quad E=\frac p{\gamma-1}+\frac12\rho u^2,\quad H=\frac{E+p}\rho,\quad c=\sqrt{\frac{\gamma p}\rho}.
$$
Godunov: sample a local Riemann solution

Construct a local Riemann problem from piecewise-constant left and right states. The original Godunov method samples its exact self-similar solution at the interface, xi=0, and uses that physical flux.


$$
U(x,0)=\begin{cases}U_L,&x0,\end{cases}\qquad \widehat F_G=F\!\left(U^{\rm R}(0;U_L,U_R)\right).
$$
For scalar linear advection, sampling gives the upwind flux. Piecewise-constant reconstruction is first-order in space. Godunov-type methods also use approximate Riemann solvers. The existing released example combines piecewise-constant reconstruction, an approximate flux and SSPRK3, rather than exact Riemann fluxes at every interface.


$$
F(U)=aU:\qquad \widehat F_G=\begin{cases}aU_L,&a\ge0,\\aU_R,&aHLL: two waves and one intermediate state

Choose outer signal estimates S_L<S_R and replace the interior fan by one state. The two conservative jump relations determine that state and its flux. The resulting flux generally differs from the physical flux evaluated at the HLL state.


$$
\begin{gathered}F_{\rm HLL}=F_L+S_L(U_{\rm HLL}-U_L)=F_R+S_R(U_{\rm HLL}-U_R),\\U_{\rm HLL}=\frac{S_RU_R-S_LU_L+F_L-F_R}{S_R-S_L}.\end{gathered}
$$

$$
\widehat F_{\rm HLL}=\begin{cases}F_L,&0\le S_L,\\\dfrac{S_RF_L-S_LF_R+S_LS_R(U_R-U_L)}{S_R-S_L},&S_LThe released Euler HLL example uses Davis-type min/max estimates from both states. HLL does not uniquely specify a speed estimate. With no distinct contact state, contact discontinuities are generally smeared.


$$
S_L=\min(u_L-c_L,u_R-c_R),\qquad S_R=\max(u_L+c_L,u_R+c_R).
$$
HLLE: an Einfeldt speed choice for HLL

HLLE uses the same two-wave flux but specifies an Einfeldt-type estimate. As in the released version, form square-root-density averages of velocity and enthalpy and derive the sound speed from them. The distinction from the displayed HLL example is the outer speeds.


$$
\widetilde u=\frac{\sqrt{\rho_L}u_L+\sqrt{\rho_R}u_R}{\sqrt{\rho_L}+\sqrt{\rho_R}},\quad \widetilde H=\frac{\sqrt{\rho_L}H_L+\sqrt{\rho_R}H_R}{\sqrt{\rho_L}+\sqrt{\rho_R}},\quad \widetilde c^2=(\gamma-1)\left(\widetilde H-\tfrac12\widetilde u^2\right).
$$

$$
S_L=\min(u_L-c_L,\widetilde u-\widetilde c),\qquad S_R=\max(u_R+c_R,\widetilde u+\widetilde c),\qquad \widehat F_{\rm HLLE}=\widehat F_{\rm HLL}(S_L,S_R).
$$
Wave-speed estimates matter in low-density and strong-expansion problems. The formula alone is not a positivity guarantee for arbitrary reconstruction, time stepping, boundaries or CFL numbers. HLLE retains the two-wave structure; HLLC adds a separate contact wave.

HLLC: restore the contact and two star states

Place a contact wave S_M between the outer waves and impose common star pressure and velocity. Equating the star pressures from the momentum jump conditions gives S_M below. The released version uses the Davis-type outer estimates above.


$$
S_M=\frac{p_R-p_L+\rho_Lu_L(S_L-u_L)-\rho_Ru_R(S_R-u_R)}{\rho_L(S_L-u_L)-\rho_R(S_R-u_R)},\qquad p^*=p_K+\rho_K(S_K-u_K)(S_M-u_K),\quad K\in\{L,R\}.
$$
Solve the mass, momentum and energy jumps for each star state. Star energy remains an energy density. Construct each star flux from the conservative jump relation rather than substituting the star vector into the physical flux.


$$
\begin{gathered}\rho_K^*=\rho_K\frac{S_K-u_K}{S_K-S_M},\quad U_K^*=\begin{pmatrix}\rho_K^*\\\rho_K^*S_M\\E_K^*\end{pmatrix},\\E_K^*=\rho_K^*\left[\frac{E_K}{\rho_K}+(S_M-u_K)\left(S_M+\frac{p_K}{\rho_K(S_K-u_K)}\right)\right],\quad F_K^*=F_K+S_K(U_K^*-U_K).\end{gathered}
$$

$$
\widehat F_{\rm HLLC}=\begin{cases}F_L,&0\le S_L,\\F_L^*,&S_LThese equations describe the nondegenerate, one-dimensional perfect-gas construction. Small denominators and nonphysical star states require separate robustness treatment; they do not establish vacuum support or unconditional positivity in the released HLLC code.

Roe: characteristic dissipation at an averaged state

A conservative linearization satisfies the flux-difference identity below. Use the Roe averages above to form eigenvalues and right eigenvectors, decompose the state jump into three characteristic waves, and build the numerical dissipation.


$$
\widetilde A\Delta U=\Delta F,\quad \Delta U=\sum_{k=1}^3\alpha_kr_k,\quad \widehat F_{\rm Roe}=\frac{F_L+F_R}{2}-\frac12\sum_{k=1}^3|\lambda_k|\alpha_kr_k,\quad \lambda=(\widetilde u-\widetilde c,\widetilde u,\widetilde u+\widetilde c).
$$

$$
r_1=\begin{pmatrix}1\\\widetilde u-\widetilde c\\\widetilde H-\widetilde u\widetilde c\end{pmatrix},\quad r_2=\begin{pmatrix}1\\\widetilde u\\\tfrac12\widetilde u^2\end{pmatrix},\quad r_3=\begin{pmatrix}1\\\widetilde u+\widetilde c\\\widetilde H+\widetilde u\widetilde c\end{pmatrix}.
$$
Delta denotes right minus left. For the perfect gas, the pressure-jump expression below equals p_R-p_L and matches the released implementation. The symbol rDeltaU is only a shorthand for the momentum jump after subtracting mean advection.


$$
\begin{gathered}\Delta p=(\gamma-1)\left(\Delta E-\widetilde u\Delta(\rho u)+\tfrac12\widetilde u^2\Delta\rho\right),\quad r\Delta u=\Delta(\rho u)-\widetilde u\Delta\rho,\\\alpha_1=\frac{\Delta p-\widetilde c\,r\Delta u}{2\widetilde c^2},\quad \alpha_2=\Delta\rho-\frac{\Delta p}{\widetilde c^2},\quad \alpha_3=\frac{\Delta p+\widetilde c\,r\Delta u}{2\widetilde c^2}.\end{gathered}
$$
Raw Roe fluxes can admit an entropy-violating transonic expansion. The released variant smooths only acoustic eigenvalue magnitudes, using delta=0.1 times the Roe sound speed, and leaves the contact magnitude unchanged. This is separate from preserving positive density and pressure.


$$
|\lambda|_\delta=\begin{cases}(\lambda^2+\delta^2)/(2\delta),&|\lambda|0,\quad k=1,3.
$$
A stationary-contact algebraic check

Set both velocities to zero and both pressures to p0, with unequal densities. Both energy densities equal p0/(gamma-1). HLL with symmetric outer speeds produces the mass flux below. HLLC has S_M=0; Roe assigns the density jump to a zero-speed contact. Both retain the contact flux (0,p0,0).


$$
F_L=F_R=\begin{pmatrix}0\\p_0\\0\end{pmatrix},\quad (\widehat F_{\rm HLL})_\rho=-\frac{s}{2}(\rho_R-\rho_L),\quad (\widehat F_{\rm HLLC})_\rho=(\widehat F_{\rm Roe})_\rho=0.
$$
This is an algebraic comparison at one interface, not a new simulation or a universal ranking for shocks, low densities or multidimensional problems.

Reconstruction, time stepping and existing code

Continue to the DG/MUSCL/WENO chapter for unknowns and interface reconstruction, and to stability for CFL restrictions. Distinguish the interface flux from the complete high-order update.

[DG / MUSCL / WENO](/numerical-methods-atlas/en/read/dg-muscl-weno/#numerical-flux) · [CFL](/numerical-methods-atlas/en/read/stability/) · [riemann.py](/code/numerical-methods-atlas/2026-11-21/numart/riemann.py)

## Publication scope

This update adds mathematical exposition and navigation. Existing numerical code, fixed inputs, references, tolerances and immutable distributions are retained. Algebraic and analytic illustrations are not new numerical verification runs.

## Sources

- Eleuterio F. Toro (2012). The HLLC Riemann Solver. https://www.prague-sum.com/download/2012/Toro_2-HLLC-RiemannSolver.pdf
- David I. Ketcheson, Randall J. LeVeque and Mauricio J. del Razo (2020). Riemann Problems and Jupyter Solutions: Approximate solvers for the Euler equations of gas dynamics. https://www.clawpack.org/riemann_book/html/Euler_approximate.html
- S. K. Godunov (1959). A difference method for numerical calculation of discontinuous solutions of the equations of hydrodynamics. https://www.mathnet.ru/eng/sm4873

<!-- method-explanations-markdown -->
## Equation notes and applicability

### Selecting the entropy solution

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/riemann-fluxes/#godunov)

A weak Riemann solution alone need not select a unique flux. For a convex scalar flux f, the entropy Godunov flux is

$$
\widehat f_G(u_L,u_R)=\begin{cases}\displaystyle\min_{u\in[u_L,u_R]}f(u),&u_L\le u_R,\\\displaystyle\max_{u\in[u_R,u_L]}f(u),&u_L>u_R.\end{cases}
$$

$$
f(u)=u^2/2,\quad u_L<0<u_R\quad\Longrightarrow\quad \widehat f_G=0.
$$

The example is a transonic Burgers rarefaction. Its flux differs from averaging the two fluxes or accepting an expansion shock. This scalar convex formula is not a general Euler or MHD Riemann solver.

<!-- /method-explanations-markdown -->
