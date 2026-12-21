---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Short-time32body dynamics from a cold Plummer-density sample\". Fixed32equal masses,antipodal truncatedr3 density-derived positions,zero velocity,epsilon.05,T.2; density scalea1 differs from pair softening. Independently coded scalar pair-force+DOP853 on the same softened32body ODE,qualified at two tolerances; cold density-derived finiteN data are not equilibriumPlummer DF or exact continuum dynamics. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: numerical-reference. Model identifier: particle-gravity. Reference formula: a_i=-sum_{j!=i}G*m_j*r_ij/(r_ij^2+eps^2)^(3/2); U=-sum_{i<j}G*m_i*m_j/sqrt(r_ij^2+eps^2). Published parameters: {\"G\": 1, \"density_scale\": 1, \"final_time\": 0.2, \"initial_velocities\": \"zero\", \"mass\": 1, \"pair_softening\": 0.05, \"particles\": 32, \"position_scale\": 1, \"radial_truncation\": 3, \"steps\": [20, 40, 80], \"theta\": [0, 0.35, 0.6], \"velocity_scale\": 1}."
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
    "legacy_id": "gravity-plummer-short",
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
      "en": "Short-time32body dynamics from a cold Plummer-density sample",
      "ja": "冷たいPlummer密度由来32粒子の短時間力学"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution gravity-plummer-short. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Fixed32equal masses,antipodal truncatedr3 density-derived positions,zero velocity,epsilon.05,T.2; density scalea1 differs from pair softening.",
          "ja": "固定32等質量・切断r3の密度由来反対称座標、初速0、epsilon.05、T.2。密度尺度a1とは別。 非零の固定尺度、同一座標上の力、同期E/P/L/COM、theta0対照、非対称静的probe。 冷たい有限N初期値で平衡Plummer分布/連続球厳密軌道ではありません。BHの一般相反性・大域symplectic性は主張しません。"
        },
        "bounds": [
          [
            -3,
            3
          ],
          [
            -3,
            3
          ],
          [
            -3,
            3
          ]
        ],
        "citations": [
          {
            "note": "Bibliography inherited from prior scoped source review; original full text not read. The finite32-body cold initial condition is density-derived, not an equilibrium Plummer DF or exact continuum flow.",
            "role": "reference-formula-or-scoped-context",
            "title": "On the Problem of Distribution in Globular Star Clusters",
            "url": "https://academic.oup.com/mnras/article/71/5/460/972150"
          },
          {
            "note": "Official potential normalization read in preparatory source review. No galpy execution; density scale1 and pair softening.05 are distinct parameters.",
            "role": "reference-formula-or-scoped-context",
            "title": "galpy official Plummer potential definition",
            "url": "https://docs.galpy.org/en/v1.11.0/reference/potentialplummer.html"
          },
          {
            "note": "DOP853 order8, tolerance and t_eval semantics inspected; same softened finite-N ODE with independent scalar pair force. Not an exact analytic N-body solution.",
            "role": "reference-formula-or-scoped-context",
            "title": "SciPy1.14.1 solve_ivp",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.solve_ivp.html"
          },
          {
            "note": "Author/publisher metadata only; author PDF unavailable. KDK composition and reversibility are independently derived here; no original full-text audit or BH symplecticity claim.",
            "role": "reference-formula-or-scoped-context",
            "title": "Geometric numerical integration illustrated by the Störmer–Verlet method",
            "url": "https://doi.org/10.1017/S0962492902000144"
          }
        ],
        "components": [
          "position",
          "velocity",
          "acceleration"
        ],
        "dimension": 3,
        "field_type": "system",
        "formula": "a_i=-sum_{j!=i}G*m_j*r_ij/(r_ij^2+eps^2)^(3/2); U=-sum_{i<j}G*m_i*m_j/sqrt(r_ij^2+eps^2).",
        "id": "gravity-plummer-short",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "particle-gravity",
        "parameters": {
          "G": 1,
          "density_scale": 1,
          "final_time": 0.2,
          "initial_velocities": "zero",
          "mass": 1,
          "pair_softening": 0.05,
          "particles": 32,
          "position_scale": 1,
          "radial_truncation": 3,
          "steps": [
            20,
            40,
            80
          ],
          "theta": [
            0,
            0.35,
            0.6
          ],
          "velocity_scale": 1
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-gravity-dynamics/#gravity-plummer-short",
          "ja": "/numerical-methods-atlas/ja/read/validation-gravity-dynamics/#gravity-plummer-short"
        },
        "reference_scope": "Independently coded scalar pair-force+DOP853 on the same softened32body ODE,qualified at two tolerances; cold density-derived finiteN data are not equilibriumPlummer DF or exact continuum dynamics. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-plummer-short/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-plummer-short/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=ja"
                },
                "id": "gravity-plummer-short",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "verlet",
                  "barnes-hut"
                ],
                "name": {
                  "en": "Short-time32body dynamics from a cold Plummer-density sample",
                  "ja": "冷たいPlummer密度由来32粒子の短時間力学"
                },
                "scope": {
                  "en": "Separate time and tree-force errors for the same softened finite-N ODE with independent DOP853/direct-force references and budgets.",
                  "ja": "同じ軟化有限N ODEで時間誤差と木近似誤差を分け、独立DOP853・直接力と収支を比較。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-plummer-short/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-plummer-short/?lang=ja"
            },
            "id": "gravity-plummer-short",
            "image": {
              "caption": {
                "en": "Validation figure from actual saved fixed-input calculation arrays.",
                "ja": "固定入力を実際に計算した保存配列からの検証図。"
              },
              "height": 592,
              "sha256": "be518533a4560b5e6a30e2e846c20a782d82624193f5f9f19a6c621cbe8b7f99",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-plummer-short-preview.png",
              "width": 920
            },
            "name": {
              "en": "Short-time32body dynamics from a cold Plummer-density sample",
              "ja": "冷たいPlummer密度由来32粒子の短時間力学"
            },
            "note": {
              "en": "Cold finite-N initial value,not an equilibrium Plummer DF or exact continuum orbit. No general BH reciprocity/global symplecticity claim.",
              "ja": "冷たい有限N初期値で平衡Plummer分布/連続球厳密軌道ではありません。BHの一般相反性・大域symplectic性は主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://academic.oup.com/mnras/article/71/5/460/972150",
          "https://docs.galpy.org/en/v1.11.0/reference/potentialplummer.html",
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.solve_ivp.html",
          "https://doi.org/10.1017/S0962492902000144"
        ],
        "title": {
          "en": "Short-time32body dynamics from a cold Plummer-density sample",
          "ja": "冷たいPlummer密度由来32粒子の短時間力学"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/gravity-plummer-short/?lang=en#gravity-plummer-short-en-measurements",
          "ja": "/numerical-methods-atlas/validation/gravity-plummer-short/?lang=ja#gravity-plummer-short-ja-measurements"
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
        "pointer": "/cases/53",
        "record_sha256": "81b5c499f8303562f3ddda171effc9c84540e815aa09606228d321f0c221e5ce",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-gravity-dynamics/#gravity-plummer-short",
      "ja": "/numerical-methods-atlas/ja/read/validation-gravity-dynamics/#gravity-plummer-short"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Short-time32body dynamics from a cold Plummer-density sample\". Fixed32equal masses,antipodal truncatedr3 density-derived positions,zero velocity,epsilon.05,T.2; density scalea1 differs from pair softening. Independently coded scalar pair-force+DOP853 on the same softened32body ODE,qualified at two tolerances; cold density-derived finiteN data are not equilibriumPlummer DF or exact continuum dynamics. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: numerical-reference. Model identifier: particle-gravity. Reference formula: a_i=-sum_{j!=i}G*m_j*r_ij/(r_ij^2+eps^2)^(3/2); U=-sum_{i<j}G*m_i*m_j/sqrt(r_ij^2+eps^2). Published parameters: {\"G\": 1, \"density_scale\": 1, \"final_time\": 0.2, \"initial_velocities\": \"zero\", \"mass\": 1, \"pair_softening\": 0.05, \"particles\": 32, \"position_scale\": 1, \"radial_truncation\": 3, \"steps\": [20, 40, 80], \"theta\": [0, 0.35, 0.6], \"velocity_scale\": 1}.",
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
      "title": "Short-time32body dynamics from a cold Plummer-density sample",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-gravity-plummer-short"
    },
    "coverage": "Resource metadata for reference-solution gravity-plummer-short. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_gravity_plummer_short.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-gravity-plummer-short-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Short-time32body dynamics from a cold Plummer-density sample\". Fixed32equal masses,antipodal truncatedr3 density-derived positions,zero velocity,epsilon.05,T.2; density scalea1 differs from pair softening. Independently coded scalar pair-force+DOP853 on the same softened32body ODE,qualified at two tolerances; cold density-derived finiteN data are not equilibriumPlummer DF or exact continuum dynamics. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: numerical-reference. Model identifier: particle-gravity. Reference formula: a_i=-sum_{j!=i}G*m_j*r_ij/(r_ij^2+eps^2)^(3/2); U=-sum_{i<j}G*m_i*m_j/sqrt(r_ij^2+eps^2). Published parameters: {\"G\": 1, \"density_scale\": 1, \"final_time\": 0.2, \"initial_velocities\": \"zero\", \"mass\": 1, \"pair_softening\": 0.05, \"particles\": 32, \"position_scale\": 1, \"radial_truncation\": 3, \"steps\": [20, 40, 80], \"theta\": [0, 0.35, 0.6], \"velocity_scale\": 1}.",
        "keywords": [
          "reference-solution",
          "gravity-plummer-short",
          "冷たいPlummer密度由来32粒子の短時間力学",
          "Short-time32body dynamics from a cold Plummer-density sample",
          "nma-reference-solution-gravity-plummer-short"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Short-time32body dynamics from a cold Plummer-density sample",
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
  "id": "nma-reference-solution-gravity-plummer-short",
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
    "gravity-plummer-short",
    "冷たいPlummer密度由来32粒子の短時間力学",
    "Short-time32body dynamics from a cold Plummer-density sample",
    "nma-reference-solution-gravity-plummer-short"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Short-time32body dynamics from a cold Plummer-density sample",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-gravity-plummer-short",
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

# Short-time32body dynamics from a cold Plummer-density sample

NaN metadata entry for the reference solution "Short-time32body dynamics from a cold Plummer-density sample". Fixed32equal masses,antipodal truncatedr3 density-derived positions,zero velocity,epsilon.05,T.2; density scalea1 differs from pair softening. Independently coded scalar pair-force+DOP853 on the same softened32body ODE,qualified at two tolerances; cold density-derived finiteN data are not equilibriumPlummer DF or exact continuum dynamics. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: numerical-reference. Model identifier: particle-gravity. Reference formula: a_i=-sum_{j!=i}G*m_j*r_ij/(r_ij^2+eps^2)^(3/2); U=-sum_{i<j}G*m_i*m_j/sqrt(r_ij^2+eps^2). Published parameters: {"G": 1, "density_scale": 1, "final_time": 0.2, "initial_velocities": "zero", "mass": 1, "pair_softening": 0.05, "particles": 32, "position_scale": 1, "radial_truncation": 3, "steps": [20, 40, 80], "theta": [0, 0.35, 0.6], "velocity_scale": 1}.

## Identity and scope

- Card ID: nma-reference-solution-gravity-plummer-short
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/53
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

冷たいPlummer密度由来32粒子の短時間力学



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
