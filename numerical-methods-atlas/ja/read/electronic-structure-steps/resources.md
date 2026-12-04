# 電子状態：演算子・振幅・軌道を決める式

この章の関連資料

https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/

この章に登録された手法・問題・実行例の関連資料です。

## 手法

- [Hartree–Fock法](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=ja>)
- [Pulay / DIIS加速](<https://hrkoyama.github.io/numerical-methods-atlas/methods/diis/?lang=ja>)
- [擬ポテンシャル・PAW](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=ja>)
- [結合クラスター・CCSD(T)](<https://hrkoyama.github.io/numerical-methods-atlas/methods/coupled-cluster/?lang=ja>)
- [CASSCF・多参照法](<https://hrkoyama.github.io/numerical-methods-atlas/methods/multireference/?lang=ja>)
- [時間依存DFT](<https://hrkoyama.github.io/numerical-methods-atlas/methods/tddft/?lang=ja>)
- [量子Monte Carlo](<https://hrkoyama.github.io/numerical-methods-atlas/methods/quantum-monte-carlo/?lang=ja>)
- [DMRG・テンソルネットワーク](<https://hrkoyama.github.io/numerical-methods-atlas/methods/dmrg/?lang=ja>)
- [カー–パリネロ法（CPMD）](<https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=ja>)

## 方程式

章固有の対応は未登録です。全体一覧：[方程式](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja)

## 問題の図

章固有の対応は未登録です。全体一覧：[テスト問題の名前と図](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja)

## 厳密解・参照解

章固有の対応は未登録です。全体一覧：[厳密解・参照解](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja)

## コード・検証

- [He：閉殻HF・交換のみLDA](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/helium-ground-state/?lang=ja>)
  availability: run

  Heの球対称1s²・閉殻HFとスピン非偏極Dirac交換のみLDAを比較します。電子相関・分子・周期系は含みません。
- [H/Heの式・密度・固定参照カード](<https://hrkoyama.github.io/numerical-methods-atlas/validation/atomic-reference-cards/?lang=ja>)
  availability: run

  既存H/Heの式と保存参照を、単位・規格化・模型の限界とともに示します。
- [H₂分子RHF：独立参照・SCF・s型基底拡大](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/h2-rhf/?lang=ja>)
  availability: run

  孤立・Born–Oppenheimer・非相対論・2電子閉殻H₂。3核間距離でSTO-3Gと入れ子s型Gaussian基底を比較。RHFの数値検証であり、分子DFT・周期系・完全基底極限や正しい解離を検証しない。
- [最小基底H2のRHF/UHF/FCI・2固定幾何](<https://hrkoyama.github.io/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=ja>)
  availability: run

  同じ最小基底H2の2固定幾何で、RHF/UHF/有限基底FCIとスピン対称性を比較します。
- [3中心H3+の小RHF/MP2/FCI模型](<https://hrkoyama.github.io/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=ja>)
  availability: run

  固定三角形H3+の3中心小分子で、RHF/MP2/有限基底FCIを示します。
- [周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-dft/?lang=ja>)
  availability: run

  固定した1原子単純立方Heセル（格子定数4 bohr、価電子2、非偏極LDA_X＋VWN5、局所GTH）。PySCFを使う実行・検証ワークフロー。11設定でk点・Gaussian軌道基底・FFT補助格子・SCFを別々に比較し、Γ／2³は独立DFTK平面波参照と照合。平衡He結晶・完全基底・金属・一般物質は未検証。
- [周期He₂の原子間力：解析力・有限差分・BOMD接続](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-forces/?lang=ja>)
  availability: run

  非対称な2原子He周期セル・局所GTH・LDA交換＋VWN5。PySCFの解析力（Gaussian基底の微分を含む）を全6座標のエネルギー有限差分とDFTK平面波参照で照合し、力の基底・k点・SCF・FFT収束を分離。BOMDの力供給と短い刻み比較に限定し、長時間NVE・CPMD・一般物質は未検証。
- [保存周期Heエネルギー・力の参照台帳](<https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=ja>)
  availability: run

  既存周期Heのエネルギーと6座標力を、保存参照と元の受入基準へ対応付けます。
- [3平面波の非局所projectorと有限温度占有](<https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=ja>)
  availability: run

  3平面波の小周期模型で、非局所projectorと有限温度占有・力を示します。
- [2準位模型のBO/CP型連成と短い核熱浴](<https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=ja>)
  availability: run

  電子角と核座標を実際に結合した2準位模型を、短いNVEと核熱浴で比較します。
- [Hartree–Fock法：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [擬ポテンシャル・PAW：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
- [カー–パリネロ法（CPMD）：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
