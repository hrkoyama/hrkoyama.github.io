---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. A framework for diffusion-driven pattern onset around a homogeneous reaction equilibrium, not a unique choice of f and g. A spot image or unequal diffusion coefficients alone do not establish a Turing mechanism. Boundary conditions determine the available modes. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. No general pattern selection, 2D, biological calibration or fluid-coupling claim.",
      "ja": "2成分反応拡散の枠組み。f・gは個別に指定する必要があり、模様の画像だけでTuring機構とは判定できません。 限定した実行例：a=0.1,b=0.9、拡散係数0.01/1、長さ2πの1次元周期Schnakenberg系。旧線形発現例を保持し、固定した反射対称の有限振幅初期値の非線形発展と成長後パターンを独立Fourier–Galerkin/Radau参照および空間・時間細分化で比較します。一般の模様選択、2次元、生物実験への較正、流体連成には広げません。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "bio-turing",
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
      "en": "Turing reaction–diffusion framework",
      "ja": "Turing反応拡散の枠組み"
    },
    "original_metadata_description": {
      "en": "A framework for diffusion-driven pattern onset around a homogeneous reaction equilibrium, not a unique choice of f and g. A spot image or unequal diffusion coefficients alone do not establish a Turing mechanism. Boundary conditions determine the available modes. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. No general pattern selection, 2D, biological calibration or fluid-coupling claim.",
      "ja": "2成分反応拡散の枠組み。f・gは個別に指定する必要があり、模様の画像だけでTuring機構とは判定できません。 限定した実行例：a=0.1,b=0.9、拡散係数0.01/1、長さ2πの1次元周期Schnakenberg系。旧線形発現例を保持し、固定した反射対称の有限振幅初期値の非線形発展と成長後パターンを独立Fourier–Galerkin/Radau参照および空間・時間細分化で比較します。一般の模様選択、2次元、生物実験への較正、流体連成には広げません。"
    },
    "records": [
      {
        "chapter": "biological-models",
        "coverage_scope": "A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. No general pattern selection, 2D, biological calibration or fluid-coupling claim.",
        "execution_scope": {
          "en": "A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. No general pattern selection, 2D, biological calibration or fluid-coupling claim.",
          "ja": "a=0.1,b=0.9、拡散係数0.01/1、長さ2πの1次元周期Schnakenberg系。旧線形発現例を保持し、固定した反射対称の有限振幅初期値の非線形発展と成長後パターンを独立Fourier–Galerkin/Radau参照および空間・時間細分化で比較します。一般の模様選択、2次元、生物実験への較正、流体連成には広げません。"
        },
        "formula": [
          "u_t=D_u\\Delta u+f(u,v)",
          "v_t=D_v\\Delta v+g(u,v)"
        ],
        "formula_source": {
          "model_id": "turing",
          "path": "numerical-methods-atlas/assets/biological-models.json"
        },
        "group": "biology",
        "id": "bio-turing",
        "name": {
          "en": "Turing reaction–diffusion framework",
          "ja": "Turing反応拡散の枠組み"
        },
        "note": {
          "en": "A framework for diffusion-driven pattern onset around a homogeneous reaction equilibrium, not a unique choice of f and g. A spot image or unequal diffusion coefficients alone do not establish a Turing mechanism. Boundary conditions determine the available modes. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. No general pattern selection, 2D, biological calibration or fluid-coupling claim.",
          "ja": "2成分反応拡散の枠組み。f・gは個別に指定する必要があり、模様の画像だけでTuring機構とは判定できません。 限定した実行例：a=0.1,b=0.9、拡散係数0.01/1、長さ2πの1次元周期Schnakenberg系。旧線形発現例を保持し、固定した反射対称の有限振幅初期値の非線形発展と成長後パターンを独立Fourier–Galerkin/Radau参照および空間・時間細分化で比較します。一般の模様選択、2次元、生物実験への較正、流体連成には広げません。"
        },
        "section": "09-1952-turing-reactiondiffusion-framework",
        "status": "local-example",
        "supplemental_examples": [
          "turing-schnakenberg",
          "schnakenberg-nonlinear",
          "schnakenberg-pattern"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000145",
      "NMA-C-000146",
      "NMA-C-000173"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/28",
        "record_sha256": "fb0ec86dd260be9118edb628639abc5723b192c302c386b990f885720419811d",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. A framework for diffusion-driven pattern onset around a homogeneous reaction equilibrium, not a unique choice of f and g. A spot image or unequal diffusion coefficients alone do not establish a Turing mechanism. Boundary conditions determine the available modes. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. No general pattern selection, 2D, biological calibration or fluid-coupling claim.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Turing reaction–diffusion framework",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-bio-turing"
    },
    "coverage": "Resource metadata for equation bio-turing. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_bio_turing.md",
        "id": {
          "type": "local",
          "value": "nma-equation-bio-turing-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. A framework for diffusion-driven pattern onset around a homogeneous reaction equilibrium, not a unique choice of f and g. A spot image or unequal diffusion coefficients alone do not establish a Turing mechanism. Boundary conditions determine the available modes. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. No general pattern selection, 2D, biological calibration or fluid-coupling claim.",
        "keywords": [
          "equation",
          "bio-turing",
          "Turing反応拡散の枠組み",
          "Turing reaction–diffusion framework",
          "nma-equation-bio-turing"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Turing reaction–diffusion framework",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-equations.json"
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
  "id": "nma-equation-bio-turing",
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
    "equation",
    "bio-turing",
    "Turing反応拡散の枠組み",
    "Turing reaction–diffusion framework",
    "nma-equation-bio-turing"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Turing reaction–diffusion framework",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-bio-turing",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000145",
      "target_label": "Finite-amplitude Schnakenberg transient: nonlinearity and independent reference",
      "type": "references"
    },
    {
      "target": "NMA-C-000146",
      "target_label": "Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence",
      "type": "references"
    },
    {
      "target": "NMA-C-000173",
      "target_label": "Turing instability: linear growth and small-amplitude patterns",
      "type": "references"
    }
  ],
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

# Turing reaction–diffusion framework

Metadata record describing an atlas equation resource. A framework for diffusion-driven pattern onset around a homogeneous reaction equilibrium, not a unique choice of f and g. A spot image or unequal diffusion coefficients alone do not establish a Turing mechanism. Boundary conditions determine the available modes. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. No general pattern selection, 2D, biological calibration or fluid-coupling claim.

## Identity and scope

- Card ID: nma-equation-bio-turing
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/28
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

Turing反応拡散の枠組み

2成分反応拡散の枠組み。f・gは個別に指定する必要があり、模様の画像だけでTuring機構とは判定できません。 限定した実行例：a=0.1,b=0.9、拡散係数0.01/1、長さ2πの1次元周期Schnakenberg系。旧線形発現例を保持し、固定した反射対称の有限振幅初期値の非線形発展と成長後パターンを独立Fourier–Galerkin/Radau参照および空間・時間細分化で比較します。一般の模様選択、2次元、生物実験への較正、流体連成には広げません。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000145 — Finite-amplitude Schnakenberg transient: nonlinearity and independent reference
- NMA-C-000146 — Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence
- NMA-C-000173 — Turing instability: linear growth and small-amplitude patterns
