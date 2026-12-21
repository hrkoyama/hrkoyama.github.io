---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Connect random samples, variance and integration error. Additional fixed examples: Ordinary importance sampling of a normal rare tail. See each release for assumptions and checked scope. Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events. Additional fixed examples: Bernoulli exact intervals are not applied to weighted IS.64trials do not prove general95%coverage;nested prefixes are not extra independent replicates. Global weightESS and eventESS are distinct.",
      "ja": "乱数・標本数・分散と積分誤差をつなぐ。 追加固定例：正規稀少尾の通常importance sampling。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "monte-carlo",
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
      "en": "Monte Carlo integration",
      "ja": "Monte Carlo積分"
    },
    "original_metadata_description": {
      "en": "Connect random samples, variance and integration error. Additional fixed examples: Ordinary importance sampling of a normal rare tail. See each release for assumptions and checked scope.",
      "ja": "乱数・標本数・分散と積分誤差をつなぐ。 追加固定例：正規稀少尾の通常importance sampling。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "モンテカルロ法",
          "モンテカルロ積分",
          "Monte Carlo method",
          "Monte Carlo integration"
        ],
        "assumptions": null,
        "boundary_conditions": null,
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "normal-tail-importance"
          ],
          "edition": "2026-11-24",
          "group": "stochastic-estimation"
        },
        "depth_scope": {
          "en": "Additional fixed examples: Ordinary importance sampling of a normal rare tail. See each release for assumptions and checked scope. Bernoulli exact intervals are not applied to weighted IS.64trials do not prove general95%coverage;nested prefixes are not extra independent replicates. Global weightESS and eventESS are distinct.",
          "ja": "追加固定例：正規稀少尾の通常importance sampling。条件と検証範囲は各配布版で確認してください。 重み付きISへBernoulliの厳密区間を転用しません。64反復は一般95%被覆の証明でなく、nestedprefixを独立反復へ水増ししません。global weightESSと事象ESSは別です。"
        },
        "example_scope": {
          "en": "Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events.",
          "ja": "U[0,1]でx²を積分。256の独立seedで解析積分・分散と比較し、Nの平方根に反比例するRMS誤差と区間被覆を確認。MCMC・希少事象は対象外。"
        },
        "group": {
          "en": "Optimization & stochastic methods",
          "id": "stochastic",
          "ja": "最適化・確率・逆問題"
        },
        "id": "monte-carlo",
        "limitations": {
          "en": "Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events. Additional fixed examples: Bernoulli exact intervals are not applied to weighted IS.64trials do not prove general95%coverage;nested prefixes are not extra independent replicates. Global weightESS and eventESS are distinct.",
          "ja": "U[0,1]でx²を積分。256の独立seedで解析積分・分散と比較し、Nの平方根に反比例するRMS誤差と区間被覆を確認。MCMC・希少事象は対象外。 今回の追加固定例：重み付きISへBernoulliの厳密区間を転用しません。64反復は一般95%被覆の証明でなく、nestedprefixを独立反復へ水増ししません。global weightESSと事象ESSは別です。"
        },
        "metadata_review": {
          "level": "candidate outline; scientific derivation and literature review incomplete",
          "on": "2026-11-21",
          "supplemental_review": {
            "level": "Frozen fixed-input source,independent review,actual pytest/main and independently extracted ZIP; see each new release for exact reference independence and failed-attempt history.",
            "on": "2026-11-24"
          }
        },
        "model_examples": [
          "mc-integral"
        ],
        "name": {
          "en": "Monte Carlo integration",
          "ja": "Monte Carlo積分"
        },
        "next_deliverable": {
          "en": "Add validation against another reference problem before extending application scope.",
          "ja": "既存例の適用範囲を広げる前に、別の参照問題で検証を追加する。"
        },
        "origin": "scoped-fixed-input-implementation",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/monte-carlo/#model",
          "ja": "/numerical-methods-atlas/ja/read/monte-carlo/#model"
        },
        "references": [
          {
            "label": "The Monte Carlo Method (1949)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1080/01621459.1949.10483310"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Connect random samples, variance and integration error. Additional fixed examples: Ordinary importance sampling of a normal rare tail. See each release for assumptions and checked scope.",
          "ja": "乱数・標本数・分散と積分誤差をつなぐ。 追加固定例：正規稀少尾の通常importance sampling。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Bernoulli exact intervals are not applied to weighted IS.64trials do not prove general95%coverage;nested prefixes are not extra independent replicates. Global weightESS and eventESS are distinct.",
                "ja": "重み付きISへBernoulliの厳密区間を転用しません。64反復は一般95%被覆の証明でなく、nestedprefixを独立反復へ水増ししません。global weightESSと事象ESSは別です。"
              }
            ],
            "release": {
              "case_ids": [
                "normal-tail-importance"
              ],
              "edition": "2026-11-24",
              "group": "stochastic-estimation"
            },
            "scope": {
              "en": "Additional fixed examples: Ordinary importance sampling of a normal rare tail. See each release for assumptions and checked scope.",
              "ja": "追加固定例：正規稀少尾の通常importance sampling。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
        "units": null
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/122",
        "record_sha256": "4ec15859a15a5a208389d132aeddf5ecc9e94710fdb7591698544627110e4c87",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/monte-carlo/#model",
      "ja": "/numerical-methods-atlas/ja/read/monte-carlo/#model"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Connect random samples, variance and integration error. Additional fixed examples: Ordinary importance sampling of a normal rare tail. See each release for assumptions and checked scope. Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events. Additional fixed examples: Bernoulli exact intervals are not applied to weighted IS.64trials do not prove general95%coverage;nested prefixes are not extra independent replicates. Global weightESS and eventESS are distinct.",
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
      "title": "Monte Carlo integration",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-monte-carlo"
    },
    "coverage": "Resource metadata for method monte-carlo. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_monte_carlo.md",
        "id": {
          "type": "local",
          "value": "nma-method-monte-carlo-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Connect random samples, variance and integration error. Additional fixed examples: Ordinary importance sampling of a normal rare tail. See each release for assumptions and checked scope. Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events. Additional fixed examples: Bernoulli exact intervals are not applied to weighted IS.64trials do not prove general95%coverage;nested prefixes are not extra independent replicates. Global weightESS and eventESS are distinct.",
        "keywords": [
          "method",
          "monte-carlo",
          "Monte Carlo積分",
          "Monte Carlo integration",
          "モンテカルロ法",
          "モンテカルロ積分",
          "Monte Carlo method",
          "nma-method-monte-carlo"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Monte Carlo integration",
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
  "id": "nma-method-monte-carlo",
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
    "monte-carlo",
    "Monte Carlo積分",
    "Monte Carlo integration",
    "モンテカルロ法",
    "モンテカルロ積分",
    "Monte Carlo method",
    "nma-method-monte-carlo"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Monte Carlo integration",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-monte-carlo",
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

# Monte Carlo integration

Metadata record describing an atlas method resource. Connect random samples, variance and integration error. Additional fixed examples: Ordinary importance sampling of a normal rare tail. See each release for assumptions and checked scope. Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events. Additional fixed examples: Bernoulli exact intervals are not applied to weighted IS.64trials do not prove general95%coverage;nested prefixes are not extra independent replicates. Global weightESS and eventESS are distinct.

## Identity and scope

- Card ID: nma-method-monte-carlo
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/122
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Monte Carlo積分

乱数・標本数・分散と積分誤差をつなぐ。 追加固定例：正規稀少尾の通常importance sampling。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
