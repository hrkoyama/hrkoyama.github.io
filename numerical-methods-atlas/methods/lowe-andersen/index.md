# Lowe–Andersen thermostat / Lowe–Andersenサーモスタット

Status: planned

Stochastically redraw a component of a nearby pair’s relative velocity while preserving the pair’s center-of-mass momentum.

近傍粒子対の相対速度の一成分を確率的に再抽選し、対の重心運動量を保つ衝突型の温度制御。

Comparative reading is available. No dedicated implementation or numerical verification result is provided yet.

Other names: ロウ・アンダーセン, Lowe Andersen

Comparison notes: Distinguish from independent-particle Andersen collisions. Collision frequency and neighbor radius affect transport such as viscosity and diffusion.

独立な粒子速度を引き直すAndersen法と区別する。衝突頻度や近傍半径は粘性・拡散などの輸送に影響する。

- Reading (ja): https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#lowe-andersen
- Reading (en): https://hrkoyama.github.io/numerical-methods-atlas/en/read/thermostat-equations/#lowe-andersen



- Reference: https://doi.org/10.1209/epl/i1999-00365-x — Bibliographic entry and introductory comparison; full derivation and numerical reproduction have not been audited.

Next: Add a dedicated formulation and integration recipe, followed by explicit-input distribution and time-correlation checks with stated degrees of freedom, random seeds and step sizes.

Source: https://hrkoyama.github.io/numerical-methods-atlas/methods/lowe-andersen/
Edition and terms: https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/

## 手法に関連する方程式・図・参照・コード / Method equations, figures, references and code

### 日本語

#### 方程式 (`method-equations-ja`)

問題から導かれた対応です。検証範囲は各問題の入力・境界条件に従います。

対応する方程式一覧の項目は未登録です。

#### 問題の図 (`method-problems-ja`)

この手法に対応付けられたテスト問題の図は未登録です。

#### 厳密解・参照解 (`method-references-ja`)

この手法の問題図に結び付く参照資料は未登録です。
##### 手法の解説・独立参照・保存結果

資料ごとの役割と適用条件・照合方法を確認してください。

- 解説: [手法の解説・条件](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/#lowe-andersen)


#### コード・検証 (`method-execution-ja`)

問題図に対応する実行例と、既存配布版・関連ソースを区別します。

この手法と問題図を対応付けた固定入力実行例は未登録です。

この手法に対応するソース・検査・配布版のリンクは未登録です。


### English

#### Equations (`method-equations-en`)

These links are derived through associated problems; checked scope follows their inputs and boundaries.

No corresponding equation-registry entry is registered.

#### Problem figures (`method-problems-en`)

No test-problem figure is registered for this method.

#### Exact / reference solutions (`method-references-en`)

No reference context is registered for this method’s problem figures.
##### Method explanations, independent references and saved results

Check each resource’s role, applicable conditions and comparison procedure.

- Explanation: [Method explanation and conditions](https://hrkoyama.github.io/numerical-methods-atlas/en/read/thermostat-equations/#lowe-andersen)


#### Code and validation (`method-execution-en`)

Matched problem executions are separate from existing editions and related source.

No fixed-input execution example is linked between this method and a problem figure.

No related source, tests or code-edition links are registered for this method.
