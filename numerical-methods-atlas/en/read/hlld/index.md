# HLLD: construct a five-wave, four-intermediate-state flux from MHD conservation

HLLD: construct a five-wave, four-intermediate-state flux from MHD conservation

Start from ideal-MHD states and physical fluxes, then construct the contact speed, outer star states, inner Alfvén states and final flux selection. Degeneracies and the existing implementation’s HLLE fallback are explicit.

Jump to equations: [Conserved variables, physical flux and normal magnetic field](#mhd-state) · [Seven characteristic waves and outer speed estimates](#mhd-waves) · [The HLLD five-wave approximation: contact speed and densities](#hlld) · [Inside the fast waves: tangential velocity, field and energy](#hlld-star) · [Inside the Alfvén waves: two double-star states](#hlld-double-star) · [Build fluxes from jumps and select the state at zero speed](#hlld-flux) · [Degeneracies, invalid stars and implementation handling](#hlld-degeneracies) · [Compare HLL/HLLC and follow existing MHD code](#existing-reading)

Conserved variables, physical flux and normal magnetic field

Take x as the face-normal direction, with magnetic permeability μ₀=1, ideal-gas γ>1, ρ>0 and p>0. E is total energy per unit volume. A finite-volume update uses the same face flux with opposite signs in adjacent cells.


$$
\partial_tU+\partial_xF(U)=0,\qquad\bar U_i^{n+1}=\bar U_i^n-\frac{\Delta t}{h}(\widehat F_{i+1/2}-\widehat F_{i-1/2}).
$$

$$
\begin{gathered}U=(\rho,\rho u,\rho v,\rho w,E,B_n,B_y,B_z)^T,\quad\boldsymbol v=(u,v,w),\quad\boldsymbol B=(B_n,B_y,B_z),\\E=\frac{p}{\gamma-1}+\tfrac12\rho|\boldsymbol v|^2+\tfrac12|\boldsymbol B|^2,\qquad p_T=p+\tfrac12|\boldsymbol B|^2.\end{gathered}
$$

$$
F(U)=\begin{pmatrix}\rho u\\\rho u^2+p_T-B_n^2\\\rho uv-B_nB_y\\\rho uw-B_nB_z\\(E+p_T)u-B_n(\boldsymbol v\cdot\boldsymbol B)\\0\\uB_y-vB_n\\uB_z-wB_n\end{pmatrix}.
$$
The eight-component ordering matches published hlld.py. In one dimension, ∇·B=0 makes B_n a common constant with zero flux in that component. The constrained physical system has seven waves. Multidimensional divergence control requires a separate discretization.

Seven characteristic waves and outer speed estimates

Here a is the sound speed, c_f and c_s the fast and slow magnetosonic speeds, and c_a the normal Alfvén speed. The plus and minus signs correspond to f and s. Evaluate them separately in the left and right states; characteristic speeds may coincide.


$$
\begin{gathered}a^2=\gamma p/\rho,\quad b^2=|\boldsymbol B|^2/\rho,\quad b_n^2=B_n^2/\rho,\\c_{f,s}^{\,2}=\tfrac12\left[a^2+b^2\pm\sqrt{(a^2+b^2)^2-4a^2b_n^2}\right],\quad c_a=|B_n|/\sqrt\rho,\\\lambda=(u-c_f,u-c_a,u-c_s,u,u+c_s,u+c_a,u+c_f).\end{gathered}
$$
The HLLD five-wave approximation: contact speed and densities

HLL uses one state between two outer waves. HLLD assumes a common internal normal velocity u and total pressure p_T, and introduces four intermediate states separated by two fast waves, two Alfvén waves and one contact. It does not independently restore the two slow magnetosonic waves. Strict inequalities below describe a nondegenerate fan; degeneracy allows equality.


$$
\begin{gathered}S_L\lt S_L^*\lt S_M\lt S_R^*\lt S_R,\\U_L\ \big|_{S_L}\ U_L^*\ \big|_{S_L^*}\ U_L^{**}\ \big|_{S_M}\ U_R^{**}\ \big|_{S_R^*}\ U_R^*\ \big|_{S_R}\ U_R,\\u_K^*=u_K^{**}=S_M,\quad p_{T,K}^*=p_{T,K}^{**}=p_T^*,\quad K=L,R.\end{gathered}
$$
Use the conservative jump relation at each wave. Star fluxes are constructed from these relations; they should not be identified with direct physical-flux evaluations after recomputing a thermodynamic pressure from a star state.


$$
S\,(U^{\rm right}-U^{\rm left})=F^{\rm right}-F^{\rm left}.
$$
Choose the Davis-type outer speeds used by the published implementation. Equating the common p_T* obtained from the left and right normal-momentum jumps gives S_M. K denotes L or R.


$$
\begin{gathered}S_L=\min(u_L-c_{f,L},u_R-c_{f,R}),\quad S_R=\max(u_L+c_{f,L},u_R+c_{f,R}),\\d_K=S_K-u_K,\qquad S_M=\frac{\rho_Rd_Ru_R-\rho_Ld_Lu_L+p_{T,L}-p_{T,R}}{\rho_Rd_R-\rho_Ld_L}.\end{gathered}
$$
The momentum jump supplies total pressure and the mass jump supplies star density. The implementation averages the left and right total-pressure expressions, which coincide in exact arithmetic.


$$
p_T^*=p_{T,K}+\rho_Kd_K(S_M-u_K),\qquad\rho_K^*=\rho_K\frac{d_K}{S_K-S_M}.
$$
Inside the fast waves: tangential velocity, field and energy

Write v_t=(v,w) and B_t=(B_y,B_z). Tangential momentum and induction give the following coupled equations. Their coupling is essential for MHD.


$$
\begin{gathered}\rho_K^*(S_K-S_M)\boldsymbol v_{t,K}^*+B_n\boldsymbol B_{t,K}^*=\rho_Kd_K\boldsymbol v_{t,K}+B_n\boldsymbol B_{t,K},\\(S_K-S_M)\boldsymbol B_{t,K}^*+B_n\boldsymbol v_{t,K}^*=d_K\boldsymbol B_{t,K}+B_n\boldsymbol v_{t,K}.\end{gathered}
$$
Substitute ρ_K*(S_K−S_M)=ρ_Kd_K and eliminate the coupled unknowns. The tangential components share denominator D_K; direct division is invalid when it vanishes.


$$
\begin{gathered}D_K=\rho_Kd_K(S_K-S_M)-B_n^2,\\\boldsymbol v_{t,K}^*=\boldsymbol v_{t,K}-\frac{B_n\boldsymbol B_{t,K}(S_M-u_K)}{D_K},\\\boldsymbol B_{t,K}^*=\boldsymbol B_{t,K}\frac{\rho_Kd_K^2-B_n^2}{D_K}.\end{gathered}
$$
The energy jump gives E_K*, including total-pressure work and the change in the velocity–field inner product. Here v_K*=(S_M,v_t,K*) and B_K*=(B_n,B_t,K*).


$$
E_K^*=\frac{d_KE_K-p_{T,K}u_K+p_T^*S_M+B_n(\boldsymbol v_K\cdot\boldsymbol B_K-\boldsymbol v_K^*\cdot\boldsymbol B_K^*)}{S_K-S_M}.
$$
Inside the Alfvén waves: two double-star states

Assume B_n≠0 and positive star densities. Density and normal velocity remain unchanged across an Alfvén wave. Requiring common tangential velocity and field across the contact determines the double-star states while retaining different left and right densities.


$$
q_K=\sqrt{\rho_K^*},\quad\sigma=\operatorname{sgn}(B_n),\quad S_L^*=S_M-\frac{|B_n|}{q_L},\quad S_R^*=S_M+\frac{|B_n|}{q_R},\quad\rho_K^{**}=\rho_K^*.
$$
Insert the Alfvén speeds into the tangential jump relations. Solving these two relations explains the square-root-density weights and the normal-field sign in the common tangential state.


$$
\begin{gathered}\boldsymbol v_t^{**}-\boldsymbol v_{t,L}^*=\frac{\sigma}{q_L}(\boldsymbol B_t^{**}-\boldsymbol B_{t,L}^*),\\\boldsymbol v_t^{**}-\boldsymbol v_{t,R}^*=\frac{\sigma}{q_R}(\boldsymbol B_{t,R}^*-\boldsymbol B_t^{**}).\end{gathered}
$$

$$
\begin{gathered}\boldsymbol v_t^{**}=\frac{q_L\boldsymbol v_{t,L}^*+q_R\boldsymbol v_{t,R}^*+\sigma(\boldsymbol B_{t,R}^*-\boldsymbol B_{t,L}^*)}{q_L+q_R},\\\boldsymbol B_t^{**}=\frac{q_L\boldsymbol B_{t,R}^*+q_R\boldsymbol B_{t,L}^*+\sigma q_Lq_R(\boldsymbol v_{t,R}^*-\boldsymbol v_{t,L}^*)}{q_L+q_R}.\end{gathered}
$$
The two energy corrections have opposite signs, as fixed by the left and right Alfvén jump relations. Define v**=(S_M,v_t**) and B**=(B_n,B_t**).


$$
\begin{gathered}E_L^{**}=E_L^*-\sigma q_L(\boldsymbol v_L^*\cdot\boldsymbol B_L^*-\boldsymbol v^{**}\cdot\boldsymbol B^{**}),\\E_R^{**}=E_R^*+\sigma q_R(\boldsymbol v_R^*\cdot\boldsymbol B_R^*-\boldsymbol v^{**}\cdot\boldsymbol B^{**}).\end{gathered}
$$
These formulas determine all four intermediate conserved states. The following vectors have eight components, with pairs of tangential components grouped together.


$$
U_K^*=(\rho_K^*,\rho_K^*S_M,\rho_K^*\boldsymbol v_{t,K}^*,E_K^*,B_n,\boldsymbol B_{t,K}^*)^T,\quad U_K^{**}=(\rho_K^*,\rho_K^*S_M,\rho_K^*\boldsymbol v_t^{**},E_K^{**},B_n,\boldsymbol B_t^{**})^T.
$$
Build fluxes from jumps and select the state at zero speed

Construct fluxes from the outside inward. The double-star correction uses the Alfvén speed S_K*. Select the numerical interface flux from the interval containing x/t=0.


$$
F_K^*=F_K+S_K(U_K^*-U_K),\qquad F_K^{**}=F_K^*+S_K^*(U_K^{**}-U_K^*).
$$

$$
\widehat F_{\rm HLLD}=\begin{cases}F_L,&0\le S_L,\\F_L^*,&S_L\lt 0\le S_L^*,\\F_L^{**},&S_L^*\lt 0\le S_M,\\F_R^{**},&S_M\lt 0\lt S_R^*,\\F_R^*,&S_R^*\le0\lt S_R,\\F_R,&S_R\le0.\end{cases}
$$
Using the same selected face flux with opposite signs in adjacent cells yields finite-volume conservation. Reconstruction, time integration, boundaries, CFL restrictions and CT/GLM coupling impose further conditions on the complete update.

Degeneracies, invalid stars and implementation handling

At B_n=0 the Alfvén waves coalesce with S_M; four distinct intermediate states are no longer required. The implementation replaces U_K** by U_K* for sufficiently small B_n. For small D_K it retains the original K-side tangential velocity and field. These are implementation branches, not a proof of the correct limit for every degeneracy.

The dated published hlld.py uses the following tests, respectively. They document existing nondimensional-code conventions; they are not new recommended tolerances or changes.


$$
|D_K|\lt 10^{-10}\max(|p_T^*|,10^{-30}),\qquad B_n^2\lt 10^{-20}\max(|p_T^*|,10^{-30}).
$$
The code checks star-state density, internal energy and flux finiteness. If a nonfinite flux or a nonphysical intermediate state occurs while the outer fan straddles zero, that face uses the existing HLLE branch. hlle_fallback_faces and degenerate_faces count different events.


$$
\mathcal E(U)=E-\frac{|\rho\boldsymbol v|^2}{2\rho}-\tfrac12|\boldsymbol B|^2,\qquad \rho>0,\quad\mathcal E(U)>0.
$$
These local fallbacks alone do not establish positivity or entropy stability for every reconstruction, integrator or mesh. HLLD does not independently restore slow magnetosonic waves or automatically remove magnetic divergence.

Compare HLL/HLLC and follow existing MHD code

Compare the Euler HLLC contact restoration in the Riemann-flux chapter. Consult the existing MHD chapter for the model, boundaries and dated measurement/verification scope. Distinguish this derivation from previous execution records.

[HLL, HLLE, HLLC and Roe equations](/numerical-methods-atlas/en/read/riemann-fluxes/#hllc) · [Existing MHD reading and verification](/numerical-methods-atlas/en/read/mhd/) · [Reconstruction and DG connection](/numerical-methods-atlas/en/read/dg-muscl-weno/#numerical-flux) · [Dated hlld.py](/code/numerical-methods-atlas/2026-11-21/numart/hlld.py)

## Publication scope

This update adds derivations and navigation while retaining existing numerical code, inputs, tolerances, releases and saved results. No solver or numerical verification was newly run; algebraic illustrations are not measured results.

## Sources

- T. Miyoshi and K. Kusano (2005). A multi-state HLL approximate Riemann solver for ideal magnetohydrodynamics. https://doi.org/10.1016/j.jcp.2005.02.017
- T. Miyoshi, T. Minoshima and Y. Matsumoto (2026). CANS+ 1.4: approximate Riemann solvers for MHD, HLLD section. https://www.astro.phys.s.chiba-u.ac.jp/cans/doc/riemann.html
