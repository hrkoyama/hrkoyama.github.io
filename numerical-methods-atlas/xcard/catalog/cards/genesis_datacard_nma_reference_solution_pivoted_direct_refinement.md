---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Pivoted LU and Cholesky: exact-rational references for actual binary input\". The four fixed matrices use the actual binary64 A and b, converted exactly to Fractions. Rational elimination is exact, followed by a final binary64 rounding. Separate LAPACK comparisons share some numerical infrastructure. This is not a forward-accuracy guarantee for arbitrary ill-conditioned matrices. Exact-rational algebraic references, not spatial or PDE data and not a universal certified forward-error bound. LAPACK DGESV and DPOSV comparisons are reported separately. Reference type: analytic. Model identifier: finite-dimensional-linear-system. Reference formula: x_ref=round_binary64(exact_Fraction_solve(A_binary64,b_binary64)); r=b-Ax; eta_inf=||r||inf/(||A||inf||x||inf+||b||inf). Published parameters: {\"corrections\": 5, \"factor_precision\": \"binary32\", \"fixtures\": [\"spd-tridiagonal\", \"near-singular-rank-one\", \"hilbert5\", \"wilkinson12\"], \"residual_and_accumulation_precision\": \"binary64\"}."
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
    "legacy_id": "pivoted-direct-refinement",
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
      "en": "Pivoted LU and Cholesky: exact-rational references for actual binary input",
      "ja": "部分ピボットLU/Cholesky：実二進入力の厳密有理数参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution pivoted-direct-refinement. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "The four fixed matrices use the actual binary64 A and b, converted exactly to Fractions. Rational elimination is exact, followed by a final binary64 rounding. Separate LAPACK comparisons share some numerical infrastructure. This is not a forward-accuracy guarantee for arbitrary ill-conditioned matrices.",
          "ja": "固定4行列の実binary64 A,bをFractionへ厳密変換し、有理数消去の解を最後にbinary64へ変換。LAPACKは別比較であり共有数値基盤を含みます。任意の悪条件行列に対する前進精度保証ではありません。"
        },
        "bounds": [],
        "citations": [
          {
            "note": "Selected LU, Cholesky, conditioning and refinement paragraphs were read. This source uses mixed precision, unlike the selected same-precision RFS description.",
            "role": "selected-official-documentation",
            "title": "LAPACK Users Guide: Linear Equations",
            "url": "https://netlib.org/lapack/lug/node38.html"
          }
        ],
        "components": [
          "solution coefficients",
          "forward error",
          "normwise backward error",
          "componentwise backward error"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "system",
        "formula": "x_ref=round_binary64(exact_Fraction_solve(A_binary64,b_binary64)); r=b-Ax; eta_inf=||r||inf/(||A||inf||x||inf+||b||inf)",
        "id": "pivoted-direct-refinement",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "finite-dimensional-linear-system",
        "parameters": {
          "corrections": 5,
          "factor_precision": "binary32",
          "fixtures": [
            "spd-tridiagonal",
            "near-singular-rank-one",
            "hilbert5",
            "wilkinson12"
          ],
          "residual_and_accumulation_precision": "binary64"
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-linear-algebra-spectral/#pivoted-direct-refinement",
          "ja": "/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/#pivoted-direct-refinement"
        },
        "reference_class": "discrete-exact",
        "reference_contract": {
          "class": "discrete-exact",
          "qualification": "Classification of the existing recorded reference scope only; no citation or numerical evidence changed and no new oracle execution.",
          "sampling": {
            "en": "Exact-rational algebraic references, not spatial or PDE data and not a universal certified forward-error bound. LAPACK DGESV and DPOSV comparisons are reported separately.",
            "ja": "固定された離散対象の解析・有理数参照です。連続PDEの厳密解とは区別し、対象と補助比較は元カードの適用範囲を保持します。"
          }
        },
        "reference_scope": "Exact-rational algebraic references, not spatial or PDE data and not a universal certified forward-error bound. LAPACK DGESV and DPOSV comparisons are reported separately.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/pivoted-direct-refinement/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/pivoted-direct-refinement/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=ja"
                },
                "id": "pivoted-direct-refinement",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "lu-partial-pivoting",
                  "cholesky"
                ],
                "name": {
                  "en": "Pivoted LU, Cholesky and iterative refinement",
                  "ja": "部分ピボットLU・Choleskyと反復改良"
                },
                "scope": {
                  "en": "Exact-rational comparisons separate conditioning, forward and backward error, and pivot growth.",
                  "ja": "独立の厳密有理数解と比較し、条件数・前進誤差・後退誤差・ピボット増大を分けます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/pivoted-direct-refinement/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/pivoted-direct-refinement/?lang=ja"
            },
            "id": "pivoted-direct-refinement",
            "image": {
              "caption": {
                "en": "The saved 12 x 12 SPD matrix used in the refinement examples. In the companion full figure, errors are measured against the exact-rational solution rounded to binary64; exact zeros are shown at float64.tiny for logarithmic display only.",
                "ja": "保存した12×12 SPD行列。反復改良の固定例に使います。 別の全図に示す誤差は厳密有理数解をbinary64へ丸めた参照との差です。対数表示だけ、厳密なゼロ誤差をfloat64.tinyに置いて表示します。"
              },
              "height": 590,
              "sha256": "c29ca507eef22bc4a38c16c5f6b5ca5ced73a750e013d9554ffaeaedc2b917e8",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/pivoted-direct-refinement-preview.png",
              "width": 755
            },
            "name": {
              "en": "Pivoted LU, Cholesky and iterative refinement",
              "ja": "部分ピボットLU・Choleskyと反復改良"
            },
            "note": {
              "en": "Small fixed examples only; convergence of mixed-precision refinement is not guaranteed for arbitrary matrices.",
              "ja": "小さい固定例のみ。一般の高条件数系で混合精度の収束は保証しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://netlib.org/lapack/lug/node38.html"
        ],
        "title": {
          "en": "Pivoted LU and Cholesky: exact-rational references for actual binary input",
          "ja": "部分ピボットLU/Cholesky：実二進入力の厳密有理数参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=en#pivoted-direct-refinement-en-measurements",
          "ja": "/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=ja#pivoted-direct-refinement-ja-measurements"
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
        "pointer": "/cases/77",
        "record_sha256": "164bf7644326fdad0dc154753c528ffb466e196575865b971e4bacee17722ce4",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-linear-algebra-spectral/#pivoted-direct-refinement",
      "ja": "/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/#pivoted-direct-refinement"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Pivoted LU and Cholesky: exact-rational references for actual binary input\". The four fixed matrices use the actual binary64 A and b, converted exactly to Fractions. Rational elimination is exact, followed by a final binary64 rounding. Separate LAPACK comparisons share some numerical infrastructure. This is not a forward-accuracy guarantee for arbitrary ill-conditioned matrices. Exact-rational algebraic references, not spatial or PDE data and not a universal certified forward-error bound. LAPACK DGESV and DPOSV comparisons are reported separately. Reference type: analytic. Model identifier: finite-dimensional-linear-system. Reference formula: x_ref=round_binary64(exact_Fraction_solve(A_binary64,b_binary64)); r=b-Ax; eta_inf=||r||inf/(||A||inf||x||inf+||b||inf). Published parameters: {\"corrections\": 5, \"factor_precision\": \"binary32\", \"fixtures\": [\"spd-tridiagonal\", \"near-singular-rank-one\", \"hilbert5\", \"wilkinson12\"], \"residual_and_accumulation_precision\": \"binary64\"}.",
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
      "title": "Pivoted LU and Cholesky: exact-rational references for actual binary input",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-pivoted-direct-refinement"
    },
    "coverage": "Resource metadata for reference-solution pivoted-direct-refinement. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_pivoted_direct_refinement.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-pivoted-direct-refinement-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Pivoted LU and Cholesky: exact-rational references for actual binary input\". The four fixed matrices use the actual binary64 A and b, converted exactly to Fractions. Rational elimination is exact, followed by a final binary64 rounding. Separate LAPACK comparisons share some numerical infrastructure. This is not a forward-accuracy guarantee for arbitrary ill-conditioned matrices. Exact-rational algebraic references, not spatial or PDE data and not a universal certified forward-error bound. LAPACK DGESV and DPOSV comparisons are reported separately. Reference type: analytic. Model identifier: finite-dimensional-linear-system. Reference formula: x_ref=round_binary64(exact_Fraction_solve(A_binary64,b_binary64)); r=b-Ax; eta_inf=||r||inf/(||A||inf||x||inf+||b||inf). Published parameters: {\"corrections\": 5, \"factor_precision\": \"binary32\", \"fixtures\": [\"spd-tridiagonal\", \"near-singular-rank-one\", \"hilbert5\", \"wilkinson12\"], \"residual_and_accumulation_precision\": \"binary64\"}.",
        "keywords": [
          "reference-solution",
          "pivoted-direct-refinement",
          "部分ピボットLU/Cholesky：実二進入力の厳密有理数参照",
          "Pivoted LU and Cholesky: exact-rational references for actual binary input",
          "nma-reference-solution-pivoted-direct-refinement"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Pivoted LU and Cholesky: exact-rational references for actual binary input",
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
  "id": "nma-reference-solution-pivoted-direct-refinement",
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
    "pivoted-direct-refinement",
    "部分ピボットLU/Cholesky：実二進入力の厳密有理数参照",
    "Pivoted LU and Cholesky: exact-rational references for actual binary input",
    "nma-reference-solution-pivoted-direct-refinement"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Pivoted LU and Cholesky: exact-rational references for actual binary input",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-pivoted-direct-refinement",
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

# Pivoted LU and Cholesky: exact-rational references for actual binary input

NaN metadata entry for the reference solution "Pivoted LU and Cholesky: exact-rational references for actual binary input". The four fixed matrices use the actual binary64 A and b, converted exactly to Fractions. Rational elimination is exact, followed by a final binary64 rounding. Separate LAPACK comparisons share some numerical infrastructure. This is not a forward-accuracy guarantee for arbitrary ill-conditioned matrices. Exact-rational algebraic references, not spatial or PDE data and not a universal certified forward-error bound. LAPACK DGESV and DPOSV comparisons are reported separately. Reference type: analytic. Model identifier: finite-dimensional-linear-system. Reference formula: x_ref=round_binary64(exact_Fraction_solve(A_binary64,b_binary64)); r=b-Ax; eta_inf=||r||inf/(||A||inf||x||inf+||b||inf). Published parameters: {"corrections": 5, "factor_precision": "binary32", "fixtures": ["spd-tridiagonal", "near-singular-rank-one", "hilbert5", "wilkinson12"], "residual_and_accumulation_precision": "binary64"}.

## Identity and scope

- Card ID: nma-reference-solution-pivoted-direct-refinement
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/77
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

部分ピボットLU/Cholesky：実二進入力の厳密有理数参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
