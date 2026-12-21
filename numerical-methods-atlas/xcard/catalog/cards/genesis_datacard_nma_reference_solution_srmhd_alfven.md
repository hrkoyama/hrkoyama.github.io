---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"SRMHD circular wave: finite-amplitude exact family and independent tensor integration\". Flat spacetime,c=4pi=1,gamma4/3,rho=p=Bx=eta1, exact-family vx0. Rescale the original2pi period to a unit domain;64/128/256 cells,periodic,t=1/vA. Normal Bx is fixed in1D. Use the closed nonlinear Alfven-speed formula. Independently form conserved quantities/fluxes from point primitives through the stress tensor; qualify Gauss integration and complex-step PDE residuals. Rescale the original2pi period to the unit interval. Reference the finite-amplitude exact family checked in selected original sections, evolved with an independent lower-order HLL/MUSCL scheme. This does not reproduce ECHO or its error tables. Constant-Bx1D and its x-t picture do not validate multidimensional divergence control,generic RMHD shocks or GR. Reference type: analytic. Model identifier: srmhd. Reference formula: K=rho*h+B0^2*(1+eta^2); vA^2=2*B0^2/(K+sqrt(K^2-4*eta^2*B0^4)); (By,Bz)=eta*B0*(cos(2*pi*(x-vA*t)),sin(2*pi*(x-vA*t))); (vy,vz)=-vA*(By,Bz)/B0. Published parameters: {\"Bx\": 1, \"eta\": 1, \"gamma\": 1.3333333333333333, \"grids\": [64, 128, 256], \"normal_B_fixed_in_1D\": true, \"periods\": 1, \"pressure\": 1, \"rho\": 1, \"spatial_dimension\": 1, \"time\": \"1/vA\"}."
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
    "legacy_id": "srmhd-alfven",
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
      "en": "SRMHD circular wave: finite-amplitude exact family and independent tensor integration",
      "ja": "SRMHD円偏波：有限振幅厳密族と独立テンソル積分"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution srmhd-alfven. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Flat spacetime,c=4pi=1,gamma4/3,rho=p=Bx=eta1, exact-family vx0. Rescale the original2pi period to a unit domain;64/128/256 cells,periodic,t=1/vA. Normal Bx is fixed in1D. Use the closed nonlinear Alfven-speed formula. Independently form conserved quantities/fluxes from point primitives through the stress tensor; qualify Gauss integration and complex-step PDE residuals. Rescale the original2pi period to the unit interval.",
          "ja": "平坦時空、c=4π=1、γ=4/3、ρ=p=Bx=η=1、vx=0の厳密族。原著2π周期を単位区間へ写し、64/128/256セル、周期境界、t=1/vA。Bxは1次元で固定します。非線形Alfvén速度の閉じた式を使い、点の原始変数から独立なストレステンソルで保存量と流束を作り、Gauss積分と複素段階PDE残差で確認します。原著の2π周期を単位区間へ移しています。"
        },
        "bounds": [
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "note": "University-hosted original journal PDF section4.1 equations82–85 read; original arxiv preprint pages9–10 rendered and visually inspected, including normalization and period. Publisher PDF403. No whole-paper or ECHO-algorithm reproduction claim.",
            "role": "selected-primary-reference-context",
            "title": "L. Del Zanna, O. Zanotti, N. Bucciantini and P. Londrillo (2007), ECHO: a Eulerian Conservative High Order scheme for general relativistic magnetohydrodynamics and magnetodynamics",
            "url": "https://arxiv.org/abs/0704.3206"
          },
          {
            "note": "Official article sections3.1–3.2, tensor49–51 and recovery68–69 actually read. Flat-spacetime use only; no whole-review or complete-GRMHD implementation audit.",
            "role": "selected-primary-reference-context",
            "title": "José A. Font (2008), Numerical Hydrodynamics and Magnetohydrodynamics in General Relativity",
            "url": "https://link.springer.com/article/10.12942/lrr-2008-7"
          }
        ],
        "components": [
          "D",
          "Sx",
          "Sy",
          "Sz",
          "E",
          "By",
          "Bz"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "K=rho*h+B0^2*(1+eta^2); vA^2=2*B0^2/(K+sqrt(K^2-4*eta^2*B0^4)); (By,Bz)=eta*B0*(cos(2*pi*(x-vA*t)),sin(2*pi*(x-vA*t))); (vy,vz)=-vA*(By,Bz)/B0.",
        "id": "srmhd-alfven",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "srmhd",
        "parameters": {
          "Bx": 1,
          "eta": 1,
          "gamma": 1.3333333333333333,
          "grids": [
            64,
            128,
            256
          ],
          "normal_B_fixed_in_1D": true,
          "periods": 1,
          "pressure": 1,
          "rho": 1,
          "spatial_dimension": 1,
          "time": "1/vA"
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-relativistic/#srmhd-alfven",
          "ja": "/numerical-methods-atlas/ja/read/validation-relativistic/#srmhd-alfven"
        },
        "reference_scope": "Reference the finite-amplitude exact family checked in selected original sections, evolved with an independent lower-order HLL/MUSCL scheme. This does not reproduce ECHO or its error tables. Constant-Bx1D and its x-t picture do not validate multidimensional divergence control,generic RMHD shocks or GR.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srmhd-alfven/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srmhd-alfven/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srmhd-alfven/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srmhd-alfven/?lang=ja"
                },
                "id": "srmhd-alfven",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "hll",
                  "muscl",
                  "minmod",
                  "ssprk33"
                ],
                "name": {
                  "en": "SRMHD finite-amplitude circularly polarized Alfvén wave",
                  "ja": "SRMHDの有限振幅円偏極Alfvén波"
                },
                "scope": {
                  "en": "Evolve a nonlinear finite-amplitude wave for one period with full SRMHD magnetic stress and induction; check exact cell means,phase,amplitude and refinement.",
                  "ja": "完全な磁気応力と誘導を含むSRMHDで非線形有限振幅波を1周期進め、厳密セル平均、位相、振幅と細分化を検査します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srmhd-alfven/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srmhd-alfven/?lang=ja"
            },
            "id": "srmhd-alfven",
            "image": {
              "caption": {
                "en": "Actual finest-grid transverse By in1D x–t from five stored times; the solver includes full magnetic coupling.",
                "ja": "最細格子の実際の横磁場Byの1D x–t図。5保存時刻を使い、計算は完全な磁気結合を含みます。"
              },
              "height": 761,
              "sha256": "23a1cf1258b81f383dd59132738d6f7cc1d37284752f3b4678ef3251c5d3f7a7",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven-preview.png",
              "width": 1270
            },
            "name": {
              "en": "SRMHD finite-amplitude circularly polarized Alfvén wave",
              "ja": "SRMHDの有限振幅円偏極Alfvén波"
            },
            "note": {
              "en": "Use the original exact family with an independent lower-order operator; no ECHO-algorithm or error-table reproduction. Generic RMHD shocks,extreme magnetization/Lorentz factors,GR,resistive MHD and multidimensional divergence control are outside scope. Figures show actual1D x–t fields.",
              "ja": "原著の厳密解族を独立な低次法で計算し、ECHO法や原著誤差表は再現しません。一般RMHD衝撃波、極端な磁化・Lorentz因子、GR、抵抗MHD、多次元磁場発散制御は対象外。図は実際の1D時空間場です。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/abs/0704.3206",
          "https://link.springer.com/article/10.12942/lrr-2008-7"
        ],
        "title": {
          "en": "SRMHD circular wave: finite-amplitude exact family and independent tensor integration",
          "ja": "SRMHD円偏波：有限振幅厳密族と独立テンソル積分"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/srmhd-alfven/?lang=en#srmhd-alfven-en-measurements",
          "ja": "/numerical-methods-atlas/validation/srmhd-alfven/?lang=ja#srmhd-alfven-ja-measurements"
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
        "pointer": "/cases/47",
        "record_sha256": "6996dfe25c489b8d48316c9fa8f2341709d46d850f5df8726a5aa484ed101fac",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-relativistic/#srmhd-alfven",
      "ja": "/numerical-methods-atlas/ja/read/validation-relativistic/#srmhd-alfven"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"SRMHD circular wave: finite-amplitude exact family and independent tensor integration\". Flat spacetime,c=4pi=1,gamma4/3,rho=p=Bx=eta1, exact-family vx0. Rescale the original2pi period to a unit domain;64/128/256 cells,periodic,t=1/vA. Normal Bx is fixed in1D. Use the closed nonlinear Alfven-speed formula. Independently form conserved quantities/fluxes from point primitives through the stress tensor; qualify Gauss integration and complex-step PDE residuals. Rescale the original2pi period to the unit interval. Reference the finite-amplitude exact family checked in selected original sections, evolved with an independent lower-order HLL/MUSCL scheme. This does not reproduce ECHO or its error tables. Constant-Bx1D and its x-t picture do not validate multidimensional divergence control,generic RMHD shocks or GR. Reference type: analytic. Model identifier: srmhd. Reference formula: K=rho*h+B0^2*(1+eta^2); vA^2=2*B0^2/(K+sqrt(K^2-4*eta^2*B0^4)); (By,Bz)=eta*B0*(cos(2*pi*(x-vA*t)),sin(2*pi*(x-vA*t))); (vy,vz)=-vA*(By,Bz)/B0. Published parameters: {\"Bx\": 1, \"eta\": 1, \"gamma\": 1.3333333333333333, \"grids\": [64, 128, 256], \"normal_B_fixed_in_1D\": true, \"periods\": 1, \"pressure\": 1, \"rho\": 1, \"spatial_dimension\": 1, \"time\": \"1/vA\"}.",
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
      "title": "SRMHD circular wave: finite-amplitude exact family and independent tensor integration",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-srmhd-alfven"
    },
    "coverage": "Resource metadata for reference-solution srmhd-alfven. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_srmhd_alfven.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-srmhd-alfven-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"SRMHD circular wave: finite-amplitude exact family and independent tensor integration\". Flat spacetime,c=4pi=1,gamma4/3,rho=p=Bx=eta1, exact-family vx0. Rescale the original2pi period to a unit domain;64/128/256 cells,periodic,t=1/vA. Normal Bx is fixed in1D. Use the closed nonlinear Alfven-speed formula. Independently form conserved quantities/fluxes from point primitives through the stress tensor; qualify Gauss integration and complex-step PDE residuals. Rescale the original2pi period to the unit interval. Reference the finite-amplitude exact family checked in selected original sections, evolved with an independent lower-order HLL/MUSCL scheme. This does not reproduce ECHO or its error tables. Constant-Bx1D and its x-t picture do not validate multidimensional divergence control,generic RMHD shocks or GR. Reference type: analytic. Model identifier: srmhd. Reference formula: K=rho*h+B0^2*(1+eta^2); vA^2=2*B0^2/(K+sqrt(K^2-4*eta^2*B0^4)); (By,Bz)=eta*B0*(cos(2*pi*(x-vA*t)),sin(2*pi*(x-vA*t))); (vy,vz)=-vA*(By,Bz)/B0. Published parameters: {\"Bx\": 1, \"eta\": 1, \"gamma\": 1.3333333333333333, \"grids\": [64, 128, 256], \"normal_B_fixed_in_1D\": true, \"periods\": 1, \"pressure\": 1, \"rho\": 1, \"spatial_dimension\": 1, \"time\": \"1/vA\"}.",
        "keywords": [
          "reference-solution",
          "srmhd-alfven",
          "SRMHD円偏波：有限振幅厳密族と独立テンソル積分",
          "SRMHD circular wave: finite-amplitude exact family and independent tensor integration",
          "nma-reference-solution-srmhd-alfven"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "SRMHD circular wave: finite-amplitude exact family and independent tensor integration",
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
  "id": "nma-reference-solution-srmhd-alfven",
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
    "srmhd-alfven",
    "SRMHD円偏波：有限振幅厳密族と独立テンソル積分",
    "SRMHD circular wave: finite-amplitude exact family and independent tensor integration",
    "nma-reference-solution-srmhd-alfven"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "SRMHD circular wave: finite-amplitude exact family and independent tensor integration",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-srmhd-alfven",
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

# SRMHD circular wave: finite-amplitude exact family and independent tensor integration

NaN metadata entry for the reference solution "SRMHD circular wave: finite-amplitude exact family and independent tensor integration". Flat spacetime,c=4pi=1,gamma4/3,rho=p=Bx=eta1, exact-family vx0. Rescale the original2pi period to a unit domain;64/128/256 cells,periodic,t=1/vA. Normal Bx is fixed in1D. Use the closed nonlinear Alfven-speed formula. Independently form conserved quantities/fluxes from point primitives through the stress tensor; qualify Gauss integration and complex-step PDE residuals. Rescale the original2pi period to the unit interval. Reference the finite-amplitude exact family checked in selected original sections, evolved with an independent lower-order HLL/MUSCL scheme. This does not reproduce ECHO or its error tables. Constant-Bx1D and its x-t picture do not validate multidimensional divergence control,generic RMHD shocks or GR. Reference type: analytic. Model identifier: srmhd. Reference formula: K=rho*h+B0^2*(1+eta^2); vA^2=2*B0^2/(K+sqrt(K^2-4*eta^2*B0^4)); (By,Bz)=eta*B0*(cos(2*pi*(x-vA*t)),sin(2*pi*(x-vA*t))); (vy,vz)=-vA*(By,Bz)/B0. Published parameters: {"Bx": 1, "eta": 1, "gamma": 1.3333333333333333, "grids": [64, 128, 256], "normal_B_fixed_in_1D": true, "periods": 1, "pressure": 1, "rho": 1, "spatial_dimension": 1, "time": "1/vA"}.

## Identity and scope

- Card ID: nma-reference-solution-srmhd-alfven
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/47
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

SRMHD円偏波：有限振幅厳密族と独立テンソル積分



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
