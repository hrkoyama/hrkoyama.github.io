---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Explain many-electron configuration expansions and truncation. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.",
      "ja": "多電子配置の展開と打切りの意味を整理する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "configuration-interaction",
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
      "en": "Configuration interaction / CI",
      "ja": "配置間相互作用（CI）"
    },
    "original_metadata_description": {
      "en": "Explain many-electron configuration expansions and truncation.",
      "ja": "多電子配置の展開と打切りの意味を整理する。"
    },
    "records": [
      {
        "aliases": [
          "CI",
          "CISD",
          "FCI",
          "配置間相互作用"
        ],
        "assumptions": [
          "Introductory formulation and comparison, not a verified executable solver.",
          "Representative electronic-structure formulas use nonrelativistic Born–Oppenheimer theory unless the section explicitly states otherwise.",
          "Explicit unchanged STO-3G s contraction, R1.4/3.0bohr, finite-basis FCI and broken-spin UHF; not exact continuum chemistry. Distances1.4/3.0bohr and total energies in hartree. Two electrons in2AOs, each an explicitly supplied three-primitive contracted Hs function.",
          "Two electrons/3 explicit s orbitals, one fixed non-symmetric triangle. Molecular DFT, CC and general multireference/large molecules remain unimplemented tails. One H3+ geometry[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr, charge+1,2electrons/3s orbitals; energies in hartree."
        ],
        "assumptions_ja": [
          "定式化と比較の導入解説であり、実行・検証済みソルバーではありません。",
          "代表式は、各節に別記する場合を除き非相対論・Born–Oppenheimerの電子状態問題を想定します。",
          "H-H距離1.4/3.0bohr、2電子、HごとにSTO-3G縮約s軌道を1個用います。 核間距離1.4/3.0bohr、全エネルギーhartree。各Hに同じ明示3primitiveのs型収縮を1つ置く2AO/2電子の固定部分空間。",
          "H核3個、電荷+1、2電子、3縮約s軌道の非対称三角形1個です。 H3+の固定3中心[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr、電荷+1、2電子/3s軌道。エネルギーhartree。"
        ],
        "boundary_conditions": "The fixed case-specific conditions only; no general materials or long-MD validation.",
        "boundary_conditions_ja": "各固定例の条件に限定し、一般物質・長時間MDを検証しません。",
        "caution": {
          "en": "Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.",
          "ja": "独立な演算子組立と2電子RS2恒等式で固定小模型を照合します。新しい外部PySCF参照はありません。一般分子DFT、CC、多参照法、精密エネルギー・最適化・化学精度は未実装/未検証。MP2は変分上界ではありません。"
        },
        "code_modules": [],
        "depth_previous_status": "reading-only",
        "depth_release": {
          "case_ids": [
            "h2-rhf-uhf-fci",
            "h3plus-mp2-fci"
          ],
          "edition": "2026-11-25",
          "group": "quantum-small"
        },
        "depth_scope": {
          "en": "Restricted fixed examples: Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI, A tiny three-center H3+ RHF / MP2 / FCI example. Saved-reference audits are not new electronic calculations.",
          "ja": "固定した小規模例に限定：最小基底H2のRHF/UHF/FCI・2固定幾何、3中心H3+の小RHF/MP2/FCI模型。保存参照監査は新しい電子計算ではありません。"
        },
        "group": {
          "en": "Electronic structure & quantum chemistry",
          "id": "quantum",
          "ja": "電子状態・量子化学"
        },
        "id": "configuration-interaction",
        "limitations": {
          "en": "Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.",
          "ja": "2固定距離のみ。有限基底FCIは連続空間の厳密解ではなく、UHF定常解の一般的な大域最小性は保証しません。角運動量・完全基底・広い解離曲線は未検証。 独立な演算子組立と2電子RS2恒等式で固定小模型を照合します。新しい外部PySCF参照はありません。一般分子DFT、CC、多参照法、精密エネルギー・最適化・化学精度は未実装/未検証。MP2は変分上界ではありません。"
        },
        "metadata_review": {
          "level": "Release-specific small educational examples; inspect the versioned source and independent-extraction evidence. Broad method scope remains limited.",
          "on": "2026-11-25",
          "prior_reading_metadata": {
            "level": "curated introductory formulation with primary publication and official-documentation entry points; full derivation audit and numerical examples pending",
            "on": "2026-11-21"
          }
        },
        "name": {
          "en": "Configuration interaction / CI",
          "ja": "配置間相互作用（CI）"
        },
        "next_deliverable": {
          "en": "Maintain these fixed educational examples; broader extensions require a separately specified need.",
          "ja": "固定した教育用例を保持し、一般範囲への拡張は必要性が改めて指定された場合に別途扱う。"
        },
        "origin": "curated-quantum-reading",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#configuration-interaction",
          "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#configuration-interaction"
        },
        "references": [
          {
            "id": "knowles1984",
            "kind": "primary-paper",
            "label": "Knowles, P. J.; Handy, N. C. (1984), A new determinant-based full configuration interaction method",
            "scope": "Primary publication entry point for the quantum-chemistry overview. Bibliographic/introductory review only; full-paper equations and numerical results have not been reproduced.",
            "url": "https://doi.org/10.1016/0009-2614(84)85513-X"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Explain many-electron configuration expansions and truncation.",
          "ja": "多電子配置の展開と打切りの意味を整理する。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Only two H2 geometries and two contracted s orbitals; no complete-basis dissociation curve. UHF is spin contaminated; FCI exactness is finite-basis only.",
                "ja": "UHFはスピン混入を持ちます。2幾何だけで完全な解離曲線や連続空間の厳密解を保証しません。"
              },
              {
                "en": "General molecular DFT, CC, large bases and general multireference methods remain unimplemented. Independent operator assembly is not an independent external chemistry-engine scalar reference.",
                "ja": "一般分子DFT・CC・一般多参照法は未実装です。MP2は変分的でなく、外部独立エンジンの新参照値も生成しません。"
              }
            ],
            "release": {
              "case_ids": [
                "h2-rhf-uhf-fci",
                "h3plus-mp2-fci"
              ],
              "edition": "2026-11-25",
              "group": "quantum-small"
            },
            "scope": {
              "en": "Restricted fixed examples: Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI, A tiny three-center H3+ RHF / MP2 / FCI example. Saved-reference audits are not new electronic calculations.",
              "ja": "固定した小規模例に限定：最小基底H2のRHF/UHF/FCI・2固定幾何、3中心H3+の小RHF/MP2/FCI模型。保存参照監査は新しい電子計算ではありません。"
            }
          }
        ],
        "test_files": [],
        "units": "Atomic units: energies hartree, nuclear positions bohr; the explicit finite AO space is fixed.",
        "units_ja": "原子単位：エネルギーhartree、核座標bohr。明示した有限AO部分空間を固定します。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/106",
        "record_sha256": "9c7f12d238f2bef4099525e29b9d7d90a18f837ce67cb33ed13d3ac646a4060b",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#configuration-interaction",
      "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#configuration-interaction"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Explain many-electron configuration expansions and truncation. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.",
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
      "title": "Configuration interaction / CI",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-configuration-interaction"
    },
    "coverage": "Resource metadata for method configuration-interaction. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_configuration_interaction.md",
        "id": {
          "type": "local",
          "value": "nma-method-configuration-interaction-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Explain many-electron configuration expansions and truncation. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.",
        "keywords": [
          "method",
          "configuration-interaction",
          "配置間相互作用（CI）",
          "Configuration interaction / CI",
          "CI",
          "CISD",
          "FCI",
          "配置間相互作用",
          "nma-method-configuration-interaction"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Configuration interaction / CI",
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
  "id": "nma-method-configuration-interaction",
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
    "configuration-interaction",
    "配置間相互作用（CI）",
    "Configuration interaction / CI",
    "CI",
    "CISD",
    "FCI",
    "配置間相互作用",
    "nma-method-configuration-interaction"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Configuration interaction / CI",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-configuration-interaction",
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

# Configuration interaction / CI

Metadata record describing an atlas method resource. Explain many-electron configuration expansions and truncation. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.

## Identity and scope

- Card ID: nma-method-configuration-interaction
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/106
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

配置間相互作用（CI）

多電子配置の展開と打切りの意味を整理する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
