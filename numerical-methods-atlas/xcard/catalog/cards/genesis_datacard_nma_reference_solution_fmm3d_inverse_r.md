---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Actual3D1/r FMM: multilevel translations, force and ownership\". Isolated-Gm/r,G1,64equal masses,p3/5/7. Main levels forced; adaptive case alone usescapacity8/maxdepth3. Independent unordered Cartesian direct sum plus exact finite6-source probes; genuine3D unsoftened kernel, not a continuum sphere or externalFMM run. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: numerical-reference. Model identifier: particle-gravity. Reference formula: Phi_i=-sum_{j!=i}G*m_j/r_ij; a_i=-sum_{j!=i}G*m_j*(x_i-x_j)/r_ij^3; finite6axis source Phi(0)=-1/a. Published parameters: {\"G\": 1, \"boundary\": \"isolated\", \"chebyshev_nodes_per_axis\": [3, 5, 7], \"forced_leaf_levels\": [2, 3], \"masses\": \"1/64\", \"softening\": 0, \"sources\": 64}."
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
    "legacy_id": "fmm3d-inverse-r",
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
      "en": "Actual3D1/r FMM: multilevel translations, force and ownership",
      "ja": "真3D 1/r FMM：多段変換・力・適応所有権"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution fmm3d-inverse-r. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Isolated-Gm/r,G1,64equal masses,p3/5/7. Main levels forced; adaptive case alone usescapacity8/maxdepth3.",
          "ja": "孤立重力-Gm/r、G1、64等質量、p3/5/7。主木は深さ強制、適応木のみcapacity8/maxdepth3。 有限6点閉形式、独立Cartesian直接和、次数/実深さ、混合深さ・cap粒子保持、剛体変換を別確認。 小Nの非圧縮教材。p^6 M2Lコストを保存し、SVD圧縮・球調和・Nスケーリング・運動量厳密保存は主張しません。 有限6点閉形式は独立directの資格確認で、FMM本体のgolden-target実行ではありません。"
        },
        "bounds": [
          [
            -1,
            1
          ],
          [
            -1,
            1
          ],
          [
            -1,
            1
          ]
        ],
        "citations": [
          {
            "note": "Tensor interpolation Eq7 and multilevel stages sections2–3 inspected, printed8715–8717; compression is separate. Original uncompressed educational implementation here, no timing reproduction.",
            "role": "reference-formula-or-scoped-context",
            "title": "The black-box fast multipole method",
            "url": "https://mc.stanford.edu/cgi-bin/images/f/fa/Darve_bbfmm_2009.pdf"
          },
          {
            "note": "Official potential+1/(4pi r), gradient and source-self convention inspected. Our gravitational kernel is-1/r; FMM3D is not installed or run.",
            "role": "reference-formula-or-scoped-context",
            "title": "FMM3D mathematical definitions",
            "url": "https://fmm3d.readthedocs.io/en/latest/math.html"
          }
        ],
        "components": [
          "potential",
          "ax",
          "ay",
          "az"
        ],
        "dimension": 3,
        "field_type": "system",
        "formula": "Phi_i=-sum_{j!=i}G*m_j/r_ij; a_i=-sum_{j!=i}G*m_j*(x_i-x_j)/r_ij^3; finite6axis source Phi(0)=-1/a.",
        "id": "fmm3d-inverse-r",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "particle-gravity",
        "parameters": {
          "G": 1,
          "boundary": "isolated",
          "chebyshev_nodes_per_axis": [
            3,
            5,
            7
          ],
          "forced_leaf_levels": [
            2,
            3
          ],
          "masses": "1/64",
          "softening": 0,
          "sources": 64
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-fmm3d/#fmm3d-inverse-r",
          "ja": "/numerical-methods-atlas/ja/read/validation-fmm3d/#fmm3d-inverse-r"
        },
        "reference_scope": "Independent unordered Cartesian direct sum plus exact finite6-source probes; genuine3D unsoftened kernel, not a continuum sphere or externalFMM run. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fmm3d-inverse-r/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fmm3d-inverse-r/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/fmm3d/atlas-fmm3d-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm3d-inverse-r/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm3d-inverse-r/?lang=ja"
                },
                "id": "fmm3d-inverse-r",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/fmm3d/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "fmm"
                ],
                "name": {
                  "en": "Actual3D1/r FMM: multilevel translations, force and ownership",
                  "ja": "真3D 1/r FMM：多段変換・力・適応所有権"
                },
                "scope": {
                  "en": "Run uncompressed Chebyshev FMM at actual leaf levels2/3 and a separate adaptive configuration; compare independent direct potentials and accelerations.",
                  "ja": "非圧縮Chebyshev FMMを真の葉レベル2/3と別の適応配置で実行し、独立直接和のポテンシャル・加速度と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/fmm3d/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fmm3d-inverse-r/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fmm3d-inverse-r/?lang=ja"
            },
            "id": "fmm3d-inverse-r",
            "image": {
              "caption": {
                "en": "Validation figure from actual saved fixed-input calculation arrays.",
                "ja": "固定入力を実際に計算した保存配列からの検証図。"
              },
              "height": 592,
              "sha256": "7bd81db0f5de4b811f26cf8e45a13864842509d2d6c9ec57325572b1bb0e43a2",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/fmm3d/results/fmm3d-inverse-r-preview.png",
              "width": 920
            },
            "name": {
              "en": "Actual3D1/r FMM: multilevel translations, force and ownership",
              "ja": "真3D 1/r FMM：多段変換・力・適応所有権"
            },
            "note": {
              "en": "Small-N uncompressed teaching example; reportp^6M2L cost. No SVD/spherical-harmonic/scaling or exact momentum-conservation claim. The finite6source exact probe qualifies the direct reference, not a production-FMM golden-target run.",
              "ja": "小Nの非圧縮教材。p^6 M2Lコストを保存し、SVD圧縮・球調和・Nスケーリング・運動量厳密保存は主張しません。 有限6点閉形式は独立directの資格確認で、FMM本体のgolden-target実行ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://mc.stanford.edu/cgi-bin/images/f/fa/Darve_bbfmm_2009.pdf",
          "https://fmm3d.readthedocs.io/en/latest/math.html"
        ],
        "title": {
          "en": "Actual3D1/r FMM: multilevel translations, force and ownership",
          "ja": "真3D 1/r FMM：多段変換・力・適応所有権"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/fmm3d-inverse-r/?lang=en#fmm3d-inverse-r-en-measurements",
          "ja": "/numerical-methods-atlas/validation/fmm3d-inverse-r/?lang=ja#fmm3d-inverse-r-ja-measurements"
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
        "pointer": "/cases/51",
        "record_sha256": "c69748264768a36ef8d8e106b2011d21b5fb315a618e8999d144a7915ffe3c8d",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-fmm3d/#fmm3d-inverse-r",
      "ja": "/numerical-methods-atlas/ja/read/validation-fmm3d/#fmm3d-inverse-r"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Actual3D1/r FMM: multilevel translations, force and ownership\". Isolated-Gm/r,G1,64equal masses,p3/5/7. Main levels forced; adaptive case alone usescapacity8/maxdepth3. Independent unordered Cartesian direct sum plus exact finite6-source probes; genuine3D unsoftened kernel, not a continuum sphere or externalFMM run. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: numerical-reference. Model identifier: particle-gravity. Reference formula: Phi_i=-sum_{j!=i}G*m_j/r_ij; a_i=-sum_{j!=i}G*m_j*(x_i-x_j)/r_ij^3; finite6axis source Phi(0)=-1/a. Published parameters: {\"G\": 1, \"boundary\": \"isolated\", \"chebyshev_nodes_per_axis\": [3, 5, 7], \"forced_leaf_levels\": [2, 3], \"masses\": \"1/64\", \"softening\": 0, \"sources\": 64}.",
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
      "title": "Actual3D1/r FMM: multilevel translations, force and ownership",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-fmm3d-inverse-r"
    },
    "coverage": "Resource metadata for reference-solution fmm3d-inverse-r. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_fmm3d_inverse_r.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-fmm3d-inverse-r-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Actual3D1/r FMM: multilevel translations, force and ownership\". Isolated-Gm/r,G1,64equal masses,p3/5/7. Main levels forced; adaptive case alone usescapacity8/maxdepth3. Independent unordered Cartesian direct sum plus exact finite6-source probes; genuine3D unsoftened kernel, not a continuum sphere or externalFMM run. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: numerical-reference. Model identifier: particle-gravity. Reference formula: Phi_i=-sum_{j!=i}G*m_j/r_ij; a_i=-sum_{j!=i}G*m_j*(x_i-x_j)/r_ij^3; finite6axis source Phi(0)=-1/a. Published parameters: {\"G\": 1, \"boundary\": \"isolated\", \"chebyshev_nodes_per_axis\": [3, 5, 7], \"forced_leaf_levels\": [2, 3], \"masses\": \"1/64\", \"softening\": 0, \"sources\": 64}.",
        "keywords": [
          "reference-solution",
          "fmm3d-inverse-r",
          "真3D 1/r FMM：多段変換・力・適応所有権",
          "Actual3D1/r FMM: multilevel translations, force and ownership",
          "nma-reference-solution-fmm3d-inverse-r"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Actual3D1/r FMM: multilevel translations, force and ownership",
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
  "id": "nma-reference-solution-fmm3d-inverse-r",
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
    "fmm3d-inverse-r",
    "真3D 1/r FMM：多段変換・力・適応所有権",
    "Actual3D1/r FMM: multilevel translations, force and ownership",
    "nma-reference-solution-fmm3d-inverse-r"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Actual3D1/r FMM: multilevel translations, force and ownership",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-fmm3d-inverse-r",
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

# Actual3D1/r FMM: multilevel translations, force and ownership

NaN metadata entry for the reference solution "Actual3D1/r FMM: multilevel translations, force and ownership". Isolated-Gm/r,G1,64equal masses,p3/5/7. Main levels forced; adaptive case alone usescapacity8/maxdepth3. Independent unordered Cartesian direct sum plus exact finite6-source probes; genuine3D unsoftened kernel, not a continuum sphere or externalFMM run. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: numerical-reference. Model identifier: particle-gravity. Reference formula: Phi_i=-sum_{j!=i}G*m_j/r_ij; a_i=-sum_{j!=i}G*m_j*(x_i-x_j)/r_ij^3; finite6axis source Phi(0)=-1/a. Published parameters: {"G": 1, "boundary": "isolated", "chebyshev_nodes_per_axis": [3, 5, 7], "forced_leaf_levels": [2, 3], "masses": "1/64", "softening": 0, "sources": 64}.

## Identity and scope

- Card ID: nma-reference-solution-fmm3d-inverse-r
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/51
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

真3D 1/r FMM：多段変換・力・適応所有権



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
