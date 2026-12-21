---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. A WENO method targeting fifth-order spatial accuracy in smooth regions while adapting stencil weights near discontinuities. The released Euler example is pointwise finite-difference WENO-Z with global Lax–Friedrichs flux splitting and SSPRK3. Fifth order refers to smooth-region spatial accuracy; time accuracy is third order. The same order is not expected near discontinuities, and ε, scaling and basis matter. Invalid stages trigger step halving and retries, which do not constitute a positivity theorem. The WENO branch uses neither HLLC nor the positive-reconstruction scaling used by the finite-volume PPM/MUSCL branch.",
      "ja": "滑らかな領域では5次の空間近似を狙い、不連続付近では非線形重みでステンシルの寄与を調整するWENO法。公開Euler例は点値の有限差分WENO-Zで、大域LF流束分割とSSPRK3を用いる。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "weno-z",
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
      "en": "FD WENO5-Z",
      "ja": "有限差分WENO5-Z"
    },
    "original_metadata_description": {
      "en": "A WENO method targeting fifth-order spatial accuracy in smooth regions while adapting stencil weights near discontinuities. The released Euler example is pointwise finite-difference WENO-Z with global Lax–Friedrichs flux splitting and SSPRK3.",
      "ja": "滑らかな領域では5次の空間近似を狙い、不連続付近では非線形重みでステンシルの寄与を調整するWENO法。公開Euler例は点値の有限差分WENO-Zで、大域LF流束分割とSSPRK3を用いる。"
    },
    "records": [
      {
        "aliases": [
          "WENO-Z",
          "WENO5Z",
          "WENO-Z法",
          "WENO",
          "WENO法",
          "WENOスキーム"
        ],
        "assumptions": [
          "The scope is one-dimensional perfect-gas Euler on a uniform Cartesian grid, with finite positive density and pressure at each stage.",
          "q contains point values, not cell averages. A global a=max|u±c| splits f±=(f±a q)/2; oppositely biased five-point stencils reconstruct the two fluxes.",
          "Weights use d=(0.1,0.6,0.3), Jiang–Shu β_k, τ_5=|β_0−β_2| and α_k=d_k[1+(τ_5/(ε+β_k))²], with default ε=10^-6.",
          "Both split fluxes use the same face-frozen Roe characteristic basis by default; component reconstruction is optional. Time integration is SSPRK(3,3), with 0<CFL≤0.5."
        ],
        "assumptions_ja": [
          "対象は1次元・一様Cartesian格子の理想気体Eulerで、各段階に有限かつ正の密度・圧力を要する。",
          "qはセル平均ではなく点値。大域波速a=max|u±c|でf±=(f±a q)/2に分け、正負の流束に逆向きの5点ステンシルを使う。",
          "重みはd=(0.1,0.6,0.3)、Jiang–Shuのβ_k、τ_5=|β_0−β_2|、α_k=d_k[1+(τ_5/(ε+β_k))²]。既定ε=10^-6。",
          "既定は界面で固定したRoe特性基底で両流束を投影し、成分別も選べる。時間積分はSSPRK(3,3)、入力CFLは0<CFL≤0.5。"
        ],
        "boundary_conditions": "reconstruction._pad uses periodic ghosts, fixed initial endpoint states or edge extrapolation. Uniform high-order boundary accuracy and nonreflection are not guaranteed.",
        "boundary_conditions_ja": "reconstruction._padで周期、端点初期値固定、または端値外挿のゴースト値を使う。境界での一様な高次精度や無反射性は保証しない。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "reconstruction"
        ],
        "depth_release": {
          "case_ids": [
            "weno-critical-epsilon"
          ],
          "edition": "2026-11-23",
          "group": "weno-critical"
        },
        "depth_scope": {
          "en": "Compare critical-point reconstruction from cell means using WENO-JS/Z power-two weights and actual periodic scalar transport. Separate epsilon choices, analytic cell means versus point values, and spatial error versus time-step effects.",
          "ja": "セル平均からのWENO-JS／Z二乗重みの臨界点再構成と、実際の周期スカラー輸送を比較します。εの違い、解析セル平均と点値、空間誤差と時間刻みの影響を分けます。"
        },
        "group": {
          "en": "Spatial discretization",
          "id": "space",
          "ja": "空間離散化"
        },
        "id": "weno-z",
        "limitations": {
          "en": "Fifth order refers to smooth-region spatial accuracy; time accuracy is third order. The same order is not expected near discontinuities, and ε, scaling and basis matter. Invalid stages trigger step halving and retries, which do not constitute a positivity theorem. The WENO branch uses neither HLLC nor the positive-reconstruction scaling used by the finite-volume PPM/MUSCL branch.",
          "ja": "5次は滑らかな領域での空間精度であり、時間は3次。不連続近傍で同じ次数は期待できず、ε・尺度・基底の影響を受ける。段階で非正値になると時間刻みを半減して再試行するが、これは正値性の定理ではない。WENO分岐はHLLCを使わず、有限体積PPM/MUSCL用の正値再構成スケーリングも使わない。"
        },
        "metadata_review": {
          "level": "method-specific source-and-code inspection; no numerical rerun; reference access recorded individually",
          "on": "2026-11-22"
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "General unstructured meshes, multiple dimensions or guaranteed vacuum treatment are required.",
              "A finite-volume WENO accepting cell averages is required instead of this pointwise FD implementation."
            ],
            "ja": [
              "一般の非構造格子や多次元、保証付きの真空処理が必要。",
              "セル平均を入力する有限体積WENOと、この点値FD実装を同一視して使いたい。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Inspected coefficients and data representation in weno_left, weno_flux and solve_euler.",
                "ja": "weno_left・weno_flux・solve_eulerの係数と表現を確認。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "Inspected the module's ghost-state branches.",
                "ja": "同モジュールのゴースト値分岐を確認。"
              },
              "state": "specified"
            },
            "limitations": {
              "reason": {
                "en": "Separates FD/FV, spatial/time order and retry logic/positivity guarantees.",
                "ja": "FD/FV、空間/時間次数、再試行/正値保証を区別。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Scaling dependence follows from β/τ formulae and the fixed ε.",
                "ja": "βとτの式、固定εから尺度依存性を明記。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Approximate spatial flux derivatives for one-dimensional Euler flows containing both smooth waves and shocks.",
            "ja": "滑らかな波と衝撃波を併せ持つ1次元Euler流の空間流束微分。"
          },
          "use_when": {
            "en": [
              "Compare smooth-solution high-order spatial accuracy with discontinuity capture on a uniform grid.",
              "Point values and cell averages can be distinguished, and ε, CFL and characteristic projection can be controlled."
            ],
            "ja": [
              "一様格子上で滑らかな解の高次空間精度と不連続の捕獲を比較したい。",
              "点値とセル平均を区別し、ε・CFL・特性投影の選択を管理できる。"
            ]
          },
          "variant": {
            "en": "weno-z in reconstruction.py: p=2 WENO-Z weights, pointwise FD, global LF splitting, face-frozen characteristic projection by default, and SSPRK3.",
            "ja": "reconstruction.pyのweno-z: p=2のWENO-Z重み、点値FD、大域LF分割、界面固定特性基底（既定）、SSPRK3。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "weno_left; weno_flux; euler_eigenbasis; solve_euler; _pad",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/reconstruction.py"
              },
              {
                "kind": "test",
                "label": "test_weno_constant_and_smooth_spatial_flux_derivative; test_uniform_state_and_periodic_primary_conservation; test_sod_and_moving_contact; test_characteristic_basis_inverts_and_diagonalizes_euler_flux",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_reconstruction.py"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "Full-text comparison of all local coefficients with the WENO-Z paper, or reproduction of all its experiments.",
                "New runs, fifth-order accuracy at every critical point/boundary or a general positivity proof."
              ],
              "ja": [
                "WENO-Z原報全文と局所係数の逐式比較、原論文全テストの再現。",
                "今回の再実行、すべての臨界点・境界での5次精度、一般の正値性保証。"
              ]
            },
            "summary": {
              "en": "Read weno_left, weno_flux, euler_eigenbasis and solve_euler in reconstruction.py. Inspected existing tests for smooth flux-derivative order, constant states, periodic totals, Sod/moving contacts and eigenbasis inversion. No numerical rerun was performed.",
              "ja": "reconstruction.pyのweno_left・weno_flux・euler_eigenbasis・solve_eulerを読んだ。既存test_reconstruction.pyの滑らかな流束微分次数、一定解、周期総量、Sod・移動接触、基底の逆変換テストを確認。数値再実行なし。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "FD WENO5-Z",
          "ja": "有限差分WENO5-Z"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/dg-muscl-weno/#weno-weights",
          "ja": "/numerical-methods-atlas/ja/read/dg-muscl-weno/#weno-weights"
        },
        "references": [
          {
            "bibliography_id": "borges2008",
            "kind": "primary-research",
            "label": "Borges, Carmona, Costa & Don (2008). An improved weighted essentially non-oscillatory scheme for hyperbolic conservation laws.",
            "role": "original-method",
            "scope": "Original WENO-Z finite-difference scheme; p=2, epsilon, flux splitting, characteristic projection and time integration are separately identified from the atlas implementation.",
            "supports": {
              "en": "Original finite-difference WENO-Z paper. Its abstract establishes the weight-improvement lineage; local numerical choices are documented from the released code.",
              "ja": "WENO-JSの滑らかさ指標から重みを改良する有限差分WENO-Zの原報。p、ε、流束分割、特性投影、時間積分の採用値は本サイトのコードを根拠にする。"
            },
            "url": "https://doi.org/10.1016/j.jcp.2007.11.038",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher-indexed article preview: abstract and bibliographic record; PDF fetch returned 403, so no full-text claim.",
              "url": "https://www.sciencedirect.com/science/article/pii/S0021999107005232/pdfft?md5=cfc2cfb9543e13a4d128bd4b3ed2260d&pid=1-s2.0-S0021999107005232-main.pdf"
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
          "en": "A WENO method targeting fifth-order spatial accuracy in smooth regions while adapting stencil weights near discontinuities. The released Euler example is pointwise finite-difference WENO-Z with global Lax–Friedrichs flux splitting and SSPRK3.",
          "ja": "滑らかな領域では5次の空間近似を狙い、不連続付近では非線形重みでステンシルの寄与を調整するWENO法。公開Euler例は点値の有限差分WENO-Zで、大域LF流束分割とSSPRK3を用いる。"
        },
        "test_files": [
          "test_reconstruction"
        ],
        "units": "Released Euler examples are nondimensional. With dimensional data, β and τ scale as the squared projected flux, so the effect of a fixed ε=10^-6 changes with scaling. Nondimensionalize states/fluxes or choose a scale-consistent ε. Use compatible units for Δt, Δx and wave speed.",
        "units_ja": "公開例は無次元Euler量。一般の単位を使う場合、βとτは投影した流束の2乗の尺度を持つため、固定ε=10^-6の効果も変わる。状態・流束の無次元化または尺度に合うεを検討する。Δt・Δx・波速の単位は整合させる。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/88",
        "record_sha256": "5bede4cd1446f423beb2ded229e11849b28c4fbbe4f39569e8c085f52fd6edc7",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/dg-muscl-weno/#weno-weights",
      "ja": "/numerical-methods-atlas/ja/read/dg-muscl-weno/#weno-weights"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. A WENO method targeting fifth-order spatial accuracy in smooth regions while adapting stencil weights near discontinuities. The released Euler example is pointwise finite-difference WENO-Z with global Lax–Friedrichs flux splitting and SSPRK3. Fifth order refers to smooth-region spatial accuracy; time accuracy is third order. The same order is not expected near discontinuities, and ε, scaling and basis matter. Invalid stages trigger step halving and retries, which do not constitute a positivity theorem. The WENO branch uses neither HLLC nor the positive-reconstruction scaling used by the finite-volume PPM/MUSCL branch.",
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
      "title": "FD WENO5-Z",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-weno-z"
    },
    "coverage": "Resource metadata for method weno-z. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_weno_z.md",
        "id": {
          "type": "local",
          "value": "nma-method-weno-z-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. A WENO method targeting fifth-order spatial accuracy in smooth regions while adapting stencil weights near discontinuities. The released Euler example is pointwise finite-difference WENO-Z with global Lax–Friedrichs flux splitting and SSPRK3. Fifth order refers to smooth-region spatial accuracy; time accuracy is third order. The same order is not expected near discontinuities, and ε, scaling and basis matter. Invalid stages trigger step halving and retries, which do not constitute a positivity theorem. The WENO branch uses neither HLLC nor the positive-reconstruction scaling used by the finite-volume PPM/MUSCL branch.",
        "keywords": [
          "method",
          "weno-z",
          "有限差分WENO5-Z",
          "FD WENO5-Z",
          "WENO-Z",
          "WENO5Z",
          "WENO-Z法",
          "WENO",
          "WENO法",
          "WENOスキーム",
          "nma-method-weno-z"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "FD WENO5-Z",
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
  "id": "nma-method-weno-z",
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
    "weno-z",
    "有限差分WENO5-Z",
    "FD WENO5-Z",
    "WENO-Z",
    "WENO5Z",
    "WENO-Z法",
    "WENO",
    "WENO法",
    "WENOスキーム",
    "nma-method-weno-z"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "FD WENO5-Z",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-weno-z",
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

# FD WENO5-Z

Metadata record describing an atlas method resource. A WENO method targeting fifth-order spatial accuracy in smooth regions while adapting stencil weights near discontinuities. The released Euler example is pointwise finite-difference WENO-Z with global Lax–Friedrichs flux splitting and SSPRK3. Fifth order refers to smooth-region spatial accuracy; time accuracy is third order. The same order is not expected near discontinuities, and ε, scaling and basis matter. Invalid stages trigger step halving and retries, which do not constitute a positivity theorem. The WENO branch uses neither HLLC nor the positive-reconstruction scaling used by the finite-volume PPM/MUSCL branch.

## Identity and scope

- Card ID: nma-method-weno-z
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/88
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

有限差分WENO5-Z

滑らかな領域では5次の空間近似を狙い、不連続付近では非線形重みでステンシルの寄与を調整するWENO法。公開Euler例は点値の有限差分WENO-Zで、大域LF流束分割とSSPRK3を用いる。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
