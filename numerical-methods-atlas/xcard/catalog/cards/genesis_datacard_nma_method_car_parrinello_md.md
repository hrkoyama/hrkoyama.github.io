---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Assign fictitious inertia to orbitals and propagate an orthonormality-constrained extended system with the nuclei. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
      "ja": "電子軌道に仮想質量を与え、直交制約付きの拡張系で核と同時に進める。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "car-parrinello-md",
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
      "en": "Car–Parrinello molecular dynamics / CPMD",
      "ja": "カー–パリネロ法（CPMD）"
    },
    "original_metadata_description": {
      "en": "Assign fictitious inertia to orbitals and propagate an orthonormality-constrained extended system with the nuclei.",
      "ja": "電子軌道に仮想質量を与え、直交制約付きの拡張系で核と同時に進める。"
    },
    "records": [
      {
        "aliases": [
          "CPMD",
          "Car Parrinello",
          "Car–Parrinello",
          "Car Parrinello MD",
          "カー・パリネロ法",
          "カーパリネロ法",
          "第一原理分子動力学"
        ],
        "assumptions": [
          "Classical nuclei and a selected adiabatic electronic ground-state model; no verified MD implementation.",
          "Displayed extended-Lagrangian formulas assume fixed cell and fixed occupations.",
          "Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units."
        ],
        "assumptions_ja": [
          "核は古典力学、電子は選択した断熱的基底状態モデル。MDの実装・検証は未実施。",
          "表示する拡張ラグランジアンは固定セル・固定占有を仮定。",
          "無次元の核座標と規格化した1電子角。3固定刻み、2架空質量、1固定seedのOU熱浴です。 自作模型の無次元単位。Q,時間,電子角,温度を固定し、M=20、架空角質量μ=.04/.01。cp.xのemass規約とは別です。"
        ],
        "boundary_conditions": "The fixed case-specific conditions only; no general materials or long-MD validation.",
        "boundary_conditions_ja": "各固定例の条件に限定し、一般物質・長時間MDを検証しません。",
        "caution": {
          "en": "Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
          "ja": "長時間第一原理NVE、一般の多軌道直交制約・SCF誤差、電子/核の一般熱浴、正準平衡・断熱分離・エルゴード性、実物質は未検証。"
        },
        "code_modules": [],
        "depth_previous_status": "reading-only",
        "depth_release": {
          "case_ids": [
            "two-state-bo-cp-ou"
          ],
          "edition": "2026-11-25",
          "group": "quantum-small"
        },
        "depth_scope": {
          "en": "Restricted fixed examples: A two-state BO / CP-type model with a short nuclear thermostat coupling. Saved-reference audits are not new electronic calculations.",
          "ja": "固定した小規模例に限定：2準位模型のBO/CP型連成と短い核熱浴。保存参照監査は新しい電子計算ではありません。"
        },
        "group": {
          "en": "Electronic structure & quantum chemistry",
          "id": "quantum",
          "ja": "電子状態・量子化学"
        },
        "id": "car-parrinello-md",
        "limitations": {
          "en": "Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
          "ja": "長時間第一原理NVE、一般の多軌道直交制約・SCF誤差、電子/核の一般熱浴、正準平衡・断熱分離・エルゴード性、実物質は未検証。"
        },
        "metadata_review": {
          "level": "Release-specific small educational examples; inspect the versioned source and independent-extraction evidence. Broad method scope remains limited.",
          "on": "2026-11-25",
          "prior_reading_metadata": {
            "level": "Primary publisher metadata and selected Car–Parrinello equations reviewed; explanatory reading only, no force or trajectory validation.",
            "on": "2026-11-22"
          }
        },
        "name": {
          "en": "Car–Parrinello molecular dynamics / CPMD",
          "ja": "カー–パリネロ法（CPMD）"
        },
        "next_deliverable": {
          "en": "Maintain these fixed educational examples; broader extensions require a separately specified need.",
          "ja": "固定した教育用例を保持し、一般範囲への拡張は必要性が改めて指定された場合に別途扱う。"
        },
        "origin": "curated-quantum-reading",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/electronic-structure-steps/#car-parrinello-md",
          "ja": "/numerical-methods-atlas/ja/read/electronic-structure-steps/#car-parrinello-md"
        },
        "references": [
          {
            "id": "car-parrinello1985",
            "kind": "primary-paper",
            "label": "R. Car and M. Parrinello (1985), Unified Approach for Molecular Dynamics and Density-Functional Theory",
            "scope": "Publisher bibliography/abstract and original equations (3)–(5) and discussion of fictitious electronic motion near the BO surface consulted. The paper’s silicon dynamics have not been numerically reproduced.",
            "url": "https://doi.org/10.1103/PhysRevLett.55.2471"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Assign fictitious inertia to orbitals and propagate an orthonormality-constrained extended system with the nuclei.",
          "ja": "電子軌道に仮想質量を与え、直交制約付きの拡張系で核と同時に進める。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Long first-principles NVE and general electronic/nuclear thermostat equilibration remain deferred. No material prediction, multi-orbital CPMD or canonical/ergodic sampling certificate.",
                "ja": "短い自作教育模型です。第一原理・長いNVE・一般CPMD・正準平衡・エルゴード性の成功は主張しません。"
              }
            ],
            "release": {
              "case_ids": [
                "two-state-bo-cp-ou"
              ],
              "edition": "2026-11-25",
              "group": "quantum-small"
            },
            "scope": {
              "en": "Restricted fixed examples: A two-state BO / CP-type model with a short nuclear thermostat coupling. Saved-reference audits are not new electronic calculations.",
              "ja": "固定した小規模例に限定：2準位模型のBO/CP型連成と短い核熱浴。保存参照監査は新しい電子計算ではありません。"
            }
          }
        ],
        "test_files": [],
        "units": "Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units.",
        "units_ja": "自作模型の無次元単位。Q,時間,電子角,温度を固定し、M=20、架空角質量μ=.04/.01。cp.xのemass規約とは別です。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/144",
        "record_sha256": "8b6d31cf06b70d8bd2a4990d7abd495c129f7aea42da3651482ab6703946d4da",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/electronic-structure-steps/#car-parrinello-md",
      "ja": "/numerical-methods-atlas/ja/read/electronic-structure-steps/#car-parrinello-md"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Assign fictitious inertia to orbitals and propagate an orthonormality-constrained extended system with the nuclei. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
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
      "title": "Car–Parrinello molecular dynamics / CPMD",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-car-parrinello-md"
    },
    "coverage": "Resource metadata for method car-parrinello-md. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_car_parrinello_md.md",
        "id": {
          "type": "local",
          "value": "nma-method-car-parrinello-md-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Assign fictitious inertia to orbitals and propagate an orthonormality-constrained extended system with the nuclei. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
        "keywords": [
          "method",
          "car-parrinello-md",
          "カー–パリネロ法（CPMD）",
          "Car–Parrinello molecular dynamics / CPMD",
          "CPMD",
          "Car Parrinello",
          "Car–Parrinello",
          "Car Parrinello MD",
          "カー・パリネロ法",
          "カーパリネロ法",
          "第一原理分子動力学",
          "nma-method-car-parrinello-md"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Car–Parrinello molecular dynamics / CPMD",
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
  "id": "nma-method-car-parrinello-md",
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
    "car-parrinello-md",
    "カー–パリネロ法（CPMD）",
    "Car–Parrinello molecular dynamics / CPMD",
    "CPMD",
    "Car Parrinello",
    "Car–Parrinello",
    "Car Parrinello MD",
    "カー・パリネロ法",
    "カーパリネロ法",
    "第一原理分子動力学",
    "nma-method-car-parrinello-md"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Car–Parrinello molecular dynamics / CPMD",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-car-parrinello-md",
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

# Car–Parrinello molecular dynamics / CPMD

Metadata record describing an atlas method resource. Assign fictitious inertia to orbitals and propagate an orthonormality-constrained extended system with the nuclei. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.

## Identity and scope

- Card ID: nma-method-car-parrinello-md
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/144
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

カー–パリネロ法（CPMD）

電子軌道に仮想質量を与え、直交制約付きの拡張系で核と同時に進める。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
