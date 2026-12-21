---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events.",
      "ja": "U[0,1]でx²を積分。256の独立seedで解析積分・分散と比較し、Nの平方根に反比例するRMS誤差と区間被覆を確認。MCMC・希少事象は対象外。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000100",
      "kind": "case",
      "legacy_ids": [
        "mc-integral"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000100/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "7dcd35f5e109284b5a23ba71f5f16e6869a698896bcb934959c0f7d8e9d3f966"
            },
            {
              "path": "code/model-benchmarks/2026-11-22/inputs/mc-integral.json",
              "role": "input",
              "sha256": "a4a88a51f4b89bc972cd6f9fb81662333ab992647b6355c5e705c966d4c3042f"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000100/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "2b45680f5c6a0c898361550d11bf8c0b1855a23211d178ab2ab16eeb9969ec29"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000100/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000100/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "4c418c8d0fa52eefa7b86d6b42c9fc525e4c676c69ca8a05047e302e1e897e7a"
            },
            {
              "path": "code/model-benchmarks/2026-11-22/inputs/mc-integral.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "1ce378971a11a948097abb8a1ab4ad5188b46532decce378a1ceea22e40263d7"
            },
            {
              "path": "code/model-benchmarks/2026-11-22/results/mc-integral/result.json",
              "role": "saved-result",
              "sha256": "c7b0ef9397376242b375817db2152b8b5855e81200e2fad6adce1a6adc0268a8"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Monte Carlo: integral errors and interval coverage across 256 seeds",
            "ja": "Monte Carlo：256 seedの積分誤差と区間被覆"
          },
          "problem_refs": [
            "NMA-P-000093@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000010@00"
          ]
        }
      ]
    },
    "legacy_id": "mc-integral",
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
      "en": "Monte Carlo: integral errors and interval coverage across 256 seeds",
      "ja": "Monte Carlo：256 seedの積分誤差と区間被覆"
    },
    "original_metadata_description": {
      "en": "Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events.",
      "ja": "U[0,1]でx²を積分。256の独立seedで解析積分・分散と比較し、Nの平方根に反比例するRMS誤差と区間被覆を確認。MCMC・希少事象は対象外。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events.",
          "ja": "U[0,1]でx²を積分。256の独立seedで解析積分・分散と比較し、Nの平方根に反比例するRMS誤差と区間被覆を確認。MCMC・希少事象は対象外。"
        },
        "boundaries": {
          "en": "No spatial boundary. Initial values, time/integration interval, sample counts and seeds are fixed in the input.",
          "ja": "空間境界なし。初期値・時間区間／積分区間・標本数・seedは入力に固定。"
        },
        "checks": [
          {
            "comparison": "all_true",
            "description": {
              "en": "All numerical conditions fixed by the input",
              "ja": "入力で定めた全数値条件"
            },
            "id": "all-numerical-checks",
            "pointer": "/checks"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "Input SHA-256",
              "ja": "入力ハッシュ"
            },
            "expected": "a4a88a51f4b89bc972cd6f9fb81662333ab992647b6355c5e705c966d4c3042f",
            "id": "input-provenance",
            "pointer": "/input_sha256"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "Completed fixed computation budget",
              "ja": "固定予算による正常終了"
            },
            "expected": "fixed_budget_completed",
            "id": "termination",
            "pointer": "/termination"
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "rms_over_theory (fixed-input criterion)",
              "ja": "rms_over_theory（固定入力の条件）"
            },
            "id": "rms_over_theory-minimum",
            "pointer": "/metrics/rms_over_theory",
            "tolerance": 0.75
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "rms_over_theory (fixed-input criterion)",
              "ja": "rms_over_theory（固定入力の条件）"
            },
            "id": "rms_over_theory-maximum",
            "pointer": "/metrics/rms_over_theory",
            "tolerance": 1.3
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "coverage_95 (fixed-input criterion)",
              "ja": "coverage_95（固定入力の条件）"
            },
            "id": "coverage_95-minimum",
            "pointer": "/metrics/coverage_95",
            "tolerance": 0.89
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "coverage_95 (fixed-input criterion)",
              "ja": "coverage_95（固定入力の条件）"
            },
            "id": "coverage_95-maximum",
            "pointer": "/metrics/coverage_95",
            "tolerance": 0.995
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [
            "https://doi.org/10.1080/01621459.1949.10483310"
          ],
          "title": {
            "en": "Monte Carlo: integral errors and interval coverage across 256 seeds",
            "ja": "Monte Carlo：256 seedの積分誤差と区間被覆"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/mc-integral/?lang=en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run.py --input inputs/mc-integral.json --output output",
          "run_argv": [
            "python",
            "run.py",
            "--input",
            "inputs/mc-integral.json",
            "--output",
            "{output}"
          ],
          "tests": "python -m pytest -q test_models.py",
          "tests_argv": [
            "python",
            "-m",
            "pytest",
            "-q",
            "test_models.py"
          ]
        },
        "dependencies": {
          "core": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/requirements.txt",
          "testing": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/requirements.txt"
        },
        "execution_group": "mc-integral",
        "expected_failures": [],
        "id": "mc-integral",
        "inputs": {
          "path": "inputs/mc-integral.json",
          "sha256": "a4a88a51f4b89bc972cd6f9fb81662333ab992647b6355c5e705c966d4c3042f",
          "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/inputs/mc-integral.json"
        },
        "method_ids": [
          "monte-carlo"
        ],
        "name": {
          "en": "Monte Carlo: integral errors and interval coverage across 256 seeds",
          "ja": "Monte Carlo：256 seedの積分誤差と区間被覆"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "results/mc-integral/result.json",
            "sha256": "c7b0ef9397376242b375817db2152b8b5855e81200e2fad6adce1a6adc0268a8",
            "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/results/mc-integral/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "results/mc-integral/solution.csv",
            "sha256": "97031d8a979afc163e107629caaff2e412e70fe6647e1016ef503b0cfa8478e7",
            "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/results/mc-integral/solution.csv"
          }
        ],
        "problem_id": "mc-integral",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/monte-carlo/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/monte-carlo/"
        },
        "references": [
          {
            "description": {
              "en": "The existing reading chapter documents sources and review depth. Paper text is not redistributed.",
              "ja": "既存の解説章に出典と確認範囲を記載。論文本文は配布しません。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1080/01621459.1949.10483310"
          }
        ],
        "release": {
          "archive_directory": "model-benchmarks-2026-11-22",
          "download": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/model-benchmarks-2026-11-22.zip",
          "family": "model-benchmarks",
          "manifest": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/source-manifest.json",
          "manifest_sha256": "34e5f7a2af86103ff8b3333aaf912eae7e2f6e67a8e25753a84e9587a30989a2",
          "sha256": "8c9c70c4577de3737d739dfd39e11beecd37006808ffd79c3dfcda7f3ced1db5",
          "verification": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/verification.json",
          "version": "2026-11-22"
        },
        "scope": {
          "en": "Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events.",
          "ja": "U[0,1]でx²を積分。256の独立seedで解析積分・分散と比較し、Nの平方根に反比例するRMS誤差と区間被覆を確認。MCMC・希少事象は対象外。"
        },
        "shared_runner_cases": [
          "mc-integral"
        ],
        "terms": {
          "code": "MIT",
          "code_license": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/LICENSE",
          "content_and_data": "https://hrkoyama.github.io/rights/",
          "scope": {
            "en": "Original code is MIT. Inputs, numerical data, figures and prose retain the site’s item-specific terms. This registry does not expand reuse permissions.",
            "ja": "自作コードはMIT。入力・数値データ・図・本文はサイトの個別条件に従います。この台帳は利用許諾を拡大しません。"
          }
        },
        "units": {
          "en": "Dimensionless variables, coefficients and time as specified in input JSON; SIR uses population fractions.",
          "ja": "全変数・係数・時間は入力JSONに定めた無次元値。SIRは人口の割合。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000093",
      "NMA-S-000010",
      "nma-method-monte-carlo"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/17",
        "record_sha256": "ba213caf879880206c5b61a312e5c593b2c6049a4fd8fdc2ce2c4e07e6f47e78",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/monte-carlo/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/monte-carlo/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Monte Carlo: integral errors and interval coverage across 256 seeds",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000100"
    },
    "coverage": "Resource metadata for case mc-integral. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000100.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000100-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events.",
        "keywords": [
          "case",
          "mc-integral",
          "Monte Carlo：256 seedの積分誤差と区間被覆",
          "Monte Carlo: integral errors and interval coverage across 256 seeds",
          "monte-carlo",
          "NMA-C-000100"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Monte Carlo: integral errors and interval coverage across 256 seeds",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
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
  "id": "NMA-C-000100",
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
    "case",
    "mc-integral",
    "Monte Carlo：256 seedの積分誤差と区間被覆",
    "Monte Carlo: integral errors and interval coverage across 256 seeds",
    "monte-carlo",
    "NMA-C-000100"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Monte Carlo: integral errors and interval coverage across 256 seeds",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000100",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000093",
      "target_label": "Monte Carlo: integral errors and interval coverage across 256 seeds",
      "type": "references"
    },
    {
      "target": "NMA-S-000010",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-monte-carlo",
      "target_label": "Monte Carlo integration",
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

# Monte Carlo: integral errors and interval coverage across 256 seeds

Metadata record describing an atlas case resource. Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events.

## Identity and scope

- Card ID: NMA-C-000100
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/17
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

Monte Carlo：256 seedの積分誤差と区間被覆

U[0,1]でx²を積分。256の独立seedで解析積分・分散と比較し、Nの平方根に反比例するRMS誤差と区間被覆を確認。MCMC・希少事象は対象外。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000093 — Monte Carlo: integral errors and interval coverage across 256 seeds
- NMA-S-000010 — Shared numerical-methods package
- nma-method-monte-carlo — Monte Carlo integration
