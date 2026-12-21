---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Joint target and MCSE for a correlated bivariate Gaussian\". Mean(1,-1),unit marginal variances,rho.95;4independent chainsets×4chains;burn1024/draw8192;prefix2048/8192. Fixed.9Lzand.25z,no adaptation. Independent ArviZ0.20diagnostic engine on exactly the same128datasets/640values. Exact Gaussian joint moments and whitening are separate target controls; diagnostic agreement is not an independent sampler or global convergence proof. Banana/funnel remain unimplemented. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. New variant explicitly shares pinned SciPytype7 quantile primitive with ArviZ; independent ACF/ESS arithmetic. This is finite-floating compatibility,not mathematical type7 superiority; old637/640failure and causeaudit retained. Portable main compares640diagnostics on the immutable byte-bound reference fixture;8freshchainsets separately receive all unchanged physical/mixing gates. No cross-platform generated-array bit identity is required or promised. Reference type: numerical-reference. Model identifier: gaussian-probability-model. Reference formula: \\pi(x)\\propto\\exp[-\\tfrac12(x-m)^\\top\\Sigma^{-1}(x-m)]; \\operatorname{MCSE}(g)=s_g/\\sqrt{\\operatorname{ESS}_{\\mathrm{mean}}(g)}. Published parameters: {\"burn\": 1024, \"chains\": 4, \"draws\": 8192, \"initial_whitened\": [[-4.0, -4.0], [-4.0, 4.0], [4.0, -4.0], [4.0, 4.0]], \"mean\": [1.0, -1.0], \"observables\": [\"y1\", \"y2\", \"y1_squared\", \"y2_squared\", \"product\", \"Q\", \"sum_direction\", \"difference_direction\"], \"prefixes\": [2048, 8192], \"proposals\": {\"isotropic\": 0.25, \"preconditioned\": 0.9}, \"rho\": 0.95, \"seeds\": [46001, 46002, 46003, 46004]}."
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
    "legacy_id": "correlated-gaussian-mcmc",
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
      "en": "Joint target and MCSE for a correlated bivariate Gaussian",
      "ja": "相関2変量Gaussianのjoint標的とMCSE"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution correlated-gaussian-mcmc. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Mean(1,-1),unit marginal variances,rho.95;4independent chainsets×4chains;burn1024/draw8192;prefix2048/8192. Fixed.9Lzand.25z,no adaptation.",
          "ja": "平均(1,-1)、相関.95・対角分散1。4独立chainset×4chain、burn1024/draw8192、prefix2048/8192。固定.9Lzと.25z、適応なし。"
        },
        "bounds": [
          [
            -6,
            8
          ],
          [
            -8,
            6
          ]
        ],
        "citations": [
          {
            "note": "Read selected original rank/foldedRhat,ESS and corrected Blom equation. No multivariate global-convergence certificate.",
            "role": "selected-primary-definition-or-diagnostic-algorithm",
            "title": "Rank-normalization,folding,and localization: An improved R-hat for assessing convergence of MCMC",
            "url": "https://arxiv.org/pdf/1903.08008"
          },
          {
            "note": "Read official0.20.0 ESS/MCSE source and API. Cache640values from128same-data observable/prefix arrays of8fixed chainsets in a separate process. Independence is the diagnostic engine,not an independent sampler.",
            "role": "selected-primary-definition-or-diagnostic-algorithm",
            "title": "ArviZ0.20.0 public diagnostics API and selected implementation",
            "url": "https://python.arviz.org/en/v0.20.0/api/generated/arviz.mcse.html"
          }
        ],
        "components": [
          "joint target density",
          "observable means",
          "Rhat",
          "ESS",
          "MCSE"
        ],
        "dimension": 2,
        "field_type": "probability",
        "formula": "\\pi(x)\\propto\\exp[-\\tfrac12(x-m)^\\top\\Sigma^{-1}(x-m)]; \\operatorname{MCSE}(g)=s_g/\\sqrt{\\operatorname{ESS}_{\\mathrm{mean}}(g)}",
        "id": "correlated-gaussian-mcmc",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "gaussian-probability-model",
        "parameters": {
          "burn": 1024,
          "chains": 4,
          "draws": 8192,
          "initial_whitened": [
            [
              -4.0,
              -4.0
            ],
            [
              -4.0,
              4.0
            ],
            [
              4.0,
              -4.0
            ],
            [
              4.0,
              4.0
            ]
          ],
          "mean": [
            1.0,
            -1.0
          ],
          "observables": [
            "y1",
            "y2",
            "y1_squared",
            "y2_squared",
            "product",
            "Q",
            "sum_direction",
            "difference_direction"
          ],
          "prefixes": [
            2048,
            8192
          ],
          "proposals": {
            "isotropic": 0.25,
            "preconditioned": 0.9
          },
          "rho": 0.95,
          "seeds": [
            46001,
            46002,
            46003,
            46004
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-stochastic-estimation/#correlated-gaussian-mcmc",
          "ja": "/numerical-methods-atlas/ja/read/validation-stochastic-estimation/#correlated-gaussian-mcmc"
        },
        "reference_scope": "Independent ArviZ0.20diagnostic engine on exactly the same128datasets/640values. Exact Gaussian joint moments and whitening are separate target controls; diagnostic agreement is not an independent sampler or global convergence proof. Banana/funnel remain unimplemented. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. New variant explicitly shares pinned SciPytype7 quantile primitive with ArviZ; independent ACF/ESS arithmetic. This is finite-floating compatibility,not mathematical type7 superiority; old637/640failure and causeaudit retained. Portable main compares640diagnostics on the immutable byte-bound reference fixture;8freshchainsets separately receive all unchanged physical/mixing gates. No cross-platform generated-array bit identity is required or promised.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/correlated-gaussian-mcmc/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/correlated-gaussian-mcmc/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=ja"
                },
                "id": "correlated-gaussian-mcmc",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "mcmc"
                ],
                "name": {
                  "en": "Joint target and MCSE for a correlated bivariate Gaussian",
                  "ja": "相関2変量Gaussianのjoint標的とMCSE"
                },
                "scope": {
                  "en": "Test actual2D MH paths against known joint moments and same-data ArviZ diagnostics.",
                  "ja": "実2D MH軌道を既知のjointモーメントと同一データArviZ診断で検査。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/correlated-gaussian-mcmc/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/correlated-gaussian-mcmc/?lang=ja"
            },
            "id": "correlated-gaussian-mcmc",
            "image": {
              "caption": {
                "en": "Distribution and error diagnostics from actual saved data;sample/time axes are distinguished from spatial dimensions.",
                "ja": "保存した実データ由来の分布・誤差診断。空間次元と標本/時間軸を区別します。"
              },
              "height": 440,
              "sha256": "323b66d08f2a80a174e615b964a416ca79065d6849e60a09b6494dbc7bb9aff6",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc-preview.png",
              "width": 1100
            },
            "name": {
              "en": "Joint target and MCSE for a correlated bivariate Gaussian",
              "ja": "相関2変量Gaussianのjoint標的とMCSE"
            },
            "note": {
              "en": "Diagnostic-engine independence is not an independent sampler. Rhat/ESS/MCSE do not prove global convergence/coverage. Isotropic is descriptive with no required failure;banana/funnel/HMC/NUTSremain unimplemented.",
              "ja": "診断engineの独立性とsamplerの独立参照を混同しません。Rhat等は大域収束・被覆の証明ではありません。isotropicは固定比較で失敗を要求せず、banana/funnel/HMC/NUTSは未実装です。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/pdf/1903.08008",
          "https://python.arviz.org/en/v0.20.0/api/generated/arviz.mcse.html"
        ],
        "title": {
          "en": "Joint target and MCSE for a correlated bivariate Gaussian",
          "ja": "相関2変量Gaussianのjoint標的とMCSE"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=en#correlated-gaussian-mcmc-en-measurements",
          "ja": "/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=ja#correlated-gaussian-mcmc-ja-measurements"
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
        "pointer": "/cases/73",
        "record_sha256": "f4be3981d503726ea25c958f7201d1499618f3c2ab6735d5fcacf7fdaac21514",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-stochastic-estimation/#correlated-gaussian-mcmc",
      "ja": "/numerical-methods-atlas/ja/read/validation-stochastic-estimation/#correlated-gaussian-mcmc"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Joint target and MCSE for a correlated bivariate Gaussian\". Mean(1,-1),unit marginal variances,rho.95;4independent chainsets×4chains;burn1024/draw8192;prefix2048/8192. Fixed.9Lzand.25z,no adaptation. Independent ArviZ0.20diagnostic engine on exactly the same128datasets/640values. Exact Gaussian joint moments and whitening are separate target controls; diagnostic agreement is not an independent sampler or global convergence proof. Banana/funnel remain unimplemented. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. New variant explicitly shares pinned SciPytype7 quantile primitive with ArviZ; independent ACF/ESS arithmetic. This is finite-floating compatibility,not mathematical type7 superiority; old637/640failure and causeaudit retained. Portable main compares640diagnostics on the immutable byte-bound reference fixture;8freshchainsets separately receive all unchanged physical/mixing gates. No cross-platform generated-array bit identity is required or promised. Reference type: numerical-reference. Model identifier: gaussian-probability-model. Reference formula: \\pi(x)\\propto\\exp[-\\tfrac12(x-m)^\\top\\Sigma^{-1}(x-m)]; \\operatorname{MCSE}(g)=s_g/\\sqrt{\\operatorname{ESS}_{\\mathrm{mean}}(g)}. Published parameters: {\"burn\": 1024, \"chains\": 4, \"draws\": 8192, \"initial_whitened\": [[-4.0, -4.0], [-4.0, 4.0], [4.0, -4.0], [4.0, 4.0]], \"mean\": [1.0, -1.0], \"observables\": [\"y1\", \"y2\", \"y1_squared\", \"y2_squared\", \"product\", \"Q\", \"sum_direction\", \"difference_direction\"], \"prefixes\": [2048, 8192], \"proposals\": {\"isotropic\": 0.25, \"preconditioned\": 0.9}, \"rho\": 0.95, \"seeds\": [46001, 46002, 46003, 46004]}.",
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
      "title": "Joint target and MCSE for a correlated bivariate Gaussian",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-correlated-gaussian-mcmc"
    },
    "coverage": "Resource metadata for reference-solution correlated-gaussian-mcmc. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_correlated_gaussian_mcmc.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-correlated-gaussian-mcmc-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Joint target and MCSE for a correlated bivariate Gaussian\". Mean(1,-1),unit marginal variances,rho.95;4independent chainsets×4chains;burn1024/draw8192;prefix2048/8192. Fixed.9Lzand.25z,no adaptation. Independent ArviZ0.20diagnostic engine on exactly the same128datasets/640values. Exact Gaussian joint moments and whitening are separate target controls; diagnostic agreement is not an independent sampler or global convergence proof. Banana/funnel remain unimplemented. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. New variant explicitly shares pinned SciPytype7 quantile primitive with ArviZ; independent ACF/ESS arithmetic. This is finite-floating compatibility,not mathematical type7 superiority; old637/640failure and causeaudit retained. Portable main compares640diagnostics on the immutable byte-bound reference fixture;8freshchainsets separately receive all unchanged physical/mixing gates. No cross-platform generated-array bit identity is required or promised. Reference type: numerical-reference. Model identifier: gaussian-probability-model. Reference formula: \\pi(x)\\propto\\exp[-\\tfrac12(x-m)^\\top\\Sigma^{-1}(x-m)]; \\operatorname{MCSE}(g)=s_g/\\sqrt{\\operatorname{ESS}_{\\mathrm{mean}}(g)}. Published parameters: {\"burn\": 1024, \"chains\": 4, \"draws\": 8192, \"initial_whitened\": [[-4.0, -4.0], [-4.0, 4.0], [4.0, -4.0], [4.0, 4.0]], \"mean\": [1.0, -1.0], \"observables\": [\"y1\", \"y2\", \"y1_squared\", \"y2_squared\", \"product\", \"Q\", \"sum_direction\", \"difference_direction\"], \"prefixes\": [2048, 8192], \"proposals\": {\"isotropic\": 0.25, \"preconditioned\": 0.9}, \"rho\": 0.95, \"seeds\": [46001, 46002, 46003, 46004]}.",
        "keywords": [
          "reference-solution",
          "correlated-gaussian-mcmc",
          "相関2変量Gaussianのjoint標的とMCSE",
          "Joint target and MCSE for a correlated bivariate Gaussian",
          "nma-reference-solution-correlated-gaussian-mcmc"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Joint target and MCSE for a correlated bivariate Gaussian",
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
  "id": "nma-reference-solution-correlated-gaussian-mcmc",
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
    "correlated-gaussian-mcmc",
    "相関2変量Gaussianのjoint標的とMCSE",
    "Joint target and MCSE for a correlated bivariate Gaussian",
    "nma-reference-solution-correlated-gaussian-mcmc"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Joint target and MCSE for a correlated bivariate Gaussian",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-correlated-gaussian-mcmc",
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

# Joint target and MCSE for a correlated bivariate Gaussian

NaN metadata entry for the reference solution "Joint target and MCSE for a correlated bivariate Gaussian". Mean(1,-1),unit marginal variances,rho.95;4independent chainsets×4chains;burn1024/draw8192;prefix2048/8192. Fixed.9Lzand.25z,no adaptation. Independent ArviZ0.20diagnostic engine on exactly the same128datasets/640values. Exact Gaussian joint moments and whitening are separate target controls; diagnostic agreement is not an independent sampler or global convergence proof. Banana/funnel remain unimplemented. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. New variant explicitly shares pinned SciPytype7 quantile primitive with ArviZ; independent ACF/ESS arithmetic. This is finite-floating compatibility,not mathematical type7 superiority; old637/640failure and causeaudit retained. Portable main compares640diagnostics on the immutable byte-bound reference fixture;8freshchainsets separately receive all unchanged physical/mixing gates. No cross-platform generated-array bit identity is required or promised. Reference type: numerical-reference. Model identifier: gaussian-probability-model. Reference formula: \pi(x)\propto\exp[-\tfrac12(x-m)^\top\Sigma^{-1}(x-m)]; \operatorname{MCSE}(g)=s_g/\sqrt{\operatorname{ESS}_{\mathrm{mean}}(g)}. Published parameters: {"burn": 1024, "chains": 4, "draws": 8192, "initial_whitened": [[-4.0, -4.0], [-4.0, 4.0], [4.0, -4.0], [4.0, 4.0]], "mean": [1.0, -1.0], "observables": ["y1", "y2", "y1_squared", "y2_squared", "product", "Q", "sum_direction", "difference_direction"], "prefixes": [2048, 8192], "proposals": {"isotropic": 0.25, "preconditioned": 0.9}, "rho": 0.95, "seeds": [46001, 46002, 46003, 46004]}.

## Identity and scope

- Card ID: nma-reference-solution-correlated-gaussian-mcmc
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/73
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

相関2変量Gaussianのjoint標的とMCSE



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
