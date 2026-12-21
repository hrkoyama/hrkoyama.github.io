---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Curved LBM annular Couette control: velocity,pressure andtorque\". Rin.2/Rout.4,center(.5,.5),inner tangential speed.02,stationary outerwall,nu.01. N80/160/240,tau.7,T4,integer3840/15360/34560steps; both boundaries give sixruns. Initialize equilibrium moments of the analytic field. Exact continuous annular Couette NS field on .2<r<.4 centered(.5,.5). Bounds are a finite Cartesian viewing box,not a squarefluiddomain. Velocity,full pointwise pressure and torque are separate; radial averaging does not replace pressure acceptance. This control doesnot replace actual cylinder flow. CurrentR4fixedboundaryscope:quadraticcirclelinks;forcylinderall9poststreamNEEreservoir,notlaterdo-nothing. Allpriorfailedarraysretained. Components87and29PASSaredistinctfrommainacceptance;R3annularpFAILisretainedandR4primaryannularmainpassedall80originalgatesafterfixedN80/160/240refinement;independentpublicZIPrerunisseparate. Model identifier: navier-stokes. Reference formula: u_theta=Ar+B/r; p=A^2r^2/2+2AB log(r)-B^2/(2r^2)+C; T_inner=-4pi rho nu B. Published parameters: {\"annulus\": {\"N\": [80, 160, 240], \"T\": 4, \"inner_speed\": 0.02, \"nu\": 0.01, \"tau\": 0.7}, \"cylinder\": {\"T\": 30, \"dx\": [0.01, 0.005], \"late_checkpoints\": [26, 28, 30], \"mean_U\": 0.2, \"nu\": 0.001, \"peak_U\": 0.3}, \"group\": \"lbm-annulus\", \"schema_version\": 1}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "lbm-annular-couette-control",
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
      "en": "Curved LBM annular Couette control: velocity,pressure andtorque",
      "ja": "曲面LBMの環状Couette制御：速度・圧力・トルク"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution lbm-annular-couette-control. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Rin.2/Rout.4,center(.5,.5),inner tangential speed.02,stationary outerwall,nu.01. N80/160/240,tau.7,T4,integer3840/15360/34560steps; both boundaries give sixruns. Initialize equilibrium moments of the analytic field.",
          "ja": "Rin.2/Rout.4、中心(.5,.5)、内壁接線速度.02、外壁静止、ν.01。N80/160/240、tau.7、T4、整数3840/15360/34560steps、両境界法計6runs。初期は解析場の平衡分布。"
        },
        "bounds": [
          [
            0.1,
            0.9
          ],
          [
            0.1,
            0.9
          ]
        ],
        "citations": [
          {
            "note": "Selected original preprint pp2-7: standard equilibrium, moment-based flat velocity/density boundaries and corner/finite-Mach limitations. No full-paper audit; special d2q9i accuracy is not credited to this standard BGK.",
            "role": "case-method-or-independent-reference",
            "title": "On pressure and velocity flow boundary conditions and bounceback for the lattice Boltzmann BGK model",
            "url": "https://arxiv.org/abs/comp-gas/9611001"
          },
          {
            "note": "Selected original sec3 printed410-414 via disclosed author-content mirror: Eq12/13/14 quadratic reflected-characteristic interpolation,moving-wall coefficient,Eq15 momentum exchange and compromised mass conservation. Generic Lagrange scalar oracle independently qualifies weights andsigns. No localPDF/rendered-symbol audit;2001BFLfulloriginal remains unread.",
            "role": "case-method-or-independent-reference",
            "title": "Lattice Boltzmann method for moving boundaries",
            "url": "https://doi.org/10.1016/S0021-9991(02)00022-0"
          }
        ],
        "components": [
          "velocity u",
          "velocity v",
          "pressure"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "u_theta=Ar+B/r; p=A^2r^2/2+2AB log(r)-B^2/(2r^2)+C; T_inner=-4pi rho nu B.",
        "id": "lbm-annular-couette-control",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "navier-stokes",
        "parameters": {
          "annulus": {
            "N": [
              80,
              160,
              240
            ],
            "T": 4,
            "inner_speed": 0.02,
            "nu": 0.01,
            "tau": 0.7
          },
          "cylinder": {
            "T": 30,
            "dx": [
              0.01,
              0.005
            ],
            "late_checkpoints": [
              26,
              28,
              30
            ],
            "mean_U": 0.2,
            "nu": 0.001,
            "peak_U": 0.3
          },
          "group": "lbm-annulus",
          "schema_version": 1
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-lbm-annulus/#lbm-annular-couette-control",
          "ja": "/numerical-methods-atlas/ja/read/validation-lbm-annulus/#lbm-annular-couette-control"
        },
        "reference_scope": "Exact continuous annular Couette NS field on .2<r<.4 centered(.5,.5). Bounds are a finite Cartesian viewing box,not a squarefluiddomain. Velocity,full pointwise pressure and torque are separate; radial averaging does not replace pressure acceptance. This control doesnot replace actual cylinder flow. CurrentR4fixedboundaryscope:quadraticcirclelinks;forcylinderall9poststreamNEEreservoir,notlaterdo-nothing. Allpriorfailedarraysretained. Components87and29PASSaredistinctfrommainacceptance;R3annularpFAILisretainedandR4primaryannularmainpassedall80originalgatesafterfixedN80/160/240refinement;independentpublicZIPrerunisseparate.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-annular-couette-control/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-annular-couette-control/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-annulus/atlas-lbm-annulus-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-annular-couette-control/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-annular-couette-control/?lang=ja"
                },
                "id": "lbm-annular-couette-control",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-annulus/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "Curved LBM annular Couette control: velocity,pressure andtorque",
                  "ja": "曲面LBMの環状Couette制御：速度・圧力・torque"
                },
                "scope": {
                  "en": "Compare true-circle quadratic Lagrange link interpolation andstair halfway against analytic rotating-inner-wall Navier–Stokes flow; anadditional control distinct fromcylinderwake.",
                  "ja": "実円弧交点の2次Lagrange補間とstair-halfwayを、回転内壁の解析Navier–Stokes場に比較します。円柱wakeとは別の追加制御です。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-annulus/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-annular-couette-control/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-annular-couette-control/?lang=ja"
            },
            "id": "lbm-annular-couette-control",
            "image": {
              "caption": {
                "en": "Actual saved2Dfields anddiagnostics fromfixedinputs; reference,boundary anderror scopesaredeclaredinthecase.",
                "ja": "固定入力を実計算した保存配列の2D場と検証診断。参照・境界・誤差の範囲は本文に明記。"
              },
              "height": 800,
              "sha256": "ee068b5c21a8ae3a92d5d54b829c7646cda91967b5d03439eccd5907ca5a7e5a",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-annulus/results/lbm-annular-couette-control-preview.png",
              "width": 1100
            },
            "name": {
              "en": "Curved LBM annular Couette control: velocity,pressure andtorque",
              "ja": "曲面LBMの環状Couette制御：速度・圧力・torque"
            },
            "note": {
              "en": "Fixedcircles andslowrotation only. Negative quadratic coefficients preclude a general positivity/stability guarantee; report actual interpolation massnonconservation. Prior linear attemptfailed pressure.617757>.08 andisretained; no radial-average substitution. No changing-solid topology orsubstitute forcylinderflow. Retain the failedquadraticN80pressure.352758>.08;refinebothboundariesatfixedUi/tau/T.",
              "ja": "固定円弧と低速回転のみ。2次補間は負係数を含み一般の正値性や安定性を保証しません。補間mass非保存は実値を記録。以前の線形版は圧力.617757>.08で不合格として保存し、半径平均への置換なし。移動solidの拓撲変化や円柱の代用ではありません。 2次版旧N80の圧力.352758>.08も不合格として保持し、Ui/tau/Tを変えず両境界を固定細分化します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/abs/comp-gas/9611001",
          "https://doi.org/10.1016/S0021-9991(02)00022-0"
        ],
        "title": {
          "en": "Curved LBM annular Couette control: velocity,pressure andtorque",
          "ja": "曲面LBMの環状Couette制御：速度・圧力・トルク"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/lbm-annular-couette-control/?lang=en#lbm-annular-couette-control-en-measurements",
          "ja": "/numerical-methods-atlas/validation/lbm-annular-couette-control/?lang=ja#lbm-annular-couette-control-ja-measurements"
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
        "pointer": "/cases/62",
        "record_sha256": "89a7f8ded2524bf7b7de14dc1e297f028d5e6c44b9d34600511ec28dd584d313",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-lbm-annulus/#lbm-annular-couette-control",
      "ja": "/numerical-methods-atlas/ja/read/validation-lbm-annulus/#lbm-annular-couette-control"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Curved LBM annular Couette control: velocity,pressure andtorque\". Rin.2/Rout.4,center(.5,.5),inner tangential speed.02,stationary outerwall,nu.01. N80/160/240,tau.7,T4,integer3840/15360/34560steps; both boundaries give sixruns. Initialize equilibrium moments of the analytic field. Exact continuous annular Couette NS field on .2<r<.4 centered(.5,.5). Bounds are a finite Cartesian viewing box,not a squarefluiddomain. Velocity,full pointwise pressure and torque are separate; radial averaging does not replace pressure acceptance. This control doesnot replace actual cylinder flow. CurrentR4fixedboundaryscope:quadraticcirclelinks;forcylinderall9poststreamNEEreservoir,notlaterdo-nothing. Allpriorfailedarraysretained. Components87and29PASSaredistinctfrommainacceptance;R3annularpFAILisretainedandR4primaryannularmainpassedall80originalgatesafterfixedN80/160/240refinement;independentpublicZIPrerunisseparate. Model identifier: navier-stokes. Reference formula: u_theta=Ar+B/r; p=A^2r^2/2+2AB log(r)-B^2/(2r^2)+C; T_inner=-4pi rho nu B. Published parameters: {\"annulus\": {\"N\": [80, 160, 240], \"T\": 4, \"inner_speed\": 0.02, \"nu\": 0.01, \"tau\": 0.7}, \"cylinder\": {\"T\": 30, \"dx\": [0.01, 0.005], \"late_checkpoints\": [26, 28, 30], \"mean_U\": 0.2, \"nu\": 0.001, \"peak_U\": 0.3}, \"group\": \"lbm-annulus\", \"schema_version\": 1}.",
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
      "title": "Curved LBM annular Couette control: velocity,pressure andtorque",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lbm-annular-couette-control"
    },
    "coverage": "Resource metadata for reference-solution lbm-annular-couette-control. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_lbm_annular_couette_control.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-lbm-annular-couette-control-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Curved LBM annular Couette control: velocity,pressure andtorque\". Rin.2/Rout.4,center(.5,.5),inner tangential speed.02,stationary outerwall,nu.01. N80/160/240,tau.7,T4,integer3840/15360/34560steps; both boundaries give sixruns. Initialize equilibrium moments of the analytic field. Exact continuous annular Couette NS field on .2<r<.4 centered(.5,.5). Bounds are a finite Cartesian viewing box,not a squarefluiddomain. Velocity,full pointwise pressure and torque are separate; radial averaging does not replace pressure acceptance. This control doesnot replace actual cylinder flow. CurrentR4fixedboundaryscope:quadraticcirclelinks;forcylinderall9poststreamNEEreservoir,notlaterdo-nothing. Allpriorfailedarraysretained. Components87and29PASSaredistinctfrommainacceptance;R3annularpFAILisretainedandR4primaryannularmainpassedall80originalgatesafterfixedN80/160/240refinement;independentpublicZIPrerunisseparate. Model identifier: navier-stokes. Reference formula: u_theta=Ar+B/r; p=A^2r^2/2+2AB log(r)-B^2/(2r^2)+C; T_inner=-4pi rho nu B. Published parameters: {\"annulus\": {\"N\": [80, 160, 240], \"T\": 4, \"inner_speed\": 0.02, \"nu\": 0.01, \"tau\": 0.7}, \"cylinder\": {\"T\": 30, \"dx\": [0.01, 0.005], \"late_checkpoints\": [26, 28, 30], \"mean_U\": 0.2, \"nu\": 0.001, \"peak_U\": 0.3}, \"group\": \"lbm-annulus\", \"schema_version\": 1}.",
        "keywords": [
          "reference-solution",
          "lbm-annular-couette-control",
          "曲面LBMの環状Couette制御：速度・圧力・トルク",
          "Curved LBM annular Couette control: velocity,pressure andtorque",
          "nma-reference-solution-lbm-annular-couette-control"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Curved LBM annular Couette control: velocity,pressure andtorque",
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
  "id": "nma-reference-solution-lbm-annular-couette-control",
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
    "lbm-annular-couette-control",
    "曲面LBMの環状Couette制御：速度・圧力・トルク",
    "Curved LBM annular Couette control: velocity,pressure andtorque",
    "nma-reference-solution-lbm-annular-couette-control"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Curved LBM annular Couette control: velocity,pressure andtorque",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lbm-annular-couette-control",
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

# Curved LBM annular Couette control: velocity,pressure andtorque

NaN metadata entry for the reference solution "Curved LBM annular Couette control: velocity,pressure andtorque". Rin.2/Rout.4,center(.5,.5),inner tangential speed.02,stationary outerwall,nu.01. N80/160/240,tau.7,T4,integer3840/15360/34560steps; both boundaries give sixruns. Initialize equilibrium moments of the analytic field. Exact continuous annular Couette NS field on .2<r<.4 centered(.5,.5). Bounds are a finite Cartesian viewing box,not a squarefluiddomain. Velocity,full pointwise pressure and torque are separate; radial averaging does not replace pressure acceptance. This control doesnot replace actual cylinder flow. CurrentR4fixedboundaryscope:quadraticcirclelinks;forcylinderall9poststreamNEEreservoir,notlaterdo-nothing. Allpriorfailedarraysretained. Components87and29PASSaredistinctfrommainacceptance;R3annularpFAILisretainedandR4primaryannularmainpassedall80originalgatesafterfixedN80/160/240refinement;independentpublicZIPrerunisseparate. Model identifier: navier-stokes. Reference formula: u_theta=Ar+B/r; p=A^2r^2/2+2AB log(r)-B^2/(2r^2)+C; T_inner=-4pi rho nu B. Published parameters: {"annulus": {"N": [80, 160, 240], "T": 4, "inner_speed": 0.02, "nu": 0.01, "tau": 0.7}, "cylinder": {"T": 30, "dx": [0.01, 0.005], "late_checkpoints": [26, 28, 30], "mean_U": 0.2, "nu": 0.001, "peak_U": 0.3}, "group": "lbm-annulus", "schema_version": 1}.

## Identity and scope

- Card ID: nma-reference-solution-lbm-annular-couette-control
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/62
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

曲面LBMの環状Couette制御：速度・圧力・トルク



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
