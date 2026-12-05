# 分野別の全章目次

理論・導出・計算例の全章と学習資料を、分野別に引く目次です。おすすめの学ぶ順番は、学習ガイドで案内します。

この目次は全章・資料を10分類で網羅します。学習ガイドの分野地図は、おすすめの経路を示す別の見方です。

[学習ガイド（おすすめの順番）](https://hrkoyama.github.io/numerical-methods-atlas/explore/?lang=ja)

[全手法の式一覧](https://hrkoyama.github.io/numerical-methods-atlas/ja/equation-guide/) — 既存の解説と追加章を横断し、手法名から定義式・更新式がある節へ直接移動できます。章名からは章全体を読めます。

## [初学者のための数値計算の基礎：全19章](https://hrkoyama.github.io/numerical-methods-atlas/learn/numerical-foundations/)

誤差・安定性・散逸と分散・境界条件・分割法・シンプレクティック積分を、小さな計算例と確認問題で学びます。同じ内容のWeb版・PDF版とコードZIP。

## 基礎・誤差・時間積分

誤差と安定性から入り、時間積分と拘束を持つ方程式の扱いをたどります。

- [差分、CFL条件、von Neumann解析、Laxの定理](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stability/)
- [同じ移流方程式から差分法を比べる：Taylor展開・風上性・LF・LW](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/)
- [A安定性、L安定性、誤差ノルム](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/accuracy-stability/)
- [時間積分とleapfrog法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-integration/)
- [同じODEからEuler・Runge–Kutta・陰的中点の式を追う](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/)
- [硬いODEと適応刻み：段階式・誤差・棄却](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-adaptive-steps/)
- [拘束時間積分：DAE・SHAKE・RATTLE](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/constrained-time-steps/)
- [Runge–Kutta法：段数、次数、安定性、SSP](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/runge-kutta/)
- [硬い方程式の積分：段階を解き、時間誤差を制御する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-integration/)
- [作用素分割：Lie–Trotter と Strang の比較](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/operator-splitting/)
- [作用素分割：同じ反応拡散でLie–TrotterとStrangを比較](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-splitting/)
- [シンプレクティック積分：正準写像とエネルギーを分ける](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/)
- [微分代数方程式（DAE）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dae/)
- [硬いODE・RK45・境界分割](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-ode-adaptivity/)
- [定常多段RKのモード減衰](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-steady-rk/)
- [DAEの初期化・保存則・拘束ドリフト](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-dae-controls/)
- [拘束・軌道・多周波数の幾何積分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-geometric-controls/)

## 楕円型問題・線形代数・近似

境界値問題と疎行列の解法から、固有値・基底・補間・数値積分へ進みます。

- [CG・GMRES・BiCGSTAB：同じAx=bから反復式を比較する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/krylov-methods/)
- [Fourier法：DFT・スペクトル微分・線形時間発展](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/fourier-spectral/)
- [拡散、楕円型方程式、境界条件、反復法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/elliptic/)
- [同じAx=bからThomas・Jacobi・Gauss–Seidel・SOR・マルチグリッドを比べる](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/)
- [線形代数：分解・前処理・固有空間を作る式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/)
- [補間・求積・変換：係数と重みを作る式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/approximation-quadrature-steps/)
- [西川の双曲型拡散法：1階系を反復する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/hyperbolic-diffusion/)
- [疎行列・非線形方程式系：真の残差を測る](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/sparse-nonlinear/)
- [代数的マルチグリッド（AMG）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/amg/)
- [QR・SVD・最小二乗](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/qr-svd/)
- [Krylov固有値解法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/eigensolvers/)
- [直交多項式と格子上の基底関数](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/basis-functions/)
- [スプライン補間](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/splines/)
- [Gauss求積・適応積分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quadrature/)
- [Chebyshev近似](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/chebyshev/)
- [ウェーブレット](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/wavelets/)
- [AMG・行列分解・固有値・求積](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-foundations/)
- [基盤手法：条件数・残差・収束と独立参照](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-foundations-conditioning/)
- [係数ジャンプ・回転異方性のMG／AMG](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-coefficient-diffusion/)
- [線形代数：直接法・鞍点系・再始動と整合質量固有値](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/)
- [Bratuのfold継続とJacobian不要Newton–Krylov](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-bratu-continuation-jfnk/)
- [領域別・二重指数・疎格子求積](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-quadrature-controls/)
- [補間・スプライン・Haarの固定対照](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-approximation-controls/)

## 自動微分・最適化・逆問題

残差と解の微分を区別し、目的関数・観測・正則化へつなぎます。

- [自動微分：数値ソルバーのための微分計算](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/automatic-differentiation/)
- [陰関数微分と随伴法：Bratuのパラメータ感度](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/adjoint/)
- [勾配法・準Newton法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/optimization/)
- [Bratu逆問題：合成観測からλを随伴勾配で推定する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/bratu-inverse/)
- [Bratu逆問題の複数パラメータ化：正則化と識別可能性](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/bratu-multi-inverse/)
- [非線形方程式と最適化：線形化・受理・継続の式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/)
- [PINN・ニューラル演算子](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/pinn-operators/)
- [同じ初期値から線探索と信頼領域を比べる](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-globalization-controls/)
- [逆モード・HVP・非滑らか分岐の微分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-reverse-higher-ad/)
- [時間離散・fold近傍・分布係数の随伴](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-adjoint/)
- [Bratu逆問題の最適化・雑音・正則化](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-inverse-optimization/)
- [小型学習モデルと生物ODEの独立検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-small-models/)

## 流体・衝撃波・定常解法

保存則の再構成、勾配制限、衝撃波の頑健性、低Mach数と定常反復の条件を読みます。

- [Godunov・HLL・HLLE・HLLC・Roe：保存則から数値流束を作る](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/riemann-fluxes/)
- [HLLD：MHD保存則から5波・4中間状態の流束を組み立てる](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/hlld/)
- [同じ保存則から比べるDG・MUSCL・WENO：未知数・界面値・更新式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/)
- [Euler再構成：PPM・特性変数・WENO-Z・AUSM](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction/)
- [再構成と流束を式で分ける：PPM・特性基底・AUSM・回転](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/)
- [勾配制限：minmod、Superbee、MC、van Leer、van Albada](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/limiters/)
- [発展的な勾配制限：TVBと正値性保存](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/advanced-limiters/)
- [Euler二重膨張波：段階ごとの正値性](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-euler-positivity/)
- [Zalesak型2D回転輸送：保存・有界性・形状誤差](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-zalesak/)
- [レベルセット法：動く界面とVOFとの比較](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/level-set/)
- [レベルセット法：円の2D移流・剛体回転](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-level-set/)
- [回転ハイブリッド・リーマンソルバー](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/rotated-hybrid/)
- [波追跡PPM、AUSM系と曲面前方の衝撃波](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/shock-expansion/)
- [カーバンクル現象](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/carbuncle/)
- [二重Mach反射](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/double-mach/)
- [Double Mach反射：多格子の軽量検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-double-mach/)
- [KEEP法：滑らかな流れの釣合いと限界を検証する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/keep/)
- [前処理、二重時間積分、残差分配法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/advanced/)
- [前処理行列・低Mach数・音速点とエントロピー修正](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/low-mach-preconditioning/)
- [低Mach等エントロピー渦：前処理Roe流束の軽量検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-low-mach/)
- [定常解のためのダンピングRunge–Kutta反復](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/steady-runge-kutta/)
- [NASAの2次元検証・妥当性確認問題集](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nasa-2d/)
- [Mach 3前向きステップ：軽量な2次元検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-forward-step/)
- [Wall heating：Noh問題と反射壁の数値的な過熱](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/wall-heating/)
- [Noh衝撃波：厳密解・過熱誤差・格子収束](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-noh/)
- [Noh問題：2次元Cartesianと格子方向の誤差](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-noh-cartesian/)
- [Sedov–Taylor点爆発：球対称の軽量検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-sedov/)
- [Guderley収束衝撃波：球対称の軽量検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-guderley/)
- [WENOの臨界点・ε依存性](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-weno-critical/)
- [KH・RTの初期成長と独立線形参照](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-instability-growth/)
- [MHD輸送・波・圧縮構造の独立比較](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mhd-transport/)
- [SRHD衝突・SRMHD非線形Alfvén波](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-relativistic/)

## 格子・有限要素・連成方程式

空間離散化と座標を整理し、非圧縮流・MHD・相対論系の条件へ進みます。

- [構造格子、非構造格子、三角形格子](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/meshes/)
- [連続有限要素法：弱形式から疎行列の組立てへ](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/fem/)
- [空間の構成：有限要素・残差分配・特性線・体積率](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/)
- [スペクトル要素法：高次の有限要素と2D Poisson](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spectral-element/)
- [Flux Reconstruction法：流束補正とDG・1D周期移流](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/flux-reconstruction/)
- [スペクトル要素法とFR：既存FEM・DGとの軽量比較](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-sem-fr/)
- [任意Lagrange–Euler法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/ale/)
- [極・円筒座標：テンソルと粘性](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coordinates-viscosity/)
- [球面メッシュとArakawa A・B・C格子](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/geophysical-grids/)
- [CIP：値と勾配を運ぶ](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/cip/)
- [非圧縮流：整合する離散演算子で射影する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/incompressible/)
- [MHD：制約輸送法と発散クリーニング](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/mhd/)
- [相対論的流体力学：SRHD、GRHD、GRMHD](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/relativistic-hydrodynamics/)
- [流体・MHDの独立照合とCT／GLM](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mhd/)
- [CTとGLM：同条件の独立照合・格子・時間収束](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mhd-convergence/)
- [浅水流：地形・静止湖・乾燥床](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-shallow-water/)
- [非周期壁面：キャビティと製造解](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-wall-flow/)
- [角特異性・曲線座標・Neumann／Robin境界](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mesh-boundary/)
- [非一様ALE輸送・2次元回転浅水波](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-moving-waves/)
- [ALEピストン・球面輸送・SPH/GSPHの限定検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/)

## 粒子・運動論・輸送

粒子法、分布関数、長距離力と輸送方程式を読みます。

- [粒子法とSmoothed Particle Hydrodynamics（SPH）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particles-sph/)
- [Godunov平滑化粒子流体力学（GSPH）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/gsph/)
- [格子Boltzmann法：衝突、並進、流体運動の回復](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/lattice-boltzmann/)
- [連成場と粒子：共有する辺・壁・力・衝突](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/)
- [Chapman–Enskog展開：分布から輸送へ](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/chapman-enskog/)
- [DSMC・運動論輸送](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dsmc/)
- [粒子重力：PM、P³M、ツリー、多重極、マルチグリッド](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-gravity/)
- [粒子と遠距離場：割当て・核・展開移動](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/)
- [重力核：孤立FFTと周期スラブ](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/gravity-boundaries/)
- [輻射輸送・モーメント法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/radiation-transport/)
- [可変Eddington因子・テンソル：角度輸送でモーメントを閉じる](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/variable-eddington/)
- [粒子・静電場・運動論・輻射輸送](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-particles/)
- [粒子・輸送：独立参照・保存則・統計誤差](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-particle-transport/)
- [3Dの1/r核：展開・木・力の検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-fmm3d/)
- [重力軌道：Keplerと軟化有限粒子](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-gravity-dynamics/)
- [熱的PIC：Landau減衰と二流不安定性](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-warm-pic/)
- [PICの独立空間実装との照合](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-pic-spatial/)
- [有限Knudsen数のCouette・Fourier流](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-dsmc-wall/)
- [剛体球DSMCのMach2平面衝撃波](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-dsmc-shock/)
- [LBMのRe100蓋駆動キャビティ](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-lbm-cavity/)
- [LBMのTaylor–Green渦と低Mach誤差](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-lbm-taylor-green/)
- [曲面LBMの環状Couette流](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-lbm-annulus/)
- [LBMの曲面壁とRe20円柱](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-lbm-curved-boundary/)
- [等方散乱平板と連続角度参照](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-radiation-scattering/)
- [非平衡輻射：拡散と輸送を分ける](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-radiation-matter/)
- [2Dの影・ビームとM1閉包](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-radiation-geometry/)
- [可変Eddington因子・テンソルの軽量検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-variable-eddington-controls/)

## 電磁場・静電場・電子状態

周期静電場・電磁場と、原子・分子・周期電子状態の近似をたどります。

- [Ewald法](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/ewald/)
- [Particle Mesh Ewald（PME）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/pme/)
- [Smooth PME（SPME）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spme/)
- [スラブ静電場と2次元周期Ewald](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/slab-ewald/)
- [Yee FDTD：基礎と検証例](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/fdtd/)
- [Particle-in-Cell（PIC）](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/pic/)
- [量子化学・DFT：何を近似し、何を解くか](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-chemistry/)
- [電子状態：演算子・振幅・軌道を決める式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/)
- [水素型原子とHe：実行・検証例](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quantum-atoms/)
- [H₂分子の閉殻HF：独立参照・SCF残差・基底の収束](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/h2-hf/)
- [周期DFT：Γ点・k点積分・基底・SCFと独立参照](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-dft/)
- [DFTから原子間力へ：有限差分・独立参照・力の収束とBOMDへの接続](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/periodic-forces/)
- [中性スラブ：3周期補正と真の2周期参照](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-slab-ewald/)
- [2D誘電体円柱のMie散乱幅](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-maxwell-cylinder/)
- [Lorentz分散板へのs/p斜め入射](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-maxwell-lorentz/)
- [分散媒質の浅い入射角と長時間PML](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-maxwell-grazing/)
- [小さな量子模型と保存参照カード](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-quantum-small/)

## 確率計算・生物・温度制御

確率誤差、集団モデル、温度制御を、それぞれの検証量とともに比べます。

- [Monte Carlo積分](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/monte-carlo/)
- [Markov連鎖Monte Carlo](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/mcmc/)
- [多峰性MCMC：混合不良と収束診断の独立検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mcmc/)
- [確率微分方程式](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/sde/)
- [確率過程と学習：遷移則・損失・更新を明示する](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/probability-learning-steps/)
- [生物モデル方程式と数値検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/biological-models/)
- [非線形反応拡散・パターン形成の独立検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-biology/)
- [サーモスタット：温度制御と分布の比較](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostats/)
- [温度制御を式で比較する：揺らぎ・摩擦・対運動量](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/)
- [MCMC・温度制御・生物モデル](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-models/)
- [CSVRとLangevin：分布・揺らぎ・相関](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-thermostats/)
- [SDEの弱誤差・強誤差と標本誤差](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-stochastic-accuracy/)
- [重要度サンプリングと相関Gaussian診断](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-stochastic-estimation/)
- [神経膜と反応SSAの独立検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-biology-ode-controls/)
- [生物反応拡散の2次元・境界検証](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-biology-space-controls/)
- [決定論的温度制御と拘束自由度](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-thermostat-constraint-controls/)

## 検証問題・実験ガイド

計算対象と参照解を選び、展示・保存結果・実行例の役割を確認します。

- [方程式ギャラリー：計算法の前に方程式を選ぶ](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/equation-gallery/)
- [テスト計算ライブラリ](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/benchmarks/)
- [厳密解・参照解ライブラリ](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reference-solutions/)
- [インタラクティブ実験ガイド](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/experiments/)
- [時間依存テスト：動画と保存状態](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/movies/)

## 歴史・文献・整備記録

数値計算法の系譜と出典、教科書、収録範囲・整備記録を確認します。

- [数値計算法の歴史アトラス](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/history/)
- [原著の出版年順に並べた参考文献](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/references/) — 学習資料
- [教科書案内：次に何を調べるか](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/textbooks/) — 学習資料
- [Philip L. Roeを偲んで](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/roe-memorial/)
- [収録範囲と数え方](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/site-coverage/)
- [実装ロードマップ](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/roadmap/)
- [v0.1.0 初版](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/release-notes-v0.1.0/)

