---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. A deterministic method with a dynamically adjusted heat-bath friction variable. The canonical distribution is invariant, but small systems can fail to explore it ergodically. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.",
      "ja": "熱浴変数により摩擦係数を動的に調整する決定論的手法。正準分布を不変分布に持つが、小自由度系では十分に探索できない場合がある。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "nose-hoover",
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
      "en": "Nosé–Hoover thermostat",
      "ja": "Nosé–Hooverサーモスタット"
    },
    "original_metadata_description": {
      "en": "A deterministic method with a dynamically adjusted heat-bath friction variable. The canonical distribution is invariant, but small systems can fail to explore it ergodically.",
      "ja": "熱浴変数により摩擦係数を動的に調整する決定論的手法。正準分布を不変分布に持つが、小自由度系では十分に探索できない場合がある。"
    },
    "records": [
      {
        "aliases": [
          "のせフーバー",
          "ノセフーバー",
          "ノセ・フーバー",
          "能勢・フーバー",
          "Nose-Hoover"
        ],
        "assumptions": [
          "Fix unit masses,kBT1,frequencies1/1.7 and quartic0/.2. Compare NH1,NHC3,Berendsen and fixed-speed baths at two couplings/two steps with256canonical and128heated replicas."
        ],
        "assumptions_ja": [
          "単位質量,kBT=1、周波数1/1.7、quartic係数0/0.2。NH1/NHC3/Berendsen/速度固定、2結合・2刻み、正準256＋加熱128レプリカを固定します。"
        ],
        "boundary_conditions": "Two-mode initial-value problem without spatial boundaries; fixed canonical/heated ensembles.",
        "boundary_conditions_ja": "空間境界なしの2モード初期値問題。固定seedの正準・加熱アンサンブル。",
        "caution": {
          "en": "Check nonergodicity in systems such as harmonic oscillators and dependence on bath mass or coupling time. Mean temperature is insufficient validation.",
          "ja": "調和振動子などでの非エルゴード性、熱浴質量・結合時間の依存性を確認する。温度の平均値だけを合格条件にしない。"
        },
        "code_modules": [],
        "depth_additional_releases": [],
        "depth_previous_status": "planned",
        "depth_release": {
          "case_ids": [
            "deterministic-thermostat-contrasts"
          ],
          "edition": "2026-11-25",
          "group": "thermostat-constraint-controls"
        },
        "depth_scope": {
          "en": "Compare distributions,fluctuations and correlations as well as mean temperature on the same two-mode systems.",
          "ja": "同じ2モード系で、温度平均に加えて分布・揺らぎ・相関を比べます。"
        },
        "group": {
          "en": "Thermostats and molecular dynamics",
          "id": "thermostats",
          "ja": "温度制御・分子動力学"
        },
        "id": "nose-hoover",
        "limitations": {
          "en": "This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.",
          "ja": "著者作成の分割でありLAMMPS/MKT実装の完全再現ではありません。時刻20は混合・平衡化の証明でなく、平均温度一致だけで正準分布や一般的なエルゴード性を認定しません。"
        },
        "metadata_review": {
          "level": "introductory comparison with primary-reference entry points; full derivation and numerical verification pending",
          "on": "2026-11-21"
        },
        "name": {
          "en": "Nosé–Hoover thermostat",
          "ja": "Nosé–Hooverサーモスタット"
        },
        "next_deliverable": {
          "en": "Maintain the fixed educational case and retain unmet statistical/correlation goals.",
          "ja": "固定教育例を維持し、未達の統計・相関目標はそのまま表示します。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/thermostat-equations/#nose-hoover",
          "ja": "/numerical-methods-atlas/ja/read/thermostat-equations/#nose-hoover"
        },
        "references": [
          {
            "kind": "primary-paper",
            "label": "Hoover (1985), Canonical dynamics: Equilibrium phase-space distributions",
            "scope": "Bibliographic entry and introductory comparison; full derivation and numerical reproduction have not been audited.",
            "url": "https://doi.org/10.1103/PhysRevA.31.1695"
          },
          {
            "kind": "official-documentation",
            "label": "GROMACS: temperature coupling",
            "scope": "Bibliographic entry and introductory comparison; full derivation and numerical reproduction have not been audited.",
            "url": "https://manual.gromacs.org/current/reference-manual/algorithms/molecular-dynamics.html"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "A deterministic method with a dynamically adjusted heat-bath friction variable. The canonical distribution is invariant, but small systems can fail to explore it ergodically.",
          "ja": "熱浴変数により摩擦係数を動的に調整する決定論的手法。正準分布を不変分布に持つが、小自由度系では十分に探索できない場合がある。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.",
                "ja": "著者作成の分割でありLAMMPS/MKT実装の完全再現ではありません。時刻20は混合・平衡化の証明でなく、平均温度一致だけで正準分布や一般的なエルゴード性を認定しません。"
              }
            ],
            "release": {
              "case_ids": [
                "deterministic-thermostat-contrasts"
              ],
              "edition": "2026-11-25",
              "group": "thermostat-constraint-controls"
            },
            "scope": {
              "en": "Compare distributions,fluctuations and correlations as well as mean temperature on the same two-mode systems.",
              "ja": "同じ2モード系で、温度平均に加えて分布・揺らぎ・相関を比べます。"
            }
          }
        ],
        "test_files": [],
        "tier": "basic",
        "units": "Dimensionless, unit masses, kBT=1, frequencies 1/1.7; Q1=2tau², Qj=tau².",
        "units_ja": "無次元、質量1、kBT=1、角振動数1/1.7。Q1=2τ²、Qj=τ²。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/136",
        "record_sha256": "f2c9c955d4ced061f33a7a9c9aa1356d649871069a5d15add0084d6d98aae2bc",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/thermostat-equations/#nose-hoover",
      "ja": "/numerical-methods-atlas/ja/read/thermostat-equations/#nose-hoover"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. A deterministic method with a dynamically adjusted heat-bath friction variable. The canonical distribution is invariant, but small systems can fail to explore it ergodically. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.",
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
      "title": "Nosé–Hoover thermostat",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-nose-hoover"
    },
    "coverage": "Resource metadata for method nose-hoover. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_nose_hoover.md",
        "id": {
          "type": "local",
          "value": "nma-method-nose-hoover-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. A deterministic method with a dynamically adjusted heat-bath friction variable. The canonical distribution is invariant, but small systems can fail to explore it ergodically. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.",
        "keywords": [
          "method",
          "nose-hoover",
          "Nosé–Hooverサーモスタット",
          "Nosé–Hoover thermostat",
          "のせフーバー",
          "ノセフーバー",
          "ノセ・フーバー",
          "能勢・フーバー",
          "Nose-Hoover",
          "nma-method-nose-hoover"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Nosé–Hoover thermostat",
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
  "id": "nma-method-nose-hoover",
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
    "nose-hoover",
    "Nosé–Hooverサーモスタット",
    "Nosé–Hoover thermostat",
    "のせフーバー",
    "ノセフーバー",
    "ノセ・フーバー",
    "能勢・フーバー",
    "Nose-Hoover",
    "nma-method-nose-hoover"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Nosé–Hoover thermostat",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-nose-hoover",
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

# Nosé–Hoover thermostat

Metadata record describing an atlas method resource. A deterministic method with a dynamically adjusted heat-bath friction variable. The canonical distribution is invariant, but small systems can fail to explore it ergodically. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.

## Identity and scope

- Card ID: nma-method-nose-hoover
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/136
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Nosé–Hooverサーモスタット

熱浴変数により摩擦係数を動的に調整する決定論的手法。正準分布を不変分布に持つが、小自由度系では十分に探索できない場合がある。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
