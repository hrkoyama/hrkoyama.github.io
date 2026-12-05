# 数式で追う15章

手法名を選ぶと、定義式・更新式がある節へ直接移動します。章名からは章全体を読めます。

## [同じ移流方程式から差分法を比べる：Taylor展開・風上性・LF・LW](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/)

- [空間前進差分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#forward-difference)
- [空間後退差分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#backward-difference)
- [空間中心差分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#centered-difference)
- [風上差分（upwind）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#upwind)
- [Lax–Friedrichs法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#lax-friedrichs)
- [Lax–Wendroff法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/#lax-wendroff)

## [同じAx=bからThomas・Jacobi・Gauss–Seidel・SOR・マルチグリッドを比べる](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/)

- [Thomas法／三重対角消去](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#thomas)
- [Jacobi反復](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#jacobi-iteration)
- [Gauss–Seidel反復](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#gauss-seidel)
- [逐次過緩和法／SOR](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#sor)
- [赤黒Gauss–Seidel法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#rbgs)
- [幾何マルチグリッドVサイクル](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/#multigrid)

## [同じODEからEuler・Runge–Kutta・陰的中点の式を追う](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/)

- [前進Euler法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#forward-euler)
- [後退Euler法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#backward-euler)
- [Kutta RK3](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#kutta3)
- [SSPRK(3,3)](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#ssprk33)
- [SSPRK(4,3)](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#ssprk43)
- [古典的RK4](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#rk4)
- [SSPRK(5,4)](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#ssprk54)
- [陰的中点則](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/#implicit-midpoint)

## [非線形方程式と最適化：線形化・受理・継続の式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/)

- [Armijo減衰Newton法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#newton)
- [組み立てたJacobianによるNewton–Krylov法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#newton-krylov)
- [Jacobian不要Newton–Krylov](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#jacobian-free-newton-krylov)
- [重み付き擬似弧長継続](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#pseudo-arclength-continuation)
- [Dogleg信頼領域法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#dogleg-trust-region)
- [勾配法・準Newton法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#optimization)

## [線形代数：分解・前処理・固有空間を作る式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/)

- [部分ピボットLU](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#lu-partial-pivoting)
- [Cholesky分解と三角代入](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#cholesky)
- [Jacobi／対角前処理](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#jacobi-preconditioner)
- [ピボット選択なしILU(0)](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#ilu0)
- [代数的マルチグリッド（AMG）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#amg)
- [QR・SVD・最小二乗](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#qr-svd)
- [Arnoldi・Lanczos](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#eigensolvers)
- [MINRES](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#minres)
- [LOBPCG](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/#lobpcg)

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

## [電子状態：演算子・振幅・軌道を決める式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/)

- [Hartree–Fock法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#hartree-fock)
- [Pulay / DIIS加速](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#diis)
- [擬ポテンシャル](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#pseudopotentials)
- [結合クラスター（CC）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#coupled-cluster)
- [CASSCF・多参照法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#multireference)
- [時間依存DFT](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#tddft)
- [量子Monte Carlo](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#quantum-monte-carlo)
- [DMRG・テンソルネットワーク](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#dmrg)
- [Car–Parrinello法（CPMD）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#car-parrinello-md)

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

## [補間・求積・変換：係数と重みを作る式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/)

- [スプライン補間](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#splines)
- [PCHIP単調3次Hermite補間](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#pchip)
- [Chebyshev近似](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#chebyshev)
- [Haarウェーブレット・Mallat変換](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#wavelets)
- [Gauss–Legendre求積](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#quadrature)
- [Gauss–Kronrod G7/K15](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#gauss-kronrod)
- [tanh–sinh二重指数求積](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#tanh-sinh)
- [Smolyak疎格子求積](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#smolyak-sparse-grid)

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

## [再構成と流束を式で分ける：PPM・特性基底・AUSM・回転](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/)

- [制限付きPPM再構成](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/#ppm)
- [Eulerの特性変数再構成](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/#characteristic-reconstruction)
- [AUSM系列の流束分割](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/#ausm)
- [回転ハイブリッド・リーマンソルバー](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/#rotated-hybrid)

## [空間の構成：有限要素・残差分配・特性線・体積率](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/)

- [連続P1 Galerkin有限要素法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/#p1-fem)
- [Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/#q1-fem)
- [スカラー残差分配法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/#residual-distribution)
- [セミラグランジュ法：所与球面回転の限定例](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/#semi-lagrangian)
- [VOF（1次元の幾何輸送）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/#vof)

## [連成場と粒子：共有する辺・壁・力・衝突](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/)

- [制約輸送法／CT](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#ct)
- [GLM発散クリーニング](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#glm)
- [中間壁バウンスバック](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#bounce-back)
- [静電PIC](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#pic)
- [Godunov SPH／GSPH](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#gsph)
- [輻射輸送・モーメント法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#radiation-transport)
- [DSMC・運動論輸送](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/#dsmc)

## [確率過程と学習：遷移則・損失・更新を明示する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/probability-learning-steps/)

- [Gillespie直接確率シミュレーション（SSA）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/probability-learning-steps/#gillespie-ssa)
- [PINN・FNO](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/probability-learning-steps/#pinn-operators)
