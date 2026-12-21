---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"CT and GLM: matched controls, independent checks and grid/time convergence\". Linked methods: Constrained transport / CT; GLM divergence cleaning; Constrained transport / CT; GLM divergence cleaning. Scope of linked resources: CT and GLM are explicitly bound by the ct-glm-smooth-convergence release example. Matching LLF coefficients and time steps still compares whole discretizations with different magnetic placement, corner EMF averaging and normal-field handling. This solenoidal physical example is distinct from active-cleaning measurements in the separate nonphysical constraint control. Linked equations: Ideal magnetohydrodynamics; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Planar ideal MHD on a periodic unit square with gamma=5/3 and mu0=1. The exact solution translates a constructed magnetostatic equilibrium at constant velocity; it is neither a forced manufactured solution nor the standard circularly polarized Alfvén wave. The execution example supplies the GLM auxiliary equation and explicit conserved cell averages. Linked references: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium — references and comparison conditions; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium — references and checks; Orszag–Tang: matched CT/GLM and converged independent references — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control — references and checks. Scope of linked resources: Compare spatial errors against conserved cell averages of the constructed exact solution. Independent DOP853 integration of the same fixed spatial RHS checks temporal error and is not a separate spatial solver. The existing 18-case reference-solution library has no card for this constructed solution, so use the bound example’s equations, results and source rather than borrowing another problem’s reference card. Linked code: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Orszag–Tang: matched CT/GLM and converged independent references; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control. Scope of linked resources: Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence. Linked figures: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Orszag–Tang: matched CT/GLM and converged independent references; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-mhd-convergence",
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
      "en": "CT and GLM: matched controls, independent checks and grid/time convergence",
      "ja": "CTとGLM：同条件の独立照合・格子・時間収束"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-mhd-convergence. See the original record for evidence and limitations."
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
        "id": "validation-mhd-convergence",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "ct-glm-smooth-convergence",
                "method_ids": [
                  "ct",
                  "glm"
                ],
                "name": {
                  "en": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
                  "ja": "CT・GLM：移動する磁気静力学平衡の格子・時間収束"
                },
                "note": {
                  "en": "Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence.",
                  "ja": "非零の磁気力と圧力勾配が釣り合う構成厳密解を使い、同じ初期セル状態・流束の速度上界・刻み列でCT/GLMを比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-smooth-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-smooth-convergence/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "ct-glm-ot-convergence",
                "method_ids": [
                  "ct",
                  "glm"
                ],
                "name": {
                  "en": "Orszag–Tang: matched CT/GLM and converged independent references",
                  "ja": "Orszag–Tang：条件を揃えたCT・GLMと独立参照の収束"
                },
                "note": {
                  "en": "Run CT/GLM with the same OT initial cell averages and dt sequence, comparing with separately executed Athena++ references whose mesh/time sensitivities are separated.",
                  "ja": "同じOT初期セル平均と同じdt列でCT/GLMを計算し、別に実行したAthena++の格子・時間感度を分離した参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "ct-glm-constraint-control",
                "method_ids": [
                  "ct",
                  "glm"
                ],
                "name": {
                  "en": "Initial-constraint preservation by CT and active GLM cleaning: nonphysical control",
                  "ja": "CTの初期制約保持とGLMの能動的cleaning：非物理診断対照"
                },
                "note": {
                  "en": "Intentionally begin with the same non-solenoidal cell B, checking that CT does not remove the initial defect and calibrating GLM’s B/psi response. This diagnostic adds no physical problem.",
                  "ja": "故意にdiv B≠0とした同じcell磁場で、CTが初期違反を除去しないこととGLMのB/ψ応答を確認します。物理問題数へ加算しない診断対照です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-constraint-control/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-constraint-control/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "advected-magnetostatic-equilibrium",
                "id": "mhd",
                "name": {
                  "en": "Ideal magnetohydrodynamics",
                  "ja": "理想MHD"
                },
                "note": {
                  "en": "Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Planar ideal MHD on a periodic unit square with gamma=5/3 and mu0=1. The exact solution translates a constructed magnetostatic equilibrium at constant velocity; it is neither a forced manufactured solution nor the standard circularly polarized Alfvén wave. The execution example supplies the GLM auxiliary equation and explicit conserved cell averages.",
                  "ja": "透磁率を1とする理想MHDの代表形。Eは熱・運動・磁場を含む全エネルギー密度。解説でCT・GLMと発散の測り方、HLLDテストへ進めます。 周期単位正方形・γ=5/3・μ0=1の平面理想MHDを扱います。構成した磁気静力学平衡を一定速度で移流する厳密解で、外力による製造解や標準円偏光Alfvén波とは異なります。GLMの補助方程式と具体的な保存変数セル平均は、実行例の式・入力・コードを参照してください。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#mhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#mhd-ja"
                }
              },
              {
                "id": "formulation-ct-glm-smooth-convergence",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Both use piecewise constants, the same fixed Rusanov speed alpha3 and forward Euler. CT uses face B/shared arithmetic corner EMFs; GLM uses cell B/psi with fixed ch3 and physical damping rate kappa2. All meshes use384 steps and identical CT/GLM dt sequences; initial reconstructed CT cell B matches GLM cell B.",
                  "ja": "両法とも区分定数・同じ固定Rusanov速度α=3・前進Eulerです。CTは面Bと共有算術corner EMF、GLMはcell B/ψとch=3・物理減衰率κ=2を使用。全格子で同じ384刻み、両法のdt列も同一です。CT面平均から復元した初期cell BとGLM初期Bが一致します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-smooth-convergence/?lang=en#ct-glm-smooth-convergence-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-smooth-convergence/?lang=ja#ct-glm-smooth-convergence-ja-algorithm"
                }
              },
              {
                "id": "formulation-ct-glm-ot-convergence",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Primary runs use fixed alpha=ch=3 Rusanov/forward Euler and grid-independent GLM kappa2. Independent C++ Athena++ uses HLLD/PLM/RK2/upwind CT. Continuous initial fields agree; Athena’s face/primitive discretization is not identical.",
                  "ja": "主計算は固定α=ch=3のRusanovと前進Euler、GLMκ=2は格子に依存しません。独立C++ Athena++はHLLD・PLM・RK2・upwind CTです。同じ連続初期値を用いますが、Athenaのface/primitive離散化は主計算と完全同一ではありません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=en#ct-glm-ot-convergence-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=ja#ct-glm-ot-convergence-ja-algorithm"
                }
              },
              {
                "id": "formulation-ct-glm-constraint-control",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use the same fully coupled MHD code. With y-invariance andBy=vy=0, the GLM Bx/psi subsystem decouples from fluid feedback, allowing a separately constructed2x2 discrete Fourier symbol and forward-Euler matrix power. Compare kappa2/0 at identical dt and LLF viscosity, separating B/psi phase exchange from physical damping.",
                  "ja": "同じ完全結合MHDコードを使用。y不変・By=vy=0ではGLMのBx/ψ系が流体応答から独立するため、離散Fourier記号の2×2行列と前進Euler行列冪を別に構成します。κ=2とκ=0を同じdt・LLF粘性で比較し、Bxだけの減少を物理減衰と取り違えません。"
                },
                "role": "diagnostic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-constraint-control/?lang=en#ct-glm-constraint-control-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-constraint-control/?lang=ja#ct-glm-constraint-control-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "advected-magnetostatic-equilibrium",
                "image": {
                  "caption": {
                    "en": "Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence.",
                    "ja": "非零の磁気力と圧力勾配が釣り合う構成厳密解を使い、同じ初期セル状態・流束の速度上界・刻み列でCT/GLMを比較します。"
                  },
                  "height": 1147,
                  "sha256": "ba2ace7b67cc93b4990069a43250de481d998b7e18742e0911748c605fce721b",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-smooth-convergence.png",
                  "width": 2015
                },
                "name": {
                  "en": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
                  "ja": "CT・GLM：移動する磁気静力学平衡の格子・時間収束"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advected-magnetostatic-equilibrium/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advected-magnetostatic-equilibrium/?lang=ja"
                }
              },
              {
                "id": "ct-glm-smooth-convergence",
                "image": {
                  "caption": {
                    "en": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium: saved validation figure for this execution.",
                    "ja": "CT・GLM：移動する磁気静力学平衡の格子・時間収束：この実行例の保存済み検証図。"
                  },
                  "height": 1147,
                  "kind": "case-validation",
                  "sha256": "ba2ace7b67cc93b4990069a43250de481d998b7e18742e0911748c605fce721b",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-smooth-convergence.png",
                  "width": 2015
                },
                "name": {
                  "en": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
                  "ja": "CT・GLM：移動する磁気静力学平衡の格子・時間収束"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "advected-magnetostatic-equilibrium",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-smooth-convergence.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-smooth-convergence.png"
                }
              },
              {
                "id": "ct-glm-ot-convergence",
                "image": {
                  "caption": {
                    "en": "Orszag–Tang: matched CT/GLM and converged independent references: saved validation figure for this execution.",
                    "ja": "Orszag–Tang：条件を揃えたCT・GLMと独立参照の収束：この実行例の保存済み検証図。"
                  },
                  "height": 1147,
                  "kind": "case-validation",
                  "sha256": "d8b498925ef3fd099b3ec8e5b51fc35ec6033d94a5cc21e2d664e99bdd42dfe2",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-ot-convergence.png",
                  "width": 2015
                },
                "name": {
                  "en": "Orszag–Tang: matched CT/GLM and converged independent references",
                  "ja": "Orszag–Tang：条件を揃えたCT・GLMと独立参照の収束"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "orszag-tang",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-ot-convergence.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-ot-convergence.png"
                }
              },
              {
                "id": "ct-glm-constraint-control",
                "image": {
                  "caption": {
                    "en": "Initial-constraint preservation by CT and active GLM cleaning: nonphysical control: saved validation figure for this execution.",
                    "ja": "CTの初期制約保持とGLMの能動的cleaning：非物理診断対照：この実行例の保存済み検証図。"
                  },
                  "height": 1116,
                  "kind": "case-validation",
                  "sha256": "a16bf22ab58330a8a6612a9da16780d4e53999f4fa2606350dbad19b65c33824",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-constraint-control.png",
                  "width": 1705
                },
                "name": {
                  "en": "Initial-constraint preservation by CT and active GLM cleaning: nonphysical control",
                  "ja": "CTの初期制約保持とGLMの能動的cleaning：非物理診断対照"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": null,
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-constraint-control.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-constraint-control.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "advected-magnetostatic-equilibrium",
                "id": "ct",
                "name": {
                  "en": "Constrained transport / CT",
                  "ja": "制約輸送法／CT"
                },
                "note": {
                  "en": "CT and GLM are explicitly bound by the ct-glm-smooth-convergence release example. Matching LLF coefficients and time steps still compares whole discretizations with different magnetic placement, corner EMF averaging and normal-field handling. This solenoidal physical example is distinct from active-cleaning measurements in the separate nonphysical constraint control.",
                  "ja": "この問題に明示的に対応するct-glm-smooth-convergence配布例のCTとGLMです。同じLLF係数と時間刻みを使っても、磁場配置・角電場平均・法線場の扱いが異なる離散系全体の比較です。この発散ゼロの物理例を、別の非物理制約対照で測った能動的なcleaning性能と同一視しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=ja"
                }
              },
              {
                "context_problem_id": "advected-magnetostatic-equilibrium",
                "id": "glm",
                "name": {
                  "en": "GLM divergence cleaning",
                  "ja": "GLM発散クリーニング"
                },
                "note": {
                  "en": "CT and GLM are explicitly bound by the ct-glm-smooth-convergence release example. Matching LLF coefficients and time steps still compares whole discretizations with different magnetic placement, corner EMF averaging and normal-field handling. This solenoidal physical example is distinct from active-cleaning measurements in the separate nonphysical constraint control.",
                  "ja": "この問題に明示的に対応するct-glm-smooth-convergence配布例のCTとGLMです。同じLLF係数と時間刻みを使っても、磁場配置・角電場平均・法線場の扱いが異なる離散系全体の比較です。この発散ゼロの物理例を、別の非物理制約対照で測った能動的なcleaning性能と同一視しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=ja"
                }
              },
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
              }
            ],
            "references": [
              {
                "id": "problem-advected-magnetostatic-equilibrium",
                "name": {
                  "en": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium — references and comparison conditions",
                  "ja": "CT・GLM：移動する磁気静力学平衡の格子・時間収束：参照・比較条件"
                },
                "note": {
                  "en": "Compare spatial errors against conserved cell averages of the constructed exact solution. Independent DOP853 integration of the same fixed spatial RHS checks temporal error and is not a separate spatial solver. The existing 18-case reference-solution library has no card for this constructed solution, so use the bound example’s equations, results and source rather than borrowing another problem’s reference card.",
                  "ja": "構成厳密解の保存変数セル平均と格子誤差を比較します。固定した空間RHSを独立DOP853時間積分で解いた参照は時間誤差の確認用であり、別の空間ソルバーとは呼びません。18件の既存参照解ライブラリにはこの構成解のカードがないため、別問題の参照カードを流用せず、該当実行例の式・結果・ソースへ案内します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advected-magnetostatic-equilibrium/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advected-magnetostatic-equilibrium/?lang=ja#references-ja"
                }
              },
              {
                "id": "validation-ct-glm-smooth-convergence",
                "name": {
                  "en": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium — references and checks",
                  "ja": "CT・GLM：移動する磁気静力学平衡の格子・時間収束：参照・検証"
                },
                "note": {
                  "en": "Measure conserved-variable L1/L2/Linf errors and observed orders at16²/32²/64². Compare finest-grid step doubling with.1 of the spatial error. At fixed8², compare16/32/64/128 steps with doubly refined DOP853 tolerances/max steps. Record mass/E, positivity, native CT divergence, common cell divergence and psi.",
                  "ja": "16²/32²/64²の保存変数L1/L2/L∞誤差と観測次数を測ります。最細格子の刻み倍増差を空間誤差の.1以下と比較。時間収束は固定8²で16/32/64/128刻みを、許容誤差・最大刻みを二重に細分したDOP853へ照合します。質量・E、正値性、native CT divと共通cell div、ψも記録します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-smooth-convergence/?lang=en#ct-glm-smooth-convergence-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-smooth-convergence/?lang=ja#ct-glm-smooth-convergence-ja-validation"
                }
              },
              {
                "id": "validation-ct-glm-ot-convergence",
                "name": {
                  "en": "Orszag–Tang: matched CT/GLM and converged independent references — references and checks",
                  "ja": "Orszag–Tang：条件を揃えたCT・GLMと独立参照の収束：参照・検証"
                },
                "note": {
                  "en": "Measure density/magnetic L1 error, mesh improvement, positivity, conservation and div/psi. Athena256²/512² both useCFL.15; fixed512² CFL.3/.15 checks reference time sensitivity, with increments compared against.1 of primary error. At fixed16², compare primary time refinement with separately executed DOP853 and check finest-grid step doubling.",
                  "ja": "密度・磁場L1誤差、格子改善、正値性、保存量とdiv/ψを測定。Athena256²/512²はともにCFL=.15、512²のCFL=.3/.15差で参照の時間感度を確認し、両増分が主計算誤差の.1以下か判定します。主計算の固定16²での時間収束を別実行DOP853へ照合し、最細格子の刻み倍増差も確認します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=en#ct-glm-ot-convergence-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=ja#ct-glm-ot-convergence-ja-validation"
                }
              },
              {
                "context_execution_id": "ct-glm-ot-convergence",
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
                "id": "validation-ct-glm-constraint-control",
                "name": {
                  "en": "Initial-constraint preservation by CT and active GLM cleaning: nonphysical control — references and checks",
                  "ja": "CTの初期制約保持とGLMの能動的cleaning：非物理診断対照：参照・検証"
                },
                "note": {
                  "en": "Check preservation of the initial CT defect, nonzero GLM psi, independent FE agreement for bothBx/psi, positive density/pressure, and conserved physical E/mass. Test the kappa2/0 ratio of auxiliary wave energy W=mean(Bx²+psi²/ch²), separating FE, semidiscrete-exponential and continuum-Fourier references.",
                  "ja": "CT native divの初期違反保持、GLMのψ励起、Bx/ψ双方の独立FE参照一致、密度・圧力正値性、物理的総E/質量保存を確認。補助波エネルギーW=〈Bx²+ψ²/ch²〉のκ2/κ0比を判定し、半離散行列指数と連続Fourier解も区別して表示します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-constraint-control/?lang=en#ct-glm-constraint-control-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-constraint-control/?lang=ja#ct-glm-constraint-control-ja-validation"
                }
              }
            ]
          },
          "id": "validation-mhd-convergence",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-mhd-convergence/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mhd-convergence/"
        },
        "title": {
          "en": "CT and GLM: matched controls, independent checks and grid/time convergence",
          "ja": "CTとGLM：同条件の独立照合・格子・時間収束"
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
        "pointer": "/chapters/validation-mhd-convergence",
        "record_sha256": "0f4b863bb418cfef206b83846e757f76161812f1f978b90a4c54dc10044a901f",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-mhd-convergence/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mhd-convergence/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"CT and GLM: matched controls, independent checks and grid/time convergence\". Linked methods: Constrained transport / CT; GLM divergence cleaning; Constrained transport / CT; GLM divergence cleaning. Scope of linked resources: CT and GLM are explicitly bound by the ct-glm-smooth-convergence release example. Matching LLF coefficients and time steps still compares whole discretizations with different magnetic placement, corner EMF averaging and normal-field handling. This solenoidal physical example is distinct from active-cleaning measurements in the separate nonphysical constraint control. Linked equations: Ideal magnetohydrodynamics; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Planar ideal MHD on a periodic unit square with gamma=5/3 and mu0=1. The exact solution translates a constructed magnetostatic equilibrium at constant velocity; it is neither a forced manufactured solution nor the standard circularly polarized Alfvén wave. The execution example supplies the GLM auxiliary equation and explicit conserved cell averages. Linked references: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium — references and comparison conditions; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium — references and checks; Orszag–Tang: matched CT/GLM and converged independent references — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control — references and checks. Scope of linked resources: Compare spatial errors against conserved cell averages of the constructed exact solution. Independent DOP853 integration of the same fixed spatial RHS checks temporal error and is not a separate spatial solver. The existing 18-case reference-solution library has no card for this constructed solution, so use the bound example’s equations, results and source rather than borrowing another problem’s reference card. Linked code: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Orszag–Tang: matched CT/GLM and converged independent references; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control. Scope of linked resources: Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence. Linked figures: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Orszag–Tang: matched CT/GLM and converged independent references; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "CT and GLM: matched controls, independent checks and grid/time convergence",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-mhd-convergence"
    },
    "coverage": "Resource metadata for chapter validation-mhd-convergence. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_mhd_convergence.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-mhd-convergence-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"CT and GLM: matched controls, independent checks and grid/time convergence\". Linked methods: Constrained transport / CT; GLM divergence cleaning; Constrained transport / CT; GLM divergence cleaning. Scope of linked resources: CT and GLM are explicitly bound by the ct-glm-smooth-convergence release example. Matching LLF coefficients and time steps still compares whole discretizations with different magnetic placement, corner EMF averaging and normal-field handling. This solenoidal physical example is distinct from active-cleaning measurements in the separate nonphysical constraint control. Linked equations: Ideal magnetohydrodynamics; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Planar ideal MHD on a periodic unit square with gamma=5/3 and mu0=1. The exact solution translates a constructed magnetostatic equilibrium at constant velocity; it is neither a forced manufactured solution nor the standard circularly polarized Alfvén wave. The execution example supplies the GLM auxiliary equation and explicit conserved cell averages. Linked references: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium — references and comparison conditions; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium — references and checks; Orszag–Tang: matched CT/GLM and converged independent references — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control — references and checks. Scope of linked resources: Compare spatial errors against conserved cell averages of the constructed exact solution. Independent DOP853 integration of the same fixed spatial RHS checks temporal error and is not a separate spatial solver. The existing 18-case reference-solution library has no card for this constructed solution, so use the bound example’s equations, results and source rather than borrowing another problem’s reference card. Linked code: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Orszag–Tang: matched CT/GLM and converged independent references; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control. Scope of linked resources: Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence. Linked figures: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Orszag–Tang: matched CT/GLM and converged independent references; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-mhd-convergence",
          "CTとGLM：同条件の独立照合・格子・時間収束",
          "CT and GLM: matched controls, independent checks and grid/time convergence",
          "nma-chapter-validation-mhd-convergence"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "CT and GLM: matched controls, independent checks and grid/time convergence",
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
  "id": "nma-chapter-validation-mhd-convergence",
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
    "validation-mhd-convergence",
    "CTとGLM：同条件の独立照合・格子・時間収束",
    "CT and GLM: matched controls, independent checks and grid/time convergence",
    "nma-chapter-validation-mhd-convergence"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "CT and GLM: matched controls, independent checks and grid/time convergence",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-mhd-convergence",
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

# CT and GLM: matched controls, independent checks and grid/time convergence

NaN metadata entry for the chapter "CT and GLM: matched controls, independent checks and grid/time convergence". Linked methods: Constrained transport / CT; GLM divergence cleaning; Constrained transport / CT; GLM divergence cleaning. Scope of linked resources: CT and GLM are explicitly bound by the ct-glm-smooth-convergence release example. Matching LLF coefficients and time steps still compares whole discretizations with different magnetic placement, corner EMF averaging and normal-field handling. This solenoidal physical example is distinct from active-cleaning measurements in the separate nonphysical constraint control. Linked equations: Ideal magnetohydrodynamics; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Planar ideal MHD on a periodic unit square with gamma=5/3 and mu0=1. The exact solution translates a constructed magnetostatic equilibrium at constant velocity; it is neither a forced manufactured solution nor the standard circularly polarized Alfvén wave. The execution example supplies the GLM auxiliary equation and explicit conserved cell averages. Linked references: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium — references and comparison conditions; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium — references and checks; Orszag–Tang: matched CT/GLM and converged independent references — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control — references and checks. Scope of linked resources: Compare spatial errors against conserved cell averages of the constructed exact solution. Independent DOP853 integration of the same fixed spatial RHS checks temporal error and is not a separate spatial solver. The existing 18-case reference-solution library has no card for this constructed solution, so use the bound example’s equations, results and source rather than borrowing another problem’s reference card. Linked code: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Orszag–Tang: matched CT/GLM and converged independent references; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control. Scope of linked resources: Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence. Linked figures: CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Orszag–Tang: matched CT/GLM and converged independent references; Initial-constraint preservation by CT and active GLM cleaning: nonphysical control. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-mhd-convergence
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-mhd-convergence
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

CTとGLM：同条件の独立照合・格子・時間収束



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
