# Interpolation, quadrature and transforms: construct coefficients and weights

Interpolation, quadrature and transforms: construct coefficients and weights

Matching nodes, approximating an entire interval and integrating accurately are distinct. These representative constructions specify nodes, boundaries and weights, separating truncation, rounding and limits of error indicators.

Cubic splines: continuity gives a tridiagonal system

For increasing xᵢ let hᵢ=xᵢ₊₁−xᵢ and δᵢ=(yᵢ₊₁−yᵢ)/hᵢ. Unknown nodal second derivatives Mᵢ give this cubic by interpolating endpoint values and linearly interpolating the second derivative.


$$
S_i(x)=\frac{M_i(x_{i+1}-x)^3+M_{i+1}(x-x_i)^3}{6h_i}+\left(y_i-\frac{M_i h_i^2}{6}\right)\frac{x_{i+1}-x}{h_i}+\left(y_{i+1}-\frac{M_{i+1}h_i^2}{6}\right)\frac{x-x_i}{h_i}.
$$

$$
h_{i-1}M_{i-1}+2(h_{i-1}+h_i)M_i+h_iM_{i+1}=6(\delta_i-\delta_{i-1})\quad(1\le i\lt n),\quad M_0=M_n=0.
$$
First-derivative continuity gives the tridiagonal system; the displayed endpoint conditions are natural. Clamped splines replace them with two prescribed endpoint slopes. The original chapter also represents spline spaces with B-spline collocation. C² smoothness does not ensure monotonicity or positivity; changing boundary conditions changes the interpolant.

PCHIP: select shape-preserving endpoint slopes

Use the same h and δ. Set each interior slope dᵢ to a weighted harmonic mean only when neighboring secants have the same nonzero sign, otherwise zero. Evaluate a cubic Hermite polynomial using these slopes.


$$
d_i=\begin{cases}0,&\delta_{i-1}\delta_i\le0,\\\dfrac{w_1+w_2}{w_1/\delta_{i-1}+w_2/\delta_i},&\delta_{i-1}\delta_i>0,\end{cases}\quad w_1=2h_i+h_{i-1},\quad w_2=h_i+2h_{i-1}.
$$

$$
\begin{aligned}s&=(x-x_i)/h_i,\\S_i&=(2s^3-3s^2+1)y_i+(s^3-2s^2+s)h_id_i+(-2s^3+3s^2)y_{i+1}+(s^3-s^2)h_id_{i+1}.\end{aligned}
$$

$$
\widetilde d_0=\frac{(2h_0+h_1)\delta_0-h_0\delta_1}{h_0+h_1},\quad d_0=\begin{cases}0,&\widetilde d_0\delta_0\le0,\\3\delta_0,&\delta_0\delta_1\lt0,\ |\widetilde d_0|>3|\delta_0|,\\\widetilde d_0,&\text{otherwise}.\end{cases}
$$
Mirror the endpoint rule at the right; for two points use the secant at both ends. This shape-preserving C¹ interpolation is generally not C². Extrapolation, noise smoothing and best approximation for arbitrary data are separate issues.

Chebyshev: cosine coefficients and Clenshaw evaluation

Sample Lobatto nodes xⱼ=cos(jπ/n). Double primes on a sum mean half weight at its endpoints. Keep endpoint coefficient factors consistent through evaluation.


$$
c_k=\frac2n\sum_{j=0}^{n}{}^{\prime\prime}f(x_j)\cos(kj\pi/n),\quad a_0=c_0/2,\quad a_n=c_n/2,\quad a_k=c_k\ (0\lt k\lt n).
$$

$$
b_{n+1}=b_{n+2}=0,\quad b_k=a_k+2xb_{k+1}-b_{k+2}\ (k=n,\ldots,1),\quad p_n(x)=a_0+xb_1-b_2.
$$
The identity Tₖ(cosθ)=cos(kθ) and discrete orthogonality give the coefficients. Clenshaw evaluates the three-term recurrence backwards. Coefficient computation alone cannot resolve missed narrow features or Gibbs oscillations; assess error between nodes.

Follow Mallat transforms with Haar sums and differences

Start from a real sequence a⁰ of length 2^J and transform neighboring pairs into sums/differences at each level. This is the minimal Haar construction, rather than formulas for every longer filter.


$$
a^{\ell+1}_k=(a^\ell_{2k}+a^\ell_{2k+1})/\sqrt2,\quad d^{\ell+1}_k=(a^\ell_{2k}-a^\ell_{2k+1})/\sqrt2.
$$

$$
a^\ell_{2k}=(a^{\ell+1}_k+d^{\ell+1}_k)/\sqrt2,\quad a^\ell_{2k+1}=(a^{\ell+1}_k-d^{\ell+1}_k)/\sqrt2.
$$

$$
\|a^0\|_2^2=\|a^J\|_2^2+\sum_{\ell=1}^J\|d^\ell\|_2^2,\qquad\|a^0-\widetilde a^0\|_2^2=\sum_{\text{discarded details}}|d|^2.
$$
The 2×2 transform is orthogonal, yielding the recursive energy and hard-truncation identities. Odd-length padding or general symmetric extension need not be square orthogonal transforms. The existing 17- and 32-point examples distinguish precisely this case.

Gauss–Legendre: nodes and weights from a Jacobi matrix

For the n-point unit-weight rule on [−1,1], arrange orthonormal-Legendre recurrence coefficients into a symmetric tridiagonal Jacobi matrix J. Unit eigenvectors give the weights.


$$
J_{kk}=0,\quad J_{k,k+1}=J_{k+1,k}=\frac{k}{\sqrt{4k^2-1}}\ (1\le k\lt n),\quad Jv_j=x_jv_j,\quad\omega_j=2(v_j)_1^2.
$$

$$
\int_a^b f(x)dx\simeq\frac{b-a}{2}\sum_{j=1}^n\omega_j f\!\left(\frac{a+b}{2}+\frac{b-a}{2}x_j\right).
$$
Positive weights integrate degrees through 2n−1 exactly. Increasing order and subdividing intervals are distinct controls. Reassess smooth error assumptions for nonsmoothness, oscillation and missed peaks, and use absolute errors for strongly cancelling integrals.

Gauss–Kronrod: shared nodes give an error indicator

Include the seven G7 nodes among fifteen K15 nodes, generally with different weights even at shared nodes. Symmetric nodes and weights satisfying these moments define the unit-weight G7/K15 pair.


$$
G_7f=\sum_{i=1}^7w_i f(x_i),\quad P_7(x_i)=0,\quad w_i=\frac{2}{(1-x_i^2)[P_7\prime(x_i)]^2},\qquad K_{15}f=\sum_{j=1}^{15}v_j f(\xi_j).
$$

$$
\{x_i\}\subset\{\xi_j\},\quad\sum_{j=1}^{15}v_j\xi_j^r=\begin{cases}2/(r+1),&r\text{ even},\\0,&r\text{ odd},\end{cases}\quad r=0,\ldots,23.
$$

$$
Q=\sum_{K\in\mathcal P}K_{15,K}f,\quad E_{\rm ind}=\sum_{K\in\mathcal P}|K_{15,K}f-G_{7,K}f|,\quad E_{\rm ind}\le\max(\mathrm{atol},\mathrm{rtol}|Q|).
$$
Map each interval, bisect large-indicator intervals and update the sums. The display is a basic difference indicator, not all QUADPACK scaling/roundoff safeguards. The difference is not a certified bound; both rules can miss the same peak. Preserve evaluation/subdivision limits and rounding stagnation as failure conditions.

Tanh–sinh: trapezoidal quadrature after a double-exponential map

On [−1,1], map the real t line toward clustered endpoint nodes. Include the mapping Jacobian in the quadrature weights.


$$
x(t)=\tanh\!\left(\frac\pi2\sinh t\right),\quad x\prime(t)=\frac{(\pi/2)\cosh t}{\cosh^2((\pi/2)\sinh t)},\quad\int_{-1}^1 f(x)dx=\int_{-\infty}^{\infty}f(x(t))x\prime(t)dt.
$$

$$
Q_{h,N}=h\sum_{k=-N}^{N}f(x(kh))x\prime(kh).
$$
Separate refinement in h from tail truncation at Nh. Even integrable endpoint singularities require avoiding rounded x=±1 and 0×∞ evaluations. Interior singularities and oscillatory resolution need separate attention; successive-Q differences are not rigorous bounds.

Smolyak: replace full tensors with a sum of hierarchical differences

Use one-dimensional rules Uᵢ, U₀=0 and differences Δᵢ. With q≥d and every iⱼ≥1, state explicitly how the total-level cutoff includes dimension.


$$
\Delta_i=U_i-U_{i-1},\qquad A(q,d)=\sum_{i_1+\cdots+i_d\le q}\Delta_{i_1}\otimes\cdots\otimes\Delta_{i_d}.
$$

$$
A(q,d)=\sum_{q-d+1\le|i|\le q}(-1)^{q-|i|}\binom{d-1}{q-|i|}\,U_{i_1}\otimes\cdots\otimes U_{i_d},
$$

$$
A(3,2)=U_1\otimes U_2+U_2\otimes U_1-U_1\otimes U_1.
$$
Expanding the differences and collecting identical tensors yields the equivalent combination formula. Nested nodes permit reused evaluations and merged signed weights. Efficiency depends on properties such as mixed smoothness; sparse grids do not remove dimensional difficulty for arbitrary functions.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[B-spline bases and conditions](/numerical-methods-atlas/en/read/splines/) · [Fixed interpolation and Haar controls](/numerical-methods-atlas/en/read/validation-approximation-controls/) · [Fixed G7/K15, DE and Smolyak controls](/numerical-methods-atlas/en/read/validation-quadrature-controls/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- F. W. J. Olver and A. B. Olde Daalhuis and D. W. Lozier and B. I. Schneider and R. F. Boisvert and C. W. Clark and B. R. Miller and B. V. Saunders and H. S. Cohl and M. A. McClain (eds.) (2010). NIST Digital Library of Mathematical Functions. https://dlmf.nist.gov/
- Carl de Boor (1972). On calculating with B-splines. https://doi.org/10.1016/0021-9045(72)90080-9
- SciPy developers (2026). PchipInterpolator: weighted harmonic slopes and shape conditions. https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.PchipInterpolator.html
- Sandia National Laboratories / Dakota developers (2026). Stochastic Expansion Methods: Smolyak hierarchical and combination rules. https://snl-dakota.github.io/docs/6.17.0/users/usingdakota/theory/stochastic.html

<!-- method-explanations-markdown -->
## Equation notes and applicability

### Geometric convergence requires analyticity

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/approximation-quadrature-steps/#chebyshev)

For degree-n Lobatto interpolation, suppose f is analytic in a neighbourhood of the closed Bernstein ellipse Eρ, ρ>1, with foci ±1, and |f|≤M there. Then

$$
E_\rho:\quad z=\tfrac12(w+w^{-1}),\ |w|=\rho,\qquad\|f-p_n\|_\infty\le\frac{4M\rho^{-n}}{\rho-1}.
$$

Nearby complex singularities restrict ρ. Infinite differentiability alone does not imply this geometric rate. Unresolved narrow peaks and roundoff stagnation remain separate concerns.

[Chebfun Guide §4.5, Theorem 3](https://www.chebfun.org/docs/guide/guide04.html) Selected analytic-interpolation error theorem.

### Assumptions behind sparse-grid savings

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/approximation-quadrature-steps/#smolyak-sparse-grid)

Use the same |i|≤q hierarchy. Assume an absolutely convergent full tensor hierarchy and decay of its mixed increments as follows; this is not true for arbitrary high-dimensional functions.

$$
\left|(\Delta_{i_1}\otimes\cdots\otimes\Delta_{i_d})f\right|\le C2^{-r|i|},\quad r>0,\qquad |If-A(q,d)f|\le C\sum_{s>q}\binom{s-1}{d-1}2^{-rs}=O(q^{d-1}2^{-rq}).
$$

Here If is the limiting integral. If one-dimensional level i costs O(2ⁱ) nodes, the truncated hierarchy costs at most O(2^q q^(d−1)). Nesting shares evaluations but does not remove missing mixed regularity or dimension-dependent constants. Signed weights also need not preserve positivity.

<!-- /method-explanations-markdown -->
