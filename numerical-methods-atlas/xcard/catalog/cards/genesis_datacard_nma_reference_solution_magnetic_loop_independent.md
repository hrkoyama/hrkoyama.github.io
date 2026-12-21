---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Magnetic loop: pinned independent Athena++ final-field reference\". Periodic[-1,1]x[-.5,.5],rho=p1,Az=.001max(.3-r,0),T1,(Nx,Ny)=(16,8),(32,16),(64,32). Use unchanged official-generator v=(2,1,2), explicitly distinct from old vz0 inputs. Execute the unchanged official generator at pinned commit1395e2f…; qualify Ny64/128 and finest-grid half-CFL sensitivity. Compare final conserved fields only after conservative restriction. Actually executed independent HLLD/PLM/RK2/native-CT finite-grid reference. Reference increment.120074 is47.44% of primary error.253088, not a precision exact-solution bound. Athena intermediate times are not aligned and native-face divergence was not exported; only common-cell divergence uses the same operator. Reference type: numerical-reference. Model identifier: mhd. Reference formula: Az=.001*max(.3-sqrt(x*x+y*y),0); rho=p=1; v=(2,1,2); T=1; Uref_coarse=conservative_block_average(Uref_fine). Published parameters: {\"gamma\": 1.6666666666666667, \"nx_factor\": 2, \"primary_ny\": [8, 16, 32], \"reference_cfl\": [0.3, 0.15], \"reference_commit\": \"1395e2f543f4368d448cb1a2cf92ba1f910e3416\", \"reference_comparison_times\": [1], \"reference_ny\": [64, 128], \"reference_requalification_pde_rerun\": false, \"time\": 1, \"velocity\": [2, 1, 2]}."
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
    "legacy_id": "magnetic-loop-independent",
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
      "en": "Magnetic loop: pinned independent Athena++ final-field reference",
      "ja": "磁場ループ：固定Athena++の独立終端参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution magnetic-loop-independent. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Periodic[-1,1]x[-.5,.5],rho=p1,Az=.001max(.3-r,0),T1,(Nx,Ny)=(16,8),(32,16),(64,32). Use unchanged official-generator v=(2,1,2), explicitly distinct from old vz0 inputs. Execute the unchanged official generator at pinned commit1395e2f…; qualify Ny64/128 and finest-grid half-CFL sensitivity. Compare final conserved fields only after conservative restriction.",
          "ja": "[-1,1]×[-.5,.5]周期、ρ=p=1、Az=.001max(.3−r,0)、T=1、(Nx,Ny)=(16,8),(32,16),(64,32)。変更していない公式生成器と同じv=(2,1,2)で、古いvz=0設定とは区別します。未変更の公式生成器を固定コミット1395e2f…で実行し、Ny64/128と最細格子CFL半減で参照感度を確認します。比較は終端保存場のみで、保守的な粗視化後に評価します。"
        },
        "bounds": [
          [
            -1,
            1
          ],
          [
            -0.5,
            0.5
          ]
        ],
        "citations": [
          {
            "note": "Official archive SHA verified; selected src/pgen/field_loop.cpp and orszag_tang.cpp, PLM/RK2/output configuration and actual conserved tab headers inspected; not a full Athena code audit",
            "role": "Actually inspected independent engine and fixed initial conditions; finite-grid numerical reference only",
            "title": "Athena++ collaboration (2026), Athena++ official field_loop and orszag_tang problem generators, pinned source",
            "url": "https://github.com/PrincetonUniversity/athena/tree/1395e2f543f4368d448cb1a2cf92ba1f910e3416"
          },
          {
            "note": "Author arXiv PDF selected section2.2 equations13–20,3.3.1–3.3.2 and5.1–5.2 inspected; not the full paper or original experiment replication",
            "role": "Primary CT-contact, magnetic-loop and circular-polarization background; selected sections only",
            "title": "Thomas A. Gardiner and James M. Stone (2005), An unsplit Godunov method for ideal MHD via constrained transport",
            "url": "https://arxiv.org/abs/astro-ph/0501557"
          },
          {
            "note": "Bibliographic metadata checked; publisher full text returned403. This addition did not newly audit original equations or experiments",
            "role": "Original HLLD attribution; implementation inherited from previously validated Atlas source",
            "title": "Takahiro Miyoshi and Kanya Kusano (2005), A multi-state HLL approximate Riemann solver for ideal magnetohydrodynamics",
            "url": "https://doi.org/10.1016/j.jcp.2005.02.017"
          }
        ],
        "components": [
          "rho",
          "mx",
          "my",
          "mz",
          "E",
          "Bx",
          "By",
          "Bz"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "Az=.001*max(.3-sqrt(x*x+y*y),0); rho=p=1; v=(2,1,2); T=1; Uref_coarse=conservative_block_average(Uref_fine).",
        "id": "magnetic-loop-independent",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "mhd",
        "parameters": {
          "gamma": 1.6666666666666667,
          "nx_factor": 2,
          "primary_ny": [
            8,
            16,
            32
          ],
          "reference_cfl": [
            0.3,
            0.15
          ],
          "reference_commit": "1395e2f543f4368d448cb1a2cf92ba1f910e3416",
          "reference_comparison_times": [
            1
          ],
          "reference_ny": [
            64,
            128
          ],
          "reference_requalification_pde_rerun": false,
          "time": 1,
          "velocity": [
            2,
            1,
            2
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-mhd-transport/#magnetic-loop-independent",
          "ja": "/numerical-methods-atlas/ja/read/validation-mhd-transport/#magnetic-loop-independent"
        },
        "reference_scope": "Actually executed independent HLLD/PLM/RK2/native-CT finite-grid reference. Reference increment.120074 is47.44% of primary error.253088, not a precision exact-solution bound. Athena intermediate times are not aligned and native-face divergence was not exported; only common-cell divergence uses the same operator.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=ja"
                },
                "id": "magnetic-loop-independent",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "hlld",
                  "muscl",
                  "heun",
                  "ct"
                ],
                "name": {
                  "en": "Magnetic loop: independent 2D reference and refinement",
                  "ja": "磁場ループ：独立2次元参照と細分化"
                },
                "scope": {
                  "en": "Compare genuine 2D magnetic-loop transport with final conserved fields from independent Athena++, qualified in space and time.",
                  "ja": "実際の2次元磁場ループ輸送を、別実装Athena++の空間・時間感度を検査した終端保存場と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/magnetic-loop/?lang=ja"
            },
            "id": "magnetic-loop",
            "image": {
              "caption": {
                "en": "Stored computed fields for magnetic-loop advection.",
                "ja": "保存済み磁場ループ移流の計算場。"
              },
              "height": 896,
              "sha256": "ae99ce992228c257747d74ebbcbea8c1ecf61acf64185bb7fc1718e2857c9655",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/mhd-tests/field-loop.png",
              "width": 1540
            },
            "name": {
              "en": "Magnetic field-loop advection",
              "ja": "磁場ループの移流"
            },
            "note": {
              "en": "Periodic[-1,1]x[-.5,.5],rho=p1,Az=.001max(.3-r,0),T1,(Nx,Ny)=(16,8),(32,16),(64,32). Use unchanged official-generator v=(2,1,2), explicitly distinct from old vz0 inputs.",
              "ja": "[-1,1]×[-.5,.5]周期、ρ=p=1、Az=.001max(.3−r,0)、T=1、(Nx,Ny)=(16,8),(32,16),(64,32)。変更していない公式生成器と同じv=(2,1,2)で、古いvz=0設定とは区別します。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://github.com/PrincetonUniversity/athena/tree/1395e2f543f4368d448cb1a2cf92ba1f910e3416",
          "https://arxiv.org/abs/astro-ph/0501557",
          "https://doi.org/10.1016/j.jcp.2005.02.017"
        ],
        "title": {
          "en": "Magnetic loop: pinned independent Athena++ final-field reference",
          "ja": "磁場ループ：固定Athena++の独立終端参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=en#magnetic-loop-independent-en-measurements",
          "ja": "/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=ja#magnetic-loop-independent-ja-measurements"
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
        "pointer": "/cases/38",
        "record_sha256": "582e2a4f7765dab1bfb222cb95574c1066d6b005e15f3966c56ddb86cec8f019",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-mhd-transport/#magnetic-loop-independent",
      "ja": "/numerical-methods-atlas/ja/read/validation-mhd-transport/#magnetic-loop-independent"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Magnetic loop: pinned independent Athena++ final-field reference\". Periodic[-1,1]x[-.5,.5],rho=p1,Az=.001max(.3-r,0),T1,(Nx,Ny)=(16,8),(32,16),(64,32). Use unchanged official-generator v=(2,1,2), explicitly distinct from old vz0 inputs. Execute the unchanged official generator at pinned commit1395e2f…; qualify Ny64/128 and finest-grid half-CFL sensitivity. Compare final conserved fields only after conservative restriction. Actually executed independent HLLD/PLM/RK2/native-CT finite-grid reference. Reference increment.120074 is47.44% of primary error.253088, not a precision exact-solution bound. Athena intermediate times are not aligned and native-face divergence was not exported; only common-cell divergence uses the same operator. Reference type: numerical-reference. Model identifier: mhd. Reference formula: Az=.001*max(.3-sqrt(x*x+y*y),0); rho=p=1; v=(2,1,2); T=1; Uref_coarse=conservative_block_average(Uref_fine). Published parameters: {\"gamma\": 1.6666666666666667, \"nx_factor\": 2, \"primary_ny\": [8, 16, 32], \"reference_cfl\": [0.3, 0.15], \"reference_commit\": \"1395e2f543f4368d448cb1a2cf92ba1f910e3416\", \"reference_comparison_times\": [1], \"reference_ny\": [64, 128], \"reference_requalification_pde_rerun\": false, \"time\": 1, \"velocity\": [2, 1, 2]}.",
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
      "title": "Magnetic loop: pinned independent Athena++ final-field reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-magnetic-loop-independent"
    },
    "coverage": "Resource metadata for reference-solution magnetic-loop-independent. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_magnetic_loop_independent.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-magnetic-loop-independent-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Magnetic loop: pinned independent Athena++ final-field reference\". Periodic[-1,1]x[-.5,.5],rho=p1,Az=.001max(.3-r,0),T1,(Nx,Ny)=(16,8),(32,16),(64,32). Use unchanged official-generator v=(2,1,2), explicitly distinct from old vz0 inputs. Execute the unchanged official generator at pinned commit1395e2f…; qualify Ny64/128 and finest-grid half-CFL sensitivity. Compare final conserved fields only after conservative restriction. Actually executed independent HLLD/PLM/RK2/native-CT finite-grid reference. Reference increment.120074 is47.44% of primary error.253088, not a precision exact-solution bound. Athena intermediate times are not aligned and native-face divergence was not exported; only common-cell divergence uses the same operator. Reference type: numerical-reference. Model identifier: mhd. Reference formula: Az=.001*max(.3-sqrt(x*x+y*y),0); rho=p=1; v=(2,1,2); T=1; Uref_coarse=conservative_block_average(Uref_fine). Published parameters: {\"gamma\": 1.6666666666666667, \"nx_factor\": 2, \"primary_ny\": [8, 16, 32], \"reference_cfl\": [0.3, 0.15], \"reference_commit\": \"1395e2f543f4368d448cb1a2cf92ba1f910e3416\", \"reference_comparison_times\": [1], \"reference_ny\": [64, 128], \"reference_requalification_pde_rerun\": false, \"time\": 1, \"velocity\": [2, 1, 2]}.",
        "keywords": [
          "reference-solution",
          "magnetic-loop-independent",
          "磁場ループ：固定Athena++の独立終端参照",
          "Magnetic loop: pinned independent Athena++ final-field reference",
          "nma-reference-solution-magnetic-loop-independent"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Magnetic loop: pinned independent Athena++ final-field reference",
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
  "id": "nma-reference-solution-magnetic-loop-independent",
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
    "magnetic-loop-independent",
    "磁場ループ：固定Athena++の独立終端参照",
    "Magnetic loop: pinned independent Athena++ final-field reference",
    "nma-reference-solution-magnetic-loop-independent"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Magnetic loop: pinned independent Athena++ final-field reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-magnetic-loop-independent",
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

# Magnetic loop: pinned independent Athena++ final-field reference

NaN metadata entry for the reference solution "Magnetic loop: pinned independent Athena++ final-field reference". Periodic[-1,1]x[-.5,.5],rho=p1,Az=.001max(.3-r,0),T1,(Nx,Ny)=(16,8),(32,16),(64,32). Use unchanged official-generator v=(2,1,2), explicitly distinct from old vz0 inputs. Execute the unchanged official generator at pinned commit1395e2f…; qualify Ny64/128 and finest-grid half-CFL sensitivity. Compare final conserved fields only after conservative restriction. Actually executed independent HLLD/PLM/RK2/native-CT finite-grid reference. Reference increment.120074 is47.44% of primary error.253088, not a precision exact-solution bound. Athena intermediate times are not aligned and native-face divergence was not exported; only common-cell divergence uses the same operator. Reference type: numerical-reference. Model identifier: mhd. Reference formula: Az=.001*max(.3-sqrt(x*x+y*y),0); rho=p=1; v=(2,1,2); T=1; Uref_coarse=conservative_block_average(Uref_fine). Published parameters: {"gamma": 1.6666666666666667, "nx_factor": 2, "primary_ny": [8, 16, 32], "reference_cfl": [0.3, 0.15], "reference_commit": "1395e2f543f4368d448cb1a2cf92ba1f910e3416", "reference_comparison_times": [1], "reference_ny": [64, 128], "reference_requalification_pde_rerun": false, "time": 1, "velocity": [2, 1, 2]}.

## Identity and scope

- Card ID: nma-reference-solution-magnetic-loop-independent
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/38
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

磁場ループ：固定Athena++の独立終端参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
