---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"SWASHES steady flow: subcritical Bernoulli root\". Use g9.81,[0,25]m, the parabolic bed, discharge q4.42m²/s and downstream depth2m. Independently bisect the subcritical root of h+z+q²/(2gh²)=2+q²/(8g) and qualify cell quadrature. PDE runs on100/200/400cells start from the steady reference and advance to t2; they do not reproduce the original rest-to-steady transient. Semi-analytic steady Bernoulli roots and cell quadrature from a separately written evaluator. SWASHES software is not executed; this is not an independent numerical PDE engine. Reference type: semi-analytic. Model identifier: shallow-water-bed. Reference formula: q=4.42; h+z+q²/(2gh²)=2+q²/(8g); h>(q²/g)^(1/3). Published parameters: {\"discharge\": 4.42, \"downstream_depth\": 2.0, \"g\": 9.81, \"grids\": [100, 200, 400], \"time\": 2.0}."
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
    "legacy_id": "swashes-bernoulli",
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
      "en": "SWASHES steady flow: subcritical Bernoulli root",
      "ja": "SWASHES定常流：非射流Bernoulli根"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution swashes-bernoulli. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use g9.81,[0,25]m, the parabolic bed, discharge q4.42m²/s and downstream depth2m. Independently bisect the subcritical root of h+z+q²/(2gh²)=2+q²/(8g) and qualify cell quadrature. PDE runs on100/200/400cells start from the steady reference and advance to t2; they do not reproduce the original rest-to-steady transient.",
          "ja": "g9.81、[0,25]m、同じ放物線床、流量q4.42m²/s、下流h2m。h+z+q²/(2gh²)=2+q²/(8g)の非射流根を別の二分法で求め、セル平均求積を比較します。100/200/400セルのPDE計算は定常参照から初期化してt2まで進め、SWASHESの静止状態からの過渡計算そのものは再現しません。"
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
          }
        ],
        "components": [
          "h",
          "hu"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "q=4.42; h+z+q²/(2gh²)=2+q²/(8g); h>(q²/g)^(1/3).",
        "id": "swashes-bernoulli",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "shallow-water-bed",
        "parameters": {
          "discharge": 4.42,
          "downstream_depth": 2.0,
          "g": 9.81,
          "grids": [
            100,
            200,
            400
          ],
          "time": 2.0
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-shallow-water/#swashes-topography",
          "ja": "/numerical-methods-atlas/ja/read/validation-shallow-water/#swashes-topography"
        },
        "reference_scope": "Semi-analytic steady Bernoulli roots and cell quadrature from a separately written evaluator. SWASHES software is not executed; this is not an independent numerical PDE engine.",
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
          "https://arxiv.org/pdf/1110.0288"
        ],
        "title": {
          "en": "SWASHES steady flow: subcritical Bernoulli root",
          "ja": "SWASHES定常流：非射流Bernoulli根"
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
        "pointer": "/cases/27",
        "record_sha256": "fb6efde72f24d418838df20868264eccc510b1cccb6c2de99e5db5b54a88e88d",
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
  "description": "NaN metadata entry for the reference solution \"SWASHES steady flow: subcritical Bernoulli root\". Use g9.81,[0,25]m, the parabolic bed, discharge q4.42m²/s and downstream depth2m. Independently bisect the subcritical root of h+z+q²/(2gh²)=2+q²/(8g) and qualify cell quadrature. PDE runs on100/200/400cells start from the steady reference and advance to t2; they do not reproduce the original rest-to-steady transient. Semi-analytic steady Bernoulli roots and cell quadrature from a separately written evaluator. SWASHES software is not executed; this is not an independent numerical PDE engine. Reference type: semi-analytic. Model identifier: shallow-water-bed. Reference formula: q=4.42; h+z+q²/(2gh²)=2+q²/(8g); h>(q²/g)^(1/3). Published parameters: {\"discharge\": 4.42, \"downstream_depth\": 2.0, \"g\": 9.81, \"grids\": [100, 200, 400], \"time\": 2.0}.",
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
      "title": "SWASHES steady flow: subcritical Bernoulli root",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-swashes-bernoulli"
    },
    "coverage": "Resource metadata for reference-solution swashes-bernoulli. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_swashes_bernoulli.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-swashes-bernoulli-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"SWASHES steady flow: subcritical Bernoulli root\". Use g9.81,[0,25]m, the parabolic bed, discharge q4.42m²/s and downstream depth2m. Independently bisect the subcritical root of h+z+q²/(2gh²)=2+q²/(8g) and qualify cell quadrature. PDE runs on100/200/400cells start from the steady reference and advance to t2; they do not reproduce the original rest-to-steady transient. Semi-analytic steady Bernoulli roots and cell quadrature from a separately written evaluator. SWASHES software is not executed; this is not an independent numerical PDE engine. Reference type: semi-analytic. Model identifier: shallow-water-bed. Reference formula: q=4.42; h+z+q²/(2gh²)=2+q²/(8g); h>(q²/g)^(1/3). Published parameters: {\"discharge\": 4.42, \"downstream_depth\": 2.0, \"g\": 9.81, \"grids\": [100, 200, 400], \"time\": 2.0}.",
        "keywords": [
          "reference-solution",
          "swashes-bernoulli",
          "SWASHES定常流：非射流Bernoulli根",
          "SWASHES steady flow: subcritical Bernoulli root",
          "nma-reference-solution-swashes-bernoulli"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "SWASHES steady flow: subcritical Bernoulli root",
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
  "id": "nma-reference-solution-swashes-bernoulli",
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
    "swashes-bernoulli",
    "SWASHES定常流：非射流Bernoulli根",
    "SWASHES steady flow: subcritical Bernoulli root",
    "nma-reference-solution-swashes-bernoulli"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "SWASHES steady flow: subcritical Bernoulli root",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-swashes-bernoulli",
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

# SWASHES steady flow: subcritical Bernoulli root

NaN metadata entry for the reference solution "SWASHES steady flow: subcritical Bernoulli root". Use g9.81,[0,25]m, the parabolic bed, discharge q4.42m²/s and downstream depth2m. Independently bisect the subcritical root of h+z+q²/(2gh²)=2+q²/(8g) and qualify cell quadrature. PDE runs on100/200/400cells start from the steady reference and advance to t2; they do not reproduce the original rest-to-steady transient. Semi-analytic steady Bernoulli roots and cell quadrature from a separately written evaluator. SWASHES software is not executed; this is not an independent numerical PDE engine. Reference type: semi-analytic. Model identifier: shallow-water-bed. Reference formula: q=4.42; h+z+q²/(2gh²)=2+q²/(8g); h>(q²/g)^(1/3). Published parameters: {"discharge": 4.42, "downstream_depth": 2.0, "g": 9.81, "grids": [100, 200, 400], "time": 2.0}.

## Identity and scope

- Card ID: nma-reference-solution-swashes-bernoulli
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/27
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

SWASHES定常流：非射流Bernoulli根



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
