---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Actual SciPy 1.14.1 LOBPCG computes the lowest three consistent-mass P1 string modes, compared with an original M-inner-product Krylov method, generalized LAPACK and closed discrete spectra. LOBPCG is implemented by SciPy, not authored here. This example covers a small 1D string; it does not expose unreturned internal histories or guarantee general clustered-spectrum or performance behavior.",
      "ja": "整合質量P1弦の最低3モードを実SciPy1.14.1 LOBPCGで解き、自作M内積Krylov・一般化LAPACK・独立離散スペクトルと比較します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "lobpcg",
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
      "en": "Generalized eigenpairs with SciPy LOBPCG",
      "ja": "SciPy LOBPCGによる一般化固有値比較"
    },
    "original_metadata_description": {
      "en": "Actual SciPy 1.14.1 LOBPCG computes the lowest three consistent-mass P1 string modes, compared with an original M-inner-product Krylov method, generalized LAPACK and closed discrete spectra.",
      "ja": "整合質量P1弦の最低3モードを実SciPy1.14.1 LOBPCGで解き、自作M内積Krylov・一般化LAPACK・独立離散スペクトルと比較します。"
    },
    "records": [
      {
        "aliases": [
          "局所最適ブロック前処理共役勾配法",
          "Locally Optimal Block Preconditioned Conjugate Gradient"
        ],
        "assumptions": [
          "Symmetric K, SPD mass matrix M, 15/31/63 interior nodes, initial columns {1, x^3, x^6}, and exact-K-inverse preconditioning."
        ],
        "assumptions_ja": [
          "対称K、SPD質量M、n15/31/63、3列初期{1,x³,x⁶}と厳密K逆前処理。"
        ],
        "boundary_conditions": "No physical boundary conditions apply to the algebraic matrices. The string has homogeneous Dirichlet endpoints.",
        "boundary_conditions_ja": "代数例に物理境界なし。弦は同次Dirichlet端点。",
        "code_mapping_scope": "New independent supplemental source, not a module borrowed from an older code collection.",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "fem-mass-eigen"
          ],
          "edition": "2026-11-24-r3",
          "group": "linear-algebra-spectral"
        },
        "depth_scope": {
          "en": "Actual SciPy 1.14.1 LOBPCG computes the lowest three consistent-mass P1 string modes, compared with an original M-inner-product Krylov method, generalized LAPACK and closed discrete spectra.",
          "ja": "整合質量P1弦の最低3モードを実SciPy1.14.1 LOBPCGで解き、自作M内積Krylov・一般化LAPACK・独立離散スペクトルと比較します。"
        },
        "group": {
          "en": "Linear & nonlinear solvers",
          "id": "solvers",
          "ja": "線形・非線形解法"
        },
        "id": "lobpcg",
        "limitations": {
          "en": "LOBPCG is implemented by SciPy, not authored here. This example covers a small 1D string; it does not expose unreturned internal histories or guarantee general clustered-spectrum or performance behavior.",
          "ja": "LOBPCG本体はSciPyで自作ではなく、小さい1D弦のみ。未返却のライブラリ内部反復保存や一般のcluster/性能保証はしません。"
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
          "en": "Generalized eigenpairs with SciPy LOBPCG",
          "ja": "SciPy LOBPCGによる一般化固有値比較"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/linear-algebra-steps/#lobpcg",
          "ja": "/numerical-methods-atlas/ja/read/linear-algebra-steps/#lobpcg"
        },
        "references": [
          {
            "label": "SciPy 1.14.1 LOBPCG API",
            "scope": "Selected discussion of SPD B, LinearOperator, preconditioner M, histories, the 5k > n fallback and the rod example was read. This is an actual library comparison; the full Knyazev 2001 paper was not newly read.",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.sparse.linalg.lobpcg.html"
          },
          {
            "label": "SciPy 1.14.1 LOBPCG source",
            "scope": "Selected adapter and initial B-orthonormalization exception handling was read. The component binds the hash of the actual installed source.",
            "url": "https://raw.githubusercontent.com/scipy/scipy/v1.14.1/scipy/sparse/linalg/_eigen/lobpcg/lobpcg.py"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Actual SciPy 1.14.1 LOBPCG computes the lowest three consistent-mass P1 string modes, compared with an original M-inner-product Krylov method, generalized LAPACK and closed discrete spectra.",
          "ja": "整合質量P1弦の最低3モードを実SciPy1.14.1 LOBPCGで解き、自作M内積Krylov・一般化LAPACK・独立離散スペクトルと比較します。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "A small 1D string only. If SciPy raises before returning, inputs are retained; unreturned internal iterates are not claimed to be saved. The 35 component checks do not replace the four full scientific cases.",
                "ja": "小規模1D弦のみ。SciPyが返す前の例外では入力を保存し、未返却の内部反復を保存したとはしません。 成分資格35判定は4科学例の合格を代用せず、元SciPy内部の未返却反復は保存済みとしません。"
              }
            ],
            "release": {
              "case_ids": [
                "fem-mass-eigen"
              ],
              "edition": "2026-11-24-r3",
              "group": "linear-algebra-spectral"
            },
            "scope": {
              "en": "Additional fixed examples: Consistent-mass FEM string eigenpairs. See each release for assumptions and checked scope.",
              "ja": "追加固定例：整合質量FEM弦の一般化固有値。条件と検証範囲は各配布版で確認してください。"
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
        "pointer": "/methods/155",
        "record_sha256": "cb314c2c8673e6bc91bc5a23832d2659aa58bef261c702165c7a4578d44e2502",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/linear-algebra-steps/#lobpcg",
      "ja": "/numerical-methods-atlas/ja/read/linear-algebra-steps/#lobpcg"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Actual SciPy 1.14.1 LOBPCG computes the lowest three consistent-mass P1 string modes, compared with an original M-inner-product Krylov method, generalized LAPACK and closed discrete spectra. LOBPCG is implemented by SciPy, not authored here. This example covers a small 1D string; it does not expose unreturned internal histories or guarantee general clustered-spectrum or performance behavior.",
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
      "title": "Generalized eigenpairs with SciPy LOBPCG",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-lobpcg"
    },
    "coverage": "Resource metadata for method lobpcg. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_lobpcg.md",
        "id": {
          "type": "local",
          "value": "nma-method-lobpcg-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Actual SciPy 1.14.1 LOBPCG computes the lowest three consistent-mass P1 string modes, compared with an original M-inner-product Krylov method, generalized LAPACK and closed discrete spectra. LOBPCG is implemented by SciPy, not authored here. This example covers a small 1D string; it does not expose unreturned internal histories or guarantee general clustered-spectrum or performance behavior.",
        "keywords": [
          "method",
          "lobpcg",
          "SciPy LOBPCGによる一般化固有値比較",
          "Generalized eigenpairs with SciPy LOBPCG",
          "局所最適ブロック前処理共役勾配法",
          "Locally Optimal Block Preconditioned Conjugate Gradient",
          "nma-method-lobpcg"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Generalized eigenpairs with SciPy LOBPCG",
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
  "id": "nma-method-lobpcg",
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
    "lobpcg",
    "SciPy LOBPCGによる一般化固有値比較",
    "Generalized eigenpairs with SciPy LOBPCG",
    "局所最適ブロック前処理共役勾配法",
    "Locally Optimal Block Preconditioned Conjugate Gradient",
    "nma-method-lobpcg"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Generalized eigenpairs with SciPy LOBPCG",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-lobpcg",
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

# Generalized eigenpairs with SciPy LOBPCG

Metadata record describing an atlas method resource. Actual SciPy 1.14.1 LOBPCG computes the lowest three consistent-mass P1 string modes, compared with an original M-inner-product Krylov method, generalized LAPACK and closed discrete spectra. LOBPCG is implemented by SciPy, not authored here. This example covers a small 1D string; it does not expose unreturned internal histories or guarantee general clustered-spectrum or performance behavior.

## Identity and scope

- Card ID: nma-method-lobpcg
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/155
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

SciPy LOBPCGによる一般化固有値比較

整合質量P1弦の最低3モードを実SciPy1.14.1 LOBPCGで解き、自作M内積Krylov・一般化LAPACK・独立離散スペクトルと比較します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
