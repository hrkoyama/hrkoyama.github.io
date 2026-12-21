---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.",
      "ja": "無次元の単一個体群。RK4を全出力時刻で解析解と比較し、非負性と刻み幅の収束を確認。反応拡散・複数種は対象外。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000094",
      "kind": "case",
      "legacy_ids": [
        "logistic-growth"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000094/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "acc13b41cecd8a64fade41a47f8123b57dc47cbb0bbb37bbb1e327bf4a14dc66"
            },
            {
              "path": "code/model-benchmarks/2026-11-22/inputs/logistic-growth.json",
              "role": "input",
              "sha256": "17fba8b04671f6d5e28e5d296c221ce90377a0947c0c96a80d5d4c3a81fa07cb"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000094/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "449c1bb236a9a79b8520863805295c4a57860bb6637c6cb5f8117d329dd71b06"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000094/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000094/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "c6aad7a8f6a617ce2107a483d2a1baca75e32ef08051651b1ed74b82da96b033"
            },
            {
              "path": "code/model-benchmarks/2026-11-22/inputs/logistic-growth.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "fc7edc625f5f247173380f3d8c6e1928413afa0558bb3c9880caeaea21d314c3"
            },
            {
              "path": "code/model-benchmarks/2026-11-22/results/logistic-growth/result.json",
              "role": "saved-result",
              "sha256": "4991cd0ef46e069581a131f995fb9bdb65251d9d59923b89abb2b4a14cbfe30d"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Logistic growth: analytic solution and time refinement",
            "ja": "ロジスティック増殖：解析解と刻み幅の収束"
          },
          "problem_refs": [
            "NMA-P-000086@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000010@00"
          ]
        }
      ]
    },
    "legacy_id": "logistic-growth",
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
      "en": "Logistic growth: analytic solution and time refinement",
      "ja": "ロジスティック増殖：解析解と刻み幅の収束"
    },
    "original_metadata_description": {
      "en": "One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.",
      "ja": "無次元の単一個体群。RK4を全出力時刻で解析解と比較し、非負性と刻み幅の収束を確認。反応拡散・複数種は対象外。"
    },
    "records": [
      {
        "assumptions": {
          "en": "One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.",
          "ja": "無次元の単一個体群。RK4を全出力時刻で解析解と比較し、非負性と刻み幅の収束を確認。反応拡散・複数種は対象外。"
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
            "expected": "17fba8b04671f6d5e28e5d296c221ce90377a0947c0c96a80d5d4c3a81fa07cb",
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
              "en": "finest_max_error (fixed-input criterion)",
              "ja": "finest_max_error（固定入力の条件）"
            },
            "id": "finest_max_error-maximum",
            "pointer": "/metrics/finest_max_error",
            "tolerance": 2e-06
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "observed_orders (fixed-input criterion)",
              "ja": "observed_orders（固定入力の条件）"
            },
            "id": "observed_orders-minimum",
            "pointer": "/metrics/observed_orders",
            "tolerance": 3.7
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [
            "https://doi.org/10.3406/marb.1847.3457"
          ],
          "title": {
            "en": "Logistic growth: analytic solution and time refinement",
            "ja": "ロジスティック増殖：解析解と刻み幅の収束"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/logistic-growth/?lang=en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run.py --input inputs/logistic-growth.json --output output",
          "run_argv": [
            "python",
            "run.py",
            "--input",
            "inputs/logistic-growth.json",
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
        "execution_group": "logistic-growth",
        "expected_failures": [],
        "id": "logistic-growth",
        "inputs": {
          "path": "inputs/logistic-growth.json",
          "sha256": "17fba8b04671f6d5e28e5d296c221ce90377a0947c0c96a80d5d4c3a81fa07cb",
          "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/inputs/logistic-growth.json"
        },
        "method_ids": [
          "rk4"
        ],
        "name": {
          "en": "Logistic growth: analytic solution and time refinement",
          "ja": "ロジスティック増殖：解析解と刻み幅の収束"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "results/logistic-growth/result.json",
            "sha256": "4991cd0ef46e069581a131f995fb9bdb65251d9d59923b89abb2b4a14cbfe30d",
            "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/results/logistic-growth/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "results/logistic-growth/solution.csv",
            "sha256": "bff920222491f9c2622b527b9495ef25c497df1c14a6009656fa581be08e2104",
            "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/results/logistic-growth/solution.csv"
          }
        ],
        "problem_id": "logistic-growth",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/biological-models/#01-1838-logistic-population-growth",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/biological-models/#01-1838-logistic-population-growth"
        },
        "references": [
          {
            "description": {
              "en": "The existing reading chapter documents sources and review depth. Paper text is not redistributed.",
              "ja": "既存の解説章に出典と確認範囲を記載。論文本文は配布しません。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.3406/marb.1847.3457"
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
          "en": "One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.",
          "ja": "無次元の単一個体群。RK4を全出力時刻で解析解と比較し、非負性と刻み幅の収束を確認。反応拡散・複数種は対象外。"
        },
        "shared_runner_cases": [
          "logistic-growth"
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
      "NMA-P-000086",
      "NMA-S-000010",
      "nma-method-rk4"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/15",
        "record_sha256": "701ad52f4e5607887828c3fed199b38cebae12e66a313278eb093ee8ff72a400",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/biological-models/#01-1838-logistic-population-growth",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/biological-models/#01-1838-logistic-population-growth"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.",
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
      "title": "Logistic growth: analytic solution and time refinement",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000094"
    },
    "coverage": "Resource metadata for case logistic-growth. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000094.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000094-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.",
        "keywords": [
          "case",
          "logistic-growth",
          "ロジスティック増殖：解析解と刻み幅の収束",
          "Logistic growth: analytic solution and time refinement",
          "rk4",
          "NMA-C-000094"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Logistic growth: analytic solution and time refinement",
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
  "id": "NMA-C-000094",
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
    "logistic-growth",
    "ロジスティック増殖：解析解と刻み幅の収束",
    "Logistic growth: analytic solution and time refinement",
    "rk4",
    "NMA-C-000094"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Logistic growth: analytic solution and time refinement",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000094",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000086",
      "target_label": "Logistic growth: analytic solution and time refinement",
      "type": "references"
    },
    {
      "target": "NMA-S-000010",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-rk4",
      "target_label": "Classical RK4",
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

# Logistic growth: analytic solution and time refinement

Metadata record describing an atlas case resource. One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.

## Identity and scope

- Card ID: NMA-C-000094
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/15
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

ロジスティック増殖：解析解と刻み幅の収束

無次元の単一個体群。RK4を全出力時刻で解析解と比較し、非負性と刻み幅の収束を確認。反応拡散・複数種は対象外。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000086 — Logistic growth: analytic solution and time refinement
- NMA-S-000010 — Shared numerical-methods package
- nma-method-rk4 — Classical RK4
