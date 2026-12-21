---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Chapman–Enskog expansion: from populations to transport\". Linked methods: D2Q9–BGK collision and streaming. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Linked equations: Isothermal lattice BGK. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow. Linked references: Viscous decay of a periodic shear wave — references and comparison conditions; Heat / Fourier-mode decay. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. For a low-Mach periodic shear wave, infer viscosity from Fourier decay and check refinement. The heat reference card is a related scalar decay model. Linked code: Viscous decay of a periodic shear wave — code and validation status. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Inspect the corresponding public checks and distribution conditions. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "chapman-enskog",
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
      "en": "Chapman–Enskog expansion: from populations to transport",
      "ja": "Chapman–Enskog展開：分布から輸送へ"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter chapman-enskog. See the original record for evidence and limitations."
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
        "id": "chapman-enskog",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "source",
                "context_chapter_id": "chapman-enskog",
                "id": "problem-lbm-shear",
                "name": {
                  "en": "Viscous decay of a periodic shear wave — code and validation status",
                  "ja": "周期せん断波の粘性減衰：コード・検証状況"
                },
                "note": {
                  "en": "Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Inspect the corresponding public checks and distribution conditions.",
                  "ja": "無外力・等温D2Q9格子BGKの低Mach数・近平衡展開と、周期せん断波から粘性を測る既存の検査を結びます。一般形のBGKカードには外力項も表示されますが、この章が導くのは外力をゼロとした場合です。Guo外力や壁境界を導出・検証する対応ではありません。熱方程式のsine-heat参照は同型の減衰を持つ関連モデルで、格子単位・波数・粘性が異なります。 対応する公開検査と配布版の条件を確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_chapter_id": "chapman-enskog",
                "id": "bgk",
                "name": {
                  "en": "Isothermal lattice BGK",
                  "ja": "等温格子BGK"
                },
                "note": {
                  "en": "Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow.",
                  "ja": "無外力・等温D2Q9格子BGKの低Mach数・近平衡展開と、周期せん断波から粘性を測る既存の検査を結びます。一般形のBGKカードには外力項も表示されますが、この章が導くのは外力をゼロとした場合です。Guo外力や壁境界を導出・検証する対応ではありません。熱方程式のsine-heat参照は同型の減衰を持つ関連モデルで、格子単位・波数・粘性が異なります。 格子単位Δx=Δt=1の衝突・並進更新。D2Q9等温・低Mach数のせん断波とPoiseuille流を扱います。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bgk-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bgk-ja"
                }
              }
            ],
            "figures": [
              {
                "context_chapter_id": "chapman-enskog",
                "id": "lbm-shear",
                "image": {
                  "caption": {
                    "en": "Stored shear amplitudes and viscous-decay reference.",
                    "ja": "保存済みせん断波振幅と粘性減衰の参照値。"
                  },
                  "height": 494,
                  "sha256": "5421c2ce7f4a7882b35d0c16742c8aa4f1efb0062096bbb597e8be4f24aa8712",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/lbm-shear.png",
                  "width": 832
                },
                "name": {
                  "en": "Viscous decay of a periodic shear wave",
                  "ja": "周期せん断波の粘性減衰"
                },
                "note": {
                  "en": "Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "無外力・等温D2Q9格子BGKの低Mach数・近平衡展開と、周期せん断波から粘性を測る既存の検査を結びます。一般形のBGKカードには外力項も表示されますが、この章が導くのは外力をゼロとした場合です。Guo外力や壁境界を導出・検証する対応ではありません。熱方程式のsine-heat参照は同型の減衰を持つ関連モデルで、格子単位・波数・粘性が異なります。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_chapter_id": "chapman-enskog",
                "id": "d2q9-bgk",
                "name": {
                  "en": "D2Q9–BGK collision and streaming",
                  "ja": "D2Q9–BGK衝突・並進"
                },
                "note": {
                  "en": "Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity.",
                  "ja": "無外力・等温D2Q9格子BGKの低Mach数・近平衡展開と、周期せん断波から粘性を測る既存の検査を結びます。一般形のBGKカードには外力項も表示されますが、この章が導くのは外力をゼロとした場合です。Guo外力や壁境界を導出・検証する対応ではありません。熱方程式のsine-heat参照は同型の減衰を持つ関連モデルで、格子単位・波数・粘性が異なります。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "context_chapter_id": "chapman-enskog",
                "id": "problem-lbm-shear",
                "name": {
                  "en": "Viscous decay of a periodic shear wave — references and comparison conditions",
                  "ja": "周期せん断波の粘性減衰：参照・比較条件"
                },
                "note": {
                  "en": "Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. For a low-Mach periodic shear wave, infer viscosity from Fourier decay and check refinement. The heat reference card is a related scalar decay model.",
                  "ja": "無外力・等温D2Q9格子BGKの低Mach数・近平衡展開と、周期せん断波から粘性を測る既存の検査を結びます。一般形のBGKカードには外力項も表示されますが、この章が導くのは外力をゼロとした場合です。Guo外力や壁境界を導出・検証する対応ではありません。熱方程式のsine-heat参照は同型の減衰を持つ関連モデルで、格子単位・波数・粘性が異なります。 低Mach数の周期せん断波について、粘性Fourier減衰から測定した粘性と収束を確認します。熱方程式の参照カードは同型の減衰の関連例です。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "chapman-enskog",
                "context_problem_id": "lbm-shear",
                "id": "sine-heat",
                "name": {
                  "en": "Heat / Fourier-mode decay",
                  "ja": "熱拡散／Fourierモードの減衰"
                },
                "note": {
                  "en": "Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Analytic reference Periodic unit interval; viscosity 0.02. Linear viscous shear decay and scalar heat modes have the same form, but LBM lattice units, wavenumber and viscosity differ from the card’s ν=0.02.",
                  "ja": "無外力・等温D2Q9格子BGKの低Mach数・近平衡展開と、周期せん断波から粘性を測る既存の検査を結びます。一般形のBGKカードには外力項も表示されますが、この章が導くのは外力をゼロとした場合です。Guo外力や壁境界を導出・検証する対応ではありません。熱方程式のsine-heat参照は同型の減衰を持つ関連モデルで、格子単位・波数・粘性が異なります。 解析解 単位区間の周期境界、拡散係数0.02。 周期せん断速度の線形粘性減衰とスカラー熱モードは同型ですが、LBMの格子単位・波数・粘性と参照カードのν=0.02は異なります。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sine-heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sine-heat-ja"
                }
              }
            ]
          },
          "id": "chapman-enskog",
          "kind": "chapter",
          "note": {
            "en": "Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity.",
            "ja": "無外力・等温D2Q9格子BGKの低Mach数・近平衡展開と、周期せん断波から粘性を測る既存の検査を結びます。一般形のBGKカードには外力項も表示されますが、この章が導くのは外力をゼロとした場合です。Guo外力や壁境界を導出・検証する対応ではありません。熱方程式のsine-heat参照は同型の減衰を持つ関連モデルで、格子単位・波数・粘性が異なります。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/chapman-enskog/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/chapman-enskog/"
        },
        "title": {
          "en": "Chapman–Enskog expansion: from populations to transport",
          "ja": "Chapman–Enskog展開：分布から輸送へ"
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
        "pointer": "/chapters/chapman-enskog",
        "record_sha256": "c97362ae00a6f7db4e8c702f89414ac4ba3061c5e624038612d4825c7469cb7d",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/chapman-enskog/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/chapman-enskog/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Chapman–Enskog expansion: from populations to transport\". Linked methods: D2Q9–BGK collision and streaming. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Linked equations: Isothermal lattice BGK. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow. Linked references: Viscous decay of a periodic shear wave — references and comparison conditions; Heat / Fourier-mode decay. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. For a low-Mach periodic shear wave, infer viscosity from Fourier decay and check refinement. The heat reference card is a related scalar decay model. Linked code: Viscous decay of a periodic shear wave — code and validation status. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Inspect the corresponding public checks and distribution conditions. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Chapman–Enskog expansion: from populations to transport",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-chapman-enskog"
    },
    "coverage": "Resource metadata for chapter chapman-enskog. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_chapman_enskog.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-chapman-enskog-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Chapman–Enskog expansion: from populations to transport\". Linked methods: D2Q9–BGK collision and streaming. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Linked equations: Isothermal lattice BGK. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow. Linked references: Viscous decay of a periodic shear wave — references and comparison conditions; Heat / Fourier-mode decay. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. For a low-Mach periodic shear wave, infer viscosity from Fourier decay and check refinement. The heat reference card is a related scalar decay model. Linked code: Viscous decay of a periodic shear wave — code and validation status. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Inspect the corresponding public checks and distribution conditions. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "chapman-enskog",
          "Chapman–Enskog展開：分布から輸送へ",
          "Chapman–Enskog expansion: from populations to transport",
          "nma-chapter-chapman-enskog"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Chapman–Enskog expansion: from populations to transport",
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
  "id": "nma-chapter-chapman-enskog",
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
    "chapman-enskog",
    "Chapman–Enskog展開：分布から輸送へ",
    "Chapman–Enskog expansion: from populations to transport",
    "nma-chapter-chapman-enskog"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Chapman–Enskog expansion: from populations to transport",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-chapman-enskog",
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

# Chapman–Enskog expansion: from populations to transport

NaN metadata entry for the chapter "Chapman–Enskog expansion: from populations to transport". Linked methods: D2Q9–BGK collision and streaming. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Linked equations: Isothermal lattice BGK. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow. Linked references: Viscous decay of a periodic shear wave — references and comparison conditions; Heat / Fourier-mode decay. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. For a low-Mach periodic shear wave, infer viscosity from Fourier decay and check refinement. The heat reference card is a related scalar decay model. Linked code: Viscous decay of a periodic shear wave — code and validation status. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Inspect the corresponding public checks and distribution conditions. Scope of linked resources: Connects the unforced, isothermal, low-Mach near-equilibrium D2Q9 lattice-BGK expansion to the existing periodic shear-wave viscosity check. The general BGK card also displays a forcing term; this chapter derives the zero-forcing case. This association does not derive or validate Guo forcing or wall boundaries. The sine-heat reference is a related decay model with different lattice units, wavenumber and viscosity. Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-chapman-enskog
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/chapman-enskog
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Chapman–Enskog展開：分布から輸送へ



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
