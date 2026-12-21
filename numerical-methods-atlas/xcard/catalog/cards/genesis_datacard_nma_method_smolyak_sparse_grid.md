---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Compare nested Clenshaw–Curtis differences and tensor rules on fixed integrals in two to four variables. Low sparse levels can miss interactions. No general high-dimensional optimality or ranking against MC/QMC is claimed.",
      "ja": "2〜4変数の固定積分で入れ子Clenshaw–Curtis差分とテンソル積を比べます。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "smolyak-sparse-grid",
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
      "en": "Smolyak sparse-grid quadrature",
      "ja": "Smolyak疎格子求積"
    },
    "original_metadata_description": {
      "en": "Compare nested Clenshaw–Curtis differences and tensor rules on fixed integrals in two to four variables.",
      "ja": "2〜4変数の固定積分で入れ子Clenshaw–Curtis差分とテンソル積を比べます。"
    },
    "records": [
      {
        "aliases": [
          "Smolyak疎格子求積",
          "Smolyak sparse-grid quadrature"
        ],
        "assumptions": [
          "Only the release-specific fixed inputs are qualified."
        ],
        "assumptions_ja": [
          "配布版で固定した入力だけを検証します。"
        ],
        "boundary_conditions": "The fixed integration domain or interpolation endpoints are stated in each case.",
        "boundary_conditions_ja": "固定の積分領域・補間端点を各例に明示します。",
        "code_mapping_scope": "Compare nested Clenshaw–Curtis differences and tensor rules on fixed integrals in two to four variables.",
        "code_mapping_scope_ja": "2〜4変数の固定積分で入れ子Clenshaw–Curtis差分とテンソル積を比べます。",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "tensor-smolyak-dimensions"
          ],
          "edition": "2026-11-25",
          "group": "quadrature-controls"
        },
        "depth_scope": {
          "en": "Compare nested Clenshaw–Curtis differences and tensor rules on fixed integrals in two to four variables.",
          "ja": "2〜4変数の固定積分で入れ子Clenshaw–Curtis差分とテンソル積を比べます。"
        },
        "group": {
          "en": "Approximation & quadrature",
          "id": "approximation",
          "ja": "近似・変換・数値積分"
        },
        "id": "smolyak-sparse-grid",
        "limitations": {
          "en": "Low sparse levels can miss interactions. No general high-dimensional optimality or ranking against MC/QMC is claimed.",
          "ja": "小レベルの相互作用項は未解像となり得ます。一般の高次元最適性やMC/QMC順位は主張しません。"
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
          "en": "Smolyak sparse-grid quadrature",
          "ja": "Smolyak疎格子求積"
        },
        "next_deliverable": {
          "en": "Preserve this fixed scope; qualify extensions with separate inputs, references and criteria.",
          "ja": "既存の固定範囲を保ち、拡張は別の入力・参照・基準で確認する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#smolyak-sparse-grid",
          "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#smolyak-sparse-grid"
        },
        "references": [
          {
            "label": "Fast Construction of the Fejer and Clenshaw-Curtis Quadrature Rules",
            "scope": "Selected cover/introduction/sec2 extracted equations2.1–2.6; not the entire DFT proof or performance study. This report supports the Clenshaw-Curtis rule only. The Smolyak Delta/combination assembly is independently derived here; the Smolyak1963 and Gerstner-Griebel1998 original bodies remain unread.",
            "url": "https://www.sam.math.ethz.ch/sam_reports/reports_final/reports2008/2008-07.pdf",
            "verification": {
              "checked_on": "2026-11-25",
              "level": "selected-primary-body-text"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Compare nested Clenshaw–Curtis differences and tensor rules on fixed integrals in two to four variables.",
          "ja": "2〜4変数の固定積分で入れ子Clenshaw–Curtis差分とテンソル積を比べます。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "No general error monotonicity, positive-weight or cost-superiority claim; these are integration coordinates, not a physical PDE space.",
                "ja": "一般の誤差単調性、常時正重み、疎格子の費用優位は主張しません。物理PDEの空間ではありません。"
              }
            ],
            "release": {
              "case_ids": [
                "tensor-smolyak-dimensions"
              ],
              "edition": "2026-11-25",
              "group": "quadrature-controls"
            },
            "scope": {
              "en": "Fixed educational executions: Tensor and Smolyak controls in two to four dimensions.",
              "ja": "固定した教育用実行例：2〜4次元テンソル・Smolyak対照。"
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
        "pointer": "/methods/165",
        "record_sha256": "b5c0fe6ac8bb68f0493e720eac825c4a6fd48dd533beb7590e10205ce589dae8",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#smolyak-sparse-grid",
      "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#smolyak-sparse-grid"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Compare nested Clenshaw–Curtis differences and tensor rules on fixed integrals in two to four variables. Low sparse levels can miss interactions. No general high-dimensional optimality or ranking against MC/QMC is claimed.",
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
      "title": "Smolyak sparse-grid quadrature",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-smolyak-sparse-grid"
    },
    "coverage": "Resource metadata for method smolyak-sparse-grid. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_smolyak_sparse_grid.md",
        "id": {
          "type": "local",
          "value": "nma-method-smolyak-sparse-grid-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Compare nested Clenshaw–Curtis differences and tensor rules on fixed integrals in two to four variables. Low sparse levels can miss interactions. No general high-dimensional optimality or ranking against MC/QMC is claimed.",
        "keywords": [
          "method",
          "smolyak-sparse-grid",
          "Smolyak疎格子求積",
          "Smolyak sparse-grid quadrature",
          "nma-method-smolyak-sparse-grid"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Smolyak sparse-grid quadrature",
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
  "id": "nma-method-smolyak-sparse-grid",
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
    "smolyak-sparse-grid",
    "Smolyak疎格子求積",
    "Smolyak sparse-grid quadrature",
    "nma-method-smolyak-sparse-grid"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Smolyak sparse-grid quadrature",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-smolyak-sparse-grid",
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

# Smolyak sparse-grid quadrature

Metadata record describing an atlas method resource. Compare nested Clenshaw–Curtis differences and tensor rules on fixed integrals in two to four variables. Low sparse levels can miss interactions. No general high-dimensional optimality or ranking against MC/QMC is claimed.

## Identity and scope

- Card ID: nma-method-smolyak-sparse-grid
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/165
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Smolyak疎格子求積

2〜4変数の固定積分で入れ子Clenshaw–Curtis差分とテンソル積を比べます。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
