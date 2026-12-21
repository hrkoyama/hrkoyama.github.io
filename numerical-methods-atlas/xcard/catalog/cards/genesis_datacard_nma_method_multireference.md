---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Map active spaces and systems beyond a single reference. Introductory bilingual reading, representative equations and primary references are available. No dedicated implementation or numerical verification result is provided yet. Active-space dependence is distinct from grid error. Track orbital character across geometries rather than only orbital indices.",
      "ja": "単一参照が不足する系と活性空間の選び方を整理する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "multireference",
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
      "en": "CASSCF and multireference methods",
      "ja": "CASSCF・多参照法"
    },
    "original_metadata_description": {
      "en": "Map active spaces and systems beyond a single reference.",
      "ja": "単一参照が不足する系と活性空間の選び方を整理する。"
    },
    "records": [
      {
        "aliases": [
          "CAS",
          "CASSCF",
          "CASPT2",
          "NEVPT2",
          "多参照法",
          "活性空間"
        ],
        "assumptions": [
          "Introductory formulation and comparison, not a verified executable solver.",
          "Representative electronic-structure formulas use nonrelativistic Born–Oppenheimer theory unless the section explicitly states otherwise."
        ],
        "assumptions_ja": [
          "定式化と比較の導入解説であり、実行・検証済みソルバーではありません。",
          "代表式は、各節に別記する場合を除き非相対論・Born–Oppenheimerの電子状態問題を想定します。"
        ],
        "boundary_conditions": "Isolated or periodic conditions must be selected for each physical system; no numerical boundary-value example is published here yet.",
        "boundary_conditions_ja": "孤立・周期を対象系ごとに選ぶ必要があります。この導入には実行済みの境界値計算例はまだありません。",
        "caution": {
          "en": "Active-space dependence is distinct from grid error. Track orbital character across geometries rather than only orbital indices.",
          "ja": "活性空間依存を数値格子の誤差と混同しません。異なる核配置で活性軌道の性質が変わっていないかも追跡します。"
        },
        "code_modules": [],
        "group": {
          "en": "Electronic structure & quantum chemistry",
          "id": "quantum",
          "ja": "電子状態・量子化学"
        },
        "id": "multireference",
        "limitations": {
          "en": "Introductory bilingual reading, representative equations and primary references are available. No dedicated implementation or numerical verification result is provided yet. Active-space dependence is distinct from grid error. Track orbital character across geometries rather than only orbital indices.",
          "ja": "日英の導入・代表式・一次文献を公開。専用の実装・数値検証はUnder construction。活性空間依存を数値格子の誤差と混同しません。異なる核配置で活性軌道の性質が変わっていないかも追跡します。"
        },
        "metadata_review": {
          "level": "curated introductory formulation with primary publication and official-documentation entry points; full derivation audit and numerical examples pending",
          "on": "2026-11-21"
        },
        "name": {
          "en": "CASSCF and multireference methods",
          "ja": "CASSCF・多参照法"
        },
        "next_deliverable": {
          "en": "Maintain the reading, primary sources and links to existing small examples. Consider a dedicated implementation only when needed, starting with a small educational case; routine work excludes heavy convergence sweeps, reference regeneration and long MD.",
          "ja": "解説・一次文献と既存の小規模例との対応を保守する。専用実装の追加は必要性が指定された場合に小さな教育用例から検討し、重い収束走査・独立参照の再生成・長時間MDは通常の作業へ含めない。"
        },
        "origin": "curated-quantum-reading",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/electronic-structure-steps/#multireference",
          "ja": "/numerical-methods-atlas/ja/read/electronic-structure-steps/#multireference"
        },
        "references": [
          {
            "id": "roos1980",
            "kind": "primary-paper",
            "label": "Roos, B. O.; Taylor, P. R.; Siegbahn, P. E. M. (1980), A complete active space SCF method (CASSCF) using a density matrix formulated super-CI approach",
            "scope": "Primary publication entry point for the quantum-chemistry overview. Bibliographic/introductory review only; full-paper equations and numerical results have not been reproduced.",
            "url": "https://doi.org/10.1016/0301-0104(80)80045-0"
          }
        ],
        "status": "reading-only",
        "summary": {
          "en": "Map active spaces and systems beyond a single reference.",
          "ja": "単一参照が不足する系と活性空間の選び方を整理する。"
        },
        "test_files": [],
        "units": "Atomic units in the displayed electronic equations (hbar = m_e = e = 4 pi epsilon_0 = 1); dimensionless conventions are stated where needed.",
        "units_ja": "表示する電子状態の式は原子単位系（ℏ = m_e = e = 4πε₀ = 1）。無次元量や占有の規約は各節に明記。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/108",
        "record_sha256": "9b9222dd94e6f1e99868618b9facc39fbd365660a90a498bcc65e820c5a12b6a",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "reading-only",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/electronic-structure-steps/#multireference",
      "ja": "/numerical-methods-atlas/ja/read/electronic-structure-steps/#multireference"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Map active spaces and systems beyond a single reference. Introductory bilingual reading, representative equations and primary references are available. No dedicated implementation or numerical verification result is provided yet. Active-space dependence is distinct from grid error. Track orbital character across geometries rather than only orbital indices.",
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
      "title": "CASSCF and multireference methods",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-multireference"
    },
    "coverage": "Resource metadata for method multireference. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_multireference.md",
        "id": {
          "type": "local",
          "value": "nma-method-multireference-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Map active spaces and systems beyond a single reference. Introductory bilingual reading, representative equations and primary references are available. No dedicated implementation or numerical verification result is provided yet. Active-space dependence is distinct from grid error. Track orbital character across geometries rather than only orbital indices.",
        "keywords": [
          "method",
          "multireference",
          "CASSCF・多参照法",
          "CASSCF and multireference methods",
          "CAS",
          "CASSCF",
          "CASPT2",
          "NEVPT2",
          "多参照法",
          "活性空間",
          "nma-method-multireference"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "CASSCF and multireference methods",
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
  "id": "nma-method-multireference",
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
    "multireference",
    "CASSCF・多参照法",
    "CASSCF and multireference methods",
    "CAS",
    "CASSCF",
    "CASPT2",
    "NEVPT2",
    "多参照法",
    "活性空間",
    "nma-method-multireference"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "CASSCF and multireference methods",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-multireference",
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

# CASSCF and multireference methods

Metadata record describing an atlas method resource. Map active spaces and systems beyond a single reference. Introductory bilingual reading, representative equations and primary references are available. No dedicated implementation or numerical verification result is provided yet. Active-space dependence is distinct from grid error. Track orbital character across geometries rather than only orbital indices.

## Identity and scope

- Card ID: nma-method-multireference
- Record type: method
- Status: reading-only

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/108
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

CASSCF・多参照法

単一参照が不足する系と活性空間の選び方を整理する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
