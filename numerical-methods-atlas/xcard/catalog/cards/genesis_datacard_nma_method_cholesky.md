---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Original lower Cholesky factorization and substitution are checked on fixed real SPD systems, then used for refinement and exact stiffness inversion in the small string example. No indefinite or complex systems, pivoted Cholesky, or arbitrary extreme-scaling capability is claimed.",
      "ja": "自作の下三角Choleskyと代入を実SPD固定例で検査し、混合精度改良と小弦の厳密剛性逆に使います。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "cholesky",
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
      "en": "Cholesky factorization and triangular solves",
      "ja": "Cholesky分解と三角代入"
    },
    "original_metadata_description": {
      "en": "Original lower Cholesky factorization and substitution are checked on fixed real SPD systems, then used for refinement and exact stiffness inversion in the small string example.",
      "ja": "自作の下三角Choleskyと代入を実SPD固定例で検査し、混合精度改良と小弦の厳密剛性逆に使います。"
    },
    "records": [
      {
        "aliases": [
          "コレスキー分解",
          "平方根法"
        ],
        "assumptions": [
          "Real symmetric positive-definite matrices. Exact symmetry and positive pivots are explicitly checked."
        ],
        "assumptions_ja": [
          "実対称正定値。対称性と正ピボットを明示検査。"
        ],
        "boundary_conditions": "No physical boundary conditions apply to the algebraic matrices. The string has homogeneous Dirichlet endpoints.",
        "boundary_conditions_ja": "代数例に物理境界なし。弦は同次Dirichlet端点。",
        "code_mapping_scope": "New independent supplemental source, not a module borrowed from an older code collection.",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "pivoted-direct-refinement"
          ],
          "edition": "2026-11-24-r3",
          "group": "linear-algebra-spectral"
        },
        "depth_scope": {
          "en": "Original lower Cholesky factorization and substitution are checked on fixed real SPD systems, then used for refinement and exact stiffness inversion in the small string example.",
          "ja": "自作の下三角Choleskyと代入を実SPD固定例で検査し、混合精度改良と小弦の厳密剛性逆に使います。"
        },
        "group": {
          "en": "Linear & nonlinear solvers",
          "id": "solvers",
          "ja": "線形・非線形解法"
        },
        "id": "cholesky",
        "limitations": {
          "en": "No indefinite or complex systems, pivoted Cholesky, or arbitrary extreme-scaling capability is claimed.",
          "ja": "不定値・複素系・pivotedCholesky・任意の極端なスケールには拡張していません。"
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
          "en": "Cholesky factorization and triangular solves",
          "ja": "Cholesky分解と三角代入"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/linear-algebra-steps/#cholesky",
          "ja": "/numerical-methods-atlas/ja/read/linear-algebra-steps/#cholesky"
        },
        "references": [
          {
            "label": "LAPACK Users Guide: Linear Equations",
            "scope": "Selected official LU, Cholesky, conditioning and refinement paragraphs were read. LAPACK writes A=PLU; this source records PA=LU. The implemented mixed-precision refinement differs from the selected same-precision RFS description.",
            "url": "https://netlib.org/lapack/lug/node38.html"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Original lower Cholesky factorization and substitution are checked on fixed real SPD systems, then used for refinement and exact stiffness inversion in the small string example.",
          "ja": "自作の下三角Choleskyと代入を実SPD固定例で検査し、混合精度改良と小弦の厳密剛性逆に使います。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Small fixed examples only; convergence of mixed-precision refinement is not guaranteed for arbitrary matrices.",
                "ja": "小さい固定例のみ。一般の高条件数系で混合精度の収束は保証しません。"
              }
            ],
            "release": {
              "case_ids": [
                "pivoted-direct-refinement"
              ],
              "edition": "2026-11-24-r3",
              "group": "linear-algebra-spectral"
            },
            "scope": {
              "en": "Additional fixed examples: Pivoted LU, Cholesky and iterative refinement. See each release for assumptions and checked scope.",
              "ja": "追加固定例：部分ピボットLU・Choleskyと反復改良。条件と検証範囲は各配布版で確認してください。"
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
        "pointer": "/methods/153",
        "record_sha256": "74eb45ea232c567edb407893815ff5624a00a5e279af5578896e302fd9204c2e",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/linear-algebra-steps/#cholesky",
      "ja": "/numerical-methods-atlas/ja/read/linear-algebra-steps/#cholesky"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Original lower Cholesky factorization and substitution are checked on fixed real SPD systems, then used for refinement and exact stiffness inversion in the small string example. No indefinite or complex systems, pivoted Cholesky, or arbitrary extreme-scaling capability is claimed.",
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
      "title": "Cholesky factorization and triangular solves",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-cholesky"
    },
    "coverage": "Resource metadata for method cholesky. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_cholesky.md",
        "id": {
          "type": "local",
          "value": "nma-method-cholesky-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Original lower Cholesky factorization and substitution are checked on fixed real SPD systems, then used for refinement and exact stiffness inversion in the small string example. No indefinite or complex systems, pivoted Cholesky, or arbitrary extreme-scaling capability is claimed.",
        "keywords": [
          "method",
          "cholesky",
          "Cholesky分解と三角代入",
          "Cholesky factorization and triangular solves",
          "コレスキー分解",
          "平方根法",
          "nma-method-cholesky"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Cholesky factorization and triangular solves",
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
  "id": "nma-method-cholesky",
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
    "cholesky",
    "Cholesky分解と三角代入",
    "Cholesky factorization and triangular solves",
    "コレスキー分解",
    "平方根法",
    "nma-method-cholesky"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Cholesky factorization and triangular solves",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-cholesky",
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

# Cholesky factorization and triangular solves

Metadata record describing an atlas method resource. Original lower Cholesky factorization and substitution are checked on fixed real SPD systems, then used for refinement and exact stiffness inversion in the small string example. No indefinite or complex systems, pivoted Cholesky, or arbitrary extreme-scaling capability is claimed.

## Identity and scope

- Card ID: nma-method-cholesky
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/153
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Cholesky分解と三角代入

自作の下三角Choleskyと代入を実SPD固定例で検査し、混合精度改良と小弦の厳密剛性逆に使います。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
