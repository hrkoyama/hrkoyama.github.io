---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Couple heat-bath variables to further heat baths in a chain. This extension addresses sampling problems of a single thermostat. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.",
      "ja": "熱浴変数にも別の熱浴を結合し、鎖状の拡張系を作る。単一熱浴での標本化の問題を改善するための発展形。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "nose-hoover-chains",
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
      "en": "Nosé–Hoover chains",
      "ja": "Nosé–Hoover chain"
    },
    "original_metadata_description": {
      "en": "Couple heat-bath variables to further heat baths in a chain. This extension addresses sampling problems of a single thermostat.",
      "ja": "熱浴変数にも別の熱浴を結合し、鎖状の拡張系を作る。単一熱浴での標本化の問題を改善するための発展形。"
    },
    "records": [
      {
        "aliases": [
          "ノセ・フーバー鎖",
          "NHC",
          "Nose-Hoover chain"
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
          "en": "Chain length, masses and substeps matter. Adding a chain does not universally guarantee ergodicity.",
          "ja": "鎖の長さ、質量、サブステップに依存する。鎖を加えるだけで任意の系のエルゴード性を保証するものではない。"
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
        "id": "nose-hoover-chains",
        "limitations": {
          "en": "This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.",
          "ja": "著者作成の分割でありLAMMPS/MKT実装の完全再現ではありません。時刻20は混合・平衡化の証明でなく、平均温度一致だけで正準分布や一般的なエルゴード性を認定しません。"
        },
        "metadata_review": {
          "level": "introductory comparison with primary-reference entry points; full derivation and numerical verification pending",
          "on": "2026-11-21"
        },
        "name": {
          "en": "Nosé–Hoover chains",
          "ja": "Nosé–Hoover chain"
        },
        "next_deliverable": {
          "en": "Maintain the fixed educational case and retain unmet statistical/correlation goals.",
          "ja": "固定教育例を維持し、未達の統計・相関目標はそのまま表示します。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/thermostat-equations/#nose-hoover-chains",
          "ja": "/numerical-methods-atlas/ja/read/thermostat-equations/#nose-hoover-chains"
        },
        "references": [
          {
            "kind": "primary-paper",
            "label": "Martyna, Klein & Tuckerman (1992), Nosé–Hoover chains: The canonical ensemble via continuous dynamics",
            "scope": "Bibliographic entry and introductory comparison; full derivation and numerical reproduction have not been audited.",
            "url": "https://doi.org/10.1063/1.463940"
          },
          {
            "kind": "official-documentation",
            "label": "LAMMPS: fix nvt / tchain",
            "scope": "Bibliographic entry and introductory comparison; full derivation and numerical reproduction have not been audited.",
            "url": "https://docs.lammps.org/fix_nh.html"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Couple heat-bath variables to further heat baths in a chain. This extension addresses sampling problems of a single thermostat.",
          "ja": "熱浴変数にも別の熱浴を結合し、鎖状の拡張系を作る。単一熱浴での標本化の問題を改善するための発展形。"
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
        "pointer": "/methods/137",
        "record_sha256": "75df50a4ce8812c3b6e16558bc7b792a01d50645c9039cff77307d5ae4a5a1a1",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/thermostat-equations/#nose-hoover-chains",
      "ja": "/numerical-methods-atlas/ja/read/thermostat-equations/#nose-hoover-chains"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Couple heat-bath variables to further heat baths in a chain. This extension addresses sampling problems of a single thermostat. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.",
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
      "title": "Nosé–Hoover chains",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-nose-hoover-chains"
    },
    "coverage": "Resource metadata for method nose-hoover-chains. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_nose_hoover_chains.md",
        "id": {
          "type": "local",
          "value": "nma-method-nose-hoover-chains-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Couple heat-bath variables to further heat baths in a chain. This extension addresses sampling problems of a single thermostat. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.",
        "keywords": [
          "method",
          "nose-hoover-chains",
          "Nosé–Hoover chain",
          "Nosé–Hoover chains",
          "ノセ・フーバー鎖",
          "NHC",
          "Nose-Hoover chain",
          "nma-method-nose-hoover-chains"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Nosé–Hoover chains",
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
  "id": "nma-method-nose-hoover-chains",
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
    "nose-hoover-chains",
    "Nosé–Hoover chain",
    "Nosé–Hoover chains",
    "ノセ・フーバー鎖",
    "NHC",
    "Nose-Hoover chain",
    "nma-method-nose-hoover-chains"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Nosé–Hoover chains",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-nose-hoover-chains",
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

# Nosé–Hoover chains

Metadata record describing an atlas method resource. Couple heat-bath variables to further heat baths in a chain. This extension addresses sampling problems of a single thermostat. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.

## Identity and scope

- Card ID: nma-method-nose-hoover-chains
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/137
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Nosé–Hoover chain

熱浴変数にも別の熱浴を結合し、鎖状の拡張系を作る。単一熱浴での標本化の問題を改善するための発展形。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
