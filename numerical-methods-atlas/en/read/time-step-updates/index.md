# Follow Euler, Runge–Kutta and implicit midpoint on one ODE

Follow Euler, Runge–Kutta and implicit midpoint on one ODE

Go beyond stage counts and amplification polynomials: compare the actual times and states where the right-hand side is evaluated.

Follow evaluation states and weights on one ODE

Here h denotes a time step. For a PDE, first specify f, including spatial discretization and boundaries. Matching a smooth-solution Taylor expansion to the stages gives order conditions. A stage Yᵢ is not generally an exact intermediate solution.


$$
\dot y=f(t,y),\qquad t_{n+1}=t_n+h,\quad h>0,\qquad z=h\lambda\ \text{for }\dot y=\lambda y.
$$

$$
y(t+h)=y+h f+\frac{h^2}{2}(f_t+f_yf)+O(h^3).
$$

$$
\begin{gathered}Y_i=y_n+h\sum_{j\lt i}a_{ij}k_j,\quad k_i=f(t_n+c_i h,Y_i),\\y_{n+1}=y_n+h\sum_i b_i k_i,\qquad c=A\boldsymbol1.\end{gathered}
$$
An explicit RK matrix is strictly lower triangular. These are the order-one, order-two and order-three conditions; ⊙ denotes componentwise multiplication. Matching an exponential polynomial on a scalar linear test does not verify every nonlinear order condition. The existing RK chapter derives the two-stage family containing Heun, explicit midpoint and Ralston.


$$
\begin{gathered}b^T\boldsymbol1=1,\qquad b^Tc=\tfrac12,\\b^T(c\odot c)=\tfrac13,\qquad b^TAc=\tfrac16.\end{gathered}
$$
Forward Euler: advance along the old tangent

Retain the first Taylor term and evaluate f once at the old state. For smooth problems, local error is O(h²) and global error on a fixed interval is O(h) under the required stability assumptions.


$$
y_{n+1}=y_n+h f(t_n,y_n),\qquad R_{\rm FE}(z)=1+z.
$$
Its scalar absolute-stability region is the unit disk centred at−1. A negative real eigenvalue requires h|λ|≤2, but a purely imaginary undamped mode has no nonzero non-amplifying step. This scalar condition is not a universal nonlinear PDE CFL bound.


$$
|1+z|\le1,\qquad |R_{\rm FE}(i\omega h)|^2=1+\omega^2h^2.
$$
Backward Euler: solve an equation containing the new-state right-hand side

Evaluating f at the new time and state produces an equation for unknown Y. The Newton correction below is one way to solve it, not a guarantee of convergence for every nonlinear problem.


$$
G(Y)=Y-y_n-h f(t_n+h,Y)=0,\qquad y_{n+1}=Y.
$$

$$
\begin{gathered}[I-h f_y(t_n+h,Y^{(k)})]\,\delta^{(k)}=-G(Y^{(k)}),\\Y^{(k+1)}=Y^{(k)}+\delta^{(k)},\qquad R_{\rm BE}(z)=\frac1{1-z}.\end{gathered}
$$
The scalar stability region contains the left half-plane (A-stability), and R tends to zero along large negative z (L-stability). The time order is one. Stage-solve residual, time error and nonlinear admissibility are separate questions. The public oscillator notebook is a linear example using the closed-form R.

Kutta RK3: three evaluations with a negative stage coefficient

Use a midpoint slope, then subtract the old slope and add twice the second slope for the last stage. These stages with weights(1,4,1)/6 satisfy the third-order conditions. Its negative stage coefficient distinguishes it from the convex SSPRK(3,3) construction.


$$
\begin{gathered}k_1=f(t_n,y_n),\\k_2=f(t_n+h/2,y_n+hk_1/2),\\k_3=f(t_n+h,y_n-hk_1+2hk_2),\\y_{n+1}=y_n+\frac h6(k_1+4k_2+k_3).\end{gathered}
$$
Kutta RK3 and SSPRK(3,3) share the scalar linear R(z), while their nonlinear stage states and SSP guarantees differ. Nonfinite right-hand sides or stages leaving the problem’s admissible domain still require attention.

SSPRK(3,3): convex combinations of Euler updates

Each bracket is a forward-Euler step. Nonnegative weights summing to one inherit a convex Euler stability property for h≤h_FE. In a nonautonomous system the third evaluation returns to time tₙ+h/2.


$$
\begin{gathered}Y_1=y_n+h f(t_n,y_n),\\Y_2=\tfrac34y_n+\tfrac14[Y_1+h f(t_n+h,Y_1)],\\y_{n+1}=\tfrac13y_n+\tfrac23[Y_2+h f(t_n+h/2,Y_2)].\end{gathered}
$$
It has three stages, order three and SSP coefficient one. The spatial operator, step restriction, stage boundaries and any limiting must satisfy the premise; the SSP name does not make an arbitrary spatial discretization TVD or positive.

SSPRK(4,3): build from half-size Euler steps

The first two and final stages are Euler steps of size h/2. The third stage is also a convex combination of the old state and an h/2 Euler step. The resulting step restriction is therefore2h_FE for the same Euler premise.


$$
\begin{gathered}Y_1=y_n+\tfrac h2 f(t_n,y_n),\\Y_2=Y_1+\tfrac h2 f(t_n+h/2,Y_1),\\Y_3=\tfrac23y_n+\tfrac13Y_2+\tfrac h6f(t_n+h,Y_2),\\y_{n+1}=Y_3+\tfrac h2 f(t_n+h/2,Y_3).\end{gathered}
$$
The evaluation times are(0,1/2,1,1/2)h. Four evaluations still give order three, with an additional z⁴/48 term in R. A doubled admissible step is not a claim of doubled runtime performance.

Classical RK4: four stages and fourth-order conditions

Evaluate two midpoint slopes at different predicted states. Equal times do not make the second and third stage states equal. Both the stages and the1,2,2,1 weights define the method.


$$
\begin{gathered}k_1=f(t_n,y_n),\qquad k_2=f(t_n+h/2,y_n+hk_1/2),\\k_3=f(t_n+h/2,y_n+hk_2/2),\quad k_4=f(t_n+h,y_n+hk_3),\\y_{n+1}=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4).\end{gathered}
$$
Fourth order requires these four additional conditions beyond the first three orders. Classical RK4 satisfies them. Smooth-solution fourth order, scalar absolute stability and its zero general nonlinear SSP coefficient are distinct properties.


$$
\begin{gathered}b^T(c\odot c\odot c)=\tfrac14,\quad b^T A(c\odot c)=\tfrac1{12},\\b^T\operatorname{diag}(c)Ac=\tfrac18,\qquad b^TA^2c=\tfrac1{24}.\end{gathered}
$$
SSPRK(5,4): published decimal coefficients in increment form

This display uses autonomous L(y). For a nonautonomous problem augment the state by time as below, or evaluate the Butcher tableau at c=A1. The five-stage fourth-order method in the author review§3.1 is written in increments from yₙ, matching the public code convention.


$$
\frac d{dt}\begin{pmatrix}t\\y\end{pmatrix}=\begin{pmatrix}1\\f(t,y)\end{pmatrix}.
$$

$$
\begin{aligned}Y_1={}&y_n+0.391752226571890h L(y_n),\\Y_2={}&y_n+0.555629506348765(Y_1-y_n)\\&+0.368410593050371h L(Y_1),\\Y_3={}&y_n+0.379898148511597(Y_2-y_n)\\&+0.251891774271694h L(Y_2).\end{aligned}
$$

$$
\begin{aligned}Y_4={}&y_n+0.821920045606868(Y_3-y_n)\\&+0.544974750228521h L(Y_3),\\y_{n+1}={}&y_n+0.517231671970585(Y_2-y_n)\\&+0.096059710526147(Y_3-y_n)\\&+0.386708617503269(Y_4-y_n)\\&+0.063692468666290h L(Y_3)\\&+0.226007483236906h L(Y_4).\end{aligned}
$$
The decimals retain source precision and are not exact rational coefficients. Distinguish the theoretical fourth-order conditions from finite-precision coefficient checks. Increment form avoids adding a rounded affine-weight-sum defect to a constant state. The public code converts this form to a tableau and records conservative SSP coefficient1.508; coefficients, tolerances and tests are unchanged.

Implicit midpoint: evaluate at the mean endpoint state

Unlike explicit midpoint, the right-hand side uses the average with the unknown endpoint Y. That equation must be solved; its Newton Jacobian is I−(h/2)fᵧ.


$$
Y-y_n-h f\!\left(t_n+\frac h2,\frac{y_n+Y}{2}\right)=0,\qquad y_{n+1}=Y.
$$
It is second order and A-stable and preserves amplitude on scalar imaginary modes. Phase is generally inexact, and R tends to−1 on stiff negative modes, so it is not L-stable. Symplecticity for Hamiltonian systems is also distinct from exact preservation of arbitrary energies.


$$
R_{\rm IM}(z)=\frac{1+z/2}{1-z/2},\qquad |R_{\rm IM}(i\omega h)|=1,\quad\lim_{z\to-\infty}R_{\rm IM}(z)=-1.
$$
Comparison conditions: linear stability, convexity and stage times

Substitute the scalar linear test into the stages and eliminate them to obtain R. Its unit-modulus bound is a scalar non-amplification condition, not a test of every nonnormal transient or nonlinear admissible state.


$$
R(z)=1+z b^T(I-zA)^{-1}\boldsymbol1,\qquad R_{\rm RK4}(z)=1+z+\frac{z^2}2+\frac{z^3}6+\frac{z^4}{24}.
$$
Assume the Euler property for a convex functional Φ and express each stage as a convex combination to obtain a sufficient SSP restriction. Omit terms with α=β=0 and require positive α whenever β is positive. Terms with zero β are excluded from the minimum. This coefficient belongs to the displayed decomposition; the absolute PDE CFL still depends on the spatial operator, separately from order and stage count.


$$
\begin{gathered}\Phi(y+\tau L(y))\le\Phi(y)\quad(0\le\tau\le h_{\rm FE}),\\Y_i=\sum_{j:\alpha_{ij}>0}\alpha_{ij}\left[Y_j+h\frac{\beta_{ij}}{\alpha_{ij}}L(Y_j)\right],\\\alpha_{ij}\ge0,\quad\sum_{j:\alpha_{ij}>0}\alpha_{ij}=1,\quad\beta_{ij}\ge0,\quad\alpha_{ij}=0\Longrightarrow\beta_{ij}=0,\\h\le C_{\rm SSP}h_{\rm FE},\qquad C_{\rm SSP}=\min_{\beta_{ij}>0}\frac{\alpha_{ij}}{\beta_{ij}}.\end{gathered}
$$
Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[The Heun, explicit-midpoint and Ralston family](/numerical-methods-atlas/en/read/runge-kutta/) · [BDF2, SDIRK2, IMEX and adaptive steps](/numerical-methods-atlas/en/read/stiff-integration/) · [Splitting Hamiltonian systems](/numerical-methods-atlas/en/read/symplectic/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- S. Gottlieb, D. I. Ketcheson and C.-W. Shu (2008). High Order Strong Stability Preserving Time Discretizations: author preprint. https://www.davidketcheson.info/assets/papers/sspreview.pdf
- D. I. Ketcheson (2026). Numipedia: Classical RK4. https://ketch.github.io/numipedia/methods/RK44.html
- Gkeyll developers (2026). Strong-stability preserving Runge–Kutta time-steppers. https://gkeyll.readthedocs.io/en/latest/dev/ssp-rk.html
