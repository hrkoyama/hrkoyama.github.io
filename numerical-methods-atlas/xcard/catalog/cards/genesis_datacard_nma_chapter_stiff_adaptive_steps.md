---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Stiff and adaptive ODE steps: stages, error and rejection\". Linked methods: BDF2; L-stable SDIRK2; IMEX Euler; Adaptive SDIRK2 / step doubling; Dormand–Prince RK45. Linked code: Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; BDF2 — code and checks; Stiff cosine-tracking ODE: SDIRK2; Enzyme conservation and QSSA; L-stable SDIRK2 — code and checks; IMEX Euler — code and checks; Adaptive SDIRK2 / step doubling — code and checks; RK45: embedded errors, dense output and events; Hodgkin–Huxley: clamps, rest and firing; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Dormand–Prince RK45 — code and checks. Scope of linked resources: Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "stiff-adaptive-steps",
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
      "en": "Stiff and adaptive ODE steps: stages, error and rejection",
      "ja": "硬いODEと適応刻み：段階式・誤差・棄却"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter stiff-adaptive-steps. See the original record for evidence and limitations."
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
        "id": "stiff-adaptive-steps",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "robertson-stiff-kinetics",
                "method_ids": [
                  "bdf2",
                  "sdirk2",
                  "step-doubling",
                  "newton"
                ],
                "name": {
                  "en": "Robertson kinetics: initial stiffness and actual error",
                  "ja": "Robertson反応系の初期剛性と実誤差"
                },
                "note": {
                  "en": "Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references.",
                  "ja": "短い固定区間でBDF2・SDIRK2・倍分割適応法を、資格済みRadau/BDF参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "van-der-pol-stiff-transition",
                "method_ids": [
                  "bdf2",
                  "sdirk2",
                  "step-doubling",
                  "newton"
                ],
                "name": {
                  "en": "Van der Pol: an early stiffness transition",
                  "ja": "van der Polの短時間剛性遷移"
                },
                "note": {
                  "en": "Separate local control from global error. The first study met 208 of 209 original targets; the mu = 1 tight adaptive run missed the 2e-5 global goal.",
                  "ja": "局所制御と大域誤差を分離します。初回は元209目標中208達成で、μ=1の厳しい適応設定は大域目標2e-5に未達でした。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/van-der-pol-stiff-transition/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/van-der-pol-stiff-transition/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-bdf2",
                "method_ids": [
                  "bdf2"
                ],
                "name": {
                  "en": "BDF2 — code and checks",
                  "ja": "BDF2：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "stiff-cosine",
                "method_ids": [
                  "sdirk2"
                ],
                "name": {
                  "en": "Stiff cosine-tracking ODE: SDIRK2",
                  "ja": "硬い余弦追従ODE：SDIRK2"
                },
                "note": {
                  "en": "Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay.",
                  "ja": "既存のL安定2段SDIRK2でy′=−1000(y−cos t)−sin t、y(0)=1をt=1まで解く。解析解、固定刻み細分化、別の強減衰1段問題を検査。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "enzyme-qssa",
                "method_ids": [
                  "sdirk2",
                  "step-doubling",
                  "newton",
                  "rk4"
                ],
                "name": {
                  "en": "Enzyme conservation and QSSA",
                  "ja": "酵素反応の保存と準定常近似"
                },
                "note": {
                  "en": "Separate the initial layer, integration error and QSSA modeling error in a four-state enzyme mechanism.",
                  "ja": "全4状態と準定常近似を比較し、初期層と積分誤差を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/enzyme-qssa/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/enzyme-qssa/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-sdirk2",
                "method_ids": [
                  "sdirk2"
                ],
                "name": {
                  "en": "L-stable SDIRK2 — code and checks",
                  "ja": "L安定なSDIRK2：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-imex-euler",
                "method_ids": [
                  "imex-euler"
                ],
                "name": {
                  "en": "IMEX Euler — code and checks",
                  "ja": "IMEX Euler：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/imex-euler/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/imex-euler/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-step-doubling",
                "method_ids": [
                  "step-doubling"
                ],
                "name": {
                  "en": "Adaptive SDIRK2 / step doubling — code and checks",
                  "ja": "適応SDIRK2／ステップ倍分割：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "rk45-dense-events",
                "method_ids": [
                  "rk45"
                ],
                "name": {
                  "en": "RK45: embedded errors, dense output and events",
                  "ja": "RK45の埋込み推定・補間・イベント"
                },
                "note": {
                  "en": "Use analytic damped rotation to test acceptance, rejection, FSAL ownership, dense interpolation and directed event times separately.",
                  "ja": "減衰回転の解析解を使い、受理/棄却・FSAL・区間内補間・向き付き交差時刻を分けて検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rk45-dense-events/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rk45-dense-events/?lang=ja"
                }
              },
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
                "id": "fisher-kpp-special-front",
                "method_ids": [
                  "ssprk33",
                  "rk45"
                ],
                "name": {
                  "en": "Fisher–KPP: a special-speed exact front",
                  "ja": "Fisher–KPP：特殊波速の厳密前線"
                },
                "note": {
                  "en": "Separate profile, phase, grid, time and finite-boundary errors.",
                  "ja": "波形・位置・格子誤差・時間誤差・有限領域の影響を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "schnakenberg-2d-boundary-modes",
                "method_ids": [
                  "crank-nicolson",
                  "strang-splitting",
                  "rk45"
                ],
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes",
                  "ja": "Schnakenberg：2D境界と初期モード"
                },
                "note": {
                  "en": "Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references.",
                  "ja": "2つのNeumann摂動とDirichlet摂動を独立な非線形Galerkin参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "keller-segel-forced-flux",
                "method_ids": [
                  "ssprk33",
                  "rk45"
                ],
                "name": {
                  "en": "Keller–Segel: a manufactured coupled-flux solution",
                  "ja": "Keller–Segel：連成流束の製造解"
                },
                "note": {
                  "en": "Use smooth exact2D fields to test cross fluxes, stage timing and mass ledgers.",
                  "ja": "滑らかな2D厳密場で、交差流束・段時刻・収支を検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-rk45",
                "method_ids": [
                  "rk45"
                ],
                "name": {
                  "en": "Dormand–Prince RK45 — code and checks",
                  "ja": "Dormand–Prince RK45：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "bdf2",
                "name": {
                  "en": "BDF2",
                  "ja": "BDF2"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=ja"
                }
              },
              {
                "id": "sdirk2",
                "name": {
                  "en": "L-stable SDIRK2",
                  "ja": "L安定なSDIRK2"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja"
                }
              },
              {
                "id": "imex-euler",
                "name": {
                  "en": "IMEX Euler",
                  "ja": "IMEX Euler"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/imex-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/imex-euler/?lang=ja"
                }
              },
              {
                "id": "step-doubling",
                "name": {
                  "en": "Adaptive SDIRK2 / step doubling",
                  "ja": "適応SDIRK2／ステップ倍分割"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=ja"
                }
              },
              {
                "id": "rk45",
                "name": {
                  "en": "Dormand–Prince RK45",
                  "ja": "Dormand–Prince RK45"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "stiff-adaptive-steps",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/stiff-adaptive-steps/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-adaptive-steps/"
        },
        "title": {
          "en": "Stiff and adaptive ODE steps: stages, error and rejection",
          "ja": "硬いODEと適応刻み：段階式・誤差・棄却"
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
        "pointer": "/chapters/stiff-adaptive-steps",
        "record_sha256": "3bc0440501ac8ae59df9f39fbc3632ca2d5ac504ca3ffd55ead3faa1b3c5ec00",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/stiff-adaptive-steps/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-adaptive-steps/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Stiff and adaptive ODE steps: stages, error and rejection\". Linked methods: BDF2; L-stable SDIRK2; IMEX Euler; Adaptive SDIRK2 / step doubling; Dormand–Prince RK45. Linked code: Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; BDF2 — code and checks; Stiff cosine-tracking ODE: SDIRK2; Enzyme conservation and QSSA; L-stable SDIRK2 — code and checks; IMEX Euler — code and checks; Adaptive SDIRK2 / step doubling — code and checks; RK45: embedded errors, dense output and events; Hodgkin–Huxley: clamps, rest and firing; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Dormand–Prince RK45 — code and checks. Scope of linked resources: Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references.",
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
      "title": "Stiff and adaptive ODE steps: stages, error and rejection",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-stiff-adaptive-steps"
    },
    "coverage": "Resource metadata for chapter stiff-adaptive-steps. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_stiff_adaptive_steps.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-stiff-adaptive-steps-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Stiff and adaptive ODE steps: stages, error and rejection\". Linked methods: BDF2; L-stable SDIRK2; IMEX Euler; Adaptive SDIRK2 / step doubling; Dormand–Prince RK45. Linked code: Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; BDF2 — code and checks; Stiff cosine-tracking ODE: SDIRK2; Enzyme conservation and QSSA; L-stable SDIRK2 — code and checks; IMEX Euler — code and checks; Adaptive SDIRK2 / step doubling — code and checks; RK45: embedded errors, dense output and events; Hodgkin–Huxley: clamps, rest and firing; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Dormand–Prince RK45 — code and checks. Scope of linked resources: Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references.",
        "keywords": [
          "chapter",
          "stiff-adaptive-steps",
          "硬いODEと適応刻み：段階式・誤差・棄却",
          "Stiff and adaptive ODE steps: stages, error and rejection",
          "nma-chapter-stiff-adaptive-steps"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Stiff and adaptive ODE steps: stages, error and rejection",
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
  "id": "nma-chapter-stiff-adaptive-steps",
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
    "stiff-adaptive-steps",
    "硬いODEと適応刻み：段階式・誤差・棄却",
    "Stiff and adaptive ODE steps: stages, error and rejection",
    "nma-chapter-stiff-adaptive-steps"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Stiff and adaptive ODE steps: stages, error and rejection",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-stiff-adaptive-steps",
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

# Stiff and adaptive ODE steps: stages, error and rejection

NaN metadata entry for the chapter "Stiff and adaptive ODE steps: stages, error and rejection". Linked methods: BDF2; L-stable SDIRK2; IMEX Euler; Adaptive SDIRK2 / step doubling; Dormand–Prince RK45. Linked code: Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; BDF2 — code and checks; Stiff cosine-tracking ODE: SDIRK2; Enzyme conservation and QSSA; L-stable SDIRK2 — code and checks; IMEX Euler — code and checks; Adaptive SDIRK2 / step doubling — code and checks; RK45: embedded errors, dense output and events; Hodgkin–Huxley: clamps, rest and firing; Fisher–KPP: a special-speed exact front; Schnakenberg:2D boundaries and initial modes; Keller–Segel: a manufactured coupled-flux solution; Dormand–Prince RK45 — code and checks. Scope of linked resources: Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references.

## Identity and scope

- Card ID: nma-chapter-stiff-adaptive-steps
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/stiff-adaptive-steps
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

硬いODEと適応刻み：段階式・誤差・棄却



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
