---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Checkerboard diffusion: shared flux, MG and AMG\". Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192. Nonzero two-material flux patch, residual-aware budget, direct forward/energy errors and independent triangular-P1 grid sensitivity. Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted. Reference type: numerical-reference. Model identifier: tensor-diffusion. Reference formula: -\\nabla\\cdot(a\\nabla u)=1,\\quad a\\in\\{1,100\\}; T_f=|f|/(d_L/a_L+d_R/a_R). Published parameters: {\"coefficient_values\": [1, 100], \"primary_grids\": [16, 32, 64], \"reference_evaluation\": \"Barycentric P1 interpolation at FV cell centres; empirical sensitivity, not exact bound\", \"reference_grids\": [128, 192]}."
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
    "legacy_id": "checkerboard-diffusion",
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
      "en": "Checkerboard diffusion: shared flux, MG and AMG",
      "ja": "係数ジャンプ拡散：共有流束とMG・AMG"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution checkerboard-diffusion. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192.",
          "ja": "単位正方形、零Dirichlet、f=1、対角2象限100/残り1、N16/32/64。参照P1は128/192。 非零2材料流束パッチ、残差に整合する収支、直接解の前進/energy誤差、独立三角形P1参照の格子感度。 係数比100の固定例。P1格子差は厳密誤差上界ではなく、特異交点の次数や普遍的なMG/AMG優劣は主張しません。"
        },
        "bounds": [
          [
            0,
            1
          ],
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "note": "Scalar harmonic transmissibility, shared flux and K-orthogonality restriction. No DuMux code executed.",
            "role": "selected-official-formulation-context",
            "title": "Two-point flux approximation",
            "url": "https://dumux.org/docs/doxygen/master/group___c_c_tpfa_discretization.html"
          },
          {
            "note": "CG requires a symmetric smoother. Our educational SA code is not hypre and no hypre code was run.",
            "role": "selected-official-formulation-context",
            "title": "BoomerAMG: smoother options",
            "url": "https://hypre.readthedocs.io/en/latest/solvers-boomeramg.html"
          },
          {
            "note": "Metadata and abstract only. No general robustness theorem claimed for these fixed jumps/tensors.",
            "role": "publisher-abstract-only",
            "title": "Algebraic multigrid by smoothed aggregation for second and fourth order elliptic problems",
            "url": "https://link.springer.com/article/10.1007/BF02238511"
          }
        ],
        "components": [
          "u",
          "physical flux"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "-\\nabla\\cdot(a\\nabla u)=1,\\quad a\\in\\{1,100\\}; T_f=|f|/(d_L/a_L+d_R/a_R)",
        "id": "checkerboard-diffusion",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "tensor-diffusion",
        "parameters": {
          "coefficient_values": [
            1,
            100
          ],
          "primary_grids": [
            16,
            32,
            64
          ],
          "reference_evaluation": "Barycentric P1 interpolation at FV cell centres; empirical sensitivity, not exact bound",
          "reference_grids": [
            128,
            192
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-coefficient-diffusion/#checkerboard-diffusion",
          "ja": "/numerical-methods-atlas/ja/read/validation-coefficient-diffusion/#checkerboard-diffusion"
        },
        "reference_scope": "Nonzero two-material flux patch, residual-aware budget, direct forward/energy errors and independent triangular-P1 grid sensitivity. Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/checkerboard-diffusion/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/checkerboard-diffusion/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=ja"
                },
                "id": "checkerboard-diffusion",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "multigrid",
                  "amg",
                  "cg"
                ],
                "name": {
                  "en": "Checkerboard diffusion: shared flux, MG and AMG",
                  "ja": "係数ジャンプ拡散：共有流束とMG・AMG"
                },
                "scope": {
                  "en": "Compare discontinuous-coefficient FV with independent P1 reference fields, separating linear-system residual/forward errors from continuum error.",
                  "ja": "不連続係数のFV解を独立なP1参照と比較し、線形系の残差・前進誤差と連続問題の誤差を分けます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/checkerboard-diffusion/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/checkerboard-diffusion/?lang=ja"
            },
            "id": "checkerboard-diffusion",
            "image": {
              "caption": {
                "en": "Saved2D solution, error, true residual and refinement/reference sensitivity.",
                "ja": "保存した2D解・誤差・真の残差・格子感度の検証図。"
              },
              "height": 720,
              "sha256": "874bbea94425c356ca0881fd0db4da26bccd8be3f0add3bbb0267e78c244eb1b",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/results/checkerboard-diffusion-preview.png",
              "width": 990
            },
            "name": {
              "en": "Checkerboard diffusion: shared flux, MG and AMG",
              "ja": "係数ジャンプ拡散：共有流束とMG・AMG"
            },
            "note": {
              "en": "Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted.",
              "ja": "係数比100の固定例。P1格子差は厳密誤差上界ではなく、特異交点の次数や普遍的なMG/AMG優劣は主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://dumux.org/docs/doxygen/master/group___c_c_tpfa_discretization.html",
          "https://hypre.readthedocs.io/en/latest/solvers-boomeramg.html",
          "https://link.springer.com/article/10.1007/BF02238511"
        ],
        "title": {
          "en": "Checkerboard diffusion: shared flux, MG and AMG",
          "ja": "係数ジャンプ拡散：共有流束とMG・AMG"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=en#checkerboard-diffusion-en-measurements",
          "ja": "/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=ja#checkerboard-diffusion-ja-measurements"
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
        "pointer": "/cases/48",
        "record_sha256": "da7279b85d043c0a02b9e87838d2b2feebc4826a9bac26ed51a5e734e0f5ddb3",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-coefficient-diffusion/#checkerboard-diffusion",
      "ja": "/numerical-methods-atlas/ja/read/validation-coefficient-diffusion/#checkerboard-diffusion"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Checkerboard diffusion: shared flux, MG and AMG\". Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192. Nonzero two-material flux patch, residual-aware budget, direct forward/energy errors and independent triangular-P1 grid sensitivity. Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted. Reference type: numerical-reference. Model identifier: tensor-diffusion. Reference formula: -\\nabla\\cdot(a\\nabla u)=1,\\quad a\\in\\{1,100\\}; T_f=|f|/(d_L/a_L+d_R/a_R). Published parameters: {\"coefficient_values\": [1, 100], \"primary_grids\": [16, 32, 64], \"reference_evaluation\": \"Barycentric P1 interpolation at FV cell centres; empirical sensitivity, not exact bound\", \"reference_grids\": [128, 192]}.",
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
      "title": "Checkerboard diffusion: shared flux, MG and AMG",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-checkerboard-diffusion"
    },
    "coverage": "Resource metadata for reference-solution checkerboard-diffusion. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_checkerboard_diffusion.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-checkerboard-diffusion-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Checkerboard diffusion: shared flux, MG and AMG\". Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192. Nonzero two-material flux patch, residual-aware budget, direct forward/energy errors and independent triangular-P1 grid sensitivity. Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted. Reference type: numerical-reference. Model identifier: tensor-diffusion. Reference formula: -\\nabla\\cdot(a\\nabla u)=1,\\quad a\\in\\{1,100\\}; T_f=|f|/(d_L/a_L+d_R/a_R). Published parameters: {\"coefficient_values\": [1, 100], \"primary_grids\": [16, 32, 64], \"reference_evaluation\": \"Barycentric P1 interpolation at FV cell centres; empirical sensitivity, not exact bound\", \"reference_grids\": [128, 192]}.",
        "keywords": [
          "reference-solution",
          "checkerboard-diffusion",
          "係数ジャンプ拡散：共有流束とMG・AMG",
          "Checkerboard diffusion: shared flux, MG and AMG",
          "nma-reference-solution-checkerboard-diffusion"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Checkerboard diffusion: shared flux, MG and AMG",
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
  "id": "nma-reference-solution-checkerboard-diffusion",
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
    "checkerboard-diffusion",
    "係数ジャンプ拡散：共有流束とMG・AMG",
    "Checkerboard diffusion: shared flux, MG and AMG",
    "nma-reference-solution-checkerboard-diffusion"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Checkerboard diffusion: shared flux, MG and AMG",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-checkerboard-diffusion",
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

# Checkerboard diffusion: shared flux, MG and AMG

NaN metadata entry for the reference solution "Checkerboard diffusion: shared flux, MG and AMG". Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192. Nonzero two-material flux patch, residual-aware budget, direct forward/energy errors and independent triangular-P1 grid sensitivity. Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted. Reference type: numerical-reference. Model identifier: tensor-diffusion. Reference formula: -\nabla\cdot(a\nabla u)=1,\quad a\in\{1,100\}; T_f=|f|/(d_L/a_L+d_R/a_R). Published parameters: {"coefficient_values": [1, 100], "primary_grids": [16, 32, 64], "reference_evaluation": "Barycentric P1 interpolation at FV cell centres; empirical sensitivity, not exact bound", "reference_grids": [128, 192]}.

## Identity and scope

- Card ID: nma-reference-solution-checkerboard-diffusion
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/48
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

係数ジャンプ拡散：共有流束とMG・AMG



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
