# Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b

Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b

Distinguish elimination, old-iterate updates, sequential updates and coarse correction through complete equations including the right-hand side.

Start with one Ax=b and separate updates from errors

D is diagonal and L,U are the strictly lower and upper triangular parts, including their actual signs. Residual and solution error are different quantities. Only in the tridiagonal section below, bᵢ denotes a matrix diagonal and dᵢ the right-hand side.


$$
\begin{gathered}Ax=b,\quad A=D+L+U,\quad r_k=b-Ax_k,\quad e_k=x_*-x_k,\\Ae_k=r_k,\qquad D=\operatorname{diag}(a_{11},\ldots,a_{nn}).\end{gathered}
$$
Choose a splitting A=M−N with an easily solved M. The update adds the action of M inverse on the residual. Substitution of the true error gives T=I−M⁻¹A. An inverse here denotes a solve, not an instruction to form a dense inverse.


$$
\begin{gathered}A=M-N,\qquad Mx_{k+1}=Nx_k+b,\\x_{k+1}=x_k+M^{-1}r_k,\qquad e_{k+1}=(I-M^{-1}A)e_k.\end{gathered}
$$
Thomas: derive forward elimination and back substitution

For a tridiagonal system, eliminate each subdiagonal entry using only the preceding row. Keep the first row, then subtract mᵢ times the already eliminated previous row to obtain the displayed recurrence.


$$
a_i x_{i-1}+b_i x_i+c_i x_{i+1}=d_i\qquad(i=0,\ldots,n-1),\quad a_0=c_{n-1}=0.
$$

$$
\begin{gathered}\widetilde b_0=b_0,\quad\widetilde d_0=d_0,\\m_i=\frac{a_i}{\widetilde b_{i-1}},\quad\widetilde b_i=b_i-m_i c_{i-1},\\\widetilde d_i=d_i-m_i\widetilde d_{i-1}\qquad(i=1,\ldots,n-1).\end{gathered}
$$
Back-substitute from the last triangular row. Constant work and storage per row give O(n) total cost. Zero or small pivots during elimination or substitution cause breakdown. SPD or strict diagonal dominance provide important safe settings; arbitrary tridiagonal matrices are not guaranteed safe without pivoting.


$$
x_{n-1}=\widetilde d_{n-1}/\widetilde b_{n-1},\qquad x_i=(\widetilde d_i-c_i x_{i+1})/\widetilde b_i.
$$
Jacobi iteration: every component uses the old iterate

Choose M=D. Every right-hand side uses only old components, permitting simultaneous updates. A zero diagonal makes this form undefined, and nonzero diagonal entries alone do not guarantee convergence.


$$
\begin{gathered}Dx_{k+1}=b-(L+U)x_k,\\x_i^{k+1}=\frac{b_i-\sum_{j\ne i}a_{ij}x_j^k}{a_{ii}},\\T_J=-D^{-1}(L+U)=I-D^{-1}A.\end{gathered}
$$
Strict diagonal dominance is sufficient for convergence. SPD alone is not: this symmetric example has eigenvalue5/2 on the constant vector and1/4 on the zero-sum subspace, yet T has eigenvalue−3/2 and amplifies that error. This is an algebraic counterexample, not a new numerical experiment.


$$
\begin{gathered}A=\begin{pmatrix}1&3/4&3/4\\3/4&1&3/4\\3/4&3/4&1\end{pmatrix},\\\lambda(A)=\{5/2,1/4,1/4\},\qquad\lambda(T_J)=\{-3/2,3/4,3/4\}.\end{gathered}
$$
Gauss–Seidel: use new components as soon as they are available

Choose M=D+L, equivalent to a forward triangular solve. Components j<i use new values; j>i use old ones. Reordering the unknowns changes L,U and generally changes both the iteration map and its convergence rate.


$$
\begin{gathered}(D+L)x_{k+1}=b-Ux_k,\\x_i^{k+1}=\frac{b_i-\sum_{j\lt i}a_{ij}x_j^{k+1}-\sum_{j\gt i}a_{ij}x_j^k}{a_{ii}},\\T_{\rm GS}=-(D+L)^{-1}U.\end{gathered}
$$
It converges for real SPD matrices. A separate sufficient condition is strict diagonal dominance in every row. The distinction from Jacobi is which iterate is substituted, not merely the order in which an unchanged Jacobi formula is executed.

SOR: relax the Gauss–Seidel correction

Blend each Gauss–Seidel candidate with the old component using ω. Collecting the component equations gives the matrix equation with ωb on the right. Setting ω=1 recovers Gauss–Seidel.


$$
\begin{gathered}x_i^{k+1}=(1-\omega)x_i^k+\frac\omega{a_{ii}}\left(b_i-\sum_{j\lt i}a_{ij}x_j^{k+1}-\sum_{j\gt i}a_{ij}x_j^k\right),\\(D+\omega L)x_{k+1}=\big[(1-\omega)D-\omega U\big]x_k+\omega b.\end{gathered}
$$
For SPD systems, 0<ω<2 gives convergence; this interval is not sufficient for arbitrary matrices. Larger overrelaxation is not always faster. Special Poisson formulas for an optimal ω depend on the grid, ordering and operator and are not universal choices.

Red-black Gauss–Seidel: independent updates within each colour

Colour the five-point Poisson grid by the parity of i+j. There are no off-diagonal same-colour couplings, so all red components use the old black components, followed by black components using the new red ones.


$$
\begin{gathered}A=\begin{pmatrix}D_R&B\\C&D_B\end{pmatrix},\\x_R^{k+1}=D_R^{-1}(b_R-Bx_B^k),\\x_B^{k+1}=D_B^{-1}(b_B-Cx_R^{k+1}).\end{gathered}
$$
This is Gauss–Seidel under a red-black ordering, generally different from lexicographic ordering. If a nine-point stencil or unstructured graph has same-colour edges, these diagonal-block formulas cannot be used unchanged for parallel updates; more colours or block solves are needed.

Geometric multigrid: correct error through a coarse residual equation

Take zero-Dirichlet Poisson on the unit square. To represent error poorly reduced by smoothing, restrict the error equation Aₕeₕ=rₕ. Solve for coarse error, rather than for the original solution, and prolongate this correction.


$$
(A_hu)_{ij}=\frac{4u_{ij}-u_{i-1,j}-u_{i+1,j}-u_{i,j-1}-u_{i,j+1}}{h^2},\qquad -\Delta u=f.
$$

$$
\begin{gathered}r_h=b_h-A_hx_h,\qquad A_h e_h=r_h,\\r_H=Rr_h,\qquad A_H e_H=r_H,\\x_h\leftarrow x_h+Pe_H.\end{gathered}
$$
The existing geometric V-cycle uses full weighting and bilinear interpolation. The colon means the sum of nine elementwise products; the other edge interpolation is obtained by exchanging the coordinates.


$$
r_{H,IJ}=\frac1{16}\left[\begin{array}{ccc}1&2&1\\2&4&2\\1&2&1\end{array}\right]\!:\!\left[r_{h,2I+\delta_i,2J+\delta_j}\right]_{\delta_i,\delta_j=-1}^{1},
$$

$$
\begin{gathered}(Pe_H)_{2I,2J}=e_{H,IJ},\\(Pe_H)_{2I+1,2J}=\tfrac12(e_{H,IJ}+e_{H,I+1,J}),\\(Pe_H)_{2I+1,2J+1}=\tfrac14(e_{H,IJ}+e_{H,I+1,J}+e_{H,I,J+1}+e_{H,I+1,J+1}).\end{gathered}
$$
Sandwiching the coarse correction between pre- and postsmoothing gives this two-grid error map. A V-cycle applies the same procedure recursively to the coarse solve and solves the smallest level directly.


$$
\begin{gathered}E_{\rm TG}=S_{\rm post}(I-PA_H^{-1}RA_h)S_{\rm pre},\\A_H^{\rm Galerkin}=RA_hP,\qquad R=\tfrac14P^T\quad\text{(2D bilinear/full weighting)}.\end{gathered}
$$
Galerkin RAP and rediscretizing a five-point coarse operator are generally different; the basic geometric example uses rediscretization. Fixed sweeps and bounded stencils give O(N) work per cycle by a geometric sum. This does not establish grid-independent convergence or O(N) total solve cost for arbitrary anisotropy and coefficient jumps.

What to judge: iteration matrix, true residual and discretization error

For a fixed finite-dimensional stationary iteration, convergence for every initial error is equivalent to spectral radius below one. A nonnormal T can have transient growth, so its spectral radius does not imply monotone error norms.


$$
\rho(T)=\max_i|\lambda_i(T)|\lt1,\qquad e_k=T^ke_0.
$$
Even with stopping based on the true residual b−Ax, the forward-error bound includes conditioning. For b=0 use a separate absolute criterion. Algebraic error in the linear system and grid error relative to the continuous PDE are different; published comparison inputs, stopping rules and histories are unchanged.


$$
\frac{\|x_k-x_*\|_2}{\|x_*\|_2}\le\kappa_2(A)\frac{\|b-Ax_k\|_2}{\|b\|_2}\qquad(A\text{ nonsingular},\ b\ne0).
$$
Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Diffusion, boundaries and existing Poisson comparisons](/numerical-methods-atlas/en/read/elliptic/) · [CG, GMRES and BiCGSTAB](/numerical-methods-atlas/en/read/krylov-methods/) · [Algebraic coarsening and SA-AMG](/numerical-methods-atlas/en/read/amg/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- R. Barrett et al. (1994). Templates for the Solution of Linear Systems: stationary iterations and multigrid. https://netlib.org/templates/templates.html

<!-- method-explanations-markdown -->
## Equation notes and applicability

### Strict dominance and a counterexample to weak dominance

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/stationary-linear/#gauss-seidel)

$$
|a_{ii}|>\sum_{j\ne i}|a_{ij}|\quad(i=1,\ldots,n).
$$

Strict row diagonal dominance is sufficient. Weak dominance alone is insufficient even for a nonsingular matrix: this algebraic counterexample has an alternating error mode with eigenvalue −1.

$$
A=\begin{pmatrix}1&1\\-1&1\end{pmatrix},\quad\det A=2,\quad T_{\rm GS}=-(D+L)^{-1}U=\begin{pmatrix}0&-1\\0&-1\end{pmatrix},\quad\rho(T_{\rm GS})=1.
$$

For a general matrix, use the iteration-matrix criterion ρ(T)<1.

[Netlib Templates §2.4](https://netlib.org/templates/templates.html) Selected stationary-iteration applicability section.

<!-- /method-explanations-markdown -->
