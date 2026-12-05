# 全手法の式一覧

既存の解説と追加章を横断し、手法名から定義式・更新式がある節へ直接移動できます。章名からは章全体を読めます。

## [同じ移流方程式から差分法を比べる：Taylor展開・風上性・LF・LW](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/)

- [空間前進差分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#forward-difference)
- [空間後退差分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#backward-difference)
- [空間中心差分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#centered-difference)
- [風上差分（upwind）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#upwind)
- [Lax–Friedrichs法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#lax-friedrichs)
- [Lax–Wendroff法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#lax-wendroff)

## [時間積分とleapfrog法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-integration/)

- [2ステップleapfrog法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-integration/#leapfrog-needs-two-roots)

## [同じODEからEuler・Runge–Kutta・陰的中点の式を追う](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/)

- [前進Euler法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#forward-euler)
- [後退Euler法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#backward-euler)
- [Kutta RK3](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#kutta3)
- [SSPRK(3,3)](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#ssprk33)
- [SSPRK(4,3)](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#ssprk43)
- [古典的RK4](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#rk4)
- [SSPRK(5,4)](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#ssprk54)
- [陰的中点則](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#implicit-midpoint)

## [硬いODEと適応刻み：段階式・誤差・棄却](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-adaptive-steps/)

- [BDF2](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-adaptive-steps/#bdf2)
- [L安定なSDIRK2](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-adaptive-steps/#sdirk2)
- [IMEX Euler](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-adaptive-steps/#imex-euler)
- [適応SDIRK2／ステップ倍分割](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-adaptive-steps/#step-doubling)
- [Dormand–Prince RK45](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-adaptive-steps/#rk45)

## [拘束時間積分：DAE・SHAKE・RATTLE](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/constrained-time-steps/)

- [微分代数方程式（DAE）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/constrained-time-steps/#dae)
- [SHAKE拘束積分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/constrained-time-steps/#shake)
- [RATTLE拘束積分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/constrained-time-steps/#rattle)

## [Runge–Kutta法：段数、次数、安定性、SSP](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/runge-kutta/)

- [Heun法／SSPRK(2,2)](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/runge-kutta/#rk2-is-a-family)
- [陽的中点RK2](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/runge-kutta/#rk2-is-a-family)
- [Ralston RK2](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/runge-kutta/#rk2-is-a-family)

## [作用素分割：Lie–Trotter と Strang の比較](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/operator-splitting/)

- [Lie–Trotter分割](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/operator-splitting/#lie-trotter)
- [Strang分割](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/operator-splitting/#strang)

## [シンプレクティック積分：正準写像とエネルギーを分ける](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/)

- [シンプレクティックEuler法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/#split-the-hamiltonian-compose-exact-subflows)
- [速度Verlet／粒子leapfrog法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/#split-the-hamiltonian-compose-exact-subflows)
- [吉田の4次合成法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/#fourth-order-by-composition)

## [CG・GMRES・BiCGSTAB：同じAx=bから反復式を比較する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/krylov-methods/)

- [共役勾配法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/krylov-methods/#cg)
- [再始動GMRES](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/krylov-methods/#gmres)
- [BiCGSTAB](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/krylov-methods/#bicgstab)

## [Fourier法：DFT・スペクトル微分・線形時間発展](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/fourier-spectral/)

- [Fourier微分と時間発展](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/fourier-spectral/#fourier-differentiation)

## [拡散、楕円型方程式、境界条件、反復法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/elliptic/)

- [Crank–Nicolson法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/elliptic/#parabolic-problems-evolving-diffusion)

## [同じAx=bからThomas・Jacobi・Gauss–Seidel・SOR・マルチグリッドを比べる](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/)

- [Thomas法／三重対角消去](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#thomas)
- [Jacobi反復](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#jacobi-iteration)
- [Gauss–Seidel反復](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#gauss-seidel)
- [逐次過緩和法／SOR](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#sor)
- [赤黒Gauss–Seidel法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#rbgs)
- [幾何マルチグリッドVサイクル](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#multigrid)

## [線形代数：分解・前処理・固有空間を作る式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/)

- [Jacobi／対角前処理](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#jacobi-preconditioner)
- [ピボット選択なしILU(0)](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#ilu0)
- [代数的マルチグリッド（AMG）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#amg)
- [QR・SVD・最小二乗](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#qr-svd)
- [Arnoldi・Lanczos](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#eigensolvers)
- [部分ピボットLUと混合精度反復改良](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#lu-partial-pivoting)
- [Cholesky分解と三角代入](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#cholesky)
- [MINRES](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#minres)
- [LOBPCG](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#lobpcg)

## [補間・求積・変換：係数と重みを作る式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/)

- [スプライン補間](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#splines)
- [Gauss–Legendre求積](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#quadrature)
- [Chebyshev近似](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#chebyshev)
- [Haarウェーブレット・Mallat変換](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#wavelets)
- [Gauss–Kronrod G7/K15](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#gauss-kronrod)
- [tanh–sinh二重指数求積](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#tanh-sinh)
- [Smolyak疎格子求積](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#smolyak-sparse-grid)
- [PCHIP単調3次Hermite補間](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#pchip)

## [西川の双曲型拡散法：1階系を反復する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/hyperbolic-diffusion/)

- [1次の双曲型拡散ベースライン](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/hyperbolic-diffusion/#evolve-the-solution-and-its-gradient)

## [直交多項式と格子上の基底関数](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/basis-functions/)

- [Legendreモード基底・正規直交化](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/basis-functions/#legendre-modes-and-orthonormal-modes)
- [Lagrange節点基底・GLL選点法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/basis-functions/#nodal-lagrange-functions-represent-the-same-space)

## [自動微分：数値ソルバーのための微分計算](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/automatic-differentiation/)

- [自動微分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/automatic-differentiation/#forward-mode)

## [陰関数微分と随伴法：Bratuのパラメータ感度](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/adjoint/)

- [陰関数微分・随伴法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/adjoint/#discrete-adjoint)

## [非線形方程式と最適化：線形化・受理・継続の式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/)

- [Armijo減衰Newton法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#newton)
- [組み立てたJacobianによるNewton–Krylov法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#newton-krylov)
- [勾配法・準Newton法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#optimization)
- [重み付き擬似弧長継続](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#pseudo-arclength-continuation)
- [Jacobian不要Newton–Krylov](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#jacobian-free-newton-krylov)
- [Dogleg信頼領域法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#dogleg-trust-region)

## [Godunov・HLL・HLLE・HLLC・Roe：保存則から数値流束を作る](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/riemann-fluxes/)

- [Godunov型有限体積法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/riemann-fluxes/#godunov)
- [HLL](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/riemann-fluxes/#hll)
- [HLLC](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/riemann-fluxes/#hllc)
- [Roe法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/riemann-fluxes/#roe)
- [HLLE／Einfeldt波速](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/riemann-fluxes/#hlle)

## [HLLD：MHD保存則から5波・4中間状態の流束を組み立てる](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/hlld/)

- [HLLDのMHDリーマン解法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/hlld/#hlld)

## [同じ保存則から比べるDG・MUSCL・WENO：未知数・界面値・更新式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/)

- [MUSCL再構成](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/#muscl)
- [WENO5-JS](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/#weno)
- [不連続Galerkin法／Legendre](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/#dg)
- [Rusanov／局所Lax–Friedrichs流束](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/#numerical-flux)
- [有限差分WENO5-Z](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/#weno-weights)

## [再構成と流束を式で分ける：PPM・特性基底・AUSM・回転](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/)

- [回転ハイブリッド・リーマンソルバー](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/#rotated-hybrid)
- [制限付きPPM再構成](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/#ppm)
- [Eulerの特性変数再構成](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/#characteristic-reconstruction)
- [AUSM系列の流束分割](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/#ausm)

## [勾配制限：minmod、Superbee、MC、van Leer、van Albada](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/limiters/)

- [Minmod](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/limiters/#five-limiter-functions)
- [Superbee](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/limiters/#five-limiter-functions)
- [単調中心勾配制限／MC](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/limiters/#five-limiter-functions)
- [Van Leer勾配制限](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/limiters/#five-limiter-functions)
- [切り詰めたVan Albada勾配制限](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/limiters/#five-limiter-functions)

## [発展的な勾配制限：TVBと正値性保存](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/advanced-limiters/)

- [TVB修正minmod](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/advanced-limiters/#tvb-modified-minmod)
- [平均を保つ正値状態スケーリング](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/advanced-limiters/#a-mean-preserving-scaling-building-block)

## [レベルセット法：動く界面とVOFとの比較](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/level-set/)

- [レベルセット法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/level-set/#advection)

## [KEEP法：滑らかな流れの釣合いと限界を検証する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/keep/)

- [直交座標の原KEEP分割流束](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/keep/#the-implemented-two-point-flux)

## [前処理、二重時間積分、残差分配法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/advanced/)

- [二重時間積分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/advanced/#dual-time-stepping)

## [前処理行列・低Mach数・音速点とエントロピー修正](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/low-mach-preconditioning/)

- [Roe音響波のエントロピー修正](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/low-mach-preconditioning/#transonic-entropy-fix)
- [低Mach数のPDE前処理](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/low-mach-preconditioning/#weiss-smith-example)

## [定常解のためのダンピングRunge–Kutta反復](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/steady-runge-kutta/)

- [Jameson型の定常多段Runge–Kutta](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/steady-runge-kutta/#jameson-four-stage)

## [空間の構成：有限要素・残差分配・特性線・体積率](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/)

- [連続P1 Galerkin有限要素法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/#p1-fem)
- [スカラー残差分配法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/#residual-distribution)
- [VOF（1次元の幾何輸送）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/#vof)
- [Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/#q1-fem)
- [セミラグランジュ法：所与球面回転の限定例](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/#semi-lagrangian)

## [スペクトル要素法：高次の有限要素と2D Poisson](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spectral-element/)

- [スペクトル要素法（SEM）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spectral-element/#gll)

## [Flux Reconstruction法：流束補正とDG・1D周期移流](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/flux-reconstruction/)

- [Flux Reconstruction法（FR法）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/flux-reconstruction/#corrected-flux)

## [任意Lagrange–Euler法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/ale/)

- [ALE一様状態・幾何保存モデル](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/ale/#the-flux-is-relative-to-the-moving-face)

## [CIP：値と勾配を運ぶ](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/cip/)

- [3次Hermite CIP](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/cip/#four-endpoint-constraints-determine-a-cubic)

## [非圧縮流：整合する離散演算子で射影する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/incompressible/)

- [MAC圧力射影法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/incompressible/#1968-the-projection-branch)

## [粒子法とSmoothed Particle Hydrodynamics（SPH）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particles-sph/)

- [SPHカーネル再構成](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particles-sph/#from-an-integral-to-particles)

## [格子Boltzmann法：衝突、並進、流体運動の回復](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/lattice-boltzmann/)

- [D2Q9–BGK衝突・並進](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/lattice-boltzmann/#1954-1992-2002)
- [Guo外力](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/lattice-boltzmann/#1954-1992-2002)

## [連成場と粒子：共有する辺・壁・力・衝突](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/)

- [制約輸送法／CT](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#ct)
- [GLM発散クリーニング](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#glm)
- [中間壁バウンスバック](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#bounce-back)
- [Godunov SPH／GSPH](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#gsph)
- [静電PIC](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#pic)
- [輻射輸送・モーメント法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#radiation-transport)
- [DSMC・運動論輸送](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#dsmc)

## [粒子と遠距離場：割当て・核・展開移動](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/)

- [Cloud-in-cellの割当てと補間](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/#cic)
- [FFT粒子格子力](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/#pm)
- [Barnes–Hut八分木](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/#barnes-hut)
- [単極と2次モーメント展開](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/#multipole)
- [P³M短距離補正](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/#p3m)
- [TreePM力分割](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/#treepm)
- [FMM（2次元対数核）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/#fmm)
- [Particle Mesh Ewald（PME）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/#pme)
- [Smooth PME（SPME）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/#spme)

## [重力核：孤立FFTと周期スラブ](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/gravity-boundaries/)

- [孤立境界の倍格子FFT畳み込み](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/gravity-boundaries/#isolated-gravity-linear-convolution-on-a-doubled-grid)
- [水平周期スラブGreen関数FFT](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/gravity-boundaries/#horizontal-fourier-transform-of-a-slab)

## [可変Eddington因子・テンソル：角度輸送でモーメントを閉じる](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/variable-eddington/)

- [可変Eddington因子（1D VEF）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/variable-eddington/#model)
- [可変Eddingtonテンソル（VET）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/variable-eddington/#model)

## [Ewald法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/ewald/)

- [Ewald法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/ewald/#model)

## [スラブ静電場と2次元周期Ewald](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/slab-ewald/)

- [スラブ静電場と2次元周期Ewald](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/slab-ewald/#model)

## [Yee FDTD：基礎と検証例](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/fdtd/)

- [Yee FDTD](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/fdtd/#algorithm)

## [量子化学・DFT：何を近似し、何を解くか](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/)

- [Schrödinger固有値問題](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/#schrodinger)
- [電子状態計算の基底](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/#electronic-bases)
- [Kohn–Sham密度汎関数法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/#kohn-sham-dft)
- [自己無撞着場反復（SCF）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/#scf)
- [Coulomb・Hartreeポテンシャル](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/#hartree-poisson)
- [LDA・GGA・hybrid汎関数](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/#xc-functionals)
- [バンド計算の対称群・既約表現](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/#band-symmetry)
- [MP2摂動論](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/#mp2)
- [配置間相互作用（CI）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/#configuration-interaction)
- [Born–Oppenheimer分子動力学（BOMD）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/#born-oppenheimer-md)

## [電子状態：演算子・振幅・軌道を決める式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/)

- [Hartree–Fock法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#hartree-fock)
- [Pulay / DIIS加速](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#diis)
- [擬ポテンシャル・PAW](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#pseudopotentials)
- [結合クラスター・CCSD(T)](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#coupled-cluster)
- [CASSCF・多参照法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#multireference)
- [時間依存DFT](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#tddft)
- [量子Monte Carlo](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#quantum-monte-carlo)
- [DMRG・テンソルネットワーク](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#dmrg)
- [Car–Parrinello法（CPMD）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#car-parrinello-md)

## [周期DFT：Γ点・k点積分・基底・SCFと独立参照](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-dft/)

- [周期電子状態とk点](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-dft/#kpoint-quadrature)

## [Monte Carlo積分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/monte-carlo/)

- [Monte Carlo積分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/monte-carlo/#model)

## [Markov連鎖Monte Carlo](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/mcmc/)

- [Markov連鎖Monte Carlo](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/mcmc/#model)

## [確率微分方程式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/sde/)

- [確率微分方程式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/sde/#model)

## [確率過程と学習：遷移則・損失・更新を明示する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/probability-learning-steps/)

- [PINN・FNO](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/probability-learning-steps/#pinn-operators)
- [Gillespie直接確率シミュレーション（SSA）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/probability-learning-steps/#gillespie-ssa)

## [サーモスタット：温度制御と分布の比較](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostats/)

- [確率的速度リスケーリング（CSVR）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostats/#csvr-exact)

## [温度制御を式で比較する：揺らぎ・摩擦・対運動量](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/)

- [単純な速度スケーリング](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#velocity-rescaling)
- [Berendsen弱結合サーモスタット](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#berendsen-thermostat)
- [Andersenサーモスタット](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#andersen-thermostat)
- [Langevinサーモスタット](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#langevin-thermostat)
- [Noséの拡張系](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#nose-thermostat)
- [Nosé–Hooverサーモスタット](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#nose-hoover)
- [Nosé–Hoover chain](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#nose-hoover-chains)
- [Gaussian isokineticサーモスタット](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#gaussian-isokinetic)
- [一般化Langevin・GLE](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#generalized-langevin)
- [DPDサーモスタット](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#dpd-thermostat)
- [Lowe–Andersenサーモスタット](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#lowe-andersen)
