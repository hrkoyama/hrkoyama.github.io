---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Schnakenberg:2D boundaries and initial modes\". On[0,2π]² toT2,use a.1,b.9,Du.01,Dv1. Compare three perturbations of(1,.9),12/24/48cell grids and fixed nonperiodic boundary conditions. Dimensionless square [0,2pi]², diffusion coefficients 0.01 and 1. Single/mixed Neumann modes and a single mode with equilibrium Dirichlet data. Check continuum/discrete linear symbols, corner-face ownership, equilibrium and mass ledgers. Separate K/Q/tolerance sensitivity; unqualified references leave related accuracy/order unresolved. Use the new finer reference for accuracy goals only after the same absolute/relative criteria pass; the original failed qualification is retained. This short small-amplitude study does not establish general pattern selection, mature patterns or reproduction of original figures. Finite reference differences are not rigorous continuum error bounds. The original K12/18 Dirichlet reference failed qualification and remains visible. One reviewed K24/32 extension passed unchanged gates; these are finite sensitivity indicators, not rigorous continuum bounds. Temporal order remains unresolved. Reference type: numerical-reference. Model identifier: bio-schnakenberg. Reference formula: u_t=.01\\Delta u+.1-u+u^2v,\\qquad v_t=\\Delta v+.9-u^2v. Published parameters: {\"case_id\": \"schnakenberg-2d-boundary-modes\", \"case_input_keys\": [\"Schnakenberg\", \"Schnakenberg_reference_rows\", \"Schnakenberg_D_reference_extension_rows\"], \"inputs_sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/Schnakenberg\", \"member\": \"inputs.json\", \"registry_group\": \"biology-space-controls\", \"sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json\"}}."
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
    "legacy_id": "schnakenberg-2d-boundary-modes",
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
      "en": "Schnakenberg:2D boundaries and initial modes",
      "ja": "Schnakenberg：2D境界と初期モード"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution schnakenberg-2d-boundary-modes. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "On[0,2π]² toT2,use a.1,b.9,Du.01,Dv1. Compare three perturbations of(1,.9),12/24/48cell grids and fixed nonperiodic boundary conditions. Dimensionless square [0,2pi]², diffusion coefficients 0.01 and 1. Single/mixed Neumann modes and a single mode with equilibrium Dirichlet data.",
          "ja": "[0,2π]²、T=2、a=0.1、b=0.9、Du=0.01、Dv=1。(1,0.9)からの3摂動、12/24/48セルと固定非周期境界を比較します。Neumannの単一・混合モードと、平衡Dirichlet境界の単一モードを区別します。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "OriginalSchnakenbergbibliographicrecordonly.",
            "publication_year": 1979,
            "publication_year_display": "1979",
            "read_scope": "OriginalSchnakenbergbibliographicrecordonly.",
            "review_level": "selected-primary-or-bibliographic-see-provenance",
            "role": "model-or-reference-source",
            "title": "Schnakenberg(1979), Simple chemical reaction systems with limit cycle behaviour",
            "unread_limits": "Originalpaperbodyandfigures;this2DFV/Galerkinprotocolisauthored.",
            "url": "https://pubmed.ncbi.nlm.nih.gov/537379/",
            "year_role": "publication"
          }
        ],
        "components": [
          "saved numerical state",
          "independent exact or numerical reference",
          "errors and original study goals"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "u_t=.01\\Delta u+.1-u+u^2v,\\qquad v_t=\\Delta v+.9-u^2v",
        "id": "schnakenberg-2d-boundary-modes",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "bio-schnakenberg",
        "parameters": {
          "case_id": "schnakenberg-2d-boundary-modes",
          "case_input_keys": [
            "Schnakenberg",
            "Schnakenberg_reference_rows",
            "Schnakenberg_D_reference_extension_rows"
          ],
          "inputs_sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/Schnakenberg",
            "member": "inputs.json",
            "registry_group": "biology-space-controls",
            "sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-biology-space-controls/#schnakenberg-2d-boundary-modes",
          "ja": "/numerical-methods-atlas/ja/read/validation-biology-space-controls/#schnakenberg-2d-boundary-modes"
        },
        "reference_scope": "Check continuum/discrete linear symbols, corner-face ownership, equilibrium and mass ledgers. Separate K/Q/tolerance sensitivity; unqualified references leave related accuracy/order unresolved. Use the new finer reference for accuracy goals only after the same absolute/relative criteria pass; the original failed qualification is retained. This short small-amplitude study does not establish general pattern selection, mature patterns or reproduction of original figures. Finite reference differences are not rigorous continuum error bounds. The original K12/18 Dirichlet reference failed qualification and remains visible. One reviewed K24/32 extension passed unchanged gates; these are finite sensitivity indicators, not rigorous continuum bounds. Temporal order remains unresolved.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/schnakenberg-2d-boundary-modes/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/schnakenberg-2d-boundary-modes/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=ja"
                },
                "id": "schnakenberg-2d-boundary-modes",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "crank-nicolson",
                  "strang-splitting",
                  "rk45"
                ],
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes",
                  "ja": "Schnakenberg：2D境界と初期モード"
                },
                "scope": {
                  "en": "Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references.",
                  "ja": "2つのNeumann摂動とDirichlet摂動を独立な非線形Galerkin参照と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/schnakenberg-2d-boundary-modes/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/schnakenberg-2d-boundary-modes/?lang=ja"
            },
            "id": "schnakenberg-2d-boundary-modes",
            "image": {
              "caption": {
                "en": "Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references. This short small-amplitude study does not establish general pattern selection, mature patterns or reproduction of original figures. Finite reference differences are not rigorous continuum error bounds.",
                "ja": "2つのNeumann摂動とDirichlet摂動を独立な非線形Galerkin参照と比較します。 短時間の小振幅・固定初期値です。一般的な模様選択、成長後の成熟パターン、原著図の再現は主張しません。有限の参照差を連続体誤差の厳密上界と呼びません。"
              },
              "height": 623,
              "sha256": "f989caee1655dd22ab0a8aa99d3e8b9b4d0805d72bb7e425fffa99ec22e35a33",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes.png",
              "width": 1827
            },
            "name": {
              "en": "Schnakenberg:2D boundaries and initial modes",
              "ja": "Schnakenberg：2D境界と初期モード"
            },
            "note": {
              "en": "This short small-amplitude study does not establish general pattern selection, mature patterns or reproduction of original figures. Finite reference differences are not rigorous continuum error bounds.",
              "ja": "短時間の小振幅・固定初期値です。一般的な模様選択、成長後の成熟パターン、原著図の再現は主張しません。有限の参照差を連続体誤差の厳密上界と呼びません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://pubmed.ncbi.nlm.nih.gov/537379/"
        ],
        "title": {
          "en": "Schnakenberg:2D boundaries and initial modes",
          "ja": "Schnakenberg：2D境界と初期モード"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=en#schnakenberg-2d-boundary-modes-en-measurements",
          "ja": "/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=ja#schnakenberg-2d-boundary-modes-ja-measurements"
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
        "pointer": "/cases/129",
        "record_sha256": "02f38f1f49bcb50ccaa747e303a2c7f0471c135255e4de92229b48c7602781d3",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-biology-space-controls/#schnakenberg-2d-boundary-modes",
      "ja": "/numerical-methods-atlas/ja/read/validation-biology-space-controls/#schnakenberg-2d-boundary-modes"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Schnakenberg:2D boundaries and initial modes\". On[0,2π]² toT2,use a.1,b.9,Du.01,Dv1. Compare three perturbations of(1,.9),12/24/48cell grids and fixed nonperiodic boundary conditions. Dimensionless square [0,2pi]², diffusion coefficients 0.01 and 1. Single/mixed Neumann modes and a single mode with equilibrium Dirichlet data. Check continuum/discrete linear symbols, corner-face ownership, equilibrium and mass ledgers. Separate K/Q/tolerance sensitivity; unqualified references leave related accuracy/order unresolved. Use the new finer reference for accuracy goals only after the same absolute/relative criteria pass; the original failed qualification is retained. This short small-amplitude study does not establish general pattern selection, mature patterns or reproduction of original figures. Finite reference differences are not rigorous continuum error bounds. The original K12/18 Dirichlet reference failed qualification and remains visible. One reviewed K24/32 extension passed unchanged gates; these are finite sensitivity indicators, not rigorous continuum bounds. Temporal order remains unresolved. Reference type: numerical-reference. Model identifier: bio-schnakenberg. Reference formula: u_t=.01\\Delta u+.1-u+u^2v,\\qquad v_t=\\Delta v+.9-u^2v. Published parameters: {\"case_id\": \"schnakenberg-2d-boundary-modes\", \"case_input_keys\": [\"Schnakenberg\", \"Schnakenberg_reference_rows\", \"Schnakenberg_D_reference_extension_rows\"], \"inputs_sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/Schnakenberg\", \"member\": \"inputs.json\", \"registry_group\": \"biology-space-controls\", \"sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json\"}}.",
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
      "title": "Schnakenberg:2D boundaries and initial modes",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-schnakenberg-2d-boundary-modes"
    },
    "coverage": "Resource metadata for reference-solution schnakenberg-2d-boundary-modes. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_schnakenberg_2d_boundary_modes.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-schnakenberg-2d-boundary-modes-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Schnakenberg:2D boundaries and initial modes\". On[0,2π]² toT2,use a.1,b.9,Du.01,Dv1. Compare three perturbations of(1,.9),12/24/48cell grids and fixed nonperiodic boundary conditions. Dimensionless square [0,2pi]², diffusion coefficients 0.01 and 1. Single/mixed Neumann modes and a single mode with equilibrium Dirichlet data. Check continuum/discrete linear symbols, corner-face ownership, equilibrium and mass ledgers. Separate K/Q/tolerance sensitivity; unqualified references leave related accuracy/order unresolved. Use the new finer reference for accuracy goals only after the same absolute/relative criteria pass; the original failed qualification is retained. This short small-amplitude study does not establish general pattern selection, mature patterns or reproduction of original figures. Finite reference differences are not rigorous continuum error bounds. The original K12/18 Dirichlet reference failed qualification and remains visible. One reviewed K24/32 extension passed unchanged gates; these are finite sensitivity indicators, not rigorous continuum bounds. Temporal order remains unresolved. Reference type: numerical-reference. Model identifier: bio-schnakenberg. Reference formula: u_t=.01\\Delta u+.1-u+u^2v,\\qquad v_t=\\Delta v+.9-u^2v. Published parameters: {\"case_id\": \"schnakenberg-2d-boundary-modes\", \"case_input_keys\": [\"Schnakenberg\", \"Schnakenberg_reference_rows\", \"Schnakenberg_D_reference_extension_rows\"], \"inputs_sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/Schnakenberg\", \"member\": \"inputs.json\", \"registry_group\": \"biology-space-controls\", \"sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "schnakenberg-2d-boundary-modes",
          "Schnakenberg：2D境界と初期モード",
          "Schnakenberg:2D boundaries and initial modes",
          "nma-reference-solution-schnakenberg-2d-boundary-modes"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Schnakenberg:2D boundaries and initial modes",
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
  "id": "nma-reference-solution-schnakenberg-2d-boundary-modes",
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
    "schnakenberg-2d-boundary-modes",
    "Schnakenberg：2D境界と初期モード",
    "Schnakenberg:2D boundaries and initial modes",
    "nma-reference-solution-schnakenberg-2d-boundary-modes"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Schnakenberg:2D boundaries and initial modes",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-schnakenberg-2d-boundary-modes",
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

# Schnakenberg:2D boundaries and initial modes

NaN metadata entry for the reference solution "Schnakenberg:2D boundaries and initial modes". On[0,2π]² toT2,use a.1,b.9,Du.01,Dv1. Compare three perturbations of(1,.9),12/24/48cell grids and fixed nonperiodic boundary conditions. Dimensionless square [0,2pi]², diffusion coefficients 0.01 and 1. Single/mixed Neumann modes and a single mode with equilibrium Dirichlet data. Check continuum/discrete linear symbols, corner-face ownership, equilibrium and mass ledgers. Separate K/Q/tolerance sensitivity; unqualified references leave related accuracy/order unresolved. Use the new finer reference for accuracy goals only after the same absolute/relative criteria pass; the original failed qualification is retained. This short small-amplitude study does not establish general pattern selection, mature patterns or reproduction of original figures. Finite reference differences are not rigorous continuum error bounds. The original K12/18 Dirichlet reference failed qualification and remains visible. One reviewed K24/32 extension passed unchanged gates; these are finite sensitivity indicators, not rigorous continuum bounds. Temporal order remains unresolved. Reference type: numerical-reference. Model identifier: bio-schnakenberg. Reference formula: u_t=.01\Delta u+.1-u+u^2v,\qquad v_t=\Delta v+.9-u^2v. Published parameters: {"case_id": "schnakenberg-2d-boundary-modes", "case_input_keys": ["Schnakenberg", "Schnakenberg_reference_rows", "Schnakenberg_D_reference_extension_rows"], "inputs_sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/Schnakenberg", "member": "inputs.json", "registry_group": "biology-space-controls", "sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-schnakenberg-2d-boundary-modes
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/129
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Schnakenberg：2D境界と初期モード



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
