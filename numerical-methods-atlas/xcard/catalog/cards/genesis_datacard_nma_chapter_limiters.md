---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Slope limiters: minmod, Superbee, MC, van Leer, and van Albada\". Linked methods: Minmod; Superbee; Monotonized central / MC; Van Leer limiter; Clipped Van Albada limiter; Cubic-Hermite CIP; MUSCL reconstruction; Minmod; Superbee; Monotonized central / MC; Van Leer limiter; Clipped Van Albada limiter; Upwind finite differences; TVB modified minmod. Scope of linked resources: Methods used by the stored square-wave CIP and limiter comparisons. Linked equations: Linear advection. Scope of linked resources: Transport at constant speed a: translation, numerical diffusion and stability. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Periodic square-wave advection — references and comparison conditions; Advection / sine translation. Scope of linked resources: The standard is periodic translation of the discontinuous square profile. The library sine wave uses different initial data for the same transport model. Linked code: Noh shocks: zero-pressure planar, cylindrical and spherical flow; Zalesak-type 2D rotation: conservation, bounds and shape error; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; Minmod — code and checks; Superbee — code and checks; Monotonized central / MC — code and checks; Van Leer limiter — code and checks; Clipped Van Albada limiter — code and checks. Scope of linked resources: An original small 1D finite-volume code solves zero-pressure Noh flow in planar, cylindrical and spherical symmetry. Grids 64/128/256/512 measure full-domain error, origin heating, shock location and budgets, and compare spherical boundary-inflow time-quadrature error with its analytic identity. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "limiters",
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
      "en": "Slope limiters: minmod, Superbee, MC, van Leer, and van Albada",
      "ja": "勾配制限：minmod、Superbee、MC、van Leer、van Albada"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter limiters. See the original record for evidence and limitations."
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
        "id": "limiters",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "noh-shock",
                "method_ids": [
                  "rusanov",
                  "heun",
                  "muscl",
                  "minmod"
                ],
                "name": {
                  "en": "Noh shocks: zero-pressure planar, cylindrical and spherical flow",
                  "ja": "Noh衝撃波：初期圧力ゼロの平面・円筒・球対称計算"
                },
                "note": {
                  "en": "An original small 1D finite-volume code solves zero-pressure Noh flow in planar, cylindrical and spherical symmetry. Grids 64/128/256/512 measure full-domain error, origin heating, shock location and budgets, and compare spherical boundary-inflow time-quadrature error with its analytic identity.",
                  "ja": "初期圧力ゼロのNoh問題を、独自の小型1D有限体積コードで平面・円筒・球対称に計算します。64/128/256/512格子の全域誤差、原点過熱、衝撃位置、保存収支を測り、球で現れる境界流入の時間積分誤差を解析式と照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/noh-shock/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/noh-shock/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "zalesak-rotation",
                "method_ids": [
                  "upwind",
                  "muscl",
                  "minmod",
                  "ssprk33"
                ],
                "name": {
                  "en": "Zalesak-type 2D rotation: conservation, bounds and shape error",
                  "ja": "Zalesak型2D回転輸送：保存・有界性・形状誤差"
                },
                "note": {
                  "en": "Rotate a slotted disk through one full turn with an actual 2D finite-volume solver, comparing donor-cell and minmod MUSCL. Eight runs combine three grids with half-cell-center and 45-degree-start probes; measure conservation, bounds at every SSP stage, shape error and slot filling.",
                  "ja": "スロット付き円盤を実際の2次元有限体積法で一回転させ、donor-cellとminmod MUSCLを比較します。3格子と、半セルの中心ずらし・45度の初期向きを含む8計算で、保存・各SSP段の有界性・形状誤差とスロットの埋まりを測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/zalesak-rotation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/zalesak-rotation/?lang=ja"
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
                "id": "method-minmod",
                "method_ids": [
                  "minmod"
                ],
                "name": {
                  "en": "Minmod — code and checks",
                  "ja": "Minmod：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-superbee",
                "method_ids": [
                  "superbee"
                ],
                "name": {
                  "en": "Superbee — code and checks",
                  "ja": "Superbee：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/superbee/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/superbee/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-mc",
                "method_ids": [
                  "mc"
                ],
                "name": {
                  "en": "Monotonized central / MC — code and checks",
                  "ja": "単調中心勾配制限／MC：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mc/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mc/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-van-leer",
                "method_ids": [
                  "van-leer"
                ],
                "name": {
                  "en": "Van Leer limiter — code and checks",
                  "ja": "Van Leer勾配制限：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-leer/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-leer/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-van-albada",
                "method_ids": [
                  "van-albada"
                ],
                "name": {
                  "en": "Clipped Van Albada limiter — code and checks",
                  "ja": "切り詰めたVan Albada勾配制限：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-albada/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-albada/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "advection-square",
                "id": "linear-advection",
                "name": {
                  "en": "Linear advection",
                  "ja": "線形移流"
                },
                "note": {
                  "en": "Transport at constant speed a: translation, numerical diffusion and stability. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "一定速度aによる輸送。波形の移動、数値拡散、安定性へ。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#linear-advection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#linear-advection-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "advection-square",
                "image": {
                  "caption": {
                    "en": "Stored CIP, linear-interpolation and exact advection profiles.",
                    "ja": "保存済みのCIP・線形補間・厳密な移流波形。"
                  },
                  "height": 494,
                  "sha256": "62bacd52d45e0d6565506a14eda09f70add1c364fdd111584e867184c5907544",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/advection-square.png",
                  "width": 832
                },
                "name": {
                  "en": "Periodic square-wave advection",
                  "ja": "周期矩形波の線形移流"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-square/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-square/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "minmod",
                "name": {
                  "en": "Minmod",
                  "ja": "Minmod"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=ja"
                }
              },
              {
                "id": "superbee",
                "name": {
                  "en": "Superbee",
                  "ja": "Superbee"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/superbee/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/superbee/?lang=ja"
                }
              },
              {
                "id": "mc",
                "name": {
                  "en": "Monotonized central / MC",
                  "ja": "単調中心勾配制限／MC"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mc/?lang=ja"
                }
              },
              {
                "id": "van-leer",
                "name": {
                  "en": "Van Leer limiter",
                  "ja": "Van Leer勾配制限"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-leer/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-leer/?lang=ja"
                }
              },
              {
                "id": "van-albada",
                "name": {
                  "en": "Clipped Van Albada limiter",
                  "ja": "切り詰めたVan Albada勾配制限"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-albada/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-albada/?lang=ja"
                }
              },
              {
                "context_problem_id": "advection-square",
                "id": "cip",
                "name": {
                  "en": "Cubic-Hermite CIP",
                  "ja": "3次Hermite CIP"
                },
                "note": {
                  "en": "Methods used by the stored square-wave CIP and limiter comparisons.",
                  "ja": "保存済みCIPおよびリミター比較の矩形波ケースで使われる手法です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cip/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cip/?lang=ja"
                }
              },
              {
                "context_problem_id": "advection-square",
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "note": {
                  "en": "Methods used by the stored square-wave CIP and limiter comparisons.",
                  "ja": "保存済みCIPおよびリミター比較の矩形波ケースで使われる手法です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "context_problem_id": "advection-square",
                "id": "minmod",
                "name": {
                  "en": "Minmod",
                  "ja": "Minmod"
                },
                "note": {
                  "en": "Methods used by the stored square-wave CIP and limiter comparisons.",
                  "ja": "保存済みCIPおよびリミター比較の矩形波ケースで使われる手法です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=ja"
                }
              },
              {
                "context_problem_id": "advection-square",
                "id": "superbee",
                "name": {
                  "en": "Superbee",
                  "ja": "Superbee"
                },
                "note": {
                  "en": "Methods used by the stored square-wave CIP and limiter comparisons.",
                  "ja": "保存済みCIPおよびリミター比較の矩形波ケースで使われる手法です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/superbee/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/superbee/?lang=ja"
                }
              },
              {
                "context_problem_id": "advection-square",
                "id": "mc",
                "name": {
                  "en": "Monotonized central / MC",
                  "ja": "単調中心勾配制限／MC"
                },
                "note": {
                  "en": "Methods used by the stored square-wave CIP and limiter comparisons.",
                  "ja": "保存済みCIPおよびリミター比較の矩形波ケースで使われる手法です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mc/?lang=ja"
                }
              },
              {
                "context_problem_id": "advection-square",
                "id": "van-leer",
                "name": {
                  "en": "Van Leer limiter",
                  "ja": "Van Leer勾配制限"
                },
                "note": {
                  "en": "Methods used by the stored square-wave CIP and limiter comparisons.",
                  "ja": "保存済みCIPおよびリミター比較の矩形波ケースで使われる手法です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-leer/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-leer/?lang=ja"
                }
              },
              {
                "context_problem_id": "advection-square",
                "id": "van-albada",
                "name": {
                  "en": "Clipped Van Albada limiter",
                  "ja": "切り詰めたVan Albada勾配制限"
                },
                "note": {
                  "en": "Methods used by the stored square-wave CIP and limiter comparisons.",
                  "ja": "保存済みCIPおよびリミター比較の矩形波ケースで使われる手法です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-albada/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/van-albada/?lang=ja"
                }
              },
              {
                "context_problem_id": "advection-square",
                "id": "upwind",
                "name": {
                  "en": "Upwind finite differences",
                  "ja": "風上差分（upwind）"
                },
                "note": {
                  "en": "Methods used by the stored square-wave CIP and limiter comparisons.",
                  "ja": "保存済みCIPおよびリミター比較の矩形波ケースで使われる手法です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=ja"
                }
              },
              {
                "context_problem_id": "advection-square",
                "id": "tvb",
                "name": {
                  "en": "TVB modified minmod",
                  "ja": "TVB修正minmod"
                },
                "note": {
                  "en": "Methods used by the stored square-wave CIP and limiter comparisons.",
                  "ja": "保存済みCIPおよびリミター比較の矩形波ケースで使われる手法です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tvb/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tvb/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-advection-square",
                "name": {
                  "en": "Periodic square-wave advection — references and comparison conditions",
                  "ja": "周期矩形波の線形移流：参照・比較条件"
                },
                "note": {
                  "en": "The standard is periodic translation of the discontinuous square profile. The library sine wave uses different initial data for the same transport model.",
                  "ja": "矩形波を周期的に平行移動した不連続解が基準です。参照解一覧の正弦波は同じ移流モデルの別初期値です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-square/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-square/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "advection-square",
                "id": "sine-advection",
                "name": {
                  "en": "Advection / sine translation",
                  "ja": "移流／正弦波の平行移動"
                },
                "note": {
                  "en": "Analytic reference Periodic unit interval; constant advection speed 1. The equation and periodic transport are shared, but the reference uses smooth sine initial data and is not a numerical reference for this square profile.",
                  "ja": "解析解 単位区間の周期境界、一定移流速度1。 方程式と周期輸送は共通ですが、参照カードは滑らかな正弦初期値であり、この矩形初期値の参照値ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sine-advection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sine-advection-ja"
                }
              }
            ]
          },
          "id": "limiters",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/limiters/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/limiters/"
        },
        "title": {
          "en": "Slope limiters: minmod, Superbee, MC, van Leer, and van Albada",
          "ja": "勾配制限：minmod、Superbee、MC、van Leer、van Albada"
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
        "pointer": "/chapters/limiters",
        "record_sha256": "72b7183f5486d15563d1bd8c54fe96ad666c2847d3209f84bede0063b69d1a0d",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/limiters/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/limiters/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Slope limiters: minmod, Superbee, MC, van Leer, and van Albada\". Linked methods: Minmod; Superbee; Monotonized central / MC; Van Leer limiter; Clipped Van Albada limiter; Cubic-Hermite CIP; MUSCL reconstruction; Minmod; Superbee; Monotonized central / MC; Van Leer limiter; Clipped Van Albada limiter; Upwind finite differences; TVB modified minmod. Scope of linked resources: Methods used by the stored square-wave CIP and limiter comparisons. Linked equations: Linear advection. Scope of linked resources: Transport at constant speed a: translation, numerical diffusion and stability. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Periodic square-wave advection — references and comparison conditions; Advection / sine translation. Scope of linked resources: The standard is periodic translation of the discontinuous square profile. The library sine wave uses different initial data for the same transport model. Linked code: Noh shocks: zero-pressure planar, cylindrical and spherical flow; Zalesak-type 2D rotation: conservation, bounds and shape error; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; Minmod — code and checks; Superbee — code and checks; Monotonized central / MC — code and checks; Van Leer limiter — code and checks; Clipped Van Albada limiter — code and checks. Scope of linked resources: An original small 1D finite-volume code solves zero-pressure Noh flow in planar, cylindrical and spherical symmetry. Grids 64/128/256/512 measure full-domain error, origin heating, shock location and budgets, and compare spherical boundary-inflow time-quadrature error with its analytic identity. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Slope limiters: minmod, Superbee, MC, van Leer, and van Albada",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-limiters"
    },
    "coverage": "Resource metadata for chapter limiters. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_limiters.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-limiters-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Slope limiters: minmod, Superbee, MC, van Leer, and van Albada\". Linked methods: Minmod; Superbee; Monotonized central / MC; Van Leer limiter; Clipped Van Albada limiter; Cubic-Hermite CIP; MUSCL reconstruction; Minmod; Superbee; Monotonized central / MC; Van Leer limiter; Clipped Van Albada limiter; Upwind finite differences; TVB modified minmod. Scope of linked resources: Methods used by the stored square-wave CIP and limiter comparisons. Linked equations: Linear advection. Scope of linked resources: Transport at constant speed a: translation, numerical diffusion and stability. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Periodic square-wave advection — references and comparison conditions; Advection / sine translation. Scope of linked resources: The standard is periodic translation of the discontinuous square profile. The library sine wave uses different initial data for the same transport model. Linked code: Noh shocks: zero-pressure planar, cylindrical and spherical flow; Zalesak-type 2D rotation: conservation, bounds and shape error; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; Minmod — code and checks; Superbee — code and checks; Monotonized central / MC — code and checks; Van Leer limiter — code and checks; Clipped Van Albada limiter — code and checks. Scope of linked resources: An original small 1D finite-volume code solves zero-pressure Noh flow in planar, cylindrical and spherical symmetry. Grids 64/128/256/512 measure full-domain error, origin heating, shock location and budgets, and compare spherical boundary-inflow time-quadrature error with its analytic identity. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "limiters",
          "勾配制限：minmod、Superbee、MC、van Leer、van Albada",
          "Slope limiters: minmod, Superbee, MC, van Leer, and van Albada",
          "nma-chapter-limiters"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Slope limiters: minmod, Superbee, MC, van Leer, and van Albada",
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
  "id": "nma-chapter-limiters",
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
    "limiters",
    "勾配制限：minmod、Superbee、MC、van Leer、van Albada",
    "Slope limiters: minmod, Superbee, MC, van Leer, and van Albada",
    "nma-chapter-limiters"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Slope limiters: minmod, Superbee, MC, van Leer, and van Albada",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-limiters",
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

# Slope limiters: minmod, Superbee, MC, van Leer, and van Albada

NaN metadata entry for the chapter "Slope limiters: minmod, Superbee, MC, van Leer, and van Albada". Linked methods: Minmod; Superbee; Monotonized central / MC; Van Leer limiter; Clipped Van Albada limiter; Cubic-Hermite CIP; MUSCL reconstruction; Minmod; Superbee; Monotonized central / MC; Van Leer limiter; Clipped Van Albada limiter; Upwind finite differences; TVB modified minmod. Scope of linked resources: Methods used by the stored square-wave CIP and limiter comparisons. Linked equations: Linear advection. Scope of linked resources: Transport at constant speed a: translation, numerical diffusion and stability. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Periodic square-wave advection — references and comparison conditions; Advection / sine translation. Scope of linked resources: The standard is periodic translation of the discontinuous square profile. The library sine wave uses different initial data for the same transport model. Linked code: Noh shocks: zero-pressure planar, cylindrical and spherical flow; Zalesak-type 2D rotation: conservation, bounds and shape error; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; Minmod — code and checks; Superbee — code and checks; Monotonized central / MC — code and checks; Van Leer limiter — code and checks; Clipped Van Albada limiter — code and checks. Scope of linked resources: An original small 1D finite-volume code solves zero-pressure Noh flow in planar, cylindrical and spherical symmetry. Grids 64/128/256/512 measure full-domain error, origin heating, shock location and budgets, and compare spherical boundary-inflow time-quadrature error with its analytic identity. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-limiters
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/limiters
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

勾配制限：minmod、Superbee、MC、van Leer、van Albada



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
