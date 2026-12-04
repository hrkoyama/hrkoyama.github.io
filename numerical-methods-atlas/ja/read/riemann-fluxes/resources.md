# Godunov・HLL・HLLE・HLLC・Roe：保存則から数値流束を作る

この章の関連資料

https://hrkoyama.github.io/numerical-methods-atlas/ja/read/riemann-fluxes/

この章に登録された手法・問題・実行例の関連資料です。

## 手法

- [Godunov型有限体積法](<https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=ja>)
- [HLL](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja>)
- [HLLC](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hllc/?lang=ja>)
- [Roe法](<https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=ja>)
- [HLLE／Einfeldt波速](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=ja>)

## 方程式

章固有の対応は未登録です。全体一覧：[方程式](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja)

## 問題の図

章固有の対応は未登録です。全体一覧：[テスト問題の名前と図](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja)

## 厳密解・参照解

章固有の対応は未登録です。全体一覧：[厳密解・参照解](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja)

## コード・検証

- [Sod衝撃波管：Godunov型更新と自己相似解](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/sod/?lang=ja>)
  availability: run

  γ=1.4、左右(ρ,u,p)=(1,0,1)/(0.125,0,0.1)、初期不連続x=0.5、t=0.2の標準問題。80/160セルの区分一定Godunov型＋HLLC＋SSPRK3を自己相似Euler解と比較する。
- [SWASHES地形流：静水と非零流量の定常解](<https://hrkoyama.github.io/numerical-methods-atlas/validation/swashes-topography/?lang=ja>)
  availability: run

  水没・露出した隆起上の静水と、非零流量の亜臨界定常解を別々に検査します。静水の保存と、動く定常流に残る離散化誤差を区別します。
- [乾いた河床のダム破壊：実際のwetting/drying](<https://hrkoyama.github.io/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=ja>)
  availability: run

  右半分を厳密にh=q=0として開始する浅水方程式を解き、実際の乾湿前線の進行と保存をRitter解析解と比較します。
- [Double Mach反射：多格子の軽量検証](<https://hrkoyama.github.io/numerical-methods-atlas/validation/double-mach-reflection/?lang=ja>)
  availability: run

  既存のDouble Mach反射と同じ初期値・境界を使い、64×16・128×32・256×64の実2D Euler有限体積計算をT=.2まで実行します。別実装の有限格子参照との差、実際の境界流束収支、上部の入射衝撃位置と壁近傍を比較します。
- [Mach 3前向きステップ：壁面収支と多格子検証](<https://hrkoyama.github.io/numerical-methods-atlas/validation/forward-step-m3/?lang=ja>)
  availability: run

  実際の2次元Euler有限体積計算を60×20・120×40・240×80でT=4まで行い、別実装のMUSCL有限格子参照と比較します。段差の垂直面・上面を含む実際の数値流束から4保存量の収支を評価し、角のエントロピー補正を加えない変種として図とコードを公開します。
- [Guderley収束衝撃波：球対称の軽量検証](<https://hrkoyama.github.io/numerical-methods-atlas/validation/guderley-implosion/?lang=ja>)
  availability: run

  冷たい静止気体へ内向きに進む球対称Guderley衝撃波を、128/256/512個の球殻でt=−1から−.85まで計算します。HLL流束とHeun法を、相似指数の固有値・半解析場・衝撃位置・保存収支と照合する軽量例です。
- [SRHDの対称二衝撃波衝突](<https://hrkoyama.github.io/numerical-methods-atlas/validation/srhd-collision/?lang=ja>)
  availability: run

  相対論的な対称衝突を、独立なTaub関係から得る厳密な保存量セル平均と比較し、実際の1D時空間場を保存します。
- [SRMHDの有限振幅円偏極Alfvén波](<https://hrkoyama.github.io/numerical-methods-atlas/validation/srmhd-alfven/?lang=ja>)
  availability: run

  完全な磁気応力と誘導を含むSRMHDで非線形有限振幅波を1周期進め、厳密セル平均、位相、振幅と細分化を検査します。
- [低Mach等エントロピー渦：前処理Roe流束の軽量検証](<https://hrkoyama.github.io/numerical-methods-atlas/validation/low-mach-vortex/?lang=ja>)
  availability: run

  同じ非線形2次元Euler渦をN=16/32/64、背景Mach数.1/.01でT=.1まで進め、通常RoeとMiczek型の空間流束前処理を比較します。全12計算で、速度・動圧スケールの圧力誤差、保存収支、音響刻み、実段状態を調べます。
- [Godunov型有限体積法：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [HLL：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [HLLC：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hllc/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Roe法：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [HLLE／Einfeldt波速：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
