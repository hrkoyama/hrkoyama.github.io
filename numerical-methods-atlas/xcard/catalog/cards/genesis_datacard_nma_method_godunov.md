---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. A finite-volume baseline using a local Riemann problem at each interface. The released example combines piecewise-constant spatial reconstruction, an approximate flux and SSPRK3, enabling comparison with higher-order solvers on Sod's problem. First-order spatial reconstruction smears shocks and contacts. This is not the original one-step exact-Riemann algorithm, and third-order time stepping does not raise its spatial order. Results depend on the approximate flux, sampled initialization and boundary treatment. Vacuum, wet/dry fronts, general equations of state, multiple dimensions, and general positivity/entropy guarantees are outside scope.",
      "ja": "保存則の各界面を局所Riemann問題として扱う有限体積の基準法。公開例は区分一定の空間再構成に近似流束とSSPRK3を組み合わせ、Sod問題で高次法との差を比較する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "godunov",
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
      "en": "Godunov-type finite volumes",
      "ja": "Godunov型有限体積法"
    },
    "original_metadata_description": {
      "en": "A finite-volume baseline using a local Riemann problem at each interface. The released example combines piecewise-constant spatial reconstruction, an approximate flux and SSPRK3, enabling comparison with higher-order solvers on Sod's problem.",
      "ja": "保存則の各界面を局所Riemann問題として扱う有限体積の基準法。公開例は区分一定の空間再構成に近似流束とSSPRK3を組み合わせ、Sod問題で高次法との差を比較する。"
    },
    "records": [
      {
        "aliases": [
          "Godunov法",
          "Godunov method",
          "Godunov scheme",
          "ゴドノフ法",
          "ゴドゥノフ法"
        ],
        "assumptions": [
          "The scope is one-dimensional hyperbolic conservation laws on a uniform Cartesian grid with a model-compatible numerical flux.",
          "Euler assumes a perfect gas and positive density/pressure; HLLC and other Euler fluxes are available. Shallow-water and isothermal models require HLL or Rusanov in this solver.",
          "solve(...,method='godunov') sets reconstruction slopes to zero and advances with SSPRK(3,3). Initial data are sampled at grid locations and used as cell values.",
          "The released solver requires 0<CFL≤0.5; this bound alone is not a positivity guarantee for arbitrary inputs."
        ],
        "assumptions_ja": [
          "対象は1次元・一様Cartesian格子上の双曲型保存則で、各方程式に整合する流束を選ぶ。",
          "Eulerでは理想気体、正の密度・圧力を前提とし、HLLC等を選べる。浅水・等温モデルにはHLLまたはRusanovを選ぶ。",
          "公開solve(...,method='godunov')は傾きを0にし、SSPRK(3,3)で時間積分する。初期値は格子点でのサンプルをセル値として与える。",
          "公開solverが受け付けるCFLは0<CFL≤0.5。この上限だけで任意の入力の正値性を保証するものではない。"
        ],
        "boundary_conditions": "The released _pad supplies periodic ghosts, fixed initial endpoint states, or edge extrapolation. Extrapolation is not an exact nonreflecting condition; reflecting walls and general inflow conditions are not implemented. Boundary fluxes contribute to global balances on nonperiodic domains.",
        "boundary_conditions_ja": "公開_padは周期、端点初期値固定、または端値の外挿でゴースト値を作る。外挿は厳密な無反射条件ではなく、反射壁や一般の流入条件は実装していない。非周期領域の総量変化には境界流束が入る。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "solvers",
          "riemann",
          "benchmarks",
          "equations",
          "advection"
        ],
        "depth_release": {
          "case_ids": [
            "swashes-topography",
            "dry-bed-dam-break"
          ],
          "edition": "2026-11-23",
          "group": "shallow-water"
        },
        "depth_scope": {
          "en": "Check shallow-water bed sources and hydrostatic reconstruction with wet/emerged lakes and a SWASHES steady Bernoulli flow. A separate flat-bed Ritter dam break tests genuinely dry states, conservation budgets and a fixed-depth front.",
          "ja": "浅水系の地形源項と静水再構成を、全湿潤・露出床の静止湖とSWASHESの定常Bernoulli流で検査します。別の平坦床Ritter破堤は、真の乾燥状態・保存収支・固定水深の前縁を確認します。"
        },
        "group": {
          "en": "Spatial discretization",
          "id": "space",
          "ja": "空間離散化"
        },
        "id": "godunov",
        "limitations": {
          "en": "First-order spatial reconstruction smears shocks and contacts. This is not the original one-step exact-Riemann algorithm, and third-order time stepping does not raise its spatial order. Results depend on the approximate flux, sampled initialization and boundary treatment. Vacuum, wet/dry fronts, general equations of state, multiple dimensions, and general positivity/entropy guarantees are outside scope.",
          "ja": "空間1次なので衝撃波や接触面が広がる。原報の厳密Riemann解を用いる1段更新そのものではなく、時間3次でも全体の空間精度は1次のまま。近似流束・初期値の点サンプル・境界処理の選択に依存し、真空、乾湿境界、一般EOS、多次元および一般的な正値性・エントロピー保証は対象外。"
        },
        "metadata_review": {
          "level": "method-specific source-and-code inspection; no numerical rerun; reference access recorded individually",
          "on": "2026-11-22"
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Contacts or smooth waves must remain highly accurate on a coarse mesh.",
              "Vacuum, dry states or complex boundaries require guarantees absent from this baseline solver."
            ],
            "ja": [
              "接触面や滑らかな波を少ないセルで高精度に保ちたい。",
              "真空・乾燥・複雑な境界を、この基準solverだけで保証付きに扱いたい。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Inspected reconstruction branches, model restrictions and CFL checks in solve.",
                "ja": "solveの再構成分岐、対応モデル、CFL検査を確認。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "Inspected the three _pad branches.",
                "ja": "_padの3つの分岐を確認。"
              },
              "state": "specified"
            },
            "limitations": {
              "reason": {
                "en": "Distinguishes spatial reconstruction, time integration and the historical algorithm.",
                "ja": "空間再構成と時間積分を分け、原法との差を明記。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Specified from conserved variables and physical fluxes in equations.py.",
                "ja": "equations.pyの保存変数・物理流束で定義。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Time evolution of one-dimensional conservation laws, including shocks in compressible flow.",
            "ja": "圧縮性流体など、衝撃波を含む1次元保存則の時間発展。"
          },
          "use_when": {
            "en": [
              "A conservative first-order spatial baseline is needed to measure the effect of higher-order reconstruction.",
              "A supported one-dimensional model can be stepped according to its wave speeds."
            ],
            "ja": [
              "高次再構成の効果を測る、保守的な空間1次の比較基準が欲しい。",
              "実装範囲内の1次元モデルで、波速に応じた時間刻みを選べる。"
            ]
          },
          "variant": {
            "en": "method='godunov' in solvers.solve: piecewise-constant states, a selected approximate Riemann flux and SSPRK(3,3). HLLC is the default Euler flux.",
            "ja": "solvers.solveのmethod='godunov': 区分一定状態＋選択した近似Riemann流束＋SSPRK(3,3)。既定Euler流束はHLLC。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "solve(method='godunov'); rk3; _pad",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/solvers.py"
              },
              {
                "kind": "implementation",
                "label": "Euler; Barotropic",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/equations.py"
              },
              {
                "kind": "implementation",
                "label": "numerical_flux; exact_euler",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/riemann.py"
              },
              {
                "kind": "test",
                "label": "test_sod_accuracy_and_refinement; test_exact_sod_star_and_regions",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_numerics.py"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "Russian full text and equation-by-equation comparison with the original Godunov method.",
                "New numerical runs, convergence proofs for every flux/model combination, vacuum or wet/dry fronts."
              ],
              "ja": [
                "Godunov原報のロシア語本文、原法との逐式比較。",
                "新しい再実行、全流束・全モデルでの収束証明、真空・乾湿境界。"
              ]
            },
            "summary": {
              "en": "Read solve, rk3 and _pad in solvers.py, Euler/Barotropic in equations.py, and the approximate-flux and exact_euler functions in riemann.py. Inspected the Godunov branch of test_sod_accuracy_and_refinement and reference-Riemann tests. No tests were rerun and no paper tables reproduced.",
              "ja": "solvers.pyのsolve・rk3・_pad、equations.pyのEuler/Barotropic、riemann.pyの近似流束とexact_eulerを読んだ。test_sod_accuracy_and_refinementのgodunov分岐と参照Riemann値のテストを確認。実行や原論文の数値表の再現はしていない。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "Godunov-type finite volumes",
          "ja": "Godunov型有限体積法"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/riemann-fluxes/#godunov",
          "ja": "/numerical-methods-atlas/ja/read/riemann-fluxes/#godunov"
        },
        "references": [
          {
            "bibliography_id": "godunov1959",
            "kind": "primary-research",
            "label": "Godunov (1959). A difference method for numerical calculation of discontinuous solutions of the equations of hydrodynamics.",
            "role": "original-method",
            "scope": "Original Godunov-method source. It is not evidence that the local SSPRK3/approximate-flux implementation reproduces the original fully discrete algorithm.",
            "supports": {
              "en": "Original paper for the Godunov method; its journal record was checked. The atlas uses a separately specified time integrator and approximate flux.",
              "ja": "Godunov法の原報。今回確認したのは原誌の書誌であり、局所実装の時間積分・近似流束を原報と同一とは扱わない。"
            },
            "url": "https://www.mathnet.ru/eng/sm4873",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "metadata",
              "locator": "Journal archive bibliographic record; Russian full text not reviewed.",
              "url": "https://www.mathnet.ru/php/archive.phtml?wshow=paper&jrnid=sm&paperid=4873&option_lang=eng"
            }
          },
          {
            "bibliography_id": "shu1988",
            "kind": "primary-research",
            "label": "Shu & Osher (1988). Efficient implementation of essentially non-oscillatory shock-capturing schemes.",
            "role": "adopted-variant",
            "scope": "Primary source for TVD Runge–Kutta time discretization and flux-based ENO construction; the local SSPRK(3,3) coefficients are independently visible in code.",
            "supports": {
              "en": "Primary source for TVD Runge–Kutta time discretization and flux-based construction. The atlas three-stage third-order coefficients were checked in code.",
              "ja": "流束ベースの構成とTVD Runge–Kutta時間離散化に関する一次文献。ここで用いる3段3次の係数は公開コードで確認した。"
            },
            "url": "https://doi.org/10.1016/0021-9991(88)90177-5",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher-indexed abstract and bibliographic record; full tableau not reviewed.",
              "url": "https://www.sciencedirect.com/science/article/pii/0021999188901775"
            }
          },
          {
            "bibliography_id": "hllc1994",
            "kind": "primary-research",
            "label": "Toro, Spruce & Speares (1994). Restoration of the contact surface in the HLL-Riemann solver.",
            "role": "original-method",
            "scope": "Original HLLC contact-restoration source; no claim that all wave-speed estimates or WAF experiments in the paper are implemented.",
            "supports": {
              "en": "Primary source for restoring the contact wave missing from HLL. Its complete wave-speed alternatives and WAF experiments were not audited.",
              "ja": "HLL近似解へ接触波を復元する考え方の原報。論文中の各波速推定やWAF計算をすべて再現したという意味ではない。"
            },
            "url": "https://doi.org/10.1007/BF01414629",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher abstract and bibliographic record; full text not reviewed.",
              "url": "https://link.springer.com/article/10.1007/BF01414629"
            }
          },
          {
            "bibliography_id": "sod1978",
            "kind": "primary-research",
            "label": "Sod (1978). A survey of several finite difference methods for systems of nonlinear hyperbolic conservation laws.",
            "role": "reference-solution",
            "scope": "Historical shock-tube comparison used as a benchmark source. The atlas reference is its own non-vacuum ideal-gas Riemann evaluator, with a bracketed numerical pressure solve.",
            "supports": {
              "en": "Benchmark provenance for the Sod shock tube. Atlas reference values come from its non-vacuum ideal-gas Riemann evaluator, rather than transcribed paper tables.",
              "ja": "Sod衝撃波管という比較課題の出典。参照値は本サイトの非真空・理想気体Riemann解評価器で求め、論文表を転記した値とは区別する。"
            },
            "url": "https://doi.org/10.1016/0021-9991(78)90023-2",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher-indexed abstract and bibliographic record; detailed initial-state tables not reviewed.",
              "url": "https://www.sciencedirect.com/science/article/pii/0021999178900232"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "A finite-volume baseline using a local Riemann problem at each interface. The released example combines piecewise-constant spatial reconstruction, an approximate flux and SSPRK3, enabling comparison with higher-order solvers on Sod's problem.",
          "ja": "保存則の各界面を局所Riemann問題として扱う有限体積の基準法。公開例は区分一定の空間再構成に近似流束とSSPRK3を組み合わせ、Sod問題で高次法との差を比較する。"
        },
        "test_files": [
          "test_numerics"
        ],
        "units": "Use units consistent with each model's conserved variables and fluxes. Euler uses density ρ, momentum density ρu and total energy density E; each flux has its conserved-variable unit times length/time. Released shock tubes are nondimensional.",
        "units_ja": "方程式ごとの保存変数と流束に一貫した単位を使う。Eulerでは密度ρ、運動量密度ρu、全エネルギー密度Eで、流束の単位は各保存量×長さ/時間。公開衝撃波管は無次元。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/6",
        "record_sha256": "1ec94fa73b8100a0150d491b6cb4021192925f05bf7a291f9588172a55888372",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/riemann-fluxes/#godunov",
      "ja": "/numerical-methods-atlas/ja/read/riemann-fluxes/#godunov"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. A finite-volume baseline using a local Riemann problem at each interface. The released example combines piecewise-constant spatial reconstruction, an approximate flux and SSPRK3, enabling comparison with higher-order solvers on Sod's problem. First-order spatial reconstruction smears shocks and contacts. This is not the original one-step exact-Riemann algorithm, and third-order time stepping does not raise its spatial order. Results depend on the approximate flux, sampled initialization and boundary treatment. Vacuum, wet/dry fronts, general equations of state, multiple dimensions, and general positivity/entropy guarantees are outside scope.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Godunov-type finite volumes",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-godunov"
    },
    "coverage": "Resource metadata for method godunov. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_godunov.md",
        "id": {
          "type": "local",
          "value": "nma-method-godunov-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. A finite-volume baseline using a local Riemann problem at each interface. The released example combines piecewise-constant spatial reconstruction, an approximate flux and SSPRK3, enabling comparison with higher-order solvers on Sod's problem. First-order spatial reconstruction smears shocks and contacts. This is not the original one-step exact-Riemann algorithm, and third-order time stepping does not raise its spatial order. Results depend on the approximate flux, sampled initialization and boundary treatment. Vacuum, wet/dry fronts, general equations of state, multiple dimensions, and general positivity/entropy guarantees are outside scope.",
        "keywords": [
          "method",
          "godunov",
          "Godunov型有限体積法",
          "Godunov-type finite volumes",
          "Godunov法",
          "Godunov method",
          "Godunov scheme",
          "ゴドノフ法",
          "ゴドゥノフ法",
          "nma-method-godunov"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Godunov-type finite volumes",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-methods.json"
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
  "id": "nma-method-godunov",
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
    "method",
    "godunov",
    "Godunov型有限体積法",
    "Godunov-type finite volumes",
    "Godunov法",
    "Godunov method",
    "Godunov scheme",
    "ゴドノフ法",
    "ゴドゥノフ法",
    "nma-method-godunov"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Godunov-type finite volumes",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-godunov",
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

# Godunov-type finite volumes

Metadata record describing an atlas method resource. A finite-volume baseline using a local Riemann problem at each interface. The released example combines piecewise-constant spatial reconstruction, an approximate flux and SSPRK3, enabling comparison with higher-order solvers on Sod's problem. First-order spatial reconstruction smears shocks and contacts. This is not the original one-step exact-Riemann algorithm, and third-order time stepping does not raise its spatial order. Results depend on the approximate flux, sampled initialization and boundary treatment. Vacuum, wet/dry fronts, general equations of state, multiple dimensions, and general positivity/entropy guarantees are outside scope.

## Identity and scope

- Card ID: nma-method-godunov
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/6
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Godunov型有限体積法

保存則の各界面を局所Riemann問題として扱う有限体積の基準法。公開例は区分一定の空間再構成に近似流束とSSPRK3を組み合わせ、Sod問題で高次法との差を比較する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
