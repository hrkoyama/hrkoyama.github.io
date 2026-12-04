# Linear algebra: construct factors, preconditioners and eigenspaces

Linear algebra: construct factors, preconditioners and eigenspaces

For real matrices, distinguish factorization and approximate inverse actions for Ax=b from projection for Ax=λMx. Compare defining equations rather than infer an algorithm from saved results.

Partial-pivoted LU: select a row, then eliminate

At column k, swap in a remaining row of largest absolute entry. Apply the same row swap to the already stored leading columns of L. Entries a below refer to the current working matrix.


$$
p_k=\arg\max_{i\ge k}|a_{ik}|,\quad \text{swap rows }p_k,k,\quad l_{ik}=a_{ik}/a_{kk},\quad a_{ij}\leftarrow a_{ij}-l_{ik}a_{kj}\quad(i,j>k).
$$

$$
PA=LU,\quad \operatorname{diag}L=1,\quad Ly=Pb,\quad Ux=y.
$$
A zero pivot prevents continuing a nonsingular factorization. Partial pivoting is useful but does not prevent all element growth. Separate residual/backward error from condition-dependent forward error.

Cholesky: use positive definiteness through square roots

For real SPD A, construct lower triangular L column by column. Subtract inner products of preceding columns to determine a diagonal square root and the entries below it.


$$
l_{kk}=\sqrt{a_{kk}-\sum_{j\lt k}l_{kj}^2},\qquad l_{ik}=\frac{a_{ik}-\sum_{j\lt k}l_{ij}l_{kj}}{l_{kk}}\quad(i>k).
$$

$$
A=LL^T,\qquad Ly=b,\quad L^Tx=y.
$$
A nonpositive square-root argument requires reconsidering SPD assumptions or rounding. Use an appropriate pivoted LDLᵀ or other method for indefinite systems.

Jacobi preconditioning: apply the diagonal inverse

Retain the nonzero diagonal D and divide residual components by it. Repeated stationary Jacobi iteration and using this operation inside a Krylov solver have different roles.


$$
M=D=\operatorname{diag}(a_{ii}),\qquad z=M^{-1}r,\quad z_i=r_i/a_{ii}.
$$

$$
A=A^T>0\quad\Longrightarrow\quad D^{-1/2}AD^{-1/2}\text{ is SPD}.
$$
For SPD systems symmetric scaling preserves symmetry. Right-preconditioned AD⁻¹ is generally not Euclidean symmetric. Small/nonpositive diagonals and strong remaining off-diagonal couplings limit this construction.

ILU(0): restrict elimination to the original pattern

Fix an allowed pattern S including the diagonal. Set diag(L)=1 and restrict each sum to allowed entries of the existing factors. Factor entries outside S are zero.


$$
l_{ij}=\frac{a_{ij}-\sum_{k\lt j}l_{ik}u_{kj}}{u_{jj}}\quad(i>j,(i,j)\in S),\qquad u_{ij}=a_{ij}-\sum_{k\lt i}l_{ik}u_{kj}\quad(j\ge i,(i,j)\in S).
$$

$$
M=LU\simeq A,\qquad Ly=r,\quad Uz=y,\qquad z=M^{-1}r.
$$
Dropped fill creates approximation error. Ordering, pattern and pivots matter; zero or tiny pivots can cause failure. General ILU(0) is not an SPD preconditioner suitable for CG without further conditions.

AMG: build interpolation from the matrix and solve a coarse problem

Use a representative smoothed-aggregation construction. Columns of T represent aggregates from a strength graph and a tentative interpolation for a constant near-null mode. Smooth this interpolation; aggregate construction is itself an algorithmic choice.


$$
P=(I-\omega D^{-1}A)T,\quad A_c=P^TAP,\quad r=b-Ax,\quad A_ce_c=P^Tr,\quad x\leftarrow x+Pe_c.
$$

$$
E_{2g}=S_{\rm post}(I-PA_c^{-1}P^TA)S_{\rm pre}.
$$
A cycle recursively combines pre/post smoothing and coarse correction. Coarse correction cannot remove low-energy modes missing from P. Elasticity needs modes such as rigid motions; no universal robustness is asserted for anisotropy, nonsymmetry or saddle systems. Existing aggregate and relaxation choices remain those of each fixed example.

QR and SVD: orthogonal transformations and least squares

To zero the tail of a column a, use a Householder reflector. Choose σ=sign(a₁), with σ=1 at a₁=0, to avoid cancellation in the defining vector. Apply reflectors successively to the remaining columns to obtain R.


$$
v=a+\sigma\|a\|_2e_1,\quad H=I-2vv^T/(v^Tv),\quad H^TH=I,\quad Ha=-\sigma\|a\|_2e_1.
$$

$$
A=QR,\quad Q^TQ=I,\quad Rx=Q^Tb\quad(m\ge n,\ \operatorname{rank}A=n).
$$

$$
Av_i=\sigma_i u_i,\quad A^Tu_i=\sigma_i v_i,\quad A=U\Sigma V^T,\quad x_\tau=\sum_{\sigma_i>\tau}v_i\frac{u_i^Tb}{\sigma_i}.
$$
Skip the reflector for a zero column. SVD factors these singular pairs; its factors differ from QR. Bidiagonalization and one-sided Jacobi are distinct constructions. Truncation τ changes numerical rank and regularization. Forming normal equations squares the full-column-rank condition number.

Arnoldi and Lanczos: construct a small eigenproblem

Start with a unit v₁, orthogonalizing w=Avⱼ against the existing basis. The summed form describes exact arithmetic; implementations may use sequential MGS and reorthogonalization.


$$
w=Av_j,\quad h_{ij}=v_i^Tw,\quad w\leftarrow w-\sum_{i=1}^jh_{ij}v_i,\quad h_{j+1,j}=\|w\|_2,\quad v_{j+1}=w/h_{j+1,j}.
$$

$$
AV_m=V_mH_m+h_{m+1,m}v_{m+1}e_m^T,\quad H_my=\theta y,\quad x=V_my,\quad\|Ax-\theta x\|_2=|h_{m+1,m}e_m^Ty|\quad(\|y\|=1).
$$

$$
A=A^T:\quad w=Av_j-\beta_jv_{j-1},\quad\alpha_j=v_j^Tw,\quad w\leftarrow w-\alpha_jv_j,\quad\beta_{j+1}=\|w\|,\quad v_{j+1}=w/\beta_{j+1}.
$$
For symmetric A the projection is tridiagonal, giving the Lanczos three-term recurrence. A zero next coefficient can signal an invariant subspace. Account separately for finite-precision loss of orthogonality, sensitive nonnormal eigenvalues despite small residuals, restarts and shift-invert solve errors.

MINRES: minimize the residual for symmetric indefinite systems

Apply Lanczos to symmetric A, starting from r₀=b−Ax₀ and β₁=||r₀||. Least squares for a rectangular tridiagonal matrix equals true-residual minimization over the Krylov space.


$$
AV_m=V_{m+1}\overline T_m,\quad y_m=\arg\min_y\|\beta_1e_1-\overline T_my\|_2,\quad x_m=x_0+V_my_m.
$$

$$
M=LL^T>0:\quad\widetilde A=L^{-1}AL^{-T},\quad\widetilde b=L^{-1}b,\quad x=L^{-T}\widetilde x.
$$
Positive curvature as in CG is unnecessary, but symmetry is essential. Use SPD congruence preconditioning and distinguish transformed from original residuals. Ordinary MINRES alone does not promise a minimum-norm solution for every singular inconsistent system. The existing example stores the full basis for educational least squares.

LOBPCG: optimize over current vectors, residuals and previous directions

For symmetric A and SPD M, start with M-orthonormal X. Add preconditioned residuals W and previous directions P, then solve a small Rayleigh–Ritz problem in this trial space.


$$
X^TMX=I,\quad\Theta=X^TAX,\quad R=AX-MX\Theta,\quad W=TR,\quad S=[X,W,P].
$$

$$
(S^TAS)C=(S^TMS)C\Theta_+,\quad C^TS^TMSC=I,\quad X_+=SC,\quad P_+=WC_W+PC_P.
$$
Retain columns of C for the desired lowest Ritz pairs. P is initially empty; remove dependent directions using M-orthogonalization. A fixed SPD T is a typical preconditioner, not a universal rapid-convergence guarantee. For clustered eigenvalues assess subspaces and original eigen-residuals, rather than individual vectors alone.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Stationary iterations and geometric MG](/numerical-methods-atlas/en/read/stationary-linear/) · [CG, GMRES and BiCGSTAB](/numerical-methods-atlas/en/read/krylov-methods/) · [Fixed linear and eigenvalue examples](/numerical-methods-atlas/en/read/validation-linear-algebra-spectral/) · [Selected QR, SVD and AMG variants](/numerical-methods-atlas/en/read/validation-foundations/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- P. Vaněk, M. Brezina, J. Mandel (2001). Convergence of algebraic multigrid based on smoothed aggregation. https://doi.org/10.1007/s002110000226
- LAPACK authors (1999). Further Details: Error Bounds for Linear Least Squares Problems. https://netlib.org/lapack/lug/node83.html
- LAPACK authors (1999). Error Bounds for the Nonsymmetric Eigenproblem; Overview. https://www.netlib.org/lapack/lug/node91.html
- R. Barrett et al. (1994). Templates for the Solution of Linear Systems: stationary iterations and multigrid. https://netlib.org/templates/templates.html
- R. Barrett et al. (1994). Templates for the Solution of Linear Systems: CG template and theory. https://netlib.org/templates/cpp/cg.h
