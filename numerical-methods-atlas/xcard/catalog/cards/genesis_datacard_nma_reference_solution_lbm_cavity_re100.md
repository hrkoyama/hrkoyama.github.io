---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"LBM Re100 cavity: actual2D fields and Ghia centerlines\". Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Independent finite-resolution incompressible NS tables,not exact discrete-kinetic populations. Existing audited transcription/prior primary-page reading preserved; no newly reacquired original PDF is claimed. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: Ghia1982Re100 centerline tables and primary-vortex location; these are rounded numerical data,not an exact whole-field solution. Published parameters: {\"cavity\": {\"N\": [24, 32, 48], \"Re\": 100, \"checkpoints\": [90, 95, 100], \"convective_T\": 100, \"lid_lattice\": 0.04}, \"group\": \"lbm-cavity\", \"schema_version\": 1}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "lbm-cavity-re100",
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
      "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
      "ja": "LBMのRe100キャビティ：実2D場とGhia中心線"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution lbm-cavity-re100. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest.",
          "ja": "物理単位正方形、蓋U1、ν.01、Re100。N24/32/48、格子蓋速度.04、dt=.04/N。3壁静止、上壁右向き、同時上面/側面crossingは静止側を優先。初期rho1・静止。"
        },
        "bounds": [
          [
            0,
            1
          ],
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "note": "Selected original preprint pp2-7: standard equilibrium, moment-based flat velocity/density boundaries and corner/finite-Mach limitations. No full-paper audit; special d2q9i accuracy is not credited to this standard BGK.",
            "role": "case-method-or-independent-reference",
            "title": "On pressure and velocity flow boundary conditions and bounceback for the lattice Boltzmann BGK model",
            "url": "https://arxiv.org/abs/comp-gas/9611001"
          },
          {
            "note": "Original article sec3 printed410-414 via author-content mirror; quadratic interpolation paths, q=.5, wall correction, momentum exchange and compromised mass conservation. Our two-point linear implementation is separately derived and qualified; original2001BFL full text was inaccessible.",
            "role": "case-method-or-independent-reference",
            "title": "Lattice Boltzmann method for moving boundaries",
            "url": "https://doi.org/10.1016/S0021-9991(02)00022-0"
          },
          {
            "note": "Exact-byte existing17-point Re100columns and prior original-PDF/rendered-page provenance rechecked. Current session did not reacquire the original PDF. Printed398-399TablesI/II and408TableV provenance retained.",
            "role": "case-method-or-independent-reference",
            "title": "High-Re solutions for incompressible flow using the Navier-Stokes equations and a multigrid method",
            "url": "https://www.sciencedirect.com/science/article/pii/0021999182900584"
          }
        ],
        "components": [
          "u on x=.5",
          "v on y=.5",
          "primary vortex location"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "Ghia1982Re100 centerline tables and primary-vortex location; these are rounded numerical data,not an exact whole-field solution.",
        "id": "lbm-cavity-re100",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "navier-stokes",
        "parameters": {
          "cavity": {
            "N": [
              24,
              32,
              48
            ],
            "Re": 100,
            "checkpoints": [
              90,
              95,
              100
            ],
            "convective_T": 100,
            "lid_lattice": 0.04
          },
          "group": "lbm-cavity",
          "schema_version": 1
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-lbm-cavity/#lbm-cavity-re100",
          "ja": "/numerical-methods-atlas/ja/read/validation-lbm-cavity/#lbm-cavity-re100"
        },
        "reference_scope": "Independent finite-resolution incompressible NS tables,not exact discrete-kinetic populations. Existing audited transcription/prior primary-page reading preserved; no newly reacquired original PDF is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=ja"
                },
                "id": "cavity-ghia-re100",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "centered-difference",
                  "heun"
                ],
                "name": {
                  "en": "Re100 lid-driven cavity: Ghia centerline comparison",
                  "ja": "Re=100蓋駆動キャビティ：Ghia中心線との比較"
                },
                "scope": {
                  "en": "March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence.",
                  "ja": "非周期・粘性非圧縮の実際の2D計算を17/33/65点格子で定常化し、Ghia原著の速度中心線と比較します。流線・渦中心・真の残差と発散を同時に保存します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=ja"
                },
                "id": "lbm-cavity-re100",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-cavity/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
                  "ja": "LBM Re100蓋駆動キャビティ：実2D場とGhia中心線"
                },
                "scope": {
                  "en": "Advance genuine four-wall BGK flow on three fixed grids, checking nominal-lid Ghia centerlines, primary vortex, stationarity and wall momentum budgets.",
                  "ja": "4壁のBGK更新を3固定格子で実行し、nominal蓋速度で正規化したGhia中心線、主渦、定常性と壁運動量収支を検査します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-cavity/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=ja"
            },
            "id": "lid-driven-cavity",
            "image": {
              "caption": {
                "en": "Saved finest Re100 streamlines and speed. Red dot: computed grid primary vortex; hollow dot: original Ghia TableV location.",
                "ja": "保存した最細Re100計算の流線と速さ。赤点は格子上の主渦、白抜き点はGhia表Vの主渦位置です。"
              },
              "height": 909,
              "sha256": "ce88c820d7513d83c054892f36ee234d938cf180428f3a6783899deb3b9f77b5",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100-preview.png",
              "width": 1038
            },
            "name": {
              "en": "Re100 lid-driven cavity",
              "ja": "Re100の蓋駆動キャビティ"
            },
            "note": {
              "en": "Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest.",
              "ja": "物理単位正方形、蓋U1、ν.01、Re100。N24/32/48、格子蓋速度.04、dt=.04/N。3壁静止、上壁右向き、同時上面/側面crossingは静止側を優先。初期rho1・静止。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://arxiv.org/abs/comp-gas/9611001",
          "https://doi.org/10.1016/S0021-9991(02)00022-0",
          "https://www.sciencedirect.com/science/article/pii/0021999182900584"
        ],
        "title": {
          "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
          "ja": "LBMのRe100キャビティ：実2D場とGhia中心線"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=en#lbm-cavity-re100-en-measurements",
          "ja": "/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=ja#lbm-cavity-re100-ja-measurements"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "reference-solution",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/solutions/index.json",
        "pointer": "/cases/60",
        "record_sha256": "23cd9323d8b7e535683cb4dad167b431a7f32f6ad52b87b0fd9577abb8b30787",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-lbm-cavity/#lbm-cavity-re100",
      "ja": "/numerical-methods-atlas/ja/read/validation-lbm-cavity/#lbm-cavity-re100"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"LBM Re100 cavity: actual2D fields and Ghia centerlines\". Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Independent finite-resolution incompressible NS tables,not exact discrete-kinetic populations. Existing audited transcription/prior primary-page reading preserved; no newly reacquired original PDF is claimed. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: Ghia1982Re100 centerline tables and primary-vortex location; these are rounded numerical data,not an exact whole-field solution. Published parameters: {\"cavity\": {\"N\": [24, 32, 48], \"Re\": 100, \"checkpoints\": [90, 95, 100], \"convective_T\": 100, \"lid_lattice\": 0.04}, \"group\": \"lbm-cavity\", \"schema_version\": 1}.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lbm-cavity-re100"
    },
    "coverage": "Resource metadata for reference-solution lbm-cavity-re100. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_lbm_cavity_re100.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-lbm-cavity-re100-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"LBM Re100 cavity: actual2D fields and Ghia centerlines\". Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Independent finite-resolution incompressible NS tables,not exact discrete-kinetic populations. Existing audited transcription/prior primary-page reading preserved; no newly reacquired original PDF is claimed. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: Ghia1982Re100 centerline tables and primary-vortex location; these are rounded numerical data,not an exact whole-field solution. Published parameters: {\"cavity\": {\"N\": [24, 32, 48], \"Re\": 100, \"checkpoints\": [90, 95, 100], \"convective_T\": 100, \"lid_lattice\": 0.04}, \"group\": \"lbm-cavity\", \"schema_version\": 1}.",
        "keywords": [
          "reference-solution",
          "lbm-cavity-re100",
          "LBMのRe100キャビティ：実2D場とGhia中心線",
          "LBM Re100 cavity: actual2D fields and Ghia centerlines",
          "nma-reference-solution-lbm-cavity-re100"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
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
  "id": "nma-reference-solution-lbm-cavity-re100",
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
    "reference-solution",
    "lbm-cavity-re100",
    "LBMのRe100キャビティ：実2D場とGhia中心線",
    "LBM Re100 cavity: actual2D fields and Ghia centerlines",
    "nma-reference-solution-lbm-cavity-re100"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lbm-cavity-re100",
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

# LBM Re100 cavity: actual2D fields and Ghia centerlines

NaN metadata entry for the reference solution "LBM Re100 cavity: actual2D fields and Ghia centerlines". Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Independent finite-resolution incompressible NS tables,not exact discrete-kinetic populations. Existing audited transcription/prior primary-page reading preserved; no newly reacquired original PDF is claimed. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: Ghia1982Re100 centerline tables and primary-vortex location; these are rounded numerical data,not an exact whole-field solution. Published parameters: {"cavity": {"N": [24, 32, 48], "Re": 100, "checkpoints": [90, 95, 100], "convective_T": 100, "lid_lattice": 0.04}, "group": "lbm-cavity", "schema_version": 1}.

## Identity and scope

- Card ID: nma-reference-solution-lbm-cavity-re100
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/60
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

LBMのRe100キャビティ：実2D場とGhia中心線



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
