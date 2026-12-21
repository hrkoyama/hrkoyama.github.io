---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Annular vector-viscous MMS: force qualified by independent stress differentiation\". 1≤r≤2, periodic angle, mu=1+.2r², lambda0 and zero velocity on both circles. A(s)=(s−1)(4−s), u=(A(1+xy),A(x²−y²)/2). Nr8/16/32,Ntheta2Nr. Derive stress/force from the Cartesian vector field with s=x²+y²,A=(s-1)(4-s), then qualify force by separate Cartesian stress finite differentiation. Also check independent integrated body force(756pi/5,0). Manufactured solution with independent analytic/finite-difference force checks, not an executed MFEM reference. Separate radial weights, physical circular traction, reactions and dissipation/work. This annular linear vector BVP has no pressure/incompressibility constraint and excludes the axis. Reference type: manufactured. Model identifier: variable-viscosity-vector. Reference formula: s=x*x+y*y; A=(s-1)*(4-s); u=(A*(1+x*y),A*(x*x-y*y)/2); mu=1+.2*s; f=-div(2*mu*epsilon(u)). Published parameters: {\"angle_period\": 6.283185307179586, \"angular_factor\": 2, \"axis_included\": false, \"excluded_region\": \"r<1 or r>2\", \"integrated_body_force\": [\"756*pi/5\", 0], \"lambda\": 0, \"mu\": \"1+.2*r^2\", \"radial_bounds\": [1, 2], \"radial_grids\": [8, 16, 32]}."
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
    "legacy_id": "annular-viscous-mms",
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
      "en": "Annular vector-viscous MMS: force qualified by independent stress differentiation",
      "ja": "環状粘性ベクトルMMS：独立応力微分で外力を確認"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution annular-viscous-mms. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "1≤r≤2, periodic angle, mu=1+.2r², lambda0 and zero velocity on both circles. A(s)=(s−1)(4−s), u=(A(1+xy),A(x²−y²)/2). Nr8/16/32,Ntheta2Nr. Derive stress/force from the Cartesian vector field with s=x²+y²,A=(s-1)(4-s), then qualify force by separate Cartesian stress finite differentiation. Also check independent integrated body force(756pi/5,0).",
          "ja": "1≤r≤2、theta周期、mu=1+.2r²、lambda=0、両円でu=0。A(s)=(s−1)(4−s)、u=(A(1+xy),A(x²−y²)/2)。Nr8/16/32、Ntheta=2Nr。s=x²+y²、A=(s−1)(4−s)のCartesianベクトル場から応力と外力を解析的に導き、別のCartesian差分応力微分で確認します。体積外力の独立積分(756π/5,0)も照合します。"
        },
        "bounds": [
          [
            -2,
            2
          ],
          [
            -2,
            2
          ]
        ],
        "citations": [
          {
            "note": "Example2 stress sigma=lambda div(u)I+mu(grad(u)+grad(u)^T), weak formulation and traction conventions inspected. Use lambda0 as a linear vector viscous BVP; manufactured fields are derived here. MFEM not executed or copied.",
            "role": "selected-primary-reference-context",
            "title": "MFEM developers, Example2: Linear Elasticity",
            "url": "https://mfem.org/examples/"
          }
        ],
        "components": [
          "Cartesian ux",
          "Cartesian uy",
          "strain",
          "traction"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "s=x*x+y*y; A=(s-1)*(4-s); u=(A*(1+x*y),A*(x*x-y*y)/2); mu=1+.2*s; f=-div(2*mu*epsilon(u)).",
        "id": "annular-viscous-mms",
        "kind": "manufactured",
        "kind_label": {
          "en": "Manufactured solution",
          "ja": "製造解"
        },
        "model": "variable-viscosity-vector",
        "parameters": {
          "angle_period": 6.283185307179586,
          "angular_factor": 2,
          "axis_included": false,
          "excluded_region": "r<1 or r>2",
          "integrated_body_force": [
            "756*pi/5",
            0
          ],
          "lambda": 0,
          "mu": "1+.2*r^2",
          "radial_bounds": [
            1,
            2
          ],
          "radial_grids": [
            8,
            16,
            32
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-mesh-boundary/#annular-viscous-mms",
          "ja": "/numerical-methods-atlas/ja/read/validation-mesh-boundary/#annular-viscous-mms"
        },
        "reference_scope": "Manufactured solution with independent analytic/finite-difference force checks, not an executed MFEM reference. Separate radial weights, physical circular traction, reactions and dissipation/work. This annular linear vector BVP has no pressure/incompressibility constraint and excludes the axis.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/annular-viscous-mms/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/annular-viscous-mms/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=ja"
                },
                "id": "annular-viscous-mms",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "q1-fem"
                ],
                "name": {
                  "en": "Annular variable-viscosity vector PDE MMS",
                  "ja": "環状領域の可変粘性・真2DベクトルMMS"
                },
                "scope": {
                  "en": "Actually solve variable-viscosity stress divergence on an annulus; check velocity, strain, physical traction and work.",
                  "ja": "軸を除く円環で可変粘性の応力発散方程式を実際に解き、速度・歪み・境界tractionと仕事を照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/annular-viscous-mms/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/annular-viscous-mms/?lang=ja"
            },
            "id": "annular-viscous-mms",
            "image": {
              "caption": {
                "en": "Validation preview from actual saved PDE arrays and fixed-input refinement measurements.",
                "ja": "実際に保存した計算配列と固定入力の収束指標から描いた検証図。"
              },
              "height": 624,
              "sha256": "0943e0abeb936550b0b89e6d3d8b792226626a4a4e25fa9566d2228f0ea7bfcd",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/mesh-boundary/results/annular-viscous-mms-preview.png",
              "width": 960
            },
            "name": {
              "en": "Annular variable-viscosity vector PDE MMS",
              "ja": "環状領域の可変粘性・真2DベクトルMMS"
            },
            "note": {
              "en": "A linear vector viscous BVP, without divergence-free constraint, pressure or nonlinear Navier–Stokes. r>0 only; no axis stencil certification.",
              "ja": "線形vector粘性BVPです。divfree拘束・圧力・非線形Navier–Stokesは含めません。原点なしのr>0であり、軸stencil検証ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://mfem.org/examples/"
        ],
        "title": {
          "en": "Annular vector-viscous MMS: force qualified by independent stress differentiation",
          "ja": "環状粘性ベクトルMMS：独立応力微分で外力を確認"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/annular-viscous-mms/?lang=en#annular-viscous-mms-en-measurements",
          "ja": "/numerical-methods-atlas/validation/annular-viscous-mms/?lang=ja#annular-viscous-mms-ja-measurements"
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
        "pointer": "/cases/43",
        "record_sha256": "f22e57ab8cf2773bee2512ba30f0ecd812d0d440b6de9e6089423726d88a4d10",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-mesh-boundary/#annular-viscous-mms",
      "ja": "/numerical-methods-atlas/ja/read/validation-mesh-boundary/#annular-viscous-mms"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Annular vector-viscous MMS: force qualified by independent stress differentiation\". 1≤r≤2, periodic angle, mu=1+.2r², lambda0 and zero velocity on both circles. A(s)=(s−1)(4−s), u=(A(1+xy),A(x²−y²)/2). Nr8/16/32,Ntheta2Nr. Derive stress/force from the Cartesian vector field with s=x²+y²,A=(s-1)(4-s), then qualify force by separate Cartesian stress finite differentiation. Also check independent integrated body force(756pi/5,0). Manufactured solution with independent analytic/finite-difference force checks, not an executed MFEM reference. Separate radial weights, physical circular traction, reactions and dissipation/work. This annular linear vector BVP has no pressure/incompressibility constraint and excludes the axis. Reference type: manufactured. Model identifier: variable-viscosity-vector. Reference formula: s=x*x+y*y; A=(s-1)*(4-s); u=(A*(1+x*y),A*(x*x-y*y)/2); mu=1+.2*s; f=-div(2*mu*epsilon(u)). Published parameters: {\"angle_period\": 6.283185307179586, \"angular_factor\": 2, \"axis_included\": false, \"excluded_region\": \"r<1 or r>2\", \"integrated_body_force\": [\"756*pi/5\", 0], \"lambda\": 0, \"mu\": \"1+.2*r^2\", \"radial_bounds\": [1, 2], \"radial_grids\": [8, 16, 32]}.",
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
      "title": "Annular vector-viscous MMS: force qualified by independent stress differentiation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-annular-viscous-mms"
    },
    "coverage": "Resource metadata for reference-solution annular-viscous-mms. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_annular_viscous_mms.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-annular-viscous-mms-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Annular vector-viscous MMS: force qualified by independent stress differentiation\". 1≤r≤2, periodic angle, mu=1+.2r², lambda0 and zero velocity on both circles. A(s)=(s−1)(4−s), u=(A(1+xy),A(x²−y²)/2). Nr8/16/32,Ntheta2Nr. Derive stress/force from the Cartesian vector field with s=x²+y²,A=(s-1)(4-s), then qualify force by separate Cartesian stress finite differentiation. Also check independent integrated body force(756pi/5,0). Manufactured solution with independent analytic/finite-difference force checks, not an executed MFEM reference. Separate radial weights, physical circular traction, reactions and dissipation/work. This annular linear vector BVP has no pressure/incompressibility constraint and excludes the axis. Reference type: manufactured. Model identifier: variable-viscosity-vector. Reference formula: s=x*x+y*y; A=(s-1)*(4-s); u=(A*(1+x*y),A*(x*x-y*y)/2); mu=1+.2*s; f=-div(2*mu*epsilon(u)). Published parameters: {\"angle_period\": 6.283185307179586, \"angular_factor\": 2, \"axis_included\": false, \"excluded_region\": \"r<1 or r>2\", \"integrated_body_force\": [\"756*pi/5\", 0], \"lambda\": 0, \"mu\": \"1+.2*r^2\", \"radial_bounds\": [1, 2], \"radial_grids\": [8, 16, 32]}.",
        "keywords": [
          "reference-solution",
          "annular-viscous-mms",
          "環状粘性ベクトルMMS：独立応力微分で外力を確認",
          "Annular vector-viscous MMS: force qualified by independent stress differentiation",
          "nma-reference-solution-annular-viscous-mms"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Annular vector-viscous MMS: force qualified by independent stress differentiation",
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
  "id": "nma-reference-solution-annular-viscous-mms",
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
    "annular-viscous-mms",
    "環状粘性ベクトルMMS：独立応力微分で外力を確認",
    "Annular vector-viscous MMS: force qualified by independent stress differentiation",
    "nma-reference-solution-annular-viscous-mms"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Annular vector-viscous MMS: force qualified by independent stress differentiation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-annular-viscous-mms",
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

# Annular vector-viscous MMS: force qualified by independent stress differentiation

NaN metadata entry for the reference solution "Annular vector-viscous MMS: force qualified by independent stress differentiation". 1≤r≤2, periodic angle, mu=1+.2r², lambda0 and zero velocity on both circles. A(s)=(s−1)(4−s), u=(A(1+xy),A(x²−y²)/2). Nr8/16/32,Ntheta2Nr. Derive stress/force from the Cartesian vector field with s=x²+y²,A=(s-1)(4-s), then qualify force by separate Cartesian stress finite differentiation. Also check independent integrated body force(756pi/5,0). Manufactured solution with independent analytic/finite-difference force checks, not an executed MFEM reference. Separate radial weights, physical circular traction, reactions and dissipation/work. This annular linear vector BVP has no pressure/incompressibility constraint and excludes the axis. Reference type: manufactured. Model identifier: variable-viscosity-vector. Reference formula: s=x*x+y*y; A=(s-1)*(4-s); u=(A*(1+x*y),A*(x*x-y*y)/2); mu=1+.2*s; f=-div(2*mu*epsilon(u)). Published parameters: {"angle_period": 6.283185307179586, "angular_factor": 2, "axis_included": false, "excluded_region": "r<1 or r>2", "integrated_body_force": ["756*pi/5", 0], "lambda": 0, "mu": "1+.2*r^2", "radial_bounds": [1, 2], "radial_grids": [8, 16, 32]}.

## Identity and scope

- Card ID: nma-reference-solution-annular-viscous-mms
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/43
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

環状粘性ベクトルMMS：独立応力微分で外力を確認



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
