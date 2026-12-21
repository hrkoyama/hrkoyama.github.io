---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Crossing the Bratu fold with pseudo-arclength continuation\". Same dimensionless1D Bratu on[0,1] with zero endpoints. The continuous family is evaluated independently in Decimal80;it is not an exact discrete root or Newton/GMRES trajectory. Continuous analytic fields,family lambda/fold and original fixed ODE/endpoint qualifications. Neither the computed continuation path nor JFNK iteration trajectory is an analytic reference. Model identifier: bratu. Reference formula: u_\\theta=2\\log\\frac{\\cosh(\\theta/2)}{\\cosh(\\theta(x-1/2))},\\quad\\lambda(\\theta)=2\\theta^2/\\cosh^2(\\theta/2). Published parameters: {\"fixed_lambda\": 2, \"interior_nodes\": [31, 63, 127], \"reference_decimal_precision\": 80}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "bratu-fold-continuation",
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
      "en": "Crossing the Bratu fold with pseudo-arclength continuation",
      "ja": "擬似弧長継続でBratuのfoldを越える"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution bratu-fold-continuation. See the original record for evidence and limitations."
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
            "author": "K.I.Dickson,C.T.Kelley,I.C.F.Ipsen,I.G.Kevrekidis",
            "doi": "10.1137/060654384",
            "id": "dickson2007",
            "note": "Section2.2, printedpp265–266, Eqs2.2–2.5; tangent null equation, unit Euclidean tangent, augmented system and tangent hyperplane. Weighted h-sum metric is the implementation’s stated discrete variation. No full condition-number proof or original paper numerical benchmark is borrowed.",
            "review": {
              "en": "Read selected original sec2.2 tangent,normalization,hyperplane andsimple-fold scope; nofullproof audit.",
              "ja": "原著PDFの選択部分2.2節の接線・正規化・超平面制約と単純foldの範囲を読解。全文・全証明の監査ではありません。"
            },
            "review_level": "primary-selected-PDF-text",
            "review_scope": "Section2.2, printedpp265–266, Eqs2.2–2.5; tangent null equation, unit Euclidean tangent, augmented system and tangent hyperplane. Weighted h-sum metric is the implementation’s stated discrete variation. No full condition-number proof or original paper numerical benchmark is borrowed.",
            "role": "algorithm-primary",
            "title": "Condition Estimates for Pseudo-Arclength Continuation",
            "type": "article",
            "url": "https://ipsen.math.ncsu.edu/ps/sinum65438.pdf",
            "year": 2007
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
          }
        ],
        "components": [
          "u"
        ],
        "dimension": 1,
        "field_type": "scalar",
        "formula": "u_\\theta=2\\log\\frac{\\cosh(\\theta/2)}{\\cosh(\\theta(x-1/2))},\\quad\\lambda(\\theta)=2\\theta^2/\\cosh^2(\\theta/2)",
        "id": "bratu-fold-continuation",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "bratu",
        "parameters": {
          "fixed_lambda": 2,
          "interior_nodes": [
            31,
            63,
            127
          ],
          "reference_decimal_precision": 80
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-bratu-continuation-jfnk/#bratu-fold-continuation",
          "ja": "/numerical-methods-atlas/ja/read/validation-bratu-continuation-jfnk/#bratu-fold-continuation"
        },
        "reference_scope": "Continuous analytic fields,family lambda/fold and original fixed ODE/endpoint qualifications. Neither the computed continuation path nor JFNK iteration trajectory is an analytic reference.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-continuation/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-continuation/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-continuation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-continuation/?lang=ja"
                },
                "id": "bratu-fold-continuation",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "pseudo-arclength-continuation",
                  "newton",
                  "centered-difference"
                ],
                "name": {
                  "en": "Crossing the Bratu fold with pseudo-arclength continuation",
                  "ja": "擬似弧長継続でBratuのfoldを越える"
                },
                "scope": {
                  "en": "Follow the lower and upper branches of the same one-dimensional Bratu boundary-value problem; check tangents, the fold and spatial error against an independent analytic family.",
                  "ja": "同じ1次元Bratu境界値問題の下枝から上枝までを追跡し、接線・fold・独立解析族との空間誤差を調べます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-continuation/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-continuation/?lang=ja"
            },
            "id": "bratu-fold-continuation",
            "image": {
              "caption": {
                "en": "Preview of the stored branch,lambda=2 profiles,smallest Jacobian singular value and three-grid fold error. Arclength steps are not physical time.",
                "ja": "保存した分岐曲線、λ=2の上下枝、Jacobianの最小特異値、3格子のfold誤差を示す縮小図。擬似弧長stepは物理時間ではありません。"
              },
              "height": 800,
              "sha256": "3fcf16e0b6e9bbf99904d456e702679335a716a1d36d7d12aee5893150679367",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-fold-continuation-preview.png",
              "width": 1100
            },
            "name": {
              "en": "Crossing the Bratu fold with pseudo-arclength continuation",
              "ja": "擬似弧長継続でBratuのfoldを越える"
            },
            "note": {
              "en": "A small one-dimensional simple fold only. The whole-curve family comparison uses the computed midpoint as its family coordinate and is distinct from the independent fixed-lambda profile checks. The continuum fold is not an exact discrete solution. No general bifurcation-tracking or large-scale performance claim.",
              "ja": "小さな1次元の単純foldだけです。分岐曲線の解析族比較では計算した中点値を族の座標に使い、固定λの独立形状比較と区別します。連続foldは離散解そのものではなく、一般の分岐追跡や大規模性能は保証しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html"
        ],
        "title": {
          "en": "Crossing the Bratu fold with pseudo-arclength continuation",
          "ja": "擬似弧長継続でBratuのfoldを越える"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/bratu-fold-continuation/?lang=en#bratu-fold-continuation-en-measurements",
          "ja": "/numerical-methods-atlas/validation/bratu-fold-continuation/?lang=ja#bratu-fold-continuation-ja-measurements"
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
        "pointer": "/cases/81",
        "record_sha256": "25594ada8a236767e5fd0e3d65486b491148154cf241b2663135d95fc8c064b1",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-bratu-continuation-jfnk/#bratu-fold-continuation",
      "ja": "/numerical-methods-atlas/ja/read/validation-bratu-continuation-jfnk/#bratu-fold-continuation"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Crossing the Bratu fold with pseudo-arclength continuation\". Same dimensionless1D Bratu on[0,1] with zero endpoints. The continuous family is evaluated independently in Decimal80;it is not an exact discrete root or Newton/GMRES trajectory. Continuous analytic fields,family lambda/fold and original fixed ODE/endpoint qualifications. Neither the computed continuation path nor JFNK iteration trajectory is an analytic reference. Model identifier: bratu. Reference formula: u_\\theta=2\\log\\frac{\\cosh(\\theta/2)}{\\cosh(\\theta(x-1/2))},\\quad\\lambda(\\theta)=2\\theta^2/\\cosh^2(\\theta/2). Published parameters: {\"fixed_lambda\": 2, \"interior_nodes\": [31, 63, 127], \"reference_decimal_precision\": 80}.",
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
      "title": "Crossing the Bratu fold with pseudo-arclength continuation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-fold-continuation"
    },
    "coverage": "Resource metadata for reference-solution bratu-fold-continuation. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_bratu_fold_continuation.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-bratu-fold-continuation-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Crossing the Bratu fold with pseudo-arclength continuation\". Same dimensionless1D Bratu on[0,1] with zero endpoints. The continuous family is evaluated independently in Decimal80;it is not an exact discrete root or Newton/GMRES trajectory. Continuous analytic fields,family lambda/fold and original fixed ODE/endpoint qualifications. Neither the computed continuation path nor JFNK iteration trajectory is an analytic reference. Model identifier: bratu. Reference formula: u_\\theta=2\\log\\frac{\\cosh(\\theta/2)}{\\cosh(\\theta(x-1/2))},\\quad\\lambda(\\theta)=2\\theta^2/\\cosh^2(\\theta/2). Published parameters: {\"fixed_lambda\": 2, \"interior_nodes\": [31, 63, 127], \"reference_decimal_precision\": 80}.",
        "keywords": [
          "reference-solution",
          "bratu-fold-continuation",
          "擬似弧長継続でBratuのfoldを越える",
          "Crossing the Bratu fold with pseudo-arclength continuation",
          "nma-reference-solution-bratu-fold-continuation"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Crossing the Bratu fold with pseudo-arclength continuation",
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
  "id": "nma-reference-solution-bratu-fold-continuation",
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
    "bratu-fold-continuation",
    "擬似弧長継続でBratuのfoldを越える",
    "Crossing the Bratu fold with pseudo-arclength continuation",
    "nma-reference-solution-bratu-fold-continuation"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Crossing the Bratu fold with pseudo-arclength continuation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-fold-continuation",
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

# Crossing the Bratu fold with pseudo-arclength continuation

NaN metadata entry for the reference solution "Crossing the Bratu fold with pseudo-arclength continuation". Same dimensionless1D Bratu on[0,1] with zero endpoints. The continuous family is evaluated independently in Decimal80;it is not an exact discrete root or Newton/GMRES trajectory. Continuous analytic fields,family lambda/fold and original fixed ODE/endpoint qualifications. Neither the computed continuation path nor JFNK iteration trajectory is an analytic reference. Model identifier: bratu. Reference formula: u_\theta=2\log\frac{\cosh(\theta/2)}{\cosh(\theta(x-1/2))},\quad\lambda(\theta)=2\theta^2/\cosh^2(\theta/2). Published parameters: {"fixed_lambda": 2, "interior_nodes": [31, 63, 127], "reference_decimal_precision": 80}.

## Identity and scope

- Card ID: nma-reference-solution-bratu-fold-continuation
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/81
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

擬似弧長継続でBratuのfoldを越える



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
