---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Symmetric saddles: independent dense solutions and the ideal-Schur spectrum\". Algebraic saddles A=[[H,B^T],[B,0]] use velocity sizes 12 and 24 and pressure sizes 5 and 11. Explicit dense SPD ideal-Schur controls compare the original residual separately with dense-solution error. This is not a Stokes boundary-value PDE. Dense LAPACK solves provide an independent algorithm relative to the original Lanczos and GMRES implementations. Closed ideal-Schur eigenvalues independently qualify the preconditioner. No external fluid solver or full Stokes PDE is executed. Reference type: numerical-reference. Model identifier: finite-dimensional-linear-system. Reference formula: S=B H^{-1} B^T; P=diag(H,S); spectrum(L^{-1} A L^{-T})={1,(1-sqrt(5))/2,(1+sqrt(5))/2}; x_ref=LAPACK_solve(A,b). Published parameters: {\"methods\": [\"minres\", \"gmres\"], \"preconditioners\": [\"none\", \"exact-Schur-SPD\"], \"pressure_rows\": [5, 11], \"scope\": \"Algebraic mixed-Poisson/Stokes-type saddle blocks, not a full fluid PDE discretization.\", \"total_sizes\": [17, 35], \"true_residual_tolerance\": 1e-09, \"velocity_sizes\": [12, 24]}."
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
    "legacy_id": "symmetric-saddle-minres",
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
      "en": "Symmetric saddles: independent dense solutions and the ideal-Schur spectrum",
      "ja": "対称不定値鞍点系：独立dense解と理想Schurスペクトル"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution symmetric-saddle-minres. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Algebraic saddles A=[[H,B^T],[B,0]] use velocity sizes 12 and 24 and pressure sizes 5 and 11. Explicit dense SPD ideal-Schur controls compare the original residual separately with dense-solution error. This is not a Stokes boundary-value PDE.",
          "ja": "A=[[H,Bᵀ],[B,0]]、速度サイズ12/24、圧力行数5/11の代数問題。SPD理想Schurは全行列を小さく直接構成し、元の真残差とdense参照解誤差を別に判定。実Stokes境界値問題ではありません。"
        },
        "bounds": [],
        "citations": [
          {
            "note": "Selected symmetry, indefinite-system, SPD-preconditioning and original-residual discussion was read. The original 1975 paper was not newly read.",
            "role": "selected-author-documentation",
            "title": "Paige and Saunders: MINRES author documentation",
            "url": "https://web.stanford.edu/group/SOL/software/minres/"
          },
          {
            "note": "Selected LU, Cholesky, conditioning and refinement paragraphs were read. This source uses mixed precision, unlike the selected same-precision RFS description.",
            "role": "selected-official-documentation",
            "title": "LAPACK Users Guide: Linear Equations",
            "url": "https://netlib.org/lapack/lug/node38.html"
          }
        ],
        "components": [
          "solution coefficients",
          "original residual",
          "reference forward error",
          "ideal preconditioned eigenvalues"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "system",
        "formula": "S=B H^{-1} B^T; P=diag(H,S); spectrum(L^{-1} A L^{-T})={1,(1-sqrt(5))/2,(1+sqrt(5))/2}; x_ref=LAPACK_solve(A,b)",
        "id": "symmetric-saddle-minres",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "finite-dimensional-linear-system",
        "parameters": {
          "methods": [
            "minres",
            "gmres"
          ],
          "preconditioners": [
            "none",
            "exact-Schur-SPD"
          ],
          "pressure_rows": [
            5,
            11
          ],
          "scope": "Algebraic mixed-Poisson/Stokes-type saddle blocks, not a full fluid PDE discretization.",
          "total_sizes": [
            17,
            35
          ],
          "true_residual_tolerance": 1e-09,
          "velocity_sizes": [
            12,
            24
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-linear-algebra-spectral/#symmetric-saddle-minres",
          "ja": "/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/#symmetric-saddle-minres"
        },
        "reference_scope": "Dense LAPACK solves provide an independent algorithm relative to the original Lanczos and GMRES implementations. Closed ideal-Schur eigenvalues independently qualify the preconditioner. No external fluid solver or full Stokes PDE is executed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/symmetric-saddle-minres/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/symmetric-saddle-minres/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=ja"
                },
                "id": "symmetric-saddle-minres",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "minres",
                  "gmres"
                ],
                "name": {
                  "en": "Symmetric saddle systems and Schur preconditioning",
                  "ja": "対称不定値鞍点系とSchur前処理"
                },
                "scope": {
                  "en": "MINRES and GMRES use the same original-system residual criterion and are checked against the ideal Schur three-point spectrum.",
                  "ja": "同じ元残差の基準でMINRESとGMRESを比較し、理想Schurの三点スペクトルを検査します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/symmetric-saddle-minres/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/symmetric-saddle-minres/?lang=ja"
            },
            "id": "symmetric-saddle-minres",
            "image": {
              "caption": {
                "en": "The saved 35 x 35 saddle matrix for velocity size 24.",
                "ja": "速度サイズ24の固定例で使う、保存した35×35鞍点行列。"
              },
              "height": 590,
              "sha256": "35a0cb90e9427029904fb897e2554220ec77e47b2a7572443210f93be204680e",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/symmetric-saddle-minres-preview.png",
              "width": 854
            },
            "name": {
              "en": "Symmetric saddle systems and Schur preconditioning",
              "ja": "対称不定値鞍点系とSchur前処理"
            },
            "note": {
              "en": "A dense, ideal-Schur educational control, not a complete Stokes PDE solver or a scalable approximate preconditioner.",
              "ja": "理想Schurは教育用の稠密制御であり、実Stokes PDEやスケーラブルな近似前処理の完成ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://web.stanford.edu/group/SOL/software/minres/",
          "https://netlib.org/lapack/lug/node38.html"
        ],
        "title": {
          "en": "Symmetric saddles: independent dense solutions and the ideal-Schur spectrum",
          "ja": "対称不定値鞍点系：独立dense解と理想Schurスペクトル"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=en#symmetric-saddle-minres-en-measurements",
          "ja": "/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=ja#symmetric-saddle-minres-ja-measurements"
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
        "pointer": "/cases/78",
        "record_sha256": "907a99d50b4d150429746bd0d25441251c593eb52c5ef327a0cfb78a8f1ce5ef",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-linear-algebra-spectral/#symmetric-saddle-minres",
      "ja": "/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/#symmetric-saddle-minres"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Symmetric saddles: independent dense solutions and the ideal-Schur spectrum\". Algebraic saddles A=[[H,B^T],[B,0]] use velocity sizes 12 and 24 and pressure sizes 5 and 11. Explicit dense SPD ideal-Schur controls compare the original residual separately with dense-solution error. This is not a Stokes boundary-value PDE. Dense LAPACK solves provide an independent algorithm relative to the original Lanczos and GMRES implementations. Closed ideal-Schur eigenvalues independently qualify the preconditioner. No external fluid solver or full Stokes PDE is executed. Reference type: numerical-reference. Model identifier: finite-dimensional-linear-system. Reference formula: S=B H^{-1} B^T; P=diag(H,S); spectrum(L^{-1} A L^{-T})={1,(1-sqrt(5))/2,(1+sqrt(5))/2}; x_ref=LAPACK_solve(A,b). Published parameters: {\"methods\": [\"minres\", \"gmres\"], \"preconditioners\": [\"none\", \"exact-Schur-SPD\"], \"pressure_rows\": [5, 11], \"scope\": \"Algebraic mixed-Poisson/Stokes-type saddle blocks, not a full fluid PDE discretization.\", \"total_sizes\": [17, 35], \"true_residual_tolerance\": 1e-09, \"velocity_sizes\": [12, 24]}.",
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
      "title": "Symmetric saddles: independent dense solutions and the ideal-Schur spectrum",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-symmetric-saddle-minres"
    },
    "coverage": "Resource metadata for reference-solution symmetric-saddle-minres. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_symmetric_saddle_minres.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-symmetric-saddle-minres-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Symmetric saddles: independent dense solutions and the ideal-Schur spectrum\". Algebraic saddles A=[[H,B^T],[B,0]] use velocity sizes 12 and 24 and pressure sizes 5 and 11. Explicit dense SPD ideal-Schur controls compare the original residual separately with dense-solution error. This is not a Stokes boundary-value PDE. Dense LAPACK solves provide an independent algorithm relative to the original Lanczos and GMRES implementations. Closed ideal-Schur eigenvalues independently qualify the preconditioner. No external fluid solver or full Stokes PDE is executed. Reference type: numerical-reference. Model identifier: finite-dimensional-linear-system. Reference formula: S=B H^{-1} B^T; P=diag(H,S); spectrum(L^{-1} A L^{-T})={1,(1-sqrt(5))/2,(1+sqrt(5))/2}; x_ref=LAPACK_solve(A,b). Published parameters: {\"methods\": [\"minres\", \"gmres\"], \"preconditioners\": [\"none\", \"exact-Schur-SPD\"], \"pressure_rows\": [5, 11], \"scope\": \"Algebraic mixed-Poisson/Stokes-type saddle blocks, not a full fluid PDE discretization.\", \"total_sizes\": [17, 35], \"true_residual_tolerance\": 1e-09, \"velocity_sizes\": [12, 24]}.",
        "keywords": [
          "reference-solution",
          "symmetric-saddle-minres",
          "対称不定値鞍点系：独立dense解と理想Schurスペクトル",
          "Symmetric saddles: independent dense solutions and the ideal-Schur spectrum",
          "nma-reference-solution-symmetric-saddle-minres"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Symmetric saddles: independent dense solutions and the ideal-Schur spectrum",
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
  "id": "nma-reference-solution-symmetric-saddle-minres",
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
    "symmetric-saddle-minres",
    "対称不定値鞍点系：独立dense解と理想Schurスペクトル",
    "Symmetric saddles: independent dense solutions and the ideal-Schur spectrum",
    "nma-reference-solution-symmetric-saddle-minres"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Symmetric saddles: independent dense solutions and the ideal-Schur spectrum",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-symmetric-saddle-minres",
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

# Symmetric saddles: independent dense solutions and the ideal-Schur spectrum

NaN metadata entry for the reference solution "Symmetric saddles: independent dense solutions and the ideal-Schur spectrum". Algebraic saddles A=[[H,B^T],[B,0]] use velocity sizes 12 and 24 and pressure sizes 5 and 11. Explicit dense SPD ideal-Schur controls compare the original residual separately with dense-solution error. This is not a Stokes boundary-value PDE. Dense LAPACK solves provide an independent algorithm relative to the original Lanczos and GMRES implementations. Closed ideal-Schur eigenvalues independently qualify the preconditioner. No external fluid solver or full Stokes PDE is executed. Reference type: numerical-reference. Model identifier: finite-dimensional-linear-system. Reference formula: S=B H^{-1} B^T; P=diag(H,S); spectrum(L^{-1} A L^{-T})={1,(1-sqrt(5))/2,(1+sqrt(5))/2}; x_ref=LAPACK_solve(A,b). Published parameters: {"methods": ["minres", "gmres"], "preconditioners": ["none", "exact-Schur-SPD"], "pressure_rows": [5, 11], "scope": "Algebraic mixed-Poisson/Stokes-type saddle blocks, not a full fluid PDE discretization.", "total_sizes": [17, 35], "true_residual_tolerance": 1e-09, "velocity_sizes": [12, 24]}.

## Identity and scope

- Card ID: nma-reference-solution-symmetric-saddle-minres
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/78
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

対称不定値鞍点系：独立dense解と理想Schurスペクトル



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
