---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Mixed Robin: 2D analytic field and independent normal flux\". Unit square N16/32/64; cosine-plus-linear exact field. x walls Neumann±1; y walls analytic Robin alpha1,beta.5. Use f=5pi²cos(pi*x)cos(2pi*y),outward Neumann±1 on x walls and analytic alpha*u+beta*dn(u)=g on y walls. Distinguish algebraic boundary-relation residual from analytic physical-normal-flux error. Analytic manufactured solution/outward-normal flux and volume/boundary-budget reference. Robin terms make the problem unique, so no pure-Neumann mean gauge is imposed. No MFEM execution or general-boundary guarantee. Model identifier: poisson-laplace. Reference formula: u=cos(pi*x)*cos(2*pi*y)+x+y; -Delta(u)=5*pi^2*cos(pi*x)*cos(2*pi*y); alpha*u+beta*dn(u)=g. Published parameters: {\"grids\": [16, 32, 64], \"mean_gauge_imposed\": false, \"neumann_sides\": [\"x=0\", \"x=1\"], \"robin_alpha\": 1, \"robin_beta\": 0.5, \"robin_sides\": [\"y=0\", \"y=1\"]}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "poisson-robin",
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
      "en": "Mixed Robin: 2D analytic field and independent normal flux",
      "ja": "混合Robin：2次元解析場と独立な法線流束"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution poisson-robin. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Unit square N16/32/64; cosine-plus-linear exact field. x walls Neumann±1; y walls analytic Robin alpha1,beta.5. Use f=5pi²cos(pi*x)cos(2pi*y),outward Neumann±1 on x walls and analytic alpha*u+beta*dn(u)=g on y walls. Distinguish algebraic boundary-relation residual from analytic physical-normal-flux error.",
          "ja": "単位正方形N16/32/64、u=cos(pi x)cos(2pi y)+x+y。x壁Neumann±1、y壁alpha1,beta.5の解析Robin。f=5π²cos(πx)cos(2πy)を使い、x壁は外向きNeumann±1、y壁はαu+β∂nu=gの解析値です。境界条件の代数残差と、解析的な物理法線流束の誤差を別々に測ります。"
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
            "note": "Outward normal derivative and Robin weak boundary contribution inspected; Example27 source overview inspected. Our cell-centred face elimination/MMS is separately derived; no MFEM execution.",
            "role": "selected-primary-reference-context",
            "title": "MFEM developers, Boundary Conditions: Robin boundary conditions",
            "url": "https://mfem.org/fem_bc/"
          }
        ],
        "components": [
          "u",
          "normal flux"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "u=cos(pi*x)*cos(2*pi*y)+x+y; -Delta(u)=5*pi^2*cos(pi*x)*cos(2*pi*y); alpha*u+beta*dn(u)=g.",
        "id": "poisson-robin",
        "kind": "manufactured",
        "kind_label": {
          "en": "Manufactured solution",
          "ja": "製造解"
        },
        "model": "poisson-laplace",
        "parameters": {
          "grids": [
            16,
            32,
            64
          ],
          "mean_gauge_imposed": false,
          "neumann_sides": [
            "x=0",
            "x=1"
          ],
          "robin_alpha": 1,
          "robin_beta": 0.5,
          "robin_sides": [
            "y=0",
            "y=1"
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-mesh-boundary/#poisson-robin",
          "ja": "/numerical-methods-atlas/ja/read/validation-mesh-boundary/#poisson-robin"
        },
        "reference_scope": "Analytic manufactured solution/outward-normal flux and volume/boundary-budget reference. Robin terms make the problem unique, so no pure-Neumann mean gauge is imposed. No MFEM execution or general-boundary guarantee.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-robin/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-robin/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-robin/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-robin/?lang=ja"
                },
                "id": "poisson-robin",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "centered-difference"
                ],
                "name": {
                  "en": "2D mixed Robin MMS and boundary flux",
                  "ja": "2D混合Robinの製造解と境界流束"
                },
                "scope": {
                  "en": "Assemble actual2D Neumann/Robin faces and compare the manufactured field and boundary flux.",
                  "ja": "2D PoissonのNeumann/Robin面を実際に組み、連続製造解と境界fluxを照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-robin/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-robin/?lang=ja"
            },
            "id": "poisson-robin",
            "image": {
              "caption": {
                "en": "Validation preview from actual saved PDE arrays and fixed-input refinement measurements.",
                "ja": "実際に保存した計算配列と固定入力の収束指標から描いた検証図。"
              },
              "height": 624,
              "sha256": "d494bf03a58a591abda50c502b49da900e0066bdb19f64411560f41bd886d10b",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-robin-preview.png",
              "width": 960
            },
            "name": {
              "en": "2D mixed Robin MMS and boundary flux",
              "ja": "2D混合Robinの製造解と境界流束"
            },
            "note": {
              "en": "The unique Robin problem has no additional mean gauge. Algebraic boundary satisfaction differs from physical flux accuracy.",
              "ja": "Robin問題は一意なので平均ゲージを重ねません。境界条件の代数残差と物理flux精度を区別します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://mfem.org/fem_bc/"
        ],
        "title": {
          "en": "Mixed Robin: 2D analytic field and independent normal flux",
          "ja": "混合Robin：2次元解析場と独立な法線流束"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/poisson-robin/?lang=en#poisson-robin-en-measurements",
          "ja": "/numerical-methods-atlas/validation/poisson-robin/?lang=ja#poisson-robin-ja-measurements"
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
        "pointer": "/cases/45",
        "record_sha256": "7d80427b1fa893e50d6b7a479700847bf940b841fe8c06ff17bcbbee5f892b8d",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-mesh-boundary/#poisson-robin",
      "ja": "/numerical-methods-atlas/ja/read/validation-mesh-boundary/#poisson-robin"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Mixed Robin: 2D analytic field and independent normal flux\". Unit square N16/32/64; cosine-plus-linear exact field. x walls Neumann±1; y walls analytic Robin alpha1,beta.5. Use f=5pi²cos(pi*x)cos(2pi*y),outward Neumann±1 on x walls and analytic alpha*u+beta*dn(u)=g on y walls. Distinguish algebraic boundary-relation residual from analytic physical-normal-flux error. Analytic manufactured solution/outward-normal flux and volume/boundary-budget reference. Robin terms make the problem unique, so no pure-Neumann mean gauge is imposed. No MFEM execution or general-boundary guarantee. Model identifier: poisson-laplace. Reference formula: u=cos(pi*x)*cos(2*pi*y)+x+y; -Delta(u)=5*pi^2*cos(pi*x)*cos(2*pi*y); alpha*u+beta*dn(u)=g. Published parameters: {\"grids\": [16, 32, 64], \"mean_gauge_imposed\": false, \"neumann_sides\": [\"x=0\", \"x=1\"], \"robin_alpha\": 1, \"robin_beta\": 0.5, \"robin_sides\": [\"y=0\", \"y=1\"]}.",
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
      "title": "Mixed Robin: 2D analytic field and independent normal flux",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-poisson-robin"
    },
    "coverage": "Resource metadata for reference-solution poisson-robin. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_poisson_robin.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-poisson-robin-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Mixed Robin: 2D analytic field and independent normal flux\". Unit square N16/32/64; cosine-plus-linear exact field. x walls Neumann±1; y walls analytic Robin alpha1,beta.5. Use f=5pi²cos(pi*x)cos(2pi*y),outward Neumann±1 on x walls and analytic alpha*u+beta*dn(u)=g on y walls. Distinguish algebraic boundary-relation residual from analytic physical-normal-flux error. Analytic manufactured solution/outward-normal flux and volume/boundary-budget reference. Robin terms make the problem unique, so no pure-Neumann mean gauge is imposed. No MFEM execution or general-boundary guarantee. Model identifier: poisson-laplace. Reference formula: u=cos(pi*x)*cos(2*pi*y)+x+y; -Delta(u)=5*pi^2*cos(pi*x)*cos(2*pi*y); alpha*u+beta*dn(u)=g. Published parameters: {\"grids\": [16, 32, 64], \"mean_gauge_imposed\": false, \"neumann_sides\": [\"x=0\", \"x=1\"], \"robin_alpha\": 1, \"robin_beta\": 0.5, \"robin_sides\": [\"y=0\", \"y=1\"]}.",
        "keywords": [
          "reference-solution",
          "poisson-robin",
          "混合Robin：2次元解析場と独立な法線流束",
          "Mixed Robin: 2D analytic field and independent normal flux",
          "nma-reference-solution-poisson-robin"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Mixed Robin: 2D analytic field and independent normal flux",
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
  "id": "nma-reference-solution-poisson-robin",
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
    "poisson-robin",
    "混合Robin：2次元解析場と独立な法線流束",
    "Mixed Robin: 2D analytic field and independent normal flux",
    "nma-reference-solution-poisson-robin"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Mixed Robin: 2D analytic field and independent normal flux",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-poisson-robin",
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

# Mixed Robin: 2D analytic field and independent normal flux

NaN metadata entry for the reference solution "Mixed Robin: 2D analytic field and independent normal flux". Unit square N16/32/64; cosine-plus-linear exact field. x walls Neumann±1; y walls analytic Robin alpha1,beta.5. Use f=5pi²cos(pi*x)cos(2pi*y),outward Neumann±1 on x walls and analytic alpha*u+beta*dn(u)=g on y walls. Distinguish algebraic boundary-relation residual from analytic physical-normal-flux error. Analytic manufactured solution/outward-normal flux and volume/boundary-budget reference. Robin terms make the problem unique, so no pure-Neumann mean gauge is imposed. No MFEM execution or general-boundary guarantee. Model identifier: poisson-laplace. Reference formula: u=cos(pi*x)*cos(2*pi*y)+x+y; -Delta(u)=5*pi^2*cos(pi*x)*cos(2*pi*y); alpha*u+beta*dn(u)=g. Published parameters: {"grids": [16, 32, 64], "mean_gauge_imposed": false, "neumann_sides": ["x=0", "x=1"], "robin_alpha": 1, "robin_beta": 0.5, "robin_sides": ["y=0", "y=1"]}.

## Identity and scope

- Card ID: nma-reference-solution-poisson-robin
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/45
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

混合Robin：2次元解析場と独立な法線流束



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
