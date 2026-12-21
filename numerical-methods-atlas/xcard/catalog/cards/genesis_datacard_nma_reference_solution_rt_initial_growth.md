---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"RT initial growth: linear Boussinesq double-layer IVP reference\". Periodic[0,2pi]², layer width.25, nu=kappa=.005, epsilon1e-5 and32²/64²/128² grids. Explicit forcing maintains the base. g1,b0=.02tanh(sin y/delta),rho/rho0=1-b/g,T2. Density enters buoyancy only; this is not variable-density Euler. The reference uses the same smooth base, kx1 continuous linearization and Fourier-Galerkin truncationsK24/40/56. Inertial density is constant; buoyancy perturbation theta supplies vertical forcing, with one unstable interface in the periodic double layer. Independent small-amplitude linearized IVP reference for a2D point-sampled nonlinear primary. Match finite periodic domain, viscosity, diffusion and maintained base; no sharp-interface growth-rate or late-turbulence generalization. Reference type: numerical-reference. Model identifier: boussinesq-buoyancy. Reference formula: b0=.02*tanh(sin(y)/delta); omega_t=nu*Delta(omega)+theta_x; theta_t=kappa*Delta(theta)+psi_x*b0prime; -Delta(psi)=omega. Published parameters: {\"base_buoyancy\": 0.02, \"base_maintaining_forcing\": true, \"diffusivity\": 0.005, \"epsilon\": 1e-05, \"gravity\": 1, \"grids\": [32, 64, 128], \"reference_truncations\": [24, 40, 56], \"representation\": \"point samples\", \"time\": 2, \"viscosity\": 0.005, \"width\": 0.25}."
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
    "legacy_id": "rt-initial-growth",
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
      "en": "RT initial growth: linear Boussinesq double-layer IVP reference",
      "ja": "RT初期成長：Boussinesq二層の線形IVP参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution rt-initial-growth. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Periodic[0,2pi]², layer width.25, nu=kappa=.005, epsilon1e-5 and32²/64²/128² grids. Explicit forcing maintains the base. g1,b0=.02tanh(sin y/delta),rho/rho0=1-b/g,T2. Density enters buoyancy only; this is not variable-density Euler. The reference uses the same smooth base, kx1 continuous linearization and Fourier-Galerkin truncationsK24/40/56. Inertial density is constant; buoyancy perturbation theta supplies vertical forcing, with one unstable interface in the periodic double layer.",
          "ja": "[0,2π]²周期、層厚δ=.25、ν=κ=.005、摂動ε=1e−5。32²/64²/128²格子。基底層は明示した外力で定常維持します。g=1、b0=.02 tanh(sin y/δ)、ρ/ρ0=1−b/g、T=2。慣性密度は一定で、密度跳躍の可変密度Euler系ではありません。参照は同じ滑らかな基底のkx=1連続線形化をFourier–Galerkin K24/40/56で解きます。慣性密度は一定、浮力偏差θだけが鉛直力へ入り、周期二層の一方が不安定です。"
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
            "note": "Read original pp1–2 governing equations1–2 and doubly periodic Boussinesq setup. No original turbulent-run reproduction.",
            "role": "selected-primary-reference-context",
            "title": "Antonio Celani, Andrea Mazzino and Lara Vozella (2006), Rayleigh–Taylor turbulence in two dimensions",
            "url": "https://arxiv.org/abs/nlin/0510067"
          }
        ],
        "components": [
          "perturbation u",
          "perturbation v",
          "theta"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "b0=.02*tanh(sin(y)/delta); omega_t=nu*Delta(omega)+theta_x; theta_t=kappa*Delta(theta)+psi_x*b0prime; -Delta(psi)=omega.",
        "id": "rt-initial-growth",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "boussinesq-buoyancy",
        "parameters": {
          "base_buoyancy": 0.02,
          "base_maintaining_forcing": true,
          "diffusivity": 0.005,
          "epsilon": 1e-05,
          "gravity": 1,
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
          "time": 2,
          "viscosity": 0.005,
          "width": 0.25
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-instability-growth/#rt-initial-growth",
          "ja": "/numerical-methods-atlas/ja/read/validation-instability-growth/#rt-initial-growth"
        },
        "reference_scope": "Independent small-amplitude linearized IVP reference for a2D point-sampled nonlinear primary. Match finite periodic domain, viscosity, diffusion and maintained base; no sharp-interface growth-rate or late-turbulence generalization.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rt-initial-growth/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rt-initial-growth/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rt-initial-growth/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rt-initial-growth/?lang=ja"
                },
                "id": "rt-initial-growth",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/instability-growth/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "centered-difference",
                  "heun"
                ],
                "name": {
                  "en": "RT initial growth in smooth Boussinesq double layers",
                  "ja": "RTの初期成長：滑らかなBoussinesq二層"
                },
                "scope": {
                  "en": "Advance the actual2D Boussinesq vorticity/active-buoyancy system and compare smooth unstable-layer growth with a separately derived linear IVP.",
                  "ja": "密度差を浮力だけに残す2D Boussinesq系を時間発展し、不安定な滑らかな層の初期成長を独立線形参照で調べます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/instability-growth/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rt-initial-growth/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rt-initial-growth/?lang=ja"
            },
            "id": "rt-initial-growth",
            "image": {
              "caption": {
                "en": "Saved actual2D buoyancy perturbation normalized by epsilon; an early smooth-layer displacement, not turbulent mixing.",
                "ja": "保存した2D浮力摂動をεで規格化。滑らかな二層の初期変位で、乱流混合の図ではありません。"
              },
              "height": 512,
              "sha256": "846b71c11b1112ff71e8d000a0793190ecde8a345b482426a6fde6894e8cca18",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/instability-growth/results/rt-initial-growth-preview.png",
              "width": 1198
            },
            "name": {
              "en": "RT initial growth in smooth Boussinesq double layers",
              "ja": "RTの初期成長：滑らかなBoussinesq二層"
            },
            "note": {
              "en": "Small-amplitude fixed educational cases. The independent reference changes spatial representation but linearizes the PDE; it is not a second nonlinear engine. No sharp-interface infinite-domain dispersion, original compressible McNally inputs, late roll-up or RT turbulence claim. Figures explicitly normalize computed perturbations by epsilon.",
              "ja": "線形範囲の教育用固定入力です。線形参照は独立した空間表現であり、独立非線形PDEエンジンではありません。鋭い無限領域界面の分散式、McNallyの可圧縮入力、非線形後期の巻上がりやRT乱流を再現したとは表示しません。図の摂動はεで規格化した実計算値です。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/abs/nlin/0510067"
        ],
        "title": {
          "en": "RT initial growth: linear Boussinesq double-layer IVP reference",
          "ja": "RT初期成長：Boussinesq二層の線形IVP参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/rt-initial-growth/?lang=en#rt-initial-growth-en-measurements",
          "ja": "/numerical-methods-atlas/validation/rt-initial-growth/?lang=ja#rt-initial-growth-ja-measurements"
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
        "pointer": "/cases/36",
        "record_sha256": "7a1d9de6b8ae8e46ec2824921a5c9d63ca79a1325a93d14a9fd03f0c85bfc34f",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-instability-growth/#rt-initial-growth",
      "ja": "/numerical-methods-atlas/ja/read/validation-instability-growth/#rt-initial-growth"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"RT initial growth: linear Boussinesq double-layer IVP reference\". Periodic[0,2pi]², layer width.25, nu=kappa=.005, epsilon1e-5 and32²/64²/128² grids. Explicit forcing maintains the base. g1,b0=.02tanh(sin y/delta),rho/rho0=1-b/g,T2. Density enters buoyancy only; this is not variable-density Euler. The reference uses the same smooth base, kx1 continuous linearization and Fourier-Galerkin truncationsK24/40/56. Inertial density is constant; buoyancy perturbation theta supplies vertical forcing, with one unstable interface in the periodic double layer. Independent small-amplitude linearized IVP reference for a2D point-sampled nonlinear primary. Match finite periodic domain, viscosity, diffusion and maintained base; no sharp-interface growth-rate or late-turbulence generalization. Reference type: numerical-reference. Model identifier: boussinesq-buoyancy. Reference formula: b0=.02*tanh(sin(y)/delta); omega_t=nu*Delta(omega)+theta_x; theta_t=kappa*Delta(theta)+psi_x*b0prime; -Delta(psi)=omega. Published parameters: {\"base_buoyancy\": 0.02, \"base_maintaining_forcing\": true, \"diffusivity\": 0.005, \"epsilon\": 1e-05, \"gravity\": 1, \"grids\": [32, 64, 128], \"reference_truncations\": [24, 40, 56], \"representation\": \"point samples\", \"time\": 2, \"viscosity\": 0.005, \"width\": 0.25}.",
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
      "title": "RT initial growth: linear Boussinesq double-layer IVP reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-rt-initial-growth"
    },
    "coverage": "Resource metadata for reference-solution rt-initial-growth. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_rt_initial_growth.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-rt-initial-growth-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"RT initial growth: linear Boussinesq double-layer IVP reference\". Periodic[0,2pi]², layer width.25, nu=kappa=.005, epsilon1e-5 and32²/64²/128² grids. Explicit forcing maintains the base. g1,b0=.02tanh(sin y/delta),rho/rho0=1-b/g,T2. Density enters buoyancy only; this is not variable-density Euler. The reference uses the same smooth base, kx1 continuous linearization and Fourier-Galerkin truncationsK24/40/56. Inertial density is constant; buoyancy perturbation theta supplies vertical forcing, with one unstable interface in the periodic double layer. Independent small-amplitude linearized IVP reference for a2D point-sampled nonlinear primary. Match finite periodic domain, viscosity, diffusion and maintained base; no sharp-interface growth-rate or late-turbulence generalization. Reference type: numerical-reference. Model identifier: boussinesq-buoyancy. Reference formula: b0=.02*tanh(sin(y)/delta); omega_t=nu*Delta(omega)+theta_x; theta_t=kappa*Delta(theta)+psi_x*b0prime; -Delta(psi)=omega. Published parameters: {\"base_buoyancy\": 0.02, \"base_maintaining_forcing\": true, \"diffusivity\": 0.005, \"epsilon\": 1e-05, \"gravity\": 1, \"grids\": [32, 64, 128], \"reference_truncations\": [24, 40, 56], \"representation\": \"point samples\", \"time\": 2, \"viscosity\": 0.005, \"width\": 0.25}.",
        "keywords": [
          "reference-solution",
          "rt-initial-growth",
          "RT初期成長：Boussinesq二層の線形IVP参照",
          "RT initial growth: linear Boussinesq double-layer IVP reference",
          "nma-reference-solution-rt-initial-growth"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "RT initial growth: linear Boussinesq double-layer IVP reference",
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
  "id": "nma-reference-solution-rt-initial-growth",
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
    "rt-initial-growth",
    "RT初期成長：Boussinesq二層の線形IVP参照",
    "RT initial growth: linear Boussinesq double-layer IVP reference",
    "nma-reference-solution-rt-initial-growth"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "RT initial growth: linear Boussinesq double-layer IVP reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-rt-initial-growth",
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

# RT initial growth: linear Boussinesq double-layer IVP reference

NaN metadata entry for the reference solution "RT initial growth: linear Boussinesq double-layer IVP reference". Periodic[0,2pi]², layer width.25, nu=kappa=.005, epsilon1e-5 and32²/64²/128² grids. Explicit forcing maintains the base. g1,b0=.02tanh(sin y/delta),rho/rho0=1-b/g,T2. Density enters buoyancy only; this is not variable-density Euler. The reference uses the same smooth base, kx1 continuous linearization and Fourier-Galerkin truncationsK24/40/56. Inertial density is constant; buoyancy perturbation theta supplies vertical forcing, with one unstable interface in the periodic double layer. Independent small-amplitude linearized IVP reference for a2D point-sampled nonlinear primary. Match finite periodic domain, viscosity, diffusion and maintained base; no sharp-interface growth-rate or late-turbulence generalization. Reference type: numerical-reference. Model identifier: boussinesq-buoyancy. Reference formula: b0=.02*tanh(sin(y)/delta); omega_t=nu*Delta(omega)+theta_x; theta_t=kappa*Delta(theta)+psi_x*b0prime; -Delta(psi)=omega. Published parameters: {"base_buoyancy": 0.02, "base_maintaining_forcing": true, "diffusivity": 0.005, "epsilon": 1e-05, "gravity": 1, "grids": [32, 64, 128], "reference_truncations": [24, 40, 56], "representation": "point samples", "time": 2, "viscosity": 0.005, "width": 0.25}.

## Identity and scope

- Card ID: nma-reference-solution-rt-initial-growth
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/36
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

RT初期成長：Boussinesq二層の線形IVP参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
