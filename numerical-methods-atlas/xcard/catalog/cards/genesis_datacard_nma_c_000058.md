---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order.",
      "ja": "スカラー幾何Brown運動のEuler–Maruyama。粗細刻みと解析解で同じBrown運動を共有し、4096経路で強RMS誤差を測定。一般SDE・MCMC・弱収束次数は検証しない。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000058",
      "kind": "case",
      "legacy_ids": [
        "gbm-sde"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000058/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "4a9d4096098d6224a542286f06e91b44d6ff224b4d3282cdb56fc33ff445d932"
            },
            {
              "path": "code/model-benchmarks/2026-11-22/inputs/gbm-sde.json",
              "role": "input",
              "sha256": "5ecd024be23c56e943bae1d33a0b9ea335b27de994fad86bb03df8caff0152bc"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000058/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "af760198965df261ac117b3f3daec7139bb43c947952ba1d7b70981a573ead1d"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000058/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000058/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "aaa4829ff0205df75d54b87b98e75b714067a5c73c12351d1e9478f5a069ab6a"
            },
            {
              "path": "code/model-benchmarks/2026-11-22/inputs/gbm-sde.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "f1f55602082de000fdb03331126da3972ff21d5689f6aabb4e6c6bae98af3fbf"
            },
            {
              "path": "code/model-benchmarks/2026-11-22/results/gbm-sde/result.json",
              "role": "saved-result",
              "sha256": "cdbdb03a03861c2fbabf5aa736eebadd61fec49a103b7b27ea1d59917a771126"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Itô SDE: strong convergence with coupled Brownian paths",
            "ja": "Itô SDE：共有Brown運動による強収束"
          },
          "problem_refs": [
            "NMA-P-000048@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000010@00"
          ]
        }
      ]
    },
    "legacy_id": "gbm-sde",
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
      "en": "Itô SDE: strong convergence with coupled Brownian paths",
      "ja": "Itô SDE：共有Brown運動による強収束"
    },
    "original_metadata_description": {
      "en": "Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order.",
      "ja": "スカラー幾何Brown運動のEuler–Maruyama。粗細刻みと解析解で同じBrown運動を共有し、4096経路で強RMS誤差を測定。一般SDE・MCMC・弱収束次数は検証しない。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order.",
          "ja": "スカラー幾何Brown運動のEuler–Maruyama。粗細刻みと解析解で同じBrown運動を共有し、4096経路で強RMS誤差を測定。一般SDE・MCMC・弱収束次数は検証しない。"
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
            "expected": "5ecd024be23c56e943bae1d33a0b9ea335b27de994fad86bb03df8caff0152bc",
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
            "comparison": "maximum",
            "description": {
              "en": "finest_rms_error (fixed-input criterion)",
              "ja": "finest_rms_error（固定入力の条件）"
            },
            "id": "finest_rms_error-maximum",
            "pointer": "/metrics/finest_rms_error",
            "tolerance": 0.02
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "observed_orders (fixed-input criterion)",
              "ja": "observed_orders（固定入力の条件）"
            },
            "id": "observed_orders-minimum",
            "pointer": "/metrics/observed_orders",
            "tolerance": 0.35
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "observed_orders (fixed-input criterion)",
              "ja": "observed_orders（固定入力の条件）"
            },
            "id": "observed_orders-maximum",
            "pointer": "/metrics/observed_orders",
            "tolerance": 0.7
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "exact_sample_mean_z (fixed-input criterion)",
              "ja": "exact_sample_mean_z（固定入力の条件）"
            },
            "id": "exact_sample_mean_z-maximum",
            "pointer": "/metrics/exact_sample_mean_z",
            "tolerance": 4.0
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [
            "https://doi.org/10.1007/bf02846028"
          ],
          "title": {
            "en": "Itô SDE: strong convergence with coupled Brownian paths",
            "ja": "Itô SDE：共有Brown運動による強収束"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/gbm-sde/?lang=en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run.py --input inputs/gbm-sde.json --output output",
          "run_argv": [
            "python",
            "run.py",
            "--input",
            "inputs/gbm-sde.json",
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
        "execution_group": "gbm-sde",
        "expected_failures": [],
        "id": "gbm-sde",
        "inputs": {
          "path": "inputs/gbm-sde.json",
          "sha256": "5ecd024be23c56e943bae1d33a0b9ea335b27de994fad86bb03df8caff0152bc",
          "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/inputs/gbm-sde.json"
        },
        "method_ids": [
          "sde"
        ],
        "name": {
          "en": "Itô SDE: strong convergence with coupled Brownian paths",
          "ja": "Itô SDE：共有Brown運動による強収束"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "results/gbm-sde/result.json",
            "sha256": "cdbdb03a03861c2fbabf5aa736eebadd61fec49a103b7b27ea1d59917a771126",
            "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/results/gbm-sde/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "results/gbm-sde/solution.csv",
            "sha256": "5d551dec0e9ad699110e23c8ecc4aff157b917bef2df95877024671f0b8636f3",
            "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/results/gbm-sde/solution.csv"
          }
        ],
        "problem_id": "gbm-sde",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/sde/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/sde/"
        },
        "references": [
          {
            "description": {
              "en": "The existing reading chapter documents sources and review depth. Paper text is not redistributed.",
              "ja": "既存の解説章に出典と確認範囲を記載。論文本文は配布しません。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1007/bf02846028"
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
          "en": "Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order.",
          "ja": "スカラー幾何Brown運動のEuler–Maruyama。粗細刻みと解析解で同じBrown運動を共有し、4096経路で強RMS誤差を測定。一般SDE・MCMC・弱収束次数は検証しない。"
        },
        "shared_runner_cases": [
          "gbm-sde"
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
      "NMA-P-000048",
      "NMA-S-000010",
      "nma-method-sde"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/18",
        "record_sha256": "18232dd4429515a377e309bc37ca8da6dce2c2aae1e0b58bb5809b3dd95fe447",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/sde/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/sde/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order.",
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
      "title": "Itô SDE: strong convergence with coupled Brownian paths",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000058"
    },
    "coverage": "Resource metadata for case gbm-sde. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000058.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000058-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order.",
        "keywords": [
          "case",
          "gbm-sde",
          "Itô SDE：共有Brown運動による強収束",
          "Itô SDE: strong convergence with coupled Brownian paths",
          "sde",
          "NMA-C-000058"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Itô SDE: strong convergence with coupled Brownian paths",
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
  "id": "NMA-C-000058",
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
    "gbm-sde",
    "Itô SDE：共有Brown運動による強収束",
    "Itô SDE: strong convergence with coupled Brownian paths",
    "sde",
    "NMA-C-000058"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Itô SDE: strong convergence with coupled Brownian paths",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000058",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000048",
      "target_label": "Itô SDE: strong convergence with coupled Brownian paths",
      "type": "references"
    },
    {
      "target": "NMA-S-000010",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-sde",
      "target_label": "Stochastic differential equations",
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

# Itô SDE: strong convergence with coupled Brownian paths

Metadata record describing an atlas case resource. Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order.

## Identity and scope

- Card ID: NMA-C-000058
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/18
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

Itô SDE：共有Brown運動による強収束

スカラー幾何Brown運動のEuler–Maruyama。粗細刻みと解析解で同じBrown運動を共有し、4096経路で強RMS誤差を測定。一般SDE・MCMC・弱収束次数は検証しない。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000048 — Itô SDE: strong convergence with coupled Brownian paths
- NMA-S-000010 — Shared numerical-methods package
- nma-method-sde — Stochastic differential equations
