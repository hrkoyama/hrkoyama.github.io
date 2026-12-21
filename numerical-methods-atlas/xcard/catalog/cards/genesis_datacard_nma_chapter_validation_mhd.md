---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Independent fluid/MHD comparisons and CT/GLM\". Linked methods: Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; MUSCL reconstruction. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Reuse the published first-order Rusanov/forward-Euler solvers: shared corner-EMF discrete curl for CT and cell-centered hyperbolic/parabolic GLM cleaning. Independent Athena++ uses HLLD, PLM and RK2. Linked references: Orszag–Tang: CT, GLM and independent Athena++ — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Brio–Wu against an independent HLLD implementation — references and checks; Shu–Osher: independent reference and mesh refinement — references and checks; GLM longitudinal mode: analytic damping — references and checks. Scope of linked resources: Measure density/By L1 error, mass/energy drift and positivity on 16²/32²/64². Check the independent 128²/256² reference and conservatively restrict its fine-cell averages. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Brio–Wu against an independent HLLD implementation; Shu–Osher: independent reference and mesh refinement; GLM longitudinal mode: analytic damping. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++. Scope of linked resources: The saved validation figure for this execution itself."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-mhd",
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
      "en": "Independent fluid/MHD comparisons and CT/GLM",
      "ja": "流体・MHDの独立照合とCT／GLM"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-mhd. See the original record for evidence and limitations."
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
        "id": "validation-mhd",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "ct-glm-independent",
                "method_ids": [
                  "ct",
                  "glm"
                ],
                "name": {
                  "en": "Orszag–Tang: CT, GLM and independent Athena++",
                  "ja": "Orszag–Tang：CT・GLMと独立Athena++比較"
                },
                "note": {
                  "en": "Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++.",
                  "ja": "同じ周期Orszag–Tang初期値で、CTとGLMの密度・磁場、保存量、div Bを測り、別に実行したAthena++と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "brio-independent",
                "method_ids": [
                  "hlld"
                ],
                "name": {
                  "en": "Brio–Wu against an independent HLLD implementation",
                  "ja": "Brio–Wu：別実装HLLDとの照合"
                },
                "note": {
                  "en": "Compare the published HLLD-MC finite-volume code with Brio–Wu reference data independently produced by Athena++ at a pinned commit.",
                  "ja": "公開HLLD-MC有限体積コードを、固定コミットから別に構築したAthena++のBrio–Wu参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/brio-independent/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/brio-independent/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "shu-independent",
                "method_ids": [
                  "muscl"
                ],
                "name": {
                  "en": "Shu–Osher: independent reference and mesh refinement",
                  "ja": "Shu–Osher：独立参照と格子収束"
                },
                "note": {
                  "en": "Compare shock–density-wave interaction against separately executed Athena++ reference data rather than a finer grid of the same Python code.",
                  "ja": "衝撃波と密度正弦波の相互作用を、同じPython実装の細格子ではなく、別に実行したAthena++の参照と照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shu-independent/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shu-independent/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "glm-fourier-mode",
                "method_ids": [
                  "glm"
                ],
                "name": {
                  "en": "GLM longitudinal mode: analytic damping",
                  "ja": "GLMの磁気単極子モード：解析的減衰"
                },
                "note": {
                  "en": "Compare a longitudinal magnetic Fourier mode of GLM cleaning with the continuous linear matrix-exponential solution.",
                  "ja": "GLM cleaning単独の縦磁場Fourierモードを、連続線形方程式の行列指数解と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/glm-fourier-mode/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/glm-fourier-mode/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "id": "formulation-ct-glm-independent",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Reuse the published first-order Rusanov/forward-Euler solvers: shared corner-EMF discrete curl for CT and cell-centered hyperbolic/parabolic GLM cleaning. Independent Athena++ uses HLLD, PLM and RK2.",
                  "ja": "公開済みの1次Rusanov/前進Eulerを再利用。CTは共有corner EMFの離散curl、GLMはcell中心Bと双曲・放物型cleaning。Athena++は別実装のHLLD+PLM+RK2。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=en#ct-glm-independent-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=ja#ct-glm-independent-ja-algorithm"
                }
              },
              {
                "id": "formulation-brio-independent",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Atlas uses MC reconstruction and SSPRK2; the independent C++ reference uses HLLD, PLM and RK3. Implementations differ while sharing the HLLD flux family.",
                  "ja": "アトラス側はMC再構成とSSPRK2、参照は独立C++のHLLD・PLM・RK3。異なる実装ですがHLLDという数値流束の系列は共有します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/brio-independent/?lang=en#brio-independent-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/brio-independent/?lang=ja#brio-independent-ja-algorithm"
                }
              },
              {
                "id": "formulation-shu-independent",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Atlas uses MC-MUSCL/HLLC/SSPRK3; Athena++ uses PLM/HLLC/RK3. A saved problem-generator patch matches only shock location and sinusoid wavenumber; the independent solver is unchanged.",
                  "ja": "アトラス側はMC-MUSCL/HLLC/SSPRK3、Athena++側はPLM/HLLC/RK3。公式problem generatorの位置と正弦波の波数だけを合わせるpatchを保存し、solver本体は変更しません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shu-independent/?lang=en#shu-independent-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shu-independent/?lang=ja#shu-independent-ja-algorithm"
                }
              },
              {
                "id": "formulation-glm-fourier-mode",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Integrate Bx_t=-psi_x and psi_t=-ch² Bx_x-kappa psi with centered differences/RK4. The independent reference exponentiates the continuous 2x2 Fourier symbol.",
                  "ja": "∂tBx=-∂xpsi、∂tpsi=-ch²∂xBx-κpsiを中心差分とRK4で積分。独立参照は連続Fourier記号の2×2行列指数です。"
                },
                "role": "diagnostic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/glm-fourier-mode/?lang=en#glm-fourier-mode-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/glm-fourier-mode/?lang=ja#glm-fourier-mode-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "ct-glm-independent",
                "image": {
                  "caption": {
                    "en": "Orszag–Tang: CT, GLM and independent Athena++: saved validation figure for this execution.",
                    "ja": "Orszag–Tang：CT・GLMと独立Athena++比較：この実行例の保存済み検証図。"
                  },
                  "height": 555,
                  "kind": "case-validation",
                  "sha256": "498cd2842f093fe173c7cc19764d36cac1e12ce019f5b7f0eb9bfa74bbb191c1",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/ct-glm-independent.png",
                  "width": 1620
                },
                "name": {
                  "en": "Orszag–Tang: CT, GLM and independent Athena++",
                  "ja": "Orszag–Tang：CT・GLMと独立Athena++比較"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "orszag-tang",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/ct-glm-independent.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/ct-glm-independent.png"
                }
              },
              {
                "id": "brio-independent",
                "image": {
                  "caption": {
                    "en": "Brio–Wu against an independent HLLD implementation: saved validation figure for this execution.",
                    "ja": "Brio–Wu：別実装HLLDとの照合：この実行例の保存済み検証図。"
                  },
                  "height": 555,
                  "kind": "case-validation",
                  "sha256": "e0c1f27e6b01d82084e20bc37398423411849374aa103133ca4df8db8e9b5c62",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/brio-independent.png",
                  "width": 1620
                },
                "name": {
                  "en": "Brio–Wu against an independent HLLD implementation",
                  "ja": "Brio–Wu：別実装HLLDとの照合"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "brio-wu",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/brio-independent.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/brio-independent.png"
                }
              },
              {
                "id": "shu-independent",
                "image": {
                  "caption": {
                    "en": "Shu–Osher: independent reference and mesh refinement: saved validation figure for this execution.",
                    "ja": "Shu–Osher：独立参照と格子収束：この実行例の保存済み検証図。"
                  },
                  "height": 555,
                  "kind": "case-validation",
                  "sha256": "0e5cc09c13e29f99160d4a22b489f98c9f24f4416515f01d1531d8112680a4e1",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/shu-independent.png",
                  "width": 1620
                },
                "name": {
                  "en": "Shu–Osher: independent reference and mesh refinement",
                  "ja": "Shu–Osher：独立参照と格子収束"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "shu-osher",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/shu-independent.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/shu-independent.png"
                }
              },
              {
                "id": "glm-fourier-mode",
                "image": {
                  "caption": {
                    "en": "GLM longitudinal mode: analytic damping: saved validation figure for this execution.",
                    "ja": "GLMの磁気単極子モード：解析的減衰：この実行例の保存済み検証図。"
                  },
                  "height": 555,
                  "kind": "case-validation",
                  "sha256": "d1e2a41d58baa80ea3910c7bab4d7efa0e6fcaa46a694eb102e2cc172d60795f",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/glm-fourier-mode.png",
                  "width": 1620
                },
                "name": {
                  "en": "GLM longitudinal mode: analytic damping",
                  "ja": "GLMの磁気単極子モード：解析的減衰"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": null,
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/glm-fourier-mode.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/results/glm-fourier-mode.png"
                }
              }
            ],
            "methods": [
              {
                "id": "ct",
                "name": {
                  "en": "Constrained transport / CT",
                  "ja": "制約輸送法／CT"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=ja"
                }
              },
              {
                "id": "glm",
                "name": {
                  "en": "GLM divergence cleaning",
                  "ja": "GLM発散クリーニング"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=ja"
                }
              },
              {
                "id": "hlld",
                "name": {
                  "en": "HLLD MHD Riemann solver",
                  "ja": "HLLDのMHDリーマン解法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=ja"
                }
              },
              {
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "validation-ct-glm-independent",
                "name": {
                  "en": "Orszag–Tang: CT, GLM and independent Athena++ — references and checks",
                  "ja": "Orszag–Tang：CT・GLMと独立Athena++比較：参照・検証"
                },
                "note": {
                  "en": "Measure density/By L1 error, mass/energy drift and positivity on 16²/32²/64². Check the independent 128²/256² reference and conservatively restrict its fine-cell averages.",
                  "ja": "16²/32²/64²で密度とByのL1誤差、質量・エネルギードリフト、正値性を測定。独立参照は128²/256²でも収束を確認し、細胞平均を保存的に制限します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=en#ct-glm-independent-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=ja#ct-glm-independent-ja-validation"
                }
              },
              {
                "context_execution_id": "ct-glm-independent",
                "id": "postshock-orszag-tang",
                "name": {
                  "en": "Late Orszag-Tang: independent finite-grid density/pressure reference",
                  "ja": "後期Orszag–Tang：独立有限格子の密度・圧力参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference gamma5/3,periodic[-.5,.5]²,rho25/(36pi),p5/(12pi),vx=sin2piy,vy=-sin2pix,Az=(cos4pix-2cos2piy)/(4pi sqrt4pi),16/32/64² cells. This does not reproduce the original incompressible viscous/resistive model. Run official Athena++ at128²/256² and finest-grid half CFL to T.2. Conservatively restrict final conserved variables before computing pressure; pressure is not averaged separately. gamma5/3,periodic[-.5,.5]²,rho25/(36pi),p5/(12pi),vx=sin2piy,vy=-sin2pix,Az=(cos4pix-2cos2piy)/(4pi sqrt4pi),16/32/64² cells. This does not reproduce the original incompressible viscous/resistive model.",
                  "ja": "有限格子の数値参照 γ=5/3、[-.5,.5]²周期、ρ=25/(36π)、p=5/(12π)、vx=sin2πy、vy=−sin2πx、Az=(cos4πx−2cos2πy)/(4π√(4π))、16/32/64²セル。原著の非圧縮・粘性抵抗モデルの再現ではありません。公式Athena++を128²/256²と最細CFL半減でT=.2まで進めます。終端保存変数を保守的に粗視化し、その後で圧力を計算します。参照圧力の平均を先に作る規約ではありません。 γ=5/3、[-.5,.5]²周期、ρ=25/(36π)、p=5/(12π)、vx=sin2πy、vy=−sin2πx、Az=(cos4πx−2cos2πy)/(4π√(4π))、16/32/64²セル。原著の非圧縮・粘性抵抗モデルの再現ではありません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-postshock-orszag-tang-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-postshock-orszag-tang-ja"
                }
              },
              {
                "id": "validation-brio-independent",
                "name": {
                  "en": "Brio–Wu against an independent HLLD implementation — references and checks",
                  "ja": "Brio–Wu：別実装HLLDとの照合：参照・検証"
                },
                "note": {
                  "en": "Compare 128/256/512 cells with conservative averages of independently rerun 2048/4096-cell references. Check density/By L1 errors, refinement and positive density/pressure.",
                  "ja": "128/256/512セルを、2048/4096セルで再実行した独立参照の保存的細胞平均と比較。rho/ByのL1誤差、格子改善、密度・圧力正値性を判定します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/brio-independent/?lang=en#brio-independent-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/brio-independent/?lang=ja#brio-independent-ja-validation"
                }
              },
              {
                "id": "validation-shu-independent",
                "name": {
                  "en": "Shu–Osher: independent reference and mesh refinement — references and checks",
                  "ja": "Shu–Osher：独立参照と格子収束：参照・検証"
                },
                "note": {
                  "en": "Measure density L1 error, refinement and positivity on 100/200/400 cells; also compare 2048/4096/8192 reference differences with a predeclared bound. The shock has not reached the boundaries at the fixed comparison time.",
                  "ja": "100/200/400セルの密度L1誤差と改善率、正値性を測り、参照2048/4096/8192セルの差も事前幅と比較します。境界へ衝撃波が届かない固定時刻で比較します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shu-independent/?lang=en#shu-independent-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shu-independent/?lang=ja#shu-independent-ja-validation"
                }
              },
              {
                "id": "validation-glm-fourier-mode",
                "name": {
                  "en": "GLM longitudinal mode: analytic damping — references and checks",
                  "ja": "GLMの磁気単極子モード：解析的減衰：参照・検証"
                },
                "note": {
                  "en": "Check L2 error, second-order spatial refinement and damping of the divergence-mode amplitude at 16/32/64 points.",
                  "ja": "16/32/64点でL2誤差、空間2次収束、磁場divergenceモード振幅の減衰を判定します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/glm-fourier-mode/?lang=en#glm-fourier-mode-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/glm-fourier-mode/?lang=ja#glm-fourier-mode-ja-validation"
                }
              }
            ]
          },
          "id": "validation-mhd",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-mhd/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mhd/"
        },
        "title": {
          "en": "Independent fluid/MHD comparisons and CT/GLM",
          "ja": "流体・MHDの独立照合とCT／GLM"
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
        "pointer": "/chapters/validation-mhd",
        "record_sha256": "6e63039b8f4e6ab1f3921fd1622d3d5df7c2288d8e7d258f5a2f35cea941f6e5",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-mhd/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mhd/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Independent fluid/MHD comparisons and CT/GLM\". Linked methods: Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; MUSCL reconstruction. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Reuse the published first-order Rusanov/forward-Euler solvers: shared corner-EMF discrete curl for CT and cell-centered hyperbolic/parabolic GLM cleaning. Independent Athena++ uses HLLD, PLM and RK2. Linked references: Orszag–Tang: CT, GLM and independent Athena++ — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Brio–Wu against an independent HLLD implementation — references and checks; Shu–Osher: independent reference and mesh refinement — references and checks; GLM longitudinal mode: analytic damping — references and checks. Scope of linked resources: Measure density/By L1 error, mass/energy drift and positivity on 16²/32²/64². Check the independent 128²/256² reference and conservatively restrict its fine-cell averages. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Brio–Wu against an independent HLLD implementation; Shu–Osher: independent reference and mesh refinement; GLM longitudinal mode: analytic damping. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++. Scope of linked resources: The saved validation figure for this execution itself.",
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
      "title": "Independent fluid/MHD comparisons and CT/GLM",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-mhd"
    },
    "coverage": "Resource metadata for chapter validation-mhd. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_mhd.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-mhd-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Independent fluid/MHD comparisons and CT/GLM\". Linked methods: Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; MUSCL reconstruction. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Reuse the published first-order Rusanov/forward-Euler solvers: shared corner-EMF discrete curl for CT and cell-centered hyperbolic/parabolic GLM cleaning. Independent Athena++ uses HLLD, PLM and RK2. Linked references: Orszag–Tang: CT, GLM and independent Athena++ — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Brio–Wu against an independent HLLD implementation — references and checks; Shu–Osher: independent reference and mesh refinement — references and checks; GLM longitudinal mode: analytic damping — references and checks. Scope of linked resources: Measure density/By L1 error, mass/energy drift and positivity on 16²/32²/64². Check the independent 128²/256² reference and conservatively restrict its fine-cell averages. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Brio–Wu against an independent HLLD implementation; Shu–Osher: independent reference and mesh refinement; GLM longitudinal mode: analytic damping. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++. Scope of linked resources: The saved validation figure for this execution itself.",
        "keywords": [
          "chapter",
          "validation-mhd",
          "流体・MHDの独立照合とCT／GLM",
          "Independent fluid/MHD comparisons and CT/GLM",
          "nma-chapter-validation-mhd"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Independent fluid/MHD comparisons and CT/GLM",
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
  "id": "nma-chapter-validation-mhd",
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
    "validation-mhd",
    "流体・MHDの独立照合とCT／GLM",
    "Independent fluid/MHD comparisons and CT/GLM",
    "nma-chapter-validation-mhd"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Independent fluid/MHD comparisons and CT/GLM",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-mhd",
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

# Independent fluid/MHD comparisons and CT/GLM

NaN metadata entry for the chapter "Independent fluid/MHD comparisons and CT/GLM". Linked methods: Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; MUSCL reconstruction. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Reuse the published first-order Rusanov/forward-Euler solvers: shared corner-EMF discrete curl for CT and cell-centered hyperbolic/parabolic GLM cleaning. Independent Athena++ uses HLLD, PLM and RK2. Linked references: Orszag–Tang: CT, GLM and independent Athena++ — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Brio–Wu against an independent HLLD implementation — references and checks; Shu–Osher: independent reference and mesh refinement — references and checks; GLM longitudinal mode: analytic damping — references and checks. Scope of linked resources: Measure density/By L1 error, mass/energy drift and positivity on 16²/32²/64². Check the independent 128²/256² reference and conservatively restrict its fine-cell averages. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Brio–Wu against an independent HLLD implementation; Shu–Osher: independent reference and mesh refinement; GLM longitudinal mode: analytic damping. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++. Scope of linked resources: The saved validation figure for this execution itself.

## Identity and scope

- Card ID: nma-chapter-validation-mhd
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-mhd
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

流体・MHDの独立照合とCT／GLM



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
