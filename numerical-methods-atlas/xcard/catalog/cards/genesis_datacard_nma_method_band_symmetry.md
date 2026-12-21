---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Distinguish space/little groups, nonsymmorphic symmetry, SOC double groups, time reversal and Kramers pairing. Introductory group concepts, representative equations and primary sources are available. No dedicated implementation or verified band-irrep assignment is provided yet. This is an introduction to concepts, conditions and their computational use. Complete character tables, automatic irrep assignment to computed wavefunctions and symmetry-based topology classification are not implemented.",
      "ja": "空間群、小群、非共型対称性、SOCの二重群、時間反転とKramers縮退を区別する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "band-symmetry",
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
      "en": "Band symmetry groups and irreducible representations",
      "ja": "バンド計算の対称群・既約表現"
    },
    "original_metadata_description": {
      "en": "Distinguish space/little groups, nonsymmorphic symmetry, SOC double groups, time reversal and Kramers pairing.",
      "ja": "空間群、小群、非共型対称性、SOCの二重群、時間反転とKramers縮退を区別する。"
    },
    "records": [
      {
        "aliases": [
          "対称群",
          "群論",
          "space group",
          "point group",
          "little group",
          "小群",
          "既約表現",
          "irreps",
          "バンド計算",
          "対称性",
          "Kramers",
          "二重群",
          "double group",
          "nonsymmorphic",
          "glide",
          "screw",
          "SOC",
          "TRIM",
          "Bilbao",
          "SeeK-path"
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
          "en": "This is an introduction to concepts, conditions and their computational use. Complete character tables, automatic irrep assignment to computed wavefunctions and symmetry-based topology classification are not implemented.",
          "ja": "ここで提供するのは群の概念・条件・計算での使い方の導入です。全空間群の指標表や、実計算の波動関数への既約表現の自動割当て、対称性によるトポロジー判定は未実装です。"
        },
        "code_modules": [],
        "group": {
          "en": "Electronic structure & quantum chemistry",
          "id": "quantum",
          "ja": "電子状態・量子化学"
        },
        "id": "band-symmetry",
        "limitations": {
          "en": "Introductory group concepts, representative equations and primary sources are available. No dedicated implementation or verified band-irrep assignment is provided yet. This is an introduction to concepts, conditions and their computational use. Complete character tables, automatic irrep assignment to computed wavefunctions and symmetry-based topology classification are not implemented.",
          "ja": "群の概念・代表式・一次文献を公開。専用の実装と実計算の既約表現の割当てはUnder construction。ここで提供するのは群の概念・条件・計算での使い方の導入です。全空間群の指標表や、実計算の波動関数への既約表現の自動割当て、対称性によるトポロジー判定は未実装です。"
        },
        "metadata_review": {
          "level": "curated introductory formulation with primary publication and official-documentation entry points; full derivation audit and numerical examples pending",
          "on": "2026-11-21"
        },
        "name": {
          "en": "Band symmetry groups and irreducible representations",
          "ja": "バンド計算の対称群・既約表現"
        },
        "next_deliverable": {
          "en": "Maintain the reading, primary sources and links to existing small examples. Consider a dedicated implementation only when needed, starting with a small educational case; routine work excludes heavy convergence sweeps, reference regeneration and long MD.",
          "ja": "解説・一次文献と既存の小規模例との対応を保守する。専用実装の追加は必要性が指定された場合に小さな教育用例から検討し、重い収束走査・独立参照の再生成・長時間MDは通常の作業へ含めない。"
        },
        "origin": "curated-quantum-reading",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#band-symmetry",
          "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#band-symmetry"
        },
        "references": [
          {
            "id": "aroyo2006",
            "kind": "primary-paper",
            "label": "Aroyo, M. I.; Kirov, A.; Capillas, C.; Perez-Mato, J. M.; Wondratschek, H. (2006), Bilbao Crystallographic Server. II. Representations of crystallographic point groups and space groups",
            "scope": "Primary source for band-symmetry concepts and conventions. Introductory review; no atlas band-structure calculation or irrep assignment has been numerically reproduced.",
            "url": "https://doi.org/10.1107/S0108767305040286"
          },
          {
            "id": "hinuma2017",
            "kind": "primary-paper",
            "label": "Hinuma, Y.; Pizzi, G.; Kumagai, Y.; Oba, F.; Tanaka, I. (2017), Band structure diagram paths based on crystallography",
            "scope": "Primary source for band-symmetry concepts and conventions. Introductory review; no atlas band-structure calculation or irrep assignment has been numerically reproduced.",
            "url": "https://doi.org/10.1016/j.commatsci.2016.10.015"
          },
          {
            "id": "elcoro2017",
            "kind": "primary-paper",
            "label": "Elcoro, L.; Bradlyn, B.; Wang, Z.; Vergniory, M. G.; Cano, J.; Felser, C.; Bernevig, B. A.; Orobengoa, D.; de la Flor, G.; Aroyo, M. I. (2017), Double crystallographic groups and their representations on the Bilbao Crystallographic Server",
            "scope": "Primary source for band-symmetry concepts and conventions. Introductory review; no atlas band-structure calculation or irrep assignment has been numerically reproduced.",
            "url": "https://doi.org/10.1107/S1600576717011712"
          },
          {
            "id": "fu2007",
            "kind": "primary-paper",
            "label": "Fu, L.; Kane, C. L. (2007), Topological Insulators with Inversion Symmetry",
            "scope": "Primary source for band-symmetry concepts and conventions. Introductory review; no atlas band-structure calculation or irrep assignment has been numerically reproduced.",
            "url": "https://doi.org/10.1103/PhysRevB.76.045302"
          }
        ],
        "status": "reading-only",
        "summary": {
          "en": "Distinguish space/little groups, nonsymmorphic symmetry, SOC double groups, time reversal and Kramers pairing.",
          "ja": "空間群、小群、非共型対称性、SOCの二重群、時間反転とKramers縮退を区別する。"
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
        "pointer": "/methods/104",
        "record_sha256": "e941c121f9b0899cd9128b6eaeee6abdec1f2d8b420c61e21539b7afaad51b53",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "reading-only",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#band-symmetry",
      "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#band-symmetry"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Distinguish space/little groups, nonsymmorphic symmetry, SOC double groups, time reversal and Kramers pairing. Introductory group concepts, representative equations and primary sources are available. No dedicated implementation or verified band-irrep assignment is provided yet. This is an introduction to concepts, conditions and their computational use. Complete character tables, automatic irrep assignment to computed wavefunctions and symmetry-based topology classification are not implemented.",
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
      "title": "Band symmetry groups and irreducible representations",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-band-symmetry"
    },
    "coverage": "Resource metadata for method band-symmetry. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_band_symmetry.md",
        "id": {
          "type": "local",
          "value": "nma-method-band-symmetry-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Distinguish space/little groups, nonsymmorphic symmetry, SOC double groups, time reversal and Kramers pairing. Introductory group concepts, representative equations and primary sources are available. No dedicated implementation or verified band-irrep assignment is provided yet. This is an introduction to concepts, conditions and their computational use. Complete character tables, automatic irrep assignment to computed wavefunctions and symmetry-based topology classification are not implemented.",
        "keywords": [
          "method",
          "band-symmetry",
          "バンド計算の対称群・既約表現",
          "Band symmetry groups and irreducible representations",
          "対称群",
          "群論",
          "space group",
          "point group",
          "little group",
          "小群",
          "既約表現",
          "irreps",
          "バンド計算",
          "対称性",
          "Kramers",
          "二重群",
          "double group",
          "nonsymmorphic",
          "glide",
          "screw",
          "SOC",
          "TRIM",
          "Bilbao",
          "SeeK-path",
          "nma-method-band-symmetry"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Band symmetry groups and irreducible representations",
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
  "id": "nma-method-band-symmetry",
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
    "band-symmetry",
    "バンド計算の対称群・既約表現",
    "Band symmetry groups and irreducible representations",
    "対称群",
    "群論",
    "space group",
    "point group",
    "little group",
    "小群",
    "既約表現",
    "irreps",
    "バンド計算",
    "対称性",
    "Kramers",
    "二重群",
    "double group",
    "nonsymmorphic",
    "glide",
    "screw",
    "SOC",
    "TRIM",
    "Bilbao",
    "SeeK-path",
    "nma-method-band-symmetry"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Band symmetry groups and irreducible representations",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-band-symmetry",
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

# Band symmetry groups and irreducible representations

Metadata record describing an atlas method resource. Distinguish space/little groups, nonsymmorphic symmetry, SOC double groups, time reversal and Kramers pairing. Introductory group concepts, representative equations and primary sources are available. No dedicated implementation or verified band-irrep assignment is provided yet. This is an introduction to concepts, conditions and their computational use. Complete character tables, automatic irrep assignment to computed wavefunctions and symmetry-based topology classification are not implemented.

## Identity and scope

- Card ID: nma-method-band-symmetry
- Record type: method
- Status: reading-only

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/104
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

バンド計算の対称群・既約表現

空間群、小群、非共型対称性、SOCの二重群、時間反転とKramers縮退を区別する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
