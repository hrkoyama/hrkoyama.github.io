# DG, MUSCL and WENO from one conservation law: unknowns, traces and updates

DG, MUSCL and WENO from one conservation law: unknowns, traces and updates

Even for the same conservation law, methods differ in what they store, how they form interface values and what they evolve. Derive MUSCL, finite-volume WENO and DG from a common balance, then distinguish finite-difference WENO.

Jump to the equations: [MUSCL](#muscl) · [WENO](#weno) · [DG](#dg) · [DG / MUSCL](#dg-versus-muscl) · [Worked example](#worked-example)

Start from one conservation law and its cell means

Consider a scalar conservation law on uniform one-dimensional cells of width h. Here u is the conserved density and f(u) is its physical flux to the right. Use periodic boundaries or specified inflow/outflow data. Linear advection has f(u)=au; Burgers has f(u)=u²/2. We compare spatial constructions, without assuming equal accuracy, degrees of freedom or runtime.


$$
\partial_tu+\partial_x f(u)=0,\quad I_i=[x_{i-1/2},x_{i+1/2}],\quad \bar u_i=\frac1h\int_{I_i}u(x,t)\,dx
$$
Integration over a cell leaves only its outgoing and incoming boundary fluxes. A numerical solution that permits jumps uses one shared numerical flux at each interface. Finite-volume MUSCL and finite-volume WENO use this mean update; DG gives the same balance when its test function is constant.


$$
\frac{d\bar u_i}{dt}=-\frac{\widehat F_{i+1/2}-\widehat F_{i-1/2}}h,\qquad \frac d{dt}\sum_i h\bar u_i=\widehat F_{1/2}-\widehat F_{N+1/2}
$$
Adjacent cells use the same interface flux with opposite signs, so internal contributions telescope. Total mass is constant under periodic boundaries. This common conservation structure does not make the stored unknowns or interface constructions identical.

Separate reconstruction from the numerical flux

At an interface, u⁻ is the right trace of the left cell and u⁺ the left trace of the right cell. The superscripts indicate sides, not signs. MUSCL/WENO reconstruct these states from neighboring data; DG evaluates its evolved polynomial at the boundary. A consistent numerical flux satisfies F̂(v,v)=f(v).


$$
\widehat F_{i+1/2}=\mathcal F(u^-_{i+1/2},u^+_{i+1/2}),\qquad \mathcal F_{\rm Rus}(v,w)=\frac{f(v)+f(w)}2-\frac{\alpha_{i+1/2}}2(w-v)
$$
For this Rusanov example, take α to bound |f′| over the interval between the scalar states. For f(u)=au, α=|a| yields the upwind flux, equal to a u⁻ when a>0. Sharing a flux does not equate the internal representations of MUSCL, WENO and DG. Euler systems require further choices of state vectors, wave speeds and characteristic variables.

MUSCL: rebuild a limited line from cell means

The evolved finite-volume MUSCL unknown is the mean in each cell. With ξ=2(x−xᵢ)/h, reconstruct a line that preserves that mean. Here sᵢ is a cell-width increment, not a physical derivative. We use minmod as an example.


$$
\begin{aligned}a_i&=\bar u_i-\bar u_{i-1},\quad b_i=\bar u_{i+1}-\bar u_i,\quad s_i=\operatorname{minmod}(a_i,b_i),\\u_i^{\rm rec}(\xi)&=\bar u_i+\tfrac12s_i\xi,\quad u^-_{i+1/2}=\bar u_i+\tfrac12s_i,\quad u^+_{i-1/2}=\bar u_i-\tfrac12s_i,\\\operatorname{minmod}(a,b)&=\begin{cases}\operatorname{sign}(a)\min(|a|,|b|),&ab>0,\\0,&ab\le0.\end{cases}\end{aligned}
$$
The right state u⁺ at i+1/2 uses the next cell’s mean and slope. Feed both states to the flux and return to the shared mean balance. With Runge–Kutta, recompute slopes from each stage’s means; sᵢ is not independently time integrated. Other limiters such as MC change the slope rule while retaining this reconstruction role.

The usual spatial target is second order in smooth monotone regions; minmod can set the slope to zero at extrema. TVD and positivity depend on the complete flux/time/boundary/CFL construction. The method-of-lines version shown here is distinct from a MUSCL–Hancock half-step predictor.

Finite-volume WENO: combine candidate interface values

To make the finite-volume comparison explicit, first consider WENO5 with cell means as unknowns. Three candidates use three means each, spanning cells i−2 through i+2 overall. Each candidate is the right-interface value of a quadratic matching the three cell means on its substencil.


$$
\begin{aligned}p_0&=(2\bar u_{i-2}-7\bar u_{i-1}+11\bar u_i)/6,\\p_1&=(-\bar u_{i-1}+5\bar u_i+2\bar u_{i+1})/6,\\p_2&=(2\bar u_i+5\bar u_{i+1}-\bar u_{i+2})/6,\\u^-_{i+1/2}&=\sum_{k=0}^2\omega_kp_k,\quad \sum_k\omega_k=1.\end{aligned}
$$
Mirror the stencils for the right state. Finite-volume WENO still evolves means, rather than independently advancing polynomial coefficients. Fifth order describes the smooth-region spatial construction when the weights approach the required optimal values; it is not fifth-order accuracy at a discontinuity.

Smoothness indicators and JS/Z weights

Jiang–Shu indicators measure variation within each candidate stencil. The standard uniform-grid expressions below have units of u squared.


$$
\begin{aligned}\beta_0&=\tfrac{13}{12}(\bar u_{i-2}-2\bar u_{i-1}+\bar u_i)^2+\tfrac14(\bar u_{i-2}-4\bar u_{i-1}+3\bar u_i)^2,\\\beta_1&=\tfrac{13}{12}(\bar u_{i-1}-2\bar u_i+\bar u_{i+1})^2+\tfrac14(\bar u_{i-1}-\bar u_{i+1})^2,\\\beta_2&=\tfrac{13}{12}(\bar u_i-2\bar u_{i+1}+\bar u_{i+2})^2+\tfrac14(3\bar u_i-4\bar u_{i+1}+\bar u_{i+2})^2.\end{aligned}
$$
Starting from optimal linear weights d=(1/10,6/10,3/10), JS reduces the contribution of candidates with large indicators. Z also uses τ₅=|β₀−β₂|. The Z variant below uses exponent two.


$$
\begin{gathered}d=(1/10,6/10,3/10),\quad \omega_k=\frac{\alpha_k}{\sum_{j=0}^2\alpha_j},\\\alpha_k^{\rm JS}=\frac{d_k}{(\epsilon+\beta_k)^2},\qquad \alpha_k^{\rm Z}=d_k\left[1+\left(\frac{\tau_5}{\epsilon+\beta_k}\right)^2\right],\quad \tau_5=|\beta_0-\beta_2|.\end{gathered}
$$
Positive ε regularizes the denominator and must have the same units as β. Its relation to amplitude, units and mesh size, as well as critical points where derivatives vanish, affects weights and errors. The WENO-Z name alone guarantees neither order recovery at every critical point nor TVD, positivity or entropy stability. The existing critical-point supplement checks a bounded set of fixed inputs.

Finite-difference WENO uses point values and reconstructed fluxes

The atlas’s original Euler WENO5-JS/Z solvers are finite-difference schemes on point states Uᵢ, rather than the finite-volume state reconstruction above. A conservative flux-difference form does not by itself make its unknowns cell averages.


$$
\frac{du_i}{dt}=-\frac{\widehat f_{i+1/2}-\widehat f_{i-1/2}}h,\quad f_i^\pm=\tfrac12\bigl(f(u_i)\pm\alpha u_i\bigr),\quad \widehat f_{i+1/2}=\widehat f^+_{i+1/2}+\widehat f^-_{i+1/2}
$$
For global Lax–Friedrichs splitting, choose α as an appropriate wave-speed bound across the domain. Reconstruct positive fluxes with left-biased stencils and negative fluxes with right-biased stencils. The same candidate coefficients now act on split-flux samples, not on state cell means. With nonlinear fluxes, f of a mean also differs from the mean of f.


$$
f(u(x))=\frac1h\int_{x-h/2}^{x+h/2}H(s)\,ds\quad\Longrightarrow\quad \partial_x f(u(x))=\frac{H(x+h/2)-H(x-h/2)}h
$$
The auxiliary-flux interpretation explains why flux samples can be reconstructed as cell means of H. In general H at an interface is not the physical interface flux f(u) itself. Characteristic Euler reconstruction projects split fluxes into an eigenvector basis frozen at each interface, reconstructs components and transforms back. Keep this distinct from finite-volume state reconstruction followed by a Riemann flux.

DG: evolve the polynomial coefficients themselves

DG stores a degree-p polynomial in each element without requiring continuity between elements. Choose modal Legendre polynomials: P₀=1, P₁=ξ and P₂=(3ξ²−1)/2. Uᵢ,₀ is the mean; higher coefficients describe its internal shape. A scalar mesh with N elements has N(p+1) unknowns.


$$
u_h|_{I_i}=\sum_{m=0}^p U_{i,m}(t)P_m(\xi),\quad \xi=\frac{2(x-x_i)}h,\quad \int_{-1}^1P_mP_n\,d\xi=\frac{2\delta_{mn}}{2m+1},\quad \bar u_i=U_{i,0}
$$
Multiply the conservation law by any test polynomial v of degree at most p within the element. Integrate the flux term by parts and replace its boundary fluxes by shared numerical fluxes. The semidiscrete weak form uses the element’s own test-function trace at each boundary.


$$
\int_{I_i}v\,\partial_tu_h\,dx-\int_{I_i}f(u_h)\partial_xv\,dx+\widehat F_{i+1/2}v(x_{i+1/2}^-)-\widehat F_{i-1/2}v(x_{i-1/2}^+)=0
$$
Choose v=Pₘ in turn and map to the reference interval. Legendre orthogonality gives a diagonal mass matrix for this affine one-dimensional setting with exact integration. Each modal equation contains a volume integral and both boundary fluxes.


$$
\frac{h}{2m+1}\frac{dU_{i,m}}{dt}=\int_{-1}^1 f(u_h(\xi))P_m^{\prime}(\xi)\,d\xi-\widehat F_{i+1/2}+(-1)^m\widehat F_{i-1/2},\quad m=0,\ldots,p
$$
Endpoint evaluation gives u⁻ at i+1/2 as ΣₘUᵢ,ₘ and u⁺ as Σₘ(−1)ᵐUᵢ₊₁,ₘ. Nonlinear volume fluxes require choices of quadrature and aliasing treatment. Nodal DG can represent the same polynomial space by values at solution points, but quadrature, mass matrices, fluxes and stabilization remain part of the comparison.

The p=0 limit and why p=1 differs from MUSCL

For m=0, P₀′=0 removes the volume term and DG’s mean satisfies the original finite-volume balance. At p=0 there are no other modes: with matching numerical fluxes, initial means, boundaries and time integration, it equals piecewise-constant finite volumes.


$$
f(u)=au:\qquad h\dot U_{i,0}=-(\widehat F_{i+1/2}-\widehat F_{i-1/2}),\qquad \frac h3\dot U_{i,1}=2aU_{i,0}-\widehat F_{i+1/2}-\widehat F_{i-1/2}
$$
Degree-one DG also uses a line, but solves separate differential equations for its mean and slope mode. MUSCL instead rebuilds the analogous mode as sᵢ/2 at each stage. Identical initial lines and fluxes therefore do not generally produce identical subsequent interface states. DG limiters can modify higher modes; unlimited DG is not automatically TVD.

A small calculation with the same cell means

First take means ūᵢ₊ⱼ=2+j. The central minmod increment is one and MUSCL’s right value is 2.5. All three WENO candidates equal 2.5, regardless of normalized weights. A DG mean U₀=2 alone does not determine its right trace; the slope mode is also needed.


$$
\bar u_{i+j}=2+j:\quad s_i=1,\quad (p_0,p_1,p_2)=(5/2,5/2,5/2),\quad u_{h,i}(1)=U_{i,0}+U_{i,1}\quad(p=1)
$$
Next take u(x)=x², h=1 and central cell center zero. The means are ūᵢ₊ⱼ=j²+1/12: the central mean is 1/12, the central point value is zero, and the exact right-interface value is 1/4. Opposite-sign increments make minmod zero, so MUSCL gives 1/12. Each quadratic WENO candidate reproduces this quadratic and gives 1/4.


$$
\begin{gathered}\bar u_{i+j}=j^2+1/12,\quad u(1/2)=1/4,\quad u_{\rm MUSCL}^-=1/12,\quad p_0=p_1=p_2=1/4,\\x^2=\frac1{12}P_0(\xi)+\frac16P_2(\xi),\quad \xi=2x.\end{gathered}
$$
An exactly projected degree-two DG polynomial stores U₀=1/12, U₁=0 and U₂=1/6 and represents this initial quadratic exactly; degree one cannot represent its curvature. This is a reconstruction/representation identity, not a measured time-dependent error or a shock-capturing ranking.

Account for time integration, unknowns and stabilization

After spatial discretization, dU/dt=L(U). U collects means for finite-volume MUSCL/WENO and all modes for DG. For example, apply the same SSPRK(3,3) below, with the required reconstruction, fluxes, boundaries and limiting at every stage.


$$
\begin{aligned}U^{(1)}&=U^n+\Delta t L(U^n),\\U^{(2)}&=\tfrac34U^n+\tfrac14[U^{(1)}+\Delta t L(U^{(1)})],\\U^{n+1}&=\tfrac13U^n+\tfrac23[U^{(2)}+\Delta t L(U^{(2)})].\end{aligned}
$$
Typical smooth-solution spatial targets are order two for MUSCL, five for WENO5 and p+1 for degree-p DG, subject to limiting, critical points, quadrature, boundaries and regularity. SSPRK3 with Δt proportional to h can make its O(Δt³) time error dominate WENO5. Isolate time error when measuring spatial order.

Scalar finite volumes advance N means; DG advances N(p+1) coefficients. Explicit DG timesteps typically become more restrictive as p rises, often with a scale like |a|Δt/h proportional to 1/(2p+1); constants and validity depend on integrator, flux, basis and dimension. Neither stencil width nor equal cell counts establish matched cost.

MUSCL limits reconstructed slopes, WENO adapts candidate weights, and DG evolves polynomial modes. They can be combined: for example, a DG troubled-cell treatment can use a WENO-type reconstruction. Compare explicit choices of unknowns, reconstruction, flux, time stepping and stabilization rather than treating the three names as mutually exclusive complete solvers.

Continue to the existing explanations and examples

This chapter connects formulations using common notation. It adds no scientific solver, measured results, independent reference or accuracy guarantee. Read existing examples under their own dated choices of unknowns, inputs, boundaries, tolerances and timesteps.

[MUSCL slope limiters](/numerical-methods-atlas/en/read/limiters/)

[Characteristic finite-difference WENO-Z](/numerical-methods-atlas/en/read/reconstruction/)

[WENO critical points and epsilon](/numerical-methods-atlas/en/read/validation-weno-critical/)

[Legendre/nodal bases and mass matrices](/numerical-methods-atlas/en/read/basis-functions/)

[FR and DG correspondence](/numerical-methods-atlas/en/read/flux-reconstruction/)

[Periodic advection with modal DG and FR](/numerical-methods-atlas/en/read/validation-sem-fr/)

[Runge–Kutta stages, order and SSP](/numerical-methods-atlas/en/read/runge-kutta/)

[Test definitions and original solver scope](/numerical-methods-atlas/en/read/benchmarks/)

## Publication scope

This update adds a mathematical comparison. Existing scientific code, fixed inputs, measurements, tolerances and immutable releases are unchanged. Algebraic illustrations are not time-dependent numerical validation.

## Sources

- Chi-Wang Shu (1997). Essentially Non-Oscillatory and Weighted Essentially Non-Oscillatory Schemes for Hyperbolic Conservation Laws. https://ntrs.nasa.gov/api/citations/19980007543/downloads/19980007543.pdf
- Bernardo Cockburn and Chi-Wang Shu (2001). Runge–Kutta Discontinuous Galerkin Methods for Convection-Dominated Problems. https://doi.org/10.1023/A:1012873910884
- H. T. Huynh (2014). On Formulations of Discontinuous Galerkin and Related Methods for Conservation Laws. https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf
- Bram van Leer (1979). Towards the ultimate conservative difference scheme. V. A second-order sequel to Godunov’s method. https://doi.org/10.1016/0021-9991(79)90145-1
- Rafael Borges, Monique Carmona, Bruno Costa and Wai Sun Don (2008). An improved weighted essentially non-oscillatory scheme for hyperbolic conservation laws. https://doi.org/10.1016/j.jcp.2007.11.038

<!-- method-explanations-markdown -->
## Equation notes and applicability

### Flux, limiter and CFL behind a TVD claim

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/dg-muscl-weno/#muscl)

Consider constant-speed a>0 advection, upwind flux a(uᵢ+sᵢ/2) and forward Euler. Set Δᵢ=uᵢ−uᵢ₋₁ and C=aΔt/Δx. Suppose Sweby limiter bounds give both displayed slope ratios in [0,2].

$$
u_i^+=u_i-c_i\Delta_i,\qquad c_i=C\left(1+\frac{s_i}{2\Delta_i}-\frac{s_{i-1}}{2\Delta_i}\right),\qquad 0\le c_i\le2C\le1\quad(C\le1/2).
$$

$$
\Delta_i^+=(1-c_i)\Delta_i+c_{i-1}\Delta_{i-1}\quad\Longrightarrow\quad \sum_i|\Delta_i^+|\le\sum_i|\Delta_i|\quad\text{(periodic grid)}.
$$

If Δᵢ=0, both corresponding limited slopes vanish; use the original update without evaluating 0/0. An SSP integrator inherits this sufficient bound through convex combinations of allowed Euler maps. It is not a universal CFL theorem for systems, other fluxes or MUSCL–Hancock.

### Reading interface accuracy from weight errors

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/dg-muscl-weno/#weno)

Assume exact cell averages of a smooth function on a uniform grid. The three candidates pₖ are third-order interface approximations and their optimal linear combination is fifth order. Normalized weights give

$$
\sum_k\omega_k p_k-u_f=\left(\sum_kd_kp_k-u_f\right)+\sum_k(\omega_k-d_k)(p_k-u_f),\qquad \sum_k\omega_k=\sum_kd_k=1.
$$

$$
p_k-u_f=O(h^3),\quad \sum_kd_kp_k-u_f=O(h^5),\quad \omega_k-d_k=O(h^2)\quad\Longrightarrow\quad \sum_k\omega_kp_k-u_f=O(h^5).
$$

Inspect βₖ, τ, ε and the resulting order of ωₖ−dₖ. Critical points and the h-scaling of ε matter; neither a universal JS order loss nor unconditional fifth-order recovery by Z follows. This is a sufficient finite-volume interface condition, not a proof of fifth order for the flux derivative or full time-dependent scheme.

### Reading interface accuracy from weight errors

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/dg-muscl-weno/#weno-weights)

Assume exact cell averages of a smooth function on a uniform grid. The three candidates pₖ are third-order interface approximations and their optimal linear combination is fifth order. Normalized weights give

$$
\sum_k\omega_k p_k-u_f=\left(\sum_kd_kp_k-u_f\right)+\sum_k(\omega_k-d_k)(p_k-u_f),\qquad \sum_k\omega_k=\sum_kd_k=1.
$$

$$
p_k-u_f=O(h^3),\quad \sum_kd_kp_k-u_f=O(h^5),\quad \omega_k-d_k=O(h^2)\quad\Longrightarrow\quad \sum_k\omega_kp_k-u_f=O(h^5).
$$

Inspect βₖ, τ, ε and the resulting order of ωₖ−dₖ. Critical points and the h-scaling of ε matter; neither a universal JS order loss nor unconditional fifth-order recovery by Z follows. This is a sufficient finite-volume interface condition, not a proof of fifth order for the flux derivative or full time-dependent scheme.

### What the upwind flux dissipates

[Defining-equation section](https://hrkoyama.github.io/numerical-methods-atlas/en/read/dg-muscl-weno/#dg)

For periodic constant-speed a advection, consider semidiscrete DG with exact quadrature. Testing with u_h and summing element integration-by-parts and interface terms gives

$$
\frac12\frac{d}{dt}\sum_K\int_K u_h^2\,dx=-\frac{|a|}{2}\sum_{\text{faces}}[u_h]^2\le0.
$$

This is L² energy stability. TVD, nodal positivity, nonlinear entropy stability and fully discrete stability require additional conditions. Specify quadrature aliasing, fluxes, limiting and time integration before generalizing.

<!-- /method-explanations-markdown -->
