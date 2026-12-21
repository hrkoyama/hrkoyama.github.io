---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Modal damping of steady multistage RK\". Linked methods: Jameson-type steady multistage Runge–Kutta; Jameson-type steady multistage Runge–Kutta. Scope of linked resources: Use the same base state in every stage and retain complete fields, stage residuals and evaluation counts. Linked equations: Finite-dimensional linear evolution systems; Finite-dimensional linear systems and factorizations; This execution’s formulation and conditions; Finite-dimensional linear evolution systems; Finite-dimensional linear systems and factorizations. Scope of linked resources: Each example distinguishes physical time in damped rotation from pseudo-time used to reduce steady residuals. A fixed dimensionless sixteen-node periodic linear residual; pseudo-time is an iteration parameter. Linked references: Real-space mode damping with steady multistage RK — references and comparison conditions; Real-space mode damping with steady multistage RK; Real-space mode damping with steady multistage RK; Real-space mode damping with steady multistage RK — references and checks; Real-space mode damping with steady multistage RK. Scope of linked resources: Retain all 41 original numerical targets and their actual decisions. Only the expanding-control absolute residual goal is a separate study outcome; the other 40 requirements and faithful recomputation from saved arrays remain mandatory. Scope of linked resources: Apply four steady residual stages on a periodic grid, separating damping, neutrality and amplification of discrete modes. The retained first run missed the original absolute residual goal in the expanding control. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-steady-rk",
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
      "en": "Modal damping of steady multistage RK",
      "ja": "定常多段RKのモード減衰"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-steady-rk. See the original record for evidence and limitations."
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
        "id": "validation-steady-rk",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "jameson-steady-linear-modes",
                "method_ids": [
                  "jameson-steady-rk"
                ],
                "name": {
                  "en": "Real-space mode damping with steady multistage RK",
                  "ja": "定常多段RKの実空間モード減衰"
                },
                "note": {
                  "en": "Apply four steady residual stages on a periodic grid, separating damping, neutrality and amplification of discrete modes. The retained first run missed the original absolute residual goal in the expanding control.",
                  "ja": "周期格子の実残差に4段定常反復を適用し、離散モードの減衰・中立・増幅を区別します。 初回の増幅制御では元の絶対残差目標が未達でした。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/jameson-steady-linear-modes/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/jameson-steady-linear-modes/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "jameson-steady-linear-modes",
                "id": "linear-evolution-system",
                "name": {
                  "en": "Finite-dimensional linear evolution systems",
                  "ja": "有限次元の線形発展系"
                },
                "note": {
                  "en": "Each example distinguishes physical time in damped rotation from pseudo-time used to reduce steady residuals. A fixed dimensionless sixteen-node periodic linear residual; pseudo-time is an iteration parameter.",
                  "ja": "減衰回転の物理時刻と、定常残差を減衰させる擬似時間を例ごとに区別します。 無次元の固定16点・周期・線形残差。疑似時間は反復パラメータです。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#linear-evolution-system-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#linear-evolution-system-ja"
                }
              },
              {
                "context_problem_id": "jameson-steady-linear-modes",
                "id": "finite-dimensional-linear-system",
                "name": {
                  "en": "Finite-dimensional linear systems and factorizations",
                  "ja": "有限次元線形方程式と行列分解"
                },
                "note": {
                  "en": "Finite matrices A and right-hand sides b define algebraic problems. Fixed LU, Cholesky, refinement and symmetric-indefinite saddle controls are distinct from continuum PDE solutions. A fixed dimensionless sixteen-node periodic linear residual; pseudo-time is an iteration parameter.",
                  "ja": "有限行列Aと右辺bの代数問題です。LU/Cholesky・混合精度改良・対称不定値鞍点系を固定例で検査し、連続PDEの解とは区別します。 無次元の固定16点・周期・線形残差。疑似時間は反復パラメータです。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-linear-system-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-linear-system-ja"
                }
              },
              {
                "id": "formulation-jameson-steady-linear-modes",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use the same base state in every stage and retain complete fields, stage residuals and evaluation counts.",
                  "ja": "全段で同じ基底状態を用い、全場・全段残差・評価回数を保存します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/jameson-steady-linear-modes/?lang=en#jameson-steady-linear-modes-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/jameson-steady-linear-modes/?lang=ja#jameson-steady-linear-modes-ja-algorithm"
                }
              },
              {
                "id": "linear-evolution-system",
                "name": {
                  "en": "Finite-dimensional linear evolution systems",
                  "ja": "有限次元の線形発展系"
                },
                "note": {
                  "en": "Each example distinguishes physical time in damped rotation from pseudo-time used to reduce steady residuals.",
                  "ja": "減衰回転の物理時刻と、定常残差を減衰させる擬似時間を例ごとに区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#linear-evolution-system-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#linear-evolution-system-ja"
                }
              },
              {
                "id": "finite-dimensional-linear-system",
                "name": {
                  "en": "Finite-dimensional linear systems and factorizations",
                  "ja": "有限次元線形方程式と行列分解"
                },
                "note": {
                  "en": "Finite matrices A and right-hand sides b define algebraic problems. Fixed LU, Cholesky, refinement and symmetric-indefinite saddle controls are distinct from continuum PDE solutions.",
                  "ja": "有限行列Aと右辺bの代数問題です。LU/Cholesky・混合精度改良・対称不定値鞍点系を固定例で検査し、連続PDEの解とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-linear-system-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-linear-system-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "jameson-steady-linear-modes",
                "image": {
                  "caption": {
                    "en": "Apply four steady residual stages on a periodic grid, separating damping, neutrality and amplification of discrete modes. Drawn from saved arrays. The first-run goal shortfall and each rerun’s actual target decisions remain explicit in the saved JSON. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                    "ja": "周期格子の実残差に4段定常反復を適用し、離散モードの減衰・中立・増幅を区別します。 保存配列から作図。 初回の元精度目標未達と再実行の実測判定は保存JSONで区別します。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
                  },
                  "height": 424,
                  "sha256": "bb7038e55ff63e665f2a3f71cf33992cbea96efcc3753578b819fd4335e22432",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/steady-rk/results/jameson-steady-linear-modes-preview.png",
                  "width": 1090
                },
                "name": {
                  "en": "Real-space mode damping with steady multistage RK",
                  "ja": "定常多段RKの実空間モード減衰"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/jameson-steady-linear-modes/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/jameson-steady-linear-modes/?lang=ja"
                }
              },
              {
                "id": "jameson-steady-linear-modes",
                "image": {
                  "caption": {
                    "en": "Real-space mode damping with steady multistage RK: saved validation figure for this execution.",
                    "ja": "定常多段RKの実空間モード減衰：この実行例の保存済み検証図。"
                  },
                  "height": 636,
                  "kind": "case-validation",
                  "sha256": "29bbdcd63dc7154cb330aca395650a32045cb43159dd07b05b47ddc53774f1c7",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/steady-rk/results/jameson-steady-linear-modes.png",
                  "width": 1635
                },
                "name": {
                  "en": "Real-space mode damping with steady multistage RK",
                  "ja": "定常多段RKの実空間モード減衰"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "jameson-steady-linear-modes",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/steady-rk/results/jameson-steady-linear-modes.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/steady-rk/results/jameson-steady-linear-modes.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "jameson-steady-linear-modes",
                "id": "jameson-steady-rk",
                "name": {
                  "en": "Jameson-type steady multistage Runge–Kutta",
                  "ja": "Jameson型の定常多段Runge–Kutta"
                },
                "note": {
                  "en": "Use the same base state in every stage and retain complete fields, stage residuals and evaluation counts.",
                  "ja": "全段で同じ基底状態を用い、全場・全段残差・評価回数を保存します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jameson-steady-rk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jameson-steady-rk/?lang=ja"
                }
              },
              {
                "id": "jameson-steady-rk",
                "name": {
                  "en": "Jameson-type steady multistage Runge–Kutta",
                  "ja": "Jameson型の定常多段Runge–Kutta"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jameson-steady-rk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jameson-steady-rk/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-jameson-steady-linear-modes",
                "name": {
                  "en": "Real-space mode damping with steady multistage RK — references and comparison conditions",
                  "ja": "定常多段RKの実空間モード減衰：参照・比較条件"
                },
                "note": {
                  "en": "Retain all 41 original numerical targets and their actual decisions. Only the expanding-control absolute residual goal is a separate study outcome; the other 40 requirements and faithful recomputation from saved arrays remain mandatory.",
                  "ja": "元の41数値目標と実際の真偽を変更せず保存します。増幅制御の絶対残差目標だけを研究結果として分離し、他40条件と保存配列からの判定再計算・正確な表示を必須にします。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/jameson-steady-linear-modes/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/jameson-steady-linear-modes/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "jameson-steady-linear-modes",
                "id": "jameson-steady-linear-modes",
                "name": {
                  "en": "Real-space mode damping with steady multistage RK",
                  "ja": "定常多段RKの実空間モード減衰"
                },
                "note": {
                  "en": "Analytic reference A fixed dimensionless sixteen-node periodic linear residual; pseudo-time is an iteration parameter. Limited to a fixed linear example; no JST compressible flux, nonlinear fourth-order RK or all-start convergence claim. Verification of this study does not mean that all original numerical targets were met.",
                  "ja": "解析解 無次元の固定16点・周期・線形残差。疑似時間は反復パラメータです。 固定線形例に限定。JST圧縮性流束や非線形4次RK、任意初期値の収束は検証しません。 元の全数値目標の合格を意味する公開ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-jameson-steady-linear-modes-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-jameson-steady-linear-modes-ja"
                }
              },
              {
                "id": "jameson-steady-linear-modes",
                "name": {
                  "en": "Real-space mode damping with steady multistage RK",
                  "ja": "定常多段RKの実空間モード減衰"
                },
                "note": {
                  "en": "Analytic reference A fixed dimensionless sixteen-node periodic linear residual; pseudo-time is an iteration parameter.",
                  "ja": "解析解 無次元の固定16点・周期・線形残差。疑似時間は反復パラメータです。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-jameson-steady-linear-modes-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-jameson-steady-linear-modes-ja"
                }
              },
              {
                "id": "validation-jameson-steady-linear-modes",
                "name": {
                  "en": "Real-space mode damping with steady multistage RK — references and checks",
                  "ja": "定常多段RKの実空間モード減衰：参照・検証"
                },
                "note": {
                  "en": "Retain all 41 original numerical targets and their actual decisions. Only the expanding-control absolute residual goal is a separate study outcome; the other 40 requirements and faithful recomputation from saved arrays remain mandatory.",
                  "ja": "元の41数値目標と実際の真偽を変更せず保存します。増幅制御の絶対残差目標だけを研究結果として分離し、他40条件と保存配列からの判定再計算・正確な表示を必須にします。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/jameson-steady-linear-modes/?lang=en#jameson-steady-linear-modes-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/jameson-steady-linear-modes/?lang=ja#jameson-steady-linear-modes-ja-validation"
                }
              },
              {
                "context_execution_id": "jameson-steady-linear-modes",
                "id": "jameson-steady-linear-modes",
                "name": {
                  "en": "Real-space mode damping with steady multistage RK",
                  "ja": "定常多段RKの実空間モード減衰"
                },
                "note": {
                  "en": "Analytic reference A fixed dimensionless sixteen-node periodic linear residual; pseudo-time is an iteration parameter. Limited to a fixed linear example; no JST compressible flux, nonlinear fourth-order RK or all-start convergence claim. Verification of this study does not mean that all original numerical targets were met.",
                  "ja": "解析解 無次元の固定16点・周期・線形残差。疑似時間は反復パラメータです。 固定線形例に限定。JST圧縮性流束や非線形4次RK、任意初期値の収束は検証しません。 元の全数値目標の合格を意味する公開ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-jameson-steady-linear-modes-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-jameson-steady-linear-modes-ja"
                }
              }
            ]
          },
          "id": "validation-steady-rk",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. A 16-component periodic linear field measures pseudo-time residual damping with stable, neutral and expanding controls. This is distinct from fourth-order accuracy for nonlinear physical-time problems.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 16成分の周期線形場で擬似時間の残差減衰を測り、安定・非減衰・発散の対照を示します。非線形非定常問題の4次精度とは区別します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-steady-rk/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-steady-rk/"
        },
        "title": {
          "en": "Modal damping of steady multistage RK",
          "ja": "定常多段RKのモード減衰"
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
        "pointer": "/chapters/validation-steady-rk",
        "record_sha256": "74ae61f25fac43a8700851ee4c7e63f23658546a3eda56d3dc690f310420b4fc",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-steady-rk/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-steady-rk/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Modal damping of steady multistage RK\". Linked methods: Jameson-type steady multistage Runge–Kutta; Jameson-type steady multistage Runge–Kutta. Scope of linked resources: Use the same base state in every stage and retain complete fields, stage residuals and evaluation counts. Linked equations: Finite-dimensional linear evolution systems; Finite-dimensional linear systems and factorizations; This execution’s formulation and conditions; Finite-dimensional linear evolution systems; Finite-dimensional linear systems and factorizations. Scope of linked resources: Each example distinguishes physical time in damped rotation from pseudo-time used to reduce steady residuals. A fixed dimensionless sixteen-node periodic linear residual; pseudo-time is an iteration parameter. Linked references: Real-space mode damping with steady multistage RK — references and comparison conditions; Real-space mode damping with steady multistage RK; Real-space mode damping with steady multistage RK; Real-space mode damping with steady multistage RK — references and checks; Real-space mode damping with steady multistage RK. Scope of linked resources: Retain all 41 original numerical targets and their actual decisions. Only the expanding-control absolute residual goal is a separate study outcome; the other 40 requirements and faithful recomputation from saved arrays remain mandatory. Scope of linked resources: Apply four steady residual stages on a periodic grid, separating damping, neutrality and amplification of discrete modes. The retained first run missed the original absolute residual goal in the expanding control. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Modal damping of steady multistage RK",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-steady-rk"
    },
    "coverage": "Resource metadata for chapter validation-steady-rk. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_steady_rk.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-steady-rk-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Modal damping of steady multistage RK\". Linked methods: Jameson-type steady multistage Runge–Kutta; Jameson-type steady multistage Runge–Kutta. Scope of linked resources: Use the same base state in every stage and retain complete fields, stage residuals and evaluation counts. Linked equations: Finite-dimensional linear evolution systems; Finite-dimensional linear systems and factorizations; This execution’s formulation and conditions; Finite-dimensional linear evolution systems; Finite-dimensional linear systems and factorizations. Scope of linked resources: Each example distinguishes physical time in damped rotation from pseudo-time used to reduce steady residuals. A fixed dimensionless sixteen-node periodic linear residual; pseudo-time is an iteration parameter. Linked references: Real-space mode damping with steady multistage RK — references and comparison conditions; Real-space mode damping with steady multistage RK; Real-space mode damping with steady multistage RK; Real-space mode damping with steady multistage RK — references and checks; Real-space mode damping with steady multistage RK. Scope of linked resources: Retain all 41 original numerical targets and their actual decisions. Only the expanding-control absolute residual goal is a separate study outcome; the other 40 requirements and faithful recomputation from saved arrays remain mandatory. Scope of linked resources: Apply four steady residual stages on a periodic grid, separating damping, neutrality and amplification of discrete modes. The retained first run missed the original absolute residual goal in the expanding control. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-steady-rk",
          "定常多段RKのモード減衰",
          "Modal damping of steady multistage RK",
          "nma-chapter-validation-steady-rk"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Modal damping of steady multistage RK",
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
  "id": "nma-chapter-validation-steady-rk",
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
    "validation-steady-rk",
    "定常多段RKのモード減衰",
    "Modal damping of steady multistage RK",
    "nma-chapter-validation-steady-rk"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Modal damping of steady multistage RK",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-steady-rk",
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

# Modal damping of steady multistage RK

NaN metadata entry for the chapter "Modal damping of steady multistage RK". Linked methods: Jameson-type steady multistage Runge–Kutta; Jameson-type steady multistage Runge–Kutta. Scope of linked resources: Use the same base state in every stage and retain complete fields, stage residuals and evaluation counts. Linked equations: Finite-dimensional linear evolution systems; Finite-dimensional linear systems and factorizations; This execution’s formulation and conditions; Finite-dimensional linear evolution systems; Finite-dimensional linear systems and factorizations. Scope of linked resources: Each example distinguishes physical time in damped rotation from pseudo-time used to reduce steady residuals. A fixed dimensionless sixteen-node periodic linear residual; pseudo-time is an iteration parameter. Linked references: Real-space mode damping with steady multistage RK — references and comparison conditions; Real-space mode damping with steady multistage RK; Real-space mode damping with steady multistage RK; Real-space mode damping with steady multistage RK — references and checks; Real-space mode damping with steady multistage RK. Scope of linked resources: Retain all 41 original numerical targets and their actual decisions. Only the expanding-control absolute residual goal is a separate study outcome; the other 40 requirements and faithful recomputation from saved arrays remain mandatory. Scope of linked resources: Apply four steady residual stages on a periodic grid, separating damping, neutrality and amplification of discrete modes. The retained first run missed the original absolute residual goal in the expanding control. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-steady-rk
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-steady-rk
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

定常多段RKのモード減衰



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
