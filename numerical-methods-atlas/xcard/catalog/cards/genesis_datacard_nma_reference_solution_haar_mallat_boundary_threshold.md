---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Haar multiresolution: boundaries, shifts and thresholds\". At each odd-length level append the first sample for periodic extension or the last for symmetric extension, then crop during synthesis. Apply threshold 0.2 only to detail coefficients. Use twelve analyses and thirty-six reconstructions. Check independent matrices, Fraction/Decimal coefficients, perfect reconstruction and squared L2 errors. Require the orthogonal error identity only at length 32; retain level-by-level padding energy at length 17. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained. Reference type: analytic. Model identifier: discrete-haar-transform. Reference formula: a_{\\ell+1,k}=\\frac{a_{\\ell,2k}+a_{\\ell,2k+1}}{\\sqrt2},\\quad d_{\\ell+1,k}=\\frac{a_{\\ell,2k}-a_{\\ell,2k+1}}{\\sqrt2};\\quad E_{\\rm after}=E_{\\rm before}+p_\\ell^2,\\quad \\|e\\|_2^2=\\|\\Delta c\\|_2^2\\ \\text{for the square orthogonal case only}. Published parameters: {\"analysis_records\": 12, \"case_id\": \"haar-mallat-boundary-threshold\", \"inputs_sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"lengths\": [17, 32], \"levels\": 3, \"norm_convention\": \"Unweighted squared sequence L2 norm; odd padding is not assumed orthonormal\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/cases/haar-mallat-boundary-threshold\", \"member\": \"inputs.json\", \"registry_group\": \"approximation-controls\", \"sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json\"}, \"reconstruction_records\": 36}."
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
    "legacy_id": "haar-mallat-boundary-threshold",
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
      "en": "Haar multiresolution: boundaries, shifts and thresholds",
      "ja": "Haar多重解像度の境界・シフト・閾値"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution haar-mallat-boundary-threshold. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "At each odd-length level append the first sample for periodic extension or the last for symmetric extension, then crop during synthesis. Apply threshold 0.2 only to detail coefficients.",
          "ja": "奇数長の各段で周期型は先頭、対称型は末尾を1点追加し、再構成時に切り戻します。詳細係数のみ閾値0.2を使用。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "During preparation: title/abstract, Haar example on printed p. 679, selected §III-B/C filter/downsample/inverse-pyramid and border-symmetry prose on p. 681. Extracted formula glyphs were imperfect; no complete proof or numerical-table audit is claimed.",
            "publication_year": 1989,
            "publication_year_display": "1989",
            "read_scope": "During preparation: title/abstract, Haar example on printed p. 679, selected §III-B/C filter/downsample/inverse-pyramid and border-symmetry prose on p. 681. Extracted formula glyphs were imperfect; no complete proof or numerical-table audit is claimed.",
            "review_level": "primary-paper-selected-body",
            "role": "selected-primary-documentation-or-authored-identity",
            "source_year": 1989,
            "title": "S. Mallat, A Theory for Multiresolution Signal Decomposition: The Wavelet Representation",
            "url": "https://www.di.ens.fr/~mallat/papiers/MallatTheory89.pdf",
            "year_role": "publication"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Periodic and half-sample symmetric extension and the redundancy caveat. This example defines its own append-at-each-odd-level/crop convention; it does not claim PyWavelets coefficient-layout equivalence or require PyWavelets.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Periodic and half-sample symmetric extension and the redundancy caveat. This example defines its own append-at-each-odd-level/crop convention; it does not claim PyWavelets coefficient-layout equivalence or require PyWavelets.",
            "review_level": "official-documentation-selected-terminology",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "PyWavelets documentation: Signal extension modes",
            "url": "https://pywavelets.readthedocs.io/en/latest/ref/signal-extension-modes.html"
          }
        ],
        "components": [
          "stored state or function",
          "independent reference",
          "error and study diagnostics"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "scalar",
        "formula": "a_{\\ell+1,k}=\\frac{a_{\\ell,2k}+a_{\\ell,2k+1}}{\\sqrt2},\\quad d_{\\ell+1,k}=\\frac{a_{\\ell,2k}-a_{\\ell,2k+1}}{\\sqrt2};\\quad E_{\\rm after}=E_{\\rm before}+p_\\ell^2,\\quad \\|e\\|_2^2=\\|\\Delta c\\|_2^2\\ \\text{for the square orthogonal case only}",
        "id": "haar-mallat-boundary-threshold",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "discrete-haar-transform",
        "parameters": {
          "analysis_records": 12,
          "case_id": "haar-mallat-boundary-threshold",
          "inputs_sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217",
          "lengths": [
            17,
            32
          ],
          "levels": 3,
          "norm_convention": "Unweighted squared sequence L2 norm; odd padding is not assumed orthonormal",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/cases/haar-mallat-boundary-threshold",
            "member": "inputs.json",
            "registry_group": "approximation-controls",
            "sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json"
          },
          "reconstruction_records": 36
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-approximation-controls/#haar-mallat-boundary-threshold",
          "ja": "/numerical-methods-atlas/ja/read/validation-approximation-controls/#haar-mallat-boundary-threshold"
        },
        "reference_class": "discrete-exact",
        "reference_contract": {
          "class": "discrete-exact",
          "qualification": "Classification of the existing recorded reference scope only; no citation or numerical evidence changed and no new oracle execution.",
          "sampling": {
            "en": "Use twelve analyses and thirty-six reconstructions. Check independent matrices, Fraction/Decimal coefficients, perfect reconstruction and squared L2 errors. Require the orthogonal error identity only at length 32; retain level-by-level padding energy at length 17. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained.",
            "ja": "固定された離散対象の解析・有理数参照です。連続PDEの厳密解とは区別し、対象と補助比較は元カードの適用範囲を保持します。"
          }
        },
        "reference_scope": "Use twelve analyses and thirty-six reconstructions. Check independent matrices, Fraction/Decimal coefficients, perfect reconstruction and squared L2 errors. Require the orthogonal error identity only at length 32; retain level-by-level padding energy at length 17. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/haar-mallat-boundary-threshold/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/haar-mallat-boundary-threshold/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/haar-mallat-boundary-threshold/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/haar-mallat-boundary-threshold/?lang=ja"
                },
                "id": "haar-mallat-boundary-threshold",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "wavelets"
                ],
                "name": {
                  "en": "Haar multiresolution: boundaries, shifts and thresholds",
                  "ja": "Haar多重解像度の境界・シフト・閾値"
                },
                "scope": {
                  "en": "Apply three-level Haar analysis to short signals of lengths 17 and 32, separating one-sample shifts from odd-length boundary handling.",
                  "ja": "長さ17・32の小信号に3段Haar分解を適用。1標本シフトと奇数長の境界処理を分けて比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/haar-mallat-boundary-threshold/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/haar-mallat-boundary-threshold/?lang=ja"
            },
            "id": "haar-mallat-boundary-threshold",
            "image": {
              "caption": {
                "en": "Apply three-level Haar analysis to short signals of lengths 17 and 32, separating one-sample shifts from odd-length boundary handling. Drawn from saved arrays. Sample indices are not physical spatial coordinates. This is a finite-signal map with declared boundary handling.",
                "ja": "長さ17・32の小信号に3段Haar分解を適用。1標本シフトと奇数長の境界処理を分けて比較します。 保存配列から作図。 標本添字は物理空間の座標ではありません。境界処理を含む有限長信号の写像です。"
              },
              "height": 389,
              "sha256": "957809b32f1acfa3d3289eeb24e0e28fbdec9dd4df5f783f28c2bdbbf10498f3",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold-preview.png",
              "width": 1045
            },
            "name": {
              "en": "Haar multiresolution: boundaries, shifts and thresholds",
              "ja": "Haar多重解像度の境界・シフト・閾値"
            },
            "note": {
              "en": "Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained.",
              "ja": "Haarに限定し長いフィルタや画像圧縮は対象外。一般の対称拡張に正規直交性を仮定しません。シフト不変性は要求せず、シフト別差を保存します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://www.di.ens.fr/~mallat/papiers/MallatTheory89.pdf",
          "https://pywavelets.readthedocs.io/en/latest/ref/signal-extension-modes.html"
        ],
        "title": {
          "en": "Haar multiresolution: boundaries, shifts and thresholds",
          "ja": "Haar多重解像度の境界・シフト・閾値"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/haar-mallat-boundary-threshold/?lang=en#haar-mallat-boundary-threshold-en-measurements",
          "ja": "/numerical-methods-atlas/validation/haar-mallat-boundary-threshold/?lang=ja#haar-mallat-boundary-threshold-ja-measurements"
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
        "pointer": "/cases/109",
        "record_sha256": "27ba179c8e4165903ac413f2b3a4438a914dfc42b4ae4cefcefd208b17591bf3",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-approximation-controls/#haar-mallat-boundary-threshold",
      "ja": "/numerical-methods-atlas/ja/read/validation-approximation-controls/#haar-mallat-boundary-threshold"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Haar multiresolution: boundaries, shifts and thresholds\". At each odd-length level append the first sample for periodic extension or the last for symmetric extension, then crop during synthesis. Apply threshold 0.2 only to detail coefficients. Use twelve analyses and thirty-six reconstructions. Check independent matrices, Fraction/Decimal coefficients, perfect reconstruction and squared L2 errors. Require the orthogonal error identity only at length 32; retain level-by-level padding energy at length 17. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained. Reference type: analytic. Model identifier: discrete-haar-transform. Reference formula: a_{\\ell+1,k}=\\frac{a_{\\ell,2k}+a_{\\ell,2k+1}}{\\sqrt2},\\quad d_{\\ell+1,k}=\\frac{a_{\\ell,2k}-a_{\\ell,2k+1}}{\\sqrt2};\\quad E_{\\rm after}=E_{\\rm before}+p_\\ell^2,\\quad \\|e\\|_2^2=\\|\\Delta c\\|_2^2\\ \\text{for the square orthogonal case only}. Published parameters: {\"analysis_records\": 12, \"case_id\": \"haar-mallat-boundary-threshold\", \"inputs_sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"lengths\": [17, 32], \"levels\": 3, \"norm_convention\": \"Unweighted squared sequence L2 norm; odd padding is not assumed orthonormal\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/cases/haar-mallat-boundary-threshold\", \"member\": \"inputs.json\", \"registry_group\": \"approximation-controls\", \"sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json\"}, \"reconstruction_records\": 36}.",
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
      "title": "Haar multiresolution: boundaries, shifts and thresholds",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-haar-mallat-boundary-threshold"
    },
    "coverage": "Resource metadata for reference-solution haar-mallat-boundary-threshold. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_haar_mallat_boundary_threshold.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-haar-mallat-boundary-threshold-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Haar multiresolution: boundaries, shifts and thresholds\". At each odd-length level append the first sample for periodic extension or the last for symmetric extension, then crop during synthesis. Apply threshold 0.2 only to detail coefficients. Use twelve analyses and thirty-six reconstructions. Check independent matrices, Fraction/Decimal coefficients, perfect reconstruction and squared L2 errors. Require the orthogonal error identity only at length 32; retain level-by-level padding energy at length 17. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained. Reference type: analytic. Model identifier: discrete-haar-transform. Reference formula: a_{\\ell+1,k}=\\frac{a_{\\ell,2k}+a_{\\ell,2k+1}}{\\sqrt2},\\quad d_{\\ell+1,k}=\\frac{a_{\\ell,2k}-a_{\\ell,2k+1}}{\\sqrt2};\\quad E_{\\rm after}=E_{\\rm before}+p_\\ell^2,\\quad \\|e\\|_2^2=\\|\\Delta c\\|_2^2\\ \\text{for the square orthogonal case only}. Published parameters: {\"analysis_records\": 12, \"case_id\": \"haar-mallat-boundary-threshold\", \"inputs_sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"lengths\": [17, 32], \"levels\": 3, \"norm_convention\": \"Unweighted squared sequence L2 norm; odd padding is not assumed orthonormal\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/cases/haar-mallat-boundary-threshold\", \"member\": \"inputs.json\", \"registry_group\": \"approximation-controls\", \"sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json\"}, \"reconstruction_records\": 36}.",
        "keywords": [
          "reference-solution",
          "haar-mallat-boundary-threshold",
          "Haar多重解像度の境界・シフト・閾値",
          "Haar multiresolution: boundaries, shifts and thresholds",
          "nma-reference-solution-haar-mallat-boundary-threshold"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Haar multiresolution: boundaries, shifts and thresholds",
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
  "id": "nma-reference-solution-haar-mallat-boundary-threshold",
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
    "haar-mallat-boundary-threshold",
    "Haar多重解像度の境界・シフト・閾値",
    "Haar multiresolution: boundaries, shifts and thresholds",
    "nma-reference-solution-haar-mallat-boundary-threshold"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Haar multiresolution: boundaries, shifts and thresholds",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-haar-mallat-boundary-threshold",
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

# Haar multiresolution: boundaries, shifts and thresholds

NaN metadata entry for the reference solution "Haar multiresolution: boundaries, shifts and thresholds". At each odd-length level append the first sample for periodic extension or the last for symmetric extension, then crop during synthesis. Apply threshold 0.2 only to detail coefficients. Use twelve analyses and thirty-six reconstructions. Check independent matrices, Fraction/Decimal coefficients, perfect reconstruction and squared L2 errors. Require the orthogonal error identity only at length 32; retain level-by-level padding energy at length 17. Limited to Haar, without longer filters or image compression. General symmetric extension is not assumed orthonormal. Shift invariance is not required; shift-dependent differences are retained. Reference type: analytic. Model identifier: discrete-haar-transform. Reference formula: a_{\ell+1,k}=\frac{a_{\ell,2k}+a_{\ell,2k+1}}{\sqrt2},\quad d_{\ell+1,k}=\frac{a_{\ell,2k}-a_{\ell,2k+1}}{\sqrt2};\quad E_{\rm after}=E_{\rm before}+p_\ell^2,\quad \|e\|_2^2=\|\Delta c\|_2^2\ \text{for the square orthogonal case only}. Published parameters: {"analysis_records": 12, "case_id": "haar-mallat-boundary-threshold", "inputs_sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217", "lengths": [17, 32], "levels": 3, "norm_convention": "Unweighted squared sequence L2 norm; odd padding is not assumed orthonormal", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/cases/haar-mallat-boundary-threshold", "member": "inputs.json", "registry_group": "approximation-controls", "sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json"}, "reconstruction_records": 36}.

## Identity and scope

- Card ID: nma-reference-solution-haar-mallat-boundary-threshold
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/109
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Haar多重解像度の境界・シフト・閾値



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
