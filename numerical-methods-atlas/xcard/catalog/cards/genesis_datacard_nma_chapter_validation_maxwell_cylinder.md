---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Mie scattering width of a two-dimensional dielectric cylinder\". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Yee finite-difference time-domain method; Two-step leapfrog. Scope of linked resources: Advance the scattered Yee fields with an exact discrete incident difference on the polarization-contrast support. Accumulate E and H at their own integer and half times, then integrate physical power after four-point native-face collocation. Linked equations: Linear Maxwell fields in vacuum and dielectrics; Linear Maxwell fields in vacuum and dielectrics; This execution’s formulation and conditions. Scope of linked resources: The representative equations describe three-dimensional linear electromagnetics. This implementation is restricted to a z-invariant, genuinely two-dimensional Yee cylinder problem with Ez/Hx/Hy. Use c = epsilon0 = mu0 = 1, an infinite cylinder with Ez polarization, radius 0.25, relative permittivity 2.25 and vacuum wavelength 1. The 6 × 6 domain has four-side PML and an explicitly nodal staircase geometry. Linked references: Mie scattering width of a two-dimensional dielectric cylinder — references and comparison conditions; Exterior series and scattering width of a dielectric cylinder; Exterior series and scattering width of a dielectric cylinder; Mie scattering width of a two-dimensional dielectric cylinder — references and checks; Exterior series and scattering width of a dielectric cylinder. Scope of linked resources: Use 12/18/24 points per wavelength, 32 burn-in periods and 8 measured periods. Check two contours, consecutive four-period windows, half-amplitude phasors after a complete repeated evolution, and a vacuum control at the five saved times. Compare scattering width and exterior fields with the cylindrical series. Scope of linked resources: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series. Linked figures: Mie scattering width of a two-dimensional dielectric cylinder; Mie scattering width of a two-dimensional dielectric cylinder. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-maxwell-cylinder",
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
      "en": "Mie scattering width of a two-dimensional dielectric cylinder",
      "ja": "2D誘電体円柱のMie散乱幅"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-maxwell-cylinder. See the original record for evidence and limitations."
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
        "id": "validation-maxwell-cylinder",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "cylinder-mie2d",
                "method_ids": [
                  "fdtd",
                  "leapfrog"
                ],
                "name": {
                  "en": "Mie scattering width of a two-dimensional dielectric cylinder",
                  "ja": "2D誘電体円柱のMie散乱幅"
                },
                "note": {
                  "en": "Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series.",
                  "ja": "実際の2D散乱場を進め、閉曲線Poynting流束と独立な円柱級数を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cylinder-mie2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cylinder-mie2d/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "cylinder-mie2d",
                "id": "maxwell",
                "name": {
                  "en": "Linear Maxwell fields in vacuum and dielectrics",
                  "ja": "線形Maxwell電磁場（真空・誘電体）"
                },
                "note": {
                  "en": "The representative equations describe three-dimensional linear electromagnetics. This implementation is restricted to a z-invariant, genuinely two-dimensional Yee cylinder problem with Ez/Hx/Hy. Use c = epsilon0 = mu0 = 1, an infinite cylinder with Ez polarization, radius 0.25, relative permittivity 2.25 and vacuum wavelength 1. The 6 × 6 domain has four-side PML and an explicitly nodal staircase geometry.",
                  "ja": "代表式は3D線形電磁場です。今回の実装はz不変の円柱Ez/Hx/Hyに制限した真2D Yee計算です。 c=ε0=μ0=1。無限円柱のEz偏光、半径0.25、比誘電率2.25、真空波長1。6×6領域と4辺PML、明示的な節点階段状形状です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#maxwell-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#maxwell-ja"
                }
              },
              {
                "id": "maxwell",
                "name": {
                  "en": "Linear Maxwell fields in vacuum and dielectrics",
                  "ja": "線形Maxwell電磁場（真空・誘電体）"
                },
                "note": {
                  "en": "The representative equations describe three-dimensional linear electromagnetics. This implementation is restricted to a z-invariant, genuinely two-dimensional Yee cylinder problem with Ez/Hx/Hy.",
                  "ja": "代表式は3D線形電磁場です。今回の実装はz不変の円柱Ez/Hx/Hyに制限した真2D Yee計算です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#maxwell-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#maxwell-ja"
                }
              },
              {
                "id": "formulation-cylinder-mie2d",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Advance the scattered Yee fields with an exact discrete incident difference on the polarization-contrast support. Accumulate E and H at their own integer and half times, then integrate physical power after four-point native-face collocation.",
                  "ja": "Yeeの散乱場を局所分極contrastの厳密な離散入射差分で励起します。EとHはそれぞれの整数・半時刻でFourier集計し、Hの4点補間後に物理流束を積分します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cylinder-mie2d/?lang=en#cylinder-mie2d-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cylinder-mie2d/?lang=ja#cylinder-mie2d-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "cylinder-mie2d",
                "image": {
                  "caption": {
                    "en": "Real part of the actual saved scattered electric phasor on the finest two-dimensional grid. The central white region is a diagnostic mask at r<0.4, distinct from the physical cylinder radius0.25.",
                    "ja": "保存した最細格子の実2D散乱電場phasorの実部。 図の中央の白抜きは診断用のr<0.4のマスクで、物理円柱の半径0.25とは区別します。"
                  },
                  "height": 520,
                  "sha256": "6968b65203b7829eae49e2b0219dd18441bbeb3635c9bb7fbae972b5cc43942e",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d-preview.png",
                  "width": 648
                },
                "name": {
                  "en": "Mie scattering width of a two-dimensional dielectric cylinder",
                  "ja": "2D誘電体円柱のMie散乱幅"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-mie2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-mie2d/?lang=ja"
                }
              },
              {
                "id": "cylinder-mie2d",
                "image": {
                  "caption": {
                    "en": "Mie scattering width of a two-dimensional dielectric cylinder: saved validation figure for this execution.",
                    "ja": "2D誘電体円柱のMie散乱幅：この実行例の保存済み検証図。"
                  },
                  "height": 690,
                  "kind": "case-validation",
                  "sha256": "b98bc1a387377a1428efcc57e5e5b987788598f99d9368b924c862118b71121e",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d.png",
                  "width": 2258
                },
                "name": {
                  "en": "Mie scattering width of a two-dimensional dielectric cylinder",
                  "ja": "2D誘電体円柱のMie散乱幅"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "cylinder-mie2d",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "cylinder-mie2d",
                "id": "fdtd",
                "name": {
                  "en": "Yee finite-difference time-domain method",
                  "ja": "Yee FDTD"
                },
                "note": {
                  "en": "Advance the scattered Yee fields with an exact discrete incident difference on the polarization-contrast support. Accumulate E and H at their own integer and half times, then integrate physical power after four-point native-face collocation.",
                  "ja": "Yeeの散乱場を局所分極contrastの厳密な離散入射差分で励起します。EとHはそれぞれの整数・半時刻でFourier集計し、Hの4点補間後に物理流束を積分します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=ja"
                }
              },
              {
                "context_problem_id": "cylinder-mie2d",
                "id": "leapfrog",
                "name": {
                  "en": "Two-step leapfrog",
                  "ja": "2ステップleapfrog法"
                },
                "note": {
                  "en": "Advance the scattered Yee fields with an exact discrete incident difference on the polarization-contrast support. Accumulate E and H at their own integer and half times, then integrate physical power after four-point native-face collocation.",
                  "ja": "Yeeの散乱場を局所分極contrastの厳密な離散入射差分で励起します。EとHはそれぞれの整数・半時刻でFourier集計し、Hの4点補間後に物理流束を積分します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=ja"
                }
              },
              {
                "id": "fdtd",
                "name": {
                  "en": "Yee finite-difference time-domain method",
                  "ja": "Yee FDTD"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=ja"
                }
              },
              {
                "id": "leapfrog",
                "name": {
                  "en": "Two-step leapfrog",
                  "ja": "2ステップleapfrog法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-cylinder-mie2d",
                "name": {
                  "en": "Mie scattering width of a two-dimensional dielectric cylinder — references and comparison conditions",
                  "ja": "2D誘電体円柱のMie散乱幅：参照・比較条件"
                },
                "note": {
                  "en": "Use 12/18/24 points per wavelength, 32 burn-in periods and 8 measured periods. Check two contours, consecutive four-period windows, half-amplitude phasors after a complete repeated evolution, and a vacuum control at the five saved times. Compare scattering width and exterior fields with the cylindrical series.",
                  "ja": "12/18/24点/波長、32周期の過渡除去と8周期の計測。2本の閉曲線、前後4周期、同じ全時間を進めた半振幅phasorと5保存時刻の真空対照を検査し、円柱級数の散乱幅と外部場を照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-mie2d/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-mie2d/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "cylinder-mie2d",
                "id": "cylinder-mie2d",
                "name": {
                  "en": "Exterior series and scattering width of a dielectric cylinder",
                  "ja": "誘電体円柱の外部級数と散乱幅"
                },
                "note": {
                  "en": "Analytic reference Lossless infinite cylinder, Ez polarization, c = epsilon0 = mu0 = 1, radius 0.25, epsilon = 2.25 and vacuum wavelength 1. The analytical field is exterior to the exact circle. This is a lossless two-dimensional Ez cylinder, not a three-dimensional sphere. Report staircase geometry error without claiming general second-order curved-boundary accuracy or precision scattering for arbitrary frequencies and materials.",
                  "ja": "解析解 無損失無限円柱、Ez偏光、c=ε0=μ0=1、半径0.25、ε=2.25、真空波長1。解析場は厳密な円の外部だけです。 Ezの無損失2D円柱のみで、3D球ではありません。階段状形状の誤差を記録し、一般の曲面2次精度や任意周波数・材料での精密散乱を保証しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-cylinder-mie2d-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-cylinder-mie2d-ja"
                }
              },
              {
                "id": "cylinder-mie2d",
                "name": {
                  "en": "Exterior series and scattering width of a dielectric cylinder",
                  "ja": "誘電体円柱の外部級数と散乱幅"
                },
                "note": {
                  "en": "Analytic reference Lossless infinite cylinder, Ez polarization, c = epsilon0 = mu0 = 1, radius 0.25, epsilon = 2.25 and vacuum wavelength 1. The analytical field is exterior to the exact circle.",
                  "ja": "解析解 無損失無限円柱、Ez偏光、c=ε0=μ0=1、半径0.25、ε=2.25、真空波長1。解析場は厳密な円の外部だけです。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-cylinder-mie2d-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-cylinder-mie2d-ja"
                }
              },
              {
                "id": "validation-cylinder-mie2d",
                "name": {
                  "en": "Mie scattering width of a two-dimensional dielectric cylinder — references and checks",
                  "ja": "2D誘電体円柱のMie散乱幅：参照・検証"
                },
                "note": {
                  "en": "Use 12/18/24 points per wavelength, 32 burn-in periods and 8 measured periods. Check two contours, consecutive four-period windows, half-amplitude phasors after a complete repeated evolution, and a vacuum control at the five saved times. Compare scattering width and exterior fields with the cylindrical series.",
                  "ja": "12/18/24点/波長、32周期の過渡除去と8周期の計測。2本の閉曲線、前後4周期、同じ全時間を進めた半振幅phasorと5保存時刻の真空対照を検査し、円柱級数の散乱幅と外部場を照合します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cylinder-mie2d/?lang=en#cylinder-mie2d-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cylinder-mie2d/?lang=ja#cylinder-mie2d-ja-validation"
                }
              },
              {
                "context_execution_id": "cylinder-mie2d",
                "id": "cylinder-mie2d",
                "name": {
                  "en": "Exterior series and scattering width of a dielectric cylinder",
                  "ja": "誘電体円柱の外部級数と散乱幅"
                },
                "note": {
                  "en": "Analytic reference Lossless infinite cylinder, Ez polarization, c = epsilon0 = mu0 = 1, radius 0.25, epsilon = 2.25 and vacuum wavelength 1. The analytical field is exterior to the exact circle. This is a lossless two-dimensional Ez cylinder, not a three-dimensional sphere. Report staircase geometry error without claiming general second-order curved-boundary accuracy or precision scattering for arbitrary frequencies and materials.",
                  "ja": "解析解 無損失無限円柱、Ez偏光、c=ε0=μ0=1、半径0.25、ε=2.25、真空波長1。解析場は厳密な円の外部だけです。 Ezの無損失2D円柱のみで、3D球ではありません。階段状形状の誤差を記録し、一般の曲面2次精度や任意周波数・材料での精密散乱を保証しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-cylinder-mie2d-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-cylinder-mie2d-ja"
                }
              }
            ]
          },
          "id": "validation-maxwell-cylinder",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 実際の2D散乱場を進め、閉曲線Poynting流束と独立な円柱級数を比較します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-maxwell-cylinder/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-maxwell-cylinder/"
        },
        "title": {
          "en": "Mie scattering width of a two-dimensional dielectric cylinder",
          "ja": "2D誘電体円柱のMie散乱幅"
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
        "pointer": "/chapters/validation-maxwell-cylinder",
        "record_sha256": "4a96a0a294bcfbb58136af46f9add290b8a1227a636377912345c922b720a1ad",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-maxwell-cylinder/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-maxwell-cylinder/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Mie scattering width of a two-dimensional dielectric cylinder\". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Yee finite-difference time-domain method; Two-step leapfrog. Scope of linked resources: Advance the scattered Yee fields with an exact discrete incident difference on the polarization-contrast support. Accumulate E and H at their own integer and half times, then integrate physical power after four-point native-face collocation. Linked equations: Linear Maxwell fields in vacuum and dielectrics; Linear Maxwell fields in vacuum and dielectrics; This execution’s formulation and conditions. Scope of linked resources: The representative equations describe three-dimensional linear electromagnetics. This implementation is restricted to a z-invariant, genuinely two-dimensional Yee cylinder problem with Ez/Hx/Hy. Use c = epsilon0 = mu0 = 1, an infinite cylinder with Ez polarization, radius 0.25, relative permittivity 2.25 and vacuum wavelength 1. The 6 × 6 domain has four-side PML and an explicitly nodal staircase geometry. Linked references: Mie scattering width of a two-dimensional dielectric cylinder — references and comparison conditions; Exterior series and scattering width of a dielectric cylinder; Exterior series and scattering width of a dielectric cylinder; Mie scattering width of a two-dimensional dielectric cylinder — references and checks; Exterior series and scattering width of a dielectric cylinder. Scope of linked resources: Use 12/18/24 points per wavelength, 32 burn-in periods and 8 measured periods. Check two contours, consecutive four-period windows, half-amplitude phasors after a complete repeated evolution, and a vacuum control at the five saved times. Compare scattering width and exterior fields with the cylindrical series. Scope of linked resources: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series. Linked figures: Mie scattering width of a two-dimensional dielectric cylinder; Mie scattering width of a two-dimensional dielectric cylinder. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Mie scattering width of a two-dimensional dielectric cylinder",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-maxwell-cylinder"
    },
    "coverage": "Resource metadata for chapter validation-maxwell-cylinder. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_maxwell_cylinder.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-maxwell-cylinder-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Mie scattering width of a two-dimensional dielectric cylinder\". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Yee finite-difference time-domain method; Two-step leapfrog. Scope of linked resources: Advance the scattered Yee fields with an exact discrete incident difference on the polarization-contrast support. Accumulate E and H at their own integer and half times, then integrate physical power after four-point native-face collocation. Linked equations: Linear Maxwell fields in vacuum and dielectrics; Linear Maxwell fields in vacuum and dielectrics; This execution’s formulation and conditions. Scope of linked resources: The representative equations describe three-dimensional linear electromagnetics. This implementation is restricted to a z-invariant, genuinely two-dimensional Yee cylinder problem with Ez/Hx/Hy. Use c = epsilon0 = mu0 = 1, an infinite cylinder with Ez polarization, radius 0.25, relative permittivity 2.25 and vacuum wavelength 1. The 6 × 6 domain has four-side PML and an explicitly nodal staircase geometry. Linked references: Mie scattering width of a two-dimensional dielectric cylinder — references and comparison conditions; Exterior series and scattering width of a dielectric cylinder; Exterior series and scattering width of a dielectric cylinder; Mie scattering width of a two-dimensional dielectric cylinder — references and checks; Exterior series and scattering width of a dielectric cylinder. Scope of linked resources: Use 12/18/24 points per wavelength, 32 burn-in periods and 8 measured periods. Check two contours, consecutive four-period windows, half-amplitude phasors after a complete repeated evolution, and a vacuum control at the five saved times. Compare scattering width and exterior fields with the cylindrical series. Scope of linked resources: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series. Linked figures: Mie scattering width of a two-dimensional dielectric cylinder; Mie scattering width of a two-dimensional dielectric cylinder. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-maxwell-cylinder",
          "2D誘電体円柱のMie散乱幅",
          "Mie scattering width of a two-dimensional dielectric cylinder",
          "nma-chapter-validation-maxwell-cylinder"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Mie scattering width of a two-dimensional dielectric cylinder",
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
  "id": "nma-chapter-validation-maxwell-cylinder",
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
    "validation-maxwell-cylinder",
    "2D誘電体円柱のMie散乱幅",
    "Mie scattering width of a two-dimensional dielectric cylinder",
    "nma-chapter-validation-maxwell-cylinder"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Mie scattering width of a two-dimensional dielectric cylinder",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-maxwell-cylinder",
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

# Mie scattering width of a two-dimensional dielectric cylinder

NaN metadata entry for the chapter "Mie scattering width of a two-dimensional dielectric cylinder". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Yee finite-difference time-domain method; Two-step leapfrog. Scope of linked resources: Advance the scattered Yee fields with an exact discrete incident difference on the polarization-contrast support. Accumulate E and H at their own integer and half times, then integrate physical power after four-point native-face collocation. Linked equations: Linear Maxwell fields in vacuum and dielectrics; Linear Maxwell fields in vacuum and dielectrics; This execution’s formulation and conditions. Scope of linked resources: The representative equations describe three-dimensional linear electromagnetics. This implementation is restricted to a z-invariant, genuinely two-dimensional Yee cylinder problem with Ez/Hx/Hy. Use c = epsilon0 = mu0 = 1, an infinite cylinder with Ez polarization, radius 0.25, relative permittivity 2.25 and vacuum wavelength 1. The 6 × 6 domain has four-side PML and an explicitly nodal staircase geometry. Linked references: Mie scattering width of a two-dimensional dielectric cylinder — references and comparison conditions; Exterior series and scattering width of a dielectric cylinder; Exterior series and scattering width of a dielectric cylinder; Mie scattering width of a two-dimensional dielectric cylinder — references and checks; Exterior series and scattering width of a dielectric cylinder. Scope of linked resources: Use 12/18/24 points per wavelength, 32 burn-in periods and 8 measured periods. Check two contours, consecutive four-period windows, half-amplitude phasors after a complete repeated evolution, and a vacuum control at the five saved times. Compare scattering width and exterior fields with the cylindrical series. Scope of linked resources: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series. Linked figures: Mie scattering width of a two-dimensional dielectric cylinder; Mie scattering width of a two-dimensional dielectric cylinder. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-maxwell-cylinder
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-maxwell-cylinder
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

2D誘電体円柱のMie散乱幅



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
