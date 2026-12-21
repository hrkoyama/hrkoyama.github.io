---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Fisher–KPP: a special-speed exact front\". Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Dimensionless; diffusion coefficient and reaction rate equal 1. Separate exact-front and constant boundary experiments; retain finite-domain effects. Save exact-profile and quarter-contour errors, same-grid time convergence and full/core boundary errors. Distinguish a real-arithmetic discrete barrier from the observed floating-point margin. The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof. Reference type: analytic. Model identifier: bio-fisher-kpp. Reference formula: u_t=u_{xx}+u(1-u);\\quad u(x,t)=[1+\\exp((x-5t/\\sqrt6)/\\sqrt6)]^{-2}. Published parameters: {\"case_id\": \"fisher-kpp-special-front\", \"case_input_keys\": [\"Fisher\"], \"inputs_sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/Fisher\", \"member\": \"inputs.json\", \"registry_group\": \"biology-space-controls\", \"sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json\"}}."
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
    "legacy_id": "fisher-kpp-special-front",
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
      "en": "Fisher–KPP: a special-speed exact front",
      "ja": "Fisher–KPP：特殊波速の厳密前線"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution fisher-kpp-special-front. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Dimensionless; diffusion coefficient and reaction rate equal 1. Separate exact-front and constant boundary experiments; retain finite-domain effects.",
          "ja": "D=r=1、T=1、特殊速度5/√6を固定。L=12で空間・時間系列を調べ、L=6/12/24で定数端点の境界系列を比較します。無次元で拡散係数と反応率は1。厳密前線の境界値と定数境界を区別し、有限領域の影響を残します。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Publisherbibliographic/abstractspecial-speedstatementfrompriorselectedreview.",
            "publication_year": 1979,
            "publication_year_display": "1979",
            "read_scope": "Publisherbibliographic/abstractspecial-speedstatementfrompriorselectedreview.",
            "review_level": "selected-primary-or-bibliographic-see-provenance",
            "role": "model-or-reference-source",
            "title": "Ablowitz–Zeppetella(1979), Explicit solutions of Fisher’s equation for a special wave speed",
            "unread_limits": "Originalmathematicalbodyunavailable;exactprofileidentityverifiedbyauthoredalgebra,notclaimedfigurematching.",
            "url": "https://doi.org/10.1007/BF02462380",
            "year_role": "publication"
          }
        ],
        "components": [
          "saved numerical state",
          "independent exact or numerical reference",
          "errors and original study goals"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "u_t=u_{xx}+u(1-u);\\quad u(x,t)=[1+\\exp((x-5t/\\sqrt6)/\\sqrt6)]^{-2}",
        "id": "fisher-kpp-special-front",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "bio-fisher-kpp",
        "parameters": {
          "case_id": "fisher-kpp-special-front",
          "case_input_keys": [
            "Fisher"
          ],
          "inputs_sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/Fisher",
            "member": "inputs.json",
            "registry_group": "biology-space-controls",
            "sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-biology-space-controls/#fisher-kpp-special-front",
          "ja": "/numerical-methods-atlas/ja/read/validation-biology-space-controls/#fisher-kpp-special-front"
        },
        "reference_scope": "Save exact-profile and quarter-contour errors, same-grid time convergence and full/core boundary errors. Distinguish a real-arithmetic discrete barrier from the observed floating-point margin. The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fisher-kpp-special-front/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fisher-kpp-special-front/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=ja"
                },
                "id": "fisher-kpp-special-front",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "ssprk33",
                  "rk45"
                ],
                "name": {
                  "en": "Fisher–KPP: a special-speed exact front",
                  "ja": "Fisher–KPP：特殊波速の厳密前線"
                },
                "scope": {
                  "en": "Separate profile, phase, grid, time and finite-boundary errors.",
                  "ja": "波形・位置・格子誤差・時間誤差・有限領域の影響を分けます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fisher-kpp-special-front/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fisher-kpp-special-front/?lang=ja"
            },
            "id": "fisher-kpp-special-front",
            "image": {
              "caption": {
                "en": "Separate profile, phase, grid, time and finite-boundary errors. The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof.",
                "ja": "波形・位置・格子誤差・時間誤差・有限領域の影響を分けます。 特殊前線を一般の最小速度2の前線と同一視しません。急減衰初期値からの速度選択、長時間伝播、機械誤差込みの厳密障壁証明は対象外です。"
              },
              "height": 667,
              "sha256": "1f78a6525f5f45a54a61f6a8d1e6a3f95e34d85a3d9211ef386d42fd8c8378a3",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front.png",
              "width": 1624
            },
            "name": {
              "en": "Fisher–KPP: a special-speed exact front",
              "ja": "Fisher–KPP：特殊波速の厳密前線"
            },
            "note": {
              "en": "The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof.",
              "ja": "特殊前線を一般の最小速度2の前線と同一視しません。急減衰初期値からの速度選択、長時間伝播、機械誤差込みの厳密障壁証明は対象外です。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://doi.org/10.1007/BF02462380"
        ],
        "title": {
          "en": "Fisher–KPP: a special-speed exact front",
          "ja": "Fisher–KPP：特殊波速の厳密前線"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=en#fisher-kpp-special-front-en-measurements",
          "ja": "/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=ja#fisher-kpp-special-front-ja-measurements"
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
        "pointer": "/cases/128",
        "record_sha256": "41839f3d1501bab3051141d31bf30d0534226cab8b0651a426ab1a3e0d528343",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-biology-space-controls/#fisher-kpp-special-front",
      "ja": "/numerical-methods-atlas/ja/read/validation-biology-space-controls/#fisher-kpp-special-front"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Fisher–KPP: a special-speed exact front\". Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Dimensionless; diffusion coefficient and reaction rate equal 1. Separate exact-front and constant boundary experiments; retain finite-domain effects. Save exact-profile and quarter-contour errors, same-grid time convergence and full/core boundary errors. Distinguish a real-arithmetic discrete barrier from the observed floating-point margin. The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof. Reference type: analytic. Model identifier: bio-fisher-kpp. Reference formula: u_t=u_{xx}+u(1-u);\\quad u(x,t)=[1+\\exp((x-5t/\\sqrt6)/\\sqrt6)]^{-2}. Published parameters: {\"case_id\": \"fisher-kpp-special-front\", \"case_input_keys\": [\"Fisher\"], \"inputs_sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/Fisher\", \"member\": \"inputs.json\", \"registry_group\": \"biology-space-controls\", \"sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json\"}}.",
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
      "title": "Fisher–KPP: a special-speed exact front",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-fisher-kpp-special-front"
    },
    "coverage": "Resource metadata for reference-solution fisher-kpp-special-front. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_fisher_kpp_special_front.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-fisher-kpp-special-front-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Fisher–KPP: a special-speed exact front\". Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Dimensionless; diffusion coefficient and reaction rate equal 1. Separate exact-front and constant boundary experiments; retain finite-domain effects. Save exact-profile and quarter-contour errors, same-grid time convergence and full/core boundary errors. Distinguish a real-arithmetic discrete barrier from the observed floating-point margin. The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof. Reference type: analytic. Model identifier: bio-fisher-kpp. Reference formula: u_t=u_{xx}+u(1-u);\\quad u(x,t)=[1+\\exp((x-5t/\\sqrt6)/\\sqrt6)]^{-2}. Published parameters: {\"case_id\": \"fisher-kpp-special-front\", \"case_input_keys\": [\"Fisher\"], \"inputs_sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/Fisher\", \"member\": \"inputs.json\", \"registry_group\": \"biology-space-controls\", \"sha256\": \"96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "fisher-kpp-special-front",
          "Fisher–KPP：特殊波速の厳密前線",
          "Fisher–KPP: a special-speed exact front",
          "nma-reference-solution-fisher-kpp-special-front"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Fisher–KPP: a special-speed exact front",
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
  "id": "nma-reference-solution-fisher-kpp-special-front",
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
    "fisher-kpp-special-front",
    "Fisher–KPP：特殊波速の厳密前線",
    "Fisher–KPP: a special-speed exact front",
    "nma-reference-solution-fisher-kpp-special-front"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Fisher–KPP: a special-speed exact front",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-fisher-kpp-special-front",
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

# Fisher–KPP: a special-speed exact front

NaN metadata entry for the reference solution "Fisher–KPP: a special-speed exact front". Use D=r=1,T=1 and the special speed5/√6. Fix spatial/time series on L12 and constant-endpoint boundary rows at L6/12/24. Dimensionless; diffusion coefficient and reaction rate equal 1. Separate exact-front and constant boundary experiments; retain finite-domain effects. Save exact-profile and quarter-contour errors, same-grid time convergence and full/core boundary errors. Distinguish a real-arithmetic discrete barrier from the observed floating-point margin. The special front is distinct from the minimum linear speed2. This is not a steep-data speed-selection study, long-time propagation result or certified machine-error barrier proof. Reference type: analytic. Model identifier: bio-fisher-kpp. Reference formula: u_t=u_{xx}+u(1-u);\quad u(x,t)=[1+\exp((x-5t/\sqrt6)/\sqrt6)]^{-2}. Published parameters: {"case_id": "fisher-kpp-special-front", "case_input_keys": ["Fisher"], "inputs_sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/Fisher", "member": "inputs.json", "registry_group": "biology-space-controls", "sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-space-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-fisher-kpp-special-front
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/128
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Fisher–KPP：特殊波速の厳密前線



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
