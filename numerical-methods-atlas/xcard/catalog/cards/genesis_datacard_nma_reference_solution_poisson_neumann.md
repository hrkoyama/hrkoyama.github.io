---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Pure Neumann: analytic field, compatibility and mean gauge\". Unit square N16/32/64, cell-centred point DOFs, cosine exact field, homogeneous Neumann; mean0 andN32 mean.25 probe. Use point DOFs for u=cos(2pi*x)cos(2pi*y),f=8pi²u and zero outward normal flux. Distinguish means0/.25 and explicitly reject incompatible source+1 rather than projecting it away. Manufactured analytic field and physical integral-compatibility reference. Solving the same matrix with another linear solver is not a second PDE engine. Test Neumann nullspace/mean gauge without borrowing previous Dirichlet multigrid evidence. Reference type: manufactured. Model identifier: poisson-laplace. Reference formula: u=cos(2*pi*x)*cos(2*pi*y)+mean; f=8*pi^2*cos(2*pi*x)*cos(2*pi*y); dn(u)=0; integral(f)=-integral_boundary(dn(u)). Published parameters: {\"grids\": [16, 32, 64], \"incompatible_source_offset\": 1, \"mean_values\": [0, 0.25], \"nonzero_gauge_grid\": 32, \"representation\": \"cell-centered point degrees of freedom\"}."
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
    "legacy_id": "poisson-neumann",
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
      "en": "Pure Neumann: analytic field, compatibility and mean gauge",
      "ja": "純Neumann：解析場・互換条件・平均値ゲージ"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution poisson-neumann. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Unit square N16/32/64, cell-centred point DOFs, cosine exact field, homogeneous Neumann; mean0 andN32 mean.25 probe. Use point DOFs for u=cos(2pi*x)cos(2pi*y),f=8pi²u and zero outward normal flux. Distinguish means0/.25 and explicitly reject incompatible source+1 rather than projecting it away.",
          "ja": "単位正方形N16/32/64、セル中心の点DOF。cos(2pi x)cos(2pi y)、全壁Neumann0、平均0とN32の平均.25診断。u=cos(2πx)cos(2πy)、f=8π²u、外向き法線流束0を点DOFで比較します。平均0と平均.25を分け、source+1の物理的不適合を投影で隠さず拒否します。"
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
            "note": "Solving Singular Systems: constant Neumann nullspace and RHS compatibility inspected. We reject physical incompatibility rather than projecting it away. PETSc is neither a dependency nor executed.",
            "role": "selected-primary-reference-context",
            "title": "PETSc developers, KSP: Solving Singular Systems",
            "url": "https://petsc.org/main/manual/ksp/"
          }
        ],
        "components": [
          "u",
          "normal flux"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "u=cos(2*pi*x)*cos(2*pi*y)+mean; f=8*pi^2*cos(2*pi*x)*cos(2*pi*y); dn(u)=0; integral(f)=-integral_boundary(dn(u)).",
        "id": "poisson-neumann",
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
          "incompatible_source_offset": 1,
          "mean_values": [
            0,
            0.25
          ],
          "nonzero_gauge_grid": 32,
          "representation": "cell-centered point degrees of freedom"
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-mesh-boundary/#poisson-neumann",
          "ja": "/numerical-methods-atlas/ja/read/validation-mesh-boundary/#poisson-neumann"
        },
        "reference_scope": "Manufactured analytic field and physical integral-compatibility reference. Solving the same matrix with another linear solver is not a second PDE engine. Test Neumann nullspace/mean gauge without borrowing previous Dirichlet multigrid evidence.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-neumann/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-neumann/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=ja"
                },
                "id": "poisson-neumann",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "centered-difference",
                  "cg"
                ],
                "name": {
                  "en": "Pure Neumann compatibility and mean gauge",
                  "ja": "純Neumannの互換条件と平均値ゲージ"
                },
                "scope": {
                  "en": "Solve singular2D Poisson with compatibility/gauge and reject incompatible source.",
                  "ja": "特異な2D Poissonを互換条件と指定平均込みで解き、不適合な外力を拒否します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-neumann/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-neumann/?lang=ja"
            },
            "id": "poisson-neumann",
            "image": {
              "caption": {
                "en": "Validation preview from actual saved PDE arrays and fixed-input refinement measurements.",
                "ja": "実際に保存した計算配列と固定入力の収束指標から描いた検証図。"
              },
              "height": 624,
              "sha256": "3b86e5b5ce513745f61f18ef155f3b4a1fee902cef02106516f1ca8aa4e7aebc",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-neumann-preview.png",
              "width": 960
            },
            "name": {
              "en": "Pure Neumann compatibility and mean gauge",
              "ja": "純Neumannの互換条件と平均値ゲージ"
            },
            "note": {
              "en": "A different linear solver of the same matrix is not an independent PDE discretization; no general boundary/MG claim.",
              "ja": "同じ半離散系の別線形解法は独立PDE参照ではありません。既存Dirichlet MGの成功や2D任意境界へ一般化しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://petsc.org/main/manual/ksp/"
        ],
        "title": {
          "en": "Pure Neumann: analytic field, compatibility and mean gauge",
          "ja": "純Neumann：解析場・互換条件・平均値ゲージ"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/poisson-neumann/?lang=en#poisson-neumann-en-measurements",
          "ja": "/numerical-methods-atlas/validation/poisson-neumann/?lang=ja#poisson-neumann-ja-measurements"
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
        "pointer": "/cases/44",
        "record_sha256": "ca88aa03e70c56e74eca867aa7ba0366faee2a6eaa816d7a8028ef2889f5b5fd",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-mesh-boundary/#poisson-neumann",
      "ja": "/numerical-methods-atlas/ja/read/validation-mesh-boundary/#poisson-neumann"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Pure Neumann: analytic field, compatibility and mean gauge\". Unit square N16/32/64, cell-centred point DOFs, cosine exact field, homogeneous Neumann; mean0 andN32 mean.25 probe. Use point DOFs for u=cos(2pi*x)cos(2pi*y),f=8pi²u and zero outward normal flux. Distinguish means0/.25 and explicitly reject incompatible source+1 rather than projecting it away. Manufactured analytic field and physical integral-compatibility reference. Solving the same matrix with another linear solver is not a second PDE engine. Test Neumann nullspace/mean gauge without borrowing previous Dirichlet multigrid evidence. Reference type: manufactured. Model identifier: poisson-laplace. Reference formula: u=cos(2*pi*x)*cos(2*pi*y)+mean; f=8*pi^2*cos(2*pi*x)*cos(2*pi*y); dn(u)=0; integral(f)=-integral_boundary(dn(u)). Published parameters: {\"grids\": [16, 32, 64], \"incompatible_source_offset\": 1, \"mean_values\": [0, 0.25], \"nonzero_gauge_grid\": 32, \"representation\": \"cell-centered point degrees of freedom\"}.",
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
      "title": "Pure Neumann: analytic field, compatibility and mean gauge",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-poisson-neumann"
    },
    "coverage": "Resource metadata for reference-solution poisson-neumann. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_poisson_neumann.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-poisson-neumann-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Pure Neumann: analytic field, compatibility and mean gauge\". Unit square N16/32/64, cell-centred point DOFs, cosine exact field, homogeneous Neumann; mean0 andN32 mean.25 probe. Use point DOFs for u=cos(2pi*x)cos(2pi*y),f=8pi²u and zero outward normal flux. Distinguish means0/.25 and explicitly reject incompatible source+1 rather than projecting it away. Manufactured analytic field and physical integral-compatibility reference. Solving the same matrix with another linear solver is not a second PDE engine. Test Neumann nullspace/mean gauge without borrowing previous Dirichlet multigrid evidence. Reference type: manufactured. Model identifier: poisson-laplace. Reference formula: u=cos(2*pi*x)*cos(2*pi*y)+mean; f=8*pi^2*cos(2*pi*x)*cos(2*pi*y); dn(u)=0; integral(f)=-integral_boundary(dn(u)). Published parameters: {\"grids\": [16, 32, 64], \"incompatible_source_offset\": 1, \"mean_values\": [0, 0.25], \"nonzero_gauge_grid\": 32, \"representation\": \"cell-centered point degrees of freedom\"}.",
        "keywords": [
          "reference-solution",
          "poisson-neumann",
          "純Neumann：解析場・互換条件・平均値ゲージ",
          "Pure Neumann: analytic field, compatibility and mean gauge",
          "nma-reference-solution-poisson-neumann"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Pure Neumann: analytic field, compatibility and mean gauge",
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
  "id": "nma-reference-solution-poisson-neumann",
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
    "poisson-neumann",
    "純Neumann：解析場・互換条件・平均値ゲージ",
    "Pure Neumann: analytic field, compatibility and mean gauge",
    "nma-reference-solution-poisson-neumann"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Pure Neumann: analytic field, compatibility and mean gauge",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-poisson-neumann",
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

# Pure Neumann: analytic field, compatibility and mean gauge

NaN metadata entry for the reference solution "Pure Neumann: analytic field, compatibility and mean gauge". Unit square N16/32/64, cell-centred point DOFs, cosine exact field, homogeneous Neumann; mean0 andN32 mean.25 probe. Use point DOFs for u=cos(2pi*x)cos(2pi*y),f=8pi²u and zero outward normal flux. Distinguish means0/.25 and explicitly reject incompatible source+1 rather than projecting it away. Manufactured analytic field and physical integral-compatibility reference. Solving the same matrix with another linear solver is not a second PDE engine. Test Neumann nullspace/mean gauge without borrowing previous Dirichlet multigrid evidence. Reference type: manufactured. Model identifier: poisson-laplace. Reference formula: u=cos(2*pi*x)*cos(2*pi*y)+mean; f=8*pi^2*cos(2*pi*x)*cos(2*pi*y); dn(u)=0; integral(f)=-integral_boundary(dn(u)). Published parameters: {"grids": [16, 32, 64], "incompatible_source_offset": 1, "mean_values": [0, 0.25], "nonzero_gauge_grid": 32, "representation": "cell-centered point degrees of freedom"}.

## Identity and scope

- Card ID: nma-reference-solution-poisson-neumann
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/44
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

純Neumann：解析場・互換条件・平均値ゲージ



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
