---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Compare a shared fifteen-node G7/K15 difference with actual errors on fixed integrals. An authored finite-interval adaptive worklist uses QUADPACK-origin coefficients. Its estimate is not a certified bound for arbitrary functions.",
      "ja": "15節点を共有するG7/K15差と実誤差を固定積分で比較します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "gauss-kronrod",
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
      "en": "Gauss–Kronrod G7/K15",
      "ja": "Gauss–Kronrod G7/K15"
    },
    "original_metadata_description": {
      "en": "Compare a shared fifteen-node G7/K15 difference with actual errors on fixed integrals.",
      "ja": "15節点を共有するG7/K15差と実誤差を固定積分で比較します。"
    },
    "records": [
      {
        "aliases": [
          "Gauss–Kronrod G7/K15"
        ],
        "assumptions": [
          "Only the release-specific fixed inputs are qualified."
        ],
        "assumptions_ja": [
          "配布版で固定した入力だけを検証します。"
        ],
        "boundary_conditions": "The fixed integration domain or interpolation endpoints are stated in each case.",
        "boundary_conditions_ja": "固定の積分領域・補間端点を各例に明示します。",
        "code_mapping_scope": "Compare a shared fifteen-node G7/K15 difference with actual errors on fixed integrals.",
        "code_mapping_scope_ja": "15節点を共有するG7/K15差と実誤差を固定積分で比較します。",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "gk15-double-exponential"
          ],
          "edition": "2026-11-25",
          "group": "quadrature-controls"
        },
        "depth_scope": {
          "en": "Compare a shared fifteen-node G7/K15 difference with actual errors on fixed integrals.",
          "ja": "15節点を共有するG7/K15差と実誤差を固定積分で比較します。"
        },
        "group": {
          "en": "Approximation & quadrature",
          "id": "approximation",
          "ja": "近似・変換・数値積分"
        },
        "id": "gauss-kronrod",
        "limitations": {
          "en": "An authored finite-interval adaptive worklist uses QUADPACK-origin coefficients. Its estimate is not a certified bound for arbitrary functions.",
          "ja": "自作の有限区間適応ワークリストとQUADPACK由来の係数を使います。推定値は任意関数の認証上界ではありません。"
        },
        "metadata_review": {
          "level": "Release-specific fixed inputs, independent references and original source read scope; canonical source and independently extracted ZIP evidence are required before registration.",
          "on": "2026-11-25",
          "supplemental_review": {
            "level": "Fixed release-specific input/reference/criterion scope; actual canonical source and independently extracted ZIP are bound. Original study targets remain separate from reproduction checks.",
            "on": "2026-11-25"
          }
        },
        "name": {
          "en": "Gauss–Kronrod G7/K15",
          "ja": "Gauss–Kronrod G7/K15"
        },
        "next_deliverable": {
          "en": "Preserve this fixed scope; qualify extensions with separate inputs, references and criteria.",
          "ja": "既存の固定範囲を保ち、拡張は別の入力・参照・基準で確認する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#gauss-kronrod",
          "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#gauss-kronrod"
        },
        "references": [
          {
            "label": "Pinned SciPy1.14.1 bundled dqk15",
            "scope": "Displayed table and nesting/resasc safeguards; coefficients are shared-origin, not independently regenerated.",
            "url": "https://raw.githubusercontent.com/scipy/scipy/v1.14.1/scipy/integrate/quadpack/dqk15.f",
            "verification": {
              "checked_on": "2026-11-25",
              "level": "primary-software-source"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Compare a shared fifteen-node G7/K15 difference with actual errors on fixed integrals.",
          "ja": "15節点を共有するG7/K15差と実誤差を固定積分で比較します。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Half-line exp-sinh and whole-line sinh-sinh are unimplemented; no omitted infinite-grid sum bound is provided.",
                "ja": "半無限exp-sinh/全実線sinh-sinhは未実装。無限台形SUMの省略項のboundは提供しません。"
              }
            ],
            "release": {
              "case_ids": [
                "gk15-double-exponential"
              ],
              "edition": "2026-11-25",
              "group": "quadrature-controls"
            },
            "scope": {
              "en": "Fixed educational executions: G7/K15 and finite-interval tanh-sinh.",
              "ja": "固定した教育用実行例：G7/K15と有限区間tanh-sinh。"
            }
          }
        ],
        "test_files": [],
        "units": "Dimensionless mathematical examples.",
        "units_ja": "無次元の数学的な例です。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/163",
        "record_sha256": "cbc7741239042c6e05e216ff96605726a3164ef1e0d66c22736e3bb635807733",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#gauss-kronrod",
      "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#gauss-kronrod"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Compare a shared fifteen-node G7/K15 difference with actual errors on fixed integrals. An authored finite-interval adaptive worklist uses QUADPACK-origin coefficients. Its estimate is not a certified bound for arbitrary functions.",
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
      "title": "Gauss–Kronrod G7/K15",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-gauss-kronrod"
    },
    "coverage": "Resource metadata for method gauss-kronrod. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_gauss_kronrod.md",
        "id": {
          "type": "local",
          "value": "nma-method-gauss-kronrod-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Compare a shared fifteen-node G7/K15 difference with actual errors on fixed integrals. An authored finite-interval adaptive worklist uses QUADPACK-origin coefficients. Its estimate is not a certified bound for arbitrary functions.",
        "keywords": [
          "method",
          "gauss-kronrod",
          "Gauss–Kronrod G7/K15",
          "nma-method-gauss-kronrod"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Gauss–Kronrod G7/K15",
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
  "id": "nma-method-gauss-kronrod",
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
    "gauss-kronrod",
    "Gauss–Kronrod G7/K15",
    "nma-method-gauss-kronrod"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Gauss–Kronrod G7/K15",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-gauss-kronrod",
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

# Gauss–Kronrod G7/K15

Metadata record describing an atlas method resource. Compare a shared fifteen-node G7/K15 difference with actual errors on fixed integrals. An authored finite-interval adaptive worklist uses QUADPACK-origin coefficients. Its estimate is not a certified bound for arbitrary functions.

## Identity and scope

- Card ID: nma-method-gauss-kronrod
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/163
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Gauss–Kronrod G7/K15

15節点を共有するG7/K15差と実誤差を固定積分で比較します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
