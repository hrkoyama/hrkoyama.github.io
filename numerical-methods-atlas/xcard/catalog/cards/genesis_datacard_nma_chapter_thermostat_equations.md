---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Thermostat equations: fluctuations, friction and pair momentum\". Linked methods: Direct velocity rescaling; Berendsen weak-coupling thermostat; Andersen thermostat; Langevin thermostat; Nosé extended-system thermostat; Nosé–Hoover thermostat; Nosé–Hoover chains; Gaussian isokinetic thermostat; Generalized Langevin equation (GLE); DPD pair thermostat; Lowe–Andersen thermostat. Linked code: NH,chains,weak coupling and fixed-speed contrasts; Direct velocity rescaling — code and checks; Berendsen weak-coupling thermostat — code and checks; Langevin thermostat: canonical distributions, timestep bias and correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; A two-state BO / CP-type model with a short nuclear thermostat coupling; Constraints,centre-of-mass removal and canonical statistics; Langevin thermostat — code and checks; Nosé–Hoover thermostat — code and checks; Nosé–Hoover chains — code and checks. Scope of linked resources: Compare distributions,fluctuations and correlations as well as mean temperature on the same two-mode systems."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "thermostat-equations",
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
      "en": "Thermostat equations: fluctuations, friction and pair momentum",
      "ja": "温度制御を式で比較する：揺らぎ・摩擦・対運動量"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter thermostat-equations. See the original record for evidence and limitations."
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
        "id": "thermostat-equations",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "deterministic-thermostat-contrasts",
                "method_ids": [
                  "nose-hoover",
                  "nose-hoover-chains",
                  "berendsen-thermostat",
                  "velocity-rescaling"
                ],
                "name": {
                  "en": "NH,chains,weak coupling and fixed-speed contrasts",
                  "ja": "NH・chain・弱結合・速度固定の比較"
                },
                "note": {
                  "en": "Compare distributions,fluctuations and correlations as well as mean temperature on the same two-mode systems.",
                  "ja": "同じ2モード系で、温度平均に加えて分布・揺らぎ・相関を比べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-velocity-rescaling",
                "method_ids": [
                  "velocity-rescaling"
                ],
                "name": {
                  "en": "Direct velocity rescaling — code and checks",
                  "ja": "単純な速度スケーリング：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/velocity-rescaling/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/velocity-rescaling/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-berendsen-thermostat",
                "method_ids": [
                  "berendsen-thermostat"
                ],
                "name": {
                  "en": "Berendsen weak-coupling thermostat — code and checks",
                  "ja": "Berendsen弱結合サーモスタット：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/berendsen-thermostat/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/berendsen-thermostat/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "langevin-harmonic",
                "method_ids": [
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
                  "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
                },
                "note": {
                  "en": "Compare harmonic BAOAB with canonical and discrete-Lyapunov stationary distributions, and with continuous/discrete time correlations.",
                  "ja": "調和振動子のBAOABを、正準分布と離散Lyapunov定常分布、連続・離散の時間相関へ照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=ja"
                }
              },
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
                "id": "two-state-bo-cp-ou",
                "method_ids": [
                  "born-oppenheimer-md",
                  "car-parrinello-md",
                  "langevin-thermostat",
                  "verlet"
                ],
                "name": {
                  "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
                  "ja": "2準位模型のBO/CP型連成と短い核熱浴"
                },
                "note": {
                  "en": "Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath.",
                  "ja": "電子角と核座標を実際に結合した2準位模型を、短いNVEと核熱浴で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=ja"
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
                "id": "method-langevin-thermostat",
                "method_ids": [
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "Langevin thermostat — code and checks",
                  "ja": "Langevinサーモスタット：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-nose-hoover",
                "method_ids": [
                  "nose-hoover"
                ],
                "name": {
                  "en": "Nosé–Hoover thermostat — code and checks",
                  "ja": "Nosé–Hooverサーモスタット：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-nose-hoover-chains",
                "method_ids": [
                  "nose-hoover-chains"
                ],
                "name": {
                  "en": "Nosé–Hoover chains — code and checks",
                  "ja": "Nosé–Hoover chain：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover-chains/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover-chains/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "velocity-rescaling",
                "name": {
                  "en": "Direct velocity rescaling",
                  "ja": "単純な速度スケーリング"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/velocity-rescaling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/velocity-rescaling/?lang=ja"
                }
              },
              {
                "id": "berendsen-thermostat",
                "name": {
                  "en": "Berendsen weak-coupling thermostat",
                  "ja": "Berendsen弱結合サーモスタット"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/berendsen-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/berendsen-thermostat/?lang=ja"
                }
              },
              {
                "id": "andersen-thermostat",
                "name": {
                  "en": "Andersen thermostat",
                  "ja": "Andersenサーモスタット"
                },
                "status": "planned",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/andersen-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/andersen-thermostat/?lang=ja"
                }
              },
              {
                "id": "langevin-thermostat",
                "name": {
                  "en": "Langevin thermostat",
                  "ja": "Langevinサーモスタット"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=ja"
                }
              },
              {
                "id": "nose-thermostat",
                "name": {
                  "en": "Nosé extended-system thermostat",
                  "ja": "Noséの拡張系"
                },
                "status": "planned",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-thermostat/?lang=ja"
                }
              },
              {
                "id": "nose-hoover",
                "name": {
                  "en": "Nosé–Hoover thermostat",
                  "ja": "Nosé–Hooverサーモスタット"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover/?lang=ja"
                }
              },
              {
                "id": "nose-hoover-chains",
                "name": {
                  "en": "Nosé–Hoover chains",
                  "ja": "Nosé–Hoover chain"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover-chains/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover-chains/?lang=ja"
                }
              },
              {
                "id": "gaussian-isokinetic",
                "name": {
                  "en": "Gaussian isokinetic thermostat",
                  "ja": "Gaussian isokineticサーモスタット"
                },
                "status": "planned",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gaussian-isokinetic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gaussian-isokinetic/?lang=ja"
                }
              },
              {
                "id": "generalized-langevin",
                "name": {
                  "en": "Generalized Langevin equation (GLE)",
                  "ja": "一般化Langevin・GLE"
                },
                "status": "planned",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/generalized-langevin/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/generalized-langevin/?lang=ja"
                }
              },
              {
                "id": "dpd-thermostat",
                "name": {
                  "en": "DPD pair thermostat",
                  "ja": "DPDサーモスタット"
                },
                "status": "planned",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dpd-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dpd-thermostat/?lang=ja"
                }
              },
              {
                "id": "lowe-andersen",
                "name": {
                  "en": "Lowe–Andersen thermostat",
                  "ja": "Lowe–Andersenサーモスタット"
                },
                "status": "planned",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lowe-andersen/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lowe-andersen/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "thermostat-equations",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/thermostat-equations/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/"
        },
        "title": {
          "en": "Thermostat equations: fluctuations, friction and pair momentum",
          "ja": "温度制御を式で比較する：揺らぎ・摩擦・対運動量"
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
        "pointer": "/chapters/thermostat-equations",
        "record_sha256": "6a1225a60f0acee9ce6539d921a498eb753e1de30f7fdba8086c843848f820e3",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/thermostat-equations/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/thermostat-equations/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Thermostat equations: fluctuations, friction and pair momentum\". Linked methods: Direct velocity rescaling; Berendsen weak-coupling thermostat; Andersen thermostat; Langevin thermostat; Nosé extended-system thermostat; Nosé–Hoover thermostat; Nosé–Hoover chains; Gaussian isokinetic thermostat; Generalized Langevin equation (GLE); DPD pair thermostat; Lowe–Andersen thermostat. Linked code: NH,chains,weak coupling and fixed-speed contrasts; Direct velocity rescaling — code and checks; Berendsen weak-coupling thermostat — code and checks; Langevin thermostat: canonical distributions, timestep bias and correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; A two-state BO / CP-type model with a short nuclear thermostat coupling; Constraints,centre-of-mass removal and canonical statistics; Langevin thermostat — code and checks; Nosé–Hoover thermostat — code and checks; Nosé–Hoover chains — code and checks. Scope of linked resources: Compare distributions,fluctuations and correlations as well as mean temperature on the same two-mode systems.",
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
      "title": "Thermostat equations: fluctuations, friction and pair momentum",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-thermostat-equations"
    },
    "coverage": "Resource metadata for chapter thermostat-equations. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_thermostat_equations.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-thermostat-equations-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Thermostat equations: fluctuations, friction and pair momentum\". Linked methods: Direct velocity rescaling; Berendsen weak-coupling thermostat; Andersen thermostat; Langevin thermostat; Nosé extended-system thermostat; Nosé–Hoover thermostat; Nosé–Hoover chains; Gaussian isokinetic thermostat; Generalized Langevin equation (GLE); DPD pair thermostat; Lowe–Andersen thermostat. Linked code: NH,chains,weak coupling and fixed-speed contrasts; Direct velocity rescaling — code and checks; Berendsen weak-coupling thermostat — code and checks; Langevin thermostat: canonical distributions, timestep bias and correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; A two-state BO / CP-type model with a short nuclear thermostat coupling; Constraints,centre-of-mass removal and canonical statistics; Langevin thermostat — code and checks; Nosé–Hoover thermostat — code and checks; Nosé–Hoover chains — code and checks. Scope of linked resources: Compare distributions,fluctuations and correlations as well as mean temperature on the same two-mode systems.",
        "keywords": [
          "chapter",
          "thermostat-equations",
          "温度制御を式で比較する：揺らぎ・摩擦・対運動量",
          "Thermostat equations: fluctuations, friction and pair momentum",
          "nma-chapter-thermostat-equations"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Thermostat equations: fluctuations, friction and pair momentum",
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
  "id": "nma-chapter-thermostat-equations",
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
    "thermostat-equations",
    "温度制御を式で比較する：揺らぎ・摩擦・対運動量",
    "Thermostat equations: fluctuations, friction and pair momentum",
    "nma-chapter-thermostat-equations"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Thermostat equations: fluctuations, friction and pair momentum",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-thermostat-equations",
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

# Thermostat equations: fluctuations, friction and pair momentum

NaN metadata entry for the chapter "Thermostat equations: fluctuations, friction and pair momentum". Linked methods: Direct velocity rescaling; Berendsen weak-coupling thermostat; Andersen thermostat; Langevin thermostat; Nosé extended-system thermostat; Nosé–Hoover thermostat; Nosé–Hoover chains; Gaussian isokinetic thermostat; Generalized Langevin equation (GLE); DPD pair thermostat; Lowe–Andersen thermostat. Linked code: NH,chains,weak coupling and fixed-speed contrasts; Direct velocity rescaling — code and checks; Berendsen weak-coupling thermostat — code and checks; Langevin thermostat: canonical distributions, timestep bias and correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; A two-state BO / CP-type model with a short nuclear thermostat coupling; Constraints,centre-of-mass removal and canonical statistics; Langevin thermostat — code and checks; Nosé–Hoover thermostat — code and checks; Nosé–Hoover chains — code and checks. Scope of linked resources: Compare distributions,fluctuations and correlations as well as mean temperature on the same two-mode systems.

## Identity and scope

- Card ID: nma-chapter-thermostat-equations
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/thermostat-equations
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

温度制御を式で比較する：揺らぎ・摩擦・対運動量



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
