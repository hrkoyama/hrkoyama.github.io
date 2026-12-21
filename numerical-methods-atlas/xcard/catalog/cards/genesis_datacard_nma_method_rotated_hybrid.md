---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Construct directional dissipation using a velocity-jump frame. Distinguish Ren (2003), Nishikawa–Kitamura (2008) and related Roe–Nishikawa et al. (2005) research, and state the scope of the published HLLE/Roe experiment. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
      "ja": "速度差に合わせた方向と直交方向で散逸を組む回転ハイブリッド法。Ren（2003）、西川–北村（2008）、Roe・西川ら（2005）の関連研究を区別し、公開HLLE/Roe実験の範囲を明示します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "rotated-hybrid",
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
      "en": "Rotated-hybrid Riemann solver",
      "ja": "回転ハイブリッド・リーマンソルバー"
    },
    "original_metadata_description": {
      "en": "Construct directional dissipation using a velocity-jump frame. Distinguish Ren (2003), Nishikawa–Kitamura (2008) and related Roe–Nishikawa et al. (2005) research, and state the scope of the published HLLE/Roe experiment.",
      "ja": "速度差に合わせた方向と直交方向で散逸を組む回転ハイブリッド法。Ren（2003）、西川–北村（2008）、Roe・西川ら（2005）の関連研究を区別し、公開HLLE/Roe実験の範囲を明示します。"
    },
    "records": [
      {
        "aliases": [
          "rotated Riemann solver",
          "rotated hybrid Riemann solver",
          "回転リーマンソルバー",
          "rotated-hybrid solver"
        ],
        "assumptions": null,
        "boundary_conditions": null,
        "code_mapping_scope": "Educational directional HLLE/Roe construction; not the optimized Rotated-RHLL dissipation formula in Nishikawa–Kitamura (2008). Other chapter flux modules are separate methods.",
        "code_modules": [
          "rotated_flux"
        ],
        "group": {
          "en": "Riemann fluxes & corrections",
          "id": "flux",
          "ja": "数値流束と衝撃波"
        },
        "id": "rotated-hybrid",
        "limitations": {
          "en": "See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
          "ja": "対象方程式・境界条件・検証の範囲は解説章と各コードを確認してください。教育用例は汎用ソルバーの完成を意味しません。"
        },
        "metadata_review": {
          "level": "chapter-linked; detailed method-specific curation in progress",
          "on": "2026-11-21"
        },
        "name": {
          "en": "Rotated-hybrid Riemann solver",
          "ja": "回転ハイブリッド・リーマンソルバー"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/reconstruction-flux-steps/#rotated-hybrid",
          "ja": "/numerical-methods-atlas/ja/read/reconstruction-flux-steps/#rotated-hybrid"
        },
        "references": [
          {
            "label": "A robust shock-capturing scheme based on rotated Riemann solvers (2003)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1016/s0045-7930(02)00114-7"
          },
          {
            "label": "Very simple, carbuncle-free, boundary-layer-resolving, rotated-hybrid Riemann solvers (2008)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1016/j.jcp.2007.11.003"
          },
          {
            "label": "On Carbuncles and Other Excrescences (2005)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.2514/6.2005-4872"
          },
          {
            "label": "Approximate Riemann solvers, parameter vectors, and difference schemes (1981)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1016/0021-9991(81)90128-5"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Construct directional dissipation using a velocity-jump frame. Distinguish Ren (2003), Nishikawa–Kitamura (2008) and related Roe–Nishikawa et al. (2005) research, and state the scope of the published HLLE/Roe experiment.",
          "ja": "速度差に合わせた方向と直交方向で散逸を組む回転ハイブリッド法。Ren（2003）、西川–北村（2008）、Roe・西川ら（2005）の関連研究を区別し、公開HLLE/Roe実験の範囲を明示します。"
        },
        "test_files": [
          "test_shock_expansion"
        ],
        "units": null
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/19",
        "record_sha256": "f140f1a6d9b0c44d342cde9d5f5fc7075458387ed0aca9ef7453206a4cda684c",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/reconstruction-flux-steps/#rotated-hybrid",
      "ja": "/numerical-methods-atlas/ja/read/reconstruction-flux-steps/#rotated-hybrid"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Construct directional dissipation using a velocity-jump frame. Distinguish Ren (2003), Nishikawa–Kitamura (2008) and related Roe–Nishikawa et al. (2005) research, and state the scope of the published HLLE/Roe experiment. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Rotated-hybrid Riemann solver",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-rotated-hybrid"
    },
    "coverage": "Resource metadata for method rotated-hybrid. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_rotated_hybrid.md",
        "id": {
          "type": "local",
          "value": "nma-method-rotated-hybrid-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Construct directional dissipation using a velocity-jump frame. Distinguish Ren (2003), Nishikawa–Kitamura (2008) and related Roe–Nishikawa et al. (2005) research, and state the scope of the published HLLE/Roe experiment. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
        "keywords": [
          "method",
          "rotated-hybrid",
          "回転ハイブリッド・リーマンソルバー",
          "Rotated-hybrid Riemann solver",
          "rotated Riemann solver",
          "rotated hybrid Riemann solver",
          "回転リーマンソルバー",
          "rotated-hybrid solver",
          "nma-method-rotated-hybrid"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Rotated-hybrid Riemann solver",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-methods.json"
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
  "id": "nma-method-rotated-hybrid",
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
    "method",
    "rotated-hybrid",
    "回転ハイブリッド・リーマンソルバー",
    "Rotated-hybrid Riemann solver",
    "rotated Riemann solver",
    "rotated hybrid Riemann solver",
    "回転リーマンソルバー",
    "rotated-hybrid solver",
    "nma-method-rotated-hybrid"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Rotated-hybrid Riemann solver",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-rotated-hybrid",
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

# Rotated-hybrid Riemann solver

Metadata record describing an atlas method resource. Construct directional dissipation using a velocity-jump frame. Distinguish Ren (2003), Nishikawa–Kitamura (2008) and related Roe–Nishikawa et al. (2005) research, and state the scope of the published HLLE/Roe experiment. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.

## Identity and scope

- Card ID: nma-method-rotated-hybrid
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/19
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

回転ハイブリッド・リーマンソルバー

速度差に合わせた方向と直交方向で散逸を組む回転ハイブリッド法。Ren（2003）、西川–北村（2008）、Roe・西川ら（2005）の関連研究を区別し、公開HLLE/Roe実験の範囲を明示します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
