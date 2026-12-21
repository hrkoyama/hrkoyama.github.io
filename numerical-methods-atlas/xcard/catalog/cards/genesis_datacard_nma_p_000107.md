---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Orszag–Tang vortex (CT/GLM/error variants merged)\". Problem family: mhd. Published availability label: saved-output. Related fixed execution: Orszag–Tang: CT, GLM and independent Athena++. Related fixed execution: Orszag–Tang: matched CT/GLM and converged independent references. Related fixed execution: Late Orszag-Tang: independent reference and compression structure. Related execution scope (not a general validation claim): Orszag–Tang: CT, GLM and independent Athena++: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "/atlas/records/0/supplemental_examples/1/name",
      "/atlas/records/0/supplemental_examples/2/name",
      "card:NMA-C-000029#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000107",
      "kind": "problem",
      "legacy_ids": [
        "orszag-tang"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000107/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "571ad3412a36c63018176442d599bf79f19154989d6b391eba259eeea1e87ba6"
            }
          ],
          "label": {
            "en": "Orszag–Tang vortex (CT/GLM/error variants merged)",
            "ja": "Orszag–Tang渦（CT・GLM・発散誤差摂動を統合）"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "orszag-tang",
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
      "en": "Orszag–Tang vortex (CT/GLM/error variants merged)",
      "ja": "Orszag–Tang渦（CT・GLM・発散誤差摂動を統合）"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem orszag-tang. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "mhd",
        "evidence": [
          {
            "json_pointer": "/metrics/orszag_tang_ct",
            "path": "numerical-methods-atlas/assets/validation.json"
          },
          {
            "json_pointer": "/metrics/orszag_tang_glm",
            "path": "numerical-methods-atlas/assets/validation.json"
          },
          {
            "json_pointer": "/movies",
            "path": "numerical-methods-atlas/assets/movies/catalog.json",
            "where": {
              "chapter": "mhd"
            }
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/mhd/results/result.json",
            "where": {
              "id": "ct-glm-independent"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/mhd/results/ct-glm-independent.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/mhd/verification.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/mhd-convergence/results/result.json",
            "where": {
              "id": "ct-glm-ot-convergence"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-ot-convergence.png"
          },
          {
            "json_pointer": "/ot",
            "path": "code/validated-examples/2026-11-22/mhd-convergence/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/mhd-convergence/verification.json"
          }
        ],
        "group": "mhd",
        "id": "orszag-tang",
        "name": {
          "en": "Orszag–Tang vortex (CT/GLM/error variants merged)",
          "ja": "Orszag–Tang渦（CT・GLM・発散誤差摂動を統合）"
        },
        "supplemental_examples": [
          {
            "id": "ct-glm-independent",
            "name": {
              "en": "Orszag–Tang: CT, GLM and independent Athena++",
              "ja": "Orszag–Tang：CT・GLMと独立Athena++比較"
            },
            "url": "/numerical-methods-atlas/validation/ct-glm-independent/"
          },
          {
            "id": "ct-glm-ot-convergence",
            "name": {
              "en": "Orszag–Tang: matched CT/GLM and converged independent references",
              "ja": "Orszag–Tang：条件を揃えたCT・GLMと独立参照の収束"
            },
            "url": "/numerical-methods-atlas/validation/ct-glm-ot-convergence/"
          },
          {
            "id": "postshock-orszag-tang",
            "name": {
              "en": "Late Orszag-Tang: independent reference and compression structure",
              "ja": "後期Orszag–Tang：独立参照と圧縮構造"
            },
            "url": "/numerical-methods-atlas/validation/postshock-orszag-tang/"
          }
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000029",
      "NMA-C-000030",
      "NMA-C-000124"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/24",
        "record_sha256": "66fdbe019cbd067645307c5ca8b72eb25b6a6a238cb68e92dc876027b7875065",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Orszag–Tang vortex (CT/GLM/error variants merged)\". Problem family: mhd. Published availability label: saved-output. Related fixed execution: Orszag–Tang: CT, GLM and independent Athena++. Related fixed execution: Orszag–Tang: matched CT/GLM and converged independent references. Related fixed execution: Late Orszag-Tang: independent reference and compression structure. Related execution scope (not a general validation claim): Orszag–Tang: CT, GLM and independent Athena++: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++.",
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
      "title": "Orszag–Tang vortex (CT/GLM/error variants merged)",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000107"
    },
    "coverage": "Resource metadata for problem orszag-tang. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000107.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000107-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Orszag–Tang vortex (CT/GLM/error variants merged)\". Problem family: mhd. Published availability label: saved-output. Related fixed execution: Orszag–Tang: CT, GLM and independent Athena++. Related fixed execution: Orszag–Tang: matched CT/GLM and converged independent references. Related fixed execution: Late Orszag-Tang: independent reference and compression structure. Related execution scope (not a general validation claim): Orszag–Tang: CT, GLM and independent Athena++: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++.",
        "keywords": [
          "problem",
          "orszag-tang",
          "Orszag–Tang渦（CT・GLM・発散誤差摂動を統合）",
          "Orszag–Tang vortex (CT/GLM/error variants merged)",
          "NMA-P-000107"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Orszag–Tang vortex (CT/GLM/error variants merged)",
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
  "id": "NMA-P-000107",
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
    "orszag-tang",
    "Orszag–Tang渦（CT・GLM・発散誤差摂動を統合）",
    "Orszag–Tang vortex (CT/GLM/error variants merged)",
    "NMA-P-000107"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Orszag–Tang vortex (CT/GLM/error variants merged)",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000107",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000029",
      "target_label": "Orszag–Tang: CT, GLM and independent Athena++",
      "type": "references"
    },
    {
      "target": "NMA-C-000030",
      "target_label": "Orszag–Tang: matched CT/GLM and converged independent references",
      "type": "references"
    },
    {
      "target": "NMA-C-000124",
      "target_label": "Late Orszag-Tang: independent reference and compression structure",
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

# Orszag–Tang vortex (CT/GLM/error variants merged)

NaN metadata entry for the problem "Orszag–Tang vortex (CT/GLM/error variants merged)". Problem family: mhd. Published availability label: saved-output. Related fixed execution: Orszag–Tang: CT, GLM and independent Athena++. Related fixed execution: Orszag–Tang: matched CT/GLM and converged independent references. Related fixed execution: Late Orszag-Tang: independent reference and compression structure. Related execution scope (not a general validation claim): Orszag–Tang: CT, GLM and independent Athena++: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++.

## Identity and scope

- Card ID: NMA-P-000107
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/24
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Orszag–Tang渦（CT・GLM・発散誤差摂動を統合）



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000029 — Orszag–Tang: CT, GLM and independent Athena++
- NMA-C-000030 — Orszag–Tang: matched CT/GLM and converged independent references
- NMA-C-000124 — Late Orszag-Tang: independent reference and compression structure
