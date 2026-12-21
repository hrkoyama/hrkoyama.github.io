---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Analytic known minima and the current limited-memory action\". Dimensionless unconstrained algebraic optimization uses an eight-dimensional SPD quadratic and three Rosenbrock starts. L-BFGS retains only the current last three pairs. There is no physical PDE boundary condition. Known analytic minima and gradients are references. L-BFGS actions are checked by a separate dense oracle initialized with the current gamma0 I and only the currently retained last three pairs in chronological order, distinct from all-history BFGS. The selected original weak-Wolfe discussion differs from the strong-Wolfe policy here; Fletcher 1970 full text remains unread. No exact n-step termination or general global-convergence guarantee. Model identifier: finite-dimensional-optimization. Reference formula: f_Q=\\tfrac12(x-x_*)^TA(x-x_*),\\quad x_*=(1,-1,\\ldots)^T;\\quad f_R=100(y-x^2)^2+(1-x)^2,\\quad (x_*,y_*)=(1,1);\\quad H_+=(I-\\rho sy^T)H(I-\\rho ys^T)+\\rho ss^T. Published parameters: {\"Rosenbrock_dimension\": 2, \"Rosenbrock_starts\": 3, \"case_id\": \"bfgs-lbfgs-controls\", \"fixed_fits\": 16, \"inputs_sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"limited_memory_pairs\": 3, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/case66\", \"member\": \"inputs.json\", \"registry_group\": \"inverse-optimization\", \"sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json\"}, \"quadratic_dimension\": 8}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "bfgs-lbfgs-controls",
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
      "en": "Analytic known minima and the current limited-memory action",
      "ja": "既知最小点と現在の有限記憶作用に対する解析参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution bfgs-lbfgs-controls. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Dimensionless unconstrained algebraic optimization uses an eight-dimensional SPD quadratic and three Rosenbrock starts. L-BFGS retains only the current last three pairs. There is no physical PDE boundary condition.",
          "ja": "無次元・非有界の代数最適化。8次元SPD二次関数とRosenbrockの3初期値を用い、L-BFGSは現在の最大3組だけを保持します。物理PDE境界条件はありません。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Author-hosted PDF selected physical pages 3–5 (printed 2–4), rendered locally and visually inspected: limited storage, deletion of oldest correction, Eq. (2.1) inverse-BFGS, Algorithm 2.1 and Eq. (2.6) retained-update construction. No full-paper/proof/experiment or Section 4 scaling review. The selected original uses weak Wolfe; this study deliberately uses a separately specified strong-Wolfe line search. Current-gamma least-squares scaling is independently derived here, not attributed to unread text.",
            "review_level": "selected-primary-scope-recorded-by-source-owner",
            "role": "selected-original-equations-only",
            "title": "On the limited memory BFGS method for large scale optimization",
            "url": "https://users.iems.northwestern.edu/~nocedal/PDFfiles/limited-memory.pdf",
            "year": 1989,
            "year_role": "bibliographic metadata retained from prior author-source record"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Signature, c1/c2, descent-direction requirement, returned failure None and evaluation counts. Cited textbook pages were not read. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "selected-primary-scope-recorded-by-source-owner",
            "role": "selected-official-strong-Wolfe-scope",
            "title": "SciPy 1.14.1 line_search documentation",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.line_search.html",
            "version": "1.14.1"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Options gtol, norm, c1/c2, hess_inv0 and precision-loss notes; no claim of reading a BFGS original paper. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "selected-primary-scope-recorded-by-source-owner",
            "role": "maintained-software-companion",
            "title": "SciPy 1.14.1 BFGS documentation",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/optimize.minimize-bfgs.html",
            "version": "1.14.1"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Options maxcor, ftol, gtol/projected-gradient convention, maxfun, maxiter and maxls. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "selected-primary-scope-recorded-by-source-owner",
            "role": "unbounded-software-companion",
            "title": "SciPy 1.14.1 L-BFGS-B documentation",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/optimize.minimize-lbfgsb.html",
            "version": "1.14.1"
          },
          {
            "accessed_on": null,
            "full_text_read_by_integration_author": false,
            "note": "Bibliographic background only; the original article full text remains unread. Prior saved publisher metadata/abstract-search record only. Original article full text remains unavailable/unread; no new request was made and no derivation is claimed to have been checked against it.",
            "review_level": "selected-primary-scope-recorded-by-source-owner",
            "role": "bibliography-only-original-unread",
            "title": "A new approach to variable metric algorithms",
            "url": "https://academic.oup.com/comjnl/article-abstract/13/3/317/345520?login=false",
            "year": 1970
          }
        ],
        "components": [
          "objective",
          "gradient",
          "inverse-Hessian action",
          "curvature/Wolfe ledger"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "system",
        "formula": "f_Q=\\tfrac12(x-x_*)^TA(x-x_*),\\quad x_*=(1,-1,\\ldots)^T;\\quad f_R=100(y-x^2)^2+(1-x)^2,\\quad (x_*,y_*)=(1,1);\\quad H_+=(I-\\rho sy^T)H(I-\\rho ys^T)+\\rho ss^T.",
        "id": "bfgs-lbfgs-controls",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "finite-dimensional-optimization",
        "parameters": {
          "Rosenbrock_dimension": 2,
          "Rosenbrock_starts": 3,
          "case_id": "bfgs-lbfgs-controls",
          "fixed_fits": 16,
          "inputs_sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1",
          "limited_memory_pairs": 3,
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/case66",
            "member": "inputs.json",
            "registry_group": "inverse-optimization",
            "sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json"
          },
          "quadratic_dimension": 8
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-inverse-optimization/#bfgs-lbfgs-controls",
          "ja": "/numerical-methods-atlas/ja/read/validation-inverse-optimization/#bfgs-lbfgs-controls"
        },
        "reference_scope": "Known analytic minima and gradients are references. L-BFGS actions are checked by a separate dense oracle initialized with the current gamma0 I and only the currently retained last three pairs in chronological order, distinct from all-history BFGS. The selected original weak-Wolfe discussion differs from the strong-Wolfe policy here; Fletcher 1970 full text remains unread. No exact n-step termination or general global-convergence guarantee.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bfgs-lbfgs-controls/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bfgs-lbfgs-controls/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=ja"
                },
                "id": "bfgs-lbfgs-controls",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "optimization"
                ],
                "name": {
                  "en": "BFGS and three-pair L-BFGS at known minima",
                  "ja": "既知最小点でのBFGSと3組L-BFGS"
                },
                "scope": {
                  "en": "An eight-dimensional SPD quadratic and three Rosenbrock starts test curvature, strong Wolfe conditions and the current finite-memory action.",
                  "ja": "8次元SPD二次関数と3初期値のRosenbrockを用い、曲率・strong Wolfe・現在の有限記憶作用を検査します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bfgs-lbfgs-controls/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bfgs-lbfgs-controls/?lang=ja"
            },
            "id": "bfgs-lbfgs-controls",
            "image": {
              "caption": {
                "en": "Actual Rosenbrock iterates on analytic objective contours for three fixed starts and four methods; this is not a general convergence guarantee. Plot axes describe finite-dimensional variables, iterations or diagnostics, not a physical spatial dimension or PDE boundary.",
                "ja": "実際のRosenbrock反復点と解析目的関数の等高線。3つの固定初期値・4手法を示し、全問題での収束保証ではありません。 図の座標は有限次元の変数・反復・診断で、物理空間の次元やPDE境界を表しません。"
              },
              "height": 736,
              "sha256": "1d14d1186acab1ef8a9a7ca638a1d196e51f61a17319d42423e0dd5257c92363",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls-preview.png",
              "width": 960
            },
            "name": {
              "en": "BFGS and three-pair L-BFGS at known minima",
              "ja": "既知最小点でのBFGSと3組L-BFGS"
            },
            "note": {
              "en": "No exact n-step termination or general global convergence on Rosenbrock is claimed. The selected original text uses weak Wolfe, distinct from this study’s strong Wolfe policy. Fletcher’s 1970 original article remains unread.",
              "ja": "厳密線形探索ではないためn反復終了や一般的Rosenbrock大域収束を主張しません。原著選択箇所は弱Wolfeであり、本例のstrong Wolfeと区別。Fletcher1970本文は未読です。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://users.iems.northwestern.edu/~nocedal/PDFfiles/limited-memory.pdf",
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.line_search.html",
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/optimize.minimize-bfgs.html",
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/optimize.minimize-lbfgsb.html",
          "https://academic.oup.com/comjnl/article-abstract/13/3/317/345520?login=false"
        ],
        "title": {
          "en": "Analytic known minima and the current limited-memory action",
          "ja": "既知最小点と現在の有限記憶作用に対する解析参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=en#bfgs-lbfgs-controls-en-measurements",
          "ja": "/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=ja#bfgs-lbfgs-controls-ja-measurements"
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
        "pointer": "/cases/91",
        "record_sha256": "9743c148b744800c8581dae04829ffccf82791abf75ea5db7f769e8cc6660fe1",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-inverse-optimization/#bfgs-lbfgs-controls",
      "ja": "/numerical-methods-atlas/ja/read/validation-inverse-optimization/#bfgs-lbfgs-controls"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Analytic known minima and the current limited-memory action\". Dimensionless unconstrained algebraic optimization uses an eight-dimensional SPD quadratic and three Rosenbrock starts. L-BFGS retains only the current last three pairs. There is no physical PDE boundary condition. Known analytic minima and gradients are references. L-BFGS actions are checked by a separate dense oracle initialized with the current gamma0 I and only the currently retained last three pairs in chronological order, distinct from all-history BFGS. The selected original weak-Wolfe discussion differs from the strong-Wolfe policy here; Fletcher 1970 full text remains unread. No exact n-step termination or general global-convergence guarantee. Model identifier: finite-dimensional-optimization. Reference formula: f_Q=\\tfrac12(x-x_*)^TA(x-x_*),\\quad x_*=(1,-1,\\ldots)^T;\\quad f_R=100(y-x^2)^2+(1-x)^2,\\quad (x_*,y_*)=(1,1);\\quad H_+=(I-\\rho sy^T)H(I-\\rho ys^T)+\\rho ss^T. Published parameters: {\"Rosenbrock_dimension\": 2, \"Rosenbrock_starts\": 3, \"case_id\": \"bfgs-lbfgs-controls\", \"fixed_fits\": 16, \"inputs_sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"limited_memory_pairs\": 3, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/case66\", \"member\": \"inputs.json\", \"registry_group\": \"inverse-optimization\", \"sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json\"}, \"quadratic_dimension\": 8}.",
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
      "title": "Analytic known minima and the current limited-memory action",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bfgs-lbfgs-controls"
    },
    "coverage": "Resource metadata for reference-solution bfgs-lbfgs-controls. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_bfgs_lbfgs_controls.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-bfgs-lbfgs-controls-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Analytic known minima and the current limited-memory action\". Dimensionless unconstrained algebraic optimization uses an eight-dimensional SPD quadratic and three Rosenbrock starts. L-BFGS retains only the current last three pairs. There is no physical PDE boundary condition. Known analytic minima and gradients are references. L-BFGS actions are checked by a separate dense oracle initialized with the current gamma0 I and only the currently retained last three pairs in chronological order, distinct from all-history BFGS. The selected original weak-Wolfe discussion differs from the strong-Wolfe policy here; Fletcher 1970 full text remains unread. No exact n-step termination or general global-convergence guarantee. Model identifier: finite-dimensional-optimization. Reference formula: f_Q=\\tfrac12(x-x_*)^TA(x-x_*),\\quad x_*=(1,-1,\\ldots)^T;\\quad f_R=100(y-x^2)^2+(1-x)^2,\\quad (x_*,y_*)=(1,1);\\quad H_+=(I-\\rho sy^T)H(I-\\rho ys^T)+\\rho ss^T. Published parameters: {\"Rosenbrock_dimension\": 2, \"Rosenbrock_starts\": 3, \"case_id\": \"bfgs-lbfgs-controls\", \"fixed_fits\": 16, \"inputs_sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"limited_memory_pairs\": 3, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/case66\", \"member\": \"inputs.json\", \"registry_group\": \"inverse-optimization\", \"sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json\"}, \"quadratic_dimension\": 8}.",
        "keywords": [
          "reference-solution",
          "bfgs-lbfgs-controls",
          "既知最小点と現在の有限記憶作用に対する解析参照",
          "Analytic known minima and the current limited-memory action",
          "nma-reference-solution-bfgs-lbfgs-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Analytic known minima and the current limited-memory action",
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
  "id": "nma-reference-solution-bfgs-lbfgs-controls",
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
    "bfgs-lbfgs-controls",
    "既知最小点と現在の有限記憶作用に対する解析参照",
    "Analytic known minima and the current limited-memory action",
    "nma-reference-solution-bfgs-lbfgs-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Analytic known minima and the current limited-memory action",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bfgs-lbfgs-controls",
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

# Analytic known minima and the current limited-memory action

NaN metadata entry for the reference solution "Analytic known minima and the current limited-memory action". Dimensionless unconstrained algebraic optimization uses an eight-dimensional SPD quadratic and three Rosenbrock starts. L-BFGS retains only the current last three pairs. There is no physical PDE boundary condition. Known analytic minima and gradients are references. L-BFGS actions are checked by a separate dense oracle initialized with the current gamma0 I and only the currently retained last three pairs in chronological order, distinct from all-history BFGS. The selected original weak-Wolfe discussion differs from the strong-Wolfe policy here; Fletcher 1970 full text remains unread. No exact n-step termination or general global-convergence guarantee. Model identifier: finite-dimensional-optimization. Reference formula: f_Q=\tfrac12(x-x_*)^TA(x-x_*),\quad x_*=(1,-1,\ldots)^T;\quad f_R=100(y-x^2)^2+(1-x)^2,\quad (x_*,y_*)=(1,1);\quad H_+=(I-\rho sy^T)H(I-\rho ys^T)+\rho ss^T. Published parameters: {"Rosenbrock_dimension": 2, "Rosenbrock_starts": 3, "case_id": "bfgs-lbfgs-controls", "fixed_fits": 16, "inputs_sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1", "limited_memory_pairs": 3, "public_inputs": {"edition": "2026-11-24", "json_pointer": "/case66", "member": "inputs.json", "registry_group": "inverse-optimization", "sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json"}, "quadratic_dimension": 8}.

## Identity and scope

- Card ID: nma-reference-solution-bfgs-lbfgs-controls
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/91
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

既知最小点と現在の有限記憶作用に対する解析参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
