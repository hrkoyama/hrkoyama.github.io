# Fourier methods: DFT, spectral differentiation and linear evolution

Fourier methods: DFT, spectral differentiation and linear evolution

Transform periodic nodal samples into Fourier coefficients so that differentiation becomes multiplication by wavenumber. Linear advection and diffusion also admit explicit modal evolution. Distinguish nodal data, finite-volume averages, the FFT algorithm and time integration.

Equations: [Periodic grid and DFT convention](#periodic-grid) · [Fourier differentiation: multiply coefficients by ik](#fourier-differentiation) · [Advection and diffusion: evolve each mode](#linear-evolution) · [An exact single-mode identity](#single-mode) · [Even grids, Nyquist modes and aliasing](#nyquist-aliasing) · [Existing reading and code](#existing-reading)

Periodic grid and DFT convention

On a periodic interval of length L, use x_j=jL/N without duplicating x=L. Begin with odd N=2M+1. The samples are nodal values, not cell averages. Wavenumber has inverse-length units; the forward transform below carries the factor 1/N.


$$
\kappa_k=\frac{2\pi k}{L},\quad \widehat u_k=\frac1N\sum_{j=0}^{N-1}u_j e^{-2\pi i k j/N},\quad u_N(x)=\sum_{k=-M}^{M}\widehat u_k e^{i\kappa_kx},\quad u_N(x_j)=u_j.
$$
An FFT computes these discrete transforms, usually in O(N log N) work. Calling an FFT does not itself specify a differentiation rule or a time integrator.

Fourier differentiation: multiply coefficients by ik

Differentiate the trigonometric interpolant and sample it back on the grid. For derivative order q, multiply each coefficient by (i kappa)^q: i kappa for the first derivative and minus kappa squared for the second. Conjugate symmetry pairs the non-Nyquist modes for real input.


$$
(D^{(q)}u)_j=\sum_{k=-M}^{M}(i\kappa_k)^q\widehat u_k e^{2\pi i k j/N},\qquad \widehat{D u}_k=i\kappa_k\widehat u_k,\quad \widehat{D^2u}_k=-\kappa_k^2\widehat u_k.
$$
Smooth periodic solutions can converge rapidly. This is a global interpolatory derivative, not a fixed-order local difference stencil. Discontinuities and incompatible periodic joins produce Gibbs oscillations and slow coefficient decay.

Advection and diffusion: evolve each mode

For constant-coefficient linear advection-diffusion with nonnegative diffusivity, the transformed system consists of independent scalar ODEs. Integrating each one gives a phase rotation and diffusive damping.


$$
\partial_tu+a\partial_xu=\nu\partial_{xx}u\quad\Longrightarrow\quad \frac{d\widehat u_k}{dt}=(-ia\kappa_k-\nu\kappa_k^2)\widehat u_k.
$$

$$
\widehat u_k(t+\Delta t)=e^{(-ia\kappa_k-\nu\kappa_k^2)\Delta t}\widehat u_k(t).
$$
Set nu=0 for pure advection or a=0 for pure diffusion. Exactness here concerns temporal integration of the resolved constant-coefficient linear modes; sampling and rounding errors remain. It does not solve a general nonlinear PDE exactly.

A different time integrator requires its own stability analysis. Forward Euler applied to the advection eigenvalues amplifies nonzero modes. Spectral differentiation does not make explicit stepping unconditionally stable.


$$
G_{\rm FE}=1-ia\kappa_k\Delta t,\qquad |G_{\rm FE}|^2=1+(a\kappa_k\Delta t)^2>1\quad(a\kappa_k\ne0,\ \Delta t>0).
$$
An exact single-mode identity

For an integer mode 1<=m<=M, differentiation and evolution follow the identities below. This is an analytic substitution, not a new convergence experiment or simulation result.


$$
u(x,0)=\sin(\kappa x),\quad \partial_xu(x,0)=\kappa\cos(\kappa x),\quad u(x,t)=e^{-\nu\kappa^2t}\sin\!\left(\kappa(x-at)\right).
$$
Even grids, Nyquist modes and aliasing

For even N, positive and negative Nyquist frequencies coincide on the grid. A real first derivative convention sets the Nyquist cosine derivative to zero at the nodes. The existing derivative zeros the multiplier for odd orders but uses minus kappa squared for order two, so applying its first derivative twice differs from its direct second derivative at that mode.

The existing spectral_advection also sets the even-grid Nyquist advection wavenumber to zero and freezes that coefficient. Do not extend the odd-grid phase formula to this convention without treating that mode separately.


$$
e^{2\pi i(k+\ell N)j/N}=e^{2\pi i k j/N},\qquad \ell\in\mathbb Z.
$$
Unresolved frequencies alias to resolved ones. Nonlinear products generate higher modes and require an appropriate dealiasing policy, such as two-thirds truncation or three-halves padding. This chapter adds no nonlinear-product or dealiasing implementation to the existing linear example.

Existing reading and code

Continue to stability for boundaries, dissipation and dispersion, and to DG/MUSCL/WENO for finite-volume balances. Distinguish this periodic Fourier setting from Chebyshev approximation and FFT-based particle-mesh Poisson solves.

[CFL / stability](/numerical-methods-atlas/en/read/stability/) · [DG / MUSCL / WENO](/numerical-methods-atlas/en/read/dg-muscl-weno/) · [advection.py](/code/numerical-methods-atlas/2026-11-21/numart/advection.py)

## Publication scope

This update adds mathematical exposition and navigation. Existing numerical code, fixed inputs, references, tolerances and immutable distributions are retained. Algebraic and analytic illustrations are not new numerical verification runs.

## Sources

- Lloyd N. Trefethen (1996). Finite Difference and Spectral Methods for Ordinary and Partial Differential Equations, Chapter 7: Fourier spectral methods. https://people.maths.ox.ac.uk/trefethen/7all.pdf
