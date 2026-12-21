---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Lake at rest: wet and emerged equilibrium over represented bed\". Use g9.81,[0,25]m and200cells. Represent z=.2−.05(x−10)² on8<x<12 by split Gauss8 cell means, initializing h_i=max(eta0−z_i,0),q_i0 with eta0=.5/.1m. Hydrostatic reconstruction preserves equilibrium over this represented piecewise-constant bed; this differs from directly averaging depth over the continuous bed. Discrete hydrostatic equilibrium for the represented bed; wet and emerged cases are distinct. No universal fully discrete entropy inequality is claimed. Reference type: analytic. Model identifier: shallow-water-bed. Reference formula: q_i=0; h_i=max(eta0-z_i,0); z_i=cellmean(z); eta0=.5 or .1. Published parameters: {\"bed\": \"split Gauss8 cell mean\", \"cells\": 200, \"g\": 9.81, \"surface_levels\": [0.5, 0.1]}."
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
    "legacy_id": "lake-at-rest-bed",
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
      "en": "Lake at rest: wet and emerged equilibrium over represented bed",
      "ja": "静止湖：表現した床の上の湿潤・露出平衡"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution lake-at-rest-bed. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use g9.81,[0,25]m and200cells. Represent z=.2−.05(x−10)² on8<x<12 by split Gauss8 cell means, initializing h_i=max(eta0−z_i,0),q_i0 with eta0=.5/.1m. Hydrostatic reconstruction preserves equilibrium over this represented piecewise-constant bed; this differs from directly averaging depth over the continuous bed.",
          "ja": "g9.81、[0,25]m、200セル。8<x<12の放物線床z=.2−.05(x−10)²をセルごとにGauss8で平均し、h_i=max(η₀−z_i,0)、q_i=0、η₀=.5/.1mを初期化します。静水再構成が保つのはこの表現した区分定数床の平衡であり、連続床上の水深平均をそのまま使う別問題ではありません。"
        },
        "bounds": [
          [
            0.0,
            25.0
          ]
        ],
        "citations": [
          {
            "note": "Author arXiv v3: sections2,3.1.1-3.1.3,4.1.2. Bump, lakes, Bernoulli and Ritter formulas inspected; no full-library audit or SWASHES execution/source reuse.",
            "role": "analytic formulas and benchmark provenance",
            "title": "O. Delestre et al. (2013), SWASHES: a compilation of shallow water analytic solutions for hydraulic and environmental studies",
            "url": "https://arxiv.org/pdf/1110.0288"
          },
          {
            "note": "Publisher/author bibliography checked. Author-linked original PDF retrieval timed out; HR algebra read in author follow-up arXiv1409.3825. No full original-paper audit.",
            "role": "original HR attribution",
            "title": "E. Audusse, F. Bouchut, M.-O. Bristeau, R. Klein, B. Perthame (2004), A Fast and Stable Well-Balanced Scheme with Hydrostatic Reconstruction for Shallow Water Flows",
            "url": "https://epubs.siam.org/doi/abs/10.1137/S1064827503431090"
          },
          {
            "note": "arXiv v2 section1 model/entropy caveat; section3.1 equations3.1-3.5 face states and pressure corrections. Full kinetic proof not audited or claimed for this HLL solver.",
            "role": "directly inspected HR algebra",
            "title": "E. Audusse, F. Bouchut, M.-O. Bristeau, J. Sainte-Marie (2016), Kinetic entropy inequality and hydrostatic reconstruction scheme for the Saint-Venant system",
            "url": "https://arxiv.org/pdf/1409.3825"
          }
        ],
        "components": [
          "h",
          "hu"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "q_i=0; h_i=max(eta0-z_i,0); z_i=cellmean(z); eta0=.5 or .1.",
        "id": "lake-at-rest-bed",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "shallow-water-bed",
        "parameters": {
          "bed": "split Gauss8 cell mean",
          "cells": 200,
          "g": 9.81,
          "surface_levels": [
            0.5,
            0.1
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-shallow-water/#swashes-topography",
          "ja": "/numerical-methods-atlas/ja/read/validation-shallow-water/#swashes-topography"
        },
        "reference_class": "discrete-exact",
        "reference_contract": {
          "class": "discrete-exact",
          "qualification": "Classification of the existing recorded reference scope only; no citation or numerical evidence changed and no new oracle execution.",
          "sampling": {
            "en": "Discrete hydrostatic equilibrium for the represented bed; wet and emerged cases are distinct. No universal fully discrete entropy inequality is claimed.",
            "ja": "固定された離散対象の解析・有理数参照です。連続PDEの厳密解とは区別し、対象と補助比較は元カードの適用範囲を保持します。"
          }
        },
        "reference_scope": "Discrete hydrostatic equilibrium for the represented bed; wet and emerged cases are distinct. No universal fully discrete entropy inequality is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/swashes-topography/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/swashes-topography/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/swashes-topography/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/swashes-topography/?lang=ja"
                },
                "id": "swashes-topography",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "godunov",
                  "hll",
                  "forward-euler"
                ],
                "name": {
                  "en": "SWASHES topographic flow: lakes and nonzero steady discharge",
                  "ja": "SWASHES地形流：静水と非零流量の定常解"
                },
                "scope": {
                  "en": "Check two lake equilibria separately from nonzero subcritical flow, distinguishing lake preservation from moving-flow discretization error.",
                  "ja": "水没・露出した隆起上の静水と、非零流量の亜臨界定常解を別々に検査します。静水の保存と、動く定常流に残る離散化誤差を区別します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/swashes-topography/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/swashes-topography/?lang=ja"
            },
            "id": "swashes-topography",
            "image": {
              "caption": {
                "en": "Preview of represented bed, saved FV surfaces and moving-steady errors.",
                "ja": "保存した有限体積配列から描いた地形・水面と定常誤差のプレビュー。"
              },
              "height": 576,
              "sha256": "dfbcd9dc201a400172a4c82346772383c32b6ff77d9e16d72992994be962e01c",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/results/swashes-topography-preview.png",
              "width": 960
            },
            "name": {
              "en": "SWASHES lakes and steady shallow flow over topography",
              "ja": "SWASHES地形上の静止湖・定常浅水流"
            },
            "note": {
              "en": "Exact lake balance concerns the represented cell bed. Moving steady states retain finite-time numerical error. Transcritical flows, jumps, friction, rain, infiltration, 2D flow and fully discrete entropy stability are outside scope.",
              "ja": "静水の厳密釣合いは表現したセル地形に対する性質です。非零流量の定常解は厳密には保存されず、有限時刻の誤差を測ります。遷移流・跳水・摩擦・降雨・浸透・2次元流や完全離散エントロピー安定性は検証しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/pdf/1110.0288",
          "https://epubs.siam.org/doi/abs/10.1137/S1064827503431090",
          "https://arxiv.org/pdf/1409.3825"
        ],
        "title": {
          "en": "Lake at rest: wet and emerged equilibrium over represented bed",
          "ja": "静止湖：表現した床の上の湿潤・露出平衡"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/swashes-topography/?lang=en#swashes-topography-en-measurements",
          "ja": "/numerical-methods-atlas/validation/swashes-topography/?lang=ja#swashes-topography-ja-measurements"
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
        "pointer": "/cases/26",
        "record_sha256": "832e78c9c3abfad8ed04381d0d689fd1df607488d30f675e1e3fcb52f61bfa70",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-shallow-water/#swashes-topography",
      "ja": "/numerical-methods-atlas/ja/read/validation-shallow-water/#swashes-topography"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Lake at rest: wet and emerged equilibrium over represented bed\". Use g9.81,[0,25]m and200cells. Represent z=.2−.05(x−10)² on8<x<12 by split Gauss8 cell means, initializing h_i=max(eta0−z_i,0),q_i0 with eta0=.5/.1m. Hydrostatic reconstruction preserves equilibrium over this represented piecewise-constant bed; this differs from directly averaging depth over the continuous bed. Discrete hydrostatic equilibrium for the represented bed; wet and emerged cases are distinct. No universal fully discrete entropy inequality is claimed. Reference type: analytic. Model identifier: shallow-water-bed. Reference formula: q_i=0; h_i=max(eta0-z_i,0); z_i=cellmean(z); eta0=.5 or .1. Published parameters: {\"bed\": \"split Gauss8 cell mean\", \"cells\": 200, \"g\": 9.81, \"surface_levels\": [0.5, 0.1]}.",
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
      "title": "Lake at rest: wet and emerged equilibrium over represented bed",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lake-at-rest-bed"
    },
    "coverage": "Resource metadata for reference-solution lake-at-rest-bed. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_lake_at_rest_bed.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-lake-at-rest-bed-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Lake at rest: wet and emerged equilibrium over represented bed\". Use g9.81,[0,25]m and200cells. Represent z=.2−.05(x−10)² on8<x<12 by split Gauss8 cell means, initializing h_i=max(eta0−z_i,0),q_i0 with eta0=.5/.1m. Hydrostatic reconstruction preserves equilibrium over this represented piecewise-constant bed; this differs from directly averaging depth over the continuous bed. Discrete hydrostatic equilibrium for the represented bed; wet and emerged cases are distinct. No universal fully discrete entropy inequality is claimed. Reference type: analytic. Model identifier: shallow-water-bed. Reference formula: q_i=0; h_i=max(eta0-z_i,0); z_i=cellmean(z); eta0=.5 or .1. Published parameters: {\"bed\": \"split Gauss8 cell mean\", \"cells\": 200, \"g\": 9.81, \"surface_levels\": [0.5, 0.1]}.",
        "keywords": [
          "reference-solution",
          "lake-at-rest-bed",
          "静止湖：表現した床の上の湿潤・露出平衡",
          "Lake at rest: wet and emerged equilibrium over represented bed",
          "nma-reference-solution-lake-at-rest-bed"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Lake at rest: wet and emerged equilibrium over represented bed",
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
  "id": "nma-reference-solution-lake-at-rest-bed",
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
    "lake-at-rest-bed",
    "静止湖：表現した床の上の湿潤・露出平衡",
    "Lake at rest: wet and emerged equilibrium over represented bed",
    "nma-reference-solution-lake-at-rest-bed"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Lake at rest: wet and emerged equilibrium over represented bed",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lake-at-rest-bed",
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

# Lake at rest: wet and emerged equilibrium over represented bed

NaN metadata entry for the reference solution "Lake at rest: wet and emerged equilibrium over represented bed". Use g9.81,[0,25]m and200cells. Represent z=.2−.05(x−10)² on8<x<12 by split Gauss8 cell means, initializing h_i=max(eta0−z_i,0),q_i0 with eta0=.5/.1m. Hydrostatic reconstruction preserves equilibrium over this represented piecewise-constant bed; this differs from directly averaging depth over the continuous bed. Discrete hydrostatic equilibrium for the represented bed; wet and emerged cases are distinct. No universal fully discrete entropy inequality is claimed. Reference type: analytic. Model identifier: shallow-water-bed. Reference formula: q_i=0; h_i=max(eta0-z_i,0); z_i=cellmean(z); eta0=.5 or .1. Published parameters: {"bed": "split Gauss8 cell mean", "cells": 200, "g": 9.81, "surface_levels": [0.5, 0.1]}.

## Identity and scope

- Card ID: nma-reference-solution-lake-at-rest-bed
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/26
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

静止湖：表現した床の上の湿潤・露出平衡



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
