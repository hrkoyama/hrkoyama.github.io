---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Isotropically scattering slab: continuous-angle Fredholm flux reference\". Plane-parallel steady optical-depth slab, unit incoming radiance on the left,vacuum incoming on the right,isotropic single-scattering albedo. Incoming hemispherical flux pi; signed-angle J=.5*integral I. Independent continuous-angle Fredholm evaluator,not the primary signed-angle FV sweeps. Exact singular E1diagonal weights; constant/linear scalar bases and selected singular-weight quadratures qualify finite reference sensitivity.78reference checks passed before primary execution. No certified continuum bound or stochastic reference. Reference type: semi-analytic. Model identifier: static-grey-transfer. Reference formula: J(x)=.5*E2(x)+omega/2*integral_0^L E1(|x-y|)J(y)dy; R=2omega*integral J E2(x)dx; T=2E3(L)+2omega*integral J E2(L-x)dx; A=4(1-omega)*integral J dx. Published parameters: {\"albedos\": [0.5, 0.9], \"depths\": [0.5, 3.0], \"normalized_incident_flux\": 1.0, \"reference_constant_cells\": [256, 512, 1024], \"reference_linear_cells\": [256, 512]}."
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
    "legacy_id": "isotropic-scattering-slab",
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
      "en": "Isotropically scattering slab: continuous-angle Fredholm flux reference",
      "ja": "等方散乱平板：連続角Fredholm流束参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution isotropic-scattering-slab. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Plane-parallel steady optical-depth slab, unit incoming radiance on the left,vacuum incoming on the right,isotropic single-scattering albedo. Incoming hemispherical flux pi; signed-angle J=.5*integral I.",
          "ja": "平行平板の定常な光学厚さ座標を用い、左の入射輻射輝度は1、右の入射は真空、等方散乱の単一散乱アルベドを固定します。入射半球流束はπ、符号付き角度の平均はJ=(1/2)∫I dμです。"
        },
        "bounds": [
          [
            0.0,
            3.0
          ]
        ],
        "citations": [
          {
            "note": "Read selected transfer/source/finite-ray boundary section. The isotropic Fredholm normalization,independent exact-cell E1weights and flux derivations are documented in this packet; no DISORT reproduction or Monte Carlo claim.",
            "role": "transfer-equation-and-boundary-convention",
            "title": "Pharr,Jakob and Humphreys, Physically Based Rendering4e: The Equation of Transfer",
            "url": "https://www.pbr-book.org/4ed/Light_Transport_II_Volume_Rendering/The_Equation_of_Transfer"
          }
        ],
        "components": [
          "scalar radiance",
          "reflected flux",
          "transmitted flux",
          "absorbed flux"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "J(x)=.5*E2(x)+omega/2*integral_0^L E1(|x-y|)J(y)dy; R=2omega*integral J E2(x)dx; T=2E3(L)+2omega*integral J E2(L-x)dx; A=4(1-omega)*integral J dx.",
        "id": "isotropic-scattering-slab",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "static-grey-transfer",
        "parameters": {
          "albedos": [
            0.5,
            0.9
          ],
          "depths": [
            0.5,
            3.0
          ],
          "normalized_incident_flux": 1.0,
          "reference_constant_cells": [
            256,
            512,
            1024
          ],
          "reference_linear_cells": [
            256,
            512
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-radiation-scattering/#isotropic-scattering-slab",
          "ja": "/numerical-methods-atlas/ja/read/validation-radiation-scattering/#isotropic-scattering-slab"
        },
        "reference_scope": "Independent continuous-angle Fredholm evaluator,not the primary signed-angle FV sweeps. Exact singular E1diagonal weights; constant/linear scalar bases and selected singular-weight quadratures qualify finite reference sensitivity.78reference checks passed before primary execution. No certified continuum bound or stochastic reference.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isotropic-scattering-slab/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isotropic-scattering-slab/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-scattering/atlas-radiation-scattering-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=ja"
                },
                "id": "isotropic-scattering-slab",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-scattering/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "radiation-transport",
                  "upwind"
                ],
                "name": {
                  "en": "Isotropic scattering in a finite slab",
                  "ja": "等方散乱平板の反射・透過・吸収"
                },
                "scope": {
                  "en": "Solve genuinely coupled signed-angle steady transport and compare R/T/A with an independent continuum-angle Fredholm reference.",
                  "ja": "正負の角度を結合した実際の定常輸送を解き、独立な連続角Fredholm参照とR/T/Aを比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-scattering/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isotropic-scattering-slab/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isotropic-scattering-slab/?lang=ja"
            },
            "id": "isotropic-scattering-slab",
            "image": {
              "caption": {
                "en": "Scientific preview from the actual saved numerical fields.",
                "ja": "保存した実計算場の科学プレビュー。"
              },
              "height": 568,
              "sha256": "3d477b96516f17ba2f039a120ad56fe2ce913bc03e72bde1b0ef4d6a249b77f1",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-scattering/results/isotropic-scattering-slab-preview.png",
              "width": 1055
            },
            "name": {
              "en": "Isotropic scattering in a finite slab",
              "ja": "等方散乱平板の反射・透過・吸収"
            },
            "note": {
              "en": "Limited to fourfixedisotropic slabs;noMC,generalphase-function/DISORT reproduction,universalorder or rigorouscontinuumerrorbound.",
              "ja": "有限の4平板に限定。MC、一般角度phase関数、DISORT再現、普遍的次数や厳密連続体誤差境界は認証しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://www.pbr-book.org/4ed/Light_Transport_II_Volume_Rendering/The_Equation_of_Transfer"
        ],
        "title": {
          "en": "Isotropically scattering slab: continuous-angle Fredholm flux reference",
          "ja": "等方散乱平板：連続角Fredholm流束参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=en#isotropic-scattering-slab-en-measurements",
          "ja": "/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=ja#isotropic-scattering-slab-ja-measurements"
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
        "pointer": "/cases/64",
        "record_sha256": "08475c6db2d9c99d35a280fa59c6479f4072ff5ea382ef3153b68e2e66ababbe",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-radiation-scattering/#isotropic-scattering-slab",
      "ja": "/numerical-methods-atlas/ja/read/validation-radiation-scattering/#isotropic-scattering-slab"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Isotropically scattering slab: continuous-angle Fredholm flux reference\". Plane-parallel steady optical-depth slab, unit incoming radiance on the left,vacuum incoming on the right,isotropic single-scattering albedo. Incoming hemispherical flux pi; signed-angle J=.5*integral I. Independent continuous-angle Fredholm evaluator,not the primary signed-angle FV sweeps. Exact singular E1diagonal weights; constant/linear scalar bases and selected singular-weight quadratures qualify finite reference sensitivity.78reference checks passed before primary execution. No certified continuum bound or stochastic reference. Reference type: semi-analytic. Model identifier: static-grey-transfer. Reference formula: J(x)=.5*E2(x)+omega/2*integral_0^L E1(|x-y|)J(y)dy; R=2omega*integral J E2(x)dx; T=2E3(L)+2omega*integral J E2(L-x)dx; A=4(1-omega)*integral J dx. Published parameters: {\"albedos\": [0.5, 0.9], \"depths\": [0.5, 3.0], \"normalized_incident_flux\": 1.0, \"reference_constant_cells\": [256, 512, 1024], \"reference_linear_cells\": [256, 512]}.",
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
      "title": "Isotropically scattering slab: continuous-angle Fredholm flux reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-isotropic-scattering-slab"
    },
    "coverage": "Resource metadata for reference-solution isotropic-scattering-slab. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_isotropic_scattering_slab.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-isotropic-scattering-slab-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Isotropically scattering slab: continuous-angle Fredholm flux reference\". Plane-parallel steady optical-depth slab, unit incoming radiance on the left,vacuum incoming on the right,isotropic single-scattering albedo. Incoming hemispherical flux pi; signed-angle J=.5*integral I. Independent continuous-angle Fredholm evaluator,not the primary signed-angle FV sweeps. Exact singular E1diagonal weights; constant/linear scalar bases and selected singular-weight quadratures qualify finite reference sensitivity.78reference checks passed before primary execution. No certified continuum bound or stochastic reference. Reference type: semi-analytic. Model identifier: static-grey-transfer. Reference formula: J(x)=.5*E2(x)+omega/2*integral_0^L E1(|x-y|)J(y)dy; R=2omega*integral J E2(x)dx; T=2E3(L)+2omega*integral J E2(L-x)dx; A=4(1-omega)*integral J dx. Published parameters: {\"albedos\": [0.5, 0.9], \"depths\": [0.5, 3.0], \"normalized_incident_flux\": 1.0, \"reference_constant_cells\": [256, 512, 1024], \"reference_linear_cells\": [256, 512]}.",
        "keywords": [
          "reference-solution",
          "isotropic-scattering-slab",
          "等方散乱平板：連続角Fredholm流束参照",
          "Isotropically scattering slab: continuous-angle Fredholm flux reference",
          "nma-reference-solution-isotropic-scattering-slab"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Isotropically scattering slab: continuous-angle Fredholm flux reference",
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
  "id": "nma-reference-solution-isotropic-scattering-slab",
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
    "isotropic-scattering-slab",
    "等方散乱平板：連続角Fredholm流束参照",
    "Isotropically scattering slab: continuous-angle Fredholm flux reference",
    "nma-reference-solution-isotropic-scattering-slab"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Isotropically scattering slab: continuous-angle Fredholm flux reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-isotropic-scattering-slab",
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

# Isotropically scattering slab: continuous-angle Fredholm flux reference

NaN metadata entry for the reference solution "Isotropically scattering slab: continuous-angle Fredholm flux reference". Plane-parallel steady optical-depth slab, unit incoming radiance on the left,vacuum incoming on the right,isotropic single-scattering albedo. Incoming hemispherical flux pi; signed-angle J=.5*integral I. Independent continuous-angle Fredholm evaluator,not the primary signed-angle FV sweeps. Exact singular E1diagonal weights; constant/linear scalar bases and selected singular-weight quadratures qualify finite reference sensitivity.78reference checks passed before primary execution. No certified continuum bound or stochastic reference. Reference type: semi-analytic. Model identifier: static-grey-transfer. Reference formula: J(x)=.5*E2(x)+omega/2*integral_0^L E1(|x-y|)J(y)dy; R=2omega*integral J E2(x)dx; T=2E3(L)+2omega*integral J E2(L-x)dx; A=4(1-omega)*integral J dx. Published parameters: {"albedos": [0.5, 0.9], "depths": [0.5, 3.0], "normalized_incident_flux": 1.0, "reference_constant_cells": [256, 512, 1024], "reference_linear_cells": [256, 512]}.

## Identity and scope

- Card ID: nma-reference-solution-isotropic-scattering-slab
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/64
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

等方散乱平板：連続角Fredholm流束参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
