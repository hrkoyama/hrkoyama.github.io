---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Kepler eccentricity and time-step controls\". a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects. Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration. Reference type: semi-analytic. Model identifier: kepler-two-body. Reference formula: \\ddot q=-q/\\|q\\|^3;\\quad E-e\\sin E=t,\\quad q=(\\cos E-e,\\sqrt{1-e^2}\\sin E);\\quad H=\\tfrac12\\|p\\|^2-1/\\|q\\|. Published parameters: {\"case_id\": \"kepler-eccentricity\", \"inputs_sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/kepler\", \"member\": \"inputs.json\", \"registry_group\": \"geometric-controls\", \"sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json\"}}."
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
    "legacy_id": "kepler-eccentricity",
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
      "en": "Kepler eccentricity and time-step controls",
      "ja": "離心率を変えたKepler軌道と時間刻み"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution kepler-eccentricity. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint.",
          "ja": "a=μ=換算質量=1、軟化なし。1周期は512/1024/2048刻み、10周期は基準2048刻み/周期。変動刻みh=h0|q|を現在状態から定め、最後だけ物理終端へ短縮。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Author-hosted course notes, selected rendered printed pages2,12–13: Verlet kick/drift form, symplectic statement, Lie and symmetric Strang compositions. This does not qualify every state-dependent step rule or the authored coupled resonance experiment. Source date: 2010 (displayed course date); this is not asserted as the publication year.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "selected-primary-scope",
            "role": "selected-source-formulation",
            "source_year": 2010,
            "title": "Lecture2: Symplectic integrators",
            "url": "https://www.unige.ch/~hairer/poly_geoint/week2.pdf",
            "year_role": "displayed course date"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Official JPL page, selected steps3–4 and Kepler equation. Only the eccentric-anomaly equation and elliptic coordinate transformation are used; no planetary coefficient tables, fitted ephemeris accuracy or Horizons calculation is claimed. Publication date was not verified.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "selected-primary-scope",
            "role": "selected-source-formulation",
            "title": "Approximate Positions of the Planets",
            "url": "https://ssd.jpl.nasa.gov/planets/approx_pos.html"
          }
        ],
        "components": [
          "state",
          "error",
          "invariants or residuals"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-ivp",
        "field_type": "system",
        "formula": "\\ddot q=-q/\\|q\\|^3;\\quad E-e\\sin E=t,\\quad q=(\\cos E-e,\\sqrt{1-e^2}\\sin E);\\quad H=\\tfrac12\\|p\\|^2-1/\\|q\\|",
        "id": "kepler-eccentricity",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "kepler-two-body",
        "parameters": {
          "case_id": "kepler-eccentricity",
          "inputs_sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b",
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/kepler",
            "member": "inputs.json",
            "registry_group": "geometric-controls",
            "sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-geometric-controls/#kepler-eccentricity",
          "ja": "/numerical-methods-atlas/ja/read/validation-geometric-controls/#kepler-eccentricity"
        },
        "reference_scope": "An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects. Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=ja"
                },
                "id": "gravity-kepler",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "verlet"
                ],
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "scope": {
                  "en": "Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation.",
                  "ja": "非等質量二体をKDKで1周し、独立Kepler方程式の位置・速度とエネルギー/角運動量を照合。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=ja"
                },
                "id": "kepler-eccentricity",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "verlet"
                ],
                "name": {
                  "en": "Kepler eccentricity and time-step controls",
                  "ja": "離心率を変えたKepler軌道と時間刻み"
                },
                "scope": {
                  "en": "Sixteen fixed evolutions at e=0.1/0.7 compare invariants, same-time phase error, physical periapsis times and reversal.",
                  "ja": "e=0.1/0.7の16固定軌道で、保存量と同時刻の位相誤差、実際の近日点時刻と逆積分を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=ja"
            },
            "id": "gravity-kepler",
            "image": {
              "caption": {
                "en": "Validation figure from actual saved fixed-input calculation arrays.",
                "ja": "固定入力を実際に計算した保存配列からの検証図。"
              },
              "height": 592,
              "sha256": "12b3902c4f90faa30226cf0ca1c14e35c9f1de85339c09acbb7818a47a8ae758",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler-preview.png",
              "width": 920
            },
            "name": {
              "en": "Unsoftened Kepler two-body time error",
              "ja": "無軟化Kepler二体の時間誤差"
            },
            "note": {
              "en": "Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration.",
              "ja": "保存量の小さい誤差から位相精度を推論しません。変動刻み写像の正準symplectic defectは測定せず、固定hの性質をそのまま移しません。初期解像度R1は数値実行前の漸近解析でR2へ改訂。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://www.unige.ch/~hairer/poly_geoint/week2.pdf",
          "https://ssd.jpl.nasa.gov/planets/approx_pos.html"
        ],
        "title": {
          "en": "Kepler eccentricity and time-step controls",
          "ja": "離心率を変えたKepler軌道と時間刻み"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/kepler-eccentricity/?lang=en#kepler-eccentricity-en-measurements",
          "ja": "/numerical-methods-atlas/validation/kepler-eccentricity/?lang=ja#kepler-eccentricity-ja-measurements"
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
        "pointer": "/cases/102",
        "record_sha256": "012fd1fbc08944efcb46ec27a3e5422402dfcb5dc136b814b4c137d408203016",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-geometric-controls/#kepler-eccentricity",
      "ja": "/numerical-methods-atlas/ja/read/validation-geometric-controls/#kepler-eccentricity"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Kepler eccentricity and time-step controls\". a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects. Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration. Reference type: semi-analytic. Model identifier: kepler-two-body. Reference formula: \\ddot q=-q/\\|q\\|^3;\\quad E-e\\sin E=t,\\quad q=(\\cos E-e,\\sqrt{1-e^2}\\sin E);\\quad H=\\tfrac12\\|p\\|^2-1/\\|q\\|. Published parameters: {\"case_id\": \"kepler-eccentricity\", \"inputs_sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/kepler\", \"member\": \"inputs.json\", \"registry_group\": \"geometric-controls\", \"sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json\"}}.",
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
      "title": "Kepler eccentricity and time-step controls",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-kepler-eccentricity"
    },
    "coverage": "Resource metadata for reference-solution kepler-eccentricity. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_kepler_eccentricity.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-kepler-eccentricity-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Kepler eccentricity and time-step controls\". a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects. Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration. Reference type: semi-analytic. Model identifier: kepler-two-body. Reference formula: \\ddot q=-q/\\|q\\|^3;\\quad E-e\\sin E=t,\\quad q=(\\cos E-e,\\sqrt{1-e^2}\\sin E);\\quad H=\\tfrac12\\|p\\|^2-1/\\|q\\|. Published parameters: {\"case_id\": \"kepler-eccentricity\", \"inputs_sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/kepler\", \"member\": \"inputs.json\", \"registry_group\": \"geometric-controls\", \"sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "kepler-eccentricity",
          "離心率を変えたKepler軌道と時間刻み",
          "Kepler eccentricity and time-step controls",
          "nma-reference-solution-kepler-eccentricity"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Kepler eccentricity and time-step controls",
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
  "id": "nma-reference-solution-kepler-eccentricity",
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
    "kepler-eccentricity",
    "離心率を変えたKepler軌道と時間刻み",
    "Kepler eccentricity and time-step controls",
    "nma-reference-solution-kepler-eccentricity"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Kepler eccentricity and time-step controls",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-kepler-eccentricity",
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

# Kepler eccentricity and time-step controls

NaN metadata entry for the reference solution "Kepler eccentricity and time-step controls". a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects. Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration. Reference type: semi-analytic. Model identifier: kepler-two-body. Reference formula: \ddot q=-q/\|q\|^3;\quad E-e\sin E=t,\quad q=(\cos E-e,\sqrt{1-e^2}\sin E);\quad H=\tfrac12\|p\|^2-1/\|q\|. Published parameters: {"case_id": "kepler-eccentricity", "inputs_sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b", "public_inputs": {"edition": "2026-11-24", "json_pointer": "/kepler", "member": "inputs.json", "registry_group": "geometric-controls", "sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-kepler-eccentricity
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/102
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

離心率を変えたKepler軌道と時間刻み



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
