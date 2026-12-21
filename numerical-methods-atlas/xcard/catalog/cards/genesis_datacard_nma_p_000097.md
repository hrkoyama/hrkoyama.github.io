---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"15-degree wedge shock (Mach variants merged)\". Problem family: fluid. Reading chapter: nasa-2d. Published availability label: saved-output."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000097",
      "kind": "problem",
      "legacy_ids": [
        "nasa-wedge"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000097/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "2f4d6f10b9eec687a9067e579a22bf328ba9ef429218fdfee9568bad2763056b"
            }
          ],
          "label": {
            "en": "15-degree wedge shock (Mach variants merged)",
            "ja": "15度楔の斜め衝撃波（Mach数の違いを統合）"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "nasa-wedge",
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
      "en": "15-degree wedge shock (Mach variants merged)",
      "ja": "15度楔の斜め衝撃波（Mach数の違いを統合）"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem nasa-wedge. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "nasa-2d",
        "evidence": [
          {
            "json_pointer": "/wedges",
            "path": "numerical-methods-atlas/assets/shock-gallery.json"
          },
          {
            "json_pointer": "/cases",
            "path": "numerical-methods-atlas/assets/comparisons/euler-comparison.json",
            "where": {
              "kind": "wedge"
            }
          }
        ],
        "group": "fluid",
        "id": "nasa-wedge",
        "name": {
          "en": "15-degree wedge shock (Mach variants merged)",
          "ja": "15度楔の斜め衝撃波（Mach数の違いを統合）"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/18",
        "record_sha256": "7df86cd6e4ecc1d1bcd61f1b8e3b31d73c4be64f586a78be6e6fb96764199d36",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"15-degree wedge shock (Mach variants merged)\". Problem family: fluid. Reading chapter: nasa-2d. Published availability label: saved-output.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "15-degree wedge shock (Mach variants merged)",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000097"
    },
    "coverage": "Resource metadata for problem nasa-wedge. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000097.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000097-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"15-degree wedge shock (Mach variants merged)\". Problem family: fluid. Reading chapter: nasa-2d. Published availability label: saved-output.",
        "keywords": [
          "problem",
          "nasa-wedge",
          "15度楔の斜め衝撃波（Mach数の違いを統合）",
          "15-degree wedge shock (Mach variants merged)",
          "NMA-P-000097"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "15-degree wedge shock (Mach variants merged)",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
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
  "id": "NMA-P-000097",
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
    "problem",
    "nasa-wedge",
    "15度楔の斜め衝撃波（Mach数の違いを統合）",
    "15-degree wedge shock (Mach variants merged)",
    "NMA-P-000097"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "15-degree wedge shock (Mach variants merged)",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000097",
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

# 15-degree wedge shock (Mach variants merged)

NaN metadata entry for the problem "15-degree wedge shock (Mach variants merged)". Problem family: fluid. Reading chapter: nasa-2d. Published availability label: saved-output.

## Identity and scope

- Card ID: NMA-P-000097
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/18
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

15度楔の斜め衝撃波（Mach数の違いを統合）



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
