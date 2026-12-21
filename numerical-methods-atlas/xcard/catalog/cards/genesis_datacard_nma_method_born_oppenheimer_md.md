---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Converge the electronic ground state at each nuclear configuration and propagate classical nuclei with its forces. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
      "ja": "核配置ごとに電子基底状態を収束させ、得られた力で核の古典運動を進める。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "born-oppenheimer-md",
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
      "en": "Born–Oppenheimer molecular dynamics / BOMD",
      "ja": "Born–Oppenheimer分子動力学（BOMD）"
    },
    "original_metadata_description": {
      "en": "Converge the electronic ground state at each nuclear configuration and propagate classical nuclei with its forces.",
      "ja": "核配置ごとに電子基底状態を収束させ、得られた力で核の古典運動を進める。"
    },
    "records": [
      {
        "aliases": [
          "BOMD",
          "Born Oppenheimer MD",
          "Born–Oppenheimer MD",
          "ボルンオッペンハイマー法",
          "ボルン–オッペンハイマー法",
          "ボルン・オッペンハイマー分子動力学"
        ],
        "assumptions": [
          "Classical nuclei and a selected adiabatic electronic ground state. A fixed-He₂ force-provider/local-Verlet check exists, while full trajectories remain unvalidated.",
          "The published interface fixes the periodic cell, occupations and electronic model, and reconverges SCF at every visited geometry.",
          "Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units."
        ],
        "assumptions_ja": [
          "核は古典力学、電子は選択した断熱的基底状態。固定He₂の力供給と局所Verlet確認があるが、軌道全体は未検証。",
          "公開接続例は周期セル・占有・電子モデルを固定し、訪れた各核配置でSCFを解き直す。",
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
        "id": "born-oppenheimer-md",
        "limitations": {
          "en": "Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
          "ja": "長時間第一原理NVE、一般の多軌道直交制約・SCF誤差、電子/核の一般熱浴、正準平衡・断熱分離・エルゴード性、実物質は未検証。"
        },
        "metadata_review": {
          "level": "Release-specific small educational examples; inspect the versioned source and independent-extraction evidence. Broad method scope remains limited.",
          "on": "2026-11-25",
          "prior_reading_metadata": {
            "level": "Primary publisher metadata and scoped force-provider evidence reviewed; local interface check available, without validated long-time BOMD trajectories.",
            "on": "2026-11-22"
          }
        },
        "name": {
          "en": "Born–Oppenheimer molecular dynamics / BOMD",
          "ja": "Born–Oppenheimer分子動力学（BOMD）"
        },
        "next_deliverable": {
          "en": "Maintain these fixed educational examples; broader extensions require a separately specified need.",
          "ja": "固定した教育用例を保持し、一般範囲への拡張は必要性が改めて指定された場合に別途扱う。"
        },
        "origin": "curated-quantum-reading",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#born-oppenheimer-md",
          "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#born-oppenheimer-md"
        },
        "references": [
          {
            "id": "born-oppenheimer1927",
            "kind": "primary-paper",
            "label": "M. Born and R. Oppenheimer (1927), Zur Quantentheorie der Molekeln",
            "scope": "Publisher bibliography and DOI checked. Cited for the historical basis of Born–Oppenheimer separation, without claiming a full-text audit or reproduction of a modern MD implementation.",
            "url": "https://doi.org/10.1002/andp.19273892002"
          },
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
          "en": "Converge the electronic ground state at each nuclear configuration and propagate classical nuclei with its forces.",
          "ja": "核配置ごとに電子基底状態を収束させ、得られた力で核の古典運動を進める。"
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
        "pointer": "/methods/143",
        "record_sha256": "c2ee3c7e3e279e41f5094bc40f8ba4471835b7b567e8f88e71cadac2e0c397ba",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#born-oppenheimer-md",
      "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#born-oppenheimer-md"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Converge the electronic ground state at each nuclear configuration and propagate classical nuclei with its forces. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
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
      "title": "Born–Oppenheimer molecular dynamics / BOMD",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-born-oppenheimer-md"
    },
    "coverage": "Resource metadata for method born-oppenheimer-md. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_born_oppenheimer_md.md",
        "id": {
          "type": "local",
          "value": "nma-method-born-oppenheimer-md-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Converge the electronic ground state at each nuclear configuration and propagate classical nuclei with its forces. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
        "keywords": [
          "method",
          "born-oppenheimer-md",
          "Born–Oppenheimer分子動力学（BOMD）",
          "Born–Oppenheimer molecular dynamics / BOMD",
          "BOMD",
          "Born Oppenheimer MD",
          "Born–Oppenheimer MD",
          "ボルンオッペンハイマー法",
          "ボルン–オッペンハイマー法",
          "ボルン・オッペンハイマー分子動力学",
          "nma-method-born-oppenheimer-md"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Born–Oppenheimer molecular dynamics / BOMD",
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
  "id": "nma-method-born-oppenheimer-md",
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
    "born-oppenheimer-md",
    "Born–Oppenheimer分子動力学（BOMD）",
    "Born–Oppenheimer molecular dynamics / BOMD",
    "BOMD",
    "Born Oppenheimer MD",
    "Born–Oppenheimer MD",
    "ボルンオッペンハイマー法",
    "ボルン–オッペンハイマー法",
    "ボルン・オッペンハイマー分子動力学",
    "nma-method-born-oppenheimer-md"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Born–Oppenheimer molecular dynamics / BOMD",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-born-oppenheimer-md",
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

# Born–Oppenheimer molecular dynamics / BOMD

Metadata record describing an atlas method resource. Converge the electronic ground state at each nuclear configuration and propagate classical nuclei with its forces. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.

## Identity and scope

- Card ID: nma-method-born-oppenheimer-md
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/143
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Born–Oppenheimer分子動力学（BOMD）

核配置ごとに電子基底状態を収束させ、得られた力で核の古典運動を進める。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
