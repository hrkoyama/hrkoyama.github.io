---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Fixed small nonlinear systems separate the original residual from a left-scaled merit and check a Euclidean Cauchy–Gauss–Newton dogleg with every rejected trial retained. Only six required-root controls and declared diagnostic starts are covered. No exact optimal trust-region subproblem, all-start guarantee, PETSc implementation equivalence or large-scale performance is claimed.",
      "ja": "固定した小非線形系で、原残差と左スケールmeritを分け、Euclidean Cauchy–Gauss–Newton doglegと全拒否試行を検証します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "dogleg-trust-region",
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
      "en": "Dogleg trust regions for fixed small systems",
      "ja": "小固定系のdogleg信頼領域法"
    },
    "original_metadata_description": {
      "en": "Fixed small nonlinear systems separate the original residual from a left-scaled merit and check a Euclidean Cauchy–Gauss–Newton dogleg with every rejected trial retained.",
      "ja": "固定した小非線形系で、原残差と左スケールmeritを分け、Euclidean Cauchy–Gauss–Newton doglegと全拒否試行を検証します。"
    },
    "records": [
      {
        "aliases": [
          "信頼領域",
          "dogleg",
          "ドッグレッグ",
          "trust region",
          "Cauchy Gauss Newton"
        ],
        "assumptions": [
          "Real small systems with a fixed positive diagonal residual scaling; the trust radius uses the unscaled Euclidean state norm.",
          "The Gauss–Newton endpoint is the minimum-norm SVD least-squares solution under the fixed rank cutoff; the other endpoint is the Cauchy step.",
          "Accept only a positive model decrease, positive actual decrease and rho >= .1; all radius/domain/model/iteration failures are explicit."
        ],
        "assumptions_ja": [
          "固定した正の対角残差スケーリングを持つ小さな実数系。trust radiusは変数のEuclideanノルムです。",
          "Gauss–Newton端点は固定rank cutoffの最小ノルムSVD最小二乗解、他端はCauchy stepです。",
          "正の予測減少・正の実減少とρ≥.1を要求し、半径/領域/model/反復上限の失敗を明示します。"
        ],
        "boundary_conditions": "The method has no intrinsic physical boundary. Rosenbrock controls are algebraic; the related Bratu fixture has zero Dirichlet endpoints on[0,1].",
        "boundary_conditions_ja": "方法固有の物理境界はありません。Rosenbrockは代数系で、関連Bratu固定例は[0,1]両端零Dirichletです。",
        "code_mapping_scope": "Maps only to this dedicated globalization-controls release; no execution is borrowed from existing Bratu continuation or JFNK.",
        "code_mapping_scope_ja": "今回の専用globalization-controls配布だけに対応し、既存Bratu継続やJFNKの実行を借用しません。",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "globalization-difficult-starts"
          ],
          "edition": "2026-11-24",
          "group": "globalization-controls"
        },
        "depth_scope": {
          "en": "Fixed small nonlinear systems separate the original residual from a left-scaled merit and check a Euclidean Cauchy–Gauss–Newton dogleg with every rejected trial retained.",
          "ja": "固定した小非線形系で、原残差と左スケールmeritを分け、Euclidean Cauchy–Gauss–Newton doglegと全拒否試行を検証します。"
        },
        "group": {
          "en": "Linear & nonlinear solvers",
          "id": "solvers",
          "ja": "線形・非線形解法"
        },
        "id": "dogleg-trust-region",
        "limitations": {
          "en": "Only six required-root controls and declared diagnostic starts are covered. No exact optimal trust-region subproblem, all-start guarantee, PETSc implementation equivalence or large-scale performance is claimed.",
          "ja": "固定6必須rootと診断startの比較だけです。正確なTR部分問題解・全初期値成功・PETSc実装同等・大規模性能を保証しません。"
        },
        "metadata_review": {
          "level": "Canonical source main, fixed numerical gates and independently extracted ZIP pytest/main passed for the declared small controls (16 pytest tests). Selected official source scope is disclosed; general all-start convergence and large-scale performance remain unverified.",
          "on": "2026-11-24",
          "supplemental_review": {
            "level": "Frozen fixed inputs, independently reviewed references and criteria, actual pytest/main and independently extracted ZIP. See release-specific scope and retained failure history.",
            "on": "2026-11-24"
          }
        },
        "name": {
          "en": "Dogleg trust regions for fixed small systems",
          "ja": "小固定系のdogleg信頼領域法"
        },
        "next_deliverable": {
          "en": "Separately qualify larger sparse systems, other fixed radii/scales and broader nonlinear models with new inputs and references; no all-start convergence guarantee is claimed.",
          "ja": "より大きい疎系、別の固定半径・尺度、一般の非線形モデルは、入力と参照を別途固定して検証します。全初期値での収束を保証しません。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/nonlinear-equation-steps/#dogleg-trust-region",
          "ja": "/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#dogleg-trust-region"
        },
        "references": [
          {
            "accessed_on": "2026-11-24",
            "displayed_version": "3.26.1",
            "full_text_read_by_integration_author": false,
            "label": "SNES: Nonlinear Solvers",
            "note": "The source owner records this selected reading: Read nonlinear solver categories, stopping/domain-error distinctions and selected line-search/trust-region descriptions. Our fixed Euclidean dogleg and Delta0=1 are independently specified; not asserted to reproduce PETSc defaults. Unread: MINPACK original report/paper, PETSc solver implementation source, Full manual outside named sections. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "official-documentation-selected-sections",
            "role": "selected-official-method-scope",
            "scope": "The source owner records this selected reading: Read nonlinear solver categories, stopping/domain-error distinctions and selected line-search/trust-region descriptions. Our fixed Euclidean dogleg and Delta0=1 are independently specified; not asserted to reproduce PETSc defaults. Unread: MINPACK original report/paper, PETSc solver implementation source, Full manual outside named sections. Publication year is not established; display n.d. Access date is separate.",
            "title": "SNES: Nonlinear Solvers",
            "url": "https://petsc.org/release/manual/snes/"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Fixed small nonlinear systems separate the original residual from a left-scaled merit and check a Euclidean Cauchy–Gauss–Newton dogleg with every rejected trial retained.",
          "ja": "固定した小非線形系で、原残差と左スケールmeritを分け、Euclidean Cauchy–Gauss–Newton doglegと全拒否試行を検証します。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "No all-start guarantee, universal method ranking or equivalence to PETSc implementation.",
                "ja": "全初期値の成功や手法の普遍的優越、PETSc実装との一致を保証しません。"
              }
            ],
            "release": {
              "case_ids": [
                "globalization-difficult-starts"
              ],
              "edition": "2026-11-24",
              "group": "globalization-controls"
            },
            "scope": {
              "en": "Additional fixed examples: Line search and trust regions from the same difficult starts. See each release for assumptions and checked scope.",
              "ja": "追加固定例：同じ難しい初期値に対する線探索と信頼領域。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
        "units": "Dimensionless fixtures; residual scaling is explicit and does not alter the original root tolerance.",
        "units_ja": "無次元固定例。残差スケールを明示し、原残差の根判定は変えません。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/158",
        "record_sha256": "470d758b39f9ce45cb64cfc9ce37fe085b70df2d0af74006bc957366eec146a1",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/nonlinear-equation-steps/#dogleg-trust-region",
      "ja": "/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#dogleg-trust-region"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Fixed small nonlinear systems separate the original residual from a left-scaled merit and check a Euclidean Cauchy–Gauss–Newton dogleg with every rejected trial retained. Only six required-root controls and declared diagnostic starts are covered. No exact optimal trust-region subproblem, all-start guarantee, PETSc implementation equivalence or large-scale performance is claimed.",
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
      "title": "Dogleg trust regions for fixed small systems",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-dogleg-trust-region"
    },
    "coverage": "Resource metadata for method dogleg-trust-region. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_dogleg_trust_region.md",
        "id": {
          "type": "local",
          "value": "nma-method-dogleg-trust-region-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Fixed small nonlinear systems separate the original residual from a left-scaled merit and check a Euclidean Cauchy–Gauss–Newton dogleg with every rejected trial retained. Only six required-root controls and declared diagnostic starts are covered. No exact optimal trust-region subproblem, all-start guarantee, PETSc implementation equivalence or large-scale performance is claimed.",
        "keywords": [
          "method",
          "dogleg-trust-region",
          "小固定系のdogleg信頼領域法",
          "Dogleg trust regions for fixed small systems",
          "信頼領域",
          "dogleg",
          "ドッグレッグ",
          "trust region",
          "Cauchy Gauss Newton",
          "nma-method-dogleg-trust-region"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Dogleg trust regions for fixed small systems",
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
  "id": "nma-method-dogleg-trust-region",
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
    "dogleg-trust-region",
    "小固定系のdogleg信頼領域法",
    "Dogleg trust regions for fixed small systems",
    "信頼領域",
    "dogleg",
    "ドッグレッグ",
    "trust region",
    "Cauchy Gauss Newton",
    "nma-method-dogleg-trust-region"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Dogleg trust regions for fixed small systems",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-dogleg-trust-region",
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

# Dogleg trust regions for fixed small systems

Metadata record describing an atlas method resource. Fixed small nonlinear systems separate the original residual from a left-scaled merit and check a Euclidean Cauchy–Gauss–Newton dogleg with every rejected trial retained. Only six required-root controls and declared diagnostic starts are covered. No exact optimal trust-region subproblem, all-start guarantee, PETSc implementation equivalence or large-scale performance is claimed.

## Identity and scope

- Card ID: nma-method-dogleg-trust-region
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/158
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

小固定系のdogleg信頼領域法

固定した小非線形系で、原残差と左スケールmeritを分け、Euclidean Cauchy–Gauss–Newton doglegと全拒否試行を検証します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
