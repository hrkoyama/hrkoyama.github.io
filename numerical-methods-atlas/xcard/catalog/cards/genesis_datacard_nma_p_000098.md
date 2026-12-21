---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Neutral periodic charges: Ewald and smooth PME\". Problem family: gravity. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: Neutral-cell Ewald sums and an independent theta integral. Related fixed execution: Mesh/order convergence of B-spline smooth PME. Related fixed execution: Ewald: asymmetric-cell energies and forces versus independent theta integration. Related fixed execution: SPME: mesh, interpolation order, mesh phase and conservation. Related execution scope (not a general validation claim): Neutral-cell Ewald sums and an independent theta integral: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "/atlas/records/0/supplemental_examples/1/name",
      "/atlas/records/0/supplemental_examples/2/name",
      "/atlas/records/0/supplemental_examples/3/name",
      "card:NMA-C-000045#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000098",
      "kind": "problem",
      "legacy_ids": [
        "neutral-periodic-charges"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000098/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "75affd1a1f23a853747c8ead19102e1f7f8eaa2a44dbc4fb92fad0a99c2db085"
            }
          ],
          "label": {
            "en": "Neutral periodic charges: Ewald and smooth PME",
            "ja": "中性周期点電荷：Ewald・smooth PME"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "neutral-periodic-charges",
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
      "en": "Neutral periodic charges: Ewald and smooth PME",
      "ja": "中性周期点電荷：Ewald・smooth PME"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem neutral-periodic-charges. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-particles",
        "code_base": "/code/validated-examples/2026-11-22/particles/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/particles/results/result.json",
            "where": {
              "id": "ewald"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particles/results/ewald.png"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/particles/results/result.json",
            "where": {
              "id": "spme"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particles/results/spme.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/particles/verification.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/result.json",
            "where": {
              "id": "ewald-convergence"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/ewald-convergence.png"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/result.json",
            "where": {
              "id": "spme-convergence"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/spme-convergence.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/particle-transport/verification.json"
          }
        ],
        "group": "gravity",
        "id": "neutral-periodic-charges",
        "name": {
          "en": "Neutral periodic charges: Ewald and smooth PME",
          "ja": "中性周期点電荷：Ewald・smooth PME"
        },
        "reading_section": "ewald",
        "supplemental_examples": [
          {
            "id": "ewald",
            "name": {
              "en": "Neutral-cell Ewald sums and an independent theta integral",
              "ja": "中性周期セルのEwald和と独立theta積分"
            },
            "url": "/numerical-methods-atlas/validation/ewald/"
          },
          {
            "id": "spme",
            "name": {
              "en": "Mesh/order convergence of B-spline smooth PME",
              "ja": "Bスプラインsmooth PMEの格子・次数収束"
            },
            "url": "/numerical-methods-atlas/validation/spme/"
          },
          {
            "id": "ewald-convergence",
            "name": {
              "en": "Ewald: asymmetric-cell energies and forces versus independent theta integration",
              "ja": "Ewald：非対称周期セルのエネルギー・力と独立theta積分"
            },
            "url": "/numerical-methods-atlas/validation/ewald-convergence/"
          },
          {
            "id": "spme-convergence",
            "name": {
              "en": "SPME: mesh, interpolation order, mesh phase and conservation",
              "ja": "SPME：格子・補間次数・格子位相と保存則"
            },
            "url": "/numerical-methods-atlas/validation/spme-convergence/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/particles/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000045",
      "NMA-C-000046",
      "NMA-C-000159",
      "NMA-C-000160"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/75",
        "record_sha256": "05b6d55e8b1349b99daf5273b7a1589430c94c0d2d84175289c47791e5f60d89",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Neutral periodic charges: Ewald and smooth PME\". Problem family: gravity. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: Neutral-cell Ewald sums and an independent theta integral. Related fixed execution: Mesh/order convergence of B-spline smooth PME. Related fixed execution: Ewald: asymmetric-cell energies and forces versus independent theta integration. Related fixed execution: SPME: mesh, interpolation order, mesh phase and conservation. Related execution scope (not a general validation claim): Neutral-cell Ewald sums and an independent theta integral: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs.",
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
      "title": "Neutral periodic charges: Ewald and smooth PME",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000098"
    },
    "coverage": "Resource metadata for problem neutral-periodic-charges. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000098.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000098-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Neutral periodic charges: Ewald and smooth PME\". Problem family: gravity. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: Neutral-cell Ewald sums and an independent theta integral. Related fixed execution: Mesh/order convergence of B-spline smooth PME. Related fixed execution: Ewald: asymmetric-cell energies and forces versus independent theta integration. Related fixed execution: SPME: mesh, interpolation order, mesh phase and conservation. Related execution scope (not a general validation claim): Neutral-cell Ewald sums and an independent theta integral: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs.",
        "keywords": [
          "problem",
          "neutral-periodic-charges",
          "中性周期点電荷：Ewald・smooth PME",
          "Neutral periodic charges: Ewald and smooth PME",
          "NMA-P-000098"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Neutral periodic charges: Ewald and smooth PME",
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
  "id": "NMA-P-000098",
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
    "neutral-periodic-charges",
    "中性周期点電荷：Ewald・smooth PME",
    "Neutral periodic charges: Ewald and smooth PME",
    "NMA-P-000098"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Neutral periodic charges: Ewald and smooth PME",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000098",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000045",
      "target_label": "Neutral-cell Ewald sums and an independent theta integral",
      "type": "references"
    },
    {
      "target": "NMA-C-000046",
      "target_label": "Ewald: asymmetric-cell energies and forces versus independent theta integration",
      "type": "references"
    },
    {
      "target": "NMA-C-000159",
      "target_label": "Mesh/order convergence of B-spline smooth PME",
      "type": "references"
    },
    {
      "target": "NMA-C-000160",
      "target_label": "SPME: mesh, interpolation order, mesh phase and conservation",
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

# Neutral periodic charges: Ewald and smooth PME

NaN metadata entry for the problem "Neutral periodic charges: Ewald and smooth PME". Problem family: gravity. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: Neutral-cell Ewald sums and an independent theta integral. Related fixed execution: Mesh/order convergence of B-spline smooth PME. Related fixed execution: Ewald: asymmetric-cell energies and forces versus independent theta integration. Related fixed execution: SPME: mesh, interpolation order, mesh phase and conservation. Related execution scope (not a general validation claim): Neutral-cell Ewald sums and an independent theta integral: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs.

## Identity and scope

- Card ID: NMA-P-000098
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/75
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

中性周期点電荷：Ewald・smooth PME



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000045 — Neutral-cell Ewald sums and an independent theta integral
- NMA-C-000046 — Ewald: asymmetric-cell energies and forces versus independent theta integration
- NMA-C-000159 — Mesh/order convergence of B-spline smooth PME
- NMA-C-000160 — SPME: mesh, interpolation order, mesh phase and conservation
