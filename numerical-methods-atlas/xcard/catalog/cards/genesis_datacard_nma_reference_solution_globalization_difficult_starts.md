---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Globalization from identical starts: analytic controls and discrete Bratu corrections\". Fixed real dimensionless systems: two Rosenbrock starts and two residual scalings, plus three starts for a 31-interior-node Dirichlet Bratu problem at lambda 3, compared by three methods. The Euclidean state radius is distinct from residual scaling. The primary reference is a numerical discrete correction. The known Rosenbrock root and rational/high-precision dogleg components are separate analytic controls; Bratu uses an independently assembled discrete Jacobian correction and original residual. No continuum family is an exact discrete root. Required-root rows, diagnostic starts, stationary nonroots and domain rejection remain distinct; no all-start guarantee. Reference type: numerical-reference. Model identifier: finite-dimensional-nonlinear-map. Reference formula: F_R(x,y)=(10(y-x^2),1-x)^\\top,\\quad (x_*,y_*)=(1,1);\\quad \\phi=\\tfrac12\\|SF\\|_2^2,\\quad J_h\\delta=-F_h. Published parameters: {\"Bratu_interior_nodes\": 31, \"Bratu_lambda\": 3, \"Bratu_start_amplitudes\": [0, 4, 8], \"Rosenbrock_dimension\": 2, \"case_id\": \"globalization-difficult-starts\", \"inputs_sha256\": \"04ee3e49e6e2192ee4e58ae20e03905fc56f0c793ce4bbf7d00c13ae3586a9fb\", \"methods\": [\"full Newton diagnostic\", \"Armijo Newton\", \"Euclidean dogleg\"], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"globalization-controls\", \"sha256\": \"04ee3e49e6e2192ee4e58ae20e03905fc56f0c793ce4bbf7d00c13ae3586a9fb\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/inputs.json\"}}."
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
    "legacy_id": "globalization-difficult-starts",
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
      "en": "Globalization from identical starts: analytic controls and discrete Bratu corrections",
      "ja": "同一初期値の大域化：解析対照と離散Bratu修正"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution globalization-difficult-starts. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Fixed real dimensionless systems: two Rosenbrock starts and two residual scalings, plus three starts for a 31-interior-node Dirichlet Bratu problem at lambda 3, compared by three methods. The Euclidean state radius is distinct from residual scaling.",
          "ja": "実数・無次元の固定系。Rosenbrockの2初期値と2残差スケール、31内点・λ=3の同次Dirichlet Bratuの3初期値を3法で比較します。状態半径はEuclideanで、残差スケールとは別です。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "displayed_version": "3.26.1",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Read nonlinear solver categories, stopping/domain-error distinctions and selected line-search/trust-region descriptions. Our fixed Euclidean dogleg and Delta0=1 are independently specified; not asserted to reproduce PETSc defaults. Unread: MINPACK original report/paper, PETSc solver implementation source, Full manual outside named sections. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "official-documentation-selected-sections",
            "role": "selected-official-method-scope",
            "title": "SNES: Nonlinear Solvers",
            "url": "https://petsc.org/release/manual/snes/"
          }
        ],
        "components": [
          "original residual",
          "state or correction error",
          "merit reduction",
          "trial/radius ledger"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "system",
        "formula": "F_R(x,y)=(10(y-x^2),1-x)^\\top,\\quad (x_*,y_*)=(1,1);\\quad \\phi=\\tfrac12\\|SF\\|_2^2,\\quad J_h\\delta=-F_h.",
        "id": "globalization-difficult-starts",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "finite-dimensional-nonlinear-map",
        "parameters": {
          "Bratu_interior_nodes": 31,
          "Bratu_lambda": 3,
          "Bratu_start_amplitudes": [
            0,
            4,
            8
          ],
          "Rosenbrock_dimension": 2,
          "case_id": "globalization-difficult-starts",
          "inputs_sha256": "04ee3e49e6e2192ee4e58ae20e03905fc56f0c793ce4bbf7d00c13ae3586a9fb",
          "methods": [
            "full Newton diagnostic",
            "Armijo Newton",
            "Euclidean dogleg"
          ],
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "",
            "member": "inputs.json",
            "registry_group": "globalization-controls",
            "sha256": "04ee3e49e6e2192ee4e58ae20e03905fc56f0c793ce4bbf7d00c13ae3586a9fb",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-globalization-controls/#globalization-difficult-starts",
          "ja": "/numerical-methods-atlas/ja/read/validation-globalization-controls/#globalization-difficult-starts"
        },
        "reference_scope": "The primary reference is a numerical discrete correction. The known Rosenbrock root and rational/high-precision dogleg components are separate analytic controls; Bratu uses an independently assembled discrete Jacobian correction and original residual. No continuum family is an exact discrete root. Required-root rows, diagnostic starts, stationary nonroots and domain rejection remain distinct; no all-start guarantee.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/globalization-difficult-starts/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/globalization-difficult-starts/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/atlas-globalization-controls-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=ja"
                },
                "id": "globalization-difficult-starts",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "newton",
                  "dogleg-trust-region"
                ],
                "name": {
                  "en": "Line search and trust regions from the same difficult starts",
                  "ja": "同じ難しい初期値に対する線探索と信頼領域"
                },
                "scope": {
                  "en": "Compare Newton, Armijo and dogleg from identical fixed starts, distinguishing roots from stationary nonroots and budget exhaustion.",
                  "ja": "同じ固定初期値からNewton・Armijo・doglegを比較し、真の根と非根停留・予算終了を区別します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/globalization-difficult-starts/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/globalization-difficult-starts/?lang=ja"
            },
            "id": "globalization-difficult-starts",
            "image": {
              "caption": {
                "en": "Saved paths from identical starts, original residuals, trust radii and measured evaluation counts. Failures and nonconvergence remain explicit. Plot axes describe finite-dimensional variables, iterations or diagnostics, not a physical spatial dimension or PDE boundary.",
                "ja": "同一初期値の保存経路、原残差、trust radiusと実測評価回数。失敗・非収束は別記します。 図の座標は有限次元の変数・反復・診断で、物理空間の次元やPDE境界を表しません。"
              },
              "height": 720,
              "sha256": "3bf21a53385abb412ec8cf23b3381150e15c0ab9a0aaebb7816bede00c08fca9",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts-preview.png",
              "width": 990
            },
            "name": {
              "en": "Line search and trust regions from the same difficult starts",
              "ja": "同じ難しい初期値に対する線探索と信頼領域"
            },
            "note": {
              "en": "No all-start guarantee, universal method ranking or equivalence to PETSc implementation.",
              "ja": "全初期値の成功や手法の普遍的優越、PETSc実装との一致を保証しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://petsc.org/release/manual/snes/"
        ],
        "title": {
          "en": "Globalization from identical starts: analytic controls and discrete Bratu corrections",
          "ja": "同一初期値の大域化：解析対照と離散Bratu修正"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=en#globalization-difficult-starts-en-measurements",
          "ja": "/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=ja#globalization-difficult-starts-ja-measurements"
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
        "pointer": "/cases/83",
        "record_sha256": "3ee8d5865a43f40d60b5dd4dec7f47c48018f62d5eb8d2591fb68d99fa7c7023",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-globalization-controls/#globalization-difficult-starts",
      "ja": "/numerical-methods-atlas/ja/read/validation-globalization-controls/#globalization-difficult-starts"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Globalization from identical starts: analytic controls and discrete Bratu corrections\". Fixed real dimensionless systems: two Rosenbrock starts and two residual scalings, plus three starts for a 31-interior-node Dirichlet Bratu problem at lambda 3, compared by three methods. The Euclidean state radius is distinct from residual scaling. The primary reference is a numerical discrete correction. The known Rosenbrock root and rational/high-precision dogleg components are separate analytic controls; Bratu uses an independently assembled discrete Jacobian correction and original residual. No continuum family is an exact discrete root. Required-root rows, diagnostic starts, stationary nonroots and domain rejection remain distinct; no all-start guarantee. Reference type: numerical-reference. Model identifier: finite-dimensional-nonlinear-map. Reference formula: F_R(x,y)=(10(y-x^2),1-x)^\\top,\\quad (x_*,y_*)=(1,1);\\quad \\phi=\\tfrac12\\|SF\\|_2^2,\\quad J_h\\delta=-F_h. Published parameters: {\"Bratu_interior_nodes\": 31, \"Bratu_lambda\": 3, \"Bratu_start_amplitudes\": [0, 4, 8], \"Rosenbrock_dimension\": 2, \"case_id\": \"globalization-difficult-starts\", \"inputs_sha256\": \"04ee3e49e6e2192ee4e58ae20e03905fc56f0c793ce4bbf7d00c13ae3586a9fb\", \"methods\": [\"full Newton diagnostic\", \"Armijo Newton\", \"Euclidean dogleg\"], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"globalization-controls\", \"sha256\": \"04ee3e49e6e2192ee4e58ae20e03905fc56f0c793ce4bbf7d00c13ae3586a9fb\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/inputs.json\"}}.",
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
      "title": "Globalization from identical starts: analytic controls and discrete Bratu corrections",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-globalization-difficult-starts"
    },
    "coverage": "Resource metadata for reference-solution globalization-difficult-starts. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_globalization_difficult_starts.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-globalization-difficult-starts-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Globalization from identical starts: analytic controls and discrete Bratu corrections\". Fixed real dimensionless systems: two Rosenbrock starts and two residual scalings, plus three starts for a 31-interior-node Dirichlet Bratu problem at lambda 3, compared by three methods. The Euclidean state radius is distinct from residual scaling. The primary reference is a numerical discrete correction. The known Rosenbrock root and rational/high-precision dogleg components are separate analytic controls; Bratu uses an independently assembled discrete Jacobian correction and original residual. No continuum family is an exact discrete root. Required-root rows, diagnostic starts, stationary nonroots and domain rejection remain distinct; no all-start guarantee. Reference type: numerical-reference. Model identifier: finite-dimensional-nonlinear-map. Reference formula: F_R(x,y)=(10(y-x^2),1-x)^\\top,\\quad (x_*,y_*)=(1,1);\\quad \\phi=\\tfrac12\\|SF\\|_2^2,\\quad J_h\\delta=-F_h. Published parameters: {\"Bratu_interior_nodes\": 31, \"Bratu_lambda\": 3, \"Bratu_start_amplitudes\": [0, 4, 8], \"Rosenbrock_dimension\": 2, \"case_id\": \"globalization-difficult-starts\", \"inputs_sha256\": \"04ee3e49e6e2192ee4e58ae20e03905fc56f0c793ce4bbf7d00c13ae3586a9fb\", \"methods\": [\"full Newton diagnostic\", \"Armijo Newton\", \"Euclidean dogleg\"], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"globalization-controls\", \"sha256\": \"04ee3e49e6e2192ee4e58ae20e03905fc56f0c793ce4bbf7d00c13ae3586a9fb\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "globalization-difficult-starts",
          "同一初期値の大域化：解析対照と離散Bratu修正",
          "Globalization from identical starts: analytic controls and discrete Bratu corrections",
          "nma-reference-solution-globalization-difficult-starts"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Globalization from identical starts: analytic controls and discrete Bratu corrections",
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
  "id": "nma-reference-solution-globalization-difficult-starts",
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
    "globalization-difficult-starts",
    "同一初期値の大域化：解析対照と離散Bratu修正",
    "Globalization from identical starts: analytic controls and discrete Bratu corrections",
    "nma-reference-solution-globalization-difficult-starts"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Globalization from identical starts: analytic controls and discrete Bratu corrections",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-globalization-difficult-starts",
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

# Globalization from identical starts: analytic controls and discrete Bratu corrections

NaN metadata entry for the reference solution "Globalization from identical starts: analytic controls and discrete Bratu corrections". Fixed real dimensionless systems: two Rosenbrock starts and two residual scalings, plus three starts for a 31-interior-node Dirichlet Bratu problem at lambda 3, compared by three methods. The Euclidean state radius is distinct from residual scaling. The primary reference is a numerical discrete correction. The known Rosenbrock root and rational/high-precision dogleg components are separate analytic controls; Bratu uses an independently assembled discrete Jacobian correction and original residual. No continuum family is an exact discrete root. Required-root rows, diagnostic starts, stationary nonroots and domain rejection remain distinct; no all-start guarantee. Reference type: numerical-reference. Model identifier: finite-dimensional-nonlinear-map. Reference formula: F_R(x,y)=(10(y-x^2),1-x)^\top,\quad (x_*,y_*)=(1,1);\quad \phi=\tfrac12\|SF\|_2^2,\quad J_h\delta=-F_h. Published parameters: {"Bratu_interior_nodes": 31, "Bratu_lambda": 3, "Bratu_start_amplitudes": [0, 4, 8], "Rosenbrock_dimension": 2, "case_id": "globalization-difficult-starts", "inputs_sha256": "04ee3e49e6e2192ee4e58ae20e03905fc56f0c793ce4bbf7d00c13ae3586a9fb", "methods": ["full Newton diagnostic", "Armijo Newton", "Euclidean dogleg"], "public_inputs": {"edition": "2026-11-24", "json_pointer": "", "member": "inputs.json", "registry_group": "globalization-controls", "sha256": "04ee3e49e6e2192ee4e58ae20e03905fc56f0c793ce4bbf7d00c13ae3586a9fb", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-globalization-difficult-starts
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/83
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

同一初期値の大域化：解析対照と離散Bratu修正



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
