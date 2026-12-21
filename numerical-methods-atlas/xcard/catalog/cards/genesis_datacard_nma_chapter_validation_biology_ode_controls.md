---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Independent checks of membrane dynamics and reaction SSA\". Linked methods: Classical RK4; Dormand–Prince RK45; Gillespie direct stochastic simulation (SSA); Classical RK4; Dormand–Prince RK45; Gillespie direct stochastic simulation (SSA). Scope of linked resources: Use classicalRK4 with all stages owned by each current segment. Separately qualify removable rate singularities, a Decimal rest root and independently written DP5(4)/Cash–Karp references. Linked equations: Hodgkin–Huxley membrane dynamics; Chemical master equation and Gillespie SSA; Immigration–death reaction and exact transient law; Immigration–death reaction and exact transient law; This execution’s formulation and conditions; Hodgkin–Huxley membrane dynamics; This execution’s formulation and conditions; Chemical master equation and Gillespie SSA. Scope of linked resources: Voltage and gating variables z=m,h,n describe an ionic excitable membrane. A cable extension adds spatial axial current. The original squid-axon model is not a calibrated human cardiac model. No single rate parameter set is selected by this survey. Not implementation of the entire model family. Fixed cases: Hodgkin–Huxley: clamps, rest and firing Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. Linked references: Hodgkin–Huxley: clamps, rest and firing — references and comparison conditions; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws — references and comparison conditions; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing — references and checks; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws — references and checks; Immigration–death SSA: exact transient laws. Scope of linked resources: Retain errors over all accepted times, voltage/gate ranges and Hermite firing events from fresh accepted-endpoint derivatives. Preserve the original1e-8clamp goal even when unmet. Scope of linked resources: Compare analytic clamp gates and a four-state system with segment-owned current. Linked figures: Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-biology-ode-controls",
    "metadata_author_scope": "Authors/contact describe the atlas metadata, not authorship of third-party publications or software.",
    "missing_metadata": [
      "Resource-specific rights must be read at the original source."
    ],
    "modcon": {
      "content_type": "text/vnd.genesis.data-card+markdown",
      "registry_type": "data_card",
      "schema_sha256": "a211d3f94d8999654a54f876c1d43accb47d3dce7836f2066b193ccc1fb3ced0",
      "upstream_commit": "162659aa0aec6e6926d75c85e2621aecd1153767"
    },
    "name": {
      "en": "Independent checks of membrane dynamics and reaction SSA",
      "ja": "神経膜と反応SSAの独立検証"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-biology-ode-controls. See the original record for evidence and limitations."
    },
    "records": [
      {
        "association_status": "registered",
        "directories": {
          "code": {
            "name": {
              "en": "Code, inputs and validation",
              "ja": "コード・入力・検証"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=ja"
            }
          },
          "equations": {
            "name": {
              "en": "Equations",
              "ja": "方程式"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja"
            }
          },
          "figures": {
            "name": {
              "en": "Test problems by name and figure",
              "ja": "テスト問題の名前と図"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja"
            }
          },
          "methods": {
            "name": {
              "en": "Methods and code reference",
              "ja": "手法・コードの対応表"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=ja"
            }
          },
          "references": {
            "name": {
              "en": "Exact and reference solutions",
              "ja": "厳密解・参照解"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja"
            }
          }
        },
        "id": "validation-biology-ode-controls",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "hodgkin-huxley-controls",
                "method_ids": [
                  "rk4",
                  "rk45"
                ],
                "name": {
                  "en": "Hodgkin–Huxley: clamps, rest and firing",
                  "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火"
                },
                "note": {
                  "en": "Compare analytic clamp gates and a four-state system with segment-owned current.",
                  "ja": "固定電位の解析ゲート解と、区分電流下の4状態系を照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "immigration-death-ssa",
                "method_ids": [
                  "gillespie-ssa"
                ],
                "name": {
                  "en": "Immigration–death SSA: exact transient laws",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布"
                },
                "note": {
                  "en": "Separate one displayed path from12,288fixed ensemble paths.",
                  "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "hodgkin-huxley-controls",
                "id": "bio-hodgkin-huxley",
                "name": {
                  "en": "Hodgkin–Huxley membrane dynamics",
                  "ja": "Hodgkin–Huxley膜動態"
                },
                "note": {
                  "en": "Voltage and gating variables z=m,h,n describe an ionic excitable membrane. A cable extension adds spatial axial current. The original squid-axon model is not a calibrated human cardiac model. No single rate parameter set is selected by this survey. Not implementation of the entire model family. Fixed cases: Hodgkin–Huxley: clamps, rest and firing Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse.",
                  "ja": "電位とゲート変数z=m,h,nの膜モデル。元のイカ軸索モデルと、人心筋や空間ケーブルへの拡張を区別します。 全モデル族の実装ではありません。今回の固定例：Hodgkin–Huxley：電位固定・静止平衡・発火 6.3°C、ms/mV/µA cm⁻²。NEURON8.2.6の解析的な絶対電位規約を固定し、4電位×3刻み、静止20 ms、10–11 msの電流パルスを扱います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-hodgkin-huxley-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-hodgkin-huxley-ja"
                }
              },
              {
                "context_problem_id": "immigration-death-ssa",
                "id": "bio-chemical-master",
                "name": {
                  "en": "Chemical master equation and Gillespie SSA",
                  "ja": "化学マスター方程式とGillespie SSA"
                },
                "note": {
                  "en": "Integer molecule counts, reaction jumps νj and propensities aj; SSA samples paths of this continuous-time Markov model. The 1977 paper is a foundational SSA reference, not a priority claim for all master equations. SSA is a solver; the reaction network is the model. A seed documents a trajectory, not an ensemble validation. Not implementation of the entire model family. Fixed cases: Immigration–death SSA: exact transient laws Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record.",
                  "ja": "整数分子数n、反応ジャンプνj、傾向関数ajの確率モデル。Gillespie SSAは軌道を標本化する解法で、反応網自体とは区別します。 全モデル族の実装ではありません。今回の固定例：移入–死亡SSA：有限時刻の厳密分布 移入率6、粒子ごとの死亡率1、時刻0/0.5/2/4。初期0・5・名目上のPoisson(6)定常標本を2seedずつ、各2,048本で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-chemical-master-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-chemical-master-ja"
                }
              },
              {
                "context_problem_id": "immigration-death-ssa",
                "id": "immigration-death-model",
                "name": {
                  "en": "Immigration–death reaction and exact transient law",
                  "ja": "移入–死亡反応と厳密過渡法則"
                },
                "note": {
                  "en": "Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble. Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record.",
                  "ja": "有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。 移入率6、粒子ごとの死亡率1、時刻0/0.5/2/4。初期0・5・名目上のPoisson(6)定常標本を2seedずつ、各2,048本で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#immigration-death-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#immigration-death-model-ja"
                }
              },
              {
                "id": "immigration-death-model",
                "name": {
                  "en": "Immigration–death reaction and exact transient law",
                  "ja": "移入–死亡反応と厳密過渡法則"
                },
                "note": {
                  "en": "Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
                  "ja": "有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#immigration-death-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#immigration-death-model-ja"
                }
              },
              {
                "id": "formulation-hodgkin-huxley-controls",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use classicalRK4 with all stages owned by each current segment. Separately qualify removable rate singularities, a Decimal rest root and independently written DP5(4)/Cash–Karp references.",
                  "ja": "古典RK4を用い、電流の切り替わりでは全段の片側値を区間に帰属させます。ゲートの可除特異点、Decimal静止根、独立なDP5(4)/Cash–Karp参照を別に照合します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=en#hodgkin-huxley-controls-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=ja#hodgkin-huxley-controls-ja-algorithm"
                }
              },
              {
                "id": "bio-hodgkin-huxley",
                "name": {
                  "en": "Hodgkin–Huxley membrane dynamics",
                  "ja": "Hodgkin–Huxley膜動態"
                },
                "note": {
                  "en": "Voltage and gating variables z=m,h,n describe an ionic excitable membrane. A cable extension adds spatial axial current. The original squid-axon model is not a calibrated human cardiac model. No single rate parameter set is selected by this survey. Not implementation of the entire model family. Fixed cases: Hodgkin–Huxley: clamps, rest and firing",
                  "ja": "電位とゲート変数z=m,h,nの膜モデル。元のイカ軸索モデルと、人心筋や空間ケーブルへの拡張を区別します。 全モデル族の実装ではありません。今回の固定例：Hodgkin–Huxley：電位固定・静止平衡・発火"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-hodgkin-huxley-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-hodgkin-huxley-ja"
                }
              },
              {
                "id": "formulation-immigration-death-ssa",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use direct GillespieSSA with pending event times preserved across observations. Draw open-grid uniforms from rawPCG64; record finite-grid Poisson initialization and all RNG streams.",
                  "ja": "Gillespie direct SSAで、次の事象時刻を観測点の間で保持します。生のPCG64から開区間一様数を作り、初期Poissonの有限格子逆CDFと全ストリームを記録します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=en#immigration-death-ssa-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja#immigration-death-ssa-ja-algorithm"
                }
              },
              {
                "id": "bio-chemical-master",
                "name": {
                  "en": "Chemical master equation and Gillespie SSA",
                  "ja": "化学マスター方程式とGillespie SSA"
                },
                "note": {
                  "en": "Integer molecule counts, reaction jumps νj and propensities aj; SSA samples paths of this continuous-time Markov model. The 1977 paper is a foundational SSA reference, not a priority claim for all master equations. SSA is a solver; the reaction network is the model. A seed documents a trajectory, not an ensemble validation. Not implementation of the entire model family. Fixed cases: Immigration–death SSA: exact transient laws",
                  "ja": "整数分子数n、反応ジャンプνj、傾向関数ajの確率モデル。Gillespie SSAは軌道を標本化する解法で、反応網自体とは区別します。 全モデル族の実装ではありません。今回の固定例：移入–死亡SSA：有限時刻の厳密分布"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-chemical-master-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-chemical-master-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "hodgkin-huxley-controls",
                "image": {
                  "caption": {
                    "en": "Compare analytic clamp gates and a four-state system with segment-owned current. This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed.",
                    "ja": "固定電位の解析ゲート解と、区分電流下の4状態系を照合します。 1細胞膜の教育例です。元論文の電位規約、TABLE/cnexp実装、ケーブル伝播や生体実測の再現とは呼びません。区間内に括れない発火は捏造せず、静止根の一意性・区間Hurwitz安定性は主張しません。"
                  },
                  "height": 667,
                  "sha256": "103d53258302f2855b7c7c9cca7840245a257909ca12163e8cd7a4d972a5871a",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls.png",
                  "width": 1624
                },
                "name": {
                  "en": "Hodgkin–Huxley: clamps, rest and firing",
                  "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hodgkin-huxley-controls/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hodgkin-huxley-controls/?lang=ja"
                }
              },
              {
                "id": "immigration-death-ssa",
                "image": {
                  "caption": {
                    "en": "Separate one displayed path from12,288fixed ensemble paths. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
                    "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。 有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
                  },
                  "height": 667,
                  "sha256": "e3131f516bf0382697622af312169367ff29b7ab0b5ab15fc838dea6f3996ab5",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png",
                  "width": 1624
                },
                "name": {
                  "en": "Immigration–death SSA: exact transient laws",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=ja"
                }
              },
              {
                "id": "hodgkin-huxley-controls",
                "image": {
                  "caption": {
                    "en": "Hodgkin–Huxley: clamps, rest and firing: saved validation figure for this execution.",
                    "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火：この実行例の保存済み検証図。"
                  },
                  "height": 667,
                  "kind": "case-validation",
                  "sha256": "103d53258302f2855b7c7c9cca7840245a257909ca12163e8cd7a4d972a5871a",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls.png",
                  "width": 1624
                },
                "name": {
                  "en": "Hodgkin–Huxley: clamps, rest and firing",
                  "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "hodgkin-huxley-controls",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls.png"
                }
              },
              {
                "id": "immigration-death-ssa",
                "image": {
                  "caption": {
                    "en": "Immigration–death SSA: exact transient laws: saved validation figure for this execution.",
                    "ja": "移入–死亡SSA：有限時刻の厳密分布：この実行例の保存済み検証図。"
                  },
                  "height": 667,
                  "kind": "case-validation",
                  "sha256": "e3131f516bf0382697622af312169367ff29b7ab0b5ab15fc838dea6f3996ab5",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png",
                  "width": 1624
                },
                "name": {
                  "en": "Immigration–death SSA: exact transient laws",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "immigration-death-ssa",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "hodgkin-huxley-controls",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Use classicalRK4 with all stages owned by each current segment. Separately qualify removable rate singularities, a Decimal rest root and independently written DP5(4)/Cash–Karp references.",
                  "ja": "古典RK4を用い、電流の切り替わりでは全段の片側値を区間に帰属させます。ゲートの可除特異点、Decimal静止根、独立なDP5(4)/Cash–Karp参照を別に照合します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "context_problem_id": "hodgkin-huxley-controls",
                "id": "rk45",
                "name": {
                  "en": "Dormand–Prince RK45",
                  "ja": "Dormand–Prince RK45"
                },
                "note": {
                  "en": "Use classicalRK4 with all stages owned by each current segment. Separately qualify removable rate singularities, a Decimal rest root and independently written DP5(4)/Cash–Karp references.",
                  "ja": "古典RK4を用い、電流の切り替わりでは全段の片側値を区間に帰属させます。ゲートの可除特異点、Decimal静止根、独立なDP5(4)/Cash–Karp参照を別に照合します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja"
                }
              },
              {
                "context_problem_id": "immigration-death-ssa",
                "id": "gillespie-ssa",
                "name": {
                  "en": "Gillespie direct stochastic simulation (SSA)",
                  "ja": "Gillespie直接確率シミュレーション（SSA）"
                },
                "note": {
                  "en": "Use direct GillespieSSA with pending event times preserved across observations. Draw open-grid uniforms from rawPCG64; record finite-grid Poisson initialization and all RNG streams.",
                  "ja": "Gillespie direct SSAで、次の事象時刻を観測点の間で保持します。生のPCG64から開区間一様数を作り、初期Poissonの有限格子逆CDFと全ストリームを記録します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=ja"
                }
              },
              {
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "id": "rk45",
                "name": {
                  "en": "Dormand–Prince RK45",
                  "ja": "Dormand–Prince RK45"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja"
                }
              },
              {
                "id": "gillespie-ssa",
                "name": {
                  "en": "Gillespie direct stochastic simulation (SSA)",
                  "ja": "Gillespie直接確率シミュレーション（SSA）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-hodgkin-huxley-controls",
                "name": {
                  "en": "Hodgkin–Huxley: clamps, rest and firing — references and comparison conditions",
                  "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火：参照・比較条件"
                },
                "note": {
                  "en": "Retain errors over all accepted times, voltage/gate ranges and Hermite firing events from fresh accepted-endpoint derivatives. Preserve the original1e-8clamp goal even when unmet.",
                  "ja": "全採用時刻のゲート誤差、電位・ゲート範囲、採用端点の新しい微分を使うHermite発火時刻を保存。元の1e-8ゲート目標も未達を含めて表示します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hodgkin-huxley-controls/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hodgkin-huxley-controls/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "hodgkin-huxley-controls",
                "id": "hodgkin-huxley-controls",
                "name": {
                  "en": "Hodgkin–Huxley: clamps, rest and firing",
                  "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火"
                },
                "note": {
                  "en": "Semi-analytic reference Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. ms, mV, microampere/cm², 6.3°C; dimensionless gates. Spatially uniform single membrane; voltage clamp or segment-current initial-value problem. This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed.",
                  "ja": "半解析解 6.3°C、NEURON8.2.6の解析的な絶対電位規約を固定し、時間ms・電位mV・電流密度μA/cm²を用います。4固定電位、3刻み、20msの静止と10–11msの電流パルスを比較。ゲートは無次元で、空間一様な1細胞膜の電位固定または区分電流の初期値問題です。 1細胞膜の教育例です。元論文の電位規約、TABLE/cnexp実装、ケーブル伝播や生体実測の再現とは呼びません。区間内に括れない発火は捏造せず、静止根の一意性・区間Hurwitz安定性は主張しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-hodgkin-huxley-controls-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-hodgkin-huxley-controls-ja"
                }
              },
              {
                "id": "problem-immigration-death-ssa",
                "name": {
                  "en": "Immigration–death SSA: exact transient laws — references and comparison conditions",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布：参照・比較条件"
                },
                "note": {
                  "en": "Qualify exact Binomial-plus-Poisson transients with directed80/120digit intervals and tail bounds. Combine20DKW and20exact-sum mean goals under nominal union bound0.01; retain five-SE variance goals separately.",
                  "ja": "Binomial＋Poissonの厳密過渡法則を、80/120桁の有向区間・尾部上界で照合。20個のDKW目標と20個の厳密和平均目標を名目union bound0.01にまとめ、分散の5SE目標は別に残します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "immigration-death-ssa",
                "id": "immigration-death-ssa",
                "name": {
                  "en": "Immigration–death SSA: exact transient laws",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布"
                },
                "note": {
                  "en": "Analytic reference Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record. Integer particle counts and a fixed time unit; death rate 1 per particle and immigration rate 6. Nonnegative integer counts; death propensity vanishes at N=0. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
                  "ja": "解析解 移入率6、粒子ごとの死亡率1、観測時刻0/0.5/2/4。初期値0・5・名目上の定常Poisson(6)を各2seed、各記録2,048軌跡で比較します。粒子数は非負整数、時間単位を固定し、N=0では死亡propensityが零になります。 有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-immigration-death-ssa-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-immigration-death-ssa-ja"
                }
              },
              {
                "id": "hodgkin-huxley-controls",
                "name": {
                  "en": "Hodgkin–Huxley: clamps, rest and firing",
                  "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火"
                },
                "note": {
                  "en": "Semi-analytic reference Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. ms, mV, microampere/cm², 6.3°C; dimensionless gates. Spatially uniform single membrane; voltage clamp or segment-current initial-value problem.",
                  "ja": "半解析解 6.3°C、NEURON8.2.6の解析的な絶対電位規約を固定し、時間ms・電位mV・電流密度μA/cm²を用います。4固定電位、3刻み、20msの静止と10–11msの電流パルスを比較。ゲートは無次元で、空間一様な1細胞膜の電位固定または区分電流の初期値問題です。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-hodgkin-huxley-controls-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-hodgkin-huxley-controls-ja"
                }
              },
              {
                "id": "immigration-death-ssa",
                "name": {
                  "en": "Immigration–death SSA: exact transient laws",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布"
                },
                "note": {
                  "en": "Analytic reference Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record. Integer particle counts and a fixed time unit; death rate 1 per particle and immigration rate 6. Nonnegative integer counts; death propensity vanishes at N=0.",
                  "ja": "解析解 移入率6、粒子ごとの死亡率1、観測時刻0/0.5/2/4。初期値0・5・名目上の定常Poisson(6)を各2seed、各記録2,048軌跡で比較します。粒子数は非負整数、時間単位を固定し、N=0では死亡propensityが零になります。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-immigration-death-ssa-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-immigration-death-ssa-ja"
                }
              },
              {
                "id": "validation-hodgkin-huxley-controls",
                "name": {
                  "en": "Hodgkin–Huxley: clamps, rest and firing — references and checks",
                  "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火：参照・検証"
                },
                "note": {
                  "en": "Retain errors over all accepted times, voltage/gate ranges and Hermite firing events from fresh accepted-endpoint derivatives. Preserve the original1e-8clamp goal even when unmet.",
                  "ja": "全採用時刻のゲート誤差、電位・ゲート範囲、採用端点の新しい微分を使うHermite発火時刻を保存。元の1e-8ゲート目標も未達を含めて表示します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=en#hodgkin-huxley-controls-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=ja#hodgkin-huxley-controls-ja-validation"
                }
              },
              {
                "context_execution_id": "hodgkin-huxley-controls",
                "id": "hodgkin-huxley-controls",
                "name": {
                  "en": "Hodgkin–Huxley: clamps, rest and firing",
                  "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火"
                },
                "note": {
                  "en": "Semi-analytic reference Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. ms, mV, microampere/cm², 6.3°C; dimensionless gates. Spatially uniform single membrane; voltage clamp or segment-current initial-value problem. This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed.",
                  "ja": "半解析解 6.3°C、NEURON8.2.6の解析的な絶対電位規約を固定し、時間ms・電位mV・電流密度μA/cm²を用います。4固定電位、3刻み、20msの静止と10–11msの電流パルスを比較。ゲートは無次元で、空間一様な1細胞膜の電位固定または区分電流の初期値問題です。 1細胞膜の教育例です。元論文の電位規約、TABLE/cnexp実装、ケーブル伝播や生体実測の再現とは呼びません。区間内に括れない発火は捏造せず、静止根の一意性・区間Hurwitz安定性は主張しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-hodgkin-huxley-controls-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-hodgkin-huxley-controls-ja"
                }
              },
              {
                "id": "validation-immigration-death-ssa",
                "name": {
                  "en": "Immigration–death SSA: exact transient laws — references and checks",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布：参照・検証"
                },
                "note": {
                  "en": "Qualify exact Binomial-plus-Poisson transients with directed80/120digit intervals and tail bounds. Combine20DKW and20exact-sum mean goals under nominal union bound0.01; retain five-SE variance goals separately.",
                  "ja": "Binomial＋Poissonの厳密過渡法則を、80/120桁の有向区間・尾部上界で照合。20個のDKW目標と20個の厳密和平均目標を名目union bound0.01にまとめ、分散の5SE目標は別に残します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=en#immigration-death-ssa-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja#immigration-death-ssa-ja-validation"
                }
              },
              {
                "context_execution_id": "immigration-death-ssa",
                "id": "immigration-death-ssa",
                "name": {
                  "en": "Immigration–death SSA: exact transient laws",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布"
                },
                "note": {
                  "en": "Analytic reference Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record. Integer particle counts and a fixed time unit; death rate 1 per particle and immigration rate 6. Nonnegative integer counts; death propensity vanishes at N=0. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
                  "ja": "解析解 移入率6、粒子ごとの死亡率1、観測時刻0/0.5/2/4。初期値0・5・名目上の定常Poisson(6)を各2seed、各記録2,048軌跡で比較します。粒子数は非負整数、時間単位を固定し、N=0では死亡propensityが零になります。 有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-immigration-death-ssa-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-immigration-death-ssa-ja"
                }
              }
            ]
          },
          "id": "validation-biology-ode-controls",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Check Hodgkin–Huxley clamps, rest and firing alongside exact immigration–death SSA transient laws on fixed small inputs.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 Hodgkin–Huxleyの電位固定・静止・発火と、移入–死亡SSAの厳密過渡分布を、小さな固定入力で照合します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-biology-ode-controls/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-biology-ode-controls/"
        },
        "title": {
          "en": "Independent checks of membrane dynamics and reaction SSA",
          "ja": "神経膜と反応SSAの独立検証"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "chapter",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/reading-resources.json",
        "pointer": "/chapters/validation-biology-ode-controls",
        "record_sha256": "b7cfd07d8cebfcda9b151bb2854ca3936049aac9b6ff01b3c8399009014d6e08",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-biology-ode-controls/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-biology-ode-controls/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Independent checks of membrane dynamics and reaction SSA\". Linked methods: Classical RK4; Dormand–Prince RK45; Gillespie direct stochastic simulation (SSA); Classical RK4; Dormand–Prince RK45; Gillespie direct stochastic simulation (SSA). Scope of linked resources: Use classicalRK4 with all stages owned by each current segment. Separately qualify removable rate singularities, a Decimal rest root and independently written DP5(4)/Cash–Karp references. Linked equations: Hodgkin–Huxley membrane dynamics; Chemical master equation and Gillespie SSA; Immigration–death reaction and exact transient law; Immigration–death reaction and exact transient law; This execution’s formulation and conditions; Hodgkin–Huxley membrane dynamics; This execution’s formulation and conditions; Chemical master equation and Gillespie SSA. Scope of linked resources: Voltage and gating variables z=m,h,n describe an ionic excitable membrane. A cable extension adds spatial axial current. The original squid-axon model is not a calibrated human cardiac model. No single rate parameter set is selected by this survey. Not implementation of the entire model family. Fixed cases: Hodgkin–Huxley: clamps, rest and firing Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. Linked references: Hodgkin–Huxley: clamps, rest and firing — references and comparison conditions; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws — references and comparison conditions; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing — references and checks; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws — references and checks; Immigration–death SSA: exact transient laws. Scope of linked resources: Retain errors over all accepted times, voltage/gate ranges and Hermite firing events from fresh accepted-endpoint derivatives. Preserve the original1e-8clamp goal even when unmet. Scope of linked resources: Compare analytic clamp gates and a four-state system with segment-owned current. Linked figures: Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Independent checks of membrane dynamics and reaction SSA",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-biology-ode-controls"
    },
    "coverage": "Resource metadata for chapter validation-biology-ode-controls. Original Japanese/English records and scientific evidence scope are retained.",
    "discoverability": {
      "authors": [
        {
          "person": {
            "email": "hrkoyamacontact@gmail.com",
            "family_name": "Koyama",
            "given_name": "Hiroshi"
          }
        }
      ],
      "contact": {
        "person": {
          "email": "hrkoyamacontact@gmail.com",
          "family_name": "Koyama",
          "given_name": "Hiroshi"
        }
      },
      "datacard": {
        "change_log": [
          {
            "change_date": "2026-12-21",
            "datacard_version": "1.1.0",
            "summary": "Registry-native Markdown and standard relationship conversion from the public Atlas. No new scientific run or external Registry registration."
          }
        ],
        "created_by": [
          {
            "contribution_date": "2026-12-18",
            "creator": {
              "software": {
                "identifier": {
                  "type": "local",
                  "value": "openai-codex"
                },
                "name": "OpenAI Codex",
                "relationship": "used_to_create"
              }
            },
            "description": "AI-assisted metadata preparation from the public resource; no human review asserted."
          }
        ],
        "created_date": "2026-12-18",
        "creation_method": "Automated",
        "datacard_version": "1.1.0",
        "filename": "genesis_datacard_nma_chapter_validation_biology_ode_controls.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-biology-ode-controls-metadata"
        },
        "language": "en",
        "sensitivity": {
          "classified_status": "No",
          "cui_status": "No",
          "overall_sensitivity": "Public",
          "source_marking_scheme": "None",
          "source_marking_string": "not_applicable",
          "ucni_status": "No"
        },
        "template_version": "2.0.0",
        "updated_date": "2026-12-21"
      },
      "dataset_description": {
        "dataset_summary": "NaN metadata entry for the chapter \"Independent checks of membrane dynamics and reaction SSA\". Linked methods: Classical RK4; Dormand–Prince RK45; Gillespie direct stochastic simulation (SSA); Classical RK4; Dormand–Prince RK45; Gillespie direct stochastic simulation (SSA). Scope of linked resources: Use classicalRK4 with all stages owned by each current segment. Separately qualify removable rate singularities, a Decimal rest root and independently written DP5(4)/Cash–Karp references. Linked equations: Hodgkin–Huxley membrane dynamics; Chemical master equation and Gillespie SSA; Immigration–death reaction and exact transient law; Immigration–death reaction and exact transient law; This execution’s formulation and conditions; Hodgkin–Huxley membrane dynamics; This execution’s formulation and conditions; Chemical master equation and Gillespie SSA. Scope of linked resources: Voltage and gating variables z=m,h,n describe an ionic excitable membrane. A cable extension adds spatial axial current. The original squid-axon model is not a calibrated human cardiac model. No single rate parameter set is selected by this survey. Not implementation of the entire model family. Fixed cases: Hodgkin–Huxley: clamps, rest and firing Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. Linked references: Hodgkin–Huxley: clamps, rest and firing — references and comparison conditions; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws — references and comparison conditions; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing — references and checks; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws — references and checks; Immigration–death SSA: exact transient laws. Scope of linked resources: Retain errors over all accepted times, voltage/gate ranges and Hermite firing events from fresh accepted-endpoint derivatives. Preserve the original1e-8clamp goal even when unmet. Scope of linked resources: Compare analytic clamp gates and a four-state system with segment-owned current. Linked figures: Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-biology-ode-controls",
          "神経膜と反応SSAの独立検証",
          "Independent checks of membrane dynamics and reaction SSA",
          "nma-chapter-validation-biology-ode-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Independent checks of membrane dynamics and reaction SSA",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
        },
        "version": "1.0.0"
      },
      "product_type": "Collection",
      "release_status": "Published",
      "research_organizations": [],
      "sensitivity": {
        "classified_status": "No",
        "cui_status": "No",
        "overall_sensitivity": "Public",
        "source_marking_scheme": "None",
        "source_marking_string": "not_applicable",
        "ucni_status": "No"
      },
      "sponsor_organizations": [],
      "workflow": {
        "state": "Published"
      }
    },
    "encoding": "UTF-8",
    "formats": [
      "JSON",
      "Markdown"
    ],
    "product_type": "Data",
    "schema_fields": [
      "xCard",
      "id",
      "name",
      "description",
      "science",
      "keywords",
      "developed_by",
      "persistent_id",
      "relationships",
      "io_contract",
      "extension",
      "atlas"
    ],
    "supports_accessibility": "Yes",
    "supports_ai_usability": "No",
    "supports_discoverability": "Yes",
    "supports_governed_use": "No",
    "supports_interoperability": "No",
    "supports_reusability": "No",
    "use_governance": {
      "policy_url": "https://hrkoyama.github.io/rights/",
      "scope": "Consult original per-resource terms before reuse. No blanket permission for AI training or third-party redistribution is inferred."
    }
  },
  "id": "nma-chapter-validation-biology-ode-controls",
  "io_contract": {
    "dataset_role": "final",
    "input_modes": [],
    "modalities": [
      "text"
    ],
    "output_modes": [
      "application/json",
      "text/markdown"
    ],
    "task_tags": [
      "resource-discovery"
    ]
  },
  "keywords": [
    "chapter",
    "validation-biology-ode-controls",
    "神経膜と反応SSAの独立検証",
    "Independent checks of membrane dynamics and reaction SSA",
    "nma-chapter-validation-biology-ode-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Independent checks of membrane dynamics and reaction SSA",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-biology-ode-controls",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [],
  "science": [
    "applied-mathematics",
    "computational-science"
  ],
  "sensitivity": "general",
  "version": "1.1.0",
  "xCard": {
    "card_type": "data",
    "version": "0.1"
  }
}
---

# Independent checks of membrane dynamics and reaction SSA

NaN metadata entry for the chapter "Independent checks of membrane dynamics and reaction SSA". Linked methods: Classical RK4; Dormand–Prince RK45; Gillespie direct stochastic simulation (SSA); Classical RK4; Dormand–Prince RK45; Gillespie direct stochastic simulation (SSA). Scope of linked resources: Use classicalRK4 with all stages owned by each current segment. Separately qualify removable rate singularities, a Decimal rest root and independently written DP5(4)/Cash–Karp references. Linked equations: Hodgkin–Huxley membrane dynamics; Chemical master equation and Gillespie SSA; Immigration–death reaction and exact transient law; Immigration–death reaction and exact transient law; This execution’s formulation and conditions; Hodgkin–Huxley membrane dynamics; This execution’s formulation and conditions; Chemical master equation and Gillespie SSA. Scope of linked resources: Voltage and gating variables z=m,h,n describe an ionic excitable membrane. A cable extension adds spatial axial current. The original squid-axon model is not a calibrated human cardiac model. No single rate parameter set is selected by this survey. Not implementation of the entire model family. Fixed cases: Hodgkin–Huxley: clamps, rest and firing Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. Linked references: Hodgkin–Huxley: clamps, rest and firing — references and comparison conditions; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws — references and comparison conditions; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing — references and checks; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws — references and checks; Immigration–death SSA: exact transient laws. Scope of linked resources: Retain errors over all accepted times, voltage/gate ranges and Hermite firing events from fresh accepted-endpoint derivatives. Preserve the original1e-8clamp goal even when unmet. Scope of linked resources: Compare analytic clamp gates and a four-state system with segment-owned current. Linked figures: Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws; Hodgkin–Huxley: clamps, rest and firing; Immigration–death SSA: exact transient laws. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-biology-ode-controls
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-biology-ode-controls
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

神経膜と反応SSAの独立検証



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
