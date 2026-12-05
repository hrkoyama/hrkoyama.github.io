# Nonlinear equations and optimization: linearize, accept and continue

Nonlinear equations and optimization: linearize, accept and continue

Separate solving F(x)=0 from minimizing an objective. Follow the inner error and step acceptance as well as the search direction. Inverses denote linear solves.

Newton: solve a correction from the Taylor expansion

Let J be the Jacobian of a smooth square system. Set the first-order model to zero, then reduce α until the residual norm decreases sufficiently. The displayed residual-norm Armijo condition matches the existing small Newton example.


$$
F(x+s)=F(x)+J(x)s+O(\|s\|^2),\qquad J_k s_k=-F_k,\qquad x_{k+1}=x_k+\alpha_k s_k.
$$

$$
\|F(x_k+\alpha_k s_k)\|_2\le(1-c\alpha_k)\|F_k\|_2,\quad 0\lt c\lt1,\quad \alpha_k\in\{1,\beta,\beta^2,\ldots\},\ 0\lt\beta\lt1.
$$
Quadratic convergence requires a locally nonsingular J, a sufficiently close start and sufficiently accurate solves. Distinguish line-search failure, domain errors, singularity and iteration limits from convergence; a tiny step alone does not establish a root.

Newton–Krylov: control the inner linear residual

Approximately solve the Newton correction with GMRES or another Krylov method. The forcing term η compares the unsolved linear residual with the outer residual. An explicitly assembled J still gives Newton–Krylov.


$$
J_k s_k=-F_k+\ell_k,\qquad \|\ell_k\|_2\le\eta_k\|F_k\|_2,\quad 0\le\eta_k\lt1.
$$

$$
J_kM^{-1}z_k\simeq-F_k,\quad s_k=M^{-1}z_k,\qquad F(x_k+s_k)=\ell_k+O(\|s_k\|^2).
$$
Oversolving does not remove discretization error. A fixed positive floor for η does not provide a general asymptotic superlinear guarantee. Recompute the original F outside the linear solver and distinguish preconditioned residuals.

JFNK: apply Jv without assembling the matrix

The inner iteration needs Jv, rather than an assembled J. Here are central differences and directional AD. ε is the scalar displacement along v; handle a zero vector separately with J0=0.


$$
J(x)v=\left.\frac{d}{d\epsilon}F(x+\epsilon v)\right|_{\epsilon=0}\simeq\frac{F(x+\epsilon v)-F(x-\epsilon v)}{2\epsilon}.
$$

$$
\|\delta(Jv)\|=O(\epsilon^2)+O(u_{\rm mach}/|\epsilon|)\quad\text{for fixed, scaled }x,v.
$$
Too small a displacement causes cancellation; too large causes truncation error. AD depends on branches, smoothness and supported operations. Matrix-free does not eliminate Krylov-basis or preconditioner storage. The original Bratu chapter retains its particular forcing controller and FD/AD scope.

Pseudo-arclength continuation: a bordered system through a fold

Represent F(x,λ)=0 as a curve z=(x,λ), with tangent t normalized in a positive definite metric W. Correct a predictor by imposing F=0 and a hyperplane perpendicular to the previous tangent.


$$
[F_x\ F_\lambda]t=0,\quad t^TWt=1,\quad t_k^TWt_{k-1}>0,\qquad z_p=z_k+\Delta s\,t_k.
$$

$$
G(z)=\begin{pmatrix}F(z)\\t_k^TW(z-z_p)\end{pmatrix}=0,\qquad \begin{pmatrix}F_x&F_\lambda\\(Wt_k)_x^T&(Wt_k)_\lambda\end{pmatrix}\delta z=-G(z).
$$
At a simple fold the bordered matrix can remain invertible while F_x is singular. Branch points or multiple null directions require further conditions. Arc length is not physical time; W and the step size set the continuation scale.

Dogleg: accept using a quadratic model and trust radius

For a fixed scale S, let r=SF, B=SJ and φ=||r||²/2. Select a point along the dogleg joining a Cauchy steepest-descent point to the Newton step, within radius Δ. The definition here uses a Euclidean ball.


$$
m(p)=\tfrac12\|r+Bp\|_2^2,\quad g=B^Tr,\quad Bp_N=-r,\quad p_U=-\frac{g^Tg}{\|Bg\|_2^2}g.
$$

$$
p=\begin{cases}p_N,&\|p_N\|\le\Delta,\\-\Delta g/\|g\|,&\|p_U\|\ge\Delta,\\p_U+\theta(p_N-p_U),&\text{otherwise},\end{cases}\quad\|p_U+\theta(p_N-p_U)\|=\Delta,\quad0\lt\theta\lt1.
$$

$$
\rho=\frac{\phi(x)-\phi(x+p)}{m(0)-m(p)}\quad\text{when }m(0)-m(p)>0.
$$
Reject and shrink for poor ρ; accept for sufficiently good ρ, enlarging when appropriate. Concrete thresholds remain those of each release. Handle stationary nonroots with g=0 but F≠0, singular Newton systems and zero predicted reduction. A stationary merit value need not be a root.

Gradient descent and BFGS: minimizing an objective

Minimize a smooth objective j. Gradient descent uses −g; BFGS uses a positive definite inverse-Hessian approximation H and updates it using the gradient difference after a step.


$$
p_k=-H_kg_k,\quad x_{k+1}=x_k+\alpha_kp_k,\quad s_k=x_{k+1}-x_k,\quad y_k=g_{k+1}-g_k,\quad \varrho_k=(y_k^Ts_k)^{-1}.
$$

$$
H_{k+1}=(I-\varrho_ks_ky_k^T)H_k(I-\varrho_ky_ks_k^T)+\varrho_ks_ks_k^T,\qquad H_{k+1}y_k=s_k.
$$

$$
j(x+\alpha p)\le j(x)+c_1\alpha g^Tp,\qquad |g(x+\alpha p)^Tp|\le c_2|g^Tp|,\quad 0\lt c_1\lt c_2\lt1.
$$
The last display gives strong Wolfe conditions. For a descent direction the curvature condition supports yᵀs>0 and preserves positive definiteness of H. Poor curvature requires a skip or damping rule. L-BFGS recursively applies the inverse approximation using a limited set of (s,y) pairs. A small gradient alone does not establish a global minimum, identifiability or statistical confidence.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Sparse and Newton implementation scope](/numerical-methods-atlas/en/read/sparse-nonlinear/) · [Fixed continuation and JFNK examples](/numerical-methods-atlas/en/read/validation-bratu-continuation-jfnk/) · [Fixed globalization controls](/numerical-methods-atlas/en/read/validation-globalization-controls/) · [Observation sensitivity and inverse problems](/numerical-methods-atlas/en/read/bratu-multi-inverse/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- Atilim Gunes Baydin, Barak A. Pearlmutter, Alexey Andreyevich Radul and Jeffrey Mark Siskind (2018). Automatic Differentiation in Machine Learning: a Survey. https://www.jmlr.org/papers/v18/17-468.html
- Larry Armijo (1966). Minimization of functions having Lipschitz continuous first partial derivatives. https://doi.org/10.2140/pjm.1966.16.1
- PETSc developers (2026). SNES nonlinear solvers: Newton, trust regions and termination. https://petsc.org/release/manual/snes/

<!-- method-explanations-markdown -->
## Equation notes and applicability

### Checking fold traversal with the bordered matrix

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/nonlinear-equation-steps/#pseudo-arclength-continuation)

A regular curve F(x,λ)=0 has rank [Fₓ Fλ]=n. With positive-definite arclength metric W, current tangent t and previous tangent tₖ, the bordered Newton matrix is nonsingular if tₖᵀWt≠0.

$$
B=\begin{pmatrix}F_x&F_\lambda\\ t_k^TW\end{pmatrix},\qquad \ker[F_x\ F_\lambda]=\operatorname{span}\{t\},\qquad t_k^TWt\ne0.
$$

$$
F(x,\lambda)=x^2-\lambda:\quad (x,\lambda)=(0,0),\quad W=I,\quad t_k=t=(1,0)^T,\quad B=\begin{pmatrix}0&-1\\1&0\end{pmatrix}.
$$

At this fold, B is invertible although Fₓ=0. Rank loss at a branch point or nearly orthogonal tangents after a large step removes this guarantee.

<!-- /method-explanations-markdown -->
