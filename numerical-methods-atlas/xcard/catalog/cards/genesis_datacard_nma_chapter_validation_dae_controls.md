---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"DAE initialization, conservation and constraint drift\". Linked methods: Differential-algebraic equations / DAE; Backward Euler; Armijo-damped Newton; Differential-algebraic equations / DAE; Classical RK4; SHAKE constrained integration; RATTLE constrained integration; Differential-algebraic equations / DAE; Backward Euler; Armijo-damped Newton; Classical RK4. Scope of linked resources: Use coupled Newton with an Armijo search in the same scaled norm, retaining rather than repairing a singular initial guess. Linked equations: Semi-explicit index-one DAE; Constrained planar pendulum; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Semi-explicit index-one DAE; This execution’s formulation and conditions; Robertson chemical kinetics; This execution’s formulation and conditions; Constrained planar pendulum; Hamiltonian systems and oscillators. Scope of linked resources: Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver. Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm. Linked references: Consistent initialization and discrete residuals for an index-one DAE — references and comparison conditions; Consistent initialization and discrete residuals for an index-one DAE; Constrained planar pendulum — references and comparison conditions; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum; Consistent initialization and discrete residuals for an index-one DAE — references and checks; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values — references and checks; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum — references and checks; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Robertson kinetics: ODE and conservation DAE — references and comparison conditions; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values. Scope of linked resources: Compare independent Decimal manufactured states, three discrete roots and three fixed grids, checking first-order error and the algebraic constraint. Linked code: Consistent initialization and discrete residuals for an index-one DAE; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Robertson conservation DAE and stored official IDA values. Scope of linked resources: Separate initialization, backward-Euler error and residuals on a known positive index-one DAE branch. Linked figures: Consistent initialization and discrete residuals for an index-one DAE; Constrained planar pendulum; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum; Robertson kinetics: ODE and conservation DAE. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-dae-controls",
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
      "en": "DAE initialization, conservation and constraint drift",
      "ja": "DAEの初期化・保存則・拘束ドリフト"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-dae-controls. See the original record for evidence and limitations."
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
        "id": "validation-dae-controls",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "index1-dae-consistent-initialization",
                "method_ids": [
                  "dae",
                  "backward-euler",
                  "newton"
                ],
                "name": {
                  "en": "Consistent initialization and discrete residuals for an index-one DAE",
                  "ja": "index-1 DAEの整合初期化と離散残差"
                },
                "note": {
                  "en": "Separate initialization, backward-Euler error and residuals on a known positive index-one DAE branch.",
                  "ja": "既知の正枝を持つindex-1 DAEで初期化と後退Eulerの誤差・残差を分離します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "high-index-pendulum",
                "method_ids": [
                  "dae",
                  "rk4"
                ],
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
                },
                "note": {
                  "en": "Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts.",
                  "ja": "位置拘束の指数3系から明示ODEを導き、整合・非整合初期値の拘束ドリフトと安定化を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "shake-rattle-pendulum",
                "method_ids": [
                  "shake",
                  "rattle"
                ],
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い"
                },
                "note": {
                  "en": "Ten fixed pendulum evolutions distinguish position constraints, full-time tangent momentum and interior centered momentum.",
                  "ja": "単振り子の10固定軌道で、位置拘束、全時刻の接線運動量と内部点の中心化運動量を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "robertson-conservation-dae",
                "method_ids": [
                  "dae",
                  "backward-euler",
                  "newton"
                ],
                "name": {
                  "en": "Robertson conservation DAE and stored official IDA values",
                  "ja": "Robertson保存制約DAEと公式IDA保存値"
                },
                "note": {
                  "en": "Compare the Robertson conservation DAE and full ODE on the same fixed time grids, with a separate check of stored official IDA values. The first retained run missed four original time-accuracy and refinement goals.",
                  "ja": "Robertsonの保存制約DAEと全ODEを同じ固定時間格子で比較し、公式IDA保存値を別に照合します。 初回は元の時間精度・細分化目標4件が未達でした。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "index1-dae-consistent-initialization",
                "id": "index-one-dae",
                "name": {
                  "en": "Semi-explicit index-one DAE",
                  "ja": "半陽的index-1 DAE"
                },
                "note": {
                  "en": "Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver. Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm.",
                  "ja": "整合初期化と微分・代数残差を扱う小規模な固定例です。一般DAEソルバーの完成を意味しません。 無次元・正枝。微分行と代数行の尺度はそれぞれ1で、最大ノルムを用います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#index-one-dae-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#index-one-dae-ja"
                }
              },
              {
                "context_problem_id": "high-index-pendulum",
                "id": "constrained-pendulum",
                "name": {
                  "en": "Constrained planar pendulum",
                  "ja": "拘束付き平面振り子"
                },
                "note": {
                  "en": "Distinguish the original position-constrained DAE, an underlying ODE based on differentiated constraints, and the SHAKE/RATTLE discrete maps. m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity. L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion.",
                  "ja": "元の位置拘束DAE、微分した拘束に基づくODE、SHAKE/RATTLEの離散写像を区別します。 m=L=g=1、初期角0.7、初期角速度0。非整合制御では半径方向速度を明示的に加えます。 L=m=g=1、初期角0.7、初期角速度0。C=(q·q−1)/2、T=100、h=0.04/0.02/0.01。拘束目標1e−13と粗格子の1e−10比較を固定。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#constrained-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#constrained-pendulum-ja"
                }
              },
              {
                "context_problem_id": "high-index-pendulum",
                "id": "hamiltonian",
                "name": {
                  "en": "Hamiltonian systems and oscillators",
                  "ja": "Hamilton系・振動子"
                },
                "note": {
                  "en": "Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity. L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion.",
                  "ja": "正準方程式と分離可能なHamiltonianの代表形。調和・4次ポテンシャルの振動子で、エネルギー誤差とシンプレクティック性を比べます。 m=L=g=1、初期角0.7、初期角速度0。非整合制御では半径方向速度を明示的に加えます。 L=m=g=1、初期角0.7、初期角速度0。C=(q·q−1)/2、T=100、h=0.04/0.02/0.01。拘束目標1e−13と粗格子の1e−10比較を固定。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hamiltonian-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hamiltonian-ja"
                }
              },
              {
                "id": "formulation-index1-dae-consistent-initialization",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use coupled Newton with an Armijo search in the same scaled norm, retaining rather than repairing a singular initial guess.",
                  "ja": "連立Newtonと同じ尺度のArmijo線探索を用い、特異な初期推測は修復せず記録します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=en#index1-dae-consistent-initialization-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=ja#index1-dae-consistent-initialization-ja-algorithm"
                }
              },
              {
                "id": "index-one-dae",
                "name": {
                  "en": "Semi-explicit index-one DAE",
                  "ja": "半陽的index-1 DAE"
                },
                "note": {
                  "en": "Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver.",
                  "ja": "整合初期化と微分・代数残差を扱う小規模な固定例です。一般DAEソルバーの完成を意味しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#index-one-dae-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#index-one-dae-ja"
                }
              },
              {
                "id": "formulation-robertson-conservation-dae",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use fixed BE/Newton with analytic Jacobians and no mass projection or concentration clipping.",
                  "ja": "解析Jacobian付き固定BE/Newtonを使い、質量の投影・濃度クリップはしません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=en#robertson-conservation-dae-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=ja#robertson-conservation-dae-ja-algorithm"
                }
              },
              {
                "id": "robertson-kinetics",
                "name": {
                  "en": "Robertson chemical kinetics",
                  "ja": "Robertson反応系"
                },
                "note": {
                  "en": "Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation.",
                  "ja": "3成分の硬い反応ODEと、保存則を代数式に置き換えたindex-1 DAEを区別して比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#robertson-kinetics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#robertson-kinetics-ja"
                }
              },
              {
                "id": "formulation-high-index-pendulum",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Advance the index-reduced ODE and a critical constraint-error extension with fixed RK4, integrating constraint work at the same stages.",
                  "ja": "指数低減ODEと臨界拘束誤差拡張を固定RK4で積分し、拘束仕事も同じ段で積分します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=en#high-index-pendulum-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=ja#high-index-pendulum-ja-algorithm"
                }
              },
              {
                "id": "constrained-pendulum",
                "name": {
                  "en": "Constrained planar pendulum",
                  "ja": "拘束付き平面振り子"
                },
                "note": {
                  "en": "Distinguish the original position-constrained DAE, an underlying ODE based on differentiated constraints, and the SHAKE/RATTLE discrete maps.",
                  "ja": "元の位置拘束DAE、微分した拘束に基づくODE、SHAKE/RATTLEの離散写像を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#constrained-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#constrained-pendulum-ja"
                }
              },
              {
                "id": "hamiltonian",
                "name": {
                  "en": "Hamiltonian systems and oscillators",
                  "ja": "Hamilton系・振動子"
                },
                "note": {
                  "en": "Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity.",
                  "ja": "正準方程式と分離可能なHamiltonianの代表形。調和・4次ポテンシャルの振動子で、エネルギー誤差とシンプレクティック性を比べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hamiltonian-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hamiltonian-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "index1-dae-consistent-initialization",
                "image": {
                  "caption": {
                    "en": "Separate initialization, backward-Euler error and residuals on a known positive index-one DAE branch. Drawn from saved arrays. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                    "ja": "既知の正枝を持つindex-1 DAEで初期化と後退Eulerの誤差・残差を分離します。 保存配列から作図。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
                  },
                  "height": 424,
                  "sha256": "a29de45d4d64534b80d906f4bf8eff1f8966e27d964addf5d58ffd2f8c3c175d",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization-preview.png",
                  "width": 1090
                },
                "name": {
                  "en": "Consistent initialization and discrete residuals for an index-one DAE",
                  "ja": "index-1 DAEの整合初期化と離散残差"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/index1-dae-consistent-initialization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/index1-dae-consistent-initialization/?lang=ja"
                }
              },
              {
                "id": "high-index-pendulum",
                "image": {
                  "caption": {
                    "en": "Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts. Drawn from saved arrays. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                    "ja": "位置拘束の指数3系から明示ODEを導き、整合・非整合初期値の拘束ドリフトと安定化を比較します。 保存配列から作図。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
                  },
                  "height": 424,
                  "sha256": "5c9e7d6c1ffbdaac74b1ffd39702ac14caa6e17bf75d338359671bc5594a91a8",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum-preview.png",
                  "width": 1090
                },
                "name": {
                  "en": "Constrained planar pendulum",
                  "ja": "拘束付き振り子"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=ja"
                }
              },
              {
                "id": "index1-dae-consistent-initialization",
                "image": {
                  "caption": {
                    "en": "Consistent initialization and discrete residuals for an index-one DAE: saved validation figure for this execution.",
                    "ja": "index-1 DAEの整合初期化と離散残差：この実行例の保存済み検証図。"
                  },
                  "height": 636,
                  "kind": "case-validation",
                  "sha256": "85ceac38e47526e37f66ad9295168ab2d4a5e518c9bbbfea90d0456c5cc38495",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization.png",
                  "width": 1635
                },
                "name": {
                  "en": "Consistent initialization and discrete residuals for an index-one DAE",
                  "ja": "index-1 DAEの整合初期化と離散残差"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "index1-dae-consistent-initialization",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization.png"
                }
              },
              {
                "id": "robertson-conservation-dae",
                "image": {
                  "caption": {
                    "en": "Robertson conservation DAE and stored official IDA values: saved validation figure for this execution.",
                    "ja": "Robertson保存制約DAEと公式IDA保存値：この実行例の保存済み検証図。"
                  },
                  "height": 596,
                  "kind": "case-validation",
                  "sha256": "79352aac7310de162443e3692f9fc32898ce8c3f73bb0d6088ae40aead2e1236",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/robertson-conservation-dae.png",
                  "width": 1770
                },
                "name": {
                  "en": "Robertson conservation DAE and stored official IDA values",
                  "ja": "Robertson保存制約DAEと公式IDA保存値"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "robertson-stiff-kinetics",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/robertson-conservation-dae.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/robertson-conservation-dae.png"
                }
              },
              {
                "id": "high-index-pendulum",
                "image": {
                  "caption": {
                    "en": "Index reduction, constraint drift and explicit stabilization for a pendulum: saved validation figure for this execution.",
                    "ja": "振り子の指数低減・拘束ドリフト・明示安定化：この実行例の保存済み検証図。"
                  },
                  "height": 636,
                  "kind": "case-validation",
                  "sha256": "2c9ab9c83084ab5d2edae4672b52a53a8a36c027b4977e33815b8ce335e7825d",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum.png",
                  "width": 1635
                },
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "high-index-pendulum",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum.png"
                }
              },
              {
                "context_chapter_id": "validation-dae-controls",
                "id": "robertson-stiff-kinetics",
                "image": {
                  "caption": {
                    "en": "Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references. This preview reads saved numerical fields and references only. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                    "ja": "短い固定区間でBDF2・SDIRK2・倍分割適応法を、資格済みRadau/BDF参照と比較します。 保存済みの数値場と参照を用いた図です。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
                  },
                  "height": 564,
                  "sha256": "2bae45f251405e4aeb534a7bbc9bc52175dc62a9bf33d48e49a8a3a2105cab2a",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics-preview.png",
                  "width": 1377
                },
                "name": {
                  "en": "Robertson kinetics: ODE and conservation DAE",
                  "ja": "Robertson反応系：ODEと保存則DAE"
                },
                "note": {
                  "en": "Compare consistent initialization, an index-one conservation DAE, and an underlying ODE for an index-three pendulum. Comparisons with stored official IDA output are distinguished from newly executed independent ODE references. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "整合初期化、index-1保存則DAE、index-3振り子の微分拘束に基づくODEを比較します。保存された公式IDA出力との比較と、新たに実行した独立ODE参照を区別します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "index1-dae-consistent-initialization",
                "id": "dae",
                "name": {
                  "en": "Differential-algebraic equations / DAE",
                  "ja": "微分代数方程式（DAE）"
                },
                "note": {
                  "en": "Use coupled Newton with an Armijo search in the same scaled norm, retaining rather than repairing a singular initial guess.",
                  "ja": "連立Newtonと同じ尺度のArmijo線探索を用い、特異な初期推測は修復せず記録します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=ja"
                }
              },
              {
                "context_problem_id": "index1-dae-consistent-initialization",
                "id": "backward-euler",
                "name": {
                  "en": "Backward Euler",
                  "ja": "後退Euler法"
                },
                "note": {
                  "en": "Use coupled Newton with an Armijo search in the same scaled norm, retaining rather than repairing a singular initial guess.",
                  "ja": "連立Newtonと同じ尺度のArmijo線探索を用い、特異な初期推測は修復せず記録します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja"
                }
              },
              {
                "context_problem_id": "index1-dae-consistent-initialization",
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "note": {
                  "en": "Use coupled Newton with an Armijo search in the same scaled norm, retaining rather than repairing a singular initial guess.",
                  "ja": "連立Newtonと同じ尺度のArmijo線探索を用い、特異な初期推測は修復せず記録します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "context_problem_id": "high-index-pendulum",
                "id": "dae",
                "name": {
                  "en": "Differential-algebraic equations / DAE",
                  "ja": "微分代数方程式（DAE）"
                },
                "note": {
                  "en": "Advance the index-reduced ODE and a critical constraint-error extension with fixed RK4, integrating constraint work at the same stages. Original scalar Newton position constraints, RATTLE final tangent impulses and SHAKE position pairs. SHAKE momentum is centered only at interior nodes; endpoint momenta are absent. SHAKE solves columns are eta, eta/h^2, position residual and Newton updates. Column1 uses the uniform recurrence normalization eta/h^2. For the first constrained half-step startup, the physical multiplier is 2*eta/h^2; later full position-Verlet steps use eta/h^2. Reverse-pair steps all use the later recurrence convention. RATTLE has its separate five-column normalization. No scientific gate or plot uses SHAKE column1.",
                  "ja": "指数低減ODEと臨界拘束誤差拡張を固定RK4で積分し、拘束仕事も同じ段で積分します。 独自のスカラーNewton位置拘束、RATTLE終端接線impulse、SHAKE位置対。SHAKEの運動量は内部点だけで中心化し、端点を作りません。 SHAKEのsolves列はeta、eta/h^2、位置残差、Newton更新数です。列1は一律にeta/h^2ですが、初回半刻みの物理乗数は2eta/h^2、以後の位置Verletではeta/h^2です。逆位置対はすべて後者です。判定と図はこの列1を使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=ja"
                }
              },
              {
                "context_problem_id": "high-index-pendulum",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Advance the index-reduced ODE and a critical constraint-error extension with fixed RK4, integrating constraint work at the same stages. Original scalar Newton position constraints, RATTLE final tangent impulses and SHAKE position pairs. SHAKE momentum is centered only at interior nodes; endpoint momenta are absent. SHAKE solves columns are eta, eta/h^2, position residual and Newton updates. Column1 uses the uniform recurrence normalization eta/h^2. For the first constrained half-step startup, the physical multiplier is 2*eta/h^2; later full position-Verlet steps use eta/h^2. Reverse-pair steps all use the later recurrence convention. RATTLE has its separate five-column normalization. No scientific gate or plot uses SHAKE column1.",
                  "ja": "指数低減ODEと臨界拘束誤差拡張を固定RK4で積分し、拘束仕事も同じ段で積分します。 独自のスカラーNewton位置拘束、RATTLE終端接線impulse、SHAKE位置対。SHAKEの運動量は内部点だけで中心化し、端点を作りません。 SHAKEのsolves列はeta、eta/h^2、位置残差、Newton更新数です。列1は一律にeta/h^2ですが、初回半刻みの物理乗数は2eta/h^2、以後の位置Verletではeta/h^2です。逆位置対はすべて後者です。判定と図はこの列1を使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "context_problem_id": "high-index-pendulum",
                "id": "shake",
                "name": {
                  "en": "SHAKE constrained integration",
                  "ja": "SHAKE拘束積分"
                },
                "note": {
                  "en": "Advance the index-reduced ODE and a critical constraint-error extension with fixed RK4, integrating constraint work at the same stages. Original scalar Newton position constraints, RATTLE final tangent impulses and SHAKE position pairs. SHAKE momentum is centered only at interior nodes; endpoint momenta are absent. SHAKE solves columns are eta, eta/h^2, position residual and Newton updates. Column1 uses the uniform recurrence normalization eta/h^2. For the first constrained half-step startup, the physical multiplier is 2*eta/h^2; later full position-Verlet steps use eta/h^2. Reverse-pair steps all use the later recurrence convention. RATTLE has its separate five-column normalization. No scientific gate or plot uses SHAKE column1.",
                  "ja": "指数低減ODEと臨界拘束誤差拡張を固定RK4で積分し、拘束仕事も同じ段で積分します。 独自のスカラーNewton位置拘束、RATTLE終端接線impulse、SHAKE位置対。SHAKEの運動量は内部点だけで中心化し、端点を作りません。 SHAKEのsolves列はeta、eta/h^2、位置残差、Newton更新数です。列1は一律にeta/h^2ですが、初回半刻みの物理乗数は2eta/h^2、以後の位置Verletではeta/h^2です。逆位置対はすべて後者です。判定と図はこの列1を使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/shake/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/shake/?lang=ja"
                }
              },
              {
                "context_problem_id": "high-index-pendulum",
                "id": "rattle",
                "name": {
                  "en": "RATTLE constrained integration",
                  "ja": "RATTLE拘束積分"
                },
                "note": {
                  "en": "Advance the index-reduced ODE and a critical constraint-error extension with fixed RK4, integrating constraint work at the same stages. Original scalar Newton position constraints, RATTLE final tangent impulses and SHAKE position pairs. SHAKE momentum is centered only at interior nodes; endpoint momenta are absent. SHAKE solves columns are eta, eta/h^2, position residual and Newton updates. Column1 uses the uniform recurrence normalization eta/h^2. For the first constrained half-step startup, the physical multiplier is 2*eta/h^2; later full position-Verlet steps use eta/h^2. Reverse-pair steps all use the later recurrence convention. RATTLE has its separate five-column normalization. No scientific gate or plot uses SHAKE column1.",
                  "ja": "指数低減ODEと臨界拘束誤差拡張を固定RK4で積分し、拘束仕事も同じ段で積分します。 独自のスカラーNewton位置拘束、RATTLE終端接線impulse、SHAKE位置対。SHAKEの運動量は内部点だけで中心化し、端点を作りません。 SHAKEのsolves列はeta、eta/h^2、位置残差、Newton更新数です。列1は一律にeta/h^2ですが、初回半刻みの物理乗数は2eta/h^2、以後の位置Verletではeta/h^2です。逆位置対はすべて後者です。判定と図はこの列1を使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rattle/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rattle/?lang=ja"
                }
              },
              {
                "id": "dae",
                "name": {
                  "en": "Differential-algebraic equations / DAE",
                  "ja": "微分代数方程式（DAE）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=ja"
                }
              },
              {
                "id": "backward-euler",
                "name": {
                  "en": "Backward Euler",
                  "ja": "後退Euler法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja"
                }
              },
              {
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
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
              }
            ],
            "references": [
              {
                "id": "problem-index1-dae-consistent-initialization",
                "name": {
                  "en": "Consistent initialization and discrete residuals for an index-one DAE — references and comparison conditions",
                  "ja": "index-1 DAEの整合初期化と離散残差：参照・比較条件"
                },
                "note": {
                  "en": "Compare independent Decimal manufactured states, three discrete roots and three fixed grids, checking first-order error and the algebraic constraint.",
                  "ja": "独立Decimal製造解・3つの離散根と3固定格子を比較し、一次誤差と代数拘束を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/index1-dae-consistent-initialization/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/index1-dae-consistent-initialization/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "index1-dae-consistent-initialization",
                "id": "index1-dae-consistent-initialization",
                "name": {
                  "en": "Consistent initialization and discrete residuals for an index-one DAE",
                  "ja": "index-1 DAEの整合初期化と離散残差"
                },
                "note": {
                  "en": "Manufactured solution Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm. One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification.",
                  "ja": "製造解 無次元・正枝。微分行と代数行の尺度はそれぞれ1で、最大ノルムを用います。 単一の製造正枝・固定BE計算です。IDA実行や一般DAEソルバーの検証ではありません。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-index1-dae-consistent-initialization-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-index1-dae-consistent-initialization-ja"
                }
              },
              {
                "id": "problem-high-index-pendulum",
                "name": {
                  "en": "Constrained planar pendulum — references and comparison conditions",
                  "ja": "拘束付き振り子：参照・比較条件"
                },
                "note": {
                  "en": "Qualify the Jacobi family against two independent angular ODE runs, then compare states, exact constraint laws and energy/work budgets. A separately qualified Jacobi family and angular DOP853 reference support 74 main decisions. Finite-C centered identities, two-delta reduced-map diagnostics and position-pair versus full-state reversals are distinct.",
                  "ja": "Jacobi解析族と独立角度ODE2計算を資格確認し、場・拘束の厳密法則・エネルギー仕事収支を比較します。 独立Jacobi解析族と角度系DOP853の資格、74主判定。有限Cの中心化恒等式、2段階FDの縮約写像診断、位置対／全状態の逆積分を分離。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "high-index-pendulum",
                "id": "high-index-pendulum",
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
                },
                "note": {
                  "en": "Semi-analytic reference m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
                  "ja": "半解析解 m=L=g=1、初期角0.7、初期角速度0。非整合制御では半径方向速度を明示的に加えます。 投影・正規化・SHAKE/RATTLEなし。一般指数3ソルバーやシンプレクティック性の検証ではありません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-high-index-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-high-index-pendulum-ja"
                }
              },
              {
                "context_problem_id": "high-index-pendulum",
                "id": "shake-rattle-pendulum",
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い"
                },
                "note": {
                  "en": "Semi-analytic reference L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion. Original SHAKE and RATTLE full texts remain unread; selected author lecture notes were inspected. The finite-difference symplectic defect is a local proxy, not a general proof, and centered SHAKE velocity is not assigned RATTLE tangency.",
                  "ja": "半解析解 L=m=g=1、初期角0.7、初期角速度0。C=(q·q−1)/2、T=100、h=0.04/0.02/0.01。拘束目標1e−13と粗格子の1e−10比較を固定。 原著SHAKE/RATTLE本文は未読で、著者講義ノートの選択箇所を確認。有限差分のsymplectic defectは一般証明ではなく、中心化SHAKE速度にRATTLEの接線拘束を要求しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-shake-rattle-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-shake-rattle-pendulum-ja"
                }
              },
              {
                "id": "index1-dae-consistent-initialization",
                "name": {
                  "en": "Consistent initialization and discrete residuals for an index-one DAE",
                  "ja": "index-1 DAEの整合初期化と離散残差"
                },
                "note": {
                  "en": "Manufactured solution Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm.",
                  "ja": "製造解 無次元・正枝。微分行と代数行の尺度はそれぞれ1で、最大ノルムを用います。"
                },
                "reference_kind": "manufactured",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-index1-dae-consistent-initialization-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-index1-dae-consistent-initialization-ja"
                }
              },
              {
                "id": "robertson-conservation-dae",
                "name": {
                  "en": "Robertson conservation DAE and stored official IDA values",
                  "ja": "Robertson保存制約DAEと公式IDA保存値"
                },
                "note": {
                  "en": "Finite-grid numerical reference Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct.",
                  "ja": "有限格子の数値参照 モデル時間0から4。中間種と残差の尺度は1e-4。公式印字値の丸め幅と数値誤差を区別します。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-robertson-conservation-dae-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-robertson-conservation-dae-ja"
                }
              },
              {
                "id": "high-index-pendulum",
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
                },
                "note": {
                  "en": "Semi-analytic reference m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity.",
                  "ja": "半解析解 m=L=g=1、初期角0.7、初期角速度0。非整合制御では半径方向速度を明示的に加えます。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-high-index-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-high-index-pendulum-ja"
                }
              },
              {
                "id": "validation-index1-dae-consistent-initialization",
                "name": {
                  "en": "Consistent initialization and discrete residuals for an index-one DAE — references and checks",
                  "ja": "index-1 DAEの整合初期化と離散残差：参照・検証"
                },
                "note": {
                  "en": "Compare independent Decimal manufactured states, three discrete roots and three fixed grids, checking first-order error and the algebraic constraint.",
                  "ja": "独立Decimal製造解・3つの離散根と3固定格子を比較し、一次誤差と代数拘束を確認します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=en#index1-dae-consistent-initialization-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=ja#index1-dae-consistent-initialization-ja-validation"
                }
              },
              {
                "context_execution_id": "index1-dae-consistent-initialization",
                "id": "index1-dae-consistent-initialization",
                "name": {
                  "en": "Consistent initialization and discrete residuals for an index-one DAE",
                  "ja": "index-1 DAEの整合初期化と離散残差"
                },
                "note": {
                  "en": "Manufactured solution Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm. One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification.",
                  "ja": "製造解 無次元・正枝。微分行と代数行の尺度はそれぞれ1で、最大ノルムを用います。 単一の製造正枝・固定BE計算です。IDA実行や一般DAEソルバーの検証ではありません。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-index1-dae-consistent-initialization-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-index1-dae-consistent-initialization-ja"
                }
              },
              {
                "id": "validation-robertson-conservation-dae",
                "name": {
                  "en": "Robertson conservation DAE and stored official IDA values — references and checks",
                  "ja": "Robertson保存制約DAEと公式IDA保存値：参照・検証"
                },
                "note": {
                  "en": "Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory.",
                  "ja": "元39目標をすべて実測し、精度・細分化4目標の未達を変更せず研究結果として記録します。他35条件と独立参照・保存配列からの判定再計算は必須です。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=en#robertson-conservation-dae-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=ja#robertson-conservation-dae-ja-validation"
                }
              },
              {
                "context_execution_id": "robertson-conservation-dae",
                "id": "robertson-stiff-kinetics",
                "name": {
                  "en": "Robertson kinetics: initial stiffness and actual error",
                  "ja": "Robertson反応系の初期剛性と実誤差"
                },
                "note": {
                  "en": "Finite-grid numerical reference A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound.",
                  "ja": "有限格子の数値参照 無次元3成分、初期値(1,0,0)、T=.4。固定512/1024/2048刻みと2許容誤差の適応法で計8run。 保存/正値性は固定入力の観測で、一般的な保証ではありません。T=.4の短時間・標本時刻での精度であり、長時間化学精度や全時刻誤差上限は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-robertson-stiff-kinetics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-robertson-stiff-kinetics-ja"
                }
              },
              {
                "context_execution_id": "robertson-conservation-dae",
                "id": "robertson-conservation-dae",
                "name": {
                  "en": "Robertson conservation DAE and stored official IDA values",
                  "ja": "Robertson保存制約DAEと公式IDA保存値"
                },
                "note": {
                  "en": "Finite-grid numerical reference Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule.",
                  "ja": "有限格子の数値参照 モデル時間0から4。中間種と残差の尺度は1e-4。公式印字値の丸め幅と数値誤差を区別します。 公式SUNDIALS v7.1.1の2印字行のみ。IDAの新規実行0、長時間の化学精度や一般DAE性能は扱いません。 この固定時間格子の漸近収束や元精度目標の全合格は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-robertson-conservation-dae-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-robertson-conservation-dae-ja"
                }
              },
              {
                "id": "validation-high-index-pendulum",
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum — references and checks",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化：参照・検証"
                },
                "note": {
                  "en": "Qualify the Jacobi family against two independent angular ODE runs, then compare states, exact constraint laws and energy/work budgets.",
                  "ja": "Jacobi解析族と独立角度ODE2計算を資格確認し、場・拘束の厳密法則・エネルギー仕事収支を比較します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=en#high-index-pendulum-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=ja#high-index-pendulum-ja-validation"
                }
              },
              {
                "context_execution_id": "high-index-pendulum",
                "id": "high-index-pendulum",
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
                },
                "note": {
                  "en": "Semi-analytic reference m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
                  "ja": "半解析解 m=L=g=1、初期角0.7、初期角速度0。非整合制御では半径方向速度を明示的に加えます。 投影・正規化・SHAKE/RATTLEなし。一般指数3ソルバーやシンプレクティック性の検証ではありません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-high-index-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-high-index-pendulum-ja"
                }
              },
              {
                "context_execution_id": "high-index-pendulum",
                "id": "shake-rattle-pendulum",
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い"
                },
                "note": {
                  "en": "Semi-analytic reference L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion. Original SHAKE and RATTLE full texts remain unread; selected author lecture notes were inspected. The finite-difference symplectic defect is a local proxy, not a general proof, and centered SHAKE velocity is not assigned RATTLE tangency.",
                  "ja": "半解析解 L=m=g=1、初期角0.7、初期角速度0。C=(q·q−1)/2、T=100、h=0.04/0.02/0.01。拘束目標1e−13と粗格子の1e−10比較を固定。 原著SHAKE/RATTLE本文は未読で、著者講義ノートの選択箇所を確認。有限差分のsymplectic defectは一般証明ではなく、中心化SHAKE速度にRATTLEの接線拘束を要求しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-shake-rattle-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-shake-rattle-pendulum-ja"
                }
              },
              {
                "context_chapter_id": "validation-dae-controls",
                "id": "problem-robertson-stiff-kinetics",
                "name": {
                  "en": "Robertson kinetics: ODE and conservation DAE — references and comparison conditions",
                  "ja": "Robertson反応系：ODEと保存則DAE：参照・比較条件"
                },
                "note": {
                  "en": "Compare consistent initialization, an index-one conservation DAE, and an underlying ODE for an index-three pendulum. Comparisons with stored official IDA output are distinguished from newly executed independent ODE references. Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately. Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory.",
                  "ja": "整合初期化、index-1保存則DAE、index-3振り子の微分拘束に基づくODEを比較します。保存された公式IDA出力との比較と、新たに実行した独立ODE参照を区別します。 22共通時刻の実誤差、全受理時刻の質量/最小値、真の段階残差、実RHS/Jacobian/因子/solve数を別判定します。 元39目標をすべて実測し、精度・細分化4目標の未達を変更せず研究結果として記録します。他35条件と独立参照・保存配列からの判定再計算は必須です。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-dae-controls",
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "robertson-stiff-kinetics",
                "name": {
                  "en": "Robertson kinetics: initial stiffness and actual error",
                  "ja": "Robertson反応系の初期剛性と実誤差"
                },
                "note": {
                  "en": "Compare consistent initialization, an index-one conservation DAE, and an underlying ODE for an index-three pendulum. Comparisons with stored official IDA output are distinguished from newly executed independent ODE references. Finite-grid numerical reference A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound.",
                  "ja": "整合初期化、index-1保存則DAE、index-3振り子の微分拘束に基づくODEを比較します。保存された公式IDA出力との比較と、新たに実行した独立ODE参照を区別します。 有限格子の数値参照 無次元3成分、初期値(1,0,0)、T=.4。固定512/1024/2048刻みと2許容誤差の適応法で計8run。 保存/正値性は固定入力の観測で、一般的な保証ではありません。T=.4の短時間・標本時刻での精度であり、長時間化学精度や全時刻誤差上限は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-robertson-stiff-kinetics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-robertson-stiff-kinetics-ja"
                }
              },
              {
                "context_chapter_id": "validation-dae-controls",
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "robertson-conservation-dae",
                "name": {
                  "en": "Robertson conservation DAE and stored official IDA values",
                  "ja": "Robertson保存制約DAEと公式IDA保存値"
                },
                "note": {
                  "en": "Compare consistent initialization, an index-one conservation DAE, and an underlying ODE for an index-three pendulum. Comparisons with stored official IDA output are distinguished from newly executed independent ODE references. Finite-grid numerical reference Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule.",
                  "ja": "整合初期化、index-1保存則DAE、index-3振り子の微分拘束に基づくODEを比較します。保存された公式IDA出力との比較と、新たに実行した独立ODE参照を区別します。 有限格子の数値参照 モデル時間0から4。中間種と残差の尺度は1e-4。公式印字値の丸め幅と数値誤差を区別します。 公式SUNDIALS v7.1.1の2印字行のみ。IDAの新規実行0、長時間の化学精度や一般DAE性能は扱いません。 この固定時間格子の漸近収束や元精度目標の全合格は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-robertson-conservation-dae-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-robertson-conservation-dae-ja"
                }
              }
            ]
          },
          "id": "validation-dae-controls",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Compare consistent initialization, an index-one conservation DAE, and an underlying ODE for an index-three pendulum. Comparisons with stored official IDA output are distinguished from newly executed independent ODE references.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 整合初期化、index-1保存則DAE、index-3振り子の微分拘束に基づくODEを比較します。保存された公式IDA出力との比較と、新たに実行した独立ODE参照を区別します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-dae-controls/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-dae-controls/"
        },
        "title": {
          "en": "DAE initialization, conservation and constraint drift",
          "ja": "DAEの初期化・保存則・拘束ドリフト"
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
        "pointer": "/chapters/validation-dae-controls",
        "record_sha256": "5d03319f429022ecba4c309b9bfc03f58660c29e27b6eb522a6b5944691a1f39",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-dae-controls/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-dae-controls/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"DAE initialization, conservation and constraint drift\". Linked methods: Differential-algebraic equations / DAE; Backward Euler; Armijo-damped Newton; Differential-algebraic equations / DAE; Classical RK4; SHAKE constrained integration; RATTLE constrained integration; Differential-algebraic equations / DAE; Backward Euler; Armijo-damped Newton; Classical RK4. Scope of linked resources: Use coupled Newton with an Armijo search in the same scaled norm, retaining rather than repairing a singular initial guess. Linked equations: Semi-explicit index-one DAE; Constrained planar pendulum; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Semi-explicit index-one DAE; This execution’s formulation and conditions; Robertson chemical kinetics; This execution’s formulation and conditions; Constrained planar pendulum; Hamiltonian systems and oscillators. Scope of linked resources: Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver. Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm. Linked references: Consistent initialization and discrete residuals for an index-one DAE — references and comparison conditions; Consistent initialization and discrete residuals for an index-one DAE; Constrained planar pendulum — references and comparison conditions; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum; Consistent initialization and discrete residuals for an index-one DAE — references and checks; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values — references and checks; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum — references and checks; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Robertson kinetics: ODE and conservation DAE — references and comparison conditions; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values. Scope of linked resources: Compare independent Decimal manufactured states, three discrete roots and three fixed grids, checking first-order error and the algebraic constraint. Linked code: Consistent initialization and discrete residuals for an index-one DAE; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Robertson conservation DAE and stored official IDA values. Scope of linked resources: Separate initialization, backward-Euler error and residuals on a known positive index-one DAE branch. Linked figures: Consistent initialization and discrete residuals for an index-one DAE; Constrained planar pendulum; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum; Robertson kinetics: ODE and conservation DAE. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "DAE initialization, conservation and constraint drift",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-dae-controls"
    },
    "coverage": "Resource metadata for chapter validation-dae-controls. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_dae_controls.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-dae-controls-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"DAE initialization, conservation and constraint drift\". Linked methods: Differential-algebraic equations / DAE; Backward Euler; Armijo-damped Newton; Differential-algebraic equations / DAE; Classical RK4; SHAKE constrained integration; RATTLE constrained integration; Differential-algebraic equations / DAE; Backward Euler; Armijo-damped Newton; Classical RK4. Scope of linked resources: Use coupled Newton with an Armijo search in the same scaled norm, retaining rather than repairing a singular initial guess. Linked equations: Semi-explicit index-one DAE; Constrained planar pendulum; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Semi-explicit index-one DAE; This execution’s formulation and conditions; Robertson chemical kinetics; This execution’s formulation and conditions; Constrained planar pendulum; Hamiltonian systems and oscillators. Scope of linked resources: Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver. Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm. Linked references: Consistent initialization and discrete residuals for an index-one DAE — references and comparison conditions; Consistent initialization and discrete residuals for an index-one DAE; Constrained planar pendulum — references and comparison conditions; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum; Consistent initialization and discrete residuals for an index-one DAE — references and checks; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values — references and checks; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum — references and checks; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Robertson kinetics: ODE and conservation DAE — references and comparison conditions; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values. Scope of linked resources: Compare independent Decimal manufactured states, three discrete roots and three fixed grids, checking first-order error and the algebraic constraint. Linked code: Consistent initialization and discrete residuals for an index-one DAE; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Robertson conservation DAE and stored official IDA values. Scope of linked resources: Separate initialization, backward-Euler error and residuals on a known positive index-one DAE branch. Linked figures: Consistent initialization and discrete residuals for an index-one DAE; Constrained planar pendulum; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum; Robertson kinetics: ODE and conservation DAE. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-dae-controls",
          "DAEの初期化・保存則・拘束ドリフト",
          "DAE initialization, conservation and constraint drift",
          "nma-chapter-validation-dae-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "DAE initialization, conservation and constraint drift",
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
  "id": "nma-chapter-validation-dae-controls",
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
    "validation-dae-controls",
    "DAEの初期化・保存則・拘束ドリフト",
    "DAE initialization, conservation and constraint drift",
    "nma-chapter-validation-dae-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "DAE initialization, conservation and constraint drift",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-dae-controls",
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

# DAE initialization, conservation and constraint drift

NaN metadata entry for the chapter "DAE initialization, conservation and constraint drift". Linked methods: Differential-algebraic equations / DAE; Backward Euler; Armijo-damped Newton; Differential-algebraic equations / DAE; Classical RK4; SHAKE constrained integration; RATTLE constrained integration; Differential-algebraic equations / DAE; Backward Euler; Armijo-damped Newton; Classical RK4. Scope of linked resources: Use coupled Newton with an Armijo search in the same scaled norm, retaining rather than repairing a singular initial guess. Linked equations: Semi-explicit index-one DAE; Constrained planar pendulum; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Semi-explicit index-one DAE; This execution’s formulation and conditions; Robertson chemical kinetics; This execution’s formulation and conditions; Constrained planar pendulum; Hamiltonian systems and oscillators. Scope of linked resources: Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver. Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm. Linked references: Consistent initialization and discrete residuals for an index-one DAE — references and comparison conditions; Consistent initialization and discrete residuals for an index-one DAE; Constrained planar pendulum — references and comparison conditions; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum; Consistent initialization and discrete residuals for an index-one DAE — references and checks; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values — references and checks; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum — references and checks; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Robertson kinetics: ODE and conservation DAE — references and comparison conditions; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values. Scope of linked resources: Compare independent Decimal manufactured states, three discrete roots and three fixed grids, checking first-order error and the algebraic constraint. Linked code: Consistent initialization and discrete residuals for an index-one DAE; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Robertson conservation DAE and stored official IDA values. Scope of linked resources: Separate initialization, backward-Euler error and residuals on a known positive index-one DAE branch. Linked figures: Consistent initialization and discrete residuals for an index-one DAE; Constrained planar pendulum; Consistent initialization and discrete residuals for an index-one DAE; Robertson conservation DAE and stored official IDA values; Index reduction, constraint drift and explicit stabilization for a pendulum; Robertson kinetics: ODE and conservation DAE. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-dae-controls
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-dae-controls
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

DAEの初期化・保存則・拘束ドリフト



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
