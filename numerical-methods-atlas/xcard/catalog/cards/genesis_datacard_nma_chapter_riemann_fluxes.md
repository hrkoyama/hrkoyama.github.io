---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation\". Linked methods: Godunov-type finite volumes; HLL; HLLC; Roe; HLLE / Einfeldt wave speeds. Linked code: Sod shock tube: Godunov-type update and self-similar reference; SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states; Godunov-type finite volumes — code and checks; Double Mach reflection: lightweight grid verification; Mach3 forward step: wall budgets and grid verification; Guderley converging shock: lightweight spherical-radial verification; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; HLL — code and checks; HLLC — code and checks; Low-Mach isentropic vortex: preconditioned Roe flux verification; Roe — code and checks; HLLE / Einfeldt wave speeds — code and checks. Scope of linked resources: Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "riemann-fluxes",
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
      "en": "Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation",
      "ja": "Godunov・HLL・HLLE・HLLC・Roe：保存則から数値流束を作る"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter riemann-fluxes. See the original record for evidence and limitations."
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
        "id": "riemann-fluxes",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "sod",
                "method_ids": [
                  "godunov",
                  "hllc"
                ],
                "name": {
                  "en": "Sod shock tube: Godunov-type update and self-similar reference",
                  "ja": "Sod衝撃波管：Godunov型更新と自己相似解"
                },
                "note": {
                  "en": "Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution.",
                  "ja": "γ=1.4、左右(ρ,u,p)=(1,0,1)/(0.125,0,0.1)、初期不連続x=0.5、t=0.2の標準問題。80/160セルの区分一定Godunov型＋HLLC＋SSPRK3を自己相似Euler解と比較する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/sod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/sod/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "swashes-topography",
                "method_ids": [
                  "godunov",
                  "hll",
                  "forward-euler"
                ],
                "name": {
                  "en": "SWASHES topographic flow: lakes and nonzero steady discharge",
                  "ja": "SWASHES地形流：静水と非零流量の定常解"
                },
                "note": {
                  "en": "Check two lake equilibria separately from nonzero subcritical flow, distinguishing lake preservation from moving-flow discretization error.",
                  "ja": "水没・露出した隆起上の静水と、非零流量の亜臨界定常解を別々に検査します。静水の保存と、動く定常流に残る離散化誤差を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/swashes-topography/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/swashes-topography/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dry-bed-dam-break",
                "method_ids": [
                  "godunov",
                  "hll",
                  "forward-euler"
                ],
                "name": {
                  "en": "Dry-bed dam break: actual wetting and dry states",
                  "ja": "乾いた河床のダム破壊：実際のwetting/drying"
                },
                "note": {
                  "en": "Start the right half at exactly h=q=0 and compare wetting-front advance, conservation and conservative errors with the Ritter analytic solution.",
                  "ja": "右半分を厳密にh=q=0として開始する浅水方程式を解き、実際の乾湿前線の進行と保存をRitter解析解と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-godunov",
                "method_ids": [
                  "godunov"
                ],
                "name": {
                  "en": "Godunov-type finite volumes — code and checks",
                  "ja": "Godunov型有限体積法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "double-mach-reflection",
                "method_ids": [
                  "hll",
                  "heun"
                ],
                "name": {
                  "en": "Double Mach reflection: lightweight grid verification",
                  "ja": "Double Mach反射：多格子の軽量検証"
                },
                "note": {
                  "en": "Full 2D Euler finite volumes evolve the existing Double Mach initial/boundary data to T=.2 on64x16,128x32 and256x64 cells. Compare a separately written finite-grid reference, actual boundary-flux budgets, an upper incident-front position and a fixed near-wall region.",
                  "ja": "既存のDouble Mach反射と同じ初期値・境界を使い、64×16・128×32・256×64の実2D Euler有限体積計算をT=.2まで実行します。別実装の有限格子参照との差、実際の境界流束収支、上部の入射衝撃位置と壁近傍を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/double-mach-reflection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/double-mach-reflection/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "forward-step-m3",
                "method_ids": [
                  "hll",
                  "heun"
                ],
                "name": {
                  "en": "Mach3 forward step: wall budgets and grid verification",
                  "ja": "Mach 3前向きステップ：壁面収支と多格子検証"
                },
                "note": {
                  "en": "Actual2D Euler finite volumes evolve60x20,120x40 and240x80 meshes toT4, comparing separately implemented MUSCL finite-grid references. Actual numerical wall fluxes, including the vertical and horizontal step faces, close all four conserved budgets. Figures and code explicitly use the variant without corner entropy correction.",
                  "ja": "実際の2次元Euler有限体積計算を60×20・120×40・240×80でT=4まで行い、別実装のMUSCL有限格子参照と比較します。段差の垂直面・上面を含む実際の数値流束から4保存量の収支を評価し、角のエントロピー補正を加えない変種として図とコードを公開します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/forward-step-m3/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/forward-step-m3/?lang=ja"
                }
              },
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
              },
              {
                "availability": "run",
                "id": "srhd-collision",
                "method_ids": [
                  "hll",
                  "muscl",
                  "minmod",
                  "ssprk33"
                ],
                "name": {
                  "en": "SRHD symmetric two-shock collision",
                  "ja": "SRHDの対称二衝撃波衝突"
                },
                "note": {
                  "en": "Compare a relativistic symmetric collision with independent exact Taub-based conserved cell means; save actual1D x–t fields.",
                  "ja": "相対論的な対称衝突を、独立なTaub関係から得る厳密な保存量セル平均と比較し、実際の1D時空間場を保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srhd-collision/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srhd-collision/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "srmhd-alfven",
                "method_ids": [
                  "hll",
                  "muscl",
                  "minmod",
                  "ssprk33"
                ],
                "name": {
                  "en": "SRMHD finite-amplitude circularly polarized Alfvén wave",
                  "ja": "SRMHDの有限振幅円偏極Alfvén波"
                },
                "note": {
                  "en": "Evolve a nonlinear finite-amplitude wave for one period with full SRMHD magnetic stress and induction; check exact cell means,phase,amplitude and refinement.",
                  "ja": "完全な磁気応力と誘導を含むSRMHDで非線形有限振幅波を1周期進め、厳密セル平均、位相、振幅と細分化を検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srmhd-alfven/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srmhd-alfven/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-hll",
                "method_ids": [
                  "hll"
                ],
                "name": {
                  "en": "HLL — code and checks",
                  "ja": "HLL：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-hllc",
                "method_ids": [
                  "hllc"
                ],
                "name": {
                  "en": "HLLC — code and checks",
                  "ja": "HLLC：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hllc/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hllc/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "low-mach-vortex",
                "method_ids": [
                  "roe",
                  "low-mach-preconditioning",
                  "muscl",
                  "ssprk33"
                ],
                "name": {
                  "en": "Low-Mach isentropic vortex: preconditioned Roe flux verification",
                  "ja": "低Mach等エントロピー渦：前処理Roe流束の軽量検証"
                },
                "note": {
                  "en": "The same nonlinear 2D Euler vortex is evolved to T=0.1 on N=16/32/64 at background Mach 0.1/0.01, comparing ordinary Roe with Miczek spatial flux preconditioning. Twelve fixed runs retain velocity and dynamically scaled pressure errors, conserved budgets, acoustic steps and actual stage states.",
                  "ja": "同じ非線形2次元Euler渦をN=16/32/64、背景Mach数.1/.01でT=.1まで進め、通常RoeとMiczek型の空間流束前処理を比較します。全12計算で、速度・動圧スケールの圧力誤差、保存収支、音響刻み、実段状態を調べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/low-mach-vortex/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/low-mach-vortex/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-roe",
                "method_ids": [
                  "roe"
                ],
                "name": {
                  "en": "Roe — code and checks",
                  "ja": "Roe法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-hlle",
                "method_ids": [
                  "hlle"
                ],
                "name": {
                  "en": "HLLE / Einfeldt wave speeds — code and checks",
                  "ja": "HLLE／Einfeldt波速：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "godunov",
                "name": {
                  "en": "Godunov-type finite volumes",
                  "ja": "Godunov型有限体積法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=ja"
                }
              },
              {
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
                }
              },
              {
                "id": "hllc",
                "name": {
                  "en": "HLLC",
                  "ja": "HLLC"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hllc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hllc/?lang=ja"
                }
              },
              {
                "id": "roe",
                "name": {
                  "en": "Roe",
                  "ja": "Roe法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=ja"
                }
              },
              {
                "id": "hlle",
                "name": {
                  "en": "HLLE / Einfeldt wave speeds",
                  "ja": "HLLE／Einfeldt波速"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "riemann-fluxes",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/riemann-fluxes/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/riemann-fluxes/"
        },
        "title": {
          "en": "Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation",
          "ja": "Godunov・HLL・HLLE・HLLC・Roe：保存則から数値流束を作る"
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
        "pointer": "/chapters/riemann-fluxes",
        "record_sha256": "930164c92d5d7ad821730a04c47263fa998edf3e8f8c87c584c2d9652b3633cc",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/riemann-fluxes/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/riemann-fluxes/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation\". Linked methods: Godunov-type finite volumes; HLL; HLLC; Roe; HLLE / Einfeldt wave speeds. Linked code: Sod shock tube: Godunov-type update and self-similar reference; SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states; Godunov-type finite volumes — code and checks; Double Mach reflection: lightweight grid verification; Mach3 forward step: wall budgets and grid verification; Guderley converging shock: lightweight spherical-radial verification; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; HLL — code and checks; HLLC — code and checks; Low-Mach isentropic vortex: preconditioned Roe flux verification; Roe — code and checks; HLLE / Einfeldt wave speeds — code and checks. Scope of linked resources: Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution.",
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
      "title": "Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-riemann-fluxes"
    },
    "coverage": "Resource metadata for chapter riemann-fluxes. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_riemann_fluxes.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-riemann-fluxes-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation\". Linked methods: Godunov-type finite volumes; HLL; HLLC; Roe; HLLE / Einfeldt wave speeds. Linked code: Sod shock tube: Godunov-type update and self-similar reference; SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states; Godunov-type finite volumes — code and checks; Double Mach reflection: lightweight grid verification; Mach3 forward step: wall budgets and grid verification; Guderley converging shock: lightweight spherical-radial verification; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; HLL — code and checks; HLLC — code and checks; Low-Mach isentropic vortex: preconditioned Roe flux verification; Roe — code and checks; HLLE / Einfeldt wave speeds — code and checks. Scope of linked resources: Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution.",
        "keywords": [
          "chapter",
          "riemann-fluxes",
          "Godunov・HLL・HLLE・HLLC・Roe：保存則から数値流束を作る",
          "Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation",
          "nma-chapter-riemann-fluxes"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation",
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
  "id": "nma-chapter-riemann-fluxes",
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
    "riemann-fluxes",
    "Godunov・HLL・HLLE・HLLC・Roe：保存則から数値流束を作る",
    "Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation",
    "nma-chapter-riemann-fluxes"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-riemann-fluxes",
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

# Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation

NaN metadata entry for the chapter "Godunov, HLL, HLLE, HLLC and Roe: numerical fluxes from conservation". Linked methods: Godunov-type finite volumes; HLL; HLLC; Roe; HLLE / Einfeldt wave speeds. Linked code: Sod shock tube: Godunov-type update and self-similar reference; SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states; Godunov-type finite volumes — code and checks; Double Mach reflection: lightweight grid verification; Mach3 forward step: wall budgets and grid verification; Guderley converging shock: lightweight spherical-radial verification; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; HLL — code and checks; HLLC — code and checks; Low-Mach isentropic vortex: preconditioned Roe flux verification; Roe — code and checks; HLLE / Einfeldt wave speeds — code and checks. Scope of linked resources: Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution.

## Identity and scope

- Card ID: nma-chapter-riemann-fluxes
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/riemann-fluxes
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Godunov・HLL・HLLE・HLLC・Roe：保存則から数値流束を作る



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
