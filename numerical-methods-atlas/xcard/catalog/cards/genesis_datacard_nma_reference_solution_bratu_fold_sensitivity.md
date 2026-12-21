---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Discrete Bratu shooting, tangent and adjoint references near a fold\". One-dimensional Dirichlet Bratu with 31/63 interior nodes. Fixed gaps .1/.01/.001 below the discrete-fold anchor use lower-branch states. Each lambda string is converted once to binary64 and that exact value is passed to the high-precision reference. The primary reference is independent high-precision discrete shooting/fold evaluation with zero-start Thomas Newton. The continuum cosh family is a separate shape/discretization diagnostic, not the exact discrete fold or state. Same-fixed-state residual identities are separate from state error and include the cross term for an approximate adjoint. Error/conditioning plot axes are not a two-dimensional physical domain. The displayed finite-reference identity retains both direct-reference residuals and does not assume the banded solves are exact. Reference type: numerical-reference. Model identifier: bratu. Reference formula: F_h=A_hu-\\lambda e^u=0,\\quad J_hs=e^u,\\quad J_h^\\top p=h u,\\quad g=0.05\\lambda+p^Te^u;\\quad q^T(s_D-\\widehat s)=p_D^T(r_s-r_D)+r_{pD}^T(s_D-\\widehat s),\\quad b=e^u,\\ q=hu,\\ r_s=b-J_h\\widehat s,\\ r_D=b-J_hs_D,\\ r_{pD}=q-J_h^Tp_D. Published parameters: {\"branch\": \"lower\", \"case_id\": \"bratu-fold-sensitivity\", \"gaps_below_discrete_fold\": [0.1, 0.01, 0.001], \"inputs_sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"interior_nodes\": [31, 63], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/cases/bratu-fold-sensitivity\", \"member\": \"inputs.json\", \"registry_group\": \"adjoint\", \"sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json\"}}."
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
    "legacy_id": "bratu-fold-sensitivity",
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
      "en": "Discrete Bratu shooting, tangent and adjoint references near a fold",
      "ja": "離散fold近傍のBratu shooting・接線・随伴参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution bratu-fold-sensitivity. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "One-dimensional Dirichlet Bratu with 31/63 interior nodes. Fixed gaps .1/.01/.001 below the discrete-fold anchor use lower-branch states. Each lambda string is converted once to binary64 and that exact value is passed to the high-precision reference.",
          "ja": "1D同次Dirichlet Bratu、内点31/63。検証する離散fold anchorの下.1/.01/.001に固定し、下枝状態を用います。λ文字列は一度binary64へ変換し、その正確な値を高精度参照へ渡します。"
        },
        "bounds": [
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Section2.1 implicit sensitivity and2.2 simple-fold definition/arclength equations, printed265–267. Full proofs/experiments not audited; no reference table copied. Continuation already exists in56. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "author-paper-selected-equations",
            "role": "selected-author-equations-simple-fold",
            "title": "Dickson,Kelley,Ipsen,Kevrekidis:Condition Estimates for Pseudo-Arclength Continuation",
            "url": "https://ipsen.math.ncsu.edu/ps/sinum65438.pdf"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Bratu BVP/cosh family/critical value and FD exercise. Source theta=2*the alpha in old sensitivity module. Continuum family only, never the exact discrete fold/state. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "author-teaching-source-selected-equation",
            "role": "continuum-context-only",
            "title": "Author-hosted INF5620 nonlinear exercises,Problem8,Eq52",
            "url": "https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Decimal.exp correctly rounded half-even and from_float exact binary-float conversion. This supports arithmetic choices, not an already qualified numerical oracle. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "official-documentation-selected-API",
            "role": "selected-official-arithmetic-scope",
            "title": "Python3.12.16 decimal documentation",
            "url": "https://docs.python.org/3.12/library/decimal.html"
          }
        ],
        "components": [
          "lower-branch state",
          "parameter sensitivity",
          "adjoint gradient",
          "linear residual defect"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "F_h=A_hu-\\lambda e^u=0,\\quad J_hs=e^u,\\quad J_h^\\top p=h u,\\quad g=0.05\\lambda+p^Te^u;\\quad q^T(s_D-\\widehat s)=p_D^T(r_s-r_D)+r_{pD}^T(s_D-\\widehat s),\\quad b=e^u,\\ q=hu,\\ r_s=b-J_h\\widehat s,\\ r_D=b-J_hs_D,\\ r_{pD}=q-J_h^Tp_D.",
        "id": "bratu-fold-sensitivity",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "bratu",
        "parameters": {
          "branch": "lower",
          "case_id": "bratu-fold-sensitivity",
          "gaps_below_discrete_fold": [
            0.1,
            0.01,
            0.001
          ],
          "inputs_sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7",
          "interior_nodes": [
            31,
            63
          ],
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/cases/bratu-fold-sensitivity",
            "member": "inputs.json",
            "registry_group": "adjoint",
            "sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-adjoint/#bratu-fold-sensitivity",
          "ja": "/numerical-methods-atlas/ja/read/validation-adjoint/#bratu-fold-sensitivity"
        },
        "reference_scope": "The primary reference is independent high-precision discrete shooting/fold evaluation with zero-start Thomas Newton. The continuum cosh family is a separate shape/discretization diagnostic, not the exact discrete fold or state. Same-fixed-state residual identities are separate from state error and include the cross term for an approximate adjoint. Error/conditioning plot axes are not a two-dimensional physical domain. The displayed finite-reference identity retains both direct-reference residuals and does not assume the banded solves are exact.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=ja"
                },
                "id": "bratu-fold-sensitivity",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "adjoint",
                  "gmres",
                  "centered-difference",
                  "newton"
                ],
                "name": {
                  "en": "Bratu sensitivity near the discrete fold",
                  "ja": "離散fold近傍のBratu感度"
                },
                "scope": {
                  "en": "At six fixed points approaching the discrete Bratu fold, separate state error from linear-solve tolerance and compare against independent shooting gradients.",
                  "ja": "離散Bratuのfoldへ近づく6固定点で、状態誤差と線形許容差の影響を分け、独立shooting勾配と照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=ja"
            },
            "id": "bratu-fold-sensitivity",
            "image": {
              "caption": {
                "en": "Bratu sensitivity near the discrete fold. Preview from actual saved numerical data for a one-dimensional problem.",
                "ja": "離散fold近傍のBratu感度。実際の保存数値データの縮小図で、1次元問題です。"
              },
              "height": 643,
              "sha256": "99700121735f00cb3e4207a2e2d27236770b928d8cb547ff5893d81cda75fc28",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity-preview.png",
              "width": 1067
            },
            "name": {
              "en": "Bratu sensitivity near the discrete fold",
              "ja": "離散fold近傍のBratu感度"
            },
            "note": {
              "en": "The continuum fold is not the discrete fold. rtol1e-4/1e-8 targets are required; requested1e-12 is observational and unmet is never called converged. Independent accuracy of the returned gradient is a separate gate. Eigenvalue/roundoff scales are floating diagnostics, not certified intervals. Bratu J is symmetric; the nonsymmetric transpose is a separate operator control. The retained /solver/gmres/retention_adaptation text is historicalR1/R2;the newcontract explicitly overrides it for mixed-precisionSTATEsolves. ProjectedUNMET is separatelysaved.",
              "ja": "連続foldは離散foldではありません。rtol1e-4/1e-8は達成必須、requested1e-12は観測のみで未達を収束と表示しません。返却候補の独立勾配精度は別判定。最小固有値/丸めscaleは浮動小数点の診断で保証区間ではありません。BratuのJは対称であり、非対称転置は別の演算子対照です。 inputsの/solver/gmres/retention_adaptationはR1/R2の履歴記述で、現状態解法は新契約の明示混合精度が上書きします。射影解の未達は別保存します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://ipsen.math.ncsu.edu/ps/sinum65438.pdf",
          "https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html",
          "https://docs.python.org/3.12/library/decimal.html"
        ],
        "title": {
          "en": "Discrete Bratu shooting, tangent and adjoint references near a fold",
          "ja": "離散fold近傍のBratu shooting・接線・随伴参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=en#bratu-fold-sensitivity-en-measurements",
          "ja": "/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=ja#bratu-fold-sensitivity-ja-measurements"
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
        "pointer": "/cases/88",
        "record_sha256": "112a1b5455200672b6a47fcedd47b6ba27617769de9b8b8d4591c5bfcc34594b",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-adjoint/#bratu-fold-sensitivity",
      "ja": "/numerical-methods-atlas/ja/read/validation-adjoint/#bratu-fold-sensitivity"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Discrete Bratu shooting, tangent and adjoint references near a fold\". One-dimensional Dirichlet Bratu with 31/63 interior nodes. Fixed gaps .1/.01/.001 below the discrete-fold anchor use lower-branch states. Each lambda string is converted once to binary64 and that exact value is passed to the high-precision reference. The primary reference is independent high-precision discrete shooting/fold evaluation with zero-start Thomas Newton. The continuum cosh family is a separate shape/discretization diagnostic, not the exact discrete fold or state. Same-fixed-state residual identities are separate from state error and include the cross term for an approximate adjoint. Error/conditioning plot axes are not a two-dimensional physical domain. The displayed finite-reference identity retains both direct-reference residuals and does not assume the banded solves are exact. Reference type: numerical-reference. Model identifier: bratu. Reference formula: F_h=A_hu-\\lambda e^u=0,\\quad J_hs=e^u,\\quad J_h^\\top p=h u,\\quad g=0.05\\lambda+p^Te^u;\\quad q^T(s_D-\\widehat s)=p_D^T(r_s-r_D)+r_{pD}^T(s_D-\\widehat s),\\quad b=e^u,\\ q=hu,\\ r_s=b-J_h\\widehat s,\\ r_D=b-J_hs_D,\\ r_{pD}=q-J_h^Tp_D. Published parameters: {\"branch\": \"lower\", \"case_id\": \"bratu-fold-sensitivity\", \"gaps_below_discrete_fold\": [0.1, 0.01, 0.001], \"inputs_sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"interior_nodes\": [31, 63], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/cases/bratu-fold-sensitivity\", \"member\": \"inputs.json\", \"registry_group\": \"adjoint\", \"sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json\"}}.",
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
      "title": "Discrete Bratu shooting, tangent and adjoint references near a fold",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-fold-sensitivity"
    },
    "coverage": "Resource metadata for reference-solution bratu-fold-sensitivity. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_bratu_fold_sensitivity.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-bratu-fold-sensitivity-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Discrete Bratu shooting, tangent and adjoint references near a fold\". One-dimensional Dirichlet Bratu with 31/63 interior nodes. Fixed gaps .1/.01/.001 below the discrete-fold anchor use lower-branch states. Each lambda string is converted once to binary64 and that exact value is passed to the high-precision reference. The primary reference is independent high-precision discrete shooting/fold evaluation with zero-start Thomas Newton. The continuum cosh family is a separate shape/discretization diagnostic, not the exact discrete fold or state. Same-fixed-state residual identities are separate from state error and include the cross term for an approximate adjoint. Error/conditioning plot axes are not a two-dimensional physical domain. The displayed finite-reference identity retains both direct-reference residuals and does not assume the banded solves are exact. Reference type: numerical-reference. Model identifier: bratu. Reference formula: F_h=A_hu-\\lambda e^u=0,\\quad J_hs=e^u,\\quad J_h^\\top p=h u,\\quad g=0.05\\lambda+p^Te^u;\\quad q^T(s_D-\\widehat s)=p_D^T(r_s-r_D)+r_{pD}^T(s_D-\\widehat s),\\quad b=e^u,\\ q=hu,\\ r_s=b-J_h\\widehat s,\\ r_D=b-J_hs_D,\\ r_{pD}=q-J_h^Tp_D. Published parameters: {\"branch\": \"lower\", \"case_id\": \"bratu-fold-sensitivity\", \"gaps_below_discrete_fold\": [0.1, 0.01, 0.001], \"inputs_sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"interior_nodes\": [31, 63], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/cases/bratu-fold-sensitivity\", \"member\": \"inputs.json\", \"registry_group\": \"adjoint\", \"sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "bratu-fold-sensitivity",
          "離散fold近傍のBratu shooting・接線・随伴参照",
          "Discrete Bratu shooting, tangent and adjoint references near a fold",
          "nma-reference-solution-bratu-fold-sensitivity"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Discrete Bratu shooting, tangent and adjoint references near a fold",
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
  "id": "nma-reference-solution-bratu-fold-sensitivity",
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
    "bratu-fold-sensitivity",
    "離散fold近傍のBratu shooting・接線・随伴参照",
    "Discrete Bratu shooting, tangent and adjoint references near a fold",
    "nma-reference-solution-bratu-fold-sensitivity"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Discrete Bratu shooting, tangent and adjoint references near a fold",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-fold-sensitivity",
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

# Discrete Bratu shooting, tangent and adjoint references near a fold

NaN metadata entry for the reference solution "Discrete Bratu shooting, tangent and adjoint references near a fold". One-dimensional Dirichlet Bratu with 31/63 interior nodes. Fixed gaps .1/.01/.001 below the discrete-fold anchor use lower-branch states. Each lambda string is converted once to binary64 and that exact value is passed to the high-precision reference. The primary reference is independent high-precision discrete shooting/fold evaluation with zero-start Thomas Newton. The continuum cosh family is a separate shape/discretization diagnostic, not the exact discrete fold or state. Same-fixed-state residual identities are separate from state error and include the cross term for an approximate adjoint. Error/conditioning plot axes are not a two-dimensional physical domain. The displayed finite-reference identity retains both direct-reference residuals and does not assume the banded solves are exact. Reference type: numerical-reference. Model identifier: bratu. Reference formula: F_h=A_hu-\lambda e^u=0,\quad J_hs=e^u,\quad J_h^\top p=h u,\quad g=0.05\lambda+p^Te^u;\quad q^T(s_D-\widehat s)=p_D^T(r_s-r_D)+r_{pD}^T(s_D-\widehat s),\quad b=e^u,\ q=hu,\ r_s=b-J_h\widehat s,\ r_D=b-J_hs_D,\ r_{pD}=q-J_h^Tp_D. Published parameters: {"branch": "lower", "case_id": "bratu-fold-sensitivity", "gaps_below_discrete_fold": [0.1, 0.01, 0.001], "inputs_sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7", "interior_nodes": [31, 63], "public_inputs": {"edition": "2026-11-24", "json_pointer": "/cases/bratu-fold-sensitivity", "member": "inputs.json", "registry_group": "adjoint", "sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-bratu-fold-sensitivity
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/88
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

離散fold近傍のBratu shooting・接線・随伴参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
