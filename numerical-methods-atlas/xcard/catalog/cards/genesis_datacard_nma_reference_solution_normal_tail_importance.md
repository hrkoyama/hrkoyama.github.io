---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Ordinary importance sampling of a normal rare tail\". Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes. Known exact normal-tail contribution moments independently quadrature-qualified;64independent seed batches. Finite repeated interval coverage is descriptive,not a general coverage theorem. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Reference type: analytic. Model identifier: gaussian-probability-model. Reference formula: \\widehat p=N^{-1}\\sum_i\\mathbf1_{X_i>a}e^{-aX_i+a^2/2}; \\mathbb E_q[Y^r]=e^{r(r-1)a^2/2}\\overline\\Phi(ra). Published parameters: {\"coverage_interval\": \"known-analytic-variance normal95 IS; Clopper-Pearson95 direct; per-threshold/per-prefix separate64replications\", \"samples\": [2048, 8192], \"seeds\": [45001, 45002, 45003, 45004, 45005, 45006, 45007, 45008, 45009, 45010, 45011, 45012, 45013, 45014, 45015, 45016, 45017, 45018, 45019, 45020, 45021, 45022, 45023, 45024, 45025, 45026, 45027, 45028, 45029, 45030, 45031, 45032, 45033, 45034, 45035, 45036, 45037, 45038, 45039, 45040, 45041, 45042, 45043, 45044, 45045, 45046, 45047, 45048, 45049, 45050, 45051, 45052, 45053, 45054, 45055, 45056, 45057, 45058, 45059, 45060, 45061, 45062, 45063, 45064], \"thresholds\": [3.0, 6.0]}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "normal-tail-importance",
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
      "en": "Ordinary importance sampling of a normal rare tail",
      "ja": "正規稀少尾の通常importance sampling"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution normal-tail-importance. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes.",
          "ja": "標準正規尾a=3/6、proposal=N(a,1)、64独立seed、N=2048/8192の固定prefix。"
        },
        "bounds": [
          [
            -10,
            10
          ]
        ],
        "citations": [
          {
            "note": "Selected author-chapter support,ordinary estimator,second moments and diagnostics were read during preparation. Current refetch returned403. No full-book or PERT experiment reproduction.",
            "role": "selected-primary-definition-or-diagnostic-algorithm",
            "title": "Monte Carlo theory,methods and examples,Chapter9: importance sampling",
            "url": "https://artowen.su.domains/mc/Ch-var-is.pdf"
          }
        ],
        "components": [
          "ordinary IS contribution",
          "tail probability",
          "estimator variance"
        ],
        "dimension": 1,
        "field_type": "probability",
        "formula": "\\widehat p=N^{-1}\\sum_i\\mathbf1_{X_i>a}e^{-aX_i+a^2/2}; \\mathbb E_q[Y^r]=e^{r(r-1)a^2/2}\\overline\\Phi(ra)",
        "id": "normal-tail-importance",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "gaussian-probability-model",
        "parameters": {
          "coverage_interval": "known-analytic-variance normal95 IS; Clopper-Pearson95 direct; per-threshold/per-prefix separate64replications",
          "samples": [
            2048,
            8192
          ],
          "seeds": [
            45001,
            45002,
            45003,
            45004,
            45005,
            45006,
            45007,
            45008,
            45009,
            45010,
            45011,
            45012,
            45013,
            45014,
            45015,
            45016,
            45017,
            45018,
            45019,
            45020,
            45021,
            45022,
            45023,
            45024,
            45025,
            45026,
            45027,
            45028,
            45029,
            45030,
            45031,
            45032,
            45033,
            45034,
            45035,
            45036,
            45037,
            45038,
            45039,
            45040,
            45041,
            45042,
            45043,
            45044,
            45045,
            45046,
            45047,
            45048,
            45049,
            45050,
            45051,
            45052,
            45053,
            45054,
            45055,
            45056,
            45057,
            45058,
            45059,
            45060,
            45061,
            45062,
            45063,
            45064
          ],
          "thresholds": [
            3.0,
            6.0
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-stochastic-estimation/#normal-tail-importance",
          "ja": "/numerical-methods-atlas/ja/read/validation-stochastic-estimation/#normal-tail-importance"
        },
        "reference_scope": "Known exact normal-tail contribution moments independently quadrature-qualified;64independent seed batches. Finite repeated interval coverage is descriptive,not a general coverage theorem. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/normal-tail-importance/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/normal-tail-importance/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/normal-tail-importance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/normal-tail-importance/?lang=ja"
                },
                "id": "normal-tail-importance",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "monte-carlo"
                ],
                "name": {
                  "en": "Ordinary importance sampling of a normal rare tail",
                  "ja": "正規稀少尾の通常importance sampling"
                },
                "scope": {
                  "en": "Check ordinary likelihood-ratio averages with analytic moments,independent batch variance and finite coverage diagnostics.",
                  "ja": "通常の尤度比平均を解析モーメント・独立seed分散・有限被覆診断で確認。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/normal-tail-importance/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/normal-tail-importance/?lang=ja"
            },
            "id": "normal-tail-importance",
            "image": {
              "caption": {
                "en": "Distribution and error diagnostics from actual saved data;sample/time axes are distinguished from spatial dimensions.",
                "ja": "保存した実データ由来の分布・誤差診断。空間次元と標本/時間軸を区別します。"
              },
              "height": 440,
              "sha256": "bb43d99a5fddd23605e1a9c5c757f6ef0119a6b6dac33b8224ac153bf718fba4",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance-preview.png",
              "width": 1100
            },
            "name": {
              "en": "Ordinary importance sampling of a normal rare tail",
              "ja": "正規稀少尾の通常importance sampling"
            },
            "note": {
              "en": "Bernoulli exact intervals are not applied to weighted IS.64trials do not prove general95%coverage;nested prefixes are not extra independent replicates. Global weightESS and eventESS are distinct.",
              "ja": "重み付きISへBernoulliの厳密区間を転用しません。64反復は一般95%被覆の証明でなく、nestedprefixを独立反復へ水増ししません。global weightESSと事象ESSは別です。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://artowen.su.domains/mc/Ch-var-is.pdf"
        ],
        "title": {
          "en": "Ordinary importance sampling of a normal rare tail",
          "ja": "正規稀少尾の通常importance sampling"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/normal-tail-importance/?lang=en#normal-tail-importance-en-measurements",
          "ja": "/numerical-methods-atlas/validation/normal-tail-importance/?lang=ja#normal-tail-importance-ja-measurements"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "reference-solution",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/solutions/index.json",
        "pointer": "/cases/72",
        "record_sha256": "4b5f2c156f09a51d4081540b1c3d27975bb1ff2c4c98b72f9350311933c2c236",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-stochastic-estimation/#normal-tail-importance",
      "ja": "/numerical-methods-atlas/ja/read/validation-stochastic-estimation/#normal-tail-importance"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Ordinary importance sampling of a normal rare tail\". Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes. Known exact normal-tail contribution moments independently quadrature-qualified;64independent seed batches. Finite repeated interval coverage is descriptive,not a general coverage theorem. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Reference type: analytic. Model identifier: gaussian-probability-model. Reference formula: \\widehat p=N^{-1}\\sum_i\\mathbf1_{X_i>a}e^{-aX_i+a^2/2}; \\mathbb E_q[Y^r]=e^{r(r-1)a^2/2}\\overline\\Phi(ra). Published parameters: {\"coverage_interval\": \"known-analytic-variance normal95 IS; Clopper-Pearson95 direct; per-threshold/per-prefix separate64replications\", \"samples\": [2048, 8192], \"seeds\": [45001, 45002, 45003, 45004, 45005, 45006, 45007, 45008, 45009, 45010, 45011, 45012, 45013, 45014, 45015, 45016, 45017, 45018, 45019, 45020, 45021, 45022, 45023, 45024, 45025, 45026, 45027, 45028, 45029, 45030, 45031, 45032, 45033, 45034, 45035, 45036, 45037, 45038, 45039, 45040, 45041, 45042, 45043, 45044, 45045, 45046, 45047, 45048, 45049, 45050, 45051, 45052, 45053, 45054, 45055, 45056, 45057, 45058, 45059, 45060, 45061, 45062, 45063, 45064], \"thresholds\": [3.0, 6.0]}.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Ordinary importance sampling of a normal rare tail",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-normal-tail-importance"
    },
    "coverage": "Resource metadata for reference-solution normal-tail-importance. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_normal_tail_importance.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-normal-tail-importance-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Ordinary importance sampling of a normal rare tail\". Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes. Known exact normal-tail contribution moments independently quadrature-qualified;64independent seed batches. Finite repeated interval coverage is descriptive,not a general coverage theorem. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Reference type: analytic. Model identifier: gaussian-probability-model. Reference formula: \\widehat p=N^{-1}\\sum_i\\mathbf1_{X_i>a}e^{-aX_i+a^2/2}; \\mathbb E_q[Y^r]=e^{r(r-1)a^2/2}\\overline\\Phi(ra). Published parameters: {\"coverage_interval\": \"known-analytic-variance normal95 IS; Clopper-Pearson95 direct; per-threshold/per-prefix separate64replications\", \"samples\": [2048, 8192], \"seeds\": [45001, 45002, 45003, 45004, 45005, 45006, 45007, 45008, 45009, 45010, 45011, 45012, 45013, 45014, 45015, 45016, 45017, 45018, 45019, 45020, 45021, 45022, 45023, 45024, 45025, 45026, 45027, 45028, 45029, 45030, 45031, 45032, 45033, 45034, 45035, 45036, 45037, 45038, 45039, 45040, 45041, 45042, 45043, 45044, 45045, 45046, 45047, 45048, 45049, 45050, 45051, 45052, 45053, 45054, 45055, 45056, 45057, 45058, 45059, 45060, 45061, 45062, 45063, 45064], \"thresholds\": [3.0, 6.0]}.",
        "keywords": [
          "reference-solution",
          "normal-tail-importance",
          "正規稀少尾の通常importance sampling",
          "Ordinary importance sampling of a normal rare tail",
          "nma-reference-solution-normal-tail-importance"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Ordinary importance sampling of a normal rare tail",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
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
  "id": "nma-reference-solution-normal-tail-importance",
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
    "reference-solution",
    "normal-tail-importance",
    "正規稀少尾の通常importance sampling",
    "Ordinary importance sampling of a normal rare tail",
    "nma-reference-solution-normal-tail-importance"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Ordinary importance sampling of a normal rare tail",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-normal-tail-importance",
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

# Ordinary importance sampling of a normal rare tail

NaN metadata entry for the reference solution "Ordinary importance sampling of a normal rare tail". Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes. Known exact normal-tail contribution moments independently quadrature-qualified;64independent seed batches. Finite repeated interval coverage is descriptive,not a general coverage theorem. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Reference type: analytic. Model identifier: gaussian-probability-model. Reference formula: \widehat p=N^{-1}\sum_i\mathbf1_{X_i>a}e^{-aX_i+a^2/2}; \mathbb E_q[Y^r]=e^{r(r-1)a^2/2}\overline\Phi(ra). Published parameters: {"coverage_interval": "known-analytic-variance normal95 IS; Clopper-Pearson95 direct; per-threshold/per-prefix separate64replications", "samples": [2048, 8192], "seeds": [45001, 45002, 45003, 45004, 45005, 45006, 45007, 45008, 45009, 45010, 45011, 45012, 45013, 45014, 45015, 45016, 45017, 45018, 45019, 45020, 45021, 45022, 45023, 45024, 45025, 45026, 45027, 45028, 45029, 45030, 45031, 45032, 45033, 45034, 45035, 45036, 45037, 45038, 45039, 45040, 45041, 45042, 45043, 45044, 45045, 45046, 45047, 45048, 45049, 45050, 45051, 45052, 45053, 45054, 45055, 45056, 45057, 45058, 45059, 45060, 45061, 45062, 45063, 45064], "thresholds": [3.0, 6.0]}.

## Identity and scope

- Card ID: nma-reference-solution-normal-tail-importance
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/72
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

正規稀少尾の通常importance sampling



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
