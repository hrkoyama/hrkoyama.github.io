---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Coupled frequencies and finite-window resonance\". alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi. The 116 main decisions distinguish independent coupled normal modes, Decimal80/120 and Fraction frozen-coefficient maps, and stagewise gamma8 roundoff allowances. Ideal-pi Jordan structure is checked separately by rational identities. Each probe uses the current saved coefficient hex for its own Decimal80/120 actions; six accuracy actions use Decimal80. The central actual floating map remains unresolved; ideal-pi Jordan structure is not transferred to it. Results concern 64-step amplification and small fixed inputs, not a scanned resonance diagram, general stability or a universal long-time error theorem. Reference type: semi-analytic. Model identifier: coupled-harmonic-oscillators. Reference formula: H=\\tfrac12(p_1^2+p_2^2+q_1^2+\\omega^2q_2^2)+\\alpha q_1q_2;\\quad \\Phi_h=\\varphi^B_{h/2}\\circ\\varphi^A_h\\circ\\varphi^B_{h/2};\\quad \\chi_{\\theta=\\pi}(z)=(z+1)^2[z^2-(2-h^2)z+1]. Published parameters: {\"case_id\": \"multifrequency-resonance\", \"inputs_sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/coupled\", \"member\": \"inputs.json\", \"registry_group\": \"geometric-controls\", \"sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json\"}}."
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
    "legacy_id": "multifrequency-resonance",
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
      "en": "Coupled frequencies and finite-window resonance",
      "ja": "結合した2周波数系と共鳴の有限窓"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution multifrequency-resonance. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi.",
          "ja": "α=1、ω=10/20、q0=(1,1/ω)、p0=0。中心probeは保存binary64のhとsin/cosをそのまま使い、πへ丸め直しません。"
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
        "formula": "H=\\tfrac12(p_1^2+p_2^2+q_1^2+\\omega^2q_2^2)+\\alpha q_1q_2;\\quad \\Phi_h=\\varphi^B_{h/2}\\circ\\varphi^A_h\\circ\\varphi^B_{h/2};\\quad \\chi_{\\theta=\\pi}(z)=(z+1)^2[z^2-(2-h^2)z+1]",
        "id": "multifrequency-resonance",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "coupled-harmonic-oscillators",
        "parameters": {
          "case_id": "multifrequency-resonance",
          "inputs_sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b",
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/coupled",
            "member": "inputs.json",
            "registry_group": "geometric-controls",
            "sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-geometric-controls/#multifrequency-resonance",
          "ja": "/numerical-methods-atlas/ja/read/validation-geometric-controls/#multifrequency-resonance"
        },
        "reference_scope": "The 116 main decisions distinguish independent coupled normal modes, Decimal80/120 and Fraction frozen-coefficient maps, and stagewise gamma8 roundoff allowances. Ideal-pi Jordan structure is checked separately by rational identities. Each probe uses the current saved coefficient hex for its own Decimal80/120 actions; six accuracy actions use Decimal80. The central actual floating map remains unresolved; ideal-pi Jordan structure is not transferred to it. Results concern 64-step amplification and small fixed inputs, not a scanned resonance diagram, general stability or a universal long-time error theorem.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/multifrequency-resonance/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/multifrequency-resonance/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/multifrequency-resonance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/multifrequency-resonance/?lang=ja"
                },
                "id": "multifrequency-resonance",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "verlet",
                  "strang-splitting"
                ],
                "name": {
                  "en": "Coupled frequencies and finite-window resonance",
                  "ja": "結合した2周波数系と共鳴の有限窓"
                },
                "scope": {
                  "en": "A genuinely coupled two-degree-of-freedom system uses twelve 64-step probes and six accuracy trajectories to separate normal modes, coordinate exchange, discrete maps and roundoff.",
                  "ja": "2自由度の実結合系で、12の64刻みprobeと6の精度軌道を使い、真のモード、座標間交換、離散写像と丸めを分けます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/multifrequency-resonance/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/multifrequency-resonance/?lang=ja"
            },
            "id": "multifrequency-resonance",
            "image": {
              "caption": {
                "en": "Saved q1–q2 coordinates of the finest impulse trajectory, colored by physical time. This is one coupled trajectory, not a scanned phase diagram. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                "ja": "保存した最細impulse軌道の実q1–q2座標と物理時刻。これは走査相図ではなく、結合した1軌道です。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
              },
              "height": 870,
              "sha256": "971cc717fea17fc6184f618778728aa4b3929c651fe9b835dfa1e9bb4340a8c8",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance-preview.png",
              "width": 1170
            },
            "name": {
              "en": "Coupled frequencies and finite-window resonance",
              "ja": "結合した2周波数系と共鳴の有限窓"
            },
            "note": {
              "en": "The central actual floating map remains unresolved; ideal-pi Jordan structure is not transferred to it. Results concern 64-step amplification and small fixed inputs, not a scanned resonance diagram, general stability or a universal long-time error theorem.",
              "ja": "中心の実浮動係数写像はunresolvedとし、理想πのJordan性を移しません。64刻み増幅と小さい固定入力の観測であり、走査した共鳴図・一般安定性・長時間の普遍誤差定理は主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://www.unige.ch/~hairer/poly_geoint/week2.pdf"
        ],
        "title": {
          "en": "Coupled frequencies and finite-window resonance",
          "ja": "結合した2周波数系と共鳴の有限窓"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/multifrequency-resonance/?lang=en#multifrequency-resonance-en-measurements",
          "ja": "/numerical-methods-atlas/validation/multifrequency-resonance/?lang=ja#multifrequency-resonance-ja-measurements"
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
        "pointer": "/cases/103",
        "record_sha256": "57289f8cb122c0ef894cb7402ec2b86f06a6b791a8df9a13355501db74bfb8e9",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-geometric-controls/#multifrequency-resonance",
      "ja": "/numerical-methods-atlas/ja/read/validation-geometric-controls/#multifrequency-resonance"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Coupled frequencies and finite-window resonance\". alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi. The 116 main decisions distinguish independent coupled normal modes, Decimal80/120 and Fraction frozen-coefficient maps, and stagewise gamma8 roundoff allowances. Ideal-pi Jordan structure is checked separately by rational identities. Each probe uses the current saved coefficient hex for its own Decimal80/120 actions; six accuracy actions use Decimal80. The central actual floating map remains unresolved; ideal-pi Jordan structure is not transferred to it. Results concern 64-step amplification and small fixed inputs, not a scanned resonance diagram, general stability or a universal long-time error theorem. Reference type: semi-analytic. Model identifier: coupled-harmonic-oscillators. Reference formula: H=\\tfrac12(p_1^2+p_2^2+q_1^2+\\omega^2q_2^2)+\\alpha q_1q_2;\\quad \\Phi_h=\\varphi^B_{h/2}\\circ\\varphi^A_h\\circ\\varphi^B_{h/2};\\quad \\chi_{\\theta=\\pi}(z)=(z+1)^2[z^2-(2-h^2)z+1]. Published parameters: {\"case_id\": \"multifrequency-resonance\", \"inputs_sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/coupled\", \"member\": \"inputs.json\", \"registry_group\": \"geometric-controls\", \"sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json\"}}.",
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
      "title": "Coupled frequencies and finite-window resonance",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-multifrequency-resonance"
    },
    "coverage": "Resource metadata for reference-solution multifrequency-resonance. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_multifrequency_resonance.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-multifrequency-resonance-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Coupled frequencies and finite-window resonance\". alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi. The 116 main decisions distinguish independent coupled normal modes, Decimal80/120 and Fraction frozen-coefficient maps, and stagewise gamma8 roundoff allowances. Ideal-pi Jordan structure is checked separately by rational identities. Each probe uses the current saved coefficient hex for its own Decimal80/120 actions; six accuracy actions use Decimal80. The central actual floating map remains unresolved; ideal-pi Jordan structure is not transferred to it. Results concern 64-step amplification and small fixed inputs, not a scanned resonance diagram, general stability or a universal long-time error theorem. Reference type: semi-analytic. Model identifier: coupled-harmonic-oscillators. Reference formula: H=\\tfrac12(p_1^2+p_2^2+q_1^2+\\omega^2q_2^2)+\\alpha q_1q_2;\\quad \\Phi_h=\\varphi^B_{h/2}\\circ\\varphi^A_h\\circ\\varphi^B_{h/2};\\quad \\chi_{\\theta=\\pi}(z)=(z+1)^2[z^2-(2-h^2)z+1]. Published parameters: {\"case_id\": \"multifrequency-resonance\", \"inputs_sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/coupled\", \"member\": \"inputs.json\", \"registry_group\": \"geometric-controls\", \"sha256\": \"3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "multifrequency-resonance",
          "結合した2周波数系と共鳴の有限窓",
          "Coupled frequencies and finite-window resonance",
          "nma-reference-solution-multifrequency-resonance"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Coupled frequencies and finite-window resonance",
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
  "id": "nma-reference-solution-multifrequency-resonance",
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
    "multifrequency-resonance",
    "結合した2周波数系と共鳴の有限窓",
    "Coupled frequencies and finite-window resonance",
    "nma-reference-solution-multifrequency-resonance"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Coupled frequencies and finite-window resonance",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-multifrequency-resonance",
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

# Coupled frequencies and finite-window resonance

NaN metadata entry for the reference solution "Coupled frequencies and finite-window resonance". alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi. The 116 main decisions distinguish independent coupled normal modes, Decimal80/120 and Fraction frozen-coefficient maps, and stagewise gamma8 roundoff allowances. Ideal-pi Jordan structure is checked separately by rational identities. Each probe uses the current saved coefficient hex for its own Decimal80/120 actions; six accuracy actions use Decimal80. The central actual floating map remains unresolved; ideal-pi Jordan structure is not transferred to it. Results concern 64-step amplification and small fixed inputs, not a scanned resonance diagram, general stability or a universal long-time error theorem. Reference type: semi-analytic. Model identifier: coupled-harmonic-oscillators. Reference formula: H=\tfrac12(p_1^2+p_2^2+q_1^2+\omega^2q_2^2)+\alpha q_1q_2;\quad \Phi_h=\varphi^B_{h/2}\circ\varphi^A_h\circ\varphi^B_{h/2};\quad \chi_{\theta=\pi}(z)=(z+1)^2[z^2-(2-h^2)z+1]. Published parameters: {"case_id": "multifrequency-resonance", "inputs_sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b", "public_inputs": {"edition": "2026-11-24", "json_pointer": "/coupled", "member": "inputs.json", "registry_group": "geometric-controls", "sha256": "3f5ae2a9e57f8f420dc3e0916414c33dbcb7ad575974f3122aa13385473da31b", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-multifrequency-resonance
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/103
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

結合した2周波数系と共鳴の有限窓



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
