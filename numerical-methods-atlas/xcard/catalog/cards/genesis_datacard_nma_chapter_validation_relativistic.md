---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"SRHD collision and nonlinear SRMHD Alfven wave\". Linked methods: HLL; MUSCL reconstruction; Minmod; SSPRK(3,3); HLL; MUSCL reconstruction; Minmod; SSPRK(3,3); HLL; MUSCL reconstruction; Minmod; SSPRK(3,3). Scope of linked resources: Use the shared seven-component RMHD operator at B=0 with primitive MUSCL/minmod, causal HLL bounds±1 and SSPRK33. Safeguarded Newton recovers the physical Z=rho h W² root; check residual and full conserved-state roundtrip. Linked equations: Special-relativistic hydrodynamics (SRHD); Special-relativistic ideal MHD (SRMHD); Special-relativistic ideal MHD (SRMHD); This execution’s formulation and conditions; Special-relativistic hydrodynamics (SRHD); This execution’s formulation and conditions. Scope of linked resources: Ideal fluid in flat Cartesian spacetime,c=1. Add a mild fixed symmetric two-shock example with gamma-law EOS and primitive recovery; no general three-wave Riemann,extreme-Lorentz-factor or GR claim. c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Linked references: SRHD symmetric two-shock collision — references and comparison conditions; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD finite-amplitude circularly polarized Alfvén wave — references and comparison conditions; SRMHD circular wave: finite-amplitude exact family and independent tensor integration; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD circular wave: finite-amplitude exact family and independent tensor integration; SRHD symmetric two-shock collision — references and checks; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD finite-amplitude circularly polarized Alfvén wave — references and checks; SRMHD circular wave: finite-amplitude exact family and independent tensor integration. Scope of linked resources: Predeclare25 pytest tests,six runs,110 group gates and six reference qualifiers. Check all-component boundary budgets, stage/face admissibility,D/E refinement,star pressure,shock positions and reflection. Compare actual final states with independent scalar-pressure SRHD recovery and flux. Linked code: SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave. Scope of linked resources: Compare a relativistic symmetric collision with independent exact Taub-based conserved cell means; save actual1D x–t fields. Linked figures: SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-relativistic",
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
      "en": "SRHD collision and nonlinear SRMHD Alfven wave",
      "ja": "SRHD衝突・SRMHD非線形Alfvén波"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-relativistic. See the original record for evidence and limitations."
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
        "id": "validation-relativistic",
        "resource_navigation": {
          "groups": {
            "code": [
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
              }
            ],
            "equations": [
              {
                "context_problem_id": "srhd-collision",
                "id": "srhd",
                "name": {
                  "en": "Special-relativistic hydrodynamics (SRHD)",
                  "ja": "特殊相対論的流体（SRHD）"
                },
                "note": {
                  "en": "Ideal fluid in flat Cartesian spacetime,c=1. Add a mild fixed symmetric two-shock example with gamma-law EOS and primitive recovery; no general three-wave Riemann,extreme-Lorentz-factor or GR claim. c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints.",
                  "ja": "c=1、平坦なCartesian時空の理想流体。γ則EOSと原始変数回復を使う穏やかな対称二衝撃波の固定例を追加。一般三波Riemann解、極端なLorentz因子、一般相対論を検証したとはしません。 c=1、γ=5/3、ρ=1、p=.1、左右v=±.3、B=0。区間[0,1]、初期不連続x=.5、t=.3、96/192/384セル。衝撃波が端へ届く前の外挿境界です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#srhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#srhd-ja"
                }
              },
              {
                "context_problem_id": "srmhd-alfven",
                "id": "srmhd",
                "name": {
                  "en": "Special-relativistic ideal MHD (SRMHD)",
                  "ja": "特殊相対論的理想MHD（SRMHD）"
                },
                "note": {
                  "en": "Flat spacetime,ideal conductivity,gamma-law EOS,c=4pi=1; b^mu is the comoving magnetic four-vector. The1D solver evolves seven conserved variables with full magnetic stress and induction, using coupled RMHD Z recovery. Distinguish it from GRMHD. Flat spacetime,c=4pi=1,gamma4/3,rho=p=Bx=eta1, exact-family vx0. Rescale the original2pi period to a unit domain;64/128/256 cells,periodic,t=1/vA. Normal Bx is fixed in1D.",
                  "ja": "c=4π=1、平坦時空・理想電気伝導・γ則EOSです。bμは流体静止系磁場4ベクトル。全磁気応力と誘導を含む7保存量を1Dで進め、原始変数は完全なRMHDのZ根で復元します。GRMHDとは区別します。 平坦時空、c=4π=1、γ=4/3、ρ=p=Bx=η=1、vx=0の厳密族。原著2π周期を単位区間へ写し、64/128/256セル、周期境界、t=1/vA。Bxは1次元で固定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#srmhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#srmhd-ja"
                }
              },
              {
                "id": "srmhd",
                "name": {
                  "en": "Special-relativistic ideal MHD (SRMHD)",
                  "ja": "特殊相対論的理想MHD（SRMHD）"
                },
                "note": {
                  "en": "Flat spacetime,ideal conductivity,gamma-law EOS,c=4pi=1; b^mu is the comoving magnetic four-vector. The1D solver evolves seven conserved variables with full magnetic stress and induction, using coupled RMHD Z recovery. Distinguish it from GRMHD.",
                  "ja": "c=4π=1、平坦時空・理想電気伝導・γ則EOSです。bμは流体静止系磁場4ベクトル。全磁気応力と誘導を含む7保存量を1Dで進め、原始変数は完全なRMHDのZ根で復元します。GRMHDとは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#srmhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#srmhd-ja"
                }
              },
              {
                "id": "formulation-srhd-collision",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use the shared seven-component RMHD operator at B=0 with primitive MUSCL/minmod, causal HLL bounds±1 and SSPRK33. Safeguarded Newton recovers the physical Z=rho h W² root; check residual and full conserved-state roundtrip.",
                  "ja": "同じ7保存量RMHD演算子をB=0で使い、MUSCL/minmod・因果的HLL波速±1・SSPRK33で進めます。Z=ρhW²の物理根を保護付きNewton法で復元し、残差と保存量往復を確認します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srhd-collision/?lang=en#srhd-collision-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srhd-collision/?lang=ja#srhd-collision-ja-algorithm"
                }
              },
              {
                "id": "srhd",
                "name": {
                  "en": "Special-relativistic hydrodynamics (SRHD)",
                  "ja": "特殊相対論的流体（SRHD）"
                },
                "note": {
                  "en": "Ideal fluid in flat Cartesian spacetime,c=1. Add a mild fixed symmetric two-shock example with gamma-law EOS and primitive recovery; no general three-wave Riemann,extreme-Lorentz-factor or GR claim.",
                  "ja": "c=1、平坦なCartesian時空の理想流体。γ則EOSと原始変数回復を使う穏やかな対称二衝撃波の固定例を追加。一般三波Riemann解、極端なLorentz因子、一般相対論を検証したとはしません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#srhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#srhd-ja"
                }
              },
              {
                "id": "formulation-srmhd-alfven",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Evolve all seven variables D,three momenta,total E and two transverse magnetic fields with the shared MUSCL/minmod–HLL–SSPRK33 operator. Magnetic dynamics are coupled; primitive recovery solves the full RMHD Z root.",
                  "ja": "D・運動量3成分・全エネルギー・横磁場2成分の全7変数を同じMUSCL/minmod–HLL–SSPRK33で進めます。磁場は動的に結合し、完全なRMHDのZ根で原始変数へ復元します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srmhd-alfven/?lang=en#srmhd-alfven-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srmhd-alfven/?lang=ja#srmhd-alfven-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "srhd-collision",
                "image": {
                  "caption": {
                    "en": "Actual finest-grid1D x–t conserved-density field from five stored times; not a two-dimensional flow.",
                    "ja": "最細格子の実際の保存密度Dの1D x–t図。5保存時刻を使用し、2D流れではありません。"
                  },
                  "height": 761,
                  "sha256": "ef2df95f225e1a80e231c91b85518a4dd007e85f3e6408e9ccbf29aaac386d3f",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/results/srhd-collision-preview.png",
                  "width": 1270
                },
                "name": {
                  "en": "SRHD symmetric two-shock collision",
                  "ja": "SRHDの対称二衝撃波衝突"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srhd-collision/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srhd-collision/?lang=ja"
                }
              },
              {
                "id": "srmhd-alfven",
                "image": {
                  "caption": {
                    "en": "Actual finest-grid transverse By in1D x–t from five stored times; the solver includes full magnetic coupling.",
                    "ja": "最細格子の実際の横磁場Byの1D x–t図。5保存時刻を使い、計算は完全な磁気結合を含みます。"
                  },
                  "height": 761,
                  "sha256": "23a1cf1258b81f383dd59132738d6f7cc1d37284752f3b4678ef3251c5d3f7a7",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven-preview.png",
                  "width": 1270
                },
                "name": {
                  "en": "SRMHD finite-amplitude circularly polarized Alfvén wave",
                  "ja": "SRMHDの有限振幅円偏極Alfvén波"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srmhd-alfven/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srmhd-alfven/?lang=ja"
                }
              },
              {
                "id": "srhd-collision",
                "image": {
                  "caption": {
                    "en": "SRHD symmetric two-shock collision: saved validation figure for this execution.",
                    "ja": "SRHDの対称二衝撃波衝突：この実行例の保存済み検証図。"
                  },
                  "height": 1306,
                  "kind": "case-validation",
                  "sha256": "7d8f6efe75187a64c54f399009f1b26ef8c6ffb9305ff5a33fd1573b9426f7e2",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/results/srhd-collision.png",
                  "width": 1916
                },
                "name": {
                  "en": "SRHD symmetric two-shock collision",
                  "ja": "SRHDの対称二衝撃波衝突"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "srhd-collision",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/results/srhd-collision.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/results/srhd-collision.png"
                }
              },
              {
                "id": "srmhd-alfven",
                "image": {
                  "caption": {
                    "en": "SRMHD finite-amplitude circularly polarized Alfvén wave: saved validation figure for this execution.",
                    "ja": "SRMHDの有限振幅円偏極Alfvén波：この実行例の保存済み検証図。"
                  },
                  "height": 1306,
                  "kind": "case-validation",
                  "sha256": "30955aa6ac1cf89f451811a1050fb3f696fec928512e77b355fd2af340fe9f8a",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven.png",
                  "width": 1916
                },
                "name": {
                  "en": "SRMHD finite-amplitude circularly polarized Alfvén wave",
                  "ja": "SRMHDの有限振幅円偏極Alfvén波"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "srmhd-alfven",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "srhd-collision",
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "note": {
                  "en": "Use the shared seven-component RMHD operator at B=0 with primitive MUSCL/minmod, causal HLL bounds±1 and SSPRK33. Safeguarded Newton recovers the physical Z=rho h W² root; check residual and full conserved-state roundtrip.",
                  "ja": "同じ7保存量RMHD演算子をB=0で使い、MUSCL/minmod・因果的HLL波速±1・SSPRK33で進めます。Z=ρhW²の物理根を保護付きNewton法で復元し、残差と保存量往復を確認します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
                }
              },
              {
                "context_problem_id": "srhd-collision",
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "note": {
                  "en": "Use the shared seven-component RMHD operator at B=0 with primitive MUSCL/minmod, causal HLL bounds±1 and SSPRK33. Safeguarded Newton recovers the physical Z=rho h W² root; check residual and full conserved-state roundtrip.",
                  "ja": "同じ7保存量RMHD演算子をB=0で使い、MUSCL/minmod・因果的HLL波速±1・SSPRK33で進めます。Z=ρhW²の物理根を保護付きNewton法で復元し、残差と保存量往復を確認します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "context_problem_id": "srhd-collision",
                "id": "minmod",
                "name": {
                  "en": "Minmod",
                  "ja": "Minmod"
                },
                "note": {
                  "en": "Use the shared seven-component RMHD operator at B=0 with primitive MUSCL/minmod, causal HLL bounds±1 and SSPRK33. Safeguarded Newton recovers the physical Z=rho h W² root; check residual and full conserved-state roundtrip.",
                  "ja": "同じ7保存量RMHD演算子をB=0で使い、MUSCL/minmod・因果的HLL波速±1・SSPRK33で進めます。Z=ρhW²の物理根を保護付きNewton法で復元し、残差と保存量往復を確認します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=ja"
                }
              },
              {
                "context_problem_id": "srhd-collision",
                "id": "ssprk33",
                "name": {
                  "en": "SSPRK(3,3)",
                  "ja": "SSPRK(3,3)"
                },
                "note": {
                  "en": "Use the shared seven-component RMHD operator at B=0 with primitive MUSCL/minmod, causal HLL bounds±1 and SSPRK33. Safeguarded Newton recovers the physical Z=rho h W² root; check residual and full conserved-state roundtrip.",
                  "ja": "同じ7保存量RMHD演算子をB=0で使い、MUSCL/minmod・因果的HLL波速±1・SSPRK33で進めます。Z=ρhW²の物理根を保護付きNewton法で復元し、残差と保存量往復を確認します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=ja"
                }
              },
              {
                "context_problem_id": "srmhd-alfven",
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "note": {
                  "en": "Evolve all seven variables D,three momenta,total E and two transverse magnetic fields with the shared MUSCL/minmod–HLL–SSPRK33 operator. Magnetic dynamics are coupled; primitive recovery solves the full RMHD Z root.",
                  "ja": "D・運動量3成分・全エネルギー・横磁場2成分の全7変数を同じMUSCL/minmod–HLL–SSPRK33で進めます。磁場は動的に結合し、完全なRMHDのZ根で原始変数へ復元します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
                }
              },
              {
                "context_problem_id": "srmhd-alfven",
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "note": {
                  "en": "Evolve all seven variables D,three momenta,total E and two transverse magnetic fields with the shared MUSCL/minmod–HLL–SSPRK33 operator. Magnetic dynamics are coupled; primitive recovery solves the full RMHD Z root.",
                  "ja": "D・運動量3成分・全エネルギー・横磁場2成分の全7変数を同じMUSCL/minmod–HLL–SSPRK33で進めます。磁場は動的に結合し、完全なRMHDのZ根で原始変数へ復元します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "context_problem_id": "srmhd-alfven",
                "id": "minmod",
                "name": {
                  "en": "Minmod",
                  "ja": "Minmod"
                },
                "note": {
                  "en": "Evolve all seven variables D,three momenta,total E and two transverse magnetic fields with the shared MUSCL/minmod–HLL–SSPRK33 operator. Magnetic dynamics are coupled; primitive recovery solves the full RMHD Z root.",
                  "ja": "D・運動量3成分・全エネルギー・横磁場2成分の全7変数を同じMUSCL/minmod–HLL–SSPRK33で進めます。磁場は動的に結合し、完全なRMHDのZ根で原始変数へ復元します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=ja"
                }
              },
              {
                "context_problem_id": "srmhd-alfven",
                "id": "ssprk33",
                "name": {
                  "en": "SSPRK(3,3)",
                  "ja": "SSPRK(3,3)"
                },
                "note": {
                  "en": "Evolve all seven variables D,three momenta,total E and two transverse magnetic fields with the shared MUSCL/minmod–HLL–SSPRK33 operator. Magnetic dynamics are coupled; primitive recovery solves the full RMHD Z root.",
                  "ja": "D・運動量3成分・全エネルギー・横磁場2成分の全7変数を同じMUSCL/minmod–HLL–SSPRK33で進めます。磁場は動的に結合し、完全なRMHDのZ根で原始変数へ復元します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=ja"
                }
              },
              {
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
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
                "id": "minmod",
                "name": {
                  "en": "Minmod",
                  "ja": "Minmod"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=ja"
                }
              },
              {
                "id": "ssprk33",
                "name": {
                  "en": "SSPRK(3,3)",
                  "ja": "SSPRK(3,3)"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-srhd-collision",
                "name": {
                  "en": "SRHD symmetric two-shock collision — references and comparison conditions",
                  "ja": "SRHDの対称二衝撃波衝突：参照・比較条件"
                },
                "note": {
                  "en": "Predeclare25 pytest tests,six runs,110 group gates and six reference qualifiers. Check all-component boundary budgets, stage/face admissibility,D/E refinement,star pressure,shock positions and reflection. Compare actual final states with independent scalar-pressure SRHD recovery and flux.",
                  "ja": "群全体25pytest、6固定計算、110判定と参照6検査を事前固定。全量境界収支、各段・再構築面の正値と亜光速、D/E細分化、星領域圧力、衝撃波位置、反射対称性を検査。実際の最終状態を独立なSRHD圧力根と流束でも照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srhd-collision/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srhd-collision/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "srhd-collision",
                "id": "srhd-collision",
                "name": {
                  "en": "Relativistic symmetric collision: specialized two-shock Taub reference",
                  "ja": "相対論的対称衝突：特殊化した二衝撃波Taub参照"
                },
                "note": {
                  "en": "Semi-analytic reference c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Solve the pressure root from Taub adiabat and relative-velocity relations for the identical resting star states and shock speeds, then integrate the piecewise-constant exact conserved field over cells. The contact degenerates; this is not a general three-wave Riemann solver. Custom mild symmetric input; contact degenerates to identical resting states. No general three-wave Riemann,extreme-Lorentz-factor or original-paper numerical-input reproduction claim. E includes rest mass; compare exact conserved cell means.",
                  "ja": "半解析解 c=1、γ=5/3、ρ=1、p=.1、左右v=±.3、B=0。区間[0,1]、初期不連続x=.5、t=.3、96/192/384セル。衝撃波が端へ届く前の外挿境界です。Taub断熱式と相対速度式の圧力根から静止した同一星状態と衝撃波速度を求め、保存変数の区分一定厳密場をセル積分します。接触面は退化し、一般三波Riemannソルバーではありません。 独自の穏やかな対称入力で、接触面は同じ静止状態へ退化します。一般三波Riemann解、高Lorentz因子、原著の数値入力は検証しません。Eは静止質量を含み、保存量の厳密セル平均と比較します。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-srhd-collision-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-srhd-collision-ja"
                }
              },
              {
                "id": "problem-srmhd-alfven",
                "name": {
                  "en": "SRMHD finite-amplitude circularly polarized Alfvén wave — references and comparison conditions",
                  "ja": "SRMHDの有限振幅円偏極Alfvén波：参照・比較条件"
                },
                "note": {
                  "en": "Qualify nonlinear dispersion,independent tensor Gauss means and complex-step PDE residuals. Predeclare all-seven-component conservation,stage admissibility,intermediate errors,finest relative L1≤.04,phase≤.03,amplitude≤.04 and observed order≥1.5.",
                  "ja": "非線形分散式、独立テンソルのGauss積分と複素段階PDE残差で参照を確認。全7量保存と全段物理性、途中誤差、最細相対L1≤.04、位相≤.03、振幅≤.04、観測次数≥1.5を事前固定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srmhd-alfven/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srmhd-alfven/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "srmhd-alfven",
                "id": "srmhd-alfven",
                "name": {
                  "en": "SRMHD circular wave: finite-amplitude exact family and independent tensor integration",
                  "ja": "SRMHD円偏波：有限振幅厳密族と独立テンソル積分"
                },
                "note": {
                  "en": "Analytic reference Flat spacetime,c=4pi=1,gamma4/3,rho=p=Bx=eta1, exact-family vx0. Rescale the original2pi period to a unit domain;64/128/256 cells,periodic,t=1/vA. Normal Bx is fixed in1D. Use the closed nonlinear Alfven-speed formula. Independently form conserved quantities/fluxes from point primitives through the stress tensor; qualify Gauss integration and complex-step PDE residuals. Rescale the original2pi period to the unit interval. Use the original exact family with an independent lower-order operator; no ECHO-algorithm or error-table reproduction. Generic RMHD shocks,extreme magnetization/Lorentz factors,GR,resistive MHD and multidimensional divergence control are outside scope. Figures show actual1D x–t fields.",
                  "ja": "解析解 平坦時空、c=4π=1、γ=4/3、ρ=p=Bx=η=1、vx=0の厳密族。原著2π周期を単位区間へ写し、64/128/256セル、周期境界、t=1/vA。Bxは1次元で固定します。非線形Alfvén速度の閉じた式を使い、点の原始変数から独立なストレステンソルで保存量と流束を作り、Gauss積分と複素段階PDE残差で確認します。原著の2π周期を単位区間へ移しています。 原著の厳密解族を独立な低次法で計算し、ECHO法や原著誤差表は再現しません。一般RMHD衝撃波、極端な磁化・Lorentz因子、GR、抵抗MHD、多次元磁場発散制御は対象外。図は実際の1D時空間場です。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-srmhd-alfven-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-srmhd-alfven-ja"
                }
              },
              {
                "id": "srhd-collision",
                "name": {
                  "en": "Relativistic symmetric collision: specialized two-shock Taub reference",
                  "ja": "相対論的対称衝突：特殊化した二衝撃波Taub参照"
                },
                "note": {
                  "en": "Semi-analytic reference c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Solve the pressure root from Taub adiabat and relative-velocity relations for the identical resting star states and shock speeds, then integrate the piecewise-constant exact conserved field over cells. The contact degenerates; this is not a general three-wave Riemann solver.",
                  "ja": "半解析解 c=1、γ=5/3、ρ=1、p=.1、左右v=±.3、B=0。区間[0,1]、初期不連続x=.5、t=.3、96/192/384セル。衝撃波が端へ届く前の外挿境界です。Taub断熱式と相対速度式の圧力根から静止した同一星状態と衝撃波速度を求め、保存変数の区分一定厳密場をセル積分します。接触面は退化し、一般三波Riemannソルバーではありません。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-srhd-collision-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-srhd-collision-ja"
                }
              },
              {
                "id": "srmhd-alfven",
                "name": {
                  "en": "SRMHD circular wave: finite-amplitude exact family and independent tensor integration",
                  "ja": "SRMHD円偏波：有限振幅厳密族と独立テンソル積分"
                },
                "note": {
                  "en": "Analytic reference Flat spacetime,c=4pi=1,gamma4/3,rho=p=Bx=eta1, exact-family vx0. Rescale the original2pi period to a unit domain;64/128/256 cells,periodic,t=1/vA. Normal Bx is fixed in1D. Use the closed nonlinear Alfven-speed formula. Independently form conserved quantities/fluxes from point primitives through the stress tensor; qualify Gauss integration and complex-step PDE residuals. Rescale the original2pi period to the unit interval.",
                  "ja": "解析解 平坦時空、c=4π=1、γ=4/3、ρ=p=Bx=η=1、vx=0の厳密族。原著2π周期を単位区間へ写し、64/128/256セル、周期境界、t=1/vA。Bxは1次元で固定します。非線形Alfvén速度の閉じた式を使い、点の原始変数から独立なストレステンソルで保存量と流束を作り、Gauss積分と複素段階PDE残差で確認します。原著の2π周期を単位区間へ移しています。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-srmhd-alfven-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-srmhd-alfven-ja"
                }
              },
              {
                "id": "validation-srhd-collision",
                "name": {
                  "en": "SRHD symmetric two-shock collision — references and checks",
                  "ja": "SRHDの対称二衝撃波衝突：参照・検証"
                },
                "note": {
                  "en": "Predeclare25 pytest tests,six runs,110 group gates and six reference qualifiers. Check all-component boundary budgets, stage/face admissibility,D/E refinement,star pressure,shock positions and reflection. Compare actual final states with independent scalar-pressure SRHD recovery and flux.",
                  "ja": "群全体25pytest、6固定計算、110判定と参照6検査を事前固定。全量境界収支、各段・再構築面の正値と亜光速、D/E細分化、星領域圧力、衝撃波位置、反射対称性を検査。実際の最終状態を独立なSRHD圧力根と流束でも照合します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srhd-collision/?lang=en#srhd-collision-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srhd-collision/?lang=ja#srhd-collision-ja-validation"
                }
              },
              {
                "context_execution_id": "srhd-collision",
                "id": "srhd-collision",
                "name": {
                  "en": "Relativistic symmetric collision: specialized two-shock Taub reference",
                  "ja": "相対論的対称衝突：特殊化した二衝撃波Taub参照"
                },
                "note": {
                  "en": "Semi-analytic reference c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Solve the pressure root from Taub adiabat and relative-velocity relations for the identical resting star states and shock speeds, then integrate the piecewise-constant exact conserved field over cells. The contact degenerates; this is not a general three-wave Riemann solver. Custom mild symmetric input; contact degenerates to identical resting states. No general three-wave Riemann,extreme-Lorentz-factor or original-paper numerical-input reproduction claim. E includes rest mass; compare exact conserved cell means.",
                  "ja": "半解析解 c=1、γ=5/3、ρ=1、p=.1、左右v=±.3、B=0。区間[0,1]、初期不連続x=.5、t=.3、96/192/384セル。衝撃波が端へ届く前の外挿境界です。Taub断熱式と相対速度式の圧力根から静止した同一星状態と衝撃波速度を求め、保存変数の区分一定厳密場をセル積分します。接触面は退化し、一般三波Riemannソルバーではありません。 独自の穏やかな対称入力で、接触面は同じ静止状態へ退化します。一般三波Riemann解、高Lorentz因子、原著の数値入力は検証しません。Eは静止質量を含み、保存量の厳密セル平均と比較します。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-srhd-collision-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-srhd-collision-ja"
                }
              },
              {
                "id": "validation-srmhd-alfven",
                "name": {
                  "en": "SRMHD finite-amplitude circularly polarized Alfvén wave — references and checks",
                  "ja": "SRMHDの有限振幅円偏極Alfvén波：参照・検証"
                },
                "note": {
                  "en": "Qualify nonlinear dispersion,independent tensor Gauss means and complex-step PDE residuals. Predeclare all-seven-component conservation,stage admissibility,intermediate errors,finest relative L1≤.04,phase≤.03,amplitude≤.04 and observed order≥1.5.",
                  "ja": "非線形分散式、独立テンソルのGauss積分と複素段階PDE残差で参照を確認。全7量保存と全段物理性、途中誤差、最細相対L1≤.04、位相≤.03、振幅≤.04、観測次数≥1.5を事前固定します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srmhd-alfven/?lang=en#srmhd-alfven-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srmhd-alfven/?lang=ja#srmhd-alfven-ja-validation"
                }
              },
              {
                "context_execution_id": "srmhd-alfven",
                "id": "srmhd-alfven",
                "name": {
                  "en": "SRMHD circular wave: finite-amplitude exact family and independent tensor integration",
                  "ja": "SRMHD円偏波：有限振幅厳密族と独立テンソル積分"
                },
                "note": {
                  "en": "Analytic reference Flat spacetime,c=4pi=1,gamma4/3,rho=p=Bx=eta1, exact-family vx0. Rescale the original2pi period to a unit domain;64/128/256 cells,periodic,t=1/vA. Normal Bx is fixed in1D. Use the closed nonlinear Alfven-speed formula. Independently form conserved quantities/fluxes from point primitives through the stress tensor; qualify Gauss integration and complex-step PDE residuals. Rescale the original2pi period to the unit interval. Use the original exact family with an independent lower-order operator; no ECHO-algorithm or error-table reproduction. Generic RMHD shocks,extreme magnetization/Lorentz factors,GR,resistive MHD and multidimensional divergence control are outside scope. Figures show actual1D x–t fields.",
                  "ja": "解析解 平坦時空、c=4π=1、γ=4/3、ρ=p=Bx=η=1、vx=0の厳密族。原著2π周期を単位区間へ写し、64/128/256セル、周期境界、t=1/vA。Bxは1次元で固定します。非線形Alfvén速度の閉じた式を使い、点の原始変数から独立なストレステンソルで保存量と流束を作り、Gauss積分と複素段階PDE残差で確認します。原著の2π周期を単位区間へ移しています。 原著の厳密解族を独立な低次法で計算し、ECHO法や原著誤差表は再現しません。一般RMHD衝撃波、極端な磁化・Lorentz因子、GR、抵抗MHD、多次元磁場発散制御は対象外。図は実際の1D時空間場です。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-srmhd-alfven-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-srmhd-alfven-ja"
                }
              }
            ]
          },
          "id": "validation-relativistic",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Compare an SRHD head-on collision with a Taub two-shock solution and full7-state finite-amplitude SRMHD wave with independent tensor formulas/conserved means. Space is1D; x–t pictures are not2D flow.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 SRHDの対向衝突をTaub関係の二衝撃波解と、全7保存量SRMHDの有限振幅円偏波を独立テンソル式・保存量平均と比較します。空間は1次元で、図のx–t表示は2D流れではありません。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-relativistic/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-relativistic/"
        },
        "title": {
          "en": "SRHD collision and nonlinear SRMHD Alfven wave",
          "ja": "SRHD衝突・SRMHD非線形Alfvén波"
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
        "pointer": "/chapters/validation-relativistic",
        "record_sha256": "81e81b878c3dde05f3237901f3d9ca3dbe2911c6b30f9f0382d53c9836f98555",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-relativistic/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-relativistic/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"SRHD collision and nonlinear SRMHD Alfven wave\". Linked methods: HLL; MUSCL reconstruction; Minmod; SSPRK(3,3); HLL; MUSCL reconstruction; Minmod; SSPRK(3,3); HLL; MUSCL reconstruction; Minmod; SSPRK(3,3). Scope of linked resources: Use the shared seven-component RMHD operator at B=0 with primitive MUSCL/minmod, causal HLL bounds±1 and SSPRK33. Safeguarded Newton recovers the physical Z=rho h W² root; check residual and full conserved-state roundtrip. Linked equations: Special-relativistic hydrodynamics (SRHD); Special-relativistic ideal MHD (SRMHD); Special-relativistic ideal MHD (SRMHD); This execution’s formulation and conditions; Special-relativistic hydrodynamics (SRHD); This execution’s formulation and conditions. Scope of linked resources: Ideal fluid in flat Cartesian spacetime,c=1. Add a mild fixed symmetric two-shock example with gamma-law EOS and primitive recovery; no general three-wave Riemann,extreme-Lorentz-factor or GR claim. c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Linked references: SRHD symmetric two-shock collision — references and comparison conditions; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD finite-amplitude circularly polarized Alfvén wave — references and comparison conditions; SRMHD circular wave: finite-amplitude exact family and independent tensor integration; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD circular wave: finite-amplitude exact family and independent tensor integration; SRHD symmetric two-shock collision — references and checks; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD finite-amplitude circularly polarized Alfvén wave — references and checks; SRMHD circular wave: finite-amplitude exact family and independent tensor integration. Scope of linked resources: Predeclare25 pytest tests,six runs,110 group gates and six reference qualifiers. Check all-component boundary budgets, stage/face admissibility,D/E refinement,star pressure,shock positions and reflection. Compare actual final states with independent scalar-pressure SRHD recovery and flux. Linked code: SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave. Scope of linked resources: Compare a relativistic symmetric collision with independent exact Taub-based conserved cell means; save actual1D x–t fields. Linked figures: SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "SRHD collision and nonlinear SRMHD Alfven wave",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-relativistic"
    },
    "coverage": "Resource metadata for chapter validation-relativistic. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_relativistic.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-relativistic-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"SRHD collision and nonlinear SRMHD Alfven wave\". Linked methods: HLL; MUSCL reconstruction; Minmod; SSPRK(3,3); HLL; MUSCL reconstruction; Minmod; SSPRK(3,3); HLL; MUSCL reconstruction; Minmod; SSPRK(3,3). Scope of linked resources: Use the shared seven-component RMHD operator at B=0 with primitive MUSCL/minmod, causal HLL bounds±1 and SSPRK33. Safeguarded Newton recovers the physical Z=rho h W² root; check residual and full conserved-state roundtrip. Linked equations: Special-relativistic hydrodynamics (SRHD); Special-relativistic ideal MHD (SRMHD); Special-relativistic ideal MHD (SRMHD); This execution’s formulation and conditions; Special-relativistic hydrodynamics (SRHD); This execution’s formulation and conditions. Scope of linked resources: Ideal fluid in flat Cartesian spacetime,c=1. Add a mild fixed symmetric two-shock example with gamma-law EOS and primitive recovery; no general three-wave Riemann,extreme-Lorentz-factor or GR claim. c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Linked references: SRHD symmetric two-shock collision — references and comparison conditions; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD finite-amplitude circularly polarized Alfvén wave — references and comparison conditions; SRMHD circular wave: finite-amplitude exact family and independent tensor integration; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD circular wave: finite-amplitude exact family and independent tensor integration; SRHD symmetric two-shock collision — references and checks; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD finite-amplitude circularly polarized Alfvén wave — references and checks; SRMHD circular wave: finite-amplitude exact family and independent tensor integration. Scope of linked resources: Predeclare25 pytest tests,six runs,110 group gates and six reference qualifiers. Check all-component boundary budgets, stage/face admissibility,D/E refinement,star pressure,shock positions and reflection. Compare actual final states with independent scalar-pressure SRHD recovery and flux. Linked code: SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave. Scope of linked resources: Compare a relativistic symmetric collision with independent exact Taub-based conserved cell means; save actual1D x–t fields. Linked figures: SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-relativistic",
          "SRHD衝突・SRMHD非線形Alfvén波",
          "SRHD collision and nonlinear SRMHD Alfven wave",
          "nma-chapter-validation-relativistic"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "SRHD collision and nonlinear SRMHD Alfven wave",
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
  "id": "nma-chapter-validation-relativistic",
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
    "validation-relativistic",
    "SRHD衝突・SRMHD非線形Alfvén波",
    "SRHD collision and nonlinear SRMHD Alfven wave",
    "nma-chapter-validation-relativistic"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "SRHD collision and nonlinear SRMHD Alfven wave",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-relativistic",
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

# SRHD collision and nonlinear SRMHD Alfven wave

NaN metadata entry for the chapter "SRHD collision and nonlinear SRMHD Alfven wave". Linked methods: HLL; MUSCL reconstruction; Minmod; SSPRK(3,3); HLL; MUSCL reconstruction; Minmod; SSPRK(3,3); HLL; MUSCL reconstruction; Minmod; SSPRK(3,3). Scope of linked resources: Use the shared seven-component RMHD operator at B=0 with primitive MUSCL/minmod, causal HLL bounds±1 and SSPRK33. Safeguarded Newton recovers the physical Z=rho h W² root; check residual and full conserved-state roundtrip. Linked equations: Special-relativistic hydrodynamics (SRHD); Special-relativistic ideal MHD (SRMHD); Special-relativistic ideal MHD (SRMHD); This execution’s formulation and conditions; Special-relativistic hydrodynamics (SRHD); This execution’s formulation and conditions. Scope of linked resources: Ideal fluid in flat Cartesian spacetime,c=1. Add a mild fixed symmetric two-shock example with gamma-law EOS and primitive recovery; no general three-wave Riemann,extreme-Lorentz-factor or GR claim. c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Linked references: SRHD symmetric two-shock collision — references and comparison conditions; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD finite-amplitude circularly polarized Alfvén wave — references and comparison conditions; SRMHD circular wave: finite-amplitude exact family and independent tensor integration; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD circular wave: finite-amplitude exact family and independent tensor integration; SRHD symmetric two-shock collision — references and checks; Relativistic symmetric collision: specialized two-shock Taub reference; SRMHD finite-amplitude circularly polarized Alfvén wave — references and checks; SRMHD circular wave: finite-amplitude exact family and independent tensor integration. Scope of linked resources: Predeclare25 pytest tests,six runs,110 group gates and six reference qualifiers. Check all-component boundary budgets, stage/face admissibility,D/E refinement,star pressure,shock positions and reflection. Compare actual final states with independent scalar-pressure SRHD recovery and flux. Linked code: SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave. Scope of linked resources: Compare a relativistic symmetric collision with independent exact Taub-based conserved cell means; save actual1D x–t fields. Linked figures: SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-relativistic
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-relativistic
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

SRHD衝突・SRMHD非線形Alfvén波



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
