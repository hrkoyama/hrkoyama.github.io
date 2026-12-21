---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark. 192 fixed particles with positive masses; Plummer softening and the complete second-moment term including its trace, compared with direct summation using the identical kernel.",
      "ja": "孤立・軟化重力の静的な力の比較。軌道計算・周期系・実行速度の比較ではありません。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000009",
      "kind": "case",
      "legacy_ids": [
        "barnes-hut"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000009/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "e32c21afec2002cc072d87706b42d9994676efd4a479c99cf3f1193a41856426"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/input.json",
              "role": "input",
              "sha256": "28c1943856caba029f30fd344c5f790da8054b9028021ceddf935ed68c9e03f6"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000009/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "df9fd436f32a7c7337fc802810de23e8f7bf00aa7008a8c3987d110561ebdd6c"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000009/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000009/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "708c68469d001f0108f958ccaad4a38fcadab3b56a293a36b27aed17784da633"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/input.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "5b5128c3aa783926332757f82f960cfaa8766479ac2ec5e7ba8f8dbab60a05d3"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/reference/result.json",
              "role": "reference",
              "sha256": "336b48a0bbfc8b6ae9abd4be86c366917885875fbd85f1033864dadeeff257ab"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/reference/result.json",
              "role": "saved-result",
              "sha256": "336b48a0bbfc8b6ae9abd4be86c366917885875fbd85f1033864dadeeff257ab"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Barnes–Hut: 192 particles against direct summation",
            "ja": "Barnes–Hut：192粒子と直接和の比較"
          },
          "problem_refs": [
            "NMA-P-000069@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@00"
          ]
        }
      ]
    },
    "legacy_id": "barnes-hut",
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
      "en": "Barnes–Hut: 192 particles against direct summation",
      "ja": "Barnes–Hut：192粒子と直接和の比較"
    },
    "original_metadata_description": {
      "en": "Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark.",
      "ja": "孤立・軟化重力の静的な力の比較。軌道計算・周期系・実行速度の比較ではありません。"
    },
    "records": [
      {
        "assumptions": {
          "en": "192 fixed particles with positive masses; Plummer softening and the complete second-moment term including its trace, compared with direct summation using the identical kernel.",
          "ja": "正の質量を持つ固定192粒子。Plummer軟化、traceを含む完全な二次モーメント項を使い、同じ核の直接和を参照。"
        },
        "boundaries": {
          "en": "3D isolated boundaries, not periodic.",
          "ja": "3次元孤立境界。周期境界ではない。"
        },
        "checks": [
          {
            "comparison": "equals",
            "description": {
              "en": "Particle count",
              "ja": "粒子数"
            },
            "expected": 192,
            "id": "particle-count",
            "pointer": "/particles"
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Relative RMS force error against direct sum",
              "ja": "直接和に対する相対RMS力誤差"
            },
            "id": "relative-force-error",
            "pointer": "/relative_rms_force_error",
            "tolerance": 0.05
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Maximum fully-opened tree/direct difference",
              "ja": "完全に開いたツリーと直接和の最大差"
            },
            "id": "fully-opened-error",
            "pointer": "/fully_opened_max_absolute_error",
            "tolerance": 2e-13
          },
          {
            "comparison": "all_true",
            "description": {
              "en": "Runner validation flags",
              "ja": "runnerの検証結果"
            },
            "id": "reported-checks",
            "pointer": "/checks"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "Executed input hash",
              "ja": "実行に用いた入力ハッシュ"
            },
            "expected": "28c1943856caba029f30fd344c5f790da8054b9028021ceddf935ed68c9e03f6",
            "id": "input-provenance",
            "pointer": "/input_sha256"
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [
            "https://doi.org/10.1038/324446a0"
          ],
          "title": {
            "en": "Barnes–Hut: 192 particles against direct summation",
            "ja": "Barnes–Hut：192粒子と直接和の比較"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#barnes-hut-en",
          "version": "2026-11-21"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python examples/barnes-hut/run.py --input examples/barnes-hut/input.json --output output",
          "run_argv": [
            "python",
            "examples/barnes-hut/run.py",
            "--input",
            "examples/barnes-hut/input.json",
            "--output",
            "{output}"
          ],
          "tests": "python -m pytest -q tests/test_particle_gravity.py",
          "tests_argv": [
            "python",
            "-m",
            "pytest",
            "-q",
            "tests/test_particle_gravity.py"
          ]
        },
        "dependencies": {
          "core": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/requirements.txt",
          "plotting": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/requirements.txt",
          "testing": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/requirements.txt"
        },
        "execution_group": "barnes-hut",
        "expected_failures": [],
        "id": "barnes-hut",
        "inputs": {
          "path": "examples/barnes-hut/input.json",
          "sha256": "28c1943856caba029f30fd344c5f790da8054b9028021ceddf935ed68c9e03f6",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/input.json"
        },
        "method_ids": [
          "barnes-hut"
        ],
        "name": {
          "en": "Barnes–Hut: 192 particles against direct summation",
          "ja": "Barnes–Hut：192粒子と直接和の比較"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "examples/barnes-hut/reference/result.json",
            "sha256": "336b48a0bbfc8b6ae9abd4be86c366917885875fbd85f1033864dadeeff257ab",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/reference/result.json"
          },
          {
            "format": "csv",
            "generated_path": "forces.csv",
            "id": "forces",
            "path": "examples/barnes-hut/reference/forces.csv",
            "sha256": "f7d88b05718203b27b961d2c6247c7aef121ffbdaee1222ba9c2c33b93a2d2a2",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/reference/forces.csv"
          }
        ],
        "problem_id": "isolated-particles",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=en",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=ja"
        },
        "references": [
          {
            "description": {
              "en": "Same-Plummer-kernel direct sum, distinguishing fully opened tree agreement from approximation error.",
              "ja": "同じPlummer核の直接和。完全に開いたツリーとの一致と近似力の誤差を分ける。"
            },
            "type": "same-kernel-direct-sum",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/reference/result.json"
          },
          {
            "description": {
              "en": "Original method publication: A hierarchical O(N log N) force-calculation algorithm (1986)",
              "ja": "原法の文献：A hierarchical O(N log N) force-calculation algorithm (1986)"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1038/324446a0"
          }
        ],
        "release": {
          "archive_directory": "atlas-code-2026-11-21",
          "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/atlas-code-2026-11-21.zip",
          "family": "numerical-methods-atlas",
          "manifest": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/source-manifest.json",
          "manifest_sha256": "af57327b5aaec0a62c76fde23e1b8da750abd6d07abe5d4593a3f7ad45907c63",
          "sha256": "f17c0cfcf6956a2677dcdc874235806ae9c5453514be02e6d3274732bcdebe4f",
          "verification": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/verification.json",
          "version": "2026-11-21"
        },
        "scope": {
          "en": "Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark.",
          "ja": "孤立・軟化重力の静的な力の比較。軌道計算・周期系・実行速度の比較ではありません。"
        },
        "shared_runner_cases": [
          "barnes-hut"
        ],
        "terms": {
          "code": "MIT",
          "code_license": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/LICENSE",
          "content_and_data": "https://hrkoyama.github.io/rights/",
          "scope": {
            "en": "Original code is MIT. Inputs, numerical data, figures and prose retain the site’s item-specific terms. This registry does not expand reuse permissions.",
            "ja": "自作コードはMIT。入力・数値データ・図・本文はサイトの個別条件に従います。この台帳は利用許諾を拡大しません。"
          }
        },
        "units": {
          "en": "Dimensionless, G=1, softening 0.03; preserve input length and mass conventions.",
          "ja": "無次元、G=1、軟化長0.03。入力の長さ・質量の規約を保持。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000069",
      "NMA-S-000012",
      "nma-method-barnes-hut"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/0",
        "record_sha256": "3e161ad80ad5d0eda3093c2ab728dbeea29b9f6f706156b2f7179cc668707f86",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=en",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=ja"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark. 192 fixed particles with positive masses; Plummer softening and the complete second-moment term including its trace, compared with direct summation using the identical kernel.",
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
      "title": "Barnes–Hut: 192 particles against direct summation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000009"
    },
    "coverage": "Resource metadata for case barnes-hut. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000009.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000009-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark. 192 fixed particles with positive masses; Plummer softening and the complete second-moment term including its trace, compared with direct summation using the identical kernel.",
        "keywords": [
          "case",
          "barnes-hut",
          "Barnes–Hut：192粒子と直接和の比較",
          "Barnes–Hut: 192 particles against direct summation",
          "NMA-C-000009"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Barnes–Hut: 192 particles against direct summation",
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
  "id": "NMA-C-000009",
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
    "barnes-hut",
    "Barnes–Hut：192粒子と直接和の比較",
    "Barnes–Hut: 192 particles against direct summation",
    "NMA-C-000009"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Barnes–Hut: 192 particles against direct summation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000009",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000069",
      "target_label": "Isolated softened particle gravity: tree versus direct sum",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-barnes-hut",
      "target_label": "Barnes–Hut octree",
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

# Barnes–Hut: 192 particles against direct summation

Metadata record describing an atlas case resource. Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark. 192 fixed particles with positive masses; Plummer softening and the complete second-moment term including its trace, compared with direct summation using the identical kernel.

## Identity and scope

- Card ID: NMA-C-000009
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/0
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

Barnes–Hut：192粒子と直接和の比較

孤立・軟化重力の静的な力の比較。軌道計算・周期系・実行速度の比較ではありません。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000069 — Isolated softened particle gravity: tree versus direct sum
- NMA-S-000012 — Shared numerical-methods package
- nma-method-barnes-hut — Barnes–Hut octree
