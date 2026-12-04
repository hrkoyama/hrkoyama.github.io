# Constrained time integration: DAE, SHAKE and RATTLE

Constrained time integration: DAE, SHAKE and RATTLE

Algebraic constraints are not removed by merely decreasing an ODE timestep. Specify consistent initial data and the time levels and variables where each constraint is imposed.

DAE: solve differential and algebraic variables together

For a semi-explicit index-1 system with invertible g_z, write backward Euler and its Newton matrix. Higher-index problems do not automatically satisfy these assumptions.


$$
\dot x=f(t,x,z),\quad 0=g(t,x,z),\qquad G(X,Z)=\begin{pmatrix}X-x_n-hf(t_{n+1},X,Z)\\g(t_{n+1},X,Z)\end{pmatrix}=0.
$$

$$
\begin{pmatrix}I-hf_x&-hf_z\\g_x&g_z\end{pmatrix}\begin{pmatrix}\delta X\\\delta Z\end{pmatrix}=-G(X,Z).
$$
Initial values must satisfy g=0 and derivatives must satisfy differentiated constraints. Scale differential and algebraic variables/residuals according to units. Singular g_z invalidates local elimination; a small nonlinear residual leaves discretization error.

SHAKE: constrain a position-Verlet recurrence

Use a constant SPD mass M, potential V and independent position constraints g(q)=0, with G=g_q. Choose λ to constrain the new position.


$$
q_{n+1}=2q_n-q_{n-1}-h^2M^{-1}[\nabla V(q_n)+G(q_n)^T\lambda_n],\qquad g(q_{n+1})=0.
$$

$$
p_n^c=M\frac{q_{n+1}-q_{n-1}}{2h},\qquad G(q_n)M^{-1}p_n^c\ne0\quad\text{in general}.
$$
Choose the local root of the nonlinear constraint solve and a consistent starting position pair. Centered momenta exist only at interior points and need not satisfy the tangent constraint. Separate finite-tolerance constraint residual from trajectory error.

RATTLE: constrain positions and tangent momenta

Rewrite the constrained force as one kick–drift–kick step and introduce a separate final momentum multiplier μ. Initial data must also satisfy g(qₙ)=0 and G(qₙ)M⁻¹pₙ=0.


$$
\begin{aligned}p_{n+1/2}&=p_n-\frac h2[\nabla V(q_n)+G(q_n)^T\lambda_n],\\q_{n+1}&=q_n+hM^{-1}p_{n+1/2},\qquad g(q_{n+1})=0,\\p_{n+1}&=p_{n+1/2}-\frac h2[\nabla V(q_{n+1})+G(q_{n+1})^T\mu_n],\\0&=G(q_{n+1})M^{-1}p_{n+1}.\end{aligned}
$$
Determine λ from position and μ from the final tangent condition. Second order, reversibility and symplecticity on the constraint manifold require smooth independent constraints, invertible GM⁻¹Gᵀ, sufficiently small fixed steps and accurate constraint solves. Exact preservation of the original energy is a separate property.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[General DAEs and index cautions](/numerical-methods-atlas/en/read/dae/) · [Existing constrained pendulum example](/numerical-methods-atlas/en/read/validation-geometric-controls/) · [Unconstrained symplectic maps](/numerical-methods-atlas/en/read/symplectic/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- E. Hairer (2010). Geometric Numerical Integration, Lecture2. https://www.unige.ch/~hairer/poly_geoint/week2.pdf
