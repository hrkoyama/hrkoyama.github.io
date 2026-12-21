---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Circular-absorber characteristic reference\". 2Dspace with3Dangular measure,c1. Pure aligned rays; actual signed-angle transport and nonlinear closed M1 both evolved. The analytic characteristic reference applies to RTE/S_N,not to the entire M1 solution. Analytic characteristic transport with independently evaluated cell averages and finite quadrature qualification.191component checks jointly cover shadow/opposing/crossed packets,M1MMS forcing,3Dpressure and invalid states. This is NOT an exact full M1 shadow/opposing-beam solution. Actual M1numerics are verified by a separate varying-direction/magnitude manufactured solution using the same PDE solver and analytic forcing checked by independent complex step. At exact equal head-on meeting F0,angular Pxx=E while M1assigns E/3; report that information loss rather than imposing convergence to RTE. Pixelized opacity and finite transport errors remain distinct. No general angular convergence or relativistic radiation claim. For the special pure+xshadow invariant E=Fx,Fy0,continuous M1also reduces to the characteristic RTEbeam equation;that statement does not extend to generalM1shadow/opposing-beam solutions. Preserve the originalc1transverse-diffusion failure and use the separately qualified general directional local-LF redesign. Model identifier: static-grey-transfer. Reference formula: I(x,y,t)=I_in(y)*exp(-kappa*ell_circle(x,y))*1_(x<t); Pxx=E,Pyy=Pzz=0 for the+xray. Published parameters: {\"angular_dimensions\": 3, \"axis_weights\": \"1/6\", \"beam_nodal_intensity\": 6.0, \"c\": 1.0, \"directions\": \"six Cartesian axes\", \"disk_absorption\": 40.0, \"disk_center\": [0.35, 0.5], \"disk_radius\": 0.12, \"final_time\": 1.1, \"incoming_stripe\": [0.3, 0.7], \"main_grids\": [24, 48, 96], \"reference_cell_quadratures\": [8, 16, 32]}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "shadow-absorber2d",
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
      "en": "Circular-absorber characteristic reference",
      "ja": "円形吸収体の特性線参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution shadow-absorber2d. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "2Dspace with3Dangular measure,c1. Pure aligned rays; actual signed-angle transport and nonlinear closed M1 both evolved. The analytic characteristic reference applies to RTE/S_N,not to the entire M1 solution.",
          "ja": "2D空間に3D角度測度を用い、c=1の軸に整列した光線を扱います。実際の符号付き角度輸送と非線形の閉じたM1方程式をともに進めます。解析特性線の参照はRTE/S_Nに適用し、M1解全体の厳密参照とはしません。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ],
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Read selectedSection2 equations12–14 and opposing-beam limitation text. The static grey equations here are neither GR nor reproductions of RAMSES astrophysical calculations. Original Levermore1984 full text was not read.",
            "role": "closure-and-model-limitations",
            "title": "J. Rosdahl etal. (2013), RAMSES-RT: Radiation hydrodynamics in the cosmological context",
            "url": "https://arxiv.org/html/1304.7126v2"
          },
          {
            "note": "Independent reviewer actually read selected extracted Section3.3equations37–41and eigenvalue limits;not a whole-paper/rendered-symbol audit. Directional LF cone root/weighted-CFL algebra is separately authored and independently crosschecked,not a transplanted HLL solver or claimed general Riemann-fan bound. Actual generalized directional LF core passed762component checks,then all166fixed geometry gates. The authored LFcone proof is separate from the paper;no general nonlinearRiemannfan bound is claimed.",
            "role": "qualified-M1-numerical-method-context",
            "title": "A Two-moment Radiation Hydrodynamics Module in Athena Using a Time-Explicit Godunov Method",
            "url": "https://arxiv.org/pdf/1306.0010"
          }
        ],
        "components": [
          "E",
          "Fx",
          "Fy",
          "Pxx",
          "Pyy",
          "Pzz"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "I(x,y,t)=I_in(y)*exp(-kappa*ell_circle(x,y))*1_(x<t); Pxx=E,Pyy=Pzz=0 for the+xray.",
        "id": "shadow-absorber2d",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "static-grey-transfer",
        "parameters": {
          "angular_dimensions": 3,
          "axis_weights": "1/6",
          "beam_nodal_intensity": 6.0,
          "c": 1.0,
          "directions": "six Cartesian axes",
          "disk_absorption": 40.0,
          "disk_center": [
            0.35,
            0.5
          ],
          "disk_radius": 0.12,
          "final_time": 1.1,
          "incoming_stripe": [
            0.3,
            0.7
          ],
          "main_grids": [
            24,
            48,
            96
          ],
          "reference_cell_quadratures": [
            8,
            16,
            32
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-radiation-geometry/#shadow-absorber2d",
          "ja": "/numerical-methods-atlas/ja/read/validation-radiation-geometry/#shadow-absorber2d"
        },
        "reference_scope": "Analytic characteristic transport with independently evaluated cell averages and finite quadrature qualification.191component checks jointly cover shadow/opposing/crossed packets,M1MMS forcing,3Dpressure and invalid states. This is NOT an exact full M1 shadow/opposing-beam solution. Actual M1numerics are verified by a separate varying-direction/magnitude manufactured solution using the same PDE solver and analytic forcing checked by independent complex step. At exact equal head-on meeting F0,angular Pxx=E while M1assigns E/3; report that information loss rather than imposing convergence to RTE. Pixelized opacity and finite transport errors remain distinct. No general angular convergence or relativistic radiation claim. For the special pure+xshadow invariant E=Fx,Fy0,continuous M1also reduces to the characteristic RTEbeam equation;that statement does not extend to generalM1shadow/opposing-beam solutions. Preserve the originalc1transverse-diffusion failure and use the separately qualified general directional local-LF redesign.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/shadow-absorber2d/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/shadow-absorber2d/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-geometry/atlas-radiation-geometry-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shadow-absorber2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shadow-absorber2d/?lang=ja"
                },
                "id": "shadow-absorber2d",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-geometry/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun",
                  "rusanov"
                ],
                "name": {
                  "en": "Two-dimensional absorber shadow and M1 transport",
                  "ja": "2D吸収影と保存的M1輸送"
                },
                "scope": {
                  "en": "Compare the actual evolved circular-absorber shadow with characteristic chord attenuation, signed-angle transport and nonlinear M1.",
                  "ja": "実際の円形吸収体の影を、特性線の円弦減衰・角度輸送・M1で比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-geometry/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/shadow-absorber2d/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/shadow-absorber2d/?lang=ja"
            },
            "id": "shadow-absorber2d",
            "image": {
              "caption": {
                "en": "Scientific preview from the actual saved numerical fields.",
                "ja": "保存した実計算場の科学プレビュー。"
              },
              "height": 495,
              "sha256": "a44ef843df139cdef9e602b5d46d78478bf3a75452b316ddee2e1baa30a9d17e",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/radiation-geometry/results/shadow-absorber2d-preview.png",
              "width": 1509
            },
            "name": {
              "en": "Two-dimensional absorber shadow and M1 transport",
              "ja": "2D吸収影と保存的M1輸送"
            },
            "note": {
              "en": "Six aligned directions do not demonstrate general angular convergence. The M1 opposing-beam mismatch is expected information loss and is not required to converge to angular transport. No relativistic, gas-dynamical or multifrequency radiation hydrodynamics is implemented.",
              "ja": "6軸は整列beam用で一般角度収束ではありません。反向beamのM1差はモデル情報損失として示し、角度輸送への収束を要求しません。相対論・気体流体・多周波RHDではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/html/1304.7126v2",
          "https://arxiv.org/pdf/1306.0010"
        ],
        "title": {
          "en": "Circular-absorber characteristic reference",
          "ja": "円形吸収体の特性線参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/shadow-absorber2d/?lang=en#shadow-absorber2d-en-measurements",
          "ja": "/numerical-methods-atlas/validation/shadow-absorber2d/?lang=ja#shadow-absorber2d-ja-measurements"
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
        "pointer": "/cases/67",
        "record_sha256": "4995c9385013bc9757ea917039d30637925dc4c92eb29c957c4c328cb67682dd",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-radiation-geometry/#shadow-absorber2d",
      "ja": "/numerical-methods-atlas/ja/read/validation-radiation-geometry/#shadow-absorber2d"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Circular-absorber characteristic reference\". 2Dspace with3Dangular measure,c1. Pure aligned rays; actual signed-angle transport and nonlinear closed M1 both evolved. The analytic characteristic reference applies to RTE/S_N,not to the entire M1 solution. Analytic characteristic transport with independently evaluated cell averages and finite quadrature qualification.191component checks jointly cover shadow/opposing/crossed packets,M1MMS forcing,3Dpressure and invalid states. This is NOT an exact full M1 shadow/opposing-beam solution. Actual M1numerics are verified by a separate varying-direction/magnitude manufactured solution using the same PDE solver and analytic forcing checked by independent complex step. At exact equal head-on meeting F0,angular Pxx=E while M1assigns E/3; report that information loss rather than imposing convergence to RTE. Pixelized opacity and finite transport errors remain distinct. No general angular convergence or relativistic radiation claim. For the special pure+xshadow invariant E=Fx,Fy0,continuous M1also reduces to the characteristic RTEbeam equation;that statement does not extend to generalM1shadow/opposing-beam solutions. Preserve the originalc1transverse-diffusion failure and use the separately qualified general directional local-LF redesign. Model identifier: static-grey-transfer. Reference formula: I(x,y,t)=I_in(y)*exp(-kappa*ell_circle(x,y))*1_(x<t); Pxx=E,Pyy=Pzz=0 for the+xray. Published parameters: {\"angular_dimensions\": 3, \"axis_weights\": \"1/6\", \"beam_nodal_intensity\": 6.0, \"c\": 1.0, \"directions\": \"six Cartesian axes\", \"disk_absorption\": 40.0, \"disk_center\": [0.35, 0.5], \"disk_radius\": 0.12, \"final_time\": 1.1, \"incoming_stripe\": [0.3, 0.7], \"main_grids\": [24, 48, 96], \"reference_cell_quadratures\": [8, 16, 32]}.",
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
      "title": "Circular-absorber characteristic reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-shadow-absorber2d"
    },
    "coverage": "Resource metadata for reference-solution shadow-absorber2d. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_shadow_absorber2d.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-shadow-absorber2d-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Circular-absorber characteristic reference\". 2Dspace with3Dangular measure,c1. Pure aligned rays; actual signed-angle transport and nonlinear closed M1 both evolved. The analytic characteristic reference applies to RTE/S_N,not to the entire M1 solution. Analytic characteristic transport with independently evaluated cell averages and finite quadrature qualification.191component checks jointly cover shadow/opposing/crossed packets,M1MMS forcing,3Dpressure and invalid states. This is NOT an exact full M1 shadow/opposing-beam solution. Actual M1numerics are verified by a separate varying-direction/magnitude manufactured solution using the same PDE solver and analytic forcing checked by independent complex step. At exact equal head-on meeting F0,angular Pxx=E while M1assigns E/3; report that information loss rather than imposing convergence to RTE. Pixelized opacity and finite transport errors remain distinct. No general angular convergence or relativistic radiation claim. For the special pure+xshadow invariant E=Fx,Fy0,continuous M1also reduces to the characteristic RTEbeam equation;that statement does not extend to generalM1shadow/opposing-beam solutions. Preserve the originalc1transverse-diffusion failure and use the separately qualified general directional local-LF redesign. Model identifier: static-grey-transfer. Reference formula: I(x,y,t)=I_in(y)*exp(-kappa*ell_circle(x,y))*1_(x<t); Pxx=E,Pyy=Pzz=0 for the+xray. Published parameters: {\"angular_dimensions\": 3, \"axis_weights\": \"1/6\", \"beam_nodal_intensity\": 6.0, \"c\": 1.0, \"directions\": \"six Cartesian axes\", \"disk_absorption\": 40.0, \"disk_center\": [0.35, 0.5], \"disk_radius\": 0.12, \"final_time\": 1.1, \"incoming_stripe\": [0.3, 0.7], \"main_grids\": [24, 48, 96], \"reference_cell_quadratures\": [8, 16, 32]}.",
        "keywords": [
          "reference-solution",
          "shadow-absorber2d",
          "円形吸収体の特性線参照",
          "Circular-absorber characteristic reference",
          "nma-reference-solution-shadow-absorber2d"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Circular-absorber characteristic reference",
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
  "id": "nma-reference-solution-shadow-absorber2d",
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
    "shadow-absorber2d",
    "円形吸収体の特性線参照",
    "Circular-absorber characteristic reference",
    "nma-reference-solution-shadow-absorber2d"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Circular-absorber characteristic reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-shadow-absorber2d",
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

# Circular-absorber characteristic reference

NaN metadata entry for the reference solution "Circular-absorber characteristic reference". 2Dspace with3Dangular measure,c1. Pure aligned rays; actual signed-angle transport and nonlinear closed M1 both evolved. The analytic characteristic reference applies to RTE/S_N,not to the entire M1 solution. Analytic characteristic transport with independently evaluated cell averages and finite quadrature qualification.191component checks jointly cover shadow/opposing/crossed packets,M1MMS forcing,3Dpressure and invalid states. This is NOT an exact full M1 shadow/opposing-beam solution. Actual M1numerics are verified by a separate varying-direction/magnitude manufactured solution using the same PDE solver and analytic forcing checked by independent complex step. At exact equal head-on meeting F0,angular Pxx=E while M1assigns E/3; report that information loss rather than imposing convergence to RTE. Pixelized opacity and finite transport errors remain distinct. No general angular convergence or relativistic radiation claim. For the special pure+xshadow invariant E=Fx,Fy0,continuous M1also reduces to the characteristic RTEbeam equation;that statement does not extend to generalM1shadow/opposing-beam solutions. Preserve the originalc1transverse-diffusion failure and use the separately qualified general directional local-LF redesign. Model identifier: static-grey-transfer. Reference formula: I(x,y,t)=I_in(y)*exp(-kappa*ell_circle(x,y))*1_(x<t); Pxx=E,Pyy=Pzz=0 for the+xray. Published parameters: {"angular_dimensions": 3, "axis_weights": "1/6", "beam_nodal_intensity": 6.0, "c": 1.0, "directions": "six Cartesian axes", "disk_absorption": 40.0, "disk_center": [0.35, 0.5], "disk_radius": 0.12, "final_time": 1.1, "incoming_stripe": [0.3, 0.7], "main_grids": [24, 48, 96], "reference_cell_quadratures": [8, 16, 32]}.

## Identity and scope

- Card ID: nma-reference-solution-shadow-absorber2d
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/67
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

円形吸収体の特性線参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
