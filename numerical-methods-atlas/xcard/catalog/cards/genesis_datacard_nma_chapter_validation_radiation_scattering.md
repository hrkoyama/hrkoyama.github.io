---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Isotropically scattering slabs and continuum-angle references\". Linked methods: Radiation transport and moment methods; Upwind finite differences; Radiation transport and moment methods; Upwind finite differences. Scope of linked resources: Conservative upwind FV with the full discrete angular source coupling solved by sweep-response elimination. Positive hemisphere Gauss weights normalize incoming fluxpi;absorption is independently accumulated from the volume source. Linked equations: Static grey radiative transfer,scattering and linear exchange; This execution’s formulation and conditions; Static grey radiative transfer,scattering and linear exchange. Scope of linked resources: Use a normalized angular mean. Material exchange is evolved in the1997 transport example and periodic Fourier controls. The1997 optical coordinates give a unit exchange coefficient; physical-coordinate controls multiply both exchange terms by kappa. Four fixed inputs L=.5/3,albedo=.5/.9;unit left incoming radiance,right vacuum incoming.64/128/256cells at32signed angles and a separate64angle probe. Linked references: Isotropic scattering in a finite slab — references and comparison conditions; Isotropically scattering slab: continuous-angle Fredholm flux reference; Isotropically scattering slab: continuous-angle Fredholm flux reference; Isotropic scattering in a finite slab — references and checks; Isotropically scattering slab: continuous-angle Fredholm flux reference. Scope of linked resources: Independent reference78checks passed before main.18primary/control solves test budget,positivity,residuals,separate space/angle changes,pure absorption and conservative scattering. Scope of linked resources: Solve genuinely coupled signed-angle steady transport and compare R/T/A with an independent continuum-angle Fredholm reference. Linked figures: Isotropic scattering in a finite slab; Isotropic scattering in a finite slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-radiation-scattering",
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
      "en": "Isotropically scattering slabs and continuum-angle references",
      "ja": "等方散乱平板と連続角度参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-radiation-scattering. See the original record for evidence and limitations."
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
        "id": "validation-radiation-scattering",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "isotropic-scattering-slab",
                "method_ids": [
                  "radiation-transport",
                  "upwind"
                ],
                "name": {
                  "en": "Isotropic scattering in a finite slab",
                  "ja": "等方散乱平板の反射・透過・吸収"
                },
                "note": {
                  "en": "Solve genuinely coupled signed-angle steady transport and compare R/T/A with an independent continuum-angle Fredholm reference.",
                  "ja": "正負の角度を結合した実際の定常輸送を解き、独立な連続角Fredholm参照とR/T/Aを比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "isotropic-scattering-slab",
                "id": "static-grey-transfer",
                "name": {
                  "en": "Static grey radiative transfer,scattering and linear exchange",
                  "ja": "静止媒質の灰色輻射輸送・散乱・線形交換"
                },
                "note": {
                  "en": "Use a normalized angular mean. Material exchange is evolved in the1997 transport example and periodic Fourier controls. The1997 optical coordinates give a unit exchange coefficient; physical-coordinate controls multiply both exchange terms by kappa. Four fixed inputs L=.5/3,albedo=.5/.9;unit left incoming radiance,right vacuum incoming.64/128/256cells at32signed angles and a separate64angle probe.",
                  "ja": "正規化した角度平均を使います。物質交換は1997輸送例と周期Fourier比較で進めます。1997の光学座標では係数1、物理座標の比較ではκを輻射・物質の両交換項に掛けます。 光学厚さ.5/3、単一散乱albedo.5/.9の4入力。左の等方入射I1、右入射0。64/128/256セル、32角と独立64角probe。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#static-grey-transfer-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#static-grey-transfer-ja"
                }
              },
              {
                "id": "formulation-isotropic-scattering-slab",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Conservative upwind FV with the full discrete angular source coupling solved by sweep-response elimination. Positive hemisphere Gauss weights normalize incoming fluxpi;absorption is independently accumulated from the volume source.",
                  "ja": "保存的風上FVの全方向source結合を離散sweep応答で解きます。半球ごとの正重みGaussにより入射流束πを正規化し、吸収は体積sourceから独立積算します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=en#isotropic-scattering-slab-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=ja#isotropic-scattering-slab-ja-algorithm"
                }
              },
              {
                "id": "static-grey-transfer",
                "name": {
                  "en": "Static grey radiative transfer,scattering and linear exchange",
                  "ja": "静止媒質の灰色輻射輸送・散乱・線形交換"
                },
                "note": {
                  "en": "Use a normalized angular mean. Material exchange is evolved in the1997 transport example and periodic Fourier controls. The1997 optical coordinates give a unit exchange coefficient; physical-coordinate controls multiply both exchange terms by kappa.",
                  "ja": "正規化した角度平均を使います。物質交換は1997輸送例と周期Fourier比較で進めます。1997の光学座標では係数1、物理座標の比較ではκを輻射・物質の両交換項に掛けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#static-grey-transfer-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#static-grey-transfer-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "isotropic-scattering-slab",
                "image": {
                  "caption": {
                    "en": "Scientific preview from the actual saved numerical fields.",
                    "ja": "保存した実計算場の科学プレビュー。"
                  },
                  "height": 568,
                  "sha256": "3d477b96516f17ba2f039a120ad56fe2ce913bc03e72bde1b0ef4d6a249b77f1",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-scattering/results/isotropic-scattering-slab-preview.png",
                  "width": 1055
                },
                "name": {
                  "en": "Isotropic scattering in a finite slab",
                  "ja": "等方散乱平板の反射・透過・吸収"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isotropic-scattering-slab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isotropic-scattering-slab/?lang=ja"
                }
              },
              {
                "id": "isotropic-scattering-slab",
                "image": {
                  "caption": {
                    "en": "Isotropic scattering in a finite slab: saved validation figure for this execution.",
                    "ja": "等方散乱平板の反射・透過・吸収：この実行例の保存済み検証図。"
                  },
                  "height": 1139,
                  "kind": "case-validation",
                  "sha256": "3cec1688a221f639f9323e5db61e258798ce6c5761d8e1897ba19d4b8dd13077",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-scattering/results/isotropic-scattering-slab.png",
                  "width": 1688
                },
                "name": {
                  "en": "Isotropic scattering in a finite slab",
                  "ja": "等方散乱平板の反射・透過・吸収"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "isotropic-scattering-slab",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-scattering/results/isotropic-scattering-slab.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-scattering/results/isotropic-scattering-slab.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "isotropic-scattering-slab",
                "id": "radiation-transport",
                "name": {
                  "en": "Radiation transport and moment methods",
                  "ja": "輻射輸送・モーメント法"
                },
                "note": {
                  "en": "Conservative upwind FV with the full discrete angular source coupling solved by sweep-response elimination. Positive hemisphere Gauss weights normalize incoming fluxpi;absorption is independently accumulated from the volume source.",
                  "ja": "保存的風上FVの全方向source結合を離散sweep応答で解きます。半球ごとの正重みGaussにより入射流束πを正規化し、吸収は体積sourceから独立積算します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja"
                }
              },
              {
                "context_problem_id": "isotropic-scattering-slab",
                "id": "upwind",
                "name": {
                  "en": "Upwind finite differences",
                  "ja": "風上差分（upwind）"
                },
                "note": {
                  "en": "Conservative upwind FV with the full discrete angular source coupling solved by sweep-response elimination. Positive hemisphere Gauss weights normalize incoming fluxpi;absorption is independently accumulated from the volume source.",
                  "ja": "保存的風上FVの全方向source結合を離散sweep応答で解きます。半球ごとの正重みGaussにより入射流束πを正規化し、吸収は体積sourceから独立積算します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=ja"
                }
              },
              {
                "id": "radiation-transport",
                "name": {
                  "en": "Radiation transport and moment methods",
                  "ja": "輻射輸送・モーメント法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja"
                }
              },
              {
                "id": "upwind",
                "name": {
                  "en": "Upwind finite differences",
                  "ja": "風上差分（upwind）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-isotropic-scattering-slab",
                "name": {
                  "en": "Isotropic scattering in a finite slab — references and comparison conditions",
                  "ja": "等方散乱平板の反射・透過・吸収：参照・比較条件"
                },
                "note": {
                  "en": "Independent reference78checks passed before main.18primary/control solves test budget,positivity,residuals,separate space/angle changes,pure absorption and conservative scattering.",
                  "ja": "独立参照78項目はmain前に合格。主18計算では収支・正値・残差と、別々の空間・角度差、純吸収・保存散乱controlを判定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isotropic-scattering-slab/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isotropic-scattering-slab/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "isotropic-scattering-slab",
                "id": "isotropic-scattering-slab",
                "name": {
                  "en": "Isotropically scattering slab: continuous-angle Fredholm flux reference",
                  "ja": "等方散乱平板：連続角Fredholm流束参照"
                },
                "note": {
                  "en": "Semi-analytic reference Plane-parallel steady optical-depth slab, unit incoming radiance on the left,vacuum incoming on the right,isotropic single-scattering albedo. Incoming hemispherical flux pi; signed-angle J=.5*integral I. Limited to fourfixedisotropic slabs;noMC,generalphase-function/DISORT reproduction,universalorder or rigorouscontinuumerrorbound.",
                  "ja": "半解析解 平行平板の定常な光学厚さ座標を用い、左の入射輻射輝度は1、右の入射は真空、等方散乱の単一散乱アルベドを固定します。入射半球流束はπ、符号付き角度の平均はJ=(1/2)∫I dμです。 有限の4平板に限定。MC、一般角度phase関数、DISORT再現、普遍的次数や厳密連続体誤差境界は認証しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-isotropic-scattering-slab-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-isotropic-scattering-slab-ja"
                }
              },
              {
                "id": "isotropic-scattering-slab",
                "name": {
                  "en": "Isotropically scattering slab: continuous-angle Fredholm flux reference",
                  "ja": "等方散乱平板：連続角Fredholm流束参照"
                },
                "note": {
                  "en": "Semi-analytic reference Plane-parallel steady optical-depth slab, unit incoming radiance on the left,vacuum incoming on the right,isotropic single-scattering albedo. Incoming hemispherical flux pi; signed-angle J=.5*integral I.",
                  "ja": "半解析解 平行平板の定常な光学厚さ座標を用い、左の入射輻射輝度は1、右の入射は真空、等方散乱の単一散乱アルベドを固定します。入射半球流束はπ、符号付き角度の平均はJ=(1/2)∫I dμです。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-isotropic-scattering-slab-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-isotropic-scattering-slab-ja"
                }
              },
              {
                "id": "validation-isotropic-scattering-slab",
                "name": {
                  "en": "Isotropic scattering in a finite slab — references and checks",
                  "ja": "等方散乱平板の反射・透過・吸収：参照・検証"
                },
                "note": {
                  "en": "Independent reference78checks passed before main.18primary/control solves test budget,positivity,residuals,separate space/angle changes,pure absorption and conservative scattering.",
                  "ja": "独立参照78項目はmain前に合格。主18計算では収支・正値・残差と、別々の空間・角度差、純吸収・保存散乱controlを判定します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=en#isotropic-scattering-slab-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=ja#isotropic-scattering-slab-ja-validation"
                }
              },
              {
                "context_execution_id": "isotropic-scattering-slab",
                "id": "isotropic-scattering-slab",
                "name": {
                  "en": "Isotropically scattering slab: continuous-angle Fredholm flux reference",
                  "ja": "等方散乱平板：連続角Fredholm流束参照"
                },
                "note": {
                  "en": "Semi-analytic reference Plane-parallel steady optical-depth slab, unit incoming radiance on the left,vacuum incoming on the right,isotropic single-scattering albedo. Incoming hemispherical flux pi; signed-angle J=.5*integral I. Limited to fourfixedisotropic slabs;noMC,generalphase-function/DISORT reproduction,universalorder or rigorouscontinuumerrorbound.",
                  "ja": "半解析解 平行平板の定常な光学厚さ座標を用い、左の入射輻射輝度は1、右の入射は真空、等方散乱の単一散乱アルベドを固定します。入射半球流束はπ、符号付き角度の平均はJ=(1/2)∫I dμです。 有限の4平板に限定。MC、一般角度phase関数、DISORT再現、普遍的次数や厳密連続体誤差境界は認証しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-isotropic-scattering-slab-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-isotropic-scattering-slab-ja"
                }
              }
            ]
          },
          "id": "validation-radiation-scattering",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Compare discrete ordinates in an isotropically scattering slab with an independent continuous-angle integral-equation reference.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 等方散乱平板の角度離散法を、連続角度の積分方程式から得た独立参照に照合します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-radiation-scattering/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-radiation-scattering/"
        },
        "title": {
          "en": "Isotropically scattering slabs and continuum-angle references",
          "ja": "等方散乱平板と連続角度参照"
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
        "pointer": "/chapters/validation-radiation-scattering",
        "record_sha256": "56102584c99361f86cdc8b86171871a28f86bb045b38eeab0804ba8da9c5890b",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-radiation-scattering/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-radiation-scattering/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Isotropically scattering slabs and continuum-angle references\". Linked methods: Radiation transport and moment methods; Upwind finite differences; Radiation transport and moment methods; Upwind finite differences. Scope of linked resources: Conservative upwind FV with the full discrete angular source coupling solved by sweep-response elimination. Positive hemisphere Gauss weights normalize incoming fluxpi;absorption is independently accumulated from the volume source. Linked equations: Static grey radiative transfer,scattering and linear exchange; This execution’s formulation and conditions; Static grey radiative transfer,scattering and linear exchange. Scope of linked resources: Use a normalized angular mean. Material exchange is evolved in the1997 transport example and periodic Fourier controls. The1997 optical coordinates give a unit exchange coefficient; physical-coordinate controls multiply both exchange terms by kappa. Four fixed inputs L=.5/3,albedo=.5/.9;unit left incoming radiance,right vacuum incoming.64/128/256cells at32signed angles and a separate64angle probe. Linked references: Isotropic scattering in a finite slab — references and comparison conditions; Isotropically scattering slab: continuous-angle Fredholm flux reference; Isotropically scattering slab: continuous-angle Fredholm flux reference; Isotropic scattering in a finite slab — references and checks; Isotropically scattering slab: continuous-angle Fredholm flux reference. Scope of linked resources: Independent reference78checks passed before main.18primary/control solves test budget,positivity,residuals,separate space/angle changes,pure absorption and conservative scattering. Scope of linked resources: Solve genuinely coupled signed-angle steady transport and compare R/T/A with an independent continuum-angle Fredholm reference. Linked figures: Isotropic scattering in a finite slab; Isotropic scattering in a finite slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Isotropically scattering slabs and continuum-angle references",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-radiation-scattering"
    },
    "coverage": "Resource metadata for chapter validation-radiation-scattering. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_radiation_scattering.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-radiation-scattering-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Isotropically scattering slabs and continuum-angle references\". Linked methods: Radiation transport and moment methods; Upwind finite differences; Radiation transport and moment methods; Upwind finite differences. Scope of linked resources: Conservative upwind FV with the full discrete angular source coupling solved by sweep-response elimination. Positive hemisphere Gauss weights normalize incoming fluxpi;absorption is independently accumulated from the volume source. Linked equations: Static grey radiative transfer,scattering and linear exchange; This execution’s formulation and conditions; Static grey radiative transfer,scattering and linear exchange. Scope of linked resources: Use a normalized angular mean. Material exchange is evolved in the1997 transport example and periodic Fourier controls. The1997 optical coordinates give a unit exchange coefficient; physical-coordinate controls multiply both exchange terms by kappa. Four fixed inputs L=.5/3,albedo=.5/.9;unit left incoming radiance,right vacuum incoming.64/128/256cells at32signed angles and a separate64angle probe. Linked references: Isotropic scattering in a finite slab — references and comparison conditions; Isotropically scattering slab: continuous-angle Fredholm flux reference; Isotropically scattering slab: continuous-angle Fredholm flux reference; Isotropic scattering in a finite slab — references and checks; Isotropically scattering slab: continuous-angle Fredholm flux reference. Scope of linked resources: Independent reference78checks passed before main.18primary/control solves test budget,positivity,residuals,separate space/angle changes,pure absorption and conservative scattering. Scope of linked resources: Solve genuinely coupled signed-angle steady transport and compare R/T/A with an independent continuum-angle Fredholm reference. Linked figures: Isotropic scattering in a finite slab; Isotropic scattering in a finite slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-radiation-scattering",
          "等方散乱平板と連続角度参照",
          "Isotropically scattering slabs and continuum-angle references",
          "nma-chapter-validation-radiation-scattering"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Isotropically scattering slabs and continuum-angle references",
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
  "id": "nma-chapter-validation-radiation-scattering",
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
    "validation-radiation-scattering",
    "等方散乱平板と連続角度参照",
    "Isotropically scattering slabs and continuum-angle references",
    "nma-chapter-validation-radiation-scattering"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Isotropically scattering slabs and continuum-angle references",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-radiation-scattering",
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

# Isotropically scattering slabs and continuum-angle references

NaN metadata entry for the chapter "Isotropically scattering slabs and continuum-angle references". Linked methods: Radiation transport and moment methods; Upwind finite differences; Radiation transport and moment methods; Upwind finite differences. Scope of linked resources: Conservative upwind FV with the full discrete angular source coupling solved by sweep-response elimination. Positive hemisphere Gauss weights normalize incoming fluxpi;absorption is independently accumulated from the volume source. Linked equations: Static grey radiative transfer,scattering and linear exchange; This execution’s formulation and conditions; Static grey radiative transfer,scattering and linear exchange. Scope of linked resources: Use a normalized angular mean. Material exchange is evolved in the1997 transport example and periodic Fourier controls. The1997 optical coordinates give a unit exchange coefficient; physical-coordinate controls multiply both exchange terms by kappa. Four fixed inputs L=.5/3,albedo=.5/.9;unit left incoming radiance,right vacuum incoming.64/128/256cells at32signed angles and a separate64angle probe. Linked references: Isotropic scattering in a finite slab — references and comparison conditions; Isotropically scattering slab: continuous-angle Fredholm flux reference; Isotropically scattering slab: continuous-angle Fredholm flux reference; Isotropic scattering in a finite slab — references and checks; Isotropically scattering slab: continuous-angle Fredholm flux reference. Scope of linked resources: Independent reference78checks passed before main.18primary/control solves test budget,positivity,residuals,separate space/angle changes,pure absorption and conservative scattering. Scope of linked resources: Solve genuinely coupled signed-angle steady transport and compare R/T/A with an independent continuum-angle Fredholm reference. Linked figures: Isotropic scattering in a finite slab; Isotropic scattering in a finite slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-radiation-scattering
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-radiation-scattering
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

等方散乱平板と連続角度参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
