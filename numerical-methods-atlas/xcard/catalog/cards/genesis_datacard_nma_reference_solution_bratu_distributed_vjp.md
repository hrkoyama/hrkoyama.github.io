---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients\". A one-dimensional zero-Dirichlet problem with 63 interior nodes. The coefficient a(x)=2+Btheta uses 8/16/32 linear-hat controls and stays between 1.7 and 2.3 in the fixed main cases. Endpoint coefficient controls are not zeroed like state Dirichlet values. A separately evaluated full dense-hat matrix and banded tangent solves for all controls form the numerical reference. They differ from the primary two-neighbor gather/scatter action but share the discrete forward model. This is not an independent exact continuum PDE solution or a claim of m-fold wall-time speedup. Coefficient-profile figures remain one-dimensional. Reference type: numerical-reference. Model identifier: bratu. Reference formula: J_hU_\\theta=\\operatorname{diag}(e^u)B,\\quad J_h^\\top p=q,\\quad \\nabla_\\theta\\Psi=B^\\top(e^u\\odot p). Published parameters: {\"case_id\": \"bratu-distributed-vjp\", \"coefficient_baseline\": 2, \"coefficient_controls\": [8, 16, 32], \"fixed_coefficient_range\": [1.7, 2.3], \"inputs_sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"interior_nodes\": 63, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/cases/bratu-distributed-vjp\", \"member\": \"inputs.json\", \"registry_group\": \"adjoint\", \"sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json\"}}."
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
    "legacy_id": "bratu-distributed-vjp",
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
      "en": "Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients",
      "ja": "分布Bratu係数の独立dense感度と行列不要VJP"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution bratu-distributed-vjp. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "A one-dimensional zero-Dirichlet problem with 63 interior nodes. The coefficient a(x)=2+Btheta uses 8/16/32 linear-hat controls and stays between 1.7 and 2.3 in the fixed main cases. Endpoint coefficient controls are not zeroed like state Dirichlet values.",
          "ja": "1D同次Dirichlet、63内点。a(x)=2+Bθは8/16/32個の線形hat制御で、主固定例は1.7≤a≤2.3。端点係数は零Dirichlet状態と異なり固定零にしません。"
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
            "note": "The source owner records this selected reading: Reverse-mode cotangent map definition and input/output shapes. Terminology only; no JAX implementation, library-equivalence or framework execution claim. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "official-documentation-selected-API",
            "role": "terminology-only",
            "title": "JAX vjp API",
            "url": "https://docs.jax.dev/en/latest/_autosummary/jax.vjp.html"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Bratu BVP/cosh family/critical value and FD exercise. Source theta=2*the alpha in old sensitivity module. Continuum family only, never the exact discrete fold/state. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "author-teaching-source-selected-equation",
            "role": "continuum-model-context-only",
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
          "state",
          "coefficient field",
          "parameter gradient",
          "duality error",
          "work counters"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "J_hU_\\theta=\\operatorname{diag}(e^u)B,\\quad J_h^\\top p=q,\\quad \\nabla_\\theta\\Psi=B^\\top(e^u\\odot p).",
        "id": "bratu-distributed-vjp",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "bratu",
        "parameters": {
          "case_id": "bratu-distributed-vjp",
          "coefficient_baseline": 2,
          "coefficient_controls": [
            8,
            16,
            32
          ],
          "fixed_coefficient_range": [
            1.7,
            2.3
          ],
          "inputs_sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7",
          "interior_nodes": 63,
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/cases/bratu-distributed-vjp",
            "member": "inputs.json",
            "registry_group": "adjoint",
            "sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-adjoint/#bratu-distributed-vjp",
          "ja": "/numerical-methods-atlas/ja/read/validation-adjoint/#bratu-distributed-vjp"
        },
        "reference_scope": "A separately evaluated full dense-hat matrix and banded tangent solves for all controls form the numerical reference. They differ from the primary two-neighbor gather/scatter action but share the discrete forward model. This is not an independent exact continuum PDE solution or a claim of m-fold wall-time speedup. Coefficient-profile figures remain one-dimensional.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-distributed-vjp/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-distributed-vjp/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=ja"
                },
                "id": "bratu-distributed-vjp",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "adjoint",
                  "gmres",
                  "centered-difference",
                  "newton"
                ],
                "name": {
                  "en": "Matrix-free VJP for distributed Bratu coefficients",
                  "ja": "分布係数Bratuの行列非形成VJP"
                },
                "scope": {
                  "en": "Represent8/16/32 spatial controls with two local hat weights per node; compare objective-wise adjoint VJPs with a separate full-sensitivity reference.",
                  "ja": "2重みだけの局所hat作用で8/16/32個の空間係数を表し、目的関数ごとの随伴VJPを全感度参照と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-distributed-vjp/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-distributed-vjp/?lang=ja"
            },
            "id": "bratu-distributed-vjp",
            "image": {
              "caption": {
                "en": "Matrix-free VJP for distributed Bratu coefficients. Preview from actual saved numerical data for a one-dimensional problem.",
                "ja": "分布係数Bratuの行列非形成VJP。実際の保存数値データの縮小図で、1次元問題です。"
              },
              "height": 645,
              "sha256": "35e108b2ceca8fca74577a9858ac1bda6a5a8cf04c1e68810b90308f39c77ad0",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp-preview.png",
              "width": 1068
            },
            "name": {
              "en": "Matrix-free VJP for distributed Bratu coefficients",
              "ja": "分布係数Bratuの行列非形成VJP"
            },
            "note": {
              "en": "Derivative verification at the same discrete state, not independent physical-PDE truth or general AD. Persistent arrays and fixed Krylov workspace inventories are not RSS measurements. For m=2, theta endpoints are[a-b-2,a+b-2], distinct from physical coefficient endpoints[a-b,a+b]. The retained /solver/gmres/retention_adaptation text is historicalR1/R2;the newcontract explicitly overrides it for mixed-precisionSTATEsolves. ProjectedUNMET is separatelysaved.",
              "ja": "同じ離散状態の微分検証で、独立した物理PDE解の証明や一般ADではありません。保存arrayと固定Krylov workspaceの記録はRSS測定ではありません。m=2のθ端点は[a-b-2,a+b-2]で、物理係数端点[a-b,a+b]と区別します。 inputsの/solver/gmres/retention_adaptationはR1/R2の履歴記述で、現状態解法は新契約の明示混合精度が上書きします。射影解の未達は別保存します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://docs.jax.dev/en/latest/_autosummary/jax.vjp.html",
          "https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html",
          "https://docs.python.org/3.12/library/decimal.html"
        ],
        "title": {
          "en": "Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients",
          "ja": "分布Bratu係数の独立dense感度と行列不要VJP"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=en#bratu-distributed-vjp-en-measurements",
          "ja": "/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=ja#bratu-distributed-vjp-ja-measurements"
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
        "pointer": "/cases/89",
        "record_sha256": "0057e109d44bf9fa68948a6df0e4f0dbcfb8c826b283fb826310d6fc1bad43a7",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-adjoint/#bratu-distributed-vjp",
      "ja": "/numerical-methods-atlas/ja/read/validation-adjoint/#bratu-distributed-vjp"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients\". A one-dimensional zero-Dirichlet problem with 63 interior nodes. The coefficient a(x)=2+Btheta uses 8/16/32 linear-hat controls and stays between 1.7 and 2.3 in the fixed main cases. Endpoint coefficient controls are not zeroed like state Dirichlet values. A separately evaluated full dense-hat matrix and banded tangent solves for all controls form the numerical reference. They differ from the primary two-neighbor gather/scatter action but share the discrete forward model. This is not an independent exact continuum PDE solution or a claim of m-fold wall-time speedup. Coefficient-profile figures remain one-dimensional. Reference type: numerical-reference. Model identifier: bratu. Reference formula: J_hU_\\theta=\\operatorname{diag}(e^u)B,\\quad J_h^\\top p=q,\\quad \\nabla_\\theta\\Psi=B^\\top(e^u\\odot p). Published parameters: {\"case_id\": \"bratu-distributed-vjp\", \"coefficient_baseline\": 2, \"coefficient_controls\": [8, 16, 32], \"fixed_coefficient_range\": [1.7, 2.3], \"inputs_sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"interior_nodes\": 63, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/cases/bratu-distributed-vjp\", \"member\": \"inputs.json\", \"registry_group\": \"adjoint\", \"sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json\"}}.",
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
      "title": "Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-distributed-vjp"
    },
    "coverage": "Resource metadata for reference-solution bratu-distributed-vjp. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_bratu_distributed_vjp.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-bratu-distributed-vjp-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients\". A one-dimensional zero-Dirichlet problem with 63 interior nodes. The coefficient a(x)=2+Btheta uses 8/16/32 linear-hat controls and stays between 1.7 and 2.3 in the fixed main cases. Endpoint coefficient controls are not zeroed like state Dirichlet values. A separately evaluated full dense-hat matrix and banded tangent solves for all controls form the numerical reference. They differ from the primary two-neighbor gather/scatter action but share the discrete forward model. This is not an independent exact continuum PDE solution or a claim of m-fold wall-time speedup. Coefficient-profile figures remain one-dimensional. Reference type: numerical-reference. Model identifier: bratu. Reference formula: J_hU_\\theta=\\operatorname{diag}(e^u)B,\\quad J_h^\\top p=q,\\quad \\nabla_\\theta\\Psi=B^\\top(e^u\\odot p). Published parameters: {\"case_id\": \"bratu-distributed-vjp\", \"coefficient_baseline\": 2, \"coefficient_controls\": [8, 16, 32], \"fixed_coefficient_range\": [1.7, 2.3], \"inputs_sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"interior_nodes\": 63, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/cases/bratu-distributed-vjp\", \"member\": \"inputs.json\", \"registry_group\": \"adjoint\", \"sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "bratu-distributed-vjp",
          "分布Bratu係数の独立dense感度と行列不要VJP",
          "Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients",
          "nma-reference-solution-bratu-distributed-vjp"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients",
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
  "id": "nma-reference-solution-bratu-distributed-vjp",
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
    "bratu-distributed-vjp",
    "分布Bratu係数の独立dense感度と行列不要VJP",
    "Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients",
    "nma-reference-solution-bratu-distributed-vjp"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-distributed-vjp",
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

# Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients

NaN metadata entry for the reference solution "Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients". A one-dimensional zero-Dirichlet problem with 63 interior nodes. The coefficient a(x)=2+Btheta uses 8/16/32 linear-hat controls and stays between 1.7 and 2.3 in the fixed main cases. Endpoint coefficient controls are not zeroed like state Dirichlet values. A separately evaluated full dense-hat matrix and banded tangent solves for all controls form the numerical reference. They differ from the primary two-neighbor gather/scatter action but share the discrete forward model. This is not an independent exact continuum PDE solution or a claim of m-fold wall-time speedup. Coefficient-profile figures remain one-dimensional. Reference type: numerical-reference. Model identifier: bratu. Reference formula: J_hU_\theta=\operatorname{diag}(e^u)B,\quad J_h^\top p=q,\quad \nabla_\theta\Psi=B^\top(e^u\odot p). Published parameters: {"case_id": "bratu-distributed-vjp", "coefficient_baseline": 2, "coefficient_controls": [8, 16, 32], "fixed_coefficient_range": [1.7, 2.3], "inputs_sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7", "interior_nodes": 63, "public_inputs": {"edition": "2026-11-24", "json_pointer": "/cases/bratu-distributed-vjp", "member": "inputs.json", "registry_group": "adjoint", "sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-bratu-distributed-vjp
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/89
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

分布Bratu係数の独立dense感度と行列不要VJP



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
