---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Rotated diffusion: full-tensor Q1, MG and AMG\". Unit square, zero Dirichlet, K=R(pi/6)diag(1,.01)R^T, exact sin(pi x)sin(pi y), N16/32/64. u=xy,f=-2Kxy patch, analytic-flux source, integrated L2/energy error,4/6point quadrature sensitivity and direct-solve comparison. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established. Reference type: manufactured. Model identifier: tensor-diffusion. Reference formula: -\\nabla\\cdot(K\\nabla u)=f,\\quad K=R(\\pi/6)\\operatorname{diag}(1,.01)R^T; f=\\pi^2(K_{xx}+K_{yy})\\sin\\pi x\\sin\\pi y-2\\pi^2K_{xy}\\cos\\pi x\\cos\\pi y. Published parameters: {\"angle_pi_units\": 0.16666666666666666, \"primary_grids\": [16, 32, 64], \"tensor_eigenvalues\": [1, 0.01]}."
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
    "legacy_id": "rotated-anisotropic-diffusion",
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
      "en": "Rotated diffusion: full-tensor Q1, MG and AMG",
      "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution rotated-anisotropic-diffusion. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Unit square, zero Dirichlet, K=R(pi/6)diag(1,.01)R^T, exact sin(pi x)sin(pi y), N16/32/64.",
          "ja": "単位正方形、零Dirichlet、K=R(pi/6)diag(1,.01)Rᵀ、厳密解sin(pi x)sin(pi y)、N16/32/64。 u=xy,f=−2Kxyパッチ、解析流束由来のsource、積分L2/energy誤差と4/6点求積感度、直接解との比較。 指定した角度・異方性の限定例。スカラーTPFAを回転テンソルへ転用せず、一般テンソルへの頑健性は保証しません。"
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
        "formula": "-\\nabla\\cdot(K\\nabla u)=f,\\quad K=R(\\pi/6)\\operatorname{diag}(1,.01)R^T; f=\\pi^2(K_{xx}+K_{yy})\\sin\\pi x\\sin\\pi y-2\\pi^2K_{xy}\\cos\\pi x\\cos\\pi y",
        "id": "rotated-anisotropic-diffusion",
        "kind": "manufactured",
        "kind_label": {
          "en": "Manufactured solution",
          "ja": "製造解"
        },
        "model": "tensor-diffusion",
        "parameters": {
          "angle_pi_units": 0.16666666666666666,
          "primary_grids": [
            16,
            32,
            64
          ],
          "tensor_eigenvalues": [
            1,
            0.01
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-coefficient-diffusion/#rotated-anisotropic-diffusion",
          "ja": "/numerical-methods-atlas/ja/read/validation-coefficient-diffusion/#rotated-anisotropic-diffusion"
        },
        "reference_scope": "u=xy,f=-2Kxy patch, analytic-flux source, integrated L2/energy error,4/6point quadrature sensitivity and direct-solve comparison. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rotated-anisotropic-diffusion/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rotated-anisotropic-diffusion/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=ja"
                },
                "id": "rotated-anisotropic-diffusion",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "q1-fem",
                  "multigrid",
                  "amg",
                  "cg"
                ],
                "name": {
                  "en": "Rotated diffusion: full-tensor Q1, MG and AMG",
                  "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG"
                },
                "scope": {
                  "en": "Retain nonzero Kxy in the Q1 weak form and compare analytic refinement with MG/AMG convergence for the same matrix.",
                  "ja": "非零Kxyを保つQ1弱形式で、解析解への収束と同じ行列のMG・AMG収束を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rotated-anisotropic-diffusion/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rotated-anisotropic-diffusion/?lang=ja"
            },
            "id": "rotated-anisotropic-diffusion",
            "image": {
              "caption": {
                "en": "Saved2D solution, error, true residual and refinement/reference sensitivity.",
                "ja": "保存した2D解・誤差・真の残差・格子感度の検証図。"
              },
              "height": 720,
              "sha256": "07d3edeeefee73b8d77b6322833feb33972ae5138093da04c3f414d974e55ee4",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/results/rotated-anisotropic-diffusion-preview.png",
              "width": 990
            },
            "name": {
              "en": "Rotated diffusion: full-tensor Q1, MG and AMG",
              "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG"
            },
            "note": {
              "en": "One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
              "ja": "指定した角度・異方性の限定例。スカラーTPFAを回転テンソルへ転用せず、一般テンソルへの頑健性は保証しません。"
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
          "en": "Rotated diffusion: full-tensor Q1, MG and AMG",
          "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=en#rotated-anisotropic-diffusion-en-measurements",
          "ja": "/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=ja#rotated-anisotropic-diffusion-ja-measurements"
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
        "pointer": "/cases/49",
        "record_sha256": "59d260852b772d0250d16edd0d72dda29f1250f00f111ed749580aed6c8cd430",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-coefficient-diffusion/#rotated-anisotropic-diffusion",
      "ja": "/numerical-methods-atlas/ja/read/validation-coefficient-diffusion/#rotated-anisotropic-diffusion"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Rotated diffusion: full-tensor Q1, MG and AMG\". Unit square, zero Dirichlet, K=R(pi/6)diag(1,.01)R^T, exact sin(pi x)sin(pi y), N16/32/64. u=xy,f=-2Kxy patch, analytic-flux source, integrated L2/energy error,4/6point quadrature sensitivity and direct-solve comparison. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established. Reference type: manufactured. Model identifier: tensor-diffusion. Reference formula: -\\nabla\\cdot(K\\nabla u)=f,\\quad K=R(\\pi/6)\\operatorname{diag}(1,.01)R^T; f=\\pi^2(K_{xx}+K_{yy})\\sin\\pi x\\sin\\pi y-2\\pi^2K_{xy}\\cos\\pi x\\cos\\pi y. Published parameters: {\"angle_pi_units\": 0.16666666666666666, \"primary_grids\": [16, 32, 64], \"tensor_eigenvalues\": [1, 0.01]}.",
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
      "title": "Rotated diffusion: full-tensor Q1, MG and AMG",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-rotated-anisotropic-diffusion"
    },
    "coverage": "Resource metadata for reference-solution rotated-anisotropic-diffusion. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_rotated_anisotropic_diffusion.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-rotated-anisotropic-diffusion-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Rotated diffusion: full-tensor Q1, MG and AMG\". Unit square, zero Dirichlet, K=R(pi/6)diag(1,.01)R^T, exact sin(pi x)sin(pi y), N16/32/64. u=xy,f=-2Kxy patch, analytic-flux source, integrated L2/energy error,4/6point quadrature sensitivity and direct-solve comparison. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established. Reference type: manufactured. Model identifier: tensor-diffusion. Reference formula: -\\nabla\\cdot(K\\nabla u)=f,\\quad K=R(\\pi/6)\\operatorname{diag}(1,.01)R^T; f=\\pi^2(K_{xx}+K_{yy})\\sin\\pi x\\sin\\pi y-2\\pi^2K_{xy}\\cos\\pi x\\cos\\pi y. Published parameters: {\"angle_pi_units\": 0.16666666666666666, \"primary_grids\": [16, 32, 64], \"tensor_eigenvalues\": [1, 0.01]}.",
        "keywords": [
          "reference-solution",
          "rotated-anisotropic-diffusion",
          "回転異方性拡散：完全テンソルQ1とMG・AMG",
          "Rotated diffusion: full-tensor Q1, MG and AMG",
          "nma-reference-solution-rotated-anisotropic-diffusion"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Rotated diffusion: full-tensor Q1, MG and AMG",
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
  "id": "nma-reference-solution-rotated-anisotropic-diffusion",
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
    "rotated-anisotropic-diffusion",
    "回転異方性拡散：完全テンソルQ1とMG・AMG",
    "Rotated diffusion: full-tensor Q1, MG and AMG",
    "nma-reference-solution-rotated-anisotropic-diffusion"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Rotated diffusion: full-tensor Q1, MG and AMG",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-rotated-anisotropic-diffusion",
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

# Rotated diffusion: full-tensor Q1, MG and AMG

NaN metadata entry for the reference solution "Rotated diffusion: full-tensor Q1, MG and AMG". Unit square, zero Dirichlet, K=R(pi/6)diag(1,.01)R^T, exact sin(pi x)sin(pi y), N16/32/64. u=xy,f=-2Kxy patch, analytic-flux source, integrated L2/energy error,4/6point quadrature sensitivity and direct-solve comparison. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established. Reference type: manufactured. Model identifier: tensor-diffusion. Reference formula: -\nabla\cdot(K\nabla u)=f,\quad K=R(\pi/6)\operatorname{diag}(1,.01)R^T; f=\pi^2(K_{xx}+K_{yy})\sin\pi x\sin\pi y-2\pi^2K_{xy}\cos\pi x\cos\pi y. Published parameters: {"angle_pi_units": 0.16666666666666666, "primary_grids": [16, 32, 64], "tensor_eigenvalues": [1, 0.01]}.

## Identity and scope

- Card ID: nma-reference-solution-rotated-anisotropic-diffusion
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/49
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

回転異方性拡散：完全テンソルQ1とMG・AMG



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
