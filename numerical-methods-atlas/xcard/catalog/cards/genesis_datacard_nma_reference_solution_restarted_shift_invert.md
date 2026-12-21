---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Restarting and shift-invert: the closed spectrum of a fixed discrete matrix\". A fixed 31 x 31 Dirichlet tridiagonal matrix with h=1/32, restart lengths 8 and 16, and shifts none/0/950. The references are eigenvalues of this finite matrix, not a continuum PDE grid-convergence study. A closed finite-dimensional sine spectrum and a separate dense LAPACK qualification. Original-problem residuals and the spectral back-map are checked. No implicit restarting, Krylov-Schur or general nonnormal capability is claimed. Reference type: analytic. Model identifier: finite-dimensional-eigenproblem. Reference formula: lambda_j=4/h^2*sin(j*pi/(2*(n+1)))^2,n=31; mu=1/(lambda-sigma); lambda=sigma+1/mu. Published parameters: {\"max_cycles\": 40, \"restart_lengths\": [8, 16], \"shifts\": [null, 0.0, 950.0], \"size\": 31, \"true_residual_tolerance\": 1e-09}."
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
    "legacy_id": "restarted-shift-invert",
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
      "en": "Restarting and shift-invert: the closed spectrum of a fixed discrete matrix",
      "ja": "再始動/shift-invert：固定離散行列の閉スペクトル"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution restarted-shift-invert. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "A fixed 31 x 31 Dirichlet tridiagonal matrix with h=1/32, restart lengths 8 and 16, and shifts none/0/950. The references are eigenvalues of this finite matrix, not a continuum PDE grid-convergence study.",
          "ja": "31×31 Dirichlet三重対角行列、h=1/32、再始動長8/16、shiftなし/0/950。参照はこの有限行列の固有値であり、格子細分化による連続PDE収束を認証しません。"
        },
        "bounds": [],
        "citations": [
          {
            "note": "Selected projection, restarting and generalized-problem discussion was read. No SLEPc execution or Krylov-Schur reproduction is claimed.",
            "role": "selected-official-documentation",
            "title": "SLEPc EPS manual: projection and spectral transformations",
            "url": "https://slepc.upv.es/release/documentation/manual/eps.html"
          }
        ],
        "components": [
          "Ritz eigenvalue",
          "original eigenpair residual",
          "shift solve residual",
          "operator actions"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "system",
        "formula": "lambda_j=4/h^2*sin(j*pi/(2*(n+1)))^2,n=31; mu=1/(lambda-sigma); lambda=sigma+1/mu",
        "id": "restarted-shift-invert",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "finite-dimensional-eigenproblem",
        "parameters": {
          "max_cycles": 40,
          "restart_lengths": [
            8,
            16
          ],
          "shifts": [
            null,
            0.0,
            950.0
          ],
          "size": 31,
          "true_residual_tolerance": 1e-09
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-linear-algebra-spectral/#restarted-shift-invert",
          "ja": "/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/#restarted-shift-invert"
        },
        "reference_class": "discrete-exact",
        "reference_contract": {
          "class": "discrete-exact",
          "qualification": "Classification of the existing recorded reference scope only; no citation or numerical evidence changed and no new oracle execution.",
          "sampling": {
            "en": "A closed finite-dimensional sine spectrum and a separate dense LAPACK qualification. Original-problem residuals and the spectral back-map are checked. No implicit restarting, Krylov-Schur or general nonnormal capability is claimed.",
            "ja": "固定された離散対象の解析・有理数参照です。連続PDEの厳密解とは区別し、対象と補助比較は元カードの適用範囲を保持します。"
          }
        },
        "reference_scope": "A closed finite-dimensional sine spectrum and a separate dense LAPACK qualification. Original-problem residuals and the spectral back-map are checked. No implicit restarting, Krylov-Schur or general nonnormal capability is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/restarted-shift-invert/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/restarted-shift-invert/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/restarted-shift-invert/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/restarted-shift-invert/?lang=ja"
                },
                "id": "restarted-shift-invert",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "eigensolvers"
                ],
                "name": {
                  "en": "Explicitly restarted Krylov and interior eigenvalues",
                  "ja": "明示的再始動Krylovと内部固有値"
                },
                "scope": {
                  "en": "Explicit restarting and shift-invert are compared using original eigenproblem residuals and counted operator actions.",
                  "ja": "固定長の明示的再始動とshift-invertを、元の固有値問題の残差と作用回数で比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/restarted-shift-invert/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/restarted-shift-invert/?lang=ja"
            },
            "id": "restarted-shift-invert",
            "image": {
              "caption": {
                "en": "The saved 31 x 31 Dirichlet Laplacian used in the eigenvalue comparisons.",
                "ja": "固有値比較に使う、保存した31×31 Dirichlet Laplacian。"
              },
              "height": 590,
              "sha256": "d5a6a9d073bc0d7fb85a999137390b9a9b1dcfb765380599a7d9880b8356fbc8",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/restarted-shift-invert-preview.png",
              "width": 814
            },
            "name": {
              "en": "Explicitly restarted Krylov and interior eigenvalues",
              "ja": "明示的再始動Krylovと内部固有値"
            },
            "note": {
              "en": "One eigenpair of a real symmetric matrix only. No implicit restarting, Krylov-Schur, locking, or general nonnormal or clustered-spectrum capability is claimed.",
              "ja": "単一対称実固有対だけ。暗黙再始動・Krylov-Schur・ロッキング・一般の非正規やクラスターは未実装。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://slepc.upv.es/release/documentation/manual/eps.html"
        ],
        "title": {
          "en": "Restarting and shift-invert: the closed spectrum of a fixed discrete matrix",
          "ja": "再始動/shift-invert：固定離散行列の閉スペクトル"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/restarted-shift-invert/?lang=en#restarted-shift-invert-en-measurements",
          "ja": "/numerical-methods-atlas/validation/restarted-shift-invert/?lang=ja#restarted-shift-invert-ja-measurements"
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
        "pointer": "/cases/79",
        "record_sha256": "f453caa6ddde38ecfdb8074fb409213ec055914003087c5459612e598d0b4b29",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-linear-algebra-spectral/#restarted-shift-invert",
      "ja": "/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/#restarted-shift-invert"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Restarting and shift-invert: the closed spectrum of a fixed discrete matrix\". A fixed 31 x 31 Dirichlet tridiagonal matrix with h=1/32, restart lengths 8 and 16, and shifts none/0/950. The references are eigenvalues of this finite matrix, not a continuum PDE grid-convergence study. A closed finite-dimensional sine spectrum and a separate dense LAPACK qualification. Original-problem residuals and the spectral back-map are checked. No implicit restarting, Krylov-Schur or general nonnormal capability is claimed. Reference type: analytic. Model identifier: finite-dimensional-eigenproblem. Reference formula: lambda_j=4/h^2*sin(j*pi/(2*(n+1)))^2,n=31; mu=1/(lambda-sigma); lambda=sigma+1/mu. Published parameters: {\"max_cycles\": 40, \"restart_lengths\": [8, 16], \"shifts\": [null, 0.0, 950.0], \"size\": 31, \"true_residual_tolerance\": 1e-09}.",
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
      "title": "Restarting and shift-invert: the closed spectrum of a fixed discrete matrix",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-restarted-shift-invert"
    },
    "coverage": "Resource metadata for reference-solution restarted-shift-invert. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_restarted_shift_invert.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-restarted-shift-invert-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Restarting and shift-invert: the closed spectrum of a fixed discrete matrix\". A fixed 31 x 31 Dirichlet tridiagonal matrix with h=1/32, restart lengths 8 and 16, and shifts none/0/950. The references are eigenvalues of this finite matrix, not a continuum PDE grid-convergence study. A closed finite-dimensional sine spectrum and a separate dense LAPACK qualification. Original-problem residuals and the spectral back-map are checked. No implicit restarting, Krylov-Schur or general nonnormal capability is claimed. Reference type: analytic. Model identifier: finite-dimensional-eigenproblem. Reference formula: lambda_j=4/h^2*sin(j*pi/(2*(n+1)))^2,n=31; mu=1/(lambda-sigma); lambda=sigma+1/mu. Published parameters: {\"max_cycles\": 40, \"restart_lengths\": [8, 16], \"shifts\": [null, 0.0, 950.0], \"size\": 31, \"true_residual_tolerance\": 1e-09}.",
        "keywords": [
          "reference-solution",
          "restarted-shift-invert",
          "再始動/shift-invert：固定離散行列の閉スペクトル",
          "Restarting and shift-invert: the closed spectrum of a fixed discrete matrix",
          "nma-reference-solution-restarted-shift-invert"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Restarting and shift-invert: the closed spectrum of a fixed discrete matrix",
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
  "id": "nma-reference-solution-restarted-shift-invert",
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
    "restarted-shift-invert",
    "再始動/shift-invert：固定離散行列の閉スペクトル",
    "Restarting and shift-invert: the closed spectrum of a fixed discrete matrix",
    "nma-reference-solution-restarted-shift-invert"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Restarting and shift-invert: the closed spectrum of a fixed discrete matrix",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-restarted-shift-invert",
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

# Restarting and shift-invert: the closed spectrum of a fixed discrete matrix

NaN metadata entry for the reference solution "Restarting and shift-invert: the closed spectrum of a fixed discrete matrix". A fixed 31 x 31 Dirichlet tridiagonal matrix with h=1/32, restart lengths 8 and 16, and shifts none/0/950. The references are eigenvalues of this finite matrix, not a continuum PDE grid-convergence study. A closed finite-dimensional sine spectrum and a separate dense LAPACK qualification. Original-problem residuals and the spectral back-map are checked. No implicit restarting, Krylov-Schur or general nonnormal capability is claimed. Reference type: analytic. Model identifier: finite-dimensional-eigenproblem. Reference formula: lambda_j=4/h^2*sin(j*pi/(2*(n+1)))^2,n=31; mu=1/(lambda-sigma); lambda=sigma+1/mu. Published parameters: {"max_cycles": 40, "restart_lengths": [8, 16], "shifts": [null, 0.0, 950.0], "size": 31, "true_residual_tolerance": 1e-09}.

## Identity and scope

- Card ID: nma-reference-solution-restarted-shift-invert
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/79
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

再始動/shift-invert：固定離散行列の閉スペクトル



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
