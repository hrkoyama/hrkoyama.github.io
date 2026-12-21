---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Late Orszag-Tang: independent finite-grid density/pressure reference\". gamma5/3,periodic[-.5,.5]²,rho25/(36pi),p5/(12pi),vx=sin2piy,vy=-sin2pix,Az=(cos4pix-2cos2piy)/(4pi sqrt4pi),16/32/64² cells. This does not reproduce the original incompressible viscous/resistive model. Run official Athena++ at128²/256² and finest-grid half CFL to T.2. Conservatively restrict final conserved variables before computing pressure; pressure is not averaged separately. Executed independent MHD-engine finite-grid reference, distinct from the1979 incompressible viscous/resistive model and an exact solution. Reference increments are30.81%/29.83% of primary density/pressure error. Contrast7.14315 diagnoses late compression, not mathematical shock formation. Reference native-face divergence was not measured. Reference type: numerical-reference. Model identifier: mhd. Reference formula: rho0=25/(36*pi); p0=5/(12*pi); v=(sin(2*pi*y),-sin(2*pi*x),0); Az=(cos(4*pi*x)-2*cos(2*pi*y))/(4*pi*sqrt(4*pi)); T=.2. Published parameters: {\"gamma\": 1.6666666666666667, \"primary_grids\": [16, 32, 64], \"reference_cfl\": [0.3, 0.15], \"reference_commit\": \"1395e2f543f4368d448cb1a2cf92ba1f910e3416\", \"reference_comparison_times\": [0.2], \"reference_grids\": [128, 256], \"time\": 0.2}."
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
    "legacy_id": "postshock-orszag-tang",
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
      "en": "Late Orszag-Tang: independent finite-grid density/pressure reference",
      "ja": "後期Orszag–Tang：独立有限格子の密度・圧力参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution postshock-orszag-tang. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "gamma5/3,periodic[-.5,.5]²,rho25/(36pi),p5/(12pi),vx=sin2piy,vy=-sin2pix,Az=(cos4pix-2cos2piy)/(4pi sqrt4pi),16/32/64² cells. This does not reproduce the original incompressible viscous/resistive model. Run official Athena++ at128²/256² and finest-grid half CFL to T.2. Conservatively restrict final conserved variables before computing pressure; pressure is not averaged separately.",
          "ja": "γ=5/3、[-.5,.5]²周期、ρ=25/(36π)、p=5/(12π)、vx=sin2πy、vy=−sin2πx、Az=(cos4πx−2cos2πy)/(4π√(4π))、16/32/64²セル。原著の非圧縮・粘性抵抗モデルの再現ではありません。公式Athena++を128²/256²と最細CFL半減でT=.2まで進めます。終端保存変数を保守的に粗視化し、その後で圧力を計算します。参照圧力の平均を先に作る規約ではありません。"
        },
        "bounds": [
          [
            -0.5,
            0.5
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
          },
          {
            "note": "Original publisher abstract/bibliography inspected only; original incompressible viscous/resistive setup differs from the official compressible ideal-MHD generator used here",
            "role": "Historical attribution, not a reference table for this compressible ideal-MHD calculation",
            "title": "Steven A. Orszag and Ching-Mao Tang (1979), Small-scale structure of two-dimensional magnetohydrodynamic turbulence",
            "url": "https://doi.org/10.1017/S002211207900210X"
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
        "formula": "rho0=25/(36*pi); p0=5/(12*pi); v=(sin(2*pi*y),-sin(2*pi*x),0); Az=(cos(4*pi*x)-2*cos(2*pi*y))/(4*pi*sqrt(4*pi)); T=.2.",
        "id": "postshock-orszag-tang",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "mhd",
        "parameters": {
          "gamma": 1.6666666666666667,
          "primary_grids": [
            16,
            32,
            64
          ],
          "reference_cfl": [
            0.3,
            0.15
          ],
          "reference_commit": "1395e2f543f4368d448cb1a2cf92ba1f910e3416",
          "reference_comparison_times": [
            0.2
          ],
          "reference_grids": [
            128,
            256
          ],
          "time": 0.2
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-mhd-transport/#postshock-orszag-tang",
          "ja": "/numerical-methods-atlas/ja/read/validation-mhd-transport/#postshock-orszag-tang"
        },
        "reference_scope": "Executed independent MHD-engine finite-grid reference, distinct from the1979 incompressible viscous/resistive model and an exact solution. Reference increments are30.81%/29.83% of primary density/pressure error. Contrast7.14315 diagnoses late compression, not mathematical shock formation. Reference native-face divergence was not measured.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/atlas-mhd-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=ja"
                },
                "id": "ct-glm-independent",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "ct",
                  "glm"
                ],
                "name": {
                  "en": "Orszag–Tang: CT, GLM and independent Athena++",
                  "ja": "Orszag–Tang：CT・GLMと独立Athena++比較"
                },
                "scope": {
                  "en": "Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++.",
                  "ja": "同じ周期Orszag–Tang初期値で、CTとGLMの密度・磁場、保存量、div Bを測り、別に実行したAthena++と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/atlas-mhd-convergence-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=ja"
                },
                "id": "ct-glm-ot-convergence",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "ct",
                  "glm"
                ],
                "name": {
                  "en": "Orszag–Tang: matched CT/GLM and converged independent references",
                  "ja": "Orszag–Tang：条件を揃えたCT・GLMと独立参照の収束"
                },
                "scope": {
                  "en": "Run CT/GLM with the same OT initial cell averages and dt sequence, comparing with separately executed Athena++ references whose mesh/time sensitivities are separated.",
                  "ja": "同じOT初期セル平均と同じdt列でCT/GLMを計算し、別に実行したAthena++の格子・時間感度を分離した参照と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=ja"
                },
                "id": "postshock-orszag-tang",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "hlld",
                  "muscl",
                  "heun",
                  "ct"
                ],
                "name": {
                  "en": "Late Orszag-Tang: independent reference and compression structure",
                  "ja": "後期Orszag–Tang：独立参照と圧縮構造"
                },
                "scope": {
                  "en": "Evolve compressible ideal-MHD Orszag-Tang to T.2 and check density/pressure in interacting compression/shock structure against an independent finite-grid reference.",
                  "ja": "圧縮性理想MHDのOrszag–TangをT=.2まで進め、相互作用する圧縮・衝撃波構造の密度と圧力を独立有限格子参照で検査します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/orszag-tang/?lang=ja"
            },
            "id": "orszag-tang",
            "image": {
              "caption": {
                "en": "Stored CT frame representing the merged CT/GLM problem.",
                "ja": "CT・GLMを統合した1問題のうち、CTの保存フレームを代表表示。"
              },
              "height": 640,
              "sha256": "38c260ae5d3a5031e733b365eb00c6ea04c9182a059a317bd1735e0c3dc0e6af",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/movies/orszag-tang-ct/frame-080.webp",
              "width": 960
            },
            "name": {
              "en": "Orszag–Tang vortex (CT/GLM/error variants merged)",
              "ja": "Orszag–Tang渦（CT・GLM・発散誤差摂動を統合）"
            },
            "note": {
              "en": "gamma5/3,periodic[-.5,.5]²,rho25/(36pi),p5/(12pi),vx=sin2piy,vy=-sin2pix,Az=(cos4pix-2cos2piy)/(4pi sqrt4pi),16/32/64² cells. This does not reproduce the original incompressible viscous/resistive model.",
              "ja": "γ=5/3、[-.5,.5]²周期、ρ=25/(36π)、p=5/(12π)、vx=sin2πy、vy=−sin2πx、Az=(cos4πx−2cos2πy)/(4π√(4π))、16/32/64²セル。原著の非圧縮・粘性抵抗モデルの再現ではありません。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://github.com/PrincetonUniversity/athena/tree/1395e2f543f4368d448cb1a2cf92ba1f910e3416",
          "https://arxiv.org/abs/astro-ph/0501557",
          "https://doi.org/10.1016/j.jcp.2005.02.017",
          "https://doi.org/10.1017/S002211207900210X"
        ],
        "title": {
          "en": "Late Orszag-Tang: independent finite-grid density/pressure reference",
          "ja": "後期Orszag–Tang：独立有限格子の密度・圧力参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=en#postshock-orszag-tang-en-measurements",
          "ja": "/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=ja#postshock-orszag-tang-ja-measurements"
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
        "pointer": "/cases/39",
        "record_sha256": "6d7272d712068c414b98b397ad581d9c70e1ab3efc1d80c0b1ca05be1f8272b0",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-mhd-transport/#postshock-orszag-tang",
      "ja": "/numerical-methods-atlas/ja/read/validation-mhd-transport/#postshock-orszag-tang"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Late Orszag-Tang: independent finite-grid density/pressure reference\". gamma5/3,periodic[-.5,.5]²,rho25/(36pi),p5/(12pi),vx=sin2piy,vy=-sin2pix,Az=(cos4pix-2cos2piy)/(4pi sqrt4pi),16/32/64² cells. This does not reproduce the original incompressible viscous/resistive model. Run official Athena++ at128²/256² and finest-grid half CFL to T.2. Conservatively restrict final conserved variables before computing pressure; pressure is not averaged separately. Executed independent MHD-engine finite-grid reference, distinct from the1979 incompressible viscous/resistive model and an exact solution. Reference increments are30.81%/29.83% of primary density/pressure error. Contrast7.14315 diagnoses late compression, not mathematical shock formation. Reference native-face divergence was not measured. Reference type: numerical-reference. Model identifier: mhd. Reference formula: rho0=25/(36*pi); p0=5/(12*pi); v=(sin(2*pi*y),-sin(2*pi*x),0); Az=(cos(4*pi*x)-2*cos(2*pi*y))/(4*pi*sqrt(4*pi)); T=.2. Published parameters: {\"gamma\": 1.6666666666666667, \"primary_grids\": [16, 32, 64], \"reference_cfl\": [0.3, 0.15], \"reference_commit\": \"1395e2f543f4368d448cb1a2cf92ba1f910e3416\", \"reference_comparison_times\": [0.2], \"reference_grids\": [128, 256], \"time\": 0.2}.",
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
      "title": "Late Orszag-Tang: independent finite-grid density/pressure reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-postshock-orszag-tang"
    },
    "coverage": "Resource metadata for reference-solution postshock-orszag-tang. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_postshock_orszag_tang.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-postshock-orszag-tang-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Late Orszag-Tang: independent finite-grid density/pressure reference\". gamma5/3,periodic[-.5,.5]²,rho25/(36pi),p5/(12pi),vx=sin2piy,vy=-sin2pix,Az=(cos4pix-2cos2piy)/(4pi sqrt4pi),16/32/64² cells. This does not reproduce the original incompressible viscous/resistive model. Run official Athena++ at128²/256² and finest-grid half CFL to T.2. Conservatively restrict final conserved variables before computing pressure; pressure is not averaged separately. Executed independent MHD-engine finite-grid reference, distinct from the1979 incompressible viscous/resistive model and an exact solution. Reference increments are30.81%/29.83% of primary density/pressure error. Contrast7.14315 diagnoses late compression, not mathematical shock formation. Reference native-face divergence was not measured. Reference type: numerical-reference. Model identifier: mhd. Reference formula: rho0=25/(36*pi); p0=5/(12*pi); v=(sin(2*pi*y),-sin(2*pi*x),0); Az=(cos(4*pi*x)-2*cos(2*pi*y))/(4*pi*sqrt(4*pi)); T=.2. Published parameters: {\"gamma\": 1.6666666666666667, \"primary_grids\": [16, 32, 64], \"reference_cfl\": [0.3, 0.15], \"reference_commit\": \"1395e2f543f4368d448cb1a2cf92ba1f910e3416\", \"reference_comparison_times\": [0.2], \"reference_grids\": [128, 256], \"time\": 0.2}.",
        "keywords": [
          "reference-solution",
          "postshock-orszag-tang",
          "後期Orszag–Tang：独立有限格子の密度・圧力参照",
          "Late Orszag-Tang: independent finite-grid density/pressure reference",
          "nma-reference-solution-postshock-orszag-tang"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Late Orszag-Tang: independent finite-grid density/pressure reference",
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
  "id": "nma-reference-solution-postshock-orszag-tang",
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
    "postshock-orszag-tang",
    "後期Orszag–Tang：独立有限格子の密度・圧力参照",
    "Late Orszag-Tang: independent finite-grid density/pressure reference",
    "nma-reference-solution-postshock-orszag-tang"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Late Orszag-Tang: independent finite-grid density/pressure reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-postshock-orszag-tang",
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

# Late Orszag-Tang: independent finite-grid density/pressure reference

NaN metadata entry for the reference solution "Late Orszag-Tang: independent finite-grid density/pressure reference". gamma5/3,periodic[-.5,.5]²,rho25/(36pi),p5/(12pi),vx=sin2piy,vy=-sin2pix,Az=(cos4pix-2cos2piy)/(4pi sqrt4pi),16/32/64² cells. This does not reproduce the original incompressible viscous/resistive model. Run official Athena++ at128²/256² and finest-grid half CFL to T.2. Conservatively restrict final conserved variables before computing pressure; pressure is not averaged separately. Executed independent MHD-engine finite-grid reference, distinct from the1979 incompressible viscous/resistive model and an exact solution. Reference increments are30.81%/29.83% of primary density/pressure error. Contrast7.14315 diagnoses late compression, not mathematical shock formation. Reference native-face divergence was not measured. Reference type: numerical-reference. Model identifier: mhd. Reference formula: rho0=25/(36*pi); p0=5/(12*pi); v=(sin(2*pi*y),-sin(2*pi*x),0); Az=(cos(4*pi*x)-2*cos(2*pi*y))/(4*pi*sqrt(4*pi)); T=.2. Published parameters: {"gamma": 1.6666666666666667, "primary_grids": [16, 32, 64], "reference_cfl": [0.3, 0.15], "reference_commit": "1395e2f543f4368d448cb1a2cf92ba1f910e3416", "reference_comparison_times": [0.2], "reference_grids": [128, 256], "time": 0.2}.

## Identity and scope

- Card ID: nma-reference-solution-postshock-orszag-tang
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/39
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

後期Orszag–Tang：独立有限格子の密度・圧力参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
