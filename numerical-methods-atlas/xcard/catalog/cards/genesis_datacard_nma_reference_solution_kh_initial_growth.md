---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"KH initial growth: independent linear Fourier-Galerkin reference\". Periodic[0,2pi]², layer width.25, nu=kappa=.005, epsilon1e-5 and32²/64²/128² grids. Explicit forcing maintains the base. U=tanh(sin y/delta),T1. The nonlinear primary evolves actual2D point samples. The reference solves the continuous linearized IVP at kx1 with truncationsK24/40/56 and independently Fourier-differentiated base profiles; it does not substitute a sharp-interface dispersion formula. Independent spatial representation of a linearized reference, not a second nonlinear PDE engine. Compare fields and finite-window growth at five times; amplitude halving probes linearization validity. This is distinct from the cited compressible inputs and late nonlinear roll-up. Reference type: numerical-reference. Model identifier: forced-vorticity. Reference formula: U=tanh(sin(y)/delta); omega_t=-U*omega_x-Uyy*psi_x+nu*Delta(omega); -Delta(psi)=omega; qhat(t)=exp(t*L_K)qhat(0). Published parameters: {\"base_maintaining_forcing\": true, \"epsilon\": 1e-05, \"grids\": [32, 64, 128], \"reference_truncations\": [24, 40, 56], \"representation\": \"point samples\", \"time\": 1, \"viscosity\": 0.005, \"width\": 0.25}."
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
    "legacy_id": "kh-initial-growth",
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
      "en": "KH initial growth: independent linear Fourier-Galerkin reference",
      "ja": "KH初期成長：独立した線形Fourier–Galerkin参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution kh-initial-growth. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Periodic[0,2pi]², layer width.25, nu=kappa=.005, epsilon1e-5 and32²/64²/128² grids. Explicit forcing maintains the base. U=tanh(sin y/delta),T1. The nonlinear primary evolves actual2D point samples. The reference solves the continuous linearized IVP at kx1 with truncationsK24/40/56 and independently Fourier-differentiated base profiles; it does not substitute a sharp-interface dispersion formula.",
          "ja": "[0,2π]²周期、層厚δ=.25、ν=κ=.005、摂動ε=1e−5。32²/64²/128²格子。基底層は明示した外力で定常維持します。U=tanh(sin y/δ)、T=1。主計算は非線形2次元の点サンプルで、参照はkx=1の連続線形化IVPです。K24/40/56の切断を比較し、基底の微分は独立Fourier係数から評価します。鋭い界面の分散式を流用しません。"
        },
        "bounds": [
          [
            0,
            6.283185307179586
          ],
          [
            0,
            6.283185307179586
          ]
        ],
        "citations": [
          {
            "note": "Read original sections1–3 on matching smooth finite-domain models and growth diagnostics; arXiv journal metadata checked. Our forced incompressible model is distinct.",
            "role": "selected-primary-reference-context",
            "title": "Colin P. McNally, Wladimir Lyra and Jean-Claude Passy (2012), A Well-Posed Kelvin-Helmholtz Instability Test and Comparison",
            "url": "https://arxiv.org/abs/1111.1764"
          }
        ],
        "components": [
          "perturbation u",
          "perturbation v",
          "omega"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "U=tanh(sin(y)/delta); omega_t=-U*omega_x-Uyy*psi_x+nu*Delta(omega); -Delta(psi)=omega; qhat(t)=exp(t*L_K)qhat(0).",
        "id": "kh-initial-growth",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "forced-vorticity",
        "parameters": {
          "base_maintaining_forcing": true,
          "epsilon": 1e-05,
          "grids": [
            32,
            64,
            128
          ],
          "reference_truncations": [
            24,
            40,
            56
          ],
          "representation": "point samples",
          "time": 1,
          "viscosity": 0.005,
          "width": 0.25
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-instability-growth/#kh-initial-growth",
          "ja": "/numerical-methods-atlas/ja/read/validation-instability-growth/#kh-initial-growth"
        },
        "reference_scope": "Independent spatial representation of a linearized reference, not a second nonlinear PDE engine. Compare fields and finite-window growth at five times; amplitude halving probes linearization validity. This is distinct from the cited compressible inputs and late nonlinear roll-up.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kh-initial-growth/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kh-initial-growth/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kh-initial-growth/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kh-initial-growth/?lang=ja"
                },
                "id": "kh-initial-growth",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/instability-growth/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "centered-difference",
                  "heun"
                ],
                "name": {
                  "en": "KH initial growth in a smooth periodic shear layer",
                  "ja": "KHの初期成長：滑らかな周期せん断層"
                },
                "scope": {
                  "en": "Evolve the actual nonlinear2D vorticity PDE and compare finite-time growth and spatial errors with an independent continuous Fourier–Galerkin linear IVP.",
                  "ja": "実際の非線形2D渦度方程式を解き、独立Fourier–Galerkin線形初期値問題と有限時間の成長・格子誤差を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/instability-growth/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kh-initial-growth/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kh-initial-growth/?lang=ja"
            },
            "id": "kh-initial-growth",
            "image": {
              "caption": {
                "en": "Saved actual2D perturbation vorticity normalized by epsilon; color scale and linear-reference growth are explicit.",
                "ja": "保存した2D摂動渦度をεで規格化。色の尺度を明記し、線形参照と成長を比較します。"
              },
              "height": 512,
              "sha256": "eccd098101115bcf7a933ddc47a47974e715d92e285a73be87f9e0e9d611ca13",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/instability-growth/results/kh-initial-growth-preview.png",
              "width": 1192
            },
            "name": {
              "en": "KH initial growth in a smooth periodic shear layer",
              "ja": "KHの初期成長：滑らかな周期せん断層"
            },
            "note": {
              "en": "Small-amplitude fixed educational cases. The independent reference changes spatial representation but linearizes the PDE; it is not a second nonlinear engine. No sharp-interface infinite-domain dispersion, original compressible McNally inputs, late roll-up or RT turbulence claim. Figures explicitly normalize computed perturbations by epsilon.",
              "ja": "線形範囲の教育用固定入力です。線形参照は独立した空間表現であり、独立非線形PDEエンジンではありません。鋭い無限領域界面の分散式、McNallyの可圧縮入力、非線形後期の巻上がりやRT乱流を再現したとは表示しません。図の摂動はεで規格化した実計算値です。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/abs/1111.1764"
        ],
        "title": {
          "en": "KH initial growth: independent linear Fourier-Galerkin reference",
          "ja": "KH初期成長：独立した線形Fourier–Galerkin参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/kh-initial-growth/?lang=en#kh-initial-growth-en-measurements",
          "ja": "/numerical-methods-atlas/validation/kh-initial-growth/?lang=ja#kh-initial-growth-ja-measurements"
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
        "pointer": "/cases/35",
        "record_sha256": "b0bf6f86c5d2473f165f2a9862313c74286c510796bccb5f85dfc2d2a35d5a9d",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-instability-growth/#kh-initial-growth",
      "ja": "/numerical-methods-atlas/ja/read/validation-instability-growth/#kh-initial-growth"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"KH initial growth: independent linear Fourier-Galerkin reference\". Periodic[0,2pi]², layer width.25, nu=kappa=.005, epsilon1e-5 and32²/64²/128² grids. Explicit forcing maintains the base. U=tanh(sin y/delta),T1. The nonlinear primary evolves actual2D point samples. The reference solves the continuous linearized IVP at kx1 with truncationsK24/40/56 and independently Fourier-differentiated base profiles; it does not substitute a sharp-interface dispersion formula. Independent spatial representation of a linearized reference, not a second nonlinear PDE engine. Compare fields and finite-window growth at five times; amplitude halving probes linearization validity. This is distinct from the cited compressible inputs and late nonlinear roll-up. Reference type: numerical-reference. Model identifier: forced-vorticity. Reference formula: U=tanh(sin(y)/delta); omega_t=-U*omega_x-Uyy*psi_x+nu*Delta(omega); -Delta(psi)=omega; qhat(t)=exp(t*L_K)qhat(0). Published parameters: {\"base_maintaining_forcing\": true, \"epsilon\": 1e-05, \"grids\": [32, 64, 128], \"reference_truncations\": [24, 40, 56], \"representation\": \"point samples\", \"time\": 1, \"viscosity\": 0.005, \"width\": 0.25}.",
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
      "title": "KH initial growth: independent linear Fourier-Galerkin reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-kh-initial-growth"
    },
    "coverage": "Resource metadata for reference-solution kh-initial-growth. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_kh_initial_growth.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-kh-initial-growth-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"KH initial growth: independent linear Fourier-Galerkin reference\". Periodic[0,2pi]², layer width.25, nu=kappa=.005, epsilon1e-5 and32²/64²/128² grids. Explicit forcing maintains the base. U=tanh(sin y/delta),T1. The nonlinear primary evolves actual2D point samples. The reference solves the continuous linearized IVP at kx1 with truncationsK24/40/56 and independently Fourier-differentiated base profiles; it does not substitute a sharp-interface dispersion formula. Independent spatial representation of a linearized reference, not a second nonlinear PDE engine. Compare fields and finite-window growth at five times; amplitude halving probes linearization validity. This is distinct from the cited compressible inputs and late nonlinear roll-up. Reference type: numerical-reference. Model identifier: forced-vorticity. Reference formula: U=tanh(sin(y)/delta); omega_t=-U*omega_x-Uyy*psi_x+nu*Delta(omega); -Delta(psi)=omega; qhat(t)=exp(t*L_K)qhat(0). Published parameters: {\"base_maintaining_forcing\": true, \"epsilon\": 1e-05, \"grids\": [32, 64, 128], \"reference_truncations\": [24, 40, 56], \"representation\": \"point samples\", \"time\": 1, \"viscosity\": 0.005, \"width\": 0.25}.",
        "keywords": [
          "reference-solution",
          "kh-initial-growth",
          "KH初期成長：独立した線形Fourier–Galerkin参照",
          "KH initial growth: independent linear Fourier-Galerkin reference",
          "nma-reference-solution-kh-initial-growth"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "KH initial growth: independent linear Fourier-Galerkin reference",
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
  "id": "nma-reference-solution-kh-initial-growth",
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
    "kh-initial-growth",
    "KH初期成長：独立した線形Fourier–Galerkin参照",
    "KH initial growth: independent linear Fourier-Galerkin reference",
    "nma-reference-solution-kh-initial-growth"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "KH initial growth: independent linear Fourier-Galerkin reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-kh-initial-growth",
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

# KH initial growth: independent linear Fourier-Galerkin reference

NaN metadata entry for the reference solution "KH initial growth: independent linear Fourier-Galerkin reference". Periodic[0,2pi]², layer width.25, nu=kappa=.005, epsilon1e-5 and32²/64²/128² grids. Explicit forcing maintains the base. U=tanh(sin y/delta),T1. The nonlinear primary evolves actual2D point samples. The reference solves the continuous linearized IVP at kx1 with truncationsK24/40/56 and independently Fourier-differentiated base profiles; it does not substitute a sharp-interface dispersion formula. Independent spatial representation of a linearized reference, not a second nonlinear PDE engine. Compare fields and finite-window growth at five times; amplitude halving probes linearization validity. This is distinct from the cited compressible inputs and late nonlinear roll-up. Reference type: numerical-reference. Model identifier: forced-vorticity. Reference formula: U=tanh(sin(y)/delta); omega_t=-U*omega_x-Uyy*psi_x+nu*Delta(omega); -Delta(psi)=omega; qhat(t)=exp(t*L_K)qhat(0). Published parameters: {"base_maintaining_forcing": true, "epsilon": 1e-05, "grids": [32, 64, 128], "reference_truncations": [24, 40, 56], "representation": "point samples", "time": 1, "viscosity": 0.005, "width": 0.25}.

## Identity and scope

- Card ID: nma-reference-solution-kh-initial-growth
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/35
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

KH初期成長：独立した線形Fourier–Galerkin参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
