---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"2D logarithmic FMM with M2M, M2L and L2L\". Problem family: gravity. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: FMM: direct and analytic references, order and tree depth. Related execution scope (not a general validation claim): 2D logarithmic FMM with M2M, M2L and L2L: Evaluate a free-space log potential with uniform-quadtree multipole and local expansions and compare with direct sums."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000050#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000085",
      "kind": "problem",
      "legacy_ids": [
        "logarithmic-particles"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000085/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "d2ed71fcf78f64dd9785b95844678a0e66abe9b0d6f60ee6a90a072e4d906e34"
            }
          ],
          "label": {
            "en": "2D logarithmic FMM with M2M, M2L and L2L",
            "ja": "2次元対数核のM2M・M2L・L2Lを持つFMM"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "logarithmic-particles",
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
      "en": "2D logarithmic FMM with M2M, M2L and L2L",
      "ja": "2次元対数核のM2M・M2L・L2Lを持つFMM"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem logarithmic-particles. See the original record for evidence and limitations."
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
              "id": "fmm"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particles/results/fmm.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/particles/verification.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/result.json",
            "where": {
              "id": "fmm-convergence"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/fmm-convergence.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/particle-transport/verification.json"
          }
        ],
        "group": "gravity",
        "id": "logarithmic-particles",
        "name": {
          "en": "2D logarithmic FMM with M2M, M2L and L2L",
          "ja": "2次元対数核のM2M・M2L・L2Lを持つFMM"
        },
        "reading_section": "fmm",
        "supplemental_examples": [
          {
            "id": "fmm",
            "name": {
              "en": "2D logarithmic FMM with M2M, M2L and L2L",
              "ja": "2次元対数核のM2M・M2L・L2Lを持つFMM"
            },
            "url": "/numerical-methods-atlas/validation/fmm/"
          },
          {
            "id": "fmm-convergence",
            "name": {
              "en": "FMM: direct and analytic references, order and tree depth",
              "ja": "FMM：直接和・解析配置と展開次数・木の深さ"
            },
            "url": "/numerical-methods-atlas/validation/fmm-convergence/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/particles/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000050",
      "NMA-C-000051"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/76",
        "record_sha256": "52e7381ffcdb9db439aaab24b4b40b1469cc9ee54eb0801aae271e502c72c32d",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"2D logarithmic FMM with M2M, M2L and L2L\". Problem family: gravity. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: FMM: direct and analytic references, order and tree depth. Related execution scope (not a general validation claim): 2D logarithmic FMM with M2M, M2L and L2L: Evaluate a free-space log potential with uniform-quadtree multipole and local expansions and compare with direct sums.",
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
      "title": "2D logarithmic FMM with M2M, M2L and L2L",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000085"
    },
    "coverage": "Resource metadata for problem logarithmic-particles. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000085.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000085-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"2D logarithmic FMM with M2M, M2L and L2L\". Problem family: gravity. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: FMM: direct and analytic references, order and tree depth. Related execution scope (not a general validation claim): 2D logarithmic FMM with M2M, M2L and L2L: Evaluate a free-space log potential with uniform-quadtree multipole and local expansions and compare with direct sums.",
        "keywords": [
          "problem",
          "logarithmic-particles",
          "2次元対数核のM2M・M2L・L2Lを持つFMM",
          "2D logarithmic FMM with M2M, M2L and L2L",
          "NMA-P-000085"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "2D logarithmic FMM with M2M, M2L and L2L",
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
  "id": "NMA-P-000085",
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
    "logarithmic-particles",
    "2次元対数核のM2M・M2L・L2Lを持つFMM",
    "2D logarithmic FMM with M2M, M2L and L2L",
    "NMA-P-000085"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "2D logarithmic FMM with M2M, M2L and L2L",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000085",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000050",
      "target_label": "2D logarithmic FMM with M2M, M2L and L2L",
      "type": "references"
    },
    {
      "target": "NMA-C-000051",
      "target_label": "FMM: direct and analytic references, order and tree depth",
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

# 2D logarithmic FMM with M2M, M2L and L2L

NaN metadata entry for the problem "2D logarithmic FMM with M2M, M2L and L2L". Problem family: gravity. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: FMM: direct and analytic references, order and tree depth. Related execution scope (not a general validation claim): 2D logarithmic FMM with M2M, M2L and L2L: Evaluate a free-space log potential with uniform-quadtree multipole and local expansions and compare with direct sums.

## Identity and scope

- Card ID: NMA-P-000085
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/76
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

2次元対数核のM2M・M2L・L2Lを持つFMM



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000050 — 2D logarithmic FMM with M2M, M2L and L2L
- NMA-C-000051 — FMM: direct and analytic references, order and tree depth
