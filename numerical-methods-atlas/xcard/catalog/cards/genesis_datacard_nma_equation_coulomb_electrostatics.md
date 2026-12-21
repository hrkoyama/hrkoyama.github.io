---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction.",
      "ja": "中性系・Coulomb定数1。真の2周期の参照と、有限真空厚の3周期＋補正を区別します。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "coulomb-electrostatics",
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
      "en": "Coulomb electrostatics with mixed periodic boundaries",
      "ja": "Coulomb静電場と混合周期境界"
    },
    "original_metadata_description": {
      "en": "Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction.",
      "ja": "中性系・Coulomb定数1。真の2周期の参照と、有限真空厚の3周期＋補正を区別します。"
    },
    "records": [
      {
        "chapter": "validation-slab-ewald",
        "formula": [
          "\\phi(\\boldsymbol r)=\\sum_j\\sum_{\\boldsymbol n}^{\\prime}\\frac{q_j}{|\\boldsymbol r-\\boldsymbol r_j+\\boldsymbol L\\boldsymbol n|},\\quad\\boldsymbol F_i=-q_i\\nabla\\phi_i",
          "E_{\\rm YB}=E_{3P}+2\\pi M_z^2/V,\\quad M_z=\\sum_iq_iz_i"
        ],
        "group": "physical",
        "id": "coulomb-electrostatics",
        "name": {
          "en": "Coulomb electrostatics with mixed periodic boundaries",
          "ja": "Coulomb静電場と混合周期境界"
        },
        "note": {
          "en": "Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction.",
          "ja": "中性系・Coulomb定数1。真の2周期の参照と、有限真空厚の3周期＋補正を区別します。"
        },
        "status": "local-example",
        "supplemental_examples": [
          "neutral-slab-yb"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000104"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/57",
        "record_sha256": "33d21b3833c2a8968b9fd233280a3f45794235f2478c219e66a06e289b41f2d0",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction.",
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
      "title": "Coulomb electrostatics with mixed periodic boundaries",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-coulomb-electrostatics"
    },
    "coverage": "Resource metadata for equation coulomb-electrostatics. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_coulomb_electrostatics.md",
        "id": {
          "type": "local",
          "value": "nma-equation-coulomb-electrostatics-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction.",
        "keywords": [
          "equation",
          "coulomb-electrostatics",
          "Coulomb静電場と混合周期境界",
          "Coulomb electrostatics with mixed periodic boundaries",
          "nma-equation-coulomb-electrostatics"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Coulomb electrostatics with mixed periodic boundaries",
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
  "id": "nma-equation-coulomb-electrostatics",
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
    "coulomb-electrostatics",
    "Coulomb静電場と混合周期境界",
    "Coulomb electrostatics with mixed periodic boundaries",
    "nma-equation-coulomb-electrostatics"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Coulomb electrostatics with mixed periodic boundaries",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-coulomb-electrostatics",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000104",
      "target_label": "Neutral rectangular slab: genuine2P reference and YB",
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

# Coulomb electrostatics with mixed periodic boundaries

Metadata record describing an atlas equation resource. Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction.

## Identity and scope

- Card ID: nma-equation-coulomb-electrostatics
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/57
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

Coulomb静電場と混合周期境界

中性系・Coulomb定数1。真の2周期の参照と、有限真空厚の3周期＋補正を区別します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000104 — Neutral rectangular slab: genuine2P reference and YB
