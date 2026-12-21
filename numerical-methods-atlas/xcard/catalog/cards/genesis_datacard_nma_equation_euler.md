---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries.",
      "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "euler",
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
      "en": "Compressible Euler equations",
      "ja": "圧縮性Euler方程式"
    },
    "original_metadata_description": {
      "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries.",
      "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。"
    },
    "records": [
      {
        "chapter": "benchmarks",
        "coverage_scope": "",
        "formula": [
          "\\partial_tU+\\partial_xF(U)=0",
          "U=(\\rho,\\rho u,E)^{\\mathsf T}",
          "F=(\\rho u,\\rho u^2+p,u(E+p))^{\\mathsf T}"
        ],
        "group": "physical",
        "id": "euler",
        "name": {
          "en": "Compressible Euler equations",
          "ja": "圧縮性Euler方程式"
        },
        "note": {
          "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries.",
          "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。"
        },
        "status": "local-example",
        "supplemental_examples": [
          "saltzman-ale-piston",
          "gsph-sod",
          "sph-pressure-acoustics"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000065",
      "NMA-C-000143",
      "NMA-C-000156"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/5",
        "record_sha256": "06ed0d5c5d589a421bbcdd2f41c8c95928bbb1e1a2469f79cd0c6289bc698ead",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Compressible Euler equations",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-euler"
    },
    "coverage": "Resource metadata for equation euler. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_euler.md",
        "id": {
          "type": "local",
          "value": "nma-equation-euler-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries.",
        "keywords": [
          "equation",
          "euler",
          "圧縮性Euler方程式",
          "Compressible Euler equations",
          "nma-equation-euler"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Compressible Euler equations",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-equations.json"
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
  "id": "nma-equation-euler",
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
    "equation",
    "euler",
    "圧縮性Euler方程式",
    "Compressible Euler equations",
    "nma-equation-euler"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Compressible Euler equations",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-euler",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000065",
      "target_label": "Sod-type particle shock tube with Gaussian-convolution GSPH",
      "type": "references"
    },
    {
      "target": "NMA-C-000143",
      "target_label": "Saltzman-type skew-grid piston: 2D Euler and ALE",
      "type": "references"
    },
    {
      "target": "NMA-C-000156",
      "target_label": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
      "type": "references"
    }
  ],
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

# Compressible Euler equations

Metadata record describing an atlas equation resource. The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries.

## Identity and scope

- Card ID: nma-equation-euler
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/5
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

圧縮性Euler方程式

1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000065 — Sod-type particle shock tube with Gaussian-convolution GSPH
- NMA-C-000143 — Saltzman-type skew-grid piston: 2D Euler and ALE
- NMA-C-000156 — Uniform pressure and acoustics: particle-layout effects in SPH/GSPH
