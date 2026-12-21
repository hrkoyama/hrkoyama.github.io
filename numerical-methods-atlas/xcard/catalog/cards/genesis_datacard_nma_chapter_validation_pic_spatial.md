---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"PIC checks against independent spatial kernels\". Linked methods: Particle-in-cell / PIC; Cloud-in-cell assignment and interpolation; Velocity Verlet / particle leapfrog. Linked equations: This execution’s formulation and conditions; Electrostatic Vlasov–Poisson equations. Scope of linked resources: The independent path owns scalar deposition, explicit complex DFT sums and scalar gathering; it imports no primary spatial routines. Mathematical CIC, Nyquist convention, velocity-Verlet and initial arrays are intentionally shared. Linked references: Independently coded PIC spatial pipeline; Independently coded PIC spatial pipeline — references and checks; Independently coded PIC spatial pipeline; Cold-plasma oscillation with electrostatic CIC PIC — references and comparison conditions; Independently coded PIC spatial pipeline. Scope of linked resources: Finite-grid numerical reference Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Scope of linked resources: Compare vectorized CIC/FFT with separately authored scalar-particle CIC/dense DFT; each trajectory sources its own field at every kick. Scope of linked resources: The saved validation figure for this execution itself."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-pic-spatial",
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
      "en": "PIC checks against independent spatial kernels",
      "ja": "PICの独立空間実装との照合"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-pic-spatial. See the original record for evidence and limitations."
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
        "id": "validation-pic-spatial",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "pic-independent-spatial",
                "method_ids": [
                  "pic",
                  "cic",
                  "verlet"
                ],
                "name": {
                  "en": "Independently coded PIC spatial pipeline",
                  "ja": "PIC空間演算の独立実装照合"
                },
                "note": {
                  "en": "Compare vectorized CIC/FFT with separately authored scalar-particle CIC/dense DFT; each trajectory sources its own field at every kick.",
                  "ja": "ベクトル化CIC/FFTと、別に書いた粒子ループCIC・密なDFTを、それぞれが自己無撞着な場を毎kick計算する軌道全体で照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "id": "formulation-pic-independent-spatial",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "The independent path owns scalar deposition, explicit complex DFT sums and scalar gathering; it imports no primary spatial routines. Mathematical CIC, Nyquist convention, velocity-Verlet and initial arrays are intentionally shared.",
                  "ja": "独立側はPythonスカラー配置、明示的な複素DFT和、独自の補間ループを所有します。主側のFFT・配置・補間を呼びません。数学上のCIC、Nyquist規約、velocity-Verlet法、初期配列は共通です。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=en#pic-independent-spatial-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=ja#pic-independent-spatial-ja-algorithm"
                }
              },
              {
                "id": "vlasov-poisson",
                "name": {
                  "en": "Electrostatic Vlasov–Poisson equations",
                  "ja": "静電Vlasov–Poisson方程式"
                },
                "note": {
                  "en": "1D1V electrons and fixed neutralizing background. Separate weighted full-f particle,mesh and time approximations from the linear-reference scope.",
                  "ja": "1D1V電子と固定中性化背景。重み付き全分布PICの粒子・格子・時間近似と、線形参照の範囲を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#vlasov-poisson-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#vlasov-poisson-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "pic-independent-spatial",
                "image": {
                  "caption": {
                    "en": "Independently coded PIC spatial pipeline: saved validation figure for this execution.",
                    "ja": "PIC空間演算の独立実装照合：この実行例の保存済み検証図。"
                  },
                  "height": 1120,
                  "kind": "case-validation",
                  "sha256": "de8677583f27524c02fa336f64f31346092274ef880931f5b84f96f0ec2862f6",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/pic-spatial/results/pic-independent-spatial.png",
                  "width": 1600
                },
                "name": {
                  "en": "Independently coded PIC spatial pipeline",
                  "ja": "PIC空間演算の独立実装照合"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "cold-plasma-pic",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/pic-spatial/results/pic-independent-spatial.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/pic-spatial/results/pic-independent-spatial.png"
                }
              },
              {
                "context_chapter_id": "validation-pic-spatial",
                "id": "cold-plasma-pic",
                "image": {
                  "caption": {
                    "en": "One-dimensional periodic cold electrons, amplitude 0.001: stored CIC electrostatic-PIC displacement versus cos(t), with separate grid and timestep error sweeps.",
                    "ja": "1次元周期・振幅0.001の冷たい電子プラズマ。CIC静電PICの変位モードとcos(t)、別々の格子・時間刻み走査の保存誤差を表示。"
                  },
                  "height": 510,
                  "sha256": "f7b329fb160b94a559bd7553bd6bf398b6b6e133421778418d40a4c69107cb20",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/pic.png",
                  "width": 2250
                },
                "name": {
                  "en": "Cold-plasma oscillation with electrostatic CIC PIC",
                  "ja": "CIC静電PICの冷たいプラズマ振動"
                },
                "note": {
                  "en": "Update the field at every kick using independent CIC and explicit DFT kernels; state the shared temporal algorithm. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "各kickで独立なCICと明示DFTから場を更新し、同じ時間積分の共有範囲を明示します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "pic",
                "name": {
                  "en": "Particle-in-cell / PIC",
                  "ja": "Particle-in-Cell（PIC）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=ja"
                }
              },
              {
                "id": "cic",
                "name": {
                  "en": "Cloud-in-cell assignment and interpolation",
                  "ja": "Cloud-in-cellの割当てと補間"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=ja"
                }
              },
              {
                "id": "verlet",
                "name": {
                  "en": "Velocity Verlet / particle leapfrog",
                  "ja": "速度Verlet／粒子leapfrog法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "pic-independent-spatial",
                "name": {
                  "en": "Independently coded PIC spatial pipeline",
                  "ja": "PIC空間演算の独立実装照合"
                },
                "note": {
                  "en": "Finite-grid numerical reference Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories.",
                  "ja": "有限格子の数値参照 周期[0,2π]、256粒子、格子8/16/32、シード35001/35002、dt=.02、T=.24。位置は一様乱数、v=.2 Normal+.1 sin x。6組は別々に進めた12軌道です。 19 pytestと58/58固定判定が合格。6組＝12の自己無撞着軌道を13時刻全てで照合し、最大差は位置8.88e−16・速度3.33e−16・電場8.33e−16・電荷2.89e−15。pytest+mainは0.392秒。最初の小pytestは周期端点の添字不具合で17/18となり、元記録を保持して修正後に全計算を実行しました。 離散演算の独立したコーディング照合です。時間積分法や連続方程式を変えた独立エンジン、連続極限の収束、冷たいプラズマの振動参照の再現を意味しません。既存cold-plasma-picの関連補助検証として扱い、温かい初期速度の軌道を冷たい解と同一視しません。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-pic-independent-spatial-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-pic-independent-spatial-ja"
                }
              },
              {
                "id": "validation-pic-independent-spatial",
                "name": {
                  "en": "Independently coded PIC spatial pipeline — references and checks",
                  "ja": "PIC空間演算の独立実装照合：参照・検証"
                },
                "note": {
                  "en": "19pytest and58/58fixed gates passed. Compare six pairs=twelve self-consistent trajectories at all13states; maximum differences:x8.88e-16,v3.33e-16,E8.33e-16,rho2.89e-15. Shared pytest+main.392s. Initial small pytest retained17/18with a periodic-index failure; integer wrapping was corrected before the first fixed main batch.",
                  "ja": "19 pytestと58/58固定判定が合格。6組＝12の自己無撞着軌道を13時刻全てで照合し、最大差は位置8.88e−16・速度3.33e−16・電場8.33e−16・電荷2.89e−15。pytest+mainは0.392秒。最初の小pytestは周期端点の添字不具合で17/18となり、元記録を保持して修正後に全計算を実行しました。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=en#pic-independent-spatial-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=ja#pic-independent-spatial-ja-validation"
                }
              },
              {
                "context_execution_id": "pic-independent-spatial",
                "id": "pic-independent-spatial",
                "name": {
                  "en": "Independently coded PIC spatial pipeline",
                  "ja": "PIC空間演算の独立実装照合"
                },
                "note": {
                  "en": "Finite-grid numerical reference Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories.",
                  "ja": "有限格子の数値参照 周期[0,2π]、256粒子、格子8/16/32、シード35001/35002、dt=.02、T=.24。位置は一様乱数、v=.2 Normal+.1 sin x。6組は別々に進めた12軌道です。 19 pytestと58/58固定判定が合格。6組＝12の自己無撞着軌道を13時刻全てで照合し、最大差は位置8.88e−16・速度3.33e−16・電場8.33e−16・電荷2.89e−15。pytest+mainは0.392秒。最初の小pytestは周期端点の添字不具合で17/18となり、元記録を保持して修正後に全計算を実行しました。 離散演算の独立したコーディング照合です。時間積分法や連続方程式を変えた独立エンジン、連続極限の収束、冷たいプラズマの振動参照の再現を意味しません。既存cold-plasma-picの関連補助検証として扱い、温かい初期速度の軌道を冷たい解と同一視しません。 周期[0,2π]、256粒子、格子8/16/32、シード35001/35002、dt=.02、T=.24。位置は一様乱数、v=.2 Normal+.1 sin x。6組は別々に進めた12軌道です。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-pic-independent-spatial-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-pic-independent-spatial-ja"
                }
              },
              {
                "context_chapter_id": "validation-pic-spatial",
                "id": "problem-cold-plasma-pic",
                "name": {
                  "en": "Cold-plasma oscillation with electrostatic CIC PIC — references and comparison conditions",
                  "ja": "CIC静電PICの冷たいプラズマ振動：参照・比較条件"
                },
                "note": {
                  "en": "Update the field at every kick using independent CIC and explicit DFT kernels; state the shared temporal algorithm. Compare with linear cold-plasma displacement cos(t); check charge compatibility, Poisson residual, self force, and separate grid/timestep series. This is not an exact reference for general nonlinear PIC trajectories. The companion retains stationary background ions and separates charge, momentum and particle/field-energy diagnostics from trajectory error. Its reference is small-amplitude linear theory, supplying no evidence for thermal Landau damping or electromagnetic PIC.",
                  "ja": "各kickで独立なCICと明示DFTから場を更新し、同じ時間積分の共有範囲を明示します。 小振幅の冷たいプラズマの線形変位cos(t)と比較し、電荷整合性・Poisson残差・自己力、格子系列と時間刻み系列を確認します。一般の非線形PIC軌道の厳密解という主張ではありません。 追加版は静止イオン背景のまま、電荷・運動量・粒子と場のエネルギーを軌道誤差と分けます。小振幅線形参照であり、熱的Landau減衰や電磁PICの根拠ではありません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-pic-spatial",
                "context_problem_id": "cold-plasma-pic",
                "id": "pic-independent-spatial",
                "name": {
                  "en": "Independently coded PIC spatial pipeline",
                  "ja": "PIC空間演算の独立実装照合"
                },
                "note": {
                  "en": "Update the field at every kick using independent CIC and explicit DFT kernels; state the shared temporal algorithm. Finite-grid numerical reference Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories.",
                  "ja": "各kickで独立なCICと明示DFTから場を更新し、同じ時間積分の共有範囲を明示します。 有限格子の数値参照 周期[0,2π]、256粒子、格子8/16/32、シード35001/35002、dt=.02、T=.24。位置は一様乱数、v=.2 Normal+.1 sin x。6組は別々に進めた12軌道です。 19 pytestと58/58固定判定が合格。6組＝12の自己無撞着軌道を13時刻全てで照合し、最大差は位置8.88e−16・速度3.33e−16・電場8.33e−16・電荷2.89e−15。pytest+mainは0.392秒。最初の小pytestは周期端点の添字不具合で17/18となり、元記録を保持して修正後に全計算を実行しました。 離散演算の独立したコーディング照合です。時間積分法や連続方程式を変えた独立エンジン、連続極限の収束、冷たいプラズマの振動参照の再現を意味しません。既存cold-plasma-picの関連補助検証として扱い、温かい初期速度の軌道を冷たい解と同一視しません。 周期[0,2π]、256粒子、格子8/16/32、シード35001/35002、dt=.02、T=.24。位置は一様乱数、v=.2 Normal+.1 sin x。6組は別々に進めた12軌道です。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-pic-independent-spatial-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-pic-independent-spatial-ja"
                }
              }
            ]
          },
          "id": "validation-pic-spatial",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Update the field at every kick using independent CIC and explicit DFT kernels; state the shared temporal algorithm.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 各kickで独立なCICと明示DFTから場を更新し、同じ時間積分の共有範囲を明示します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-pic-spatial/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-pic-spatial/"
        },
        "title": {
          "en": "PIC checks against independent spatial kernels",
          "ja": "PICの独立空間実装との照合"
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
        "pointer": "/chapters/validation-pic-spatial",
        "record_sha256": "57a6bb9f20037c6ac8f5e345d9fe5734dd686065d3e96ca74cbcc41487a80573",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-pic-spatial/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-pic-spatial/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"PIC checks against independent spatial kernels\". Linked methods: Particle-in-cell / PIC; Cloud-in-cell assignment and interpolation; Velocity Verlet / particle leapfrog. Linked equations: This execution’s formulation and conditions; Electrostatic Vlasov–Poisson equations. Scope of linked resources: The independent path owns scalar deposition, explicit complex DFT sums and scalar gathering; it imports no primary spatial routines. Mathematical CIC, Nyquist convention, velocity-Verlet and initial arrays are intentionally shared. Linked references: Independently coded PIC spatial pipeline; Independently coded PIC spatial pipeline — references and checks; Independently coded PIC spatial pipeline; Cold-plasma oscillation with electrostatic CIC PIC — references and comparison conditions; Independently coded PIC spatial pipeline. Scope of linked resources: Finite-grid numerical reference Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Scope of linked resources: Compare vectorized CIC/FFT with separately authored scalar-particle CIC/dense DFT; each trajectory sources its own field at every kick. Scope of linked resources: The saved validation figure for this execution itself.",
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
      "title": "PIC checks against independent spatial kernels",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-pic-spatial"
    },
    "coverage": "Resource metadata for chapter validation-pic-spatial. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_pic_spatial.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-pic-spatial-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"PIC checks against independent spatial kernels\". Linked methods: Particle-in-cell / PIC; Cloud-in-cell assignment and interpolation; Velocity Verlet / particle leapfrog. Linked equations: This execution’s formulation and conditions; Electrostatic Vlasov–Poisson equations. Scope of linked resources: The independent path owns scalar deposition, explicit complex DFT sums and scalar gathering; it imports no primary spatial routines. Mathematical CIC, Nyquist convention, velocity-Verlet and initial arrays are intentionally shared. Linked references: Independently coded PIC spatial pipeline; Independently coded PIC spatial pipeline — references and checks; Independently coded PIC spatial pipeline; Cold-plasma oscillation with electrostatic CIC PIC — references and comparison conditions; Independently coded PIC spatial pipeline. Scope of linked resources: Finite-grid numerical reference Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Scope of linked resources: Compare vectorized CIC/FFT with separately authored scalar-particle CIC/dense DFT; each trajectory sources its own field at every kick. Scope of linked resources: The saved validation figure for this execution itself.",
        "keywords": [
          "chapter",
          "validation-pic-spatial",
          "PICの独立空間実装との照合",
          "PIC checks against independent spatial kernels",
          "nma-chapter-validation-pic-spatial"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "PIC checks against independent spatial kernels",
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
  "id": "nma-chapter-validation-pic-spatial",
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
    "validation-pic-spatial",
    "PICの独立空間実装との照合",
    "PIC checks against independent spatial kernels",
    "nma-chapter-validation-pic-spatial"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "PIC checks against independent spatial kernels",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-pic-spatial",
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

# PIC checks against independent spatial kernels

NaN metadata entry for the chapter "PIC checks against independent spatial kernels". Linked methods: Particle-in-cell / PIC; Cloud-in-cell assignment and interpolation; Velocity Verlet / particle leapfrog. Linked equations: This execution’s formulation and conditions; Electrostatic Vlasov–Poisson equations. Scope of linked resources: The independent path owns scalar deposition, explicit complex DFT sums and scalar gathering; it imports no primary spatial routines. Mathematical CIC, Nyquist convention, velocity-Verlet and initial arrays are intentionally shared. Linked references: Independently coded PIC spatial pipeline; Independently coded PIC spatial pipeline — references and checks; Independently coded PIC spatial pipeline; Cold-plasma oscillation with electrostatic CIC PIC — references and comparison conditions; Independently coded PIC spatial pipeline. Scope of linked resources: Finite-grid numerical reference Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Scope of linked resources: Compare vectorized CIC/FFT with separately authored scalar-particle CIC/dense DFT; each trajectory sources its own field at every kick. Scope of linked resources: The saved validation figure for this execution itself.

## Identity and scope

- Card ID: nma-chapter-validation-pic-spatial
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-pic-spatial
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

PICの独立空間実装との照合



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
