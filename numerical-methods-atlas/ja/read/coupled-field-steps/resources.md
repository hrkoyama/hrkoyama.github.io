# 連成場と粒子：共有する辺・壁・力・衝突

この章の関連資料

https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/

この章に登録された手法・問題・実行例の関連資料です。

## 手法

- [制約輸送法／CT](<https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=ja>)
- [GLM発散クリーニング](<https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=ja>)
- [中間壁バウンスバック](<https://hrkoyama.github.io/numerical-methods-atlas/methods/bounce-back/?lang=ja>)
- [Godunov SPH／GSPH](<https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=ja>)
- [Particle-in-Cell（PIC）](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=ja>)
- [輻射輸送・モーメント法](<https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja>)
- [DSMC・運動論輸送](<https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja>)

## 方程式

章固有の対応は未登録です。全体一覧：[方程式](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja)

## 問題の図

章固有の対応は未登録です。全体一覧：[テスト問題の名前と図](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja)

## 厳密解・参照解

章固有の対応は未登録です。全体一覧：[厳密解・参照解](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja)

## コード・検証

- [Orszag–Tang：CT・GLMと独立Athena++比較](<https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=ja>)
  availability: run

  同じ周期Orszag–Tang初期値で、CTとGLMの密度・磁場、保存量、div Bを測り、別に実行したAthena++と比較します。
- [Orszag–Tang：条件を揃えたCT・GLMと独立参照の収束](<https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=ja>)
  availability: run

  同じOT初期セル平均と同じdt列でCT/GLMを計算し、別に実行したAthena++の格子・時間感度を分離した参照と比較します。
- [後期Orszag–Tang：独立参照と圧縮構造](<https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=ja>)
  availability: run

  圧縮性理想MHDのOrszag–TangをT=.2まで進め、相互作用する圧縮・衝撃波構造の密度と圧力を独立有限格子参照で検査します。
- [磁場ループ：独立2次元参照と細分化](<https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=ja>)
  availability: run

  実際の2次元磁場ループ輸送を、別実装Athena++の空間・時間感度を検査した終端保存場と比較します。
- [CT・GLM：移動する磁気静力学平衡の格子・時間収束](<https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-smooth-convergence/?lang=ja>)
  availability: run

  非零の磁気力と圧力勾配が釣り合う構成厳密解を使い、同じ初期セル状態・流束の速度上界・刻み列でCT/GLMを比較します。
- [Gaussian畳込みGSPHによるSod型粒子衝撃管](<https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=ja>)
  availability: run

  Gaussian畳込みの線形比体積近似と対称な可変平滑化長を使う、限定GSPH粒子流体計算。
- [一様圧力と線形音波：SPH/GSPHの粒子配置依存](<https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=ja>)
  availability: run

  規則・摂動粒子の一様圧力と小振幅音波について、初期カーネル誤差と時間発展誤差を区別する。
- [CIC静電PICの冷たいプラズマ振動](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=ja>)
  availability: run

  1次元周期セルの電子をCICで格子と結び、Poisson方程式と粒子運動を自洽に進めます。
- [PIC：格子・時間収束、保存量と粒子雑音](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=ja>)
  availability: run

  冷たい1次元周期プラズマのquiet-start収束と、独立seedでの初期粒子雑音を分け、電荷・運動量・Gauss則・エネルギー誤差を保存します。
- [PIC空間演算の独立実装照合](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=ja>)
  availability: run

  ベクトル化CIC/FFTと、別に書いた粒子ループCIC・密なDFTを、それぞれが自己無撞着な場を毎kick計算する軌道全体で照合します。
- [温かいPICの線形Landau減衰](<https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-landau-damping/?lang=ja>)
  availability: run

  熱速度1のMaxwell分布を自己無撞着に動かし、減衰率・周波数・符号付き場の履歴を独立した線形参照で調べます。
- [温かいPICの二流初期成長](<https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-two-stream/?lang=ja>)
  availability: run

  温度を持つ対向Maxwell二流を時間発展し、固定した線形窓の成長率と過渡を分散式・Volterra参照から分けて検査します。
- [純吸収平板の離散座標輻射輸送](<https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=ja>)
  availability: run

  純吸収の定常輻射輸送を角度と空間で離散化し、Beer–Lambert解と積分された出射フラックスで検証します。
- [輻射輸送：空間・角度収束と光子統計](<https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=ja>)
  availability: run

  純吸収平板で特性解・独立適応求積・光子生存率を比較し、離散収支と標本誤差・区間被覆を別々に測ります。
- [等方散乱平板の反射・透過・吸収](<https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=ja>)
  availability: run

  正負の角度を結合した実際の定常輸送を解き、独立な連続角Fredholm参照とR/T/Aを比較します。
- [Su–Olson1996非平衡拡散](<https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=ja>)
  availability: run

  実際の輻射・物質2場とMarshak境界を進め、固定版ExactPackの独立積分参照と比較します。
- [Su–Olson1997角度輸送の独立公開表比較](<https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=ja>)
  availability: run

  物質交換を含む実際の正負角度輸送を進め、2023原著者公開の解析benchmark表と比較します。
- [2D吸収影と保存的M1輸送](<https://hrkoyama.github.io/numerical-methods-atlas/validation/shadow-absorber2d/?lang=ja>)
  availability: run

  実際の円形吸収体の影を、特性線の円弦減衰・角度輸送・M1で比較します。
- [2D反向beamとM1閉包の情報損失](<https://hrkoyama.github.io/numerical-methods-atlas/validation/opposing-beams2d/?lang=ja>)
  availability: run

  保存した反向packetの実進行からM1の限界を示し、別の閉M1MMSで数値実装を検証します。
- [等質DSMC衝突成分の保存則・Maxwell分布](<https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=ja>)
  availability: run

  等質なMaxwell分子のランダム二体衝突で、保存則と平衡分布への緩和を検証します。
- [DSMC衝突成分：有限N平衡・保存則・統計誤差](<https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=ja>)
  availability: run

  有限粒子数の平衡をMaxwell極限と区別し、独立な球面標本、解析的異方性減衰、seed間誤差と比較します。
- [硬球DSMCの有限Kn Couette流](<https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=ja>)
  availability: run

  物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。
- [硬球DSMCの有限Kn Fourier熱伝導](<https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=ja>)
  availability: run

  物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。
- [硬球DSMCのMach2平面衝撃波](<https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-planar-shock/?lang=ja>)
  availability: run

  物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。
- [制約輸送法／CT：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [GLM発散クリーニング：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [中間壁バウンスバック：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/bounce-back/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Godunov SPH／GSPH：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [Particle-in-Cell（PIC）：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [輻射輸送・モーメント法：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [DSMC・運動論輸送：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
