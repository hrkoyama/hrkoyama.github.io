---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Nonsmooth discrete maps: directional derivatives and executed traces\". Use seven fixed points and directions ±1 for abs, ReLU, clip and a polynomial branch. The stopped iteration starts at x0 = 0, tests |xk - theta| <= 1/8 before updating and allows at mostfive updates. Theta 1/4, 1/2 and 1 are switching points. Rational piecewise formulas and the literal stopping rule provide references. Strict kinks retain undefined classical derivatives with null/validity, separately from directional maps and chosen-trace slopes. Finite quotients across a switch are not derivative limits, continuum PDE references or universal subgradients. Reference type: analytic. Model identifier: finite-dimensional-nonlinear-map. Reference formula: x_{k+1}=\\tfrac12(x_k+\\theta),\\quad x_K=(1-2^{-K})\\theta;\\quad D^+\\max(0,0)[a,b]=\\max(a,b);\\quad q_+(h)=\\frac1{16h}+\\frac78\\ (\\theta=1/2). Published parameters: {\"case_id\": \"kink-branch-derivatives\", \"directions\": [-1, 1], \"inputs_sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"max_updates\": 5, \"piecewise_points\": 7, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/kinks\", \"member\": \"inputs.json\", \"registry_group\": \"reverse-higher-ad\", \"sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json\"}, \"stop_tolerance\": 0.125}."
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
    "legacy_id": "kink-branch-derivatives",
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
      "en": "Nonsmooth discrete maps: directional derivatives and executed traces",
      "ja": "非滑らかな離散写像：一方向微分と実行trace"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution kink-branch-derivatives. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use seven fixed points and directions ±1 for abs, ReLU, clip and a polynomial branch. The stopped iteration starts at x0 = 0, tests |xk - theta| <= 1/8 before updating and allows at mostfive updates. Theta 1/4, 1/2 and 1 are switching points.",
          "ja": "abs・ReLU・clip・多項式分岐の固定7点と方向±1を用います。停止反復はx0=0、更新前に|xk−θ|≤1/8を検査し最大5更新。θ=1/4,1/2,1は切替点です。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Read invalid inactive-branch and ordering discussions. We use an explicitly different strict nondifferentiability policy, not a universal JAX tie rule. Unread: Linked issue threads, Generalized derivative original papers. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "official-documentation-selected-sections",
            "role": "selected-official-branch-limitations",
            "title": "Frequently asked questions: undefined branches and ordering",
            "url": "https://docs.jax.dev/en/latest/faq.html"
          }
        ],
        "components": [
          "function value",
          "classical validity",
          "one-sided directional value",
          "trace slope",
          "stop count"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "system",
        "formula": "x_{k+1}=\\tfrac12(x_k+\\theta),\\quad x_K=(1-2^{-K})\\theta;\\quad D^+\\max(0,0)[a,b]=\\max(a,b);\\quad q_+(h)=\\frac1{16h}+\\frac78\\ (\\theta=1/2).",
        "id": "kink-branch-derivatives",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "finite-dimensional-nonlinear-map",
        "parameters": {
          "case_id": "kink-branch-derivatives",
          "directions": [
            -1,
            1
          ],
          "inputs_sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e",
          "max_updates": 5,
          "piecewise_points": 7,
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/kinks",
            "member": "inputs.json",
            "registry_group": "reverse-higher-ad",
            "sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json"
          },
          "stop_tolerance": 0.125
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-reverse-higher-ad/#kink-branch-derivatives",
          "ja": "/numerical-methods-atlas/ja/read/validation-reverse-higher-ad/#kink-branch-derivatives"
        },
        "reference_class": "discrete-exact",
        "reference_contract": {
          "class": "discrete-exact",
          "qualification": "Classification of the existing recorded reference scope only; no citation or numerical evidence changed and no new oracle execution.",
          "sampling": {
            "en": "Rational piecewise formulas and the literal stopping rule provide references. Strict kinks retain undefined classical derivatives with null/validity, separately from directional maps and chosen-trace slopes. Finite quotients across a switch are not derivative limits, continuum PDE references or universal subgradients.",
            "ja": "固定された離散対象の解析・有理数参照です。連続PDEの厳密解とは区別し、対象と補助比較は元カードの適用範囲を保持します。"
          }
        },
        "reference_scope": "Rational piecewise formulas and the literal stopping rule provide references. Strict kinks retain undefined classical derivatives with null/validity, separately from directional maps and chosen-trace slopes. Finite quotients across a switch are not derivative limits, continuum PDE references or universal subgradients.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kink-branch-derivatives/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kink-branch-derivatives/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=ja"
                },
                "id": "kink-branch-derivatives",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "automatic-differentiation"
                ],
                "name": {
                  "en": "Derivative scope at kinks, branches and stopping decisions",
                  "ja": "非滑らか点・分岐・停止条件の微分範囲"
                },
                "scope": {
                  "en": "Distinguish classical, one-sided directional and executed-trace derivatives at fixed kinks and stopping switches.",
                  "ja": "古典微分・一方向微分・実行trace微分を、kinkと停止分岐の固定例で区別します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kink-branch-derivatives/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kink-branch-derivatives/?lang=ja"
            },
            "id": "kink-branch-derivatives",
            "image": {
              "caption": {
                "en": "Saved nonsmooth values and stopped-map samples, distinguishing undefined classical derivatives from trace derivatives. Plot axes describe finite-dimensional variables, iterations or diagnostics, not a physical spatial dimension or PDE boundary.",
                "ja": "保存した非滑らか関数値と停止写像、古典微分が未定義な点とtrace微分を分けた表示。 図の座標は有限次元の変数・反復・診断で、物理空間の次元やPDE境界を表しません。"
              },
              "height": 360,
              "sha256": "b299ec917c1c29c046ca5c2bf87e8ea904005f5caf3e39ccf4dd2e5944af5356",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives-preview.png",
              "width": 1080
            },
            "name": {
              "en": "Derivative scope at kinks, branches and stopping decisions",
              "ja": "非滑らか点・分岐・停止条件の微分範囲"
            },
            "note": {
              "en": "An executed-branch derivative is not a universal subgradient or a linear derivative of a nonsmooth map.",
              "ja": "選択した分岐の微分は普遍的なsubgradientや非滑らかな写像の線形微分ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://docs.jax.dev/en/latest/faq.html"
        ],
        "title": {
          "en": "Nonsmooth discrete maps: directional derivatives and executed traces",
          "ja": "非滑らかな離散写像：一方向微分と実行trace"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=en#kink-branch-derivatives-en-measurements",
          "ja": "/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=ja#kink-branch-derivatives-ja-measurements"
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
        "pointer": "/cases/86",
        "record_sha256": "d6fe9dd049ae42d5e86489189f0c5aaeb4dca269140c9c9eb4c76ef438ce18ca",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-reverse-higher-ad/#kink-branch-derivatives",
      "ja": "/numerical-methods-atlas/ja/read/validation-reverse-higher-ad/#kink-branch-derivatives"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Nonsmooth discrete maps: directional derivatives and executed traces\". Use seven fixed points and directions ±1 for abs, ReLU, clip and a polynomial branch. The stopped iteration starts at x0 = 0, tests |xk - theta| <= 1/8 before updating and allows at mostfive updates. Theta 1/4, 1/2 and 1 are switching points. Rational piecewise formulas and the literal stopping rule provide references. Strict kinks retain undefined classical derivatives with null/validity, separately from directional maps and chosen-trace slopes. Finite quotients across a switch are not derivative limits, continuum PDE references or universal subgradients. Reference type: analytic. Model identifier: finite-dimensional-nonlinear-map. Reference formula: x_{k+1}=\\tfrac12(x_k+\\theta),\\quad x_K=(1-2^{-K})\\theta;\\quad D^+\\max(0,0)[a,b]=\\max(a,b);\\quad q_+(h)=\\frac1{16h}+\\frac78\\ (\\theta=1/2). Published parameters: {\"case_id\": \"kink-branch-derivatives\", \"directions\": [-1, 1], \"inputs_sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"max_updates\": 5, \"piecewise_points\": 7, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/kinks\", \"member\": \"inputs.json\", \"registry_group\": \"reverse-higher-ad\", \"sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json\"}, \"stop_tolerance\": 0.125}.",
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
      "title": "Nonsmooth discrete maps: directional derivatives and executed traces",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-kink-branch-derivatives"
    },
    "coverage": "Resource metadata for reference-solution kink-branch-derivatives. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_kink_branch_derivatives.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-kink-branch-derivatives-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Nonsmooth discrete maps: directional derivatives and executed traces\". Use seven fixed points and directions ±1 for abs, ReLU, clip and a polynomial branch. The stopped iteration starts at x0 = 0, tests |xk - theta| <= 1/8 before updating and allows at mostfive updates. Theta 1/4, 1/2 and 1 are switching points. Rational piecewise formulas and the literal stopping rule provide references. Strict kinks retain undefined classical derivatives with null/validity, separately from directional maps and chosen-trace slopes. Finite quotients across a switch are not derivative limits, continuum PDE references or universal subgradients. Reference type: analytic. Model identifier: finite-dimensional-nonlinear-map. Reference formula: x_{k+1}=\\tfrac12(x_k+\\theta),\\quad x_K=(1-2^{-K})\\theta;\\quad D^+\\max(0,0)[a,b]=\\max(a,b);\\quad q_+(h)=\\frac1{16h}+\\frac78\\ (\\theta=1/2). Published parameters: {\"case_id\": \"kink-branch-derivatives\", \"directions\": [-1, 1], \"inputs_sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"max_updates\": 5, \"piecewise_points\": 7, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/kinks\", \"member\": \"inputs.json\", \"registry_group\": \"reverse-higher-ad\", \"sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json\"}, \"stop_tolerance\": 0.125}.",
        "keywords": [
          "reference-solution",
          "kink-branch-derivatives",
          "非滑らかな離散写像：一方向微分と実行trace",
          "Nonsmooth discrete maps: directional derivatives and executed traces",
          "nma-reference-solution-kink-branch-derivatives"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Nonsmooth discrete maps: directional derivatives and executed traces",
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
  "id": "nma-reference-solution-kink-branch-derivatives",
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
    "kink-branch-derivatives",
    "非滑らかな離散写像：一方向微分と実行trace",
    "Nonsmooth discrete maps: directional derivatives and executed traces",
    "nma-reference-solution-kink-branch-derivatives"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Nonsmooth discrete maps: directional derivatives and executed traces",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-kink-branch-derivatives",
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

# Nonsmooth discrete maps: directional derivatives and executed traces

NaN metadata entry for the reference solution "Nonsmooth discrete maps: directional derivatives and executed traces". Use seven fixed points and directions ±1 for abs, ReLU, clip and a polynomial branch. The stopped iteration starts at x0 = 0, tests |xk - theta| <= 1/8 before updating and allows at mostfive updates. Theta 1/4, 1/2 and 1 are switching points. Rational piecewise formulas and the literal stopping rule provide references. Strict kinks retain undefined classical derivatives with null/validity, separately from directional maps and chosen-trace slopes. Finite quotients across a switch are not derivative limits, continuum PDE references or universal subgradients. Reference type: analytic. Model identifier: finite-dimensional-nonlinear-map. Reference formula: x_{k+1}=\tfrac12(x_k+\theta),\quad x_K=(1-2^{-K})\theta;\quad D^+\max(0,0)[a,b]=\max(a,b);\quad q_+(h)=\frac1{16h}+\frac78\ (\theta=1/2). Published parameters: {"case_id": "kink-branch-derivatives", "directions": [-1, 1], "inputs_sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e", "max_updates": 5, "piecewise_points": 7, "public_inputs": {"edition": "2026-11-24", "json_pointer": "/kinks", "member": "inputs.json", "registry_group": "reverse-higher-ad", "sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json"}, "stop_tolerance": 0.125}.

## Identity and scope

- Card ID: nma-reference-solution-kink-branch-derivatives
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/86
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

非滑らかな離散写像：一方向微分と実行trace



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
