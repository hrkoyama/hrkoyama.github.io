---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Stored-basis, fully reorthogonalized Lanczos least squares solves algebraic saddle controls, checking the original residual against GMRES and the ideal-Schur spectrum. This is not compact production Paige–Saunders MINRES, MINRES-QLP, a singular minimum-norm solver, or a full Stokes PDE solver.",
      "ja": "全再直交化のLanczos最小二乗で代数鞍点系を解き、GMRESと同じ元残差および理想Schurの三点スペクトルを検査します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "minres",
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
      "en": "Educational MINRES for symmetric-indefinite systems",
      "ja": "対称不定値系の教育用MINRES"
    },
    "original_metadata_description": {
      "en": "Stored-basis, fully reorthogonalized Lanczos least squares solves algebraic saddle controls, checking the original residual against GMRES and the ideal-Schur spectrum.",
      "ja": "全再直交化のLanczos最小二乗で代数鞍点系を解き、GMRESと同じ元残差および理想Schurの三点スペクトルを検査します。"
    },
    "records": [
      {
        "aliases": [
          "MINRES法",
          "最小残差法"
        ],
        "assumptions": [
          "Real symmetric nonsingular A, with SPD congruence preconditioning."
        ],
        "assumptions_ja": [
          "実対称非特異A、前処理はSPD合同変換。"
        ],
        "boundary_conditions": "No physical boundary conditions apply to the algebraic matrices. The string has homogeneous Dirichlet endpoints.",
        "boundary_conditions_ja": "代数例に物理境界なし。弦は同次Dirichlet端点。",
        "code_mapping_scope": "New independent supplemental source, not a module borrowed from an older code collection.",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "symmetric-saddle-minres"
          ],
          "edition": "2026-11-24-r3",
          "group": "linear-algebra-spectral"
        },
        "depth_scope": {
          "en": "Stored-basis, fully reorthogonalized Lanczos least squares solves algebraic saddle controls, checking the original residual against GMRES and the ideal-Schur spectrum.",
          "ja": "全再直交化のLanczos最小二乗で代数鞍点系を解き、GMRESと同じ元残差および理想Schurの三点スペクトルを検査します。"
        },
        "group": {
          "en": "Linear & nonlinear solvers",
          "id": "solvers",
          "ja": "線形・非線形解法"
        },
        "id": "minres",
        "limitations": {
          "en": "This is not compact production Paige–Saunders MINRES, MINRES-QLP, a singular minimum-norm solver, or a full Stokes PDE solver.",
          "ja": "短漸化式のproductionPaige–Saunders実装やMINRES-QLP、特異系の最小ノルム解、完全なStokesPDEではありません。"
        },
        "metadata_review": {
          "level": "Selected official documentation and fixed independent rational or closed-spectrum references; original-paper reading gaps are explicit.",
          "on": "2026-11-24",
          "supplemental_review": {
            "level": "Frozen fixed inputs, independently reviewed references and criteria, actual pytest/main and independently extracted ZIP. See release-specific scope and retained failure history.",
            "on": "2026-11-24"
          }
        },
        "name": {
          "en": "Educational MINRES for symmetric-indefinite systems",
          "ja": "対称不定値系の教育用MINRES"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/linear-algebra-steps/#minres",
          "ja": "/numerical-methods-atlas/ja/read/linear-algebra-steps/#minres"
        },
        "references": [
          {
            "label": "Paige and Saunders: MINRES author documentation",
            "scope": "Selected author discussion of symmetry, indefinite A, SPD preconditioning, Lanczos and the original residual was read. The original 1975 paper was not read.",
            "url": "https://web.stanford.edu/group/SOL/software/minres/"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Stored-basis, fully reorthogonalized Lanczos least squares solves algebraic saddle controls, checking the original residual against GMRES and the ideal-Schur spectrum.",
          "ja": "全再直交化のLanczos最小二乗で代数鞍点系を解き、GMRESと同じ元残差および理想Schurの三点スペクトルを検査します。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "A dense, ideal-Schur educational control, not a complete Stokes PDE solver or a scalable approximate preconditioner.",
                "ja": "理想Schurは教育用の稠密制御であり、実Stokes PDEやスケーラブルな近似前処理の完成ではありません。"
              }
            ],
            "release": {
              "case_ids": [
                "symmetric-saddle-minres"
              ],
              "edition": "2026-11-24-r3",
              "group": "linear-algebra-spectral"
            },
            "scope": {
              "en": "Additional fixed examples: Symmetric saddle systems and Schur preconditioning. See each release for assumptions and checked scope.",
              "ja": "追加固定例：対称不定値鞍点系とSchur前処理。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
        "units": "Dimensionless algebraic controls. The FEM string has unit length, tension and density.",
        "units_ja": "無次元の代数系。FEM弦では長さ・張力・密度1。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/154",
        "record_sha256": "ff0680d9cace707495fd37a2c8680c9d304d34034ef7ec88c48c46d3584df71a",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/linear-algebra-steps/#minres",
      "ja": "/numerical-methods-atlas/ja/read/linear-algebra-steps/#minres"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Stored-basis, fully reorthogonalized Lanczos least squares solves algebraic saddle controls, checking the original residual against GMRES and the ideal-Schur spectrum. This is not compact production Paige–Saunders MINRES, MINRES-QLP, a singular minimum-norm solver, or a full Stokes PDE solver.",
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
      "title": "Educational MINRES for symmetric-indefinite systems",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-minres"
    },
    "coverage": "Resource metadata for method minres. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_minres.md",
        "id": {
          "type": "local",
          "value": "nma-method-minres-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Stored-basis, fully reorthogonalized Lanczos least squares solves algebraic saddle controls, checking the original residual against GMRES and the ideal-Schur spectrum. This is not compact production Paige–Saunders MINRES, MINRES-QLP, a singular minimum-norm solver, or a full Stokes PDE solver.",
        "keywords": [
          "method",
          "minres",
          "対称不定値系の教育用MINRES",
          "Educational MINRES for symmetric-indefinite systems",
          "MINRES法",
          "最小残差法",
          "nma-method-minres"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Educational MINRES for symmetric-indefinite systems",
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
  "id": "nma-method-minres",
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
    "minres",
    "対称不定値系の教育用MINRES",
    "Educational MINRES for symmetric-indefinite systems",
    "MINRES法",
    "最小残差法",
    "nma-method-minres"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Educational MINRES for symmetric-indefinite systems",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-minres",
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

# Educational MINRES for symmetric-indefinite systems

Metadata record describing an atlas method resource. Stored-basis, fully reorthogonalized Lanczos least squares solves algebraic saddle controls, checking the original residual against GMRES and the ideal-Schur spectrum. This is not compact production Paige–Saunders MINRES, MINRES-QLP, a singular minimum-norm solver, or a full Stokes PDE solver.

## Identity and scope

- Card ID: nma-method-minres
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/154
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

対称不定値系の教育用MINRES

全再直交化のLanczos最小二乗で代数鞍点系を解き、GMRESと同じ元残差および理想Schurの三点スペクトルを検査します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
