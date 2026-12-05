# Particles and long-range fields: assignment, kernels and translations

Particles and long-range fields: assignment, kernels and translations

Gravity and charge, three-dimensional 1/r and two-dimensional logarithmic kernels, and periodic and isolated boundaries are distinct problems. Fix each section’s kernel and conventions, separating field approximation from time integration.

CIC: distribute a linear cloud onto the mesh

For spacing h write xₚ/h=i+ξ, 0≤ξ<1. Tensor the axis weights in higher dimensions and wrap indices at periodic boundaries.


$$
W_i(x_p)=1-\xi,\quad W_{i+1}(x_p)=\xi,\quad W_j=0\ \text{otherwise},\quad\sum_jW_j=1.
$$

$$
\rho_j=\frac1{\Delta V}\sum_p m_pW_j(x_p),\quad a_p=\sum_jW_j(x_p)a_j,\quad\sum_j\rho_j\Delta V=\sum_p m_p.
$$
Partition of unity gives mass conservation and constant-field reproduction. Both spread and gather smooth the field. Weight sums alone do not establish all self-force, energy-consistency or momentum properties.

PM: spread, solve Poisson, differentiate and gather

Use a uniform triply periodic mesh, k=2π(nₓ/Lₓ,nᵧ/Lᵧ,n_z/L_z), and G>0. Forward DFT is an unnormalized sum and inverse DFT divides by the number of grid points N_g.


$$
\widehat\rho_k=\sum_j\rho_j e^{-ik\cdot x_j},\quad\widehat\phi_k=-\frac{4\pi G}{|k|^2}\widehat\rho_k\ (k\ne0),\quad\widehat\phi_0=0.
$$

$$
\widehat a_k=-ik\widehat\phi_k,\quad a_j=\frac1{N_g}\sum_k\widehat a_ke^{ik\cdot x_j},\quad a_p=\sum_jW_j(x_p)a_j.
$$
The zero mode removes mean density and fixes the potential gauge. Zero unpaired Nyquist derivative factors along each even-grid direction. This uses the continuum Laplacian symbol, distinct from a finite-difference sin² symbol. Close-pair errors, aliasing and mesh anisotropy remain.

Barnes–Hut: replace accepted cells by multipoles

For isolated Plummer-softened gravity let R=x−c from cell center of mass c to target x. Use side length s and distance d=|R| in the opening criterion.


$$
M=\sum_{j\in C}m_j,\quad c=M^{-1}\sum_{j\in C}m_jx_j,\quad s/d\lt\theta,\quad x\notin C,
$$

$$
a_C^{(0)}=-\frac{GM R}{(R^2+\epsilon^2)^{3/2}},\quad a_{\rm leaf}=-G\sum_{j\ne i}m_j\frac{x_i-x_j}{(|x_i-x_j|^2+\epsilon^2)^{3/2}}.
$$
Descend into children when not accepted and evaluate direct pairs at leaves. Always open a cell containing the target. Smaller θ generally costs more but guarantees neither monotone individual errors nor worst-case O(N log N). Asymmetric target-wise acceptance can lose exact pair momentum conservation.

Multipoles: Taylor-expand and differentiate the same softened kernel

Let δⱼ=xⱼ−c, S=Σmⱼδⱼδⱼᵀ, s²=R²+ε² and A=RᵀSR. The center-of-mass dipole Σmδ vanishes.


$$
\phi(R)\simeq-G\left[\frac Ms+\frac{3R^TSR}{2s^5}-\frac{\operatorname{tr}S}{2s^3}\right],
$$

$$
a=-\nabla\phi\simeq G\left[-\frac{MR}{s^3}+\frac{3SR}{s^5}-\frac{15A R}{2s^7}+\frac{3(\operatorname{tr}S)R}{2s^5}\right].
$$
Collect the second Taylor terms and differentiate in R to obtain this force. For nonzero ε retain the trace contribution rather than substituting an unsoftened quadrupole. Targets must be sufficiently distant relative to source extent; increasing order does not remove physical softening bias.

P³M: subtract the mesh near force before adding the target force

Write K_h(i,j) for the discrete PM response from source particle j to target i. Fix mesh Green operator G_h, derivative D and assignment W to define this response.


$$
K_h(i,j)=-\sum_{a,b}W_a(x_i)D_{ab}(G_hW(x_j))_b,\quad a_i^{\rm PM}=\sum_jm_jK_h(i,j),
$$

$$
a_i=a_i^{\rm PM}+\sum_{j\in\mathcal N_i}m_j[K_{\rm target}(x_i-x_j)-K_h(i,j)].
$$
K_h includes density-volume and boundary conventions. Replace the near contribution while retaining far PM, avoiding double counting. State correction-table position dependence, neighbor radius and cutoff error. Existing independent PM/Tree examples are not automatically a P³M implementation.

TreePM: evaluate a split short-range force with a tree

Choose a Gaussian split of the three-dimensional 1/r potential, evaluating long range on an FFT mesh and short range with a tree. This is the unsoftened short-range kernel.


$$
\widehat\phi_L=\widehat\phi e^{-k^2r_s^2},\quad\phi_S(r)=-\frac{Gm}{r}\operatorname{erfc}(r/(2r_s)),
$$

$$
a_S(R)=-\frac{GmR}{r^3}\left[\operatorname{erfc}(r/(2r_s))+\frac r{r_s\sqrt\pi}e^{-r^2/(4r_s^2)}\right],\quad r=|R|.
$$
Multiplying Newton force only by erfc drops the second derivative term. Match opening, short-range cutoff, periodic images and softening to the split. Adding independent full PM and full Tree fields does not produce TreePM.

FMM: reuse cell interactions with M2M, M2L and L2L

To give a complete construction, use the two-dimensional free-space negative-log kernel. With complex coordinates let φ=Re F and F=−Σqⱼlog(z−zⱼ). Define raw moments mₖ about source center c_s.


$$
m_k=\sum_jq_j(z_j-c_s)^k,\quad Z=z-c_s,\qquad F(z)\simeq-m_0\log Z+\sum_{k=1}^{p}\frac{m_k}{kZ^k}.
$$

$$
\text{M2M:}\quad m_k^{\rm parent}=\sum_{\rm children}\sum_{l=0}^k\binom{k}{l}(c_s-c_{\rm parent})^{k-l}m_l\quad(k=0,\ldots,p).
$$

$$
\begin{aligned}R&=c_t-c_s,\quad F(z)\simeq\sum_{n=0}^pL_n(z-c_t)^n,\\L_0&=-m_0\log R+\sum_{k=1}^p\frac{m_k}{kR^k},\\L_n&=(-1)^n\left[\frac{m_0}{nR^n}+\sum_{k=1}^p\binom{k+n-1}{n}\frac{m_k}{kR^{k+n}}\right]\quad(n\ge1)\qquad\text{(M2L)}.\end{aligned}
$$

$$
\text{L2L:}\quad L_n^{\rm child}=\sum_{k=n}^p\binom{k}{n}L_k^{\rm parent}(c_{\rm child}-c_t)^{k-n},\qquad n=0,\ldots,p.
$$
These identities follow from the log(1−w) series and binomial theorem. Require sufficient separation, for example source/target radii a+b<|R|. Gather moments upward, accumulate local expansions from nonoverlapping interaction lists and shift downward. Evaluate near pairs directly and far fields from local polynomials and derivatives. Three-dimensional 1/r and periodic FMM need different expansions/boundaries.

PME: Lagrange assignment and reciprocal energy

Use a neutral triply periodic Coulomb system with unit prefactor. Form local Lagrange weights on mesh-coordinate stencil S, tensoring them in three directions. This explanatory interpolation construction chooses analytical energy-gradient forces.


$$
W_m(u)=\prod_{l\in S,l\ne m}\frac{u-l}{m-l},\quad Q_m=\sum_iq_iW_m(u_i),\quad\widehat Q_k=\sum_mQ_me^{-ik\cdot x_m}.
$$

$$
E_{{\rm rec},h}=\frac{2\pi}{V}\sum_{k\in\mathcal K,k\ne0}\frac{e^{-k^2/(4\alpha^2)}}{k^2}|\widehat Q_k|^2,\quad F_i=-\nabla_{r_i}E_{{\rm rec},h}=-q_i\sum_m\frac{\partial E_{{\rm rec},h}}{\partial Q_m}\nabla_{r_i}W_m(u_i).
$$
K is the represented reciprocal-mode set. FFT accelerates the discrete convolution; these equations do not reproduce every differentiation/optimization choice of the original 1993 method. Add real-space and self terms from Ewald. The published code uses the next spline variant, not a validated original Lagrange implementation.

SPME: correct the B-spline response in reciprocal space

Use cardinal B-splines starting with M₁ as the indicator of [0,1). Order p means degree p−1. Fix even p≥4 and sufficiently large meshes here to avoid odd-order Nyquist singularities.


$$
M_p(u)=\frac{u}{p-1}M_{p-1}(u)+\frac{p-u}{p-1}M_{p-1}(u-1),\quad M_p\prime(u)=M_{p-1}(u)-M_{p-1}(u-1).
$$

$$
Q_{m_xm_ym_z}=\sum_iq_i\prod_d M_p(u_{id}-m_d),\quad B(k)=\prod_d\left|\sum_{l=0}^{p-2}M_p(l+1)e^{i\theta_d l}\right|^{-2},\quad\theta_d=k_dh_d.
$$

$$
E_{{\rm rec},h}=\frac{2\pi}{V}\sum_{k\in\mathcal K,k\ne0}\frac{e^{-k^2/(4\alpha^2)}}{k^2}B(k)|\widehat Q_k|^2,\qquad F_i=-\nabla_{r_i}E_{{\rm rec},h}.
$$
Periodically accumulate weights, using 1/h and spline derivatives for forces. B is the inverse squared discrete spline response after discarding its phase, distinct from an uncorrected CIC kernel. Retain self/real-space terms, and distinguish finite-mesh aliasing, energy-gradient consistency and exact total momentum conservation.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Original gravity examples and boundaries](/numerical-methods-atlas/en/read/particle-gravity/) · [Isolated and slab kernels](/numerical-methods-atlas/en/read/gravity-boundaries/) · [Complete Ewald sums](/numerical-methods-atlas/en/read/ewald/) · [SPME release scope](/numerical-methods-atlas/en/read/spme/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- U. Essmann, L. Perera, M. L. Berkowitz, T. Darden, H. Lee and L. G. Pedersen (1995). A smooth particle mesh Ewald method: selected interpolation equations. https://biomolmd.org/mw/images/e/e0/Spme.pdf
- L. Greengard and V. Rokhlin (1987). A Fast Algorithm for Particle Simulations: expansions and translations. https://web.stanford.edu/class/cme324/classics/greengard-rokhlin.pdf

<!-- method-explanations-markdown -->
## Equation notes and applicability

### Neighbour exclusions and the self-force convention

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/particle-field-steps/#p3m)

Exclude j=i from Nᵢ. A general discrete PM response need not have K_h(i,i)=0, so write the self-subtracted form explicitly:

$$
a_i=a_i^{\rm PM}-m_iK_h(i,i)+\sum_{\substack{j\in\mathcal N_i\\j\ne i}}m_j\{K_{\rm target}(x_i-x_j)-K_h(i,j)\}.
$$

With matched assignment/interpolation weights wᵢ and a skew product DG_h, the identity below gives zero self-response and removes the subtraction. A periodic translation-invariant symmetric G_h commuting with centred D is one example. Recheck the property when changing boundaries, kernels or differentiation.

$$
(DG_h)^T=-DG_h\quad\Longrightarrow\quad K_h(i,i)=-w_i^T DG_hw_i=0.
$$

<!-- /method-explanations-markdown -->
