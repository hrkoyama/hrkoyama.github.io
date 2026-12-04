# HLLD：MHD保存則から5波・4中間状態の流束を組み立てる

この章の関連資料

https://hrkoyama.github.io/numerical-methods-atlas/ja/read/hlld/

この章に登録された手法・問題・実行例の関連資料です。

## 手法

- [HLLDのMHDリーマン解法](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=ja>)
- [HLL](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja>)
- [HLLE／Einfeldt波速](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=ja>)
- [HLLC](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hllc/?lang=ja>)
- [Roe法](<https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=ja>)

## 方程式

章固有の対応は未登録です。全体一覧：[方程式](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja)

## 問題の図

章固有の対応は未登録です。全体一覧：[テスト問題の名前と図](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja)

## 厳密解・参照解

章固有の対応は未登録です。全体一覧：[厳密解・参照解](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja)

## コード・検証

- [後期Orszag–Tang：独立参照と圧縮構造](<https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=ja>)
  availability: run

  圧縮性理想MHDのOrszag–TangをT=.2まで進め、相互作用する圧縮・衝撃波構造の密度と圧力を独立有限格子参照で検査します。
- [Brio–Wu：HLLDと保存的に粗視化した数値参照](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/brio-wu/?lang=ja>)
  availability: run

  γ=2、Bx=0.75の1次元理想MHD衝撃波管をt=0.1まで計算。HLLD＋MC＋SSPRK2の64/128セルを512セルの数値参照と比較し、密度・圧力・縦磁場・保存収支・切替回数を記録する。
- [Brio–Wu：別実装HLLDとの照合](<https://hrkoyama.github.io/numerical-methods-atlas/validation/brio-independent/?lang=ja>)
  availability: run

  公開HLLD-MC有限体積コードを、固定コミットから別に構築したAthena++のBrio–Wu参照と比較します。
- [円偏波Alfvén波：全成分の格子収束](<https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=ja>)
  availability: run

  全8保存変数を進め、非零のBz・vzを含む円偏波を解析セル平均と比較します。
- [磁場ループ：独立2次元参照と細分化](<https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=ja>)
  availability: run

  実際の2次元磁場ループ輸送を、別実装Athena++の空間・時間感度を検査した終端保存場と比較します。
- [HLLDのMHDリーマン解法：コード・検証](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=ja#method-execution-ja>)
  availability: source

  手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。
