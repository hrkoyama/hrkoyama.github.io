# Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW

Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW

Follow the derivative, discrete update and amplification factor to judge order, dissipation, dispersion and bounds separately.

Starting point: one advection equation and Taylor expansion

Consider constant-speed scalar advection on a uniform periodic grid. The unknowns are point values and C is signed. Forward Euler is used below to expose the differences between spatial stencils; spatial forward/backward differences and explicit/implicit time integration are separate choices.


$$
\begin{gathered}u_t+a u_x=0,\quad a\in\mathbb R,\quad x_j=jh,\quad t_n=n\Delta t,\\h>0,\quad\Delta t>0,\quad C=a\Delta t/h,\qquad u_j^n=\widehat u^{\,n}e^{ij\theta}.\end{gathered}
$$
Expand a smooth solution on both sides of a node. Subtraction and division by h identify the derivative and the leading error term. This smooth Taylor argument does not establish an order at a discontinuity.


$$
\begin{gathered}u(x\pm h)=u\pm h u_x+\frac{h^2}{2}u_{xx}\pm\frac{h^3}{6}u_{xxx}+\frac{h^4}{24}u_{xxxx}+O(h^5).\end{gathered}
$$
Forward spatial difference: the right neighbour and the propagation direction

Subtract the central value from the right neighbour. The leading error is a positive multiple of the second derivative and is first order in h.


$$
D_+u_j=\frac{u_{j+1}-u_j}{h}=u_x+\frac h2u_{xx}+\frac{h^2}{6}u_{xxx}+O(h^3).
$$
Insert this derivative into forward Euler and substitute a Fourier mode. The non-amplifying range for every grid wave number is −1≤C≤0. For positive a the stencil is downwind and amplifies modes; for negative a it is the upwind stencil. Its name alone does not imply unconditional instability.


$$
\begin{gathered}u_j^{n+1}=u_j^n-C(u_{j+1}^n-u_j^n),\\G_+=1-C(e^{i\theta}-1),\\|G_+|^2=1+4C(1+C)\sin^2(\theta/2).\end{gathered}
$$
Backward spatial difference: the left neighbour

Subtracting the left neighbour reverses the sign of the leading second-derivative error. The spatial order remains one.


$$
D_-u_j=\frac{u_j-u_{j-1}}{h}=u_x-\frac h2u_{xx}+\frac{h^2}{6}u_{xxx}+O(h^3).
$$
With the same time stepper the non-amplifying range is 0≤C≤1. It is upwind for positive speed and downwind for negative speed. Backward in space does not mean that the new time level is solved implicitly.


$$
\begin{gathered}u_j^{n+1}=u_j^n-C(u_j^n-u_{j-1}^n),\\G_-=1-C(1-e^{-i\theta}),\\|G_-|^2=1-4C(1-C)\sin^2(\theta/2).\end{gathered}
$$
Centered spatial difference: symmetry and the role of time integration

Subtracting the two Taylor expansions cancels the even terms and gives a second-order derivative. The periodic semidiscrete eigenvalue is imaginary: these semidiscrete modes do not decay, but their phase speed a sinθ/θ generally differs from a.


$$
\begin{gathered}D_0u_j=\frac{u_{j+1}-u_{j-1}}{2h}=u_x+\frac{h^2}{6}u_{xxx}+O(h^4),\\\dot u_j=-aD_0u_j,\qquad\lambda_h=-i\frac ah\sin\theta.\end{gathered}
$$
Forward Euler changes the result: it amplifies modes with nonzero sinθ. Second-order spatial consistency is separate from stability. At θ=π the alternating grid mode has zero discrete derivative and is not transported correctly. A different RK method, diffusion or a boundary requires analysis of that complete update.


$$
G_{\rm FE+0}=1-iC\sin\theta,\qquad |G_{\rm FE+0}|^2=1+C^2\sin^2\theta.
$$
Upwind: choose the stencil by the sign and inspect its convex weights

Positive speed brings information from the left and negative speed from the right. Splitting the speed into positive and negative parts gives one expression for both signs; a difference of the displayed interface fluxes gives the same semidiscrete operator.


$$
\begin{gathered}a^+=\max(a,0),\quad a^-=\min(a,0),\\\dot u_j=-a^+D_-u_j-a^-D_+u_j,\\\widehat F(u_L,u_R)=a^+u_L+a^-u_R.\end{gathered}
$$
The Euler update is a weighted sum of three grid values. For |C|≤1 its coefficients are nonnegative and sum to one, proving preservation of scalar bounds; periodic total variation is also nonincreasing. This conclusion does not automatically extend to systems or higher-order reconstruction.


$$
u_j^{n+1}=(1-|C|)u_j^n+\max(C,0)u_{j-1}^n+\max(-C,0)u_{j+1}^n.
$$
Retaining the time Taylor term gives the following leading artificial viscosity at fixed Courant number. This modified equation is an asymptotic smooth-solution statement, not a shock-error prediction. The exact one-cell shift at |C|=1 is a special case.


$$
u_t+a u_x=\frac{|a|h}{2}(1-|C|)u_{xx}+O(h^2)\qquad(\Delta t=O(h)).
$$
Lax–Friedrichs: rewrite averaging as flux viscosity

Classical LF replaces the central value in the Euler update by the average of its neighbours. Rewriting that fully discrete step as a shared flux difference identifies the viscosity speed h/Δt.


$$
u_j^{n+1}=\frac{u_{j+1}^n+u_{j-1}^n}{2}-\frac C2(u_{j+1}^n-u_{j-1}^n).
$$

$$
\begin{gathered}\widehat F=\frac{a(u_L+u_R)}2-\frac\alpha2(u_R-u_L),\qquad\alpha=h/\Delta t,\\u_j^{n+1}=u_j^n-\frac{\Delta t}{h}(\widehat F_{j+1/2}-\widehat F_{j-1/2}).\end{gathered}
$$
Mode substitution gives non-amplification for |C|≤1. The displayed ν is the leading modified-equation diffusivity for a smooth solution with Δt proportional to h. At θ=π, G=−1, so not every nonconstant mode is damped. Local Rusanov speeds and global LF splitting in WENO use different viscosity choices and constructions.


$$
\begin{gathered}G_{\rm LF}=\cos\theta-iC\sin\theta,\\|G_{\rm LF}|^2=1-(1-C^2)\sin^2\theta,\\\nu_{\rm num}=\frac{h^2}{2\Delta t}(1-C^2).\end{gathered}
$$
Lax–Wendroff: replace time Taylor terms by spatial derivatives

Differentiate the constant-speed PDE once more in time to replace the second time derivative by a spatial derivative. This supplies the second-order time term. Variable coefficients and nonlinear fluxes require their own differentiated equations.


$$
\begin{gathered}u_t=-a u_x,\quad u_{tt}=a^2u_{xx},\\u(t+\Delta t)=u-a\Delta t\,u_x+\frac{a^2\Delta t^2}{2}u_{xx}+O(\Delta t^3).\end{gathered}
$$
Use centered first and three-point second differences to obtain the update. The second line merely regroups its coefficients. For 0<C<1 the right coefficient is negative: this is not a convex scalar average, so oscillations and bound violations are possible.


$$
\begin{gathered}u_j^{n+1}=u_j^n-\frac C2(u_{j+1}^n-u_{j-1}^n)+\frac{C^2}{2}(u_{j+1}^n-2u_j^n+u_{j-1}^n),\\u_j^{n+1}=\frac{C(C+1)}2u_{j-1}^n+(1-C^2)u_j^n+\frac{C(C-1)}2u_{j+1}^n.\end{gathered}
$$
Non-amplification for |C|≤1 in this linear periodic problem still permits both phase and amplitude errors. A dispersive leading low-wave-number error does not mean that the method is purely nondissipative. Boundaries, discontinuities and nonlinear conservation laws need separate arguments.


$$
\begin{gathered}G_{\rm LW}=1-iC\sin\theta+C^2(\cos\theta-1),\\|G_{\rm LW}|^2=1-4C^2(1-C^2)\sin^4(\theta/2).\end{gathered}
$$
Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Stability, CFL, dissipation and dispersion](/numerical-methods-atlas/en/read/stability/) · [Conservative reconstruction and high-order methods](/numerical-methods-atlas/en/read/dg-muscl-weno/) · [Common guide to error and stability](/numerical-methods-atlas/en/read/accuracy-stability/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- R. R. Rosales (2022). Notes: von Neumann Stability Analysis. https://math.mit.edu/classes/18.300/Notes/Notes_vNSA.pdf
