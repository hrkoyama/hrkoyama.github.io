---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Map multiresolution representations and local structure. Fixed educational executions: Haar multiresolution: boundaries, shifts and thresholds. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained.",
      "ja": "多重解像度表現と局所構造の扱いを整理する。 固定した教育用実行例：Haar多重解像度の境界・シフト・閾値。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "wavelets",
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
      "en": "Wavelets",
      "ja": "ウェーブレット"
    },
    "original_metadata_description": {
      "en": "Map multiresolution representations and local structure. Fixed educational executions: Haar multiresolution: boundaries, shifts and thresholds.",
      "ja": "多重解像度表現と局所構造の扱いを整理する。 固定した教育用実行例：Haar多重解像度の境界・シフト・閾値。"
    },
    "records": [
      {
        "aliases": [
          "ウェーブレット変換",
          "wavelet transform",
          "wavelet method"
        ],
        "assumptions": [
          "At each odd-length level append the first sample for periodic extension or the last for symmetric extension, then crop during synthesis. Apply threshold 0.2 only to detail coefficients."
        ],
        "assumptions_ja": [
          "奇数長の各段で周期型は先頭、対称型は末尾を1点追加し、再構成時に切り戻します。詳細係数のみ閾値0.2を使用。"
        ],
        "boundary_conditions": "See the exact case-specific domain and boundary conventions.",
        "boundary_conditions_ja": "各例の正確な領域・境界の定義を確認してください。",
        "code_mapping_scope": "Fixed educational executions: Haar multiresolution: boundaries, shifts and thresholds.",
        "code_mapping_scope_ja": "固定した教育用実行例：Haar多重解像度の境界・シフト・閾値。",
        "code_modules": [],
        "depth_previous_status": "planned",
        "depth_release": {
          "case_ids": [
            "haar-mallat-boundary-threshold"
          ],
          "edition": "2026-11-25",
          "group": "approximation-controls"
        },
        "depth_scope": {
          "en": "Fixed educational executions: Haar multiresolution: boundaries, shifts and thresholds.",
          "ja": "固定した教育用実行例：Haar多重解像度の境界・シフト・閾値。"
        },
        "group": {
          "en": "Approximation & quadrature",
          "id": "approximation",
          "ja": "近似・変換・数値積分"
        },
        "id": "wavelets",
        "limitations": {
          "en": "Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained.",
          "ja": "Haarに限定し長いフィルタや画像圧縮は対象外。一般の対称拡張に正規直交性を仮定しません。シフト不変性は要求せず、シフト別差を保存します。"
        },
        "metadata_review": {
          "level": "Release-specific educational promotion, backed by actual canonical source and independent ZIP verification.",
          "on": "2026-11-25",
          "prior_reading_metadata": {
            "limitations": {
              "en": "Detailed bilingual reading, representative equations and sources are published. No dedicated implementation or numerical verification result is provided yet.",
              "ja": "日英の詳細解説・代表式・出典を公開。専用の実装・数値検証結果はまだありません。"
            },
            "metadata_review": {
              "level": "candidate outline; scientific derivation and literature review incomplete",
              "on": "2026-11-21"
            },
            "references": [
              {
                "label": "A theory for multiresolution signal decomposition: the wavelet representation (1989)",
                "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
                "url": "https://doi.org/10.1109/34.192463"
              }
            ],
            "summary": {
              "en": "Map multiresolution representations and local structure.",
              "ja": "多重解像度表現と局所構造の扱いを整理する。"
            }
          },
          "supplemental_review": {
            "level": "Fixed release-specific input/reference/criterion scope; actual canonical source and independently extracted ZIP are bound. Original study targets remain separate from reproduction checks.",
            "on": "2026-11-25"
          }
        },
        "name": {
          "en": "Wavelets",
          "ja": "ウェーブレット"
        },
        "next_deliverable": {
          "en": "Preserve the fixed scope and qualify extensions separately.",
          "ja": "固定範囲を保持し、拡張は別に検証する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#wavelets",
          "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#wavelets"
        },
        "references": [
          {
            "label": "A theory for multiresolution signal decomposition: the wavelet representation (1989)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1109/34.192463"
          },
          {
            "label": "S. Mallat, A Theory for Multiresolution Signal Decomposition: The Wavelet Representation",
            "scope": "During preparation: title/abstract, Haar example on printed p. 679, selected §III-B/C filter/downsample/inverse-pyramid and border-symmetry prose on p. 681. Extracted formula glyphs were imperfect; no complete proof or numerical-table audit is claimed.",
            "url": "https://www.di.ens.fr/~mallat/papiers/MallatTheory89.pdf"
          },
          {
            "label": "PyWavelets documentation: Signal extension modes",
            "scope": "Periodic and half-sample symmetric extension and the redundancy caveat. This example defines its own append-at-each-odd-level/crop convention; it does not claim PyWavelets coefficient-layout equivalence or require PyWavelets.",
            "url": "https://pywavelets.readthedocs.io/en/latest/ref/signal-extension-modes.html"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Map multiresolution representations and local structure. Fixed educational executions: Haar multiresolution: boundaries, shifts and thresholds.",
          "ja": "多重解像度表現と局所構造の扱いを整理する。 固定した教育用実行例：Haar多重解像度の境界・シフト・閾値。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained.",
                "ja": "Haarに限定し長いフィルタや画像圧縮は対象外。一般の対称拡張に正規直交性を仮定しません。シフト不変性は要求せず、シフト別差を保存します。"
              }
            ],
            "release": {
              "case_ids": [
                "haar-mallat-boundary-threshold"
              ],
              "edition": "2026-11-25",
              "group": "approximation-controls"
            },
            "scope": {
              "en": "Fixed educational executions: Haar multiresolution: boundaries, shifts and thresholds.",
              "ja": "固定した教育用実行例：Haar多重解像度の境界・シフト・閾値。"
            }
          }
        ],
        "test_files": [],
        "units": "Dimensionless fixed educational examples.",
        "units_ja": "無次元の固定教育用例です。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/120",
        "record_sha256": "3a3b78c6fda900664f2d8669e18a0f0dedc3375761d098911ba71c751e42d184",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#wavelets",
      "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#wavelets"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Map multiresolution representations and local structure. Fixed educational executions: Haar multiresolution: boundaries, shifts and thresholds. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained.",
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
      "title": "Wavelets",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-wavelets"
    },
    "coverage": "Resource metadata for method wavelets. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_wavelets.md",
        "id": {
          "type": "local",
          "value": "nma-method-wavelets-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Map multiresolution representations and local structure. Fixed educational executions: Haar multiresolution: boundaries, shifts and thresholds. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained.",
        "keywords": [
          "method",
          "wavelets",
          "ウェーブレット",
          "Wavelets",
          "ウェーブレット変換",
          "wavelet transform",
          "wavelet method",
          "nma-method-wavelets"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Wavelets",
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
  "id": "nma-method-wavelets",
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
    "wavelets",
    "ウェーブレット",
    "Wavelets",
    "ウェーブレット変換",
    "wavelet transform",
    "wavelet method",
    "nma-method-wavelets"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Wavelets",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-wavelets",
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

# Wavelets

Metadata record describing an atlas method resource. Map multiresolution representations and local structure. Fixed educational executions: Haar multiresolution: boundaries, shifts and thresholds. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained.

## Identity and scope

- Card ID: nma-method-wavelets
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/120
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

ウェーブレット

多重解像度表現と局所構造の扱いを整理する。 固定した教育用実行例：Haar多重解像度の境界・シフト・閾値。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
