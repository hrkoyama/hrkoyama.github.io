# Thermostat equations: fluctuations, friction and pair momentum

Thermostat equations: fluctuations, friction and pair momentum

Use physical momenta p, K=Σpᵢ²/(2mᵢ), f effective momentum degrees and target T₀. Match removal of flow and constraints when counting degrees. Mean temperature, canonical invariance, finite-time exploration and dynamical correlations are separate criteria.

Simple rescaling: fix K

Multiply every momentum by a common factor computed from instantaneous temperature. This operation does not change its direction.


$$
T=\frac{2K}{fk_B},\quad\alpha=\sqrt{T_0/T},\quad p_i^+=\alpha p_i,\quad K^+=\frac{fk_BT_0}{2}.
$$

$$
\operatorname{Var}_{\rm canonical}(K)=\frac f2(k_BT_0)^2,\qquad \operatorname{Var}(K^+)=0\quad\text{immediately after rescaling}.
$$
Specify the application interval and handle K=0. Reaching the target does not reproduce canonical kinetic-energy fluctuations.

Berendsen: discretize relaxation of the temperature difference

Forward-discretize a bath-only temperature relaxation and rescale velocity by the square root of the kinetic-energy ratio. This control parameter is not generally the full system’s relaxation time including energy exchange with potential energy.


$$
\dot T=(T_0-T)/\tau_T,\quad\alpha=\sqrt{1+\frac h{\tau_T}(T_0/T-1)},\qquad p_i^+=\alpha p_i.
$$
Keep the square-root argument positive and state any scaling bounds. Suppressing kinetic-temperature fluctuations prevents interpreting this as an exact canonical sampler.

Andersen: independently redraw momenta at collisions

For a Poisson bath of collision rate ν, use the probability of at least one collision during h, redrawing each Cartesian momentum component of selected particles.


$$
P_{\rm coll}=1-e^{-\nu h},\qquad p_{i\alpha}^+=\sqrt{m_i k_BT_0}\,R_{i\alpha},\quad R_{i\alpha}\sim N(0,1)\ \text{independently}.
$$
Without a collision the bath is the identity. Independent-particle collisions do not conserve total momentum and alter velocity correlations and transport. Canonical invariance does not imply finite-time mixing.

Langevin: match friction to noise

Use independent Wiener processes for local baths. O denotes an Ornstein–Uhlenbeck bath with force/position evolution separated; this substep has an exact transition.


$$
dq_i=\frac{p_i}{m_i}dt,\qquad dp_i=F_i\,dt-\gamma_i p_i\,dt+\sqrt{2\gamma_i m_i k_BT_0}\,dW_i.
$$

$$
O_h:\quad p_i^+=e^{-\gamma_i h}p_i+\sqrt{m_i k_BT_0(1-e^{-2\gamma_i h})}\,R_i.
$$
BAOAB and related integrators compose this bath with kick/drift substeps. Increasing friction also changes physical-time correlations. Assess finite-step configuration/momentum biases and correlations separately.

Nosé: extended Hamiltonian and time transformation

Use s>0, virtual momenta π, bath momentum p_s and virtual time τ. The coefficient g_N depends on the time and sampling measure; here choose g_N=f to match the real-time canonical invariant density in the next section. Define K using physical p=π/s.


$$
H_N=\sum_i\frac{\pi_i^2}{2m_i s^2}+V(q)+\frac{p_s^2}{2Q}+g_Nk_BT_0\log s,\qquad dt=d\tau/s,\quad p_i=\pi_i/s.
$$

$$
\frac{dq_i}{d\tau}=\frac{\pi_i}{m_i s^2},\quad\frac{d\pi_i}{d\tau}=F_i,\quad\frac{ds}{d\tau}=p_s/Q,\quad\frac{dp_s}{d\tau}=\frac{2K-g_Nk_BT_0}{s}.
$$
The extended-energy-shell measure in the original virtual-time convention produces an f+1 coefficient. The real-time Nosé–Hoover canonical invariant density below uses f. Do not equate those coefficients without fixing the sampling clock/measure. Conserving extended energy alone does not establish ergodicity.

Nosé–Hoover: evolve a real-time friction variable

Make the friction rate ζ dynamical, responding to the kinetic-energy deviation. Positive bath mass Q sets the response scale.


$$
\dot q_i=p_i/m_i,\quad\dot p_i=F_i-\zeta p_i,\qquad Q\dot\zeta=2K-fk_BT_0.
$$

$$
\rho(q,p,\zeta)\propto\exp[-\beta(H(q,p)+Q\zeta^2/2)],\quad\beta=(k_BT_0)^{-1},\quad\nabla\cdot\dot z=-f\zeta.
$$
Substitution into stationary Liouville verifies the displayed invariant density, but a single trajectory need not explore it. Check harmonic-system nonergodicity and Q, timestep and initial-state dependence.

Nosé–Hoover chains: thermostat the bath variables

Use L friction rates ζⱼ and positive masses Qⱼ. The first bath controls f physical momentum degrees; each later bath controls the preceding one-dimensional bath.


$$
\dot p_i=F_i-\zeta_1p_i,\quad\dot q_i=p_i/m_i,\qquad \dot\zeta_1=\frac{2K-fk_BT_0}{Q_1}-\zeta_2\zeta_1,
$$

$$
\dot\zeta_j=\frac{Q_{j-1}\zeta_{j-1}^2-k_BT_0}{Q_j}-\zeta_{j+1}\zeta_j\quad(2\le j\le L),\qquad\zeta_{L+1}=0.
$$
For L=1 set ζ₂=0, recovering the single bath. Chains can improve exploration without proving universal ergodicity. Assess chain length, masses, splitting integrator and substeps together.

Gaussian isokinetic: derive the multiplier from dK/dt=0

Add constraint friction −αp parallel to momentum, holding K constant in continuous time.


$$
\dot q_i=p_i/m_i,\quad\dot p_i=F_i-\alpha p_i,\quad\dot K=\sum_i(p_i/m_i)\cdot F_i-2\alpha K=0,\quad\alpha=\frac{\sum_i(p_i/m_i)\cdot F_i}{2K}.
$$
The ratio is undefined at K=0. Fixed K differs from the full canonical phase-space distribution with finite-degree fluctuations; configurational-distribution claims require their own degrees/measure conditions. Measure discrete constraint drift separately.

GLE: memory/noise or an extended OU system

For one component, consider convolution friction. Compare classical equilibrium fluctuation–dissipation with a Markov representation using auxiliaries u=(p,s).


$$
\dot p(t)=F(t)-\int_{-\infty}^{t}K(t-t\prime)p(t\prime)dt\prime+\eta(t),\qquad\langle\eta(t)\eta(t\prime)\rangle=mk_BT_0K(|t-t\prime|).
$$

$$
du=(F,0)^Tdt-Au\,dt+B\,dW,\qquad AC+CA^T=BB^T,\quad C_{pp}=mk_BT_0.
$$
Require stable A, positive definite C and positive semidefinite BBᵀ, with consistent initial auxiliaries/noise. Eliminating auxiliaries produces an effective memory kernel. Nonequilibrium quantum-bath approximations differ from classical canonical fluctuation–dissipation and from electronic-structure calculations.

DPD: match symmetric pair noise and dissipation

Let eᵢⱼ=(rᵢ−rⱼ)/rᵢⱼ and vᵢⱼ=vᵢ−vⱼ. Within the cutoff use the same Wiener increment Wᵢⱼ=Wⱼᵢ for equal and opposite pair impulses.


$$
dp_i|_{ij}=-\gamma w_D(r_{ij})(v_{ij}\cdot e_{ij})e_{ij}dt+\sigma w_R(r_{ij})e_{ij}dW_{ij},\qquad dp_j|_{ij}=-dp_i|_{ij}.
$$

$$
w_D=w_R^2,\quad\sigma^2=2\gamma k_BT_0,\qquad d(p_i+p_j)|_{ij}=0.
$$
Weights vanish outside the cutoff; coincident particles require a separate direction rule. Pair momentum is conserved while energy exchanges with the bath. Finite-step stochastic integration, weights and friction affect temperature bias and transport.

Lowe–Andersen: redraw a relative component while retaining the pair center of mass

Apply a collision to a neighboring pair with probability 1−exp(−νh). Redraw the radial relative velocity u from the Maxwell distribution for reduced mass μ.


$$
\mu=\frac{m_im_j}{m_i+m_j},\quad u=(v_i-v_j)\cdot e_{ij},\quad u^*=\sqrt{k_BT_0/\mu}\,R,\quad R\sim N(0,1),
$$

$$
J=\mu(u^*-u)e_{ij},\qquad p_i^+=p_i+J,\quad p_j^+=p_j-J.
$$
The pair’s total momentum and tangential relative velocity are unchanged. Unlike independent-particle Andersen collisions, neighbor radius, pair ordering and collision rate influence transport. Momentum conservation alone does not reproduce original physical-time correlations.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Existing exact CSVR bath, distributions and correlations](/numerical-methods-atlas/en/read/thermostats/) · [Hamiltonian integration before adding a bath](/numerical-methods-atlas/en/read/symplectic/) · [Constraints and effective degrees of freedom](/numerical-methods-atlas/en/read/constrained-time-steps/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- GROMACS developers (2026). Molecular Dynamics: temperature coupling and Nosé–Hoover chains. https://manual.gromacs.org/2026.4/reference-manual/algorithms/molecular-dynamics.html
- LAMMPS developers (2026). fix gle: extended stochastic dynamics and covariance. https://docs.lammps.org/fix_gle.html
- LAMMPS developers (2026). pair_style dpd: pair friction, random forces and fluctuation–dissipation. https://docs.lammps.org/pair_dpd.html

<!-- method-explanations-markdown -->
## Equation notes and applicability

### Bath covariance and full canonical invariance

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/thermostat-equations/#generalized-langevin)

Distinguish stationarity of the bath du=−Au dt+B dW from invariance after coupling F(q) to p. For one physical momentum and auxiliaries s, a sufficient equilibrium choice is

$$
C=\begin{pmatrix}mk_BT_0&0\\0&C_{ss}\end{pmatrix}\succ0,\quad AC+CA^T=BB^T,\quad\operatorname{Re}\lambda(A)>0,\qquad C^{-1}e_p=\frac{e_p}{mk_BT_0}.
$$

The last relation makes Hamiltonian position/force Liouville terms cancel in the canonical density. Matching C_pp while allowing arbitrary C_ps does not generally do so. The isolated bath has the exact Gaussian update

$$
u^+=e^{-Ah}u+\xi,\qquad\xi\sim N\!\left(0,C-e^{-Ah}Ce^{-A^Th}\right).
$$

Bath exactness does not guarantee exact full-system splitting or finite-time ergodicity.

<!-- /method-explanations-markdown -->
