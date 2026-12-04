# Stiff and adaptive ODE steps: stages, error and rejection

Stiff and adaptive ODE steps: stages, error and rejection

Starting from y′=f(t,y), distinguish implicit stage equations from error estimates. Stability, successful nonlinear solves and adequate time accuracy are separate requirements.

BDF2: differentiate using three time levels

Use the second-order backward derivative on uniform steps h and solve the new-state nonlinear equation, for example by Newton. These coefficients are not valid unchanged on variable steps.


$$
\dot y(t_{n+1})=\frac{3y_{n+1}-4y_n+y_{n-1}}{2h}+O(h^2),\quad 3Y-4y_n+y_{n-1}-2hf(t_{n+1},Y)=0.
$$

$$
[3I-2hJ_f(t_{n+1},Y)]\delta=-[3Y-4y_n+y_{n-1}-2hf(t_{n+1},Y)],\quad Y\leftarrow Y+\delta.
$$

$$
y\prime=\lambda y:\quad (3-2z)\xi^2-4\xi+1=0,\quad z=h\lambda.
$$
Start with backward Euler or another consistent starter. At z=0 the roots 1 and 1/3 are the consistent and damped parasitic modes. A-stability does not imply uniformly second-order accuracy in every stiff regime; separate startup and solve errors.

SDIRK2: solve two stages sharing a diagonal coefficient

Choose the Alexander-type γ=1−1/√2. Each f depends on its unknown stage state, requiring two implicit solves.


$$
\gamma=1-1/\sqrt2,\quad Y_1=y_n+\gamma h f(t_n+\gamma h,Y_1),
$$

$$
Y_2=y_n+(1-\gamma)h f(t_n+\gamma h,Y_1)+\gamma h f(t_n+h,Y_2),\quad y_{n+1}=Y_2.
$$

$$
R(z)=\frac{1+(1-2\gamma)z}{(1-\gamma z)^2},\quad R(z)=1+z+z^2/2+O(z^3),\quad\lim_{z\to-\infty}R(z)=0.
$$
This L-stable method is A-stable and damps very stiff decay modes to zero. Those properties assume accurate stage solves. Check nonlinear stopping error, nonautonomous stage times and stiff order reduction separately.

IMEX Euler: combine explicit and implicit terms

Split f=f_E+f_I and evaluate only f_I at the new state. This additive update differs from composing exact subflows as in Lie/Strang splitting.


$$
y_{n+1}=y_n+h f_E(t_n,y_n)+h f_I(t_n+h,y_{n+1}),
$$

$$
f_E=\lambda_Ey,\ f_I=\lambda_Iy:\quad R(z_E,z_I)=\frac{1+z_E}{1-z_I},\quad z_E=h\lambda_E,\ z_I=h\lambda_I.
$$
The combined method is first order. Implicit damping does not remove the explicit part’s restrictions; the physical partition affects the result.

Step doubling: scale the full/half-step difference

For an order-p map Φ compare one full step and two half steps. If the leading local error scales as h^(p+1), the two-half-step error is 2^(−p) times the full-step error.


$$
y_f=\Phi_h(y_n),\quad y_h=\Phi_{h/2}(\Phi_{h/2}(y_n)),\quad e=\frac{y_h-y_f}{2^p-1}.
$$

$$
p=2:\quad E=\frac{|e|}{\mathrm{atol}+\mathrm{rtol}\max(|y_n|,|y_h|)},\quad h_{\rm trial}=h\,\operatorname{clip}(\sigma E^{-1/3},f_{\min},f_{\max}).
$$
The scale shown is for the existing scalar SDIRK2 example. Accept the half-step value for E≤1; otherwise retry from the same old state. No extrapolation correction is added. Specify safety, factor bounds and trial limits; handle E=0 with bounded growth and failure to advance time explicitly. Vector problems also require component scales and a stated norm.

Dormand–Prince RK45: fifth and fourth order from shared stages

The nonzero coefficients below define a seven-stage explicit RK pair. Let c be row sums of A, its upper triangle zero, and a₇ⱼ=bⱼ. Estimate local error by comparing the fifth- and fourth-order results.


$$
Y_i=y_n+h\sum_{j\lt i}a_{ij}k_j,\quad k_i=f(t_n+c_ih,Y_i),\quad y_5=y_n+h\sum_{i=1}^7b_ik_i,\quad y_4=y_5+h\sum_{i=1}^7e_ik_i.
$$

$$
\begin{aligned}c&=(0,1/5,3/10,4/5,8/9,1,1),\\a_{21}&=1/5,\\(a_{31},a_{32})&=(3/40,9/40),\\(a_{41},a_{42},a_{43})&=(44/45,-56/15,32/9),\\(a_{51},a_{52},a_{53},a_{54})&=(19372/6561,-25360/2187,64448/6561,-212/729),\\(a_{61},a_{62},a_{63},a_{64},a_{65})&=(9017/3168,-355/33,46732/5247,49/176,-5103/18656).\end{aligned}
$$

$$
\begin{aligned}b&=(35/384,0,500/1113,125/192,-2187/6784,11/84,0),\\e&=(-71/57600,0,71/16695,-71/1920,17253/339200,-22/525,1/40).\end{aligned}
$$

$$
d=y_4-y_5=O(h^5),\quad s_j=\mathrm{atol}_j+\mathrm{rtol}\max(|y_{n,j}|,|y_{5,j}|),\quad E=\sqrt{\frac1m\sum_{j=1}^m(d_j/s_j)^2},\quad h_{\rm trial}\propto h E^{-1/5}.
$$
The last formula illustrates a common RMS scale without changing any numerical tolerances. Accept the fifth-order value. FSAL reuses k₇ of an accepted state as the next k₁; rejected endpoints do not advance state or time. Dense output needs separate continuous-extension coefficients; sign-bracket event detection can miss tangencies or multiple crossings within a step. This explicit pair does not provide implicit-method stability for stiff problems.

Related explanations and implementation scope

These equations are derived under the stated assumptions. Existing inputs, numerical code, tolerances and saved results are preserved; no new numerical solve is performed for this addition.

[Existing stiff ODE example](/numerical-methods-atlas/en/read/stiff-integration/) · [Fixed RK45, dense-output and event examples](/numerical-methods-atlas/en/read/validation-ode-adaptivity/) · [General RK stages](/numerical-methods-atlas/en/read/runge-kutta/)

## Publication scope

Links lead to existing educational code and dated verification records. This reading/translation update changes no scientific code or historical measurements and does not claim reproduction of an entire paper.

## Sources

- S. Gottlieb, D. I. Ketcheson and C.-W. Shu (2008). High Order Strong Stability Preserving Time Discretizations: author preprint. https://www.davidketcheson.info/assets/papers/sspreview.pdf
- SciPy developers (2026). RK45 documentation and v1.16.2 coefficient source. https://raw.githubusercontent.com/scipy/scipy/v1.16.2/scipy/integrate/_ivp/rk.py
