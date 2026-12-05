# Electronic structure: determine operators, amplitudes and orbitals

Electronic structure: determine operators, amplitudes and orbitals

Start from an electronic Hamiltonian in atomic units at fixed nuclei. Wavefunction approximations, self-consistent solution, stochastic evaluation and nuclear coupling are separate choices. Existing small implementation scopes remain documented in their original chapters.

Hartree–Fock: make Coulomb and exchange explicit

Use occupied spatial orbitals φⱼ of closed-shell RHF. J is a local Coulomb action from density; K is a nonlocal exchange action on a test orbital χ.


$$
(J_j\chi)(r)=\left[\int\frac{|\phi_j(r\prime)|^2}{|r-r\prime|}\,dr\prime\right]\chi(r),\qquad (K_j\chi)(r)=\phi_j(r)\int\frac{\phi_j^*(r\prime)\chi(r\prime)}{|r-r\prime|}\,dr\prime.
$$

$$
F=h+\sum_{j\in\mathrm{occ}}(2J_j-K_j),\quad FC=SC\varepsilon,\quad C^\dagger SC=I,\quad P_{\mu\nu}=2\sum_{j\in\mathrm{occ}}C_{\mu j}C_{\nu j}^*.
$$
Rebuilding P and F from orbitals makes this nonlinear. Retain S and the factor two for double occupation. Open-shell conventions, missing correlation, alternative SCF stationary states and instabilities require separate treatment.

DIIS: solve extrapolation coefficients by constrained least squares

Form the Gram matrix of stored residual vectors eᵢ. Choose a residual such as overlap-consistent FPS−SPF, rather than indiscriminately using Fock entries themselves.


$$
B_{ij}=e_i^Te_j,\quad \min_{\mathbf1^Tc=1}c^TBc,\qquad \begin{pmatrix}B&\mathbf1\\\mathbf1^T&0\end{pmatrix}\begin{pmatrix}c\\\lambda\end{pmatrix}=\begin{pmatrix}0\\1\end{pmatrix}.
$$

$$
F_{\rm ext}=\sum_i c_iF_i,\qquad \sum_i c_i=1.
$$
Solve orbitals again using the extrapolated F and measure the actual SCF residual. Dependent histories can make the bordered system singular, requiring history reduction or regularization. Negative coefficients are allowed; energy need not decrease monotonically.

Pseudopotentials: local terms and projector actions

Illustrate a Hermitian effective operator with finitely many nonlocal projectors β. This defines a representative effective-ion form without generating a new elemental dataset.


$$
V_{\rm ps}=V_{\rm loc}(r)+\sum_{a,b}|\beta_a\rangle D_{ab}\langle\beta_b|,\quad D=D^\dagger,\quad (V_{\rm nl}\psi)(r)=\sum_{a,b}\beta_a(r)D_{ab}\int\beta_b^*(r\prime)\psi(r\prime)dr\prime.
$$

$$
\int_0^{r_c}|u_l^{\rm ps}(r)|^2dr=\int_0^{r_c}|u_l^{\rm AE}(r)|^2dr\quad\text{(norm-conserving reference channel)}.
$$

$$
|\psi^{\rm AE}\rangle=\mathcal T|\widetilde\psi\rangle,\quad\mathcal T=I+\sum_a(|\phi_a\rangle-|\widetilde\phi_a\rangle)\langle\widetilde p_a|\quad\text{(PAW reconstruction)}.
$$
Here u=rR is the radial function. Norm conservation and exterior matching are reference-channel constraints, not automatic transferability. Ultrasoft and PAW require separate overlap/augmentation constructions; PAW is not just a smooth local replacement. Compare fixed element, valence, functional, relativity and dataset version.

CC: set projected residuals to zero, not only an exponential ansatz

Use a single reference Φ₀ in orthonormal spin orbitals. Collect occupied-to-virtual excitation operators in T and zero the excited projections of the similarity-transformed Hamiltonian.


$$
T_1=\sum_{ia}t_i^a a_a^\dagger a_i,\quad T_2=\tfrac14\sum_{ijab}t_{ij}^{ab}a_a^\dagger a_b^\dagger a_j a_i,\quad\overline H=e^{-T}He^T.
$$

$$
E_{\rm CC}=\langle\Phi_0|\overline H|\Phi_0\rangle,\qquad 0=\langle\Phi_\mu|\overline H|\Phi_0\rangle\quad(\mu\text{ in the retained excitation set}).
$$
CCSD solves nonlinear amplitude residuals for T₁+T₂. The perturbative triples correction in CCSD(T) is a separate approximation, distinct from CCSDT. The transformed operator is generally non-Hermitian and truncated projected energy is not a variational upper bound. Strong multireference character and small denominators require reassessing the reference.

CASSCF: make coefficients and orbitals stationary

Rotate orbitals with anti-Hermitian κ and minimize energy with configuration coefficients c in a chosen CAS. CASCI instead optimizes c at fixed orbitals.


$$
|\Psi(c,\kappa)\rangle=\sum_{I\in\mathrm{CAS}}c_I|\Phi_I(C e^\kappa)\rangle,\quad\kappa^\dagger=-\kappa,\qquad E=\frac{\langle\Psi|H|\Psi\rangle}{\langle\Psi|\Psi\rangle}.
$$

$$
H_{\rm CAS}(\kappa)c=Ec,\quad c^\dagger c=1,\qquad \frac{\partial E}{\partial\kappa_{pq}}=0\quad\text{for independent orbital rotations}.
$$
Remove redundant rotations, including appropriate within-subspace rotations. State active electrons/orbitals and any state averaging, tracking orbital character across geometries. Dynamic correlation outside the CAS and a global minimum do not follow automatically.

Real-time TDDFT: propagate a density-dependent Hamiltonian

Use an orthogonal real-space or basis representation. For time-dependent KS with density built from orbitals, an implicit midpoint-type Cayley step is one possible discretization.


$$
i\dot\phi_i=H_s[n](t)\phi_i,\quad n(r,t)=\sum_i f_i|\phi_i(r,t)|^2,\quad H_{1/2}=H_s[n_{1/2}](t_n+h/2),
$$

$$
(I+\tfrac{ih}2H_{1/2})\phi_i^{n+1}=(I-\tfrac{ih}2H_{1/2})\phi_i^n,\qquad U^\dagger U=I\quad(H_{1/2}=H_{1/2}^\dagger).
$$
Solve consistently for midpoint density and orbitals. An accurately used Hermitian midpoint preserves overlaps, not necessarily energy in a time-dependent field. Adiabatic functionals approximate memory; this propagation example is not a full Casida response derivation or exact correlated-electron dynamics.

QMC: separate sampled densities from imaginary-time projection

In VMC sample |Ψ_T|² and average local energy. The MH ratio for a symmetric proposal connects the energy integral to a concrete transition.


$$
\pi(R)\propto|\Psi_T(R)|^2,\quad a(R,R\prime)=\min(1,|\Psi_T(R\prime)/\Psi_T(R)|^2),\quad \widehat E=\frac1N\sum_{s=1}^N\frac{H\Psi_T(R_s)}{\Psi_T(R_s)}.
$$

$$
-\partial_\tau\Psi=(H-E_T)\Psi,\quad\Psi(\tau)=\sum_n c_n e^{-\tau(E_n-E_T)}\Psi_n\quad\text{(imaginary time)}.
$$
Low-energy components survive relatively in imaginary time, provided the initial overlap is nonzero. Fermion signs cannot simply be treated as positive probabilities; fixed-node and related approximations introduce bias. Separate autocorrelation, walker population, timestep and finite-size effects from sampling error.

DMRG: alternate local eigenproblems and SVD truncation

Fix other MPS tensors and optimize a two-site coefficient a. With orthonormal left/right environments the local norm is identity and minimization becomes the lowest effective-Hamiltonian eigenpair.


$$
c_{n_1\cdots n_L}=A_1^{n_1}\cdots A_L^{n_L},\qquad H_{\rm eff}a=Ea,\quad a^\dagger a=1.
$$

$$
a_{(l,n_i),(n_{i+1},r)}=U\Sigma V^\dagger,\quad a_\chi=\sum_{s=1}^{\chi}\sigma_s u_sv_s^\dagger,\quad\|a-a_\chi\|_F^2=\sum_{s>\chi}\sigma_s^2.
$$
Split the truncated tensor back into two and move the optimization center through sweeps. In orthonormal environments the local discarded weight measures a state-norm loss, not a rigorous bound on total ground-energy error. Check orbital ordering, bond dimension, sweeps and active-space dependence separately.

CP-type coupling: vary fictitious electronic dynamics

To fix factors, use a finite-dimensional model with real orbital matrix C in an orthogonal basis and symmetric multipliers Λ. The electronic motion is fictitious, rather than physical TDDFT evolution.


$$
L=\sum_I\tfrac{M_I}2|\dot R_I|^2+\tfrac\mu2\operatorname{Tr}(\dot C^T\dot C)-E(C,R)+\tfrac12\operatorname{Tr}[\Lambda(C^TC-I)].
$$

$$
M_I\ddot R_I=-\partial_{R_I}E,\quad\mu\ddot C=-\nabla_C E+C\Lambda,\quad C^TC=I,\quad C^T\dot C+\dot C^TC=0.
$$
Check μ, timestep, constraint accuracy and fictitious kinetic energy, including scale separation that keeps electrons near the BO surface. Moving nonorthogonal bases need overlap and basis derivatives. Adding these model equations does not implement or validate general KS-CPMD or long-time adiabatic separation.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Electronic-structure equations and conditions](/numerical-methods-atlas/en/read/quantum-chemistry/) · [Periodic representation and k points](/numerical-methods-atlas/en/read/periodic-dft/) · [Limited small-model examples](/numerical-methods-atlas/en/read/validation-quantum-small/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- PySCF developers (2026). MCSCF: fixed-orbital CASCI versus orbital-optimized CASSCF. https://pyscf.org/user/mcscf.html
- ITensor developers (2026). DMRG tutorial: local optimization, sweeps and SVD truncation. https://itensor.org/docs.cgi?page=tutorials/DMRG

<!-- method-explanations-markdown -->
## Equation notes and applicability

### A Hermitian-compatible Gram matrix for complex residuals

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/electronic-structure-steps/#diis)

The transpose dot product above denotes real residuals. For complex matrix residuals Eᵢ and real coefficients c extrapolating Hermitian Fᵢ, use the real Frobenius quadratic form:

$$
B_{ij}=\operatorname{Re}\operatorname{Tr}(E_i^\dagger E_j),\qquad \left\|\sum_i c_iE_i\right\|_F^2=c^TBc,\quad c_i\in\mathbb R,\quad\sum_i c_i=1,\qquad F_{\rm ext}=\sum_i c_iF_i=F_{\rm ext}^\dagger.
$$

The same constrained Gram system then applies. Coefficients may be negative, so this is not a convex combination or monotone energy descent. Nearly dependent histories need selection or regularization, without a general convergence guarantee.

### PAW orthogonality uses a transformed metric

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/electronic-structure-steps/#pseudopotentials)

PAW partial waves and projectors are dual in each augmentation region; true and smooth partial waves match outside. Suppressing atom indices, the reconstruction is

$$
\langle\tilde p_i|\tilde\phi_j\rangle=\delta_{ij},\quad T=I+\sum_i(|\phi_i\rangle-|\tilde\phi_i\rangle)\langle\tilde p_i|,\quad\mathcal S=T^\dagger T,\quad\mathcal H=T^\dagger H T.
$$

$$
\mathcal H|\tilde\psi_n\rangle=\varepsilon_n\mathcal S|\tilde\psi_n\rangle,\qquad\langle\tilde\psi_m|\mathcal S|\tilde\psi_n\rangle=\delta_{mn}.
$$

An injective T gives a positive metric on the represented space. This differs from basis nonorthogonality: norm-conserving pseudopotentials can still have a nonidentity AO overlap matrix. Finite partial waves/projectors, frozen cores and dataset transferability limit the approximation.

[C. Rostgaard, The PAW Method (2010)](https://gpaw.readthedocs.io/_downloads/9bddceb4e7b454cb847ab3f4edd12d38/paw_note.pdf) Selected §§1.1 and 1.6: transformation, duality and generalized eigenproblem.

### The noniterative triples correction in CCSD(T)

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/electronic-structure-steps/#coupled-cluster)

Use real canonical HF spin orbitals. S,D,T contain distinct orthonormal singly, doubly and triply excited determinants. Let a_s be coefficients generated by converged CCSD T₁ or T₂, and V_st=〈Φ_s|V|Φ_t〉 for the MP residual interaction.

$$
W_t=\sum_{u\in D}V_{tu}a_u,\qquad L_t=\sum_{s\in S\cup D}a_sV_{st},\qquad D_t=\varepsilon_i+\varepsilon_j+\varepsilon_k-\varepsilon_a-\varepsilon_b-\varepsilon_c,\quad t=(ijk\to abc).
$$

$$
\tilde t_t=W_t/D_t,\qquad E_{\rm CCSD(T)}=E_{\rm CCSD}+\sum_{t\in T}L_t\tilde t_t.
$$

This rewrites original Eq. (14); distinct determinants require no extra unrestricted-index factorial. Evaluate the correction once, rather than solving coupled T₃ amplitude equations as in CCSDT. Small denominators and multireference character undermine the perturbation, which gives no variational bound.

[K. Raghavachari et al. (1989), Eq. (14)](https://jupiter.chem.uoa.gr/thanost/papers/papers4/CPL_157%281989%29479.pdf) Selected Eqs. (7), (11), (14), distinguishing singles/doubles contributions.

### Rotation convention for column orbital coefficients

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/electronic-structure-steps/#multireference)

As in the HF section, column i of C contains orbital i’s AO coefficients. An anti-Hermitian orbital-index κ acts from the right.

$$
C\prime=C e^\kappa,\quad\kappa^\dagger=-\kappa,\quad C^\dagger S C=I\quad\Longrightarrow\quad C\prime{}^\dagger S C\prime=e^{-\kappa}e^\kappa=I.
$$

This preserves orbital orthogonality in a nonorthogonal AO basis. Storing orbitals in rows changes multiplication order. CASCI holds the orbitals fixed; CASSCF optimizes independent rotations as well as configuration coefficients.

### Fictitious mass and fast electronic modes

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/electronic-structure-steps/#car-parrinello-md)

Near a BO minimum, linearize a tangent electronic displacement δC with positive constrained curvature κ_e. In the stated finite-dimensional Lagrangian convention,

$$
\mu\,\delta\ddot C+\kappa_e\delta C=0,\qquad\omega_e=\sqrt{\kappa_e/\mu},\qquad\Omega_{\rm ion}\ll\omega_e.
$$

Smaller μ helps ionic/electronic scale separation but requires shorter steps. For this harmonic mode, leapfrog needs hω_e<2 for stability and hω_e≪1 for accuracy. Closing curvature/gaps or large initial electronic excitation prevent identification of finite-μ motion with BO dynamics.

<!-- /method-explanations-markdown -->
