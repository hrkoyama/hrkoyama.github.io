---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
      "ja": "固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "projected-canonical-model",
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
      "en": "Canonical momentum under fixed linear constraints",
      "ja": "固定線形拘束の正準運動量"
    },
    "original_metadata_description": {
      "en": "These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
      "ja": "固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
    },
    "records": [
      {
        "chapter": "validation-thermostat-constraint-controls",
        "coverage_scope": "Fixed educational case only; original study goals and numerical reference limits remain visible.",
        "execution_scope": {
          "en": "Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas.",
          "ja": "質量1/2/3の1D3粒子と1つの共通調和ポテンシャル。拘束なし・COM・COM＋相対・冗長行を含む同じ拘束でf=3/2/1/1、各1,024レプリカを用います。"
        },
        "formula": [
          "Cq=0,\\quad CM^{-1}p=0,\\quad f=3-\\mathrm{rank}(C)",
          "\\mathrm{Cov}(p)=T(M-C^T(CM^{-1}C^T)^+C)"
        ],
        "group": "physical",
        "id": "projected-canonical-model",
        "name": {
          "en": "Canonical momentum under fixed linear constraints",
          "ja": "固定線形拘束の正準運動量"
        },
        "note": {
          "en": "These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
          "ja": "固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
        },
        "status": "local-example",
        "supplemental_examples": [
          "projected-canonical-dof"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000125"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/91",
        "record_sha256": "e2952e7f7df162cb5928120d8a79d329fbba0d7bd4e777e234b3b5f01376c3de",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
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
      "title": "Canonical momentum under fixed linear constraints",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-projected-canonical-model"
    },
    "coverage": "Resource metadata for equation projected-canonical-model. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_projected_canonical_model.md",
        "id": {
          "type": "local",
          "value": "nma-equation-projected-canonical-model-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
        "keywords": [
          "equation",
          "projected-canonical-model",
          "固定線形拘束の正準運動量",
          "Canonical momentum under fixed linear constraints",
          "nma-equation-projected-canonical-model"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Canonical momentum under fixed linear constraints",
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
  "id": "nma-equation-projected-canonical-model",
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
    "projected-canonical-model",
    "固定線形拘束の正準運動量",
    "Canonical momentum under fixed linear constraints",
    "nma-equation-projected-canonical-model"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Canonical momentum under fixed linear constraints",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-projected-canonical-model",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000125",
      "target_label": "Constraints,centre-of-mass removal and canonical statistics",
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

# Canonical momentum under fixed linear constraints

Metadata record describing an atlas equation resource. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.

## Identity and scope

- Card ID: nma-equation-projected-canonical-model
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/91
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

固定線形拘束の正準運動量

固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000125 — Constraints,centre-of-mass removal and canonical statistics
