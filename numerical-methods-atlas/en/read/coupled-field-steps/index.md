# Coupled fields and particles: shared edges, walls, forces and collisions

Coupled fields and particles: shared edges, walls, forces and collisions

Even with the same conserved quantities, variable placement, wall reflection, particle forces and collision probability models differ. Follow minimal definitions and the precise scope of conservation and constraints.

CT: cancel discrete divergence with shared edge electric fields

On a two-dimensional Cartesian mesh put Bx on x faces, By on y faces and Ez on corners. Update normal magnetic fluxes using shared Faraday line integrals.


$$
\begin{aligned}B_{x,i+1/2,j}^{n+1}&=B_{x,i+1/2,j}^{n}-\frac{\Delta t}{\Delta y}(E_{z,i+1/2,j+1/2}-E_{z,i+1/2,j-1/2}),\\B_{y,i,j+1/2}^{n+1}&=B_{y,i,j+1/2}^{n}+\frac{\Delta t}{\Delta x}(E_{z,i+1/2,j+1/2}-E_{z,i-1/2,j+1/2}).\end{aligned}
$$

$$
(D_h\cdot B)_{ij}=\frac{B_{x,i+1/2,j}-B_{x,i-1/2,j}}{\Delta x}+\frac{B_{y,i,j+1/2}-B_{y,i,j-1/2}}{\Delta y},\quad\frac{D_h\cdot(B^{n+1}-B^n)}{\Delta t}=-D_xD_yE_z+D_yD_xE_z=0.
$$
Mixed differences cancel because precisely the same corner value enters both directions. Nonzero initial divergence is retained, not removed. Arithmetic versus upwind CT, cell-centered divergence diagnostics and MHD-flux stability are separate choices.

GLM: transport divergence as a damped wave

First isolate the cleaning subsystem with constant ch>0 and α≥0, then combine it with the induction update.


$$
\partial_t B+\nabla\psi=0,\quad\partial_t\psi+c_h^2\nabla\cdot B=-\alpha\psi,\quad d=\nabla\cdot B,
$$

$$
\partial_t^2d+\alpha\partial_td-c_h^2\Delta d=0,\qquad \psi(t+h)=e^{-\alpha h}\psi(t)\quad\text{for the isolated damping substep}.
$$
Take divergence of the first equation and a time derivative to obtain the wave equation. This differs from CT’s discrete-identity constraint preservation. Fix cleaning CFL, split damping versus numerical diffusion and whether ψ contributes to energy; do not transfer guarantees to every GLM/EGLM form.

Halfway bounce-back: return the opposite population

Use lattice units Δx=Δt=1 and a stationary planar wall. Reflect the post-collision population directed from fluid node x_f toward solid back into the opposite velocity at the same fluid node.


$$
c_{\bar q}=-c_q,\quad x_w=x_f+c_q/2,\qquad f_{\bar q}(x_f,t+1)=f_q^{\rm post}(x_f,t).
$$
The wall is half a lattice link from the fluid node. Momentum exchange follows from reversal. Moving-wall corrections, curved-wall intersections, other collisions and force/boundary compatibility require additional design.

Electrostatic PIC: close deposition, field and leapfrog updates

Use CIC weights Sᵢ in a periodic electrostatic system with stationary background ρ_bg. Define the displayed Poisson and derivative consistently with the selected mesh symbols and boundaries.


$$
\rho_i=\rho_{\rm bg}+\frac1{\Delta V}\sum_pw_pq_pS_i(x_p),\quad-\epsilon_0\Delta_h\phi=\rho,\quad E_h=-D_h\phi,\quad E_p=\sum_iS_i(x_p)E_i.
$$

$$
v_p^{n+1/2}=v_p^{n-1/2}+\Delta t\,(q_p/m_p)E_p^n,\quad x_p^{n+1}=x_p^n+\Delta t\,v_p^{n+1/2}.
$$
Periodic Poisson requires zero net charge and a potential gauge. Initialize half-time velocities consistently and distinguish plasma oscillations, finite-grid heating and particle noise. Charge conservation alone does not establish trajectory accuracy or exact energy conservation. The existing case is one-dimensional cold-electron electrostatic PIC, not electromagnetic PIC.

GSPH: pair Riemann states and symmetric kernel overlap

Use a Gaussian kernel and linear specific-volume overlap. Let ρᵢ=ΣⱼmⱼW(xᵢ−xⱼ,hᵢ), Vᵢ=1/ρᵢ and rᵢⱼ>0. Share the pair Riemann pressure P* and consistently oriented physical star velocity v*.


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
The kernel derivative holds each pair’s h fixed. Common h reduces A to 2V²∇W. The last identities use semidiscrete pair antisymmetry; finite steps also need consistent time centering. Assess h choice, density iteration, boundaries, orientation and particle-layout error separately. This is not merely replacing ordinary SPH pressure with P*.

Radiation transfer: angular discretization and moment closure

For a grey static medium use emissivity η, κ≥0, light speed c and intensity I. Discretizing angles directly differs from evolving E,F and closing P.


$$
c^{-1}I_t+\Omega\cdot\nabla I=\eta-\kappa I,\quad E=c^{-1}\int I\,d\Omega,\quad F=\int\Omega I\,d\Omega,\quad P=c^{-1}\int\Omega\Omega^T I\,d\Omega.
$$

$$
\mu_m>0:\quad\frac{\mu_m}{h}(I_{m,i}-I_{m,i-1})+\kappa_iI_{m,i}=\eta_i,\quad I_{m,i}=\frac{\eta_i+(\mu_m/h)I_{m,i-1}}{\kappa_i+\mu_m/h}\quad\text{(steady upwind sweep)}.
$$

$$
P=DE,\quad D=\frac{1-\chi}{2}I_3+\frac{3\chi-1}{2}nn^T,\quad\chi=\frac{3+4f^2}{5+2\sqrt{4-3f^2}},\quad f=|F|/(cE),\quad n=F/|F|\quad\text{(M1)}.
$$
Sweep μ<0 directions from the right. M1 requires E>0 and 0≤f≤1, using D=I₃/3 at F=0. Grey denotes frequency integration, not diffusion, M1 or VEF. Crossing beams, diffusion limits, scattering iteration and matter-energy coupling need separate verification.

DSMC: separate motion from stochastic collisions

Let N_c particles of common statistical weight F_N occupy a cell of volume V_c. Show a representative no-time-counter selection using a bound on gσ and equal-mass elastic scattering.


$$
N_{\rm cand}^*=\frac{N_c(N_c-1)}2\frac{F_N(g\sigma)_{\max}\Delta t}{V_c},\qquad P_{\rm accept}=\frac{g\sigma(g)}{(g\sigma)_{\max}}.
$$

$$
V=(v_i+v_j)/2,\quad g=|v_i-v_j|,\quad v_i^*=V+(g/2)n,\quad v_j^*=V-(g/2)n,\quad |n|=1,
$$

$$
v_i^*+v_j^*=v_i+v_j,\qquad |v_i^*|^2+|v_j^*|^2=|v_i|^2+|v_j|^2.
$$
Round the expected candidate count without bias, for example by a Bernoulli draw for its fractional part; select pairs and scattering by the model. Isotropic scattering draws n uniformly on the sphere. Do not silently clip an invalid upper-bound ratio to one. Resolve cell and collision scales. Existing homogeneous Maxwell-molecule rounds are distinct from spatial NTC transport.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Existing CT/GLM scope](/numerical-methods-atlas/en/read/mhd/) · [Full BGK and Guo updates](/numerical-methods-atlas/en/read/lattice-boltzmann/) · [GSPH sources and extensions](/numerical-methods-atlas/en/read/gsph/) · [Fixed particle examples](/numerical-methods-atlas/en/read/validation-continuum-particle-controls/) · [Radiation models and releases](/numerical-methods-atlas/en/read/radiation-transport/) · [Collision-model scope](/numerical-methods-atlas/en/read/dsmc/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- L. H. Auer and Dimitri Mihalas (1970). On the Use of Variable Eddington Factors in Non-LTE Stellar Atmospheres Computations. https://doi.org/10.1093/mnras/149.1.65
- M. Aaron Skinner and Eve C. Ostriker (2013). A Two-moment Radiation Hydrodynamics Module in Athena Using a Time-explicit Godunov Method. https://doi.org/10.1088/0067-0049/206/2/21
- Shu-ichiro Inutsuka (2002). Reformulation of Smoothed Particle Hydrodynamics with Riemann Solver: author preprint. https://arxiv.org/pdf/astro-ph/0206401

<!-- method-explanations-markdown -->
## Equation notes and applicability

### Moment evolution obtained by angular integration

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/coupled-field-steps/#radiation-transport)

Use E=c⁻¹∫I dΩ, F=∫ΩI dΩ and P=c⁻¹∫ΩΩI dΩ as above. Take isotropic η, angle-independent absorption κ and no scattering.

$$
\frac1c\partial_tI+\Omega\cdot\nabla I=\eta-\kappa I\quad\Longrightarrow\quad \partial_tE+\nabla\cdot F=4\pi\eta-c\kappa E,\qquad \partial_tF+c^2\nabla\cdot P=-c\kappa F.
$$

$$
P=DE,\quad D\simeq I_3/3,\quad\partial_tF\simeq0\quad\Longrightarrow\quad F\simeq-\frac{c}{3\kappa}\nabla E\quad(\kappa>0).
$$

The diffusion law adds optically thick, nearly isotropic and quasistationary-flux assumptions. M1 uses the stated D and need not represent crossing beams. Scattering changes moment source terms; this continuous limit alone does not prove an asymptotic-preserving discretization.

### Scales required for local collision sampling

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/coupled-field-steps/#dsmc)

The representative model is dilute-gas binary Boltzmann collisions. With F_N molecules per simulator, N_c simulators and cell volume V, estimate number density and mean collision time by

$$
n\simeq F_NN_c/V,\qquad \tau_{\rm coll}^{-1}\simeq n\langle g\sigma(g)\rangle,\qquad \Delta t/\tau_{\rm coll}\ll1.
$$

Resolve cell transit time as well. Collision cells should be no larger than the mean-free-path scale and should resolve macroscopic gradients. These locality conditions are not a single universal constant threshold for every cross section or nonequilibrium distribution. Particle count and statistical uncertainty remain separate.

[SPARTA compute dt/grid](https://sparta.github.io/doc/compute_dt_grid.html) Selected collision-time and cell-transit timestep restrictions.

<!-- /method-explanations-markdown -->
