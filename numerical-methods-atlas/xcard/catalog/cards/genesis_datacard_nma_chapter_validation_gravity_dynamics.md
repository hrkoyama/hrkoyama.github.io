---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Gravitational trajectories: Kepler and softened finite particles\". Linked methods: Velocity Verlet / particle leapfrog; Velocity Verlet / particle leapfrog; Barnes–Hut octree; Velocity Verlet / particle leapfrog; Barnes–Hut octree. Scope of linked resources: Position-only kick-half/drift/kick-half; separate bracketed Kepler root and analytic velocities. Original central-force KDK Verlet. Fixed, replayed and regenerated schedules are distinct. Positive radial crossings of cubic Hermite trajectories are localized by brentq. Linked equations: Gravitational particle model; Kepler two-body problem; Hamiltonian systems and oscillators; Gravitational particle model; This execution’s formulation and conditions; Gravitational particle model; This execution’s formulation and conditions. Scope of linked resources: Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution. G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. Linked references: Unsoftened Kepler two-body time error — references and comparison conditions; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample — references and comparison conditions; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error — references and checks; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample — references and checks; Short-time32body dynamics from a cold Plummer-density sample. Scope of linked resources: Time refinement/phase, synchronized all-step energy,P/L/COM,independent pair force and root residuals. An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects. Scope of linked resources: Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation. Linked figures: Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-gravity-dynamics",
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
      "en": "Gravitational trajectories: Kepler and softened finite particles",
      "ja": "重力軌道：Keplerと軟化有限粒子"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-gravity-dynamics. See the original record for evidence and limitations."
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
        "id": "validation-gravity-dynamics",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "gravity-kepler",
                "method_ids": [
                  "verlet"
                ],
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "note": {
                  "en": "Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation.",
                  "ja": "非等質量二体をKDKで1周し、独立Kepler方程式の位置・速度とエネルギー/角運動量を照合。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "kepler-eccentricity",
                "method_ids": [
                  "verlet"
                ],
                "name": {
                  "en": "Kepler eccentricity and time-step controls",
                  "ja": "離心率を変えたKepler軌道と時間刻み"
                },
                "note": {
                  "en": "Sixteen fixed evolutions at e=0.1/0.7 compare invariants, same-time phase error, physical periapsis times and reversal.",
                  "ja": "e=0.1/0.7の16固定軌道で、保存量と同時刻の位相誤差、実際の近日点時刻と逆積分を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "gravity-plummer-short",
                "method_ids": [
                  "verlet",
                  "barnes-hut"
                ],
                "name": {
                  "en": "Short-time32body dynamics from a cold Plummer-density sample",
                  "ja": "冷たいPlummer密度由来32粒子の短時間力学"
                },
                "note": {
                  "en": "Separate time and tree-force errors for the same softened finite-N ODE with independent DOP853/direct-force references and budgets.",
                  "ja": "同じ軟化有限N ODEで時間誤差と木近似誤差を分け、独立DOP853・直接力と収支を比較。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "gravity-kepler",
                "id": "particle-gravity",
                "name": {
                  "en": "Gravitational particle model",
                  "ja": "重力粒子モデル"
                },
                "note": {
                  "en": "Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution. G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint.",
                  "ja": "孤立系のPlummer軟化力と、周期・平均密度除去のPoisson式は異なる境界問題です。公開例は静的な力と境界核の検証で、自己重力流体の時間発展ではありません。 G=M=a1,e.4,masses.6/.4、epsilon0、128/256/512steps、初期COM/P0。 a=μ=換算質量=1、軟化なし。1周期は512/1024/2048刻み、10周期は基準2048刻み/周期。変動刻みh=h0|q|を現在状態から定め、最後だけ物理終端へ短縮。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#particle-gravity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#particle-gravity-ja"
                }
              },
              {
                "context_problem_id": "gravity-kepler",
                "id": "kepler-two-body",
                "name": {
                  "en": "Kepler two-body problem",
                  "ja": "Kepler二体問題"
                },
                "note": {
                  "en": "Nondimensional planar ellipses separate phase, angular momentum, energy and step-selection effects. G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint.",
                  "ja": "無次元化した平面楕円軌道で位相、角運動量、エネルギーと刻みの影響を分けます。 G=M=a1,e.4,masses.6/.4、epsilon0、128/256/512steps、初期COM/P0。 a=μ=換算質量=1、軟化なし。1周期は512/1024/2048刻み、10周期は基準2048刻み/周期。変動刻みh=h0|q|を現在状態から定め、最後だけ物理終端へ短縮。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#kepler-two-body-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#kepler-two-body-ja"
                }
              },
              {
                "context_problem_id": "gravity-kepler",
                "id": "hamiltonian",
                "name": {
                  "en": "Hamiltonian systems and oscillators",
                  "ja": "Hamilton系・振動子"
                },
                "note": {
                  "en": "Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint.",
                  "ja": "正準方程式と分離可能なHamiltonianの代表形。調和・4次ポテンシャルの振動子で、エネルギー誤差とシンプレクティック性を比べます。 G=M=a1,e.4,masses.6/.4、epsilon0、128/256/512steps、初期COM/P0。 a=μ=換算質量=1、軟化なし。1周期は512/1024/2048刻み、10周期は基準2048刻み/周期。変動刻みh=h0|q|を現在状態から定め、最後だけ物理終端へ短縮。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hamiltonian-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hamiltonian-ja"
                }
              },
              {
                "context_problem_id": "gravity-plummer-short",
                "id": "particle-gravity",
                "name": {
                  "en": "Gravitational particle model",
                  "ja": "重力粒子モデル"
                },
                "note": {
                  "en": "Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution. Fixed32equal masses,antipodal truncatedr3 density-derived positions,zero velocity,epsilon.05,T.2; density scalea1 differs from pair softening.",
                  "ja": "孤立系のPlummer軟化力と、周期・平均密度除去のPoisson式は異なる境界問題です。公開例は静的な力と境界核の検証で、自己重力流体の時間発展ではありません。 固定32等質量・切断r3の密度由来反対称座標、初速0、epsilon.05、T.2。密度尺度a1とは別。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#particle-gravity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#particle-gravity-ja"
                }
              },
              {
                "id": "formulation-gravity-kepler",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Position-only kick-half/drift/kick-half; separate bracketed Kepler root and analytic velocities.",
                  "ja": "位置のみの力でkick半分→drift→kick半分。独立のbracketed Kepler rootと解析速度を使用。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=en#gravity-kepler-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=ja#gravity-kepler-ja-algorithm"
                }
              },
              {
                "id": "particle-gravity",
                "name": {
                  "en": "Gravitational particle model",
                  "ja": "重力粒子モデル"
                },
                "note": {
                  "en": "Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution.",
                  "ja": "孤立系のPlummer軟化力と、周期・平均密度除去のPoisson式は異なる境界問題です。公開例は静的な力と境界核の検証で、自己重力流体の時間発展ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#particle-gravity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#particle-gravity-ja"
                }
              },
              {
                "id": "formulation-gravity-plummer-short",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Direct KDK20/40/80steps; finest-dt full second-moment BHtheta0/.35/.6; qualify independent scalar-pair DOP853 at two tolerances.",
                  "ja": "直接KDK20/40/80steps、最細でtheta0/.35/.6のfull second-moment BH。独立scalar対力+DOP853を2許容値で資格確認。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=en#gravity-plummer-short-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=ja#gravity-plummer-short-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "gravity-kepler",
                "image": {
                  "caption": {
                    "en": "Validation figure from actual saved fixed-input calculation arrays.",
                    "ja": "固定入力を実際に計算した保存配列からの検証図。"
                  },
                  "height": 592,
                  "sha256": "12b3902c4f90faa30226cf0ca1c14e35c9f1de85339c09acbb7818a47a8ae758",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler-preview.png",
                  "width": 920
                },
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=ja"
                }
              },
              {
                "id": "gravity-plummer-short",
                "image": {
                  "caption": {
                    "en": "Validation figure from actual saved fixed-input calculation arrays.",
                    "ja": "固定入力を実際に計算した保存配列からの検証図。"
                  },
                  "height": 592,
                  "sha256": "be518533a4560b5e6a30e2e846c20a782d82624193f5f9f19a6c621cbe8b7f99",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-plummer-short-preview.png",
                  "width": 920
                },
                "name": {
                  "en": "Short-time32body dynamics from a cold Plummer-density sample",
                  "ja": "冷たいPlummer密度由来32粒子の短時間力学"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-plummer-short/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-plummer-short/?lang=ja"
                }
              },
              {
                "id": "gravity-kepler",
                "image": {
                  "caption": {
                    "en": "Unsoftened Kepler two-body time error: saved validation figure for this execution.",
                    "ja": "無軟化Kepler二体の時間誤差：この実行例の保存済み検証図。"
                  },
                  "height": 1110,
                  "kind": "case-validation",
                  "sha256": "9f19e5bd2d2cc822fb0933f883f39255d3cbd4b7c60de2e57e65c51e1f25b026",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler.png",
                  "width": 1725
                },
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "gravity-kepler",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler.png"
                }
              },
              {
                "id": "gravity-plummer-short",
                "image": {
                  "caption": {
                    "en": "Short-time32body dynamics from a cold Plummer-density sample: saved validation figure for this execution.",
                    "ja": "冷たいPlummer密度由来32粒子の短時間力学：この実行例の保存済み検証図。"
                  },
                  "height": 1110,
                  "kind": "case-validation",
                  "sha256": "0c66cdfc63ca13037d6c9f1938c3acd7be577a824c13229d46b88fe020b89821",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-plummer-short.png",
                  "width": 1725
                },
                "name": {
                  "en": "Short-time32body dynamics from a cold Plummer-density sample",
                  "ja": "冷たいPlummer密度由来32粒子の短時間力学"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "gravity-plummer-short",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-plummer-short.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-plummer-short.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "gravity-kepler",
                "id": "verlet",
                "name": {
                  "en": "Velocity Verlet / particle leapfrog",
                  "ja": "速度Verlet／粒子leapfrog法"
                },
                "note": {
                  "en": "Position-only kick-half/drift/kick-half; separate bracketed Kepler root and analytic velocities. Original central-force KDK Verlet. Fixed, replayed and regenerated schedules are distinct. Positive radial crossings of cubic Hermite trajectories are localized by brentq.",
                  "ja": "位置のみの力でkick半分→drift→kick半分。独立のbracketed Kepler rootと解析速度を使用。 独自の中心力KDK Verlet。固定・保存刻み再生・再生成刻みを区別し、cubic Hermite軌道の正の動径速度での交差をbrentqで局在化。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja"
                }
              },
              {
                "context_problem_id": "gravity-plummer-short",
                "id": "verlet",
                "name": {
                  "en": "Velocity Verlet / particle leapfrog",
                  "ja": "速度Verlet／粒子leapfrog法"
                },
                "note": {
                  "en": "Direct KDK20/40/80steps; finest-dt full second-moment BHtheta0/.35/.6; qualify independent scalar-pair DOP853 at two tolerances.",
                  "ja": "直接KDK20/40/80steps、最細でtheta0/.35/.6のfull second-moment BH。独立scalar対力+DOP853を2許容値で資格確認。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja"
                }
              },
              {
                "context_problem_id": "gravity-plummer-short",
                "id": "barnes-hut",
                "name": {
                  "en": "Barnes–Hut octree",
                  "ja": "Barnes–Hut八分木"
                },
                "note": {
                  "en": "Direct KDK20/40/80steps; finest-dt full second-moment BHtheta0/.35/.6; qualify independent scalar-pair DOP853 at two tolerances.",
                  "ja": "直接KDK20/40/80steps、最細でtheta0/.35/.6のfull second-moment BH。独立scalar対力+DOP853を2許容値で資格確認。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=ja"
                }
              },
              {
                "id": "verlet",
                "name": {
                  "en": "Velocity Verlet / particle leapfrog",
                  "ja": "速度Verlet／粒子leapfrog法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja"
                }
              },
              {
                "id": "barnes-hut",
                "name": {
                  "en": "Barnes–Hut octree",
                  "ja": "Barnes–Hut八分木"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-gravity-kepler",
                "name": {
                  "en": "Unsoftened Kepler two-body time error — references and comparison conditions",
                  "ja": "無軟化Kepler二体の時間誤差：参照・比較条件"
                },
                "note": {
                  "en": "Time refinement/phase, synchronized all-step energy,P/L/COM,independent pair force and root residuals. An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects.",
                  "ja": "位相/時間次数、全同期stepエネルギー、P/L/COM、独立pair力とroot残差。 独立のKepler方程式brentq／二分法解析族、92主判定。全状態誤差とエネルギー・角運動量、8回以上の近日点、有限窓の順序と反転誤差を検査。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "gravity-kepler",
                "id": "gravity-kepler",
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "note": {
                  "en": "Analytic reference G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. One orbit at fixed eccentricity only; softened binaries and long-time behavior are outside this exact reference.",
                  "ja": "解析解 G=M=a1,e.4,masses.6/.4、epsilon0、128/256/512steps、初期COM/P0。 位相/時間次数、全同期stepエネルギー、P/L/COM、独立pair力とroot残差。 1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。 1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gravity-kepler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gravity-kepler-ja"
                }
              },
              {
                "context_problem_id": "gravity-kepler",
                "id": "kepler-eccentricity",
                "name": {
                  "en": "Kepler eccentricity and time-step controls",
                  "ja": "離心率を変えたKepler軌道と時間刻み"
                },
                "note": {
                  "en": "Semi-analytic reference a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration.",
                  "ja": "半解析解 a=μ=換算質量=1、軟化なし。1周期は512/1024/2048刻み、10周期は基準2048刻み/周期。変動刻みh=h0|q|を現在状態から定め、最後だけ物理終端へ短縮。 保存量の小さい誤差から位相精度を推論しません。変動刻み写像の正準symplectic defectは測定せず、固定hの性質をそのまま移しません。初期解像度R1は数値実行前の漸近解析でR2へ改訂。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-kepler-eccentricity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-kepler-eccentricity-ja"
                }
              },
              {
                "id": "problem-gravity-plummer-short",
                "name": {
                  "en": "Short-time32body dynamics from a cold Plummer-density sample — references and comparison conditions",
                  "ja": "冷たいPlummer密度由来32粒子の短時間力学：参照・比較条件"
                },
                "note": {
                  "en": "Nonzero fixed scales,same-position force comparison,synchronizedE/P/L/COM,theta0 control and asymmetric static probe.",
                  "ja": "非零の固定尺度、同一座標上の力、同期E/P/L/COM、theta0対照、非対称静的probe。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-plummer-short/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-plummer-short/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "gravity-plummer-short",
                "id": "gravity-plummer-short",
                "name": {
                  "en": "Short-time32body dynamics from a cold Plummer-density sample",
                  "ja": "冷たいPlummer密度由来32粒子の短時間力学"
                },
                "note": {
                  "en": "Finite-grid numerical reference Fixed32equal masses,antipodal truncatedr3 density-derived positions,zero velocity,epsilon.05,T.2; density scalea1 differs from pair softening. Cold finite-N initial value,not an equilibrium Plummer DF or exact continuum orbit. No general BH reciprocity/global symplecticity claim.",
                  "ja": "有限格子の数値参照 固定32等質量・切断r3の密度由来反対称座標、初速0、epsilon.05、T.2。密度尺度a1とは別。 非零の固定尺度、同一座標上の力、同期E/P/L/COM、theta0対照、非対称静的probe。 冷たい有限N初期値で平衡Plummer分布/連続球厳密軌道ではありません。BHの一般相反性・大域symplectic性は主張しません。 冷たい有限N初期値で平衡Plummer分布/連続球厳密軌道ではありません。BHの一般相反性・大域symplectic性は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gravity-plummer-short-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gravity-plummer-short-ja"
                }
              },
              {
                "id": "gravity-kepler",
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "note": {
                  "en": "Analytic reference G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0.",
                  "ja": "解析解 G=M=a1,e.4,masses.6/.4、epsilon0、128/256/512steps、初期COM/P0。 位相/時間次数、全同期stepエネルギー、P/L/COM、独立pair力とroot残差。 1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gravity-kepler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gravity-kepler-ja"
                }
              },
              {
                "id": "gravity-plummer-short",
                "name": {
                  "en": "Short-time32body dynamics from a cold Plummer-density sample",
                  "ja": "冷たいPlummer密度由来32粒子の短時間力学"
                },
                "note": {
                  "en": "Finite-grid numerical reference Fixed32equal masses,antipodal truncatedr3 density-derived positions,zero velocity,epsilon.05,T.2; density scalea1 differs from pair softening.",
                  "ja": "有限格子の数値参照 固定32等質量・切断r3の密度由来反対称座標、初速0、epsilon.05、T.2。密度尺度a1とは別。 非零の固定尺度、同一座標上の力、同期E/P/L/COM、theta0対照、非対称静的probe。 冷たい有限N初期値で平衡Plummer分布/連続球厳密軌道ではありません。BHの一般相反性・大域symplectic性は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gravity-plummer-short-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gravity-plummer-short-ja"
                }
              },
              {
                "id": "validation-gravity-kepler",
                "name": {
                  "en": "Unsoftened Kepler two-body time error — references and checks",
                  "ja": "無軟化Kepler二体の時間誤差：参照・検証"
                },
                "note": {
                  "en": "Time refinement/phase, synchronized all-step energy,P/L/COM,independent pair force and root residuals.",
                  "ja": "位相/時間次数、全同期stepエネルギー、P/L/COM、独立pair力とroot残差。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=en#gravity-kepler-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=ja#gravity-kepler-ja-validation"
                }
              },
              {
                "context_execution_id": "gravity-kepler",
                "id": "gravity-kepler",
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "note": {
                  "en": "Analytic reference G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. One orbit at fixed eccentricity only; softened binaries and long-time behavior are outside this exact reference.",
                  "ja": "解析解 G=M=a1,e.4,masses.6/.4、epsilon0、128/256/512steps、初期COM/P0。 位相/時間次数、全同期stepエネルギー、P/L/COM、独立pair力とroot残差。 1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。 1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gravity-kepler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gravity-kepler-ja"
                }
              },
              {
                "context_execution_id": "gravity-kepler",
                "id": "kepler-eccentricity",
                "name": {
                  "en": "Kepler eccentricity and time-step controls",
                  "ja": "離心率を変えたKepler軌道と時間刻み"
                },
                "note": {
                  "en": "Semi-analytic reference a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration.",
                  "ja": "半解析解 a=μ=換算質量=1、軟化なし。1周期は512/1024/2048刻み、10周期は基準2048刻み/周期。変動刻みh=h0|q|を現在状態から定め、最後だけ物理終端へ短縮。 保存量の小さい誤差から位相精度を推論しません。変動刻み写像の正準symplectic defectは測定せず、固定hの性質をそのまま移しません。初期解像度R1は数値実行前の漸近解析でR2へ改訂。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-kepler-eccentricity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-kepler-eccentricity-ja"
                }
              },
              {
                "id": "validation-gravity-plummer-short",
                "name": {
                  "en": "Short-time32body dynamics from a cold Plummer-density sample — references and checks",
                  "ja": "冷たいPlummer密度由来32粒子の短時間力学：参照・検証"
                },
                "note": {
                  "en": "Nonzero fixed scales,same-position force comparison,synchronizedE/P/L/COM,theta0 control and asymmetric static probe.",
                  "ja": "非零の固定尺度、同一座標上の力、同期E/P/L/COM、theta0対照、非対称静的probe。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=en#gravity-plummer-short-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=ja#gravity-plummer-short-ja-validation"
                }
              },
              {
                "context_execution_id": "gravity-plummer-short",
                "id": "gravity-plummer-short",
                "name": {
                  "en": "Short-time32body dynamics from a cold Plummer-density sample",
                  "ja": "冷たいPlummer密度由来32粒子の短時間力学"
                },
                "note": {
                  "en": "Finite-grid numerical reference Fixed32equal masses,antipodal truncatedr3 density-derived positions,zero velocity,epsilon.05,T.2; density scalea1 differs from pair softening. Cold finite-N initial value,not an equilibrium Plummer DF or exact continuum orbit. No general BH reciprocity/global symplecticity claim.",
                  "ja": "有限格子の数値参照 固定32等質量・切断r3の密度由来反対称座標、初速0、epsilon.05、T.2。密度尺度a1とは別。 非零の固定尺度、同一座標上の力、同期E/P/L/COM、theta0対照、非対称静的probe。 冷たい有限N初期値で平衡Plummer分布/連続球厳密軌道ではありません。BHの一般相反性・大域symplectic性は主張しません。 冷たい有限N初期値で平衡Plummer分布/連続球厳密軌道ではありません。BHの一般相反性・大域symplectic性は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gravity-plummer-short-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gravity-plummer-short-ja"
                }
              }
            ]
          },
          "id": "validation-gravity-dynamics",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Distinguish exact Kepler trajectories from short-time finite-particle references using the identical softened ODE.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 厳密なKepler軌道と、同じ軟化核を使う短時間の有限粒子ODE参照を区別します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-gravity-dynamics/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-gravity-dynamics/"
        },
        "title": {
          "en": "Gravitational trajectories: Kepler and softened finite particles",
          "ja": "重力軌道：Keplerと軟化有限粒子"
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
        "pointer": "/chapters/validation-gravity-dynamics",
        "record_sha256": "62078938994b97190de4dca856d5eda9c5e0c08ad98d8a53f23651b2b7ca664d",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-gravity-dynamics/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-gravity-dynamics/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Gravitational trajectories: Kepler and softened finite particles\". Linked methods: Velocity Verlet / particle leapfrog; Velocity Verlet / particle leapfrog; Barnes–Hut octree; Velocity Verlet / particle leapfrog; Barnes–Hut octree. Scope of linked resources: Position-only kick-half/drift/kick-half; separate bracketed Kepler root and analytic velocities. Original central-force KDK Verlet. Fixed, replayed and regenerated schedules are distinct. Positive radial crossings of cubic Hermite trajectories are localized by brentq. Linked equations: Gravitational particle model; Kepler two-body problem; Hamiltonian systems and oscillators; Gravitational particle model; This execution’s formulation and conditions; Gravitational particle model; This execution’s formulation and conditions. Scope of linked resources: Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution. G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. Linked references: Unsoftened Kepler two-body time error — references and comparison conditions; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample — references and comparison conditions; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error — references and checks; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample — references and checks; Short-time32body dynamics from a cold Plummer-density sample. Scope of linked resources: Time refinement/phase, synchronized all-step energy,P/L/COM,independent pair force and root residuals. An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects. Scope of linked resources: Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation. Linked figures: Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Gravitational trajectories: Kepler and softened finite particles",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-gravity-dynamics"
    },
    "coverage": "Resource metadata for chapter validation-gravity-dynamics. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_gravity_dynamics.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-gravity-dynamics-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Gravitational trajectories: Kepler and softened finite particles\". Linked methods: Velocity Verlet / particle leapfrog; Velocity Verlet / particle leapfrog; Barnes–Hut octree; Velocity Verlet / particle leapfrog; Barnes–Hut octree. Scope of linked resources: Position-only kick-half/drift/kick-half; separate bracketed Kepler root and analytic velocities. Original central-force KDK Verlet. Fixed, replayed and regenerated schedules are distinct. Positive radial crossings of cubic Hermite trajectories are localized by brentq. Linked equations: Gravitational particle model; Kepler two-body problem; Hamiltonian systems and oscillators; Gravitational particle model; This execution’s formulation and conditions; Gravitational particle model; This execution’s formulation and conditions. Scope of linked resources: Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution. G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. Linked references: Unsoftened Kepler two-body time error — references and comparison conditions; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample — references and comparison conditions; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error — references and checks; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample — references and checks; Short-time32body dynamics from a cold Plummer-density sample. Scope of linked resources: Time refinement/phase, synchronized all-step energy,P/L/COM,independent pair force and root residuals. An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects. Scope of linked resources: Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation. Linked figures: Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-gravity-dynamics",
          "重力軌道：Keplerと軟化有限粒子",
          "Gravitational trajectories: Kepler and softened finite particles",
          "nma-chapter-validation-gravity-dynamics"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Gravitational trajectories: Kepler and softened finite particles",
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
  "id": "nma-chapter-validation-gravity-dynamics",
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
    "validation-gravity-dynamics",
    "重力軌道：Keplerと軟化有限粒子",
    "Gravitational trajectories: Kepler and softened finite particles",
    "nma-chapter-validation-gravity-dynamics"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Gravitational trajectories: Kepler and softened finite particles",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-gravity-dynamics",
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

# Gravitational trajectories: Kepler and softened finite particles

NaN metadata entry for the chapter "Gravitational trajectories: Kepler and softened finite particles". Linked methods: Velocity Verlet / particle leapfrog; Velocity Verlet / particle leapfrog; Barnes–Hut octree; Velocity Verlet / particle leapfrog; Barnes–Hut octree. Scope of linked resources: Position-only kick-half/drift/kick-half; separate bracketed Kepler root and analytic velocities. Original central-force KDK Verlet. Fixed, replayed and regenerated schedules are distinct. Positive radial crossings of cubic Hermite trajectories are localized by brentq. Linked equations: Gravitational particle model; Kepler two-body problem; Hamiltonian systems and oscillators; Gravitational particle model; This execution’s formulation and conditions; Gravitational particle model; This execution’s formulation and conditions. Scope of linked resources: Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution. G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. Linked references: Unsoftened Kepler two-body time error — references and comparison conditions; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample — references and comparison conditions; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error — references and checks; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample — references and checks; Short-time32body dynamics from a cold Plummer-density sample. Scope of linked resources: Time refinement/phase, synchronized all-step energy,P/L/COM,independent pair force and root residuals. An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects. Scope of linked resources: Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation. Linked figures: Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample; Unsoftened Kepler two-body time error; Short-time32body dynamics from a cold Plummer-density sample. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-gravity-dynamics
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-gravity-dynamics
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

重力軌道：Keplerと軟化有限粒子



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
