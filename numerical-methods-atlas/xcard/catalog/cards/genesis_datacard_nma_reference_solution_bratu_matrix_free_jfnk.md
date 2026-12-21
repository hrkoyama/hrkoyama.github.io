---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products\". Same dimensionless1D Bratu on[0,1] with zero endpoints. The continuous family is evaluated independently in Decimal80;it is not an exact discrete root or Newton/GMRES trajectory. Continuous analytic fields,family lambda/fold and original fixed ODE/endpoint qualifications. Neither the computed continuation path nor JFNK iteration trajectory is an analytic reference. Model identifier: bratu. Reference formula: u_\\theta=2\\log\\frac{\\cosh(\\theta/2)}{\\cosh(\\theta(x-1/2))},\\quad\\lambda(\\theta)=2\\theta^2/\\cosh^2(\\theta/2). Published parameters: {\"fixed_lambda\": 3, \"interior_nodes\": [63, 127], \"reference_decimal_precision\": 80}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "bratu-matrix-free-jfnk",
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
      "en": "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
      "ja": "解析・中央差分・方向ADによるJacobian不要Newton–Krylov"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution bratu-matrix-free-jfnk. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Same dimensionless1D Bratu on[0,1] with zero endpoints. The continuous family is evaluated independently in Decimal80;it is not an exact discrete root or Newton/GMRES trajectory.",
          "ja": "同じ無次元1次元Bratu、x∈[0,1]、両端u=0。連続解析族は独立Decimal80評価であり、離散解やNewton/GMRES反復の厳密解ではありません。"
        },
        "bounds": [
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "author": "D.A.Knoll,D.E.Keyes",
            "doi": "10.1016/j.jcp.2003.08.010",
            "id": "knoll-keyes2004",
            "note": "Selectedsec2.3,2.3.1,2.3.2 and2.4.1, printedpp361–363: matrix-free Jv action, perturbation scaling, inexact forcing Eq16 and line-search globalization. Actual central difference denominator2h and eps_machine^(1/3) scaling are independently specified/qualified, not an attribution to a PETSc default. No whole41-page audit or paper solver result reuse.",
            "review": {
              "en": "Selected primary Jv,FDscale,inexactforcing andpreconditioning sections readvia disclosedcourse mirror; centralFD/cappedrule areexplicitimplementation choices.",
              "ja": "原著のJv・差分刻み・inexact forcing・前処理の選択部分を講義ミラー配送から読解。中央差分と固定clamp付き比率則は明示的な実装選択です。"
            },
            "review_level": "primary-selected-PDF-text-via-course-mirror",
            "review_scope": "Selectedsec2.3,2.3.1,2.3.2 and2.4.1, printedpp361–363: matrix-free Jv action, perturbation scaling, inexact forcing Eq16 and line-search globalization. Actual central difference denominator2h and eps_machine^(1/3) scaling are independently specified/qualified, not an attribution to a PETSc default. No whole41-page audit or paper solver result reuse.",
            "role": "algorithm-primary",
            "title": "Jacobian-free Newton-Krylov methods: a survey of approaches and applications",
            "type": "article",
            "url": "https://inf.ufes.br/~luciac/comcie/JFNK-Knoll.pdf",
            "year": 2004
          },
          {
            "author": "S. C. Eisenstat and H. F. Walker",
            "doi": "10.1137/0917003",
            "id": "eisenstat-walker1996",
            "note": "Section1 AlgorithmIN/Eq1.2; selectedsec2 Choice2/Eq2.6; practical-safeguard paragraphssec2.1, printedpp16,20,22–23. Core eta=gamma*(||F_k||/||F_{k-1}||)^alpha is Choice2-style. Our gamma.9/alpha1.5 with eta_initial.3 and fixed[.001,.5] clamp omits the paper’s previous-eta safeguard. This is a declared variant, not its complete safeguarded algorithm or an asymptotic convergence certification.",
            "review": {
              "en": "Read selected Algorithm IN, Choice 2 and safeguard passages from the author-hosted original; not a full proof or performance-table audit.",
              "ja": "著者公開の原著PDFからAlgorithm IN、Choice 2と実用的safeguardの選択部分を確認。本文全体・全証明・性能表の監査ではありません。"
            },
            "review_level": "primary-selected-PDF-text",
            "review_scope": "Section1 AlgorithmIN/Eq1.2; selectedsec2 Choice2/Eq2.6; practical-safeguard paragraphssec2.1, printedpp16,20,22–23. Core eta=gamma*(||F_k||/||F_{k-1}||)^alpha is Choice2-style. Our gamma.9/alpha1.5 with eta_initial.3 and fixed[.001,.5] clamp omits the paper’s previous-eta safeguard. This is a declared variant, not its complete safeguarded algorithm or an asymptotic convergence certification.",
            "role": "algorithm-primary",
            "title": "Choosing the Forcing Terms in an Inexact Newton Method",
            "type": "article",
            "url": "https://users.wpi.edu/~walker/Papers/forcing_terms,SISC_17,1996,16-32.pdf",
            "year": 1996
          },
          {
            "author": "Hans Petter Langtangen",
            "id": "langtangen-bratu-official",
            "note": "Problem8/Eq52: boundary-value equation, analytic cosh family, branch count and printed rounded critical value. The author’s parameter equals2 times our theta. Independent Decimal80 exact-family qualification remains the numerical reference; the printed rounded anchor is a separate coarse check.",
            "review": {
              "en": "Read author exercise exactfamily/twobranches/roundedcritical; itsparameter istwiceourtheta. Independentderivation/Decimal80qualification;1914originalunread.",
              "ja": "著者教材のBratu解析族と二枝・丸めた臨界値を確認。変数は採用thetaの2倍で、別導出とDecimal80で資格。1914原著は未読です。"
            },
            "review_level": "author-selected-exact-solution-exercise",
            "review_scope": "Problem8/Eq52: boundary-value equation, analytic cosh family, branch count and printed rounded critical value. The author’s parameter equals2 times our theta. Independent Decimal80 exact-family qualification remains the numerical reference; the printed rounded anchor is a separate coarse check.",
            "role": "analytic-reference",
            "title": "Finite differences for the1D Bratu problem,Problem8",
            "type": "author-course-documentation",
            "url": "https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html",
            "year": 2014
          },
          {
            "author": "PETSc developers",
            "id": "petsc-snes-official",
            "note": "Selected Inexact Newton-like Methods and beginning of Matrix-Free Methods, residual forcing inequality and matrix-free/preconditioner distinction. Context only. No PETSc installation/execution or borrowed numerical success. Our hyperplane continuation is not a claim to implement every SNES arc-length scheme.",
            "review": {
              "en": "Selected official3.26.1sections only; noPETSc execution orborrowed result. Distinguish itsquadraticarcconstraint fromourhyperplane.",
              "ja": "公式3.26.1文書の関連節のみ確認。PETScを使用・実行した成功値は借用せず、二次arc制約と採用超平面を区別します。"
            },
            "review_level": "official-selected-documentation",
            "review_scope": "Selected Inexact Newton-like Methods and beginning of Matrix-Free Methods, residual forcing inequality and matrix-free/preconditioner distinction. Context only. No PETSc installation/execution or borrowed numerical success. Our hyperplane continuation is not a claim to implement every SNES arc-length scheme.",
            "role": "context-only",
            "title": "PETSc SNES nonlinear solvers: matrix-free,inexact Newton and arc length",
            "type": "official-documentation",
            "url": "https://petsc.org/release/manual/snes/",
            "year": 2026
          }
        ],
        "components": [
          "u"
        ],
        "dimension": 1,
        "field_type": "scalar",
        "formula": "u_\\theta=2\\log\\frac{\\cosh(\\theta/2)}{\\cosh(\\theta(x-1/2))},\\quad\\lambda(\\theta)=2\\theta^2/\\cosh^2(\\theta/2)",
        "id": "bratu-matrix-free-jfnk",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "bratu",
        "parameters": {
          "fixed_lambda": 3,
          "interior_nodes": [
            63,
            127
          ],
          "reference_decimal_precision": 80
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-bratu-continuation-jfnk/#bratu-matrix-free-jfnk",
          "ja": "/numerical-methods-atlas/ja/read/validation-bratu-continuation-jfnk/#bratu-matrix-free-jfnk"
        },
        "reference_scope": "Continuous analytic fields,family lambda/fold and original fixed ODE/endpoint qualifications. Neither the computed continuation path nor JFNK iteration trajectory is an analytic reference.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-matrix-free-jfnk/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-matrix-free-jfnk/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=ja"
                },
                "id": "bratu-matrix-free-jfnk",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "jacobian-free-newton-krylov",
                  "gmres",
                  "thomas",
                  "automatic-differentiation",
                  "centered-difference"
                ],
                "name": {
                  "en": "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
                  "ja": "解析・中央差分・方向ADによるJacobian不要Newton–Krylov"
                },
                "scope": {
                  "en": "Solve both Bratu branches with three Jv choices without assembling the nonlinear Jacobian; retain forcing, actual residuals and evaluation counts.",
                  "ja": "非線形Jacobianを組み立てずにBratuの上下枝を3種類のJvで解き、forcingと実際の残差・評価回数を保存します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-matrix-free-jfnk/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-matrix-free-jfnk/?lang=ja"
            },
            "id": "bratu-matrix-free-jfnk",
            "image": {
              "caption": {
                "en": "Preview of stored N=127 Newton residuals,upper-branch field/reference,Jv errors and actual evaluation counts. Run indices match the saved CSV.",
                "ja": "保存したN=127のNewton残差、上枝の解と解析参照、Jv誤差、実評価回数を示す縮小図。run indexは保存CSVに対応します。"
              },
              "height": 800,
              "sha256": "3a1e124b0f2af0be276bbb1f6bfbc6168af1fd7dcb975e891ab793c6cc4827b1",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-matrix-free-jfnk-preview.png",
              "width": 1100
            },
            "name": {
              "en": "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
              "ja": "解析・中央差分・方向ADによるJacobian不要Newton–Krylov"
            },
            "note": {
              "en": "An educational small1D BVP. AD covers only elementary arithmetic, exp and linear boundary padding. Small Hessenberg matrices and Krylov bases are stored. The fixed eta floor precludes claiming the unmodified EW asymptotic theorem. No general-AD/PETSc equivalence, speedup or global-convergence guarantee.",
              "ja": "小1次元BVP向けの教育実装です。ADは四則・exp・境界paddingの方向微分に限ります。小Hessenberg行列と基底は保持します。ηの固定下限があるため、原著EWの漸近収束定理、一般AD/PETScとの同等性、速度向上や大域収束は主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html"
        ],
        "title": {
          "en": "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
          "ja": "解析・中央差分・方向ADによるJacobian不要Newton–Krylov"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=en#bratu-matrix-free-jfnk-en-measurements",
          "ja": "/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=ja#bratu-matrix-free-jfnk-ja-measurements"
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
        "pointer": "/cases/82",
        "record_sha256": "14ad1aa2b5c4a5182f7f41f119de72c446c585d0aaefc921cc8d2357bf462b48",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-bratu-continuation-jfnk/#bratu-matrix-free-jfnk",
      "ja": "/numerical-methods-atlas/ja/read/validation-bratu-continuation-jfnk/#bratu-matrix-free-jfnk"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products\". Same dimensionless1D Bratu on[0,1] with zero endpoints. The continuous family is evaluated independently in Decimal80;it is not an exact discrete root or Newton/GMRES trajectory. Continuous analytic fields,family lambda/fold and original fixed ODE/endpoint qualifications. Neither the computed continuation path nor JFNK iteration trajectory is an analytic reference. Model identifier: bratu. Reference formula: u_\\theta=2\\log\\frac{\\cosh(\\theta/2)}{\\cosh(\\theta(x-1/2))},\\quad\\lambda(\\theta)=2\\theta^2/\\cosh^2(\\theta/2). Published parameters: {\"fixed_lambda\": 3, \"interior_nodes\": [63, 127], \"reference_decimal_precision\": 80}.",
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
      "title": "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-matrix-free-jfnk"
    },
    "coverage": "Resource metadata for reference-solution bratu-matrix-free-jfnk. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_bratu_matrix_free_jfnk.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-bratu-matrix-free-jfnk-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products\". Same dimensionless1D Bratu on[0,1] with zero endpoints. The continuous family is evaluated independently in Decimal80;it is not an exact discrete root or Newton/GMRES trajectory. Continuous analytic fields,family lambda/fold and original fixed ODE/endpoint qualifications. Neither the computed continuation path nor JFNK iteration trajectory is an analytic reference. Model identifier: bratu. Reference formula: u_\\theta=2\\log\\frac{\\cosh(\\theta/2)}{\\cosh(\\theta(x-1/2))},\\quad\\lambda(\\theta)=2\\theta^2/\\cosh^2(\\theta/2). Published parameters: {\"fixed_lambda\": 3, \"interior_nodes\": [63, 127], \"reference_decimal_precision\": 80}.",
        "keywords": [
          "reference-solution",
          "bratu-matrix-free-jfnk",
          "解析・中央差分・方向ADによるJacobian不要Newton–Krylov",
          "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
          "nma-reference-solution-bratu-matrix-free-jfnk"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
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
  "id": "nma-reference-solution-bratu-matrix-free-jfnk",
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
    "bratu-matrix-free-jfnk",
    "解析・中央差分・方向ADによるJacobian不要Newton–Krylov",
    "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
    "nma-reference-solution-bratu-matrix-free-jfnk"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-matrix-free-jfnk",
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

# Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products

NaN metadata entry for the reference solution "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products". Same dimensionless1D Bratu on[0,1] with zero endpoints. The continuous family is evaluated independently in Decimal80;it is not an exact discrete root or Newton/GMRES trajectory. Continuous analytic fields,family lambda/fold and original fixed ODE/endpoint qualifications. Neither the computed continuation path nor JFNK iteration trajectory is an analytic reference. Model identifier: bratu. Reference formula: u_\theta=2\log\frac{\cosh(\theta/2)}{\cosh(\theta(x-1/2))},\quad\lambda(\theta)=2\theta^2/\cosh^2(\theta/2). Published parameters: {"fixed_lambda": 3, "interior_nodes": [63, 127], "reference_decimal_precision": 80}.

## Identity and scope

- Card ID: nma-reference-solution-bratu-matrix-free-jfnk
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/82
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

解析・中央差分・方向ADによるJacobian不要Newton–Krylov



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
