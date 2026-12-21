---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Independent MHD transport, waves and compression comparisons\". Linked methods: HLLD MHD Riemann solver; MUSCL reconstruction; Heun / SSPRK(2,2); Constrained transport / CT. Linked equations: This execution’s formulation and conditions; Ideal magnetohydrodynamics; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Full-eight-state HLLD fluxes, MC-MUSCL reconstruction and fixed-step Heun. One-dimensional finite-volume update with constant Bx. Linked references: Circular Alfven wave: analytic full-state conserved cell means; Magnetic loop: pinned independent Athena++ final-field reference; Late Orszag-Tang: independent finite-grid density/pressure reference; Circular Alfven wave: full-state refinement — references and checks; Circular Alfven wave: analytic full-state conserved cell means; Magnetic loop: independent 2D reference and refinement — references and checks; Magnetic loop: pinned independent Athena++ final-field reference; Late Orszag-Tang: independent reference and compression structure — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Circularly polarized Alfvén wave — references and comparison conditions; Circular Alfven wave: analytic full-state conserved cell means; Magnetic field-loop advection — references and comparison conditions; Magnetic loop: pinned independent Athena++ final-field reference; Orszag–Tang vortex (CT/GLM/error variants merged) — references and comparison conditions; Late Orszag-Tang: independent finite-grid density/pressure reference. Scope of linked resources: Analytic reference gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation. Linked code: Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Late Orszag-Tang: independent reference and compression structure. Scope of linked resources: Evolve all eight conserved variables and compare circular polarization, including nonzero Bz/vz, against analytic cell means. Linked figures: Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Late Orszag-Tang: independent reference and compression structure; Circularly polarized Alfvén wave; Magnetic field-loop advection; Orszag–Tang vortex (CT/GLM/error variants merged). Scope of linked resources: The saved validation figure for this execution itself."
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
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-mhd-transport",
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
      "en": "Independent MHD transport, waves and compression comparisons",
      "ja": "MHD輸送・波・圧縮構造の独立比較"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-mhd-transport. See the original record for evidence and limitations."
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
        "id": "validation-mhd-transport",
        "resource_navigation": {
          "groups": {
            "code": [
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
              }
            ],
            "equations": [
              {
                "id": "formulation-circular-alfven-refinement",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Full-eight-state HLLD fluxes, MC-MUSCL reconstruction and fixed-step Heun. One-dimensional finite-volume update with constant Bx.",
                  "ja": "全8変数HLLD流束、MC-MUSCL再構成、固定刻みHeun。Bx一定の1次元有限体積更新。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=en#circular-alfven-refinement-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=ja#circular-alfven-refinement-ja-algorithm"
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
                "id": "formulation-magnetic-loop-independent",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Full-eight-state HLLD fluxes, MC-MUSCL reconstruction and fixed-step Heun. Shared face fluxes and CT-contact corner EMFs update native face B; cell B is adjacent-face averaged. Initial discrete vector-potential curl and sampled fluid states match the official generator.",
                  "ja": "全8変数HLLD流束、MC-MUSCL再構成、固定刻みHeun。共有面流束とCT-contact角電場から面磁場を更新し、セル磁場は隣接面平均。初期状態は公式生成器の離散ベクトルポテンシャルと中心流体値に一致させます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=en#magnetic-loop-independent-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=ja#magnetic-loop-independent-ja-algorithm"
                }
              },
              {
                "id": "formulation-postshock-orszag-tang",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Full-eight-state HLLD fluxes, MC-MUSCL reconstruction and fixed-step Heun. Shared face fluxes and CT-contact corner EMFs update native face B; cell B is adjacent-face averaged. Initial discrete vector-potential curl and sampled fluid states match the official generator.",
                  "ja": "全8変数HLLD流束、MC-MUSCL再構成、固定刻みHeun。共有面流束とCT-contact角電場から面磁場を更新し、セル磁場は隣接面平均。初期状態は公式生成器の離散ベクトルポテンシャルと中心流体値に一致させます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=en#postshock-orszag-tang-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=ja#postshock-orszag-tang-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "circular-alfven-refinement",
                "image": {
                  "caption": {
                    "en": "Circular Alfven wave: full-state refinement: saved validation figure for this execution.",
                    "ja": "円偏波Alfvén波：全成分の格子収束：この実行例の保存済み検証図。"
                  },
                  "height": 1104,
                  "kind": "case-validation",
                  "sha256": "912e84a14005ad39654a6af4f60d6ad1332cea79aac1d3db62acdf42a2d9a77e",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/results/circular-alfven-refinement.png",
                  "width": 1901
                },
                "name": {
                  "en": "Circular Alfven wave: full-state refinement",
                  "ja": "円偏波Alfvén波：全成分の格子収束"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "circular-alfven",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/results/circular-alfven-refinement.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/results/circular-alfven-refinement.png"
                }
              },
              {
                "id": "magnetic-loop-independent",
                "image": {
                  "caption": {
                    "en": "Magnetic loop: independent 2D reference and refinement: saved validation figure for this execution.",
                    "ja": "磁場ループ：独立2次元参照と細分化：この実行例の保存済み検証図。"
                  },
                  "height": 1104,
                  "kind": "case-validation",
                  "sha256": "0dbe625cefb48f305a884209bc7c1a1083d7473ff25ce29dd51990409505d2fb",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/results/magnetic-loop-independent.png",
                  "width": 2003
                },
                "name": {
                  "en": "Magnetic loop: independent 2D reference and refinement",
                  "ja": "磁場ループ：独立2次元参照と細分化"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "magnetic-loop",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/results/magnetic-loop-independent.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/results/magnetic-loop-independent.png"
                }
              },
              {
                "id": "postshock-orszag-tang",
                "image": {
                  "caption": {
                    "en": "Late Orszag-Tang: independent reference and compression structure: saved validation figure for this execution.",
                    "ja": "後期Orszag–Tang：独立参照と圧縮構造：この実行例の保存済み検証図。"
                  },
                  "height": 1104,
                  "kind": "case-validation",
                  "sha256": "8bd8a6fc206ce3031c036a00cb9a1af12277e2fa0c934aa2c478de2429c33412",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/results/postshock-orszag-tang.png",
                  "width": 1927
                },
                "name": {
                  "en": "Late Orszag-Tang: independent reference and compression structure",
                  "ja": "後期Orszag–Tang：独立参照と圧縮構造"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "orszag-tang",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/results/postshock-orszag-tang.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/results/postshock-orszag-tang.png"
                }
              },
              {
                "context_chapter_id": "validation-mhd-transport",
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
                  "en": "Evolve all8conserved components with HLLD/MUSCL/Heun and2D CT. Compare wave means or unmodified Athena++ loop/late-OT fields, separating independent reference spatial/time increments. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "全8保存量のHLLD・MUSCL・Heunと2D CTで、円偏波・磁場ループ・圧縮後OTを計算します。解析平均または未改変Athena++の保存場を、独立参照の格子・時間誤差を区別して比較します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=ja"
                }
              },
              {
                "context_chapter_id": "validation-mhd-transport",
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
                  "en": "Evolve all8conserved components with HLLD/MUSCL/Heun and2D CT. Compare wave means or unmodified Athena++ loop/late-OT fields, separating independent reference spatial/time increments. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "全8保存量のHLLD・MUSCL・Heunと2D CTで、円偏波・磁場ループ・圧縮後OTを計算します。解析平均または未改変Athena++の保存場を、独立参照の格子・時間誤差を区別して比較します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=ja"
                }
              },
              {
                "context_chapter_id": "validation-mhd-transport",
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
                  "en": "Evolve all8conserved components with HLLD/MUSCL/Heun and2D CT. Compare wave means or unmodified Athena++ loop/late-OT fields, separating independent reference spatial/time increments. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "全8保存量のHLLD・MUSCL・Heunと2D CTで、円偏波・磁場ループ・圧縮後OTを計算します。解析平均または未改変Athena++の保存場を、独立参照の格子・時間誤差を区別して比較します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=ja"
                }
              }
            ],
            "methods": [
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
              }
            ],
            "references": [
              {
                "id": "circular-alfven-refinement",
                "name": {
                  "en": "Circular Alfven wave: analytic full-state conserved cell means",
                  "ja": "円偏波Alfvén波：全保存変数の解析セル平均"
                },
                "note": {
                  "en": "Analytic reference gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation.",
                  "ja": "解析解 γ=5/3、[0,1]周期、ρ=1、p=.1、Bx=1、振幅.1、速度1、T=1、32/64/128セル。初期値と参照は保存変数の解析セル平均であり、セル平均から復元する圧力は点の定圧と区別します。横磁場と横運動量にはsinc(h)を掛け、E=.66を保ちます。独立Gauss16求積と照合します。図のx–tは1次元空間と保存時刻であり、斜め2次元伝播ではありません。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-circular-alfven-refinement-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-circular-alfven-refinement-ja"
                }
              },
              {
                "id": "magnetic-loop-independent",
                "name": {
                  "en": "Magnetic loop: pinned independent Athena++ final-field reference",
                  "ja": "磁場ループ：固定Athena++の独立終端参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference Periodic[-1,1]x[-.5,.5],rho=p1,Az=.001max(.3-r,0),T1,(Nx,Ny)=(16,8),(32,16),(64,32). Use unchanged official-generator v=(2,1,2), explicitly distinct from old vz0 inputs. Execute the unchanged official generator at pinned commit1395e2f…; qualify Ny64/128 and finest-grid half-CFL sensitivity. Compare final conserved fields only after conservative restriction.",
                  "ja": "有限格子の数値参照 [-1,1]×[-.5,.5]周期、ρ=p=1、Az=.001max(.3−r,0)、T=1、(Nx,Ny)=(16,8),(32,16),(64,32)。変更していない公式生成器と同じv=(2,1,2)で、古いvz=0設定とは区別します。未変更の公式生成器を固定コミット1395e2f…で実行し、Ny64/128と最細格子CFL半減で参照感度を確認します。比較は終端保存場のみで、保守的な粗視化後に評価します。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-magnetic-loop-independent-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-magnetic-loop-independent-ja"
                }
              },
              {
                "id": "postshock-orszag-tang",
                "name": {
                  "en": "Late Orszag-Tang: independent finite-grid density/pressure reference",
                  "ja": "後期Orszag–Tang：独立有限格子の密度・圧力参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference gamma5/3,periodic[-.5,.5]²,rho25/(36pi),p5/(12pi),vx=sin2piy,vy=-sin2pix,Az=(cos4pix-2cos2piy)/(4pi sqrt4pi),16/32/64² cells. This does not reproduce the original incompressible viscous/resistive model. Run official Athena++ at128²/256² and finest-grid half CFL to T.2. Conservatively restrict final conserved variables before computing pressure; pressure is not averaged separately.",
                  "ja": "有限格子の数値参照 γ=5/3、[-.5,.5]²周期、ρ=25/(36π)、p=5/(12π)、vx=sin2πy、vy=−sin2πx、Az=(cos4πx−2cos2πy)/(4π√(4π))、16/32/64²セル。原著の非圧縮・粘性抵抗モデルの再現ではありません。公式Athena++を128²/256²と最細CFL半減でT=.2まで進めます。終端保存変数を保守的に粗視化し、その後で圧力を計算します。参照圧力の平均を先に作る規約ではありません。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-postshock-orszag-tang-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-postshock-orszag-tang-ja"
                }
              },
              {
                "id": "validation-circular-alfven-refinement",
                "name": {
                  "en": "Circular Alfven wave: full-state refinement — references and checks",
                  "ja": "円偏波Alfvén波：全成分の格子収束：参照・検証"
                },
                "note": {
                  "en": "Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify conserved analytic means by independent Gauss16 quadrature; measure transverse errors, phase and observed order.",
                  "ja": "実行前契約で47pytest・全12計算を固定。3格子と最細格子の時間刻み半減を分離し、全段の正値性・有限性、保存量、Courant数、5時刻の実場を保存します。解析保存平均を独立Gauss16求積と照合し、横成分誤差・位相・観測次数を検査します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=en#circular-alfven-refinement-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=ja#circular-alfven-refinement-ja-validation"
                }
              },
              {
                "context_execution_id": "circular-alfven-refinement",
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
                "id": "validation-magnetic-loop-independent",
                "name": {
                  "en": "Magnetic loop: independent 2D reference and refinement — references and checks",
                  "ja": "磁場ループ：独立2次元参照と細分化：参照・検証"
                },
                "note": {
                  "en": "Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify Athena++ with two grids and a half-CFL probe. Conservatively restrict final conserved states and separate reference sensitivity from primary error. Common-cell divergence and primary native-face divergence are distinct checks.",
                  "ja": "実行前契約で47pytest・全12計算を固定。3格子と最細格子の時間刻み半減を分離し、全段の正値性・有限性、保存量、Courant数、5時刻の実場を保存します。Athena++の2格子と刻み半減で参照を検定。終端保存変数を保守的に粗視化し、誤差と参照感度を分離します。共通セル発散と主計算の固有面発散は別の検査です。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=en#magnetic-loop-independent-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=ja#magnetic-loop-independent-ja-validation"
                }
              },
              {
                "context_execution_id": "magnetic-loop-independent",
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
                "id": "validation-postshock-orszag-tang",
                "name": {
                  "en": "Late Orszag-Tang: independent reference and compression structure — references and checks",
                  "ja": "後期Orszag–Tang：独立参照と圧縮構造：参照・検証"
                },
                "note": {
                  "en": "Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify Athena++ with two grids and a half-CFL probe. Conservatively restrict final conserved states and separate reference sensitivity from primary error. Common-cell divergence and primary native-face divergence are distinct checks.",
                  "ja": "実行前契約で47pytest・全12計算を固定。3格子と最細格子の時間刻み半減を分離し、全段の正値性・有限性、保存量、Courant数、5時刻の実場を保存します。Athena++の2格子と刻み半減で参照を検定。終端保存変数を保守的に粗視化し、誤差と参照感度を分離します。共通セル発散と主計算の固有面発散は別の検査です。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=en#postshock-orszag-tang-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=ja#postshock-orszag-tang-ja-validation"
                }
              },
              {
                "context_execution_id": "postshock-orszag-tang",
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
                "context_chapter_id": "validation-mhd-transport",
                "id": "problem-circular-alfven",
                "name": {
                  "en": "Circularly polarized Alfvén wave — references and comparison conditions",
                  "ja": "円偏波Alfvén波：参照・比較条件"
                },
                "note": {
                  "en": "Evolve all8conserved components with HLLD/MUSCL/Heun and2D CT. Compare wave means or unmodified Athena++ loop/late-OT fields, separating independent reference spatial/time increments. Evaluate the analytic circularly polarized Alfvén wave using conserved cell averages, including its constant total energy. Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify conserved analytic means by independent Gauss16 quadrature; measure transverse errors, phase and observed order.",
                  "ja": "全8保存量のHLLD・MUSCL・Heunと2D CTで、円偏波・磁場ループ・圧縮後OTを計算します。解析平均または未改変Athena++の保存場を、独立参照の格子・時間誤差を区別して比較します。 円偏光Alfvén波の解析解を、一定の全エネルギーを含む保存変数セル平均で評価します。 実行前契約で47pytest・全12計算を固定。3格子と最細格子の時間刻み半減を分離し、全段の正値性・有限性、保存量、Courant数、5時刻の実場を保存します。解析保存平均を独立Gauss16求積と照合し、横成分誤差・位相・観測次数を検査します。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-mhd-transport",
                "context_problem_id": "circular-alfven",
                "id": "circular-alfven-refinement",
                "name": {
                  "en": "Circular Alfven wave: analytic full-state conserved cell means",
                  "ja": "円偏波Alfvén波：全保存変数の解析セル平均"
                },
                "note": {
                  "en": "Evolve all8conserved components with HLLD/MUSCL/Heun and2D CT. Compare wave means or unmodified Athena++ loop/late-OT fields, separating independent reference spatial/time increments. Analytic reference gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation. gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure.",
                  "ja": "全8保存量のHLLD・MUSCL・Heunと2D CTで、円偏波・磁場ループ・圧縮後OTを計算します。解析平均または未改変Athena++の保存場を、独立参照の格子・時間誤差を区別して比較します。 解析解 γ=5/3、[0,1]周期、ρ=1、p=.1、Bx=1、振幅.1、速度1、T=1、32/64/128セル。初期値と参照は保存変数の解析セル平均であり、セル平均から復元する圧力は点の定圧と区別します。横磁場と横運動量にはsinc(h)を掛け、E=.66を保ちます。独立Gauss16求積と照合します。図のx–tは1次元空間と保存時刻であり、斜め2次元伝播ではありません。 γ=5/3、[0,1]周期、ρ=1、p=.1、Bx=1、振幅.1、速度1、T=1、32/64/128セル。初期値と参照は保存変数の解析セル平均であり、セル平均から復元する圧力は点の定圧と区別します。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-circular-alfven-refinement-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-circular-alfven-refinement-ja"
                }
              },
              {
                "context_chapter_id": "validation-mhd-transport",
                "id": "problem-magnetic-loop",
                "name": {
                  "en": "Magnetic field-loop advection — references and comparison conditions",
                  "ja": "磁場ループの移流：参照・比較条件"
                },
                "note": {
                  "en": "Evolve all8conserved components with HLLD/MUSCL/Heun and2D CT. Compare wave means or unmodified Athena++ loop/late-OT fields, separating independent reference spatial/time increments. Check return error against the initial weak-field loop, magnetic energy and layout-specific divergence after one transit. No exact solution is claimed for arbitrary finite-strength MHD loops. Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify Athena++ with two grids and a half-CFL probe. Conservatively restrict final conserved states and separate reference sensitivity from primary error. Common-cell divergence and primary native-face divergence are distinct checks.",
                  "ja": "全8保存量のHLLD・MUSCL・Heunと2D CTで、円偏波・磁場ループ・圧縮後OTを計算します。解析平均または未改変Athena++の保存場を、独立参照の格子・時間誤差を区別して比較します。 弱磁場ループが1周期で戻る初期場との誤差、磁気エネルギー、配置固有の磁場発散を確認します。任意強度のMHDループの厳密解を主張しません。 実行前契約で47pytest・全12計算を固定。3格子と最細格子の時間刻み半減を分離し、全段の正値性・有限性、保存量、Courant数、5時刻の実場を保存します。Athena++の2格子と刻み半減で参照を検定。終端保存変数を保守的に粗視化し、誤差と参照感度を分離します。共通セル発散と主計算の固有面発散は別の検査です。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-mhd-transport",
                "context_problem_id": "magnetic-loop",
                "id": "magnetic-loop-independent",
                "name": {
                  "en": "Magnetic loop: pinned independent Athena++ final-field reference",
                  "ja": "磁場ループ：固定Athena++の独立終端参照"
                },
                "note": {
                  "en": "Evolve all8conserved components with HLLD/MUSCL/Heun and2D CT. Compare wave means or unmodified Athena++ loop/late-OT fields, separating independent reference spatial/time increments. Finite-grid numerical reference Periodic[-1,1]x[-.5,.5],rho=p1,Az=.001max(.3-r,0),T1,(Nx,Ny)=(16,8),(32,16),(64,32). Use unchanged official-generator v=(2,1,2), explicitly distinct from old vz0 inputs. Execute the unchanged official generator at pinned commit1395e2f…; qualify Ny64/128 and finest-grid half-CFL sensitivity. Compare final conserved fields only after conservative restriction. Periodic[-1,1]x[-.5,.5],rho=p1,Az=.001max(.3-r,0),T1,(Nx,Ny)=(16,8),(32,16),(64,32). Use unchanged official-generator v=(2,1,2), explicitly distinct from old vz0 inputs.",
                  "ja": "全8保存量のHLLD・MUSCL・Heunと2D CTで、円偏波・磁場ループ・圧縮後OTを計算します。解析平均または未改変Athena++の保存場を、独立参照の格子・時間誤差を区別して比較します。 有限格子の数値参照 [-1,1]×[-.5,.5]周期、ρ=p=1、Az=.001max(.3−r,0)、T=1、(Nx,Ny)=(16,8),(32,16),(64,32)。変更していない公式生成器と同じv=(2,1,2)で、古いvz=0設定とは区別します。未変更の公式生成器を固定コミット1395e2f…で実行し、Ny64/128と最細格子CFL半減で参照感度を確認します。比較は終端保存場のみで、保守的な粗視化後に評価します。 [-1,1]×[-.5,.5]周期、ρ=p=1、Az=.001max(.3−r,0)、T=1、(Nx,Ny)=(16,8),(32,16),(64,32)。変更していない公式生成器と同じv=(2,1,2)で、古いvz=0設定とは区別します。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-magnetic-loop-independent-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-magnetic-loop-independent-ja"
                }
              },
              {
                "context_chapter_id": "validation-mhd-transport",
                "id": "problem-orszag-tang",
                "name": {
                  "en": "Orszag–Tang vortex (CT/GLM/error variants merged) — references and comparison conditions",
                  "ja": "Orszag–Tang渦（CT・GLM・発散誤差摂動を統合）：参照・比較条件"
                },
                "note": {
                  "en": "Evolve all8conserved components with HLLD/MUSCL/Heun and2D CT. Compare wave means or unmodified Athena++ loop/late-OT fields, separating independent reference spatial/time increments. Check conservation, divergence appropriate to each discrete layout, and separately run Athena++ numerical references. These are not exact solutions of the nonlinear MHD problem. Freeze 47 pytest checks and12 primary runs before execution. Separate three grids and a finest-grid half-dt probe; retain stage positivity/finiteness, conservation, Courant number and five actual field snapshots. Qualify Athena++ with two grids and a half-CFL probe. Conservatively restrict final conserved states and separate reference sensitivity from primary error. Common-cell divergence and primary native-face divergence are distinct checks.",
                  "ja": "全8保存量のHLLD・MUSCL・Heunと2D CTで、円偏波・磁場ループ・圧縮後OTを計算します。解析平均または未改変Athena++の保存場を、独立参照の格子・時間誤差を区別して比較します。 保存則・各離散配置に対応する磁場発散と、別実行のAthena++数値参照を確認します。この非線形MHD問題の厳密解を提供するものではありません。 実行前契約で47pytest・全12計算を固定。3格子と最細格子の時間刻み半減を分離し、全段の正値性・有限性、保存量、Courant数、5時刻の実場を保存します。Athena++の2格子と刻み半減で参照を検定。終端保存変数を保守的に粗視化し、誤差と参照感度を分離します。共通セル発散と主計算の固有面発散は別の検査です。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-mhd-transport",
                "context_problem_id": "orszag-tang",
                "id": "postshock-orszag-tang",
                "name": {
                  "en": "Late Orszag-Tang: independent finite-grid density/pressure reference",
                  "ja": "後期Orszag–Tang：独立有限格子の密度・圧力参照"
                },
                "note": {
                  "en": "Evolve all8conserved components with HLLD/MUSCL/Heun and2D CT. Compare wave means or unmodified Athena++ loop/late-OT fields, separating independent reference spatial/time increments. Finite-grid numerical reference gamma5/3,periodic[-.5,.5]²,rho25/(36pi),p5/(12pi),vx=sin2piy,vy=-sin2pix,Az=(cos4pix-2cos2piy)/(4pi sqrt4pi),16/32/64² cells. This does not reproduce the original incompressible viscous/resistive model. Run official Athena++ at128²/256² and finest-grid half CFL to T.2. Conservatively restrict final conserved variables before computing pressure; pressure is not averaged separately. gamma5/3,periodic[-.5,.5]²,rho25/(36pi),p5/(12pi),vx=sin2piy,vy=-sin2pix,Az=(cos4pix-2cos2piy)/(4pi sqrt4pi),16/32/64² cells. This does not reproduce the original incompressible viscous/resistive model.",
                  "ja": "全8保存量のHLLD・MUSCL・Heunと2D CTで、円偏波・磁場ループ・圧縮後OTを計算します。解析平均または未改変Athena++の保存場を、独立参照の格子・時間誤差を区別して比較します。 有限格子の数値参照 γ=5/3、[-.5,.5]²周期、ρ=25/(36π)、p=5/(12π)、vx=sin2πy、vy=−sin2πx、Az=(cos4πx−2cos2πy)/(4π√(4π))、16/32/64²セル。原著の非圧縮・粘性抵抗モデルの再現ではありません。公式Athena++を128²/256²と最細CFL半減でT=.2まで進めます。終端保存変数を保守的に粗視化し、その後で圧力を計算します。参照圧力の平均を先に作る規約ではありません。 γ=5/3、[-.5,.5]²周期、ρ=25/(36π)、p=5/(12π)、vx=sin2πy、vy=−sin2πx、Az=(cos4πx−2cos2πy)/(4π√(4π))、16/32/64²セル。原著の非圧縮・粘性抵抗モデルの再現ではありません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-postshock-orszag-tang-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-postshock-orszag-tang-ja"
                }
              }
            ]
          },
          "id": "validation-mhd-transport",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Evolve all8conserved components with HLLD/MUSCL/Heun and2D CT. Compare wave means or unmodified Athena++ loop/late-OT fields, separating independent reference spatial/time increments.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 全8保存量のHLLD・MUSCL・Heunと2D CTで、円偏波・磁場ループ・圧縮後OTを計算します。解析平均または未改変Athena++の保存場を、独立参照の格子・時間誤差を区別して比較します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-mhd-transport/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mhd-transport/"
        },
        "title": {
          "en": "Independent MHD transport, waves and compression comparisons",
          "ja": "MHD輸送・波・圧縮構造の独立比較"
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
        "pointer": "/chapters/validation-mhd-transport",
        "record_sha256": "5daaad066a172456985b3c8f63c9a8b4e07ef762700bed6d2ea6cdd2c312b1da",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-mhd-transport/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mhd-transport/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Independent MHD transport, waves and compression comparisons\". Linked methods: HLLD MHD Riemann solver; MUSCL reconstruction; Heun / SSPRK(2,2); Constrained transport / CT. Linked equations: This execution’s formulation and conditions; Ideal magnetohydrodynamics; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Full-eight-state HLLD fluxes, MC-MUSCL reconstruction and fixed-step Heun. One-dimensional finite-volume update with constant Bx. Linked references: Circular Alfven wave: analytic full-state conserved cell means; Magnetic loop: pinned independent Athena++ final-field reference; Late Orszag-Tang: independent finite-grid density/pressure reference; Circular Alfven wave: full-state refinement — references and checks; Circular Alfven wave: analytic full-state conserved cell means; Magnetic loop: independent 2D reference and refinement — references and checks; Magnetic loop: pinned independent Athena++ final-field reference; Late Orszag-Tang: independent reference and compression structure — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Circularly polarized Alfvén wave — references and comparison conditions; Circular Alfven wave: analytic full-state conserved cell means; Magnetic field-loop advection — references and comparison conditions; Magnetic loop: pinned independent Athena++ final-field reference; Orszag–Tang vortex (CT/GLM/error variants merged) — references and comparison conditions; Late Orszag-Tang: independent finite-grid density/pressure reference. Scope of linked resources: Analytic reference gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation. Linked code: Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Late Orszag-Tang: independent reference and compression structure. Scope of linked resources: Evolve all eight conserved variables and compare circular polarization, including nonzero Bz/vz, against analytic cell means. Linked figures: Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Late Orszag-Tang: independent reference and compression structure; Circularly polarized Alfvén wave; Magnetic field-loop advection; Orszag–Tang vortex (CT/GLM/error variants merged). Scope of linked resources: The saved validation figure for this execution itself.",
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
      "title": "Independent MHD transport, waves and compression comparisons",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-mhd-transport"
    },
    "coverage": "Resource metadata for chapter validation-mhd-transport. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_mhd_transport.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-mhd-transport-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Independent MHD transport, waves and compression comparisons\". Linked methods: HLLD MHD Riemann solver; MUSCL reconstruction; Heun / SSPRK(2,2); Constrained transport / CT. Linked equations: This execution’s formulation and conditions; Ideal magnetohydrodynamics; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Full-eight-state HLLD fluxes, MC-MUSCL reconstruction and fixed-step Heun. One-dimensional finite-volume update with constant Bx. Linked references: Circular Alfven wave: analytic full-state conserved cell means; Magnetic loop: pinned independent Athena++ final-field reference; Late Orszag-Tang: independent finite-grid density/pressure reference; Circular Alfven wave: full-state refinement — references and checks; Circular Alfven wave: analytic full-state conserved cell means; Magnetic loop: independent 2D reference and refinement — references and checks; Magnetic loop: pinned independent Athena++ final-field reference; Late Orszag-Tang: independent reference and compression structure — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Circularly polarized Alfvén wave — references and comparison conditions; Circular Alfven wave: analytic full-state conserved cell means; Magnetic field-loop advection — references and comparison conditions; Magnetic loop: pinned independent Athena++ final-field reference; Orszag–Tang vortex (CT/GLM/error variants merged) — references and comparison conditions; Late Orszag-Tang: independent finite-grid density/pressure reference. Scope of linked resources: Analytic reference gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation. Linked code: Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Late Orszag-Tang: independent reference and compression structure. Scope of linked resources: Evolve all eight conserved variables and compare circular polarization, including nonzero Bz/vz, against analytic cell means. Linked figures: Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Late Orszag-Tang: independent reference and compression structure; Circularly polarized Alfvén wave; Magnetic field-loop advection; Orszag–Tang vortex (CT/GLM/error variants merged). Scope of linked resources: The saved validation figure for this execution itself.",
        "keywords": [
          "chapter",
          "validation-mhd-transport",
          "MHD輸送・波・圧縮構造の独立比較",
          "Independent MHD transport, waves and compression comparisons",
          "nma-chapter-validation-mhd-transport"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Independent MHD transport, waves and compression comparisons",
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
  "id": "nma-chapter-validation-mhd-transport",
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
    "validation-mhd-transport",
    "MHD輸送・波・圧縮構造の独立比較",
    "Independent MHD transport, waves and compression comparisons",
    "nma-chapter-validation-mhd-transport"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Independent MHD transport, waves and compression comparisons",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-mhd-transport",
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

# Independent MHD transport, waves and compression comparisons

NaN metadata entry for the chapter "Independent MHD transport, waves and compression comparisons". Linked methods: HLLD MHD Riemann solver; MUSCL reconstruction; Heun / SSPRK(2,2); Constrained transport / CT. Linked equations: This execution’s formulation and conditions; Ideal magnetohydrodynamics; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Full-eight-state HLLD fluxes, MC-MUSCL reconstruction and fixed-step Heun. One-dimensional finite-volume update with constant Bx. Linked references: Circular Alfven wave: analytic full-state conserved cell means; Magnetic loop: pinned independent Athena++ final-field reference; Late Orszag-Tang: independent finite-grid density/pressure reference; Circular Alfven wave: full-state refinement — references and checks; Circular Alfven wave: analytic full-state conserved cell means; Magnetic loop: independent 2D reference and refinement — references and checks; Magnetic loop: pinned independent Athena++ final-field reference; Late Orszag-Tang: independent reference and compression structure — references and checks; Late Orszag-Tang: independent finite-grid density/pressure reference; Circularly polarized Alfvén wave — references and comparison conditions; Circular Alfven wave: analytic full-state conserved cell means; Magnetic field-loop advection — references and comparison conditions; Magnetic loop: pinned independent Athena++ final-field reference; Orszag–Tang vortex (CT/GLM/error variants merged) — references and comparison conditions; Late Orszag-Tang: independent finite-grid density/pressure reference. Scope of linked resources: Analytic reference gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation. Linked code: Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Late Orszag-Tang: independent reference and compression structure. Scope of linked resources: Evolve all eight conserved variables and compare circular polarization, including nonzero Bz/vz, against analytic cell means. Linked figures: Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Late Orszag-Tang: independent reference and compression structure; Circularly polarized Alfvén wave; Magnetic field-loop advection; Orszag–Tang vortex (CT/GLM/error variants merged). Scope of linked resources: The saved validation figure for this execution itself.

## Identity and scope

- Card ID: nma-chapter-validation-mhd-transport
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-mhd-transport
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

MHD輸送・波・圧縮構造の独立比較



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
