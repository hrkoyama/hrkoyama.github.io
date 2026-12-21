---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Guderley converging shock: lightweight spherical-radial verification\". Linked methods: HLL; Heun / SSPRK(2,2); HLL; Heun / SSPRK(2,2). Scope of linked resources: A scoped spherical-shell example with piecewise-constant HLL finite-volume fluxes, shell areas/volumes, the geometric pressure source and physical-time Heun updates. Linked equations: Compressible Euler equations; This execution’s formulation and conditions; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Spherical-radial ideal-gas Euler flow, evolving density, radial momentum and total energy with shell-volume weighting and separately integrating the radial-momentum geometric source. Linked references: Guderley converging shock — references and comparison conditions; Guderley converging shock: eigenvalue and spherical semi-analytic reference; Guderley converging shock: eigenvalue and spherical semi-analytic reference; Guderley converging shock: lightweight spherical-radial verification — references and checks; Guderley converging shock: eigenvalue and spherical semi-analytic reference. Scope of linked resources: The pre-collapse branch of the spherical Guderley similarity solution at gamma=1.4 with a cold uniform upstream state. Eigenvalue shooting, similarity-ODE integration and shock-split shell quadrature make it semi-analytic rather than closed-form exact cell means. Routine replay reuses lambda from the retained qualification, freshly integrating the similarity ODE and quadrature; recomputing the eigenvalue and original ExactPack probes is a separate explicit command. This is an adapter to pinned ExactPack, not an independently implemented similarity evaluator. Collapse at the origin, the reflected shock and general equations of state remain outside this example. Scope of linked resources: An inward spherical Guderley shock in cold stationary gas is evolved from t=-1 to -0.85 on 128/256/512 radial shells. HLL fluxes and Heun steps are checked against a similarity eigenvalue/field, shock trajectory and discrete conservation budgets. Linked figures: Guderley converging shock; Guderley converging shock: lightweight spherical-radial verification. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-guderley",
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
      "en": "Guderley converging shock: lightweight spherical-radial verification",
      "ja": "Guderley収束衝撃波：球対称の軽量検証"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-guderley. See the original record for evidence and limitations."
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
        "id": "validation-guderley",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "guderley-implosion",
                "method_ids": [
                  "hll",
                  "heun"
                ],
                "name": {
                  "en": "Guderley converging shock: lightweight spherical-radial verification",
                  "ja": "Guderley収束衝撃波：球対称の軽量検証"
                },
                "note": {
                  "en": "An inward spherical Guderley shock in cold stationary gas is evolved from t=-1 to -0.85 on 128/256/512 radial shells. HLL fluxes and Heun steps are checked against a similarity eigenvalue/field, shock trajectory and discrete conservation budgets.",
                  "ja": "冷たい静止気体へ内向きに進む球対称Guderley衝撃波を、128/256/512個の球殻でt=−1から−.85まで計算します。HLL流束とHeun法を、相似指数の固有値・半解析場・衝撃位置・保存収支と照合する軽量例です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/guderley-implosion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/guderley-implosion/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "guderley",
                "id": "euler",
                "name": {
                  "en": "Compressible Euler equations",
                  "ja": "圧縮性Euler方程式"
                },
                "note": {
                  "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Spherical-radial ideal-gas Euler flow, evolving density, radial momentum and total energy with shell-volume weighting and separately integrating the radial-momentum geometric source.",
                  "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。 理想気体Eulerの球半径対称系。球殻体積を重みとして密度・半径運動量・全エネルギーを発展させ、半径運動量の幾何源を分けて積算します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#euler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#euler-ja"
                }
              },
              {
                "id": "formulation-guderley-implosion",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "First-order spherical finite volumes use face area4pi*r^2 and shell volume4pi*delta(r^3)/3. Shared HLL flux divergence plus the radial-momentum pressure source p_i*delta(A)/V is advanced by Heun at CFL0.4. The center is reflecting with zero face area; the outer similarity state is evaluated at both actual RK times. All three conserved budgets integrate the actual boundary flux and geometric source using the same Heun weights. There are no state floors, pressure repairs or hidden step retries.",
                  "ja": "面積4πr²と球殻体積4πΔ(r³)/3を用いた第一次数の球対称有限体積法です。共有HLL面流束の発散に、半径方向運動量の圧力幾何項p_iΔA/Vを加え、Heun法・CFL=.4で更新します。中心は面積ゼロの反射条件、外側は各RK段の実時刻に評価した相似場です。全3保存量について実際の境界面流束と幾何ソースを同じHeun重みで積分します。状態floor、圧力修復、時間刻みの隠れた再試行はありません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/guderley-implosion/?lang=en#guderley-implosion-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/guderley-implosion/?lang=ja#guderley-implosion-ja-algorithm"
                }
              },
              {
                "id": "euler",
                "name": {
                  "en": "Compressible Euler equations",
                  "ja": "圧縮性Euler方程式"
                },
                "note": {
                  "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries.",
                  "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#euler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#euler-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "guderley",
                "image": {
                  "caption": {
                    "en": "A meridional-section display of saved one-dimensional spherical-radial Euler density: gamma=1.4, 512 shells, r in [0,0.75], Rs(-1)=0.6, t=-0.85. Compare the pre-collapse shock entering stationary zero-pressure upstream gas with a semi-analytic reference. This is not 2D Cartesian or post-collapse evolution.",
                    "ja": "1次元球対称Eulerの保存済み半径密度を子午面に表示。γ=1.4、512球殻、r∈[0,.75]、R_s(−1)=.6、t=−.85。圧力ゼロの静止上流へ進む収束前の衝撃波を半解析参照と比較します。2D Cartesianや原点反射後の計算ではありません。"
                  },
                  "height": 880,
                  "sha256": "03774f695db7f8e07eb006db120075d808871a194e1ab59abb815995fc53f383",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion-preview.png",
                  "width": 1376
                },
                "name": {
                  "en": "Guderley converging shock",
                  "ja": "Guderleyの収束衝撃波"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/guderley/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/guderley/?lang=ja"
                }
              },
              {
                "id": "guderley-implosion",
                "image": {
                  "caption": {
                    "en": "Guderley converging shock: lightweight spherical-radial verification: saved validation figure for this execution.",
                    "ja": "Guderley収束衝撃波：球対称の軽量検証：この実行例の保存済み検証図。"
                  },
                  "height": 1504,
                  "kind": "case-validation",
                  "sha256": "af3c5bc89657b250436a73571bfb793345c17dc283c08d8f9b278060138918f9",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion.png",
                  "width": 2016
                },
                "name": {
                  "en": "Guderley converging shock: lightweight spherical-radial verification",
                  "ja": "Guderley収束衝撃波：球対称の軽量検証"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "guderley",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "guderley",
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "note": {
                  "en": "A scoped spherical-shell example with piecewise-constant HLL finite-volume fluxes, shell areas/volumes, the geometric pressure source and physical-time Heun updates.",
                  "ja": "球殻の面積・体積と幾何学的な圧力源を使う区分定数HLL有限体積流束、物理時間のHeun更新による限定例です。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
                }
              },
              {
                "context_problem_id": "guderley",
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "note": {
                  "en": "A scoped spherical-shell example with piecewise-constant HLL finite-volume fluxes, shell areas/volumes, the geometric pressure source and physical-time Heun updates.",
                  "ja": "球殻の面積・体積と幾何学的な圧力源を使う区分定数HLL有限体積流束、物理時間のHeun更新による限定例です。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              },
              {
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
                }
              },
              {
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-guderley",
                "name": {
                  "en": "Guderley converging shock — references and comparison conditions",
                  "ja": "Guderleyの収束衝撃波：参照・比較条件"
                },
                "note": {
                  "en": "The pre-collapse branch of the spherical Guderley similarity solution at gamma=1.4 with a cold uniform upstream state. Eigenvalue shooting, similarity-ODE integration and shock-split shell quadrature make it semi-analytic rather than closed-form exact cell means. Routine replay reuses lambda from the retained qualification, freshly integrating the similarity ODE and quadrature; recomputing the eigenvalue and original ExactPack probes is a separate explicit command. This is an adapter to pinned ExactPack, not an independently implemented similarity evaluator. Collapse at the origin, the reflected shock and general equations of state remain outside this example.",
                  "ja": "γ=1.4・冷たい一様な上流を持つ球対称Guderley相似解の収束前分岐です。相似指数の固有値探索・相似ODE積分・衝撃位置で分割した球殻求積を含む半解析参照で、閉形式の厳密セル平均ではありません。通常追試は保存済みの資格確認で求めたλを再利用して相似ODEと求積を再実行し、固有値探索と元ExactPack点照合の再生成は別の明示コマンドとします。参照は固定ExactPackに基づくアダプターであり、独立に実装した相似解との照合とは扱いません。原点での収束、反射後の衝撃波、一般のEOSは今回の範囲外です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/guderley/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/guderley/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "guderley",
                "id": "guderley",
                "name": {
                  "en": "Guderley converging shock: eigenvalue and spherical semi-analytic reference",
                  "ja": "Guderley収束衝撃波：固有値と球対称の半解析参照"
                },
                "note": {
                  "en": "Semi-analytic reference Ideal-gas Euler in spherical radial symmetry, gamma=1.4, with unshocked upstream rho0=1, u=p=0. Lazarus time t in [-1,-0.85] excludes collapse at 0; r in [0,0.75], Rs(t)=0.6*(-t)^alpha and alpha=1/lambda. The initial field already contains the shocked outer similarity state. Lambda was computed and qualified using pinned ExactPack eigenvalue shooting and eight original-state probes. Routine replay reuses that recorded lambda and freshly integrates the same pinned pre-collapse similarity ODE. Full eigenvalue and original-probe regeneration is a separate explicit command. Shells are split at the shock and conserved states are Gauss16 volume averaged, checked against Gauss32; pressure is p(Ubar). This is a dense-output adapter to ExactPack, not closed-form exact cell means or an independent similarity implementation. The figure maps 1D spherical-radial data onto a 2D meridional section, not 2D Cartesian or post-collapse evolution. The pre-collapse branch of the spherical Guderley similarity solution at gamma=1.4 with a cold uniform upstream state. Eigenvalue shooting, similarity-ODE integration and shock-split shell quadrature make it semi-analytic rather than closed-form exact cell means. Routine replay reuses lambda from the retained qualification, freshly integrating the similarity ODE and quadrature; recomputing the eigenvalue and original ExactPack probes is a separate explicit command. This is an adapter to pinned ExactPack, not an independently implemented similarity evaluator. Collapse at the origin, the reflected shock and general equations of state remain outside this example.",
                  "ja": "半解析解 理想気体Eulerの球半径対称、γ=1.4、未衝撃上流ρ0=1,u=p=0。Lazarus時間t∈[-1,-.85]、r∈[0,.75]、R_s(t)=.6(-t)^α、α=1/λです。原点収束t=0は区間外で、初期場の外側には衝撃後の相似状態があります。λは固定ExactPackの固有値探索と元stateの8点照合で求めた資格確認済みの保存値を通常追試で再利用し、相似ODE・Gauss16/32球殻求積・Euler計算は再実行します。固有値探索と元ソース点照合の再生成は別の明示コマンドです。衝撃で積分を分けた保存量の体積平均からpを求め、原始圧力の平均と区別します。閉形式の厳密セル平均や独立に実装した相似解とは呼びません。図は1D球半径結果の2D子午面表示で、2D Cartesianや反射後の計算ではありません。 γ=1.4・冷たい一様な上流を持つ球対称Guderley相似解の収束前分岐です。相似指数の固有値探索・相似ODE積分・衝撃位置で分割した球殻求積を含む半解析参照で、閉形式の厳密セル平均ではありません。通常追試は保存済みの資格確認で求めたλを再利用して相似ODEと求積を再実行し、固有値探索と元ExactPack点照合の再生成は別の明示コマンドとします。参照は固定ExactPackに基づくアダプターであり、独立に実装した相似解との照合とは扱いません。原点での収束、反射後の衝撃波、一般のEOSは今回の範囲外です。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-guderley-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-guderley-ja"
                }
              },
              {
                "id": "guderley",
                "name": {
                  "en": "Guderley converging shock: eigenvalue and spherical semi-analytic reference",
                  "ja": "Guderley収束衝撃波：固有値と球対称の半解析参照"
                },
                "note": {
                  "en": "Semi-analytic reference Ideal-gas Euler in spherical radial symmetry, gamma=1.4, with unshocked upstream rho0=1, u=p=0. Lazarus time t in [-1,-0.85] excludes collapse at 0; r in [0,0.75], Rs(t)=0.6*(-t)^alpha and alpha=1/lambda. The initial field already contains the shocked outer similarity state. Lambda was computed and qualified using pinned ExactPack eigenvalue shooting and eight original-state probes. Routine replay reuses that recorded lambda and freshly integrates the same pinned pre-collapse similarity ODE. Full eigenvalue and original-probe regeneration is a separate explicit command. Shells are split at the shock and conserved states are Gauss16 volume averaged, checked against Gauss32; pressure is p(Ubar). This is a dense-output adapter to ExactPack, not closed-form exact cell means or an independent similarity implementation. The figure maps 1D spherical-radial data onto a 2D meridional section, not 2D Cartesian or post-collapse evolution.",
                  "ja": "半解析解 理想気体Eulerの球半径対称、γ=1.4、未衝撃上流ρ0=1,u=p=0。Lazarus時間t∈[-1,-.85]、r∈[0,.75]、R_s(t)=.6(-t)^α、α=1/λです。原点収束t=0は区間外で、初期場の外側には衝撃後の相似状態があります。λは固定ExactPackの固有値探索と元stateの8点照合で求めた資格確認済みの保存値を通常追試で再利用し、相似ODE・Gauss16/32球殻求積・Euler計算は再実行します。固有値探索と元ソース点照合の再生成は別の明示コマンドです。衝撃で積分を分けた保存量の体積平均からpを求め、原始圧力の平均と区別します。閉形式の厳密セル平均や独立に実装した相似解とは呼びません。図は1D球半径結果の2D子午面表示で、2D Cartesianや反射後の計算ではありません。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-guderley-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-guderley-ja"
                }
              },
              {
                "id": "validation-guderley-implosion",
                "name": {
                  "en": "Guderley converging shock: lightweight spherical-radial verification — references and checks",
                  "ja": "Guderley収束衝撃波：球対称の軽量検証：参照・検証"
                },
                "note": {
                  "en": "The33 unit checks and55 gates over three refinements were fixed before execution and passed with warnings treated as errors. Checks cover the zero-sound-speed cold HLL branch, geometric static-pressure balance, shared-flux budgets, actual two-stage boundary times and raw failed-stage retention. Full-volume L1 is shown alongside the predetermined r>=0.8*Rs shock/nonzero-flow region, so cold inner gas does not hide active errors. Maximum density/pressure differences and the saved shock trajectory remain visible. The semi-analytic reference uses the pinned LANL ExactPack eigenvalue routine and ODE through a cached pre-collapse-only adapter. It is not an independently reimplemented similarity ODE; the separately implemented finite-volume Euler evolution is compared against that reference. Full-volume density L1 is0.02345/0.01339/0.007722 and pressure L1 is0.03277/0.01743/0.009477. Density L1 in the predetermined r>=0.8*Rs region also decreases:0.02414/0.01378/0.007948. The finest measured shock radius is0.530273 against similarity0.533989, about2.54 cells apart. The maximum scaled three-component budget residual is8.85e-16. Minimum internal energy and sound-speed-only roundoff guard evaluations are both0. The smooth-reference Euler finite-difference residual is8.24e-9 and finite-offset moving-jump residual4.40e-8. The older three-run execution with a newly computed similarity eigenvalue took about44.6 seconds on the original Mac. Public r2 passed all33 Linux tests in96.34 seconds, but its fixed-input runner timed out after the remaining23.31 seconds of the combined120-second test-plus-run budget. That failed replay and its sources are retained. The revision reuses the eigenvalue already obtained by actual ExactPack shooting, bound by SHA to its source and qualification, instead of shooting again in both normal processes. The critical-phase Cdiff residual and similarity ODE are freshly evaluated. Inputs, numerical criteria, Euler solver, fixed-input runner and120-second budget are unchanged. In the revision,33 unit tests and all three fixed inputs with55 gates completed sequentially within one120-second budget in about0.912s on the Mac. Initial,final,reference and saved-history arrays for all three grids were bit-identical to published r2, separately checking that reuse of the eigenvalue preserved the physical results.",
                  "ja": "33単体検査と3格子55判定を実行前に固定し、警告をエラーにする設定で合格しました。冷たい上流でのゼロ音速HLL分岐、幾何的な静止圧力釣合い、共有流束の収支、実際の2段の境界時刻、不正段の生配列保持を確認します。全体積L1と、あらかじめr≥.8Rsとした衝撃・非零流れ領域のL1を並べ、冷たい内側で誤差を薄めないようにします。密度・圧力の最大差と保存した時系列からの衝撃軌道も残します。半解析参照は固定LANL ExactPackの相似指数固有値ルーチンとODEを使い、反射後分岐を計算しないキャッシュ付きアダプターです。独自に再実装した相似ODEとは表示しません。別に実装したEuler有限体積計算と参照を比較します。 全体積の密度L1は.02345/.01339/.007722、圧力L1は.03277/.01743/.009477でした。r≥.8Rsの密度L1も.02414/.01378/.007948と減少します。最細の衝撃位置は.530273、相似参照は.533989で、差は約2.54セルです。最大の全3成分収支残差は8.85e-16、全段の最小内部エネルギーと音速専用丸めガード回数はともに0でした。参照のEuler差分代入残差は8.24e-9、有限オフセットの移動衝撃ジャンプ残差は4.40e-8。旧版で固有値を新規計算した全3計算は元のMacで約44.6秒でした。 公開r2のLinuxでは33検査は96.34秒で合格しましたが、検査と本計算を合わせた120秒枠の残り23.31秒で本計算が時間切れになりました。この公開追試の失敗記録と旧ソースを保持します。改訂では、既に実際のExactPack射撃法で求め、出典ソース・資格確認とSHAで結んだ固有値を再利用し、通常実行の各プロセスで射撃法を重複計算しません。臨界位相のCdiff残差と相似ODEは新しく評価します。入力・数値判定・Eulerソルバー・実行入口・120秒枠は変えません。 改訂版では33単体検査と全3入力55判定を共通120秒枠で続け、Macで計約.912秒で完了しました。全3格子の初期値・最終値・参照値・保存履歴の配列は公開r2とビット一致し、固有値の再利用で物理結果が変わらないことを別に照合しました。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/guderley-implosion/?lang=en#guderley-implosion-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/guderley-implosion/?lang=ja#guderley-implosion-ja-validation"
                }
              },
              {
                "context_execution_id": "guderley-implosion",
                "id": "guderley",
                "name": {
                  "en": "Guderley converging shock: eigenvalue and spherical semi-analytic reference",
                  "ja": "Guderley収束衝撃波：固有値と球対称の半解析参照"
                },
                "note": {
                  "en": "Semi-analytic reference Ideal-gas Euler in spherical radial symmetry, gamma=1.4, with unshocked upstream rho0=1, u=p=0. Lazarus time t in [-1,-0.85] excludes collapse at 0; r in [0,0.75], Rs(t)=0.6*(-t)^alpha and alpha=1/lambda. The initial field already contains the shocked outer similarity state. Lambda was computed and qualified using pinned ExactPack eigenvalue shooting and eight original-state probes. Routine replay reuses that recorded lambda and freshly integrates the same pinned pre-collapse similarity ODE. Full eigenvalue and original-probe regeneration is a separate explicit command. Shells are split at the shock and conserved states are Gauss16 volume averaged, checked against Gauss32; pressure is p(Ubar). This is a dense-output adapter to ExactPack, not closed-form exact cell means or an independent similarity implementation. The figure maps 1D spherical-radial data onto a 2D meridional section, not 2D Cartesian or post-collapse evolution. The pre-collapse branch of the spherical Guderley similarity solution at gamma=1.4 with a cold uniform upstream state. Eigenvalue shooting, similarity-ODE integration and shock-split shell quadrature make it semi-analytic rather than closed-form exact cell means. Routine replay reuses lambda from the retained qualification, freshly integrating the similarity ODE and quadrature; recomputing the eigenvalue and original ExactPack probes is a separate explicit command. This is an adapter to pinned ExactPack, not an independently implemented similarity evaluator. Collapse at the origin, the reflected shock and general equations of state remain outside this example.",
                  "ja": "半解析解 理想気体Eulerの球半径対称、γ=1.4、未衝撃上流ρ0=1,u=p=0。Lazarus時間t∈[-1,-.85]、r∈[0,.75]、R_s(t)=.6(-t)^α、α=1/λです。原点収束t=0は区間外で、初期場の外側には衝撃後の相似状態があります。λは固定ExactPackの固有値探索と元stateの8点照合で求めた資格確認済みの保存値を通常追試で再利用し、相似ODE・Gauss16/32球殻求積・Euler計算は再実行します。固有値探索と元ソース点照合の再生成は別の明示コマンドです。衝撃で積分を分けた保存量の体積平均からpを求め、原始圧力の平均と区別します。閉形式の厳密セル平均や独立に実装した相似解とは呼びません。図は1D球半径結果の2D子午面表示で、2D Cartesianや反射後の計算ではありません。 γ=1.4・冷たい一様な上流を持つ球対称Guderley相似解の収束前分岐です。相似指数の固有値探索・相似ODE積分・衝撃位置で分割した球殻求積を含む半解析参照で、閉形式の厳密セル平均ではありません。通常追試は保存済みの資格確認で求めたλを再利用して相似ODEと求積を再実行し、固有値探索と元ExactPack点照合の再生成は別の明示コマンドとします。参照は固定ExactPackに基づくアダプターであり、独立に実装した相似解との照合とは扱いません。原点での収束、反射後の衝撃波、一般のEOSは今回の範囲外です。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-guderley-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-guderley-ja"
                }
              }
            ]
          },
          "id": "validation-guderley",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-guderley/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-guderley/"
        },
        "title": {
          "en": "Guderley converging shock: lightweight spherical-radial verification",
          "ja": "Guderley収束衝撃波：球対称の軽量検証"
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
        "pointer": "/chapters/validation-guderley",
        "record_sha256": "ffcad91794dc0ca35164e9a3865626ea09f1bfebc4e9c00bd75c0c6bdb443805",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-guderley/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-guderley/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Guderley converging shock: lightweight spherical-radial verification\". Linked methods: HLL; Heun / SSPRK(2,2); HLL; Heun / SSPRK(2,2). Scope of linked resources: A scoped spherical-shell example with piecewise-constant HLL finite-volume fluxes, shell areas/volumes, the geometric pressure source and physical-time Heun updates. Linked equations: Compressible Euler equations; This execution’s formulation and conditions; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Spherical-radial ideal-gas Euler flow, evolving density, radial momentum and total energy with shell-volume weighting and separately integrating the radial-momentum geometric source. Linked references: Guderley converging shock — references and comparison conditions; Guderley converging shock: eigenvalue and spherical semi-analytic reference; Guderley converging shock: eigenvalue and spherical semi-analytic reference; Guderley converging shock: lightweight spherical-radial verification — references and checks; Guderley converging shock: eigenvalue and spherical semi-analytic reference. Scope of linked resources: The pre-collapse branch of the spherical Guderley similarity solution at gamma=1.4 with a cold uniform upstream state. Eigenvalue shooting, similarity-ODE integration and shock-split shell quadrature make it semi-analytic rather than closed-form exact cell means. Routine replay reuses lambda from the retained qualification, freshly integrating the similarity ODE and quadrature; recomputing the eigenvalue and original ExactPack probes is a separate explicit command. This is an adapter to pinned ExactPack, not an independently implemented similarity evaluator. Collapse at the origin, the reflected shock and general equations of state remain outside this example. Scope of linked resources: An inward spherical Guderley shock in cold stationary gas is evolved from t=-1 to -0.85 on 128/256/512 radial shells. HLL fluxes and Heun steps are checked against a similarity eigenvalue/field, shock trajectory and discrete conservation budgets. Linked figures: Guderley converging shock; Guderley converging shock: lightweight spherical-radial verification. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Guderley converging shock: lightweight spherical-radial verification",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-guderley"
    },
    "coverage": "Resource metadata for chapter validation-guderley. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_guderley.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-guderley-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Guderley converging shock: lightweight spherical-radial verification\". Linked methods: HLL; Heun / SSPRK(2,2); HLL; Heun / SSPRK(2,2). Scope of linked resources: A scoped spherical-shell example with piecewise-constant HLL finite-volume fluxes, shell areas/volumes, the geometric pressure source and physical-time Heun updates. Linked equations: Compressible Euler equations; This execution’s formulation and conditions; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Spherical-radial ideal-gas Euler flow, evolving density, radial momentum and total energy with shell-volume weighting and separately integrating the radial-momentum geometric source. Linked references: Guderley converging shock — references and comparison conditions; Guderley converging shock: eigenvalue and spherical semi-analytic reference; Guderley converging shock: eigenvalue and spherical semi-analytic reference; Guderley converging shock: lightweight spherical-radial verification — references and checks; Guderley converging shock: eigenvalue and spherical semi-analytic reference. Scope of linked resources: The pre-collapse branch of the spherical Guderley similarity solution at gamma=1.4 with a cold uniform upstream state. Eigenvalue shooting, similarity-ODE integration and shock-split shell quadrature make it semi-analytic rather than closed-form exact cell means. Routine replay reuses lambda from the retained qualification, freshly integrating the similarity ODE and quadrature; recomputing the eigenvalue and original ExactPack probes is a separate explicit command. This is an adapter to pinned ExactPack, not an independently implemented similarity evaluator. Collapse at the origin, the reflected shock and general equations of state remain outside this example. Scope of linked resources: An inward spherical Guderley shock in cold stationary gas is evolved from t=-1 to -0.85 on 128/256/512 radial shells. HLL fluxes and Heun steps are checked against a similarity eigenvalue/field, shock trajectory and discrete conservation budgets. Linked figures: Guderley converging shock; Guderley converging shock: lightweight spherical-radial verification. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-guderley",
          "Guderley収束衝撃波：球対称の軽量検証",
          "Guderley converging shock: lightweight spherical-radial verification",
          "nma-chapter-validation-guderley"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Guderley converging shock: lightweight spherical-radial verification",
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
  "id": "nma-chapter-validation-guderley",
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
    "validation-guderley",
    "Guderley収束衝撃波：球対称の軽量検証",
    "Guderley converging shock: lightweight spherical-radial verification",
    "nma-chapter-validation-guderley"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Guderley converging shock: lightweight spherical-radial verification",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-guderley",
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

# Guderley converging shock: lightweight spherical-radial verification

NaN metadata entry for the chapter "Guderley converging shock: lightweight spherical-radial verification". Linked methods: HLL; Heun / SSPRK(2,2); HLL; Heun / SSPRK(2,2). Scope of linked resources: A scoped spherical-shell example with piecewise-constant HLL finite-volume fluxes, shell areas/volumes, the geometric pressure source and physical-time Heun updates. Linked equations: Compressible Euler equations; This execution’s formulation and conditions; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Spherical-radial ideal-gas Euler flow, evolving density, radial momentum and total energy with shell-volume weighting and separately integrating the radial-momentum geometric source. Linked references: Guderley converging shock — references and comparison conditions; Guderley converging shock: eigenvalue and spherical semi-analytic reference; Guderley converging shock: eigenvalue and spherical semi-analytic reference; Guderley converging shock: lightweight spherical-radial verification — references and checks; Guderley converging shock: eigenvalue and spherical semi-analytic reference. Scope of linked resources: The pre-collapse branch of the spherical Guderley similarity solution at gamma=1.4 with a cold uniform upstream state. Eigenvalue shooting, similarity-ODE integration and shock-split shell quadrature make it semi-analytic rather than closed-form exact cell means. Routine replay reuses lambda from the retained qualification, freshly integrating the similarity ODE and quadrature; recomputing the eigenvalue and original ExactPack probes is a separate explicit command. This is an adapter to pinned ExactPack, not an independently implemented similarity evaluator. Collapse at the origin, the reflected shock and general equations of state remain outside this example. Scope of linked resources: An inward spherical Guderley shock in cold stationary gas is evolved from t=-1 to -0.85 on 128/256/512 radial shells. HLL fluxes and Heun steps are checked against a similarity eigenvalue/field, shock trajectory and discrete conservation budgets. Linked figures: Guderley converging shock; Guderley converging shock: lightweight spherical-radial verification. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-guderley
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-guderley
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Guderley収束衝撃波：球対称の軽量検証



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
