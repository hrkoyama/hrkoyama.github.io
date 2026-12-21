---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Thermostats: temperature control and distributions\". Linked methods: Stochastic velocity rescaling (CSVR). Linked code: CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; Constraints,centre-of-mass removal and canonical statistics; Stochastic velocity rescaling (CSVR) — code and checks. Scope of linked resources: Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "thermostats",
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
      "en": "Thermostats: temperature control and distributions",
      "ja": "サーモスタット：温度制御と分布の比較"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter thermostats. See the original record for evidence and limitations."
    },
    "records": [
      {
        "association_status": "registered",
        "directories": {
          "code": {
            "name": {
              "en": "Code, inputs and validation",
              "ja": "コード・入力・検証"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=ja"
            }
          },
          "equations": {
            "name": {
              "en": "Equations",
              "ja": "方程式"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja"
            }
          },
          "figures": {
            "name": {
              "en": "Test problems by name and figure",
              "ja": "テスト問題の名前と図"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja"
            }
          },
          "methods": {
            "name": {
              "en": "Methods and code reference",
              "ja": "手法・コードの対応表"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=ja"
            }
          },
          "references": {
            "name": {
              "en": "Exact and reference solutions",
              "ja": "厳密解・参照解"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja"
            }
          }
        },
        "id": "thermostats",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "csvr-langevin-harmonic",
                "method_ids": [
                  "stochastic-velocity-rescaling",
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
                  "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関"
                },
                "note": {
                  "en": "Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.",
                  "ja": "異なる周波数を持つ2自由度でglobal CSVRとlocal Langevinを同じOBABO分割で比較。位置・運動量・温度・全エネルギーの分布、揺らぎ、相関を記録します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "csvr-langevin-quartic",
                "method_ids": [
                  "stochastic-velocity-rescaling",
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
                  "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較"
                },
                "note": {
                  "en": "Compare CSVR and Langevin distributions, temperature/energy fluctuations and correlations for two weakly quartic modes. Independent Boltzmann quadrature provides equilibrium references.",
                  "ja": "弱い四次ポテンシャルを持つ2自由度で、CSVRとLangevinの分布・温度とエネルギーの揺らぎ・相関を比較。正準分布を独立なBoltzmann求積から得ます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-quartic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-quartic/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "projected-canonical-dof",
                "method_ids": [
                  "langevin-thermostat",
                  "stochastic-velocity-rescaling"
                ],
                "name": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics",
                  "ja": "拘束・重心除去と正準統計"
                },
                "note": {
                  "en": "Separate effectiveDOF,momentum covariance,transient distributions and time correlations.",
                  "ja": "有効自由度、運動量共分散、過渡分布と時間相関を分けて検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-stochastic-velocity-rescaling",
                "method_ids": [
                  "stochastic-velocity-rescaling"
                ],
                "name": {
                  "en": "Stochastic velocity rescaling (CSVR) — code and checks",
                  "ja": "確率的速度リスケーリング（CSVR）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "stochastic-velocity-rescaling",
                "name": {
                  "en": "Stochastic velocity rescaling (CSVR)",
                  "ja": "確率的速度リスケーリング（CSVR）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "thermostats",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/thermostats/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostats/"
        },
        "title": {
          "en": "Thermostats: temperature control and distributions",
          "ja": "サーモスタット：温度制御と分布の比較"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "chapter",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/reading-resources.json",
        "pointer": "/chapters/thermostats",
        "record_sha256": "54b9fec78de91272e4f2ae9b093f2979ca704607a98fca427b4e3532396f3164",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/thermostats/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostats/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Thermostats: temperature control and distributions\". Linked methods: Stochastic velocity rescaling (CSVR). Linked code: CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; Constraints,centre-of-mass removal and canonical statistics; Stochastic velocity rescaling (CSVR) — code and checks. Scope of linked resources: Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Thermostats: temperature control and distributions",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-thermostats"
    },
    "coverage": "Resource metadata for chapter thermostats. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_thermostats.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-thermostats-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Thermostats: temperature control and distributions\". Linked methods: Stochastic velocity rescaling (CSVR). Linked code: CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; Constraints,centre-of-mass removal and canonical statistics; Stochastic velocity rescaling (CSVR) — code and checks. Scope of linked resources: Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.",
        "keywords": [
          "chapter",
          "thermostats",
          "サーモスタット：温度制御と分布の比較",
          "Thermostats: temperature control and distributions",
          "nma-chapter-thermostats"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Thermostats: temperature control and distributions",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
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
  "id": "nma-chapter-thermostats",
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
    "chapter",
    "thermostats",
    "サーモスタット：温度制御と分布の比較",
    "Thermostats: temperature control and distributions",
    "nma-chapter-thermostats"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Thermostats: temperature control and distributions",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-thermostats",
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

# Thermostats: temperature control and distributions

NaN metadata entry for the chapter "Thermostats: temperature control and distributions". Linked methods: Stochastic velocity rescaling (CSVR). Linked code: CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; Constraints,centre-of-mass removal and canonical statistics; Stochastic velocity rescaling (CSVR) — code and checks. Scope of linked resources: Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.

## Identity and scope

- Card ID: nma-chapter-thermostats
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/thermostats
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

サーモスタット：温度制御と分布の比較



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
