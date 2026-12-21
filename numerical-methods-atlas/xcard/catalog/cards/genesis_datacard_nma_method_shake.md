---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. A Verlet-type discrete map solves position constraints. The pendulum example selects the nearby continuous branch and distinguishes momentum reconstructed by centered differences. The tangency residual of reconstructed centered momentum is distinct from the RATTLE velocity constraint. Only fixed examples with one smooth circular constraint are validated; general constraint networks are outside this release.",
      "ja": "位置拘束を解くVerlet型の離散写像です。振り子では連続な近傍枝を固定し、中心差分で再構成した運動量を区別します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "shake",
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
      "en": "SHAKE constrained integration",
      "ja": "SHAKE拘束積分"
    },
    "original_metadata_description": {
      "en": "A Verlet-type discrete map solves position constraints. The pendulum example selects the nearby continuous branch and distinguishes momentum reconstructed by centered differences.",
      "ja": "位置拘束を解くVerlet型の離散写像です。振り子では連続な近傍枝を固定し、中心差分で再構成した運動量を区別します。"
    },
    "records": [
      {
        "aliases": [
          "SHAKE",
          "SHAKE algorithm"
        ],
        "assumptions": [
          "The planar pendulum has unit mass, length and gravity, initial angle 0.7 and zero initial angular velocity.",
          "The position-constraint solve uses fixed iteration and residual limits; nonconvergence is retained as failure."
        ],
        "assumptions_ja": [
          "単位質量・長さ・重力の平面振り子で、初期角は0.7、初期角速度は0です。",
          "位置拘束の非線形解法は反復上限と残差基準を固定し、未収束を成功に置き換えません。"
        ],
        "boundary_conditions": "There is no spatial boundary; conditions are the position and velocity constraint manifolds.",
        "boundary_conditions_ja": "空間境界はなく、位置と速度の拘束面が条件です。",
        "code_mapping_scope": "The separately versioned supplement is the executable evidence for the fixed examples; chapter links are additional context.",
        "code_mapping_scope_ja": "実行の根拠は版を固定した追加配布例です。章へのリンクは補足解説です。",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "shake-rattle-pendulum"
          ],
          "edition": "2026-11-24",
          "group": "geometric-controls"
        },
        "group": {
          "en": "Time integration",
          "id": "time",
          "ja": "時間積分"
        },
        "id": "shake",
        "limitations": {
          "en": "The tangency residual of reconstructed centered momentum is distinct from the RATTLE velocity constraint. Only fixed examples with one smooth circular constraint are validated; general constraint networks are outside this release.",
          "ja": "中心差分運動量の接線残差をRATTLEの速度拘束と同一視しません。単一の滑らかな円拘束の固定例であり、一般の拘束ネットワークは未検証です。"
        },
        "metadata_review": {
          "level": "Frozen inputs and criteria, independently reviewed references, actual canonical main and independently extracted ZIP pytest/all-input rerun; scope is release-specific.",
          "on": "2026-11-24",
          "supplemental_review": {
            "level": "Frozen fixed inputs, independently reviewed references and criteria, actual pytest/main and independently extracted ZIP. See release-specific scope and retained failure history.",
            "on": "2026-11-24"
          }
        },
        "name": {
          "en": "SHAKE constrained integration",
          "ja": "SHAKE拘束積分"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/constrained-time-steps/#shake",
          "ja": "/numerical-methods-atlas/ja/read/constrained-time-steps/#shake"
        },
        "references": [
          {
            "label": "Solving Differential Equations on Manifolds",
            "scope": "Author-hosted lecture notes, selected printed page50, SectionV.5, equations5.1–5.3 and Theorem5.1 statement, rendered and visually read. Centered SHAKE momentum and RATTLE final tangency are explicit. The original1977 SHAKE and1983 RATTLE articles remain full-text unread; no full proof review is claimed. Source date: 2011 (date displayed on lecture notes); this is not asserted as the publication year.",
            "url": "https://www.unige.ch/~hairer/poly-sde-mani.pdf",
            "verification": {
              "checked_on": "2026-11-24",
              "level": "selected-primary-scope"
            }
          },
          {
            "label": "Lecture2: Symplectic integrators",
            "scope": "Author-hosted course notes, selected rendered printed pages2,12–13: Verlet kick/drift form, symplectic statement, Lie and symmetric Strang compositions. This does not qualify every state-dependent step rule or the authored coupled resonance experiment. Source date: 2010 (displayed course date); this is not asserted as the publication year.",
            "url": "https://www.unige.ch/~hairer/poly_geoint/week2.pdf",
            "verification": {
              "checked_on": "2026-11-24",
              "level": "selected-primary-scope"
            }
          },
          {
            "label": "DLMF22.4: Periods, Poles, and Zeros",
            "scope": "Official Table22.4.1 selected real periods: sn and cn have4K, dn has2K. Version date is not an initial publication date. Common-period reduction and direct-library periodicity qualification are separate from the independent angular DOP853 state comparison. Source date: 2026 (version); this is not asserted as the publication year.",
            "url": "https://dlmf.nist.gov/22.4",
            "verification": {
              "checked_on": "2026-11-24",
              "level": "selected-primary-scope"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "A Verlet-type discrete map solves position constraints. The pendulum example selects the nearby continuous branch and distinguishes momentum reconstructed by centered differences.",
          "ja": "位置拘束を解くVerlet型の離散写像です。振り子では連続な近傍枝を固定し、中心差分で再構成した運動量を区別します。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Original SHAKE and RATTLE full texts remain unread; selected author lecture notes were inspected. The finite-difference symplectic defect is a local proxy, not a general proof, and centered SHAKE velocity is not assigned RATTLE tangency.",
                "ja": "原著SHAKE/RATTLE本文は未読で、著者講義ノートの選択箇所を確認。有限差分のsymplectic defectは一般証明ではなく、中心化SHAKE速度にRATTLEの接線拘束を要求しません。"
              }
            ],
            "release": {
              "case_ids": [
                "shake-rattle-pendulum"
              ],
              "edition": "2026-11-24",
              "group": "geometric-controls"
            },
            "scope": {
              "en": "Additional fixed examples: SHAKE and RATTLE: constraints and momentum ownership. See each release for assumptions and checked scope.",
              "ja": "追加固定例：SHAKEとRATTLE：拘束と運動量の違い。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
        "units": "The fixed example is nondimensional; constraint and multiplier units depend on the formulation in general.",
        "units_ja": "固定例は無次元です。一般には拘束と乗数の単位は定式化に依存します。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/161",
        "record_sha256": "4438a391d5553969cdf2596ad7cab8094a21f18e14e4e25ab673fd9b1608b66a",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/constrained-time-steps/#shake",
      "ja": "/numerical-methods-atlas/ja/read/constrained-time-steps/#shake"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. A Verlet-type discrete map solves position constraints. The pendulum example selects the nearby continuous branch and distinguishes momentum reconstructed by centered differences. The tangency residual of reconstructed centered momentum is distinct from the RATTLE velocity constraint. Only fixed examples with one smooth circular constraint are validated; general constraint networks are outside this release.",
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
      "title": "SHAKE constrained integration",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-shake"
    },
    "coverage": "Resource metadata for method shake. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_shake.md",
        "id": {
          "type": "local",
          "value": "nma-method-shake-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. A Verlet-type discrete map solves position constraints. The pendulum example selects the nearby continuous branch and distinguishes momentum reconstructed by centered differences. The tangency residual of reconstructed centered momentum is distinct from the RATTLE velocity constraint. Only fixed examples with one smooth circular constraint are validated; general constraint networks are outside this release.",
        "keywords": [
          "method",
          "shake",
          "SHAKE拘束積分",
          "SHAKE constrained integration",
          "SHAKE",
          "SHAKE algorithm",
          "nma-method-shake"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "SHAKE constrained integration",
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
  "id": "nma-method-shake",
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
    "shake",
    "SHAKE拘束積分",
    "SHAKE constrained integration",
    "SHAKE",
    "SHAKE algorithm",
    "nma-method-shake"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "SHAKE constrained integration",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-shake",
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

# SHAKE constrained integration

Metadata record describing an atlas method resource. A Verlet-type discrete map solves position constraints. The pendulum example selects the nearby continuous branch and distinguishes momentum reconstructed by centered differences. The tangency residual of reconstructed centered momentum is distinct from the RATTLE velocity constraint. Only fixed examples with one smooth circular constraint are validated; general constraint networks are outside this release.

## Identity and scope

- Card ID: nma-method-shake
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/161
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

SHAKE拘束積分

位置拘束を解くVerlet型の離散写像です。振り子では連続な近傍枝を固定し、中心差分で再構成した運動量を区別します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
