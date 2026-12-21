---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"MHD: constrained transport and divergence cleaning\". Linked methods: Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; MUSCL reconstruction; Heun / SSPRK(2,2); HLLD MHD Riemann solver; MUSCL reconstruction; HLLD MHD Riemann solver; HLLE / Einfeldt wave speeds; MUSCL reconstruction; Heun / SSPRK(2,2); Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; HLLE / Einfeldt wave speeds; MUSCL reconstruction; Heun / SSPRK(2,2); HLLD MHD Riemann solver; MUSCL reconstruction. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; This execution’s formulation and conditions. Scope of linked resources: Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Orszag–Tang vortex (CT/GLM/error variants merged) — references and comparison conditions; Late Orszag-Tang: independent finite-grid density/pressure reference; Brio–Wu shock tube — references and comparison conditions; Circularly polarized Alfvén wave — references and comparison conditions; Circular Alfven wave: analytic full-state conserved cell means; Magnetic field-loop advection — references and comparison conditions; Magnetic loop: pinned independent Athena++ final-field reference; Brio–Wu: HLLD and a conservatively restricted numerical reference — references and checks. Scope of linked resources: Check conservation, divergence appropriate to each discrete layout, and separately run Athena++ numerical references. These are not exact solutions of the nonlinear MHD problem. Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify Athena++ with two grids and a half-CFL probe. Conservatively restrict final conserved states and separate reference sensitivity from primary error. Common-cell divergence and primary native-face divergence are distinct checks. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Orszag–Tang: matched CT/GLM and converged independent references; Late Orszag-Tang: independent reference and compression structure; Brio–Wu: HLLD and a conservatively restricted numerical reference; Brio–Wu against an independent HLLD implementation; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++. Linked figures: Orszag–Tang vortex (CT/GLM/error variants merged); Brio–Wu shock tube; Circularly polarized Alfvén wave; Magnetic field-loop advection. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "mhd",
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
      "en": "MHD: constrained transport and divergence cleaning",
      "ja": "MHD：制約輸送法と発散クリーニング"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter mhd. See the original record for evidence and limitations."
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
        "id": "mhd",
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
                "id": "postshock-orszag-tang",
                "method_ids": [
                  "hlld",
                  "muscl",
                  "heun",
                  "ct"
                ],
                "name": {
                  "en": "Late Orszag-Tang: independent reference and compression structure",
                  "ja": "後期Orszag–Tang：独立参照と圧縮構造"
                },
                "note": {
                  "en": "Evolve compressible ideal-MHD Orszag-Tang to T.2 and check density/pressure in interacting compression/shock structure against an independent finite-grid reference.",
                  "ja": "圧縮性理想MHDのOrszag–TangをT=.2まで進め、相互作用する圧縮・衝撃波構造の密度と圧力を独立有限格子参照で検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "brio-wu",
                "method_ids": [
                  "hlld",
                  "muscl"
                ],
                "name": {
                  "en": "Brio–Wu: HLLD and a conservatively restricted numerical reference",
                  "ja": "Brio–Wu：HLLDと保存的に粗視化した数値参照"
                },
                "note": {
                  "en": "Evolve the one-dimensional γ=2 ideal-MHD shock tube with Bx=0.75 to t=0.1. Compare 64/128-cell HLLD/MC/SSPRK2 with a 512-cell numerical reference, recording density, pressure, longitudinal field, balances and fallback counts.",
                  "ja": "γ=2、Bx=0.75の1次元理想MHD衝撃波管をt=0.1まで計算。HLLD＋MC＋SSPRK2の64/128セルを512セルの数値参照と比較し、密度・圧力・縦磁場・保存収支・切替回数を記録する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/brio-wu/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/brio-wu/?lang=ja"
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
                "id": "circular-alfven-refinement",
                "method_ids": [
                  "hlld",
                  "muscl",
                  "heun"
                ],
                "name": {
                  "en": "Circular Alfven wave: full-state refinement",
                  "ja": "円偏波Alfvén波：全成分の格子収束"
                },
                "note": {
                  "en": "Evolve all eight conserved variables and compare circular polarization, including nonzero Bz/vz, against analytic cell means.",
                  "ja": "全8保存変数を進め、非零のBz・vzを含む円偏波を解析セル平均と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "magnetic-loop-independent",
                "method_ids": [
                  "hlld",
                  "muscl",
                  "heun",
                  "ct"
                ],
                "name": {
                  "en": "Magnetic loop: independent 2D reference and refinement",
                  "ja": "磁場ループ：独立2次元参照と細分化"
                },
                "note": {
                  "en": "Compare genuine 2D magnetic-loop transport with final conserved fields from independent Athena++, qualified in space and time.",
                  "ja": "実際の2次元磁場ループ輸送を、別実装Athena++の空間・時間感度を検査した終端保存場と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "orszag-tang",
                "id": "mhd",
                "name": {
                  "en": "Ideal magnetohydrodynamics",
                  "ja": "理想MHD"
                },
                "note": {
                  "en": "Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "透磁率を1とする理想MHDの代表形。Eは熱・運動・磁場を含む全エネルギー密度。解説でCT・GLMと発散の測り方、HLLDテストへ進めます。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#mhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#mhd-ja"
                }
              },
              {
                "context_problem_id": "brio-wu",
                "id": "mhd",
                "name": {
                  "en": "Ideal magnetohydrodynamics",
                  "ja": "理想MHD"
                },
                "note": {
                  "en": "Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "透磁率を1とする理想MHDの代表形。Eは熱・運動・磁場を含む全エネルギー密度。解説でCT・GLMと発散の測り方、HLLDテストへ進めます。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#mhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#mhd-ja"
                }
              },
              {
                "context_problem_id": "circular-alfven",
                "id": "mhd",
                "name": {
                  "en": "Ideal magnetohydrodynamics",
                  "ja": "理想MHD"
                },
                "note": {
                  "en": "Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "透磁率を1とする理想MHDの代表形。Eは熱・運動・磁場を含む全エネルギー密度。解説でCT・GLMと発散の測り方、HLLDテストへ進めます。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#mhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#mhd-ja"
                }
              },
              {
                "context_problem_id": "magnetic-loop",
                "id": "mhd",
                "name": {
                  "en": "Ideal magnetohydrodynamics",
                  "ja": "理想MHD"
                },
                "note": {
                  "en": "Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "透磁率を1とする理想MHDの代表形。Eは熱・運動・磁場を含む全エネルギー密度。解説でCT・GLMと発散の測り方、HLLDテストへ進めます。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#mhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#mhd-ja"
                }
              },
              {
                "id": "mhd",
                "name": {
                  "en": "Ideal magnetohydrodynamics",
                  "ja": "理想MHD"
                },
                "note": {
                  "en": "Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests.",
                  "ja": "透磁率を1とする理想MHDの代表形。Eは熱・運動・磁場を含む全エネルギー密度。解説でCT・GLMと発散の測り方、HLLDテストへ進めます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#mhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#mhd-ja"
                }
              },
              {
                "id": "formulation-brio-wu",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "[0,1], initial jump x=0.5, t=0.1. HLLD/MC/SSPRK2 is compared after conservative block averaging of the 512-cell result; this same-solver numerical reference is not an exact MHD solution.",
                  "ja": "[0,1]、初期不連続x=0.5、t=0.1。HLLD・MC再構成・SSPRK2で、512セルの保存量をブロック平均して比較する。同一ソルバーの数値参照であり厳密MHD解ではない。"
                },
                "role": "problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-brio-wu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-brio-wu-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "orszag-tang",
                "image": {
                  "caption": {
                    "en": "Stored CT frame representing the merged CT/GLM problem.",
                    "ja": "CT・GLMを統合した1問題のうち、CTの保存フレームを代表表示。"
                  },
                  "height": 640,
                  "sha256": "38c260ae5d3a5031e733b365eb00c6ea04c9182a059a317bd1735e0c3dc0e6af",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/movies/orszag-tang-ct/frame-080.webp",
                  "width": 960
                },
                "name": {
                  "en": "Orszag–Tang vortex (CT/GLM/error variants merged)",
                  "ja": "Orszag–Tang渦（CT・GLM・発散誤差摂動を統合）"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=ja"
                }
              },
              {
                "id": "brio-wu",
                "image": {
                  "caption": {
                    "en": "Stored Brio–Wu shock-tube comparison.",
                    "ja": "保存済みBrio–Wu衝撃波管の比較図。"
                  },
                  "height": 980,
                  "sha256": "9702508c0d5c9210f1a7df3351ca605c5cfb0e78bef5f2158bbece6018b83b82",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/mhd-tests/brio-wu.png",
                  "width": 1400
                },
                "name": {
                  "en": "Brio–Wu shock tube",
                  "ja": "Brio–Wu衝撃波管"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/brio-wu/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/brio-wu/?lang=ja"
                }
              },
              {
                "id": "circular-alfven",
                "image": {
                  "caption": {
                    "en": "Stored circularly polarized Alfvén-wave comparison.",
                    "ja": "保存済み円偏波Alfvén波の誤差・収束比較。"
                  },
                  "height": 630,
                  "sha256": "59a8cd9131e3b5ea278b3bda97b9995f7324315c11c9a6606eb411cca3917e9e",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/mhd-tests/alfven.png",
                  "width": 1400
                },
                "name": {
                  "en": "Circularly polarized Alfvén wave",
                  "ja": "円偏波Alfvén波"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=ja"
                }
              },
              {
                "id": "magnetic-loop",
                "image": {
                  "caption": {
                    "en": "Stored computed fields for magnetic-loop advection.",
                    "ja": "保存済み磁場ループ移流の計算場。"
                  },
                  "height": 896,
                  "sha256": "ae99ce992228c257747d74ebbcbea8c1ecf61acf64185bb7fc1718e2857c9655",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/mhd-tests/field-loop.png",
                  "width": 1540
                },
                "name": {
                  "en": "Magnetic field-loop advection",
                  "ja": "磁場ループの移流"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "orszag-tang",
                "id": "ct",
                "name": {
                  "en": "Constrained transport / CT",
                  "ja": "制約輸送法／CT"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=ja"
                }
              },
              {
                "context_problem_id": "orszag-tang",
                "id": "glm",
                "name": {
                  "en": "GLM divergence cleaning",
                  "ja": "GLM発散クリーニング"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=ja"
                }
              },
              {
                "context_problem_id": "orszag-tang",
                "id": "hlld",
                "name": {
                  "en": "HLLD MHD Riemann solver",
                  "ja": "HLLDのMHDリーマン解法"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=ja"
                }
              },
              {
                "context_problem_id": "orszag-tang",
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "context_problem_id": "orszag-tang",
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              },
              {
                "context_problem_id": "brio-wu",
                "id": "hlld",
                "name": {
                  "en": "HLLD MHD Riemann solver",
                  "ja": "HLLDのMHDリーマン解法"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=ja"
                }
              },
              {
                "context_problem_id": "brio-wu",
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "context_problem_id": "circular-alfven",
                "id": "hlld",
                "name": {
                  "en": "HLLD MHD Riemann solver",
                  "ja": "HLLDのMHDリーマン解法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=ja"
                }
              },
              {
                "context_problem_id": "circular-alfven",
                "id": "hlle",
                "name": {
                  "en": "HLLE / Einfeldt wave speeds",
                  "ja": "HLLE／Einfeldt波速"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=ja"
                }
              },
              {
                "context_problem_id": "circular-alfven",
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "context_problem_id": "circular-alfven",
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              },
              {
                "context_problem_id": "magnetic-loop",
                "id": "ct",
                "name": {
                  "en": "Constrained transport / CT",
                  "ja": "制約輸送法／CT"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=ja"
                }
              },
              {
                "context_problem_id": "magnetic-loop",
                "id": "glm",
                "name": {
                  "en": "GLM divergence cleaning",
                  "ja": "GLM発散クリーニング"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=ja"
                }
              },
              {
                "context_problem_id": "magnetic-loop",
                "id": "hlld",
                "name": {
                  "en": "HLLD MHD Riemann solver",
                  "ja": "HLLDのMHDリーマン解法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=ja"
                }
              },
              {
                "context_problem_id": "magnetic-loop",
                "id": "hlle",
                "name": {
                  "en": "HLLE / Einfeldt wave speeds",
                  "ja": "HLLE／Einfeldt波速"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=ja"
                }
              },
              {
                "context_problem_id": "magnetic-loop",
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "context_problem_id": "magnetic-loop",
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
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
                "id": "problem-orszag-tang",
                "name": {
                  "en": "Orszag–Tang vortex (CT/GLM/error variants merged) — references and comparison conditions",
                  "ja": "Orszag–Tang渦（CT・GLM・発散誤差摂動を統合）：参照・比較条件"
                },
                "note": {
                  "en": "Check conservation, divergence appropriate to each discrete layout, and separately run Athena++ numerical references. These are not exact solutions of the nonlinear MHD problem. Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify Athena++ with two grids and a half-CFL probe. Conservatively restrict final conserved states and separate reference sensitivity from primary error. Common-cell divergence and primary native-face divergence are distinct checks.",
                  "ja": "保存則・各離散配置に対応する磁場発散と、別実行のAthena++数値参照を確認します。この非線形MHD問題の厳密解を提供するものではありません。 実行前契約で47pytest・全12計算を固定。3格子と最細格子の時間刻み半減を分離し、全段の正値性・有限性、保存量、Courant数、5時刻の実場を保存します。Athena++の2格子と刻み半減で参照を検定。終端保存変数を保守的に粗視化し、誤差と参照感度を分離します。共通セル発散と主計算の固有面発散は別の検査です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "orszag-tang",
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
                "id": "problem-brio-wu",
                "name": {
                  "en": "Brio–Wu shock tube — references and comparison conditions",
                  "ja": "Brio–Wu衝撃波管：参照・比較条件"
                },
                "note": {
                  "en": "Distinguish a finer-grid reference from the same code and an independent Athena++ reference. For coplanar γ=2 Brio–Wu, no exact solution or universal uniqueness is claimed.",
                  "ja": "同一コードの細格子数値参照と独立Athena++参照を区別します。共平面γ=2のBrio–Wuについて、厳密解や普遍的一意性を主張しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/brio-wu/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/brio-wu/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-circular-alfven",
                "name": {
                  "en": "Circularly polarized Alfvén wave — references and comparison conditions",
                  "ja": "円偏波Alfvén波：参照・比較条件"
                },
                "note": {
                  "en": "Evaluate the analytic circularly polarized Alfvén wave using conserved cell averages, including its constant total energy. Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify conserved analytic means by independent Gauss16 quadrature; measure transverse errors, phase and observed order.",
                  "ja": "円偏光Alfvén波の解析解を、一定の全エネルギーを含む保存変数セル平均で評価します。 実行前契約で47pytest・全12計算を固定。3格子と最細格子の時間刻み半減を分離し、全段の正値性・有限性、保存量、Courant数、5時刻の実場を保存します。解析保存平均を独立Gauss16求積と照合し、横成分誤差・位相・観測次数を検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "circular-alfven",
                "id": "circular-alfven-refinement",
                "name": {
                  "en": "Circular Alfven wave: analytic full-state conserved cell means",
                  "ja": "円偏波Alfvén波：全保存変数の解析セル平均"
                },
                "note": {
                  "en": "Analytic reference gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation. gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure.",
                  "ja": "解析解 γ=5/3、[0,1]周期、ρ=1、p=.1、Bx=1、振幅.1、速度1、T=1、32/64/128セル。初期値と参照は保存変数の解析セル平均であり、セル平均から復元する圧力は点の定圧と区別します。横磁場と横運動量にはsinc(h)を掛け、E=.66を保ちます。独立Gauss16求積と照合します。図のx–tは1次元空間と保存時刻であり、斜め2次元伝播ではありません。 γ=5/3、[0,1]周期、ρ=1、p=.1、Bx=1、振幅.1、速度1、T=1、32/64/128セル。初期値と参照は保存変数の解析セル平均であり、セル平均から復元する圧力は点の定圧と区別します。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-circular-alfven-refinement-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-circular-alfven-refinement-ja"
                }
              },
              {
                "id": "problem-magnetic-loop",
                "name": {
                  "en": "Magnetic field-loop advection — references and comparison conditions",
                  "ja": "磁場ループの移流：参照・比較条件"
                },
                "note": {
                  "en": "Check return error against the initial weak-field loop, magnetic energy and layout-specific divergence after one transit. No exact solution is claimed for arbitrary finite-strength MHD loops. Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify Athena++ with two grids and a half-CFL probe. Conservatively restrict final conserved states and separate reference sensitivity from primary error. Common-cell divergence and primary native-face divergence are distinct checks.",
                  "ja": "弱磁場ループが1周期で戻る初期場との誤差、磁気エネルギー、配置固有の磁場発散を確認します。任意強度のMHDループの厳密解を主張しません。 実行前契約で47pytest・全12計算を固定。3格子と最細格子の時間刻み半減を分離し、全段の正値性・有限性、保存量、Courant数、5時刻の実場を保存します。Athena++の2格子と刻み半減で参照を検定。終端保存変数を保守的に粗視化し、誤差と参照感度を分離します。共通セル発散と主計算の固有面発散は別の検査です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "magnetic-loop",
                "id": "magnetic-loop-independent",
                "name": {
                  "en": "Magnetic loop: pinned independent Athena++ final-field reference",
                  "ja": "磁場ループ：固定Athena++の独立終端参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference Periodic[-1,1]x[-.5,.5],rho=p1,Az=.001max(.3-r,0),T1,(Nx,Ny)=(16,8),(32,16),(64,32). Use unchanged official-generator v=(2,1,2), explicitly distinct from old vz0 inputs. Execute the unchanged official generator at pinned commit1395e2f…; qualify Ny64/128 and finest-grid half-CFL sensitivity. Compare final conserved fields only after conservative restriction. Periodic[-1,1]x[-.5,.5],rho=p1,Az=.001max(.3-r,0),T1,(Nx,Ny)=(16,8),(32,16),(64,32). Use unchanged official-generator v=(2,1,2), explicitly distinct from old vz0 inputs.",
                  "ja": "有限格子の数値参照 [-1,1]×[-.5,.5]周期、ρ=p=1、Az=.001max(.3−r,0)、T=1、(Nx,Ny)=(16,8),(32,16),(64,32)。変更していない公式生成器と同じv=(2,1,2)で、古いvz=0設定とは区別します。未変更の公式生成器を固定コミット1395e2f…で実行し、Ny64/128と最細格子CFL半減で参照感度を確認します。比較は終端保存場のみで、保守的な粗視化後に評価します。 [-1,1]×[-.5,.5]周期、ρ=p=1、Az=.001max(.3−r,0)、T=1、(Nx,Ny)=(16,8),(32,16),(64,32)。変更していない公式生成器と同じv=(2,1,2)で、古いvz=0設定とは区別します。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-magnetic-loop-independent-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-magnetic-loop-independent-ja"
                }
              },
              {
                "id": "validation-brio-wu",
                "name": {
                  "en": "Brio–Wu: HLLD and a conservatively restricted numerical reference — references and checks",
                  "ja": "Brio–Wu：HLLDと保存的に粗視化した数値参照：参照・検証"
                },
                "note": {
                  "en": "Restrict the 512-cell conserved variables by integer block averaging to 64/128 cells before converting to primitives. CSV pairs each 128-cell result with its corresponding restricted reference. Positivity, longitudinal-field error 10^-12, boundary-flux balance 10^-10 and empirical error decrease are separate checks; fallback counts remain visible.",
                  "ja": "512セルの保存変数を64/128セルへ整数ブロック平均し、その後にprimitive変数へ変換する。CSVは128セルごとに計算値とそのセル平均に対応する参照値を配置。正値性、縦磁場10^-12、境界流束収支10^-10、経験的な誤差減少を別々に判定し、fallback回数を隠さない。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/brio-wu/?lang=en#brio-wu-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/brio-wu/?lang=ja#brio-wu-ja-validation"
                }
              }
            ]
          },
          "id": "mhd",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/mhd/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/mhd/"
        },
        "title": {
          "en": "MHD: constrained transport and divergence cleaning",
          "ja": "MHD：制約輸送法と発散クリーニング"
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
        "pointer": "/chapters/mhd",
        "record_sha256": "766526965a3b1e5ada0553b280ac0e468e983ea179b4c4f5dfdb0f1c9800d81d",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/mhd/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/mhd/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"MHD: constrained transport and divergence cleaning\". Linked methods: Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; MUSCL reconstruction; Heun / SSPRK(2,2); HLLD MHD Riemann solver; MUSCL reconstruction; HLLD MHD Riemann solver; HLLE / Einfeldt wave speeds; MUSCL reconstruction; Heun / SSPRK(2,2); Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; HLLE / Einfeldt wave speeds; MUSCL reconstruction; Heun / SSPRK(2,2); HLLD MHD Riemann solver; MUSCL reconstruction. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; This execution’s formulation and conditions. Scope of linked resources: Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Orszag–Tang vortex (CT/GLM/error variants merged) — references and comparison conditions; Late Orszag-Tang: independent finite-grid density/pressure reference; Brio–Wu shock tube — references and comparison conditions; Circularly polarized Alfvén wave — references and comparison conditions; Circular Alfven wave: analytic full-state conserved cell means; Magnetic field-loop advection — references and comparison conditions; Magnetic loop: pinned independent Athena++ final-field reference; Brio–Wu: HLLD and a conservatively restricted numerical reference — references and checks. Scope of linked resources: Check conservation, divergence appropriate to each discrete layout, and separately run Athena++ numerical references. These are not exact solutions of the nonlinear MHD problem. Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify Athena++ with two grids and a half-CFL probe. Conservatively restrict final conserved states and separate reference sensitivity from primary error. Common-cell divergence and primary native-face divergence are distinct checks. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Orszag–Tang: matched CT/GLM and converged independent references; Late Orszag-Tang: independent reference and compression structure; Brio–Wu: HLLD and a conservatively restricted numerical reference; Brio–Wu against an independent HLLD implementation; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++. Linked figures: Orszag–Tang vortex (CT/GLM/error variants merged); Brio–Wu shock tube; Circularly polarized Alfvén wave; Magnetic field-loop advection. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "MHD: constrained transport and divergence cleaning",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-mhd"
    },
    "coverage": "Resource metadata for chapter mhd. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_mhd.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-mhd-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"MHD: constrained transport and divergence cleaning\". Linked methods: Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; MUSCL reconstruction; Heun / SSPRK(2,2); HLLD MHD Riemann solver; MUSCL reconstruction; HLLD MHD Riemann solver; HLLE / Einfeldt wave speeds; MUSCL reconstruction; Heun / SSPRK(2,2); Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; HLLE / Einfeldt wave speeds; MUSCL reconstruction; Heun / SSPRK(2,2); HLLD MHD Riemann solver; MUSCL reconstruction. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; This execution’s formulation and conditions. Scope of linked resources: Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Orszag–Tang vortex (CT/GLM/error variants merged) — references and comparison conditions; Late Orszag-Tang: independent finite-grid density/pressure reference; Brio–Wu shock tube — references and comparison conditions; Circularly polarized Alfvén wave — references and comparison conditions; Circular Alfven wave: analytic full-state conserved cell means; Magnetic field-loop advection — references and comparison conditions; Magnetic loop: pinned independent Athena++ final-field reference; Brio–Wu: HLLD and a conservatively restricted numerical reference — references and checks. Scope of linked resources: Check conservation, divergence appropriate to each discrete layout, and separately run Athena++ numerical references. These are not exact solutions of the nonlinear MHD problem. Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify Athena++ with two grids and a half-CFL probe. Conservatively restrict final conserved states and separate reference sensitivity from primary error. Common-cell divergence and primary native-face divergence are distinct checks. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Orszag–Tang: matched CT/GLM and converged independent references; Late Orszag-Tang: independent reference and compression structure; Brio–Wu: HLLD and a conservatively restricted numerical reference; Brio–Wu against an independent HLLD implementation; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++. Linked figures: Orszag–Tang vortex (CT/GLM/error variants merged); Brio–Wu shock tube; Circularly polarized Alfvén wave; Magnetic field-loop advection. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "mhd",
          "MHD：制約輸送法と発散クリーニング",
          "MHD: constrained transport and divergence cleaning",
          "nma-chapter-mhd"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "MHD: constrained transport and divergence cleaning",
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
  "id": "nma-chapter-mhd",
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
    "mhd",
    "MHD：制約輸送法と発散クリーニング",
    "MHD: constrained transport and divergence cleaning",
    "nma-chapter-mhd"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "MHD: constrained transport and divergence cleaning",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-mhd",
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

# MHD: constrained transport and divergence cleaning

NaN metadata entry for the chapter "MHD: constrained transport and divergence cleaning". Linked methods: Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; MUSCL reconstruction; Heun / SSPRK(2,2); HLLD MHD Riemann solver; MUSCL reconstruction; HLLD MHD Riemann solver; HLLE / Einfeldt wave speeds; MUSCL reconstruction; Heun / SSPRK(2,2); Constrained transport / CT; GLM divergence cleaning; HLLD MHD Riemann solver; HLLE / Einfeldt wave speeds; MUSCL reconstruction; Heun / SSPRK(2,2); HLLD MHD Riemann solver; MUSCL reconstruction. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; Ideal magnetohydrodynamics; This execution’s formulation and conditions. Scope of linked resources: Representative ideal MHD with magnetic permeability set to one. E is total thermal, kinetic and magnetic energy density. Follow CT/GLM, divergence conventions and HLLD tests. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Orszag–Tang vortex (CT/GLM/error variants merged) — references and comparison conditions; Late Orszag-Tang: independent finite-grid density/pressure reference; Brio–Wu shock tube — references and comparison conditions; Circularly polarized Alfvén wave — references and comparison conditions; Circular Alfven wave: analytic full-state conserved cell means; Magnetic field-loop advection — references and comparison conditions; Magnetic loop: pinned independent Athena++ final-field reference; Brio–Wu: HLLD and a conservatively restricted numerical reference — references and checks. Scope of linked resources: Check conservation, divergence appropriate to each discrete layout, and separately run Athena++ numerical references. These are not exact solutions of the nonlinear MHD problem. Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify Athena++ with two grids and a half-CFL probe. Conservatively restrict final conserved states and separate reference sensitivity from primary error. Common-cell divergence and primary native-face divergence are distinct checks. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Orszag–Tang: matched CT/GLM and converged independent references; Late Orszag-Tang: independent reference and compression structure; Brio–Wu: HLLD and a conservatively restricted numerical reference; Brio–Wu against an independent HLLD implementation; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++. Linked figures: Orszag–Tang vortex (CT/GLM/error variants merged); Brio–Wu shock tube; Circularly polarized Alfvén wave; Magnetic field-loop advection. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-mhd
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/mhd
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

MHD：制約輸送法と発散クリーニング



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
