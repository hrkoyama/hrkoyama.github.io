---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Consistent-mass P1 string: closed discrete and continuum eigenvalues\". Unit length, tension and density, homogeneous Dirichlet endpoints, 15/31/63 interior nodes, and the lowest three eigenpairs. Compare closed discrete eigenvalues with generalized dense LAPACK, then measure error relative to (j*pi)^2 separately. Displayed vectors are saved numerical modes with arbitrary sign. Closed finite-element eigenvalues independently qualify comparisons that share LAPACK. Generalized dense eigenvectors and primary M-normalized vectors are finite-precision numerical objects. Residual, M-orthogonality, discrete eigenvalue error and continuum refinement are distinct. No time integration or analytically exact piecewise-linear mode is claimed. Model identifier: dirichlet-string-eigenproblem. Reference formula: Kx=lambda_h Mx; lambda_j,h=6*(1-cos(theta_j))/(h^2*(2+cos(theta_j))),theta_j=j*pi/(n+1); lambda_j=(j*pi)^2,phi_j(x)=sin(j*pi*x). Published parameters: {\"boundary\": \"homogeneous Dirichlet at0,1\", \"eigenpairs\": 3, \"interior_nodes\": [15, 31, 63], \"krylov_dimension\": 24, \"lobpcg_absolute_tolerance\": 1e-08, \"lobpcg_max_iterations\": 100, \"mass_density\": 1.0, \"tension\": 1.0, \"vector_action_cap\": 1000}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "fem-mass-eigen",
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
      "en": "Consistent-mass P1 string: closed discrete and continuum eigenvalues",
      "ja": "P1整合質量弦：閉離散固有値と連続体固有値"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution fem-mass-eigen. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Unit length, tension and density, homogeneous Dirichlet endpoints, 15/31/63 interior nodes, and the lowest three eigenpairs. Compare closed discrete eigenvalues with generalized dense LAPACK, then measure error relative to (j*pi)^2 separately. Displayed vectors are saved numerical modes with arbitrary sign.",
          "ja": "長さ・張力・密度1、両端Dirichlet0、内部15/31/63点、最低3固有対。閉離散固有値とgeneralized dense LAPACKを比較し、連続(jπ)²への誤差を別に調べます。表示ベクトルは保存した数値解で、符号は任意です。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Selected SPD B, operator, preconditioner M, history and rod-example discussion was read. This uses the maintained SciPy implementation, not an original LOBPCG implementation.",
            "role": "selected-official-documentation",
            "title": "SciPy 1.14.1 LOBPCG",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.sparse.linalg.lobpcg.html"
          },
          {
            "note": "Selected projection, restarting and generalized-problem discussion was read. No SLEPc execution or Krylov-Schur reproduction is claimed.",
            "role": "selected-official-documentation",
            "title": "SLEPc EPS manual: projection and spectral transformations",
            "url": "https://slepc.upv.es/release/documentation/manual/eps.html"
          }
        ],
        "components": [
          "first three discrete eigenvalues",
          "M-normalized numerical mode shapes",
          "continuum eigenvalue error"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "Kx=lambda_h Mx; lambda_j,h=6*(1-cos(theta_j))/(h^2*(2+cos(theta_j))),theta_j=j*pi/(n+1); lambda_j=(j*pi)^2,phi_j(x)=sin(j*pi*x)",
        "id": "fem-mass-eigen",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "dirichlet-string-eigenproblem",
        "parameters": {
          "boundary": "homogeneous Dirichlet at0,1",
          "eigenpairs": 3,
          "interior_nodes": [
            15,
            31,
            63
          ],
          "krylov_dimension": 24,
          "lobpcg_absolute_tolerance": 1e-08,
          "lobpcg_max_iterations": 100,
          "mass_density": 1.0,
          "tension": 1.0,
          "vector_action_cap": 1000
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-linear-algebra-spectral/#fem-mass-eigen",
          "ja": "/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/#fem-mass-eigen"
        },
        "reference_class": "discrete-exact",
        "reference_contract": {
          "class": "discrete-exact",
          "qualification": "Classification of the existing recorded reference scope only; no citation or numerical evidence changed and no new oracle execution.",
          "sampling": {
            "en": "Closed finite-element eigenvalues independently qualify comparisons that share LAPACK. Generalized dense eigenvectors and primary M-normalized vectors are finite-precision numerical objects. Residual, M-orthogonality, discrete eigenvalue error and continuum refinement are distinct. No time integration or analytically exact piecewise-linear mode is claimed.",
            "ja": "固定された離散対象の解析・有理数参照です。連続PDEの厳密解とは区別し、対象と補助比較は元カードの適用範囲を保持します。"
          }
        },
        "reference_scope": "Closed finite-element eigenvalues independently qualify comparisons that share LAPACK. Generalized dense eigenvectors and primary M-normalized vectors are finite-precision numerical objects. Residual, M-orthogonality, discrete eigenvalue error and continuum refinement are distinct. No time integration or analytically exact piecewise-linear mode is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fem-mass-eigen/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fem-mass-eigen/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fem-mass-eigen/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fem-mass-eigen/?lang=ja"
                },
                "id": "fem-mass-eigen",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "eigensolvers",
                  "lobpcg"
                ],
                "name": {
                  "en": "Consistent-mass FEM string eigenpairs",
                  "ja": "整合質量FEM弦の一般化固有値"
                },
                "scope": {
                  "en": "Consistent-mass P1 string eigenpairs compare an M-inner-product Krylov method and actual SciPy LOBPCG with an independent discrete spectrum.",
                  "ja": "整合質量のP1弦で、M内積Krylovと実際のSciPy LOBPCGを独立離散スペクトルへ照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fem-mass-eigen/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fem-mass-eigen/?lang=ja"
            },
            "id": "fem-mass-eigen",
            "image": {
              "caption": {
                "en": "The first three M-normalized modes computed on the 63-node interior grid.",
                "ja": "内部63点で計算した、M正規化された最低3モード。"
              },
              "height": 590,
              "sha256": "4f9152e89dcc28539eaa01ef7852f77b4593072cac45d7ff322115dfb756a32a",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/fem-mass-eigen-preview.png",
              "width": 912
            },
            "name": {
              "en": "Consistent-mass FEM string eigenpairs",
              "ja": "整合質量FEM弦の一般化固有値"
            },
            "note": {
              "en": "A small 1D string only. If SciPy raises before returning, inputs are retained; unreturned internal iterates are not claimed to be saved. The 35 component checks do not replace the four full scientific cases.",
              "ja": "小規模1D弦のみ。SciPyが返す前の例外では入力を保存し、未返却の内部反復を保存したとはしません。 成分資格35判定は4科学例の合格を代用せず、元SciPy内部の未返却反復は保存済みとしません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.sparse.linalg.lobpcg.html",
          "https://slepc.upv.es/release/documentation/manual/eps.html"
        ],
        "title": {
          "en": "Consistent-mass P1 string: closed discrete and continuum eigenvalues",
          "ja": "P1整合質量弦：閉離散固有値と連続体固有値"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/fem-mass-eigen/?lang=en#fem-mass-eigen-en-measurements",
          "ja": "/numerical-methods-atlas/validation/fem-mass-eigen/?lang=ja#fem-mass-eigen-ja-measurements"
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
        "pointer": "/cases/80",
        "record_sha256": "3dbc33ae52253165c5e2e4abe1736086eddfc9c7f52cb8ec2957e4afab2afb55",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-linear-algebra-spectral/#fem-mass-eigen",
      "ja": "/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/#fem-mass-eigen"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Consistent-mass P1 string: closed discrete and continuum eigenvalues\". Unit length, tension and density, homogeneous Dirichlet endpoints, 15/31/63 interior nodes, and the lowest three eigenpairs. Compare closed discrete eigenvalues with generalized dense LAPACK, then measure error relative to (j*pi)^2 separately. Displayed vectors are saved numerical modes with arbitrary sign. Closed finite-element eigenvalues independently qualify comparisons that share LAPACK. Generalized dense eigenvectors and primary M-normalized vectors are finite-precision numerical objects. Residual, M-orthogonality, discrete eigenvalue error and continuum refinement are distinct. No time integration or analytically exact piecewise-linear mode is claimed. Model identifier: dirichlet-string-eigenproblem. Reference formula: Kx=lambda_h Mx; lambda_j,h=6*(1-cos(theta_j))/(h^2*(2+cos(theta_j))),theta_j=j*pi/(n+1); lambda_j=(j*pi)^2,phi_j(x)=sin(j*pi*x). Published parameters: {\"boundary\": \"homogeneous Dirichlet at0,1\", \"eigenpairs\": 3, \"interior_nodes\": [15, 31, 63], \"krylov_dimension\": 24, \"lobpcg_absolute_tolerance\": 1e-08, \"lobpcg_max_iterations\": 100, \"mass_density\": 1.0, \"tension\": 1.0, \"vector_action_cap\": 1000}.",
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
      "title": "Consistent-mass P1 string: closed discrete and continuum eigenvalues",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-fem-mass-eigen"
    },
    "coverage": "Resource metadata for reference-solution fem-mass-eigen. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_fem_mass_eigen.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-fem-mass-eigen-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Consistent-mass P1 string: closed discrete and continuum eigenvalues\". Unit length, tension and density, homogeneous Dirichlet endpoints, 15/31/63 interior nodes, and the lowest three eigenpairs. Compare closed discrete eigenvalues with generalized dense LAPACK, then measure error relative to (j*pi)^2 separately. Displayed vectors are saved numerical modes with arbitrary sign. Closed finite-element eigenvalues independently qualify comparisons that share LAPACK. Generalized dense eigenvectors and primary M-normalized vectors are finite-precision numerical objects. Residual, M-orthogonality, discrete eigenvalue error and continuum refinement are distinct. No time integration or analytically exact piecewise-linear mode is claimed. Model identifier: dirichlet-string-eigenproblem. Reference formula: Kx=lambda_h Mx; lambda_j,h=6*(1-cos(theta_j))/(h^2*(2+cos(theta_j))),theta_j=j*pi/(n+1); lambda_j=(j*pi)^2,phi_j(x)=sin(j*pi*x). Published parameters: {\"boundary\": \"homogeneous Dirichlet at0,1\", \"eigenpairs\": 3, \"interior_nodes\": [15, 31, 63], \"krylov_dimension\": 24, \"lobpcg_absolute_tolerance\": 1e-08, \"lobpcg_max_iterations\": 100, \"mass_density\": 1.0, \"tension\": 1.0, \"vector_action_cap\": 1000}.",
        "keywords": [
          "reference-solution",
          "fem-mass-eigen",
          "P1整合質量弦：閉離散固有値と連続体固有値",
          "Consistent-mass P1 string: closed discrete and continuum eigenvalues",
          "nma-reference-solution-fem-mass-eigen"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Consistent-mass P1 string: closed discrete and continuum eigenvalues",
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
  "id": "nma-reference-solution-fem-mass-eigen",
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
    "fem-mass-eigen",
    "P1整合質量弦：閉離散固有値と連続体固有値",
    "Consistent-mass P1 string: closed discrete and continuum eigenvalues",
    "nma-reference-solution-fem-mass-eigen"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Consistent-mass P1 string: closed discrete and continuum eigenvalues",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-fem-mass-eigen",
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

# Consistent-mass P1 string: closed discrete and continuum eigenvalues

NaN metadata entry for the reference solution "Consistent-mass P1 string: closed discrete and continuum eigenvalues". Unit length, tension and density, homogeneous Dirichlet endpoints, 15/31/63 interior nodes, and the lowest three eigenpairs. Compare closed discrete eigenvalues with generalized dense LAPACK, then measure error relative to (j*pi)^2 separately. Displayed vectors are saved numerical modes with arbitrary sign. Closed finite-element eigenvalues independently qualify comparisons that share LAPACK. Generalized dense eigenvectors and primary M-normalized vectors are finite-precision numerical objects. Residual, M-orthogonality, discrete eigenvalue error and continuum refinement are distinct. No time integration or analytically exact piecewise-linear mode is claimed. Model identifier: dirichlet-string-eigenproblem. Reference formula: Kx=lambda_h Mx; lambda_j,h=6*(1-cos(theta_j))/(h^2*(2+cos(theta_j))),theta_j=j*pi/(n+1); lambda_j=(j*pi)^2,phi_j(x)=sin(j*pi*x). Published parameters: {"boundary": "homogeneous Dirichlet at0,1", "eigenpairs": 3, "interior_nodes": [15, 31, 63], "krylov_dimension": 24, "lobpcg_absolute_tolerance": 1e-08, "lobpcg_max_iterations": 100, "mass_density": 1.0, "tension": 1.0, "vector_action_cap": 1000}.

## Identity and scope

- Card ID: nma-reference-solution-fem-mass-eigen
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/80
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

P1整合質量弦：閉離散固有値と連続体固有値



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
