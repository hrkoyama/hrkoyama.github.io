---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Noh cold-inflow shock: planar, cylindrical and spherical symmetry\". Ideal-gas Euler, gamma=5/3, rho0=1, inward speed 1, p0=0; r in [0,1], t=0.6. Planar (d=1), cylindrical-radial (d=2) and spherical-radial (d=3) finite-volume calculations without a pressure floor. The spherical color picture is a central section of one-dimensional radial data, not a Cartesian three-dimensional computation. A separate full-square2D Cartesian calculation uses [-.5,.5]^2 with32²/64²/128² cells, both momenta and no radial reduction. Its density-cell reference is shock-split quadrature, checked at orders64/128. Analytic continuous solution and independently evaluated ExactPack values. Conserved-volume averages are the FV reference; primitive pressure of a conserved average is distinguished from averaged analytic pressure. The PDE numerical solution is Atlas original code. Model identifier: euler. Reference formula: s=(gamma-1)/2=1/3; rho2=4^d; u2=0; p2=4^d/3; r_s=t/3; upstream rho=(1+t/r)^(d-1), u=-1, p=0. Published parameters: {\"cartesian_2d_grids\": [32, 64, 128], \"gamma\": 1.6666666666666667, \"geometry_dimensions\": [1, 2, 3], \"inward_speed\": 1.0, \"p0\": 0.0, \"rho0\": 1.0, \"time\": 0.6}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "noh",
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
      "en": "Noh cold-inflow shock: planar, cylindrical and spherical symmetry",
      "ja": "Nohの冷たい流入衝撃波：平面・円筒・球対称"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution noh. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Ideal-gas Euler, gamma=5/3, rho0=1, inward speed 1, p0=0; r in [0,1], t=0.6. Planar (d=1), cylindrical-radial (d=2) and spherical-radial (d=3) finite-volume calculations without a pressure floor. The spherical color picture is a central section of one-dimensional radial data, not a Cartesian three-dimensional computation. A separate full-square2D Cartesian calculation uses [-.5,.5]^2 with32²/64²/128² cells, both momenta and no radial reduction. Its density-cell reference is shock-split quadrature, checked at orders64/128.",
          "ja": "理想気体Euler、γ=5/3、初期密度1・内向き速度1・圧力0。r∈[0,1]、t=0.6。平面(d=1)・円筒半径対称(d=2)・球半径対称(d=3)の有限体積計算で、圧力の床は使いません。球のカラー図は1次元半径データの中心断面で、Cartesianの3次元計算ではありません。 別の実2D Cartesian版では[-.5,.5]²の32²/64²/128²格子、2成分運動量と両方向流束を使い、半径還元は行いません。密度参照は衝撃円で分割した64/128点の求積セル平均です。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Original problem and wall-heating analysis. Publisher metadata/abstract checked; no claim of reproducing every original calculation.",
            "role": "original-problem",
            "title": "W. F. Noh (1987), Errors for calculations of strong shocks using an artificial viscosity and an artificial heat flux, JCP72,78–120",
            "url": "https://doi.org/10.1016/0021-9991(87)90074-X"
          },
          {
            "note": "Cite the software paper separately from Noh1987. The analytic evaluator is a reference, not a numerical Euler solver.",
            "role": "reference-software-paper",
            "title": "Jasper Thrussell and Jim Michael Ferguson (2023), ExactPack: A python library of exact analytic solutions, SoftwareX24,101560",
            "url": "https://doi.org/10.1016/j.softx.2023.101560"
          },
          {
            "note": "BSD-3-Clause. Actual evaluation is restricted to gamma=5/3,rho0=1,inward speed1. Source hashes, point/shell comparisons and parameter-limit control are saved in the Noh release.",
            "role": "executed-reference-implementation",
            "title": "LANL ExactPack, commit9bacc477eb791e959c9621e771fc7a725db755fa, exactpack/solvers/noh/noh1.py",
            "url": "https://github.com/lanl/ExactPack/blob/9bacc477eb791e959c9621e771fc7a725db755fa/exactpack/solvers/noh/noh1.py"
          }
        ],
        "components": [
          "density",
          "radial momentum",
          "total energy"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "s=(gamma-1)/2=1/3; rho2=4^d; u2=0; p2=4^d/3; r_s=t/3; upstream rho=(1+t/r)^(d-1), u=-1, p=0.",
        "id": "noh",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "euler",
        "parameters": {
          "cartesian_2d_grids": [
            32,
            64,
            128
          ],
          "gamma": 1.6666666666666667,
          "geometry_dimensions": [
            1,
            2,
            3
          ],
          "inward_speed": 1.0,
          "p0": 0.0,
          "rho0": 1.0,
          "time": 0.6
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-noh/#noh-shock",
          "ja": "/numerical-methods-atlas/ja/read/validation-noh/#noh-shock"
        },
        "reference_scope": "Analytic continuous solution and independently evaluated ExactPack values. Conserved-volume averages are the FV reference; primitive pressure of a conserved average is distinguished from averaged analytic pressure. The PDE numerical solution is Atlas original code.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/noh/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/noh/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r5/noh/atlas-noh-2026-11-23-r5.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/noh-shock/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/noh-shock/?lang=ja"
                },
                "id": "noh-shock",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r5/noh/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "rusanov",
                  "heun",
                  "muscl",
                  "minmod"
                ],
                "name": {
                  "en": "Noh shocks: zero-pressure planar, cylindrical and spherical flow",
                  "ja": "Noh衝撃波：初期圧力ゼロの平面・円筒・球対称計算"
                },
                "scope": {
                  "en": "An original small 1D finite-volume code solves zero-pressure Noh flow in planar, cylindrical and spherical symmetry. Grids 64/128/256/512 measure full-domain error, origin heating, shock location and budgets, and compare spherical boundary-inflow time-quadrature error with its analytic identity.",
                  "ja": "初期圧力ゼロのNoh問題を、独自の小型1D有限体積コードで平面・円筒・球対称に計算します。64/128/256/512格子の全域誤差、原点過熱、衝撃位置、保存収支を測り、球で現れる境界流入の時間積分誤差を解析式と照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r5/noh/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/noh-cartesian/atlas-noh-cartesian-2026-11-23-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/noh-cartesian-2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/noh-cartesian-2d/?lang=ja"
                },
                "id": "noh-cartesian-2d",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/noh-cartesian/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "rusanov",
                  "heun"
                ],
                "name": {
                  "en": "Noh problem: an actual 2D Cartesian Euler calculation",
                  "ja": "Noh問題：実際の2次元Cartesian Euler計算"
                },
                "scope": {
                  "en": "A small 2D Euler finite-volume calculation evolves density, both momenta and total energy over the full square. Three grids,32²/64²/128², measure Noh-reference errors, budgets and grid orientation effects. The picture shows the actual evolved 2D array.",
                  "ja": "正方形の全域で密度・2成分運動量・全エネルギーを更新する、小型の2次元Euler有限体積計算です。32²・64²・128²の3格子で厳密Noh状態からの誤差・保存収支・格子方向の影響を測ります。図は実際の2次元保存配列で、1D半径解の回転表示ではありません。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/noh/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/noh/?lang=ja"
            },
            "id": "noh",
            "image": {
              "caption": {
                "en": "Density from an actual2D Cartesian Euler computation:full square128²,p0=0,gamma5/3,t=.6. White dashed circle is the exact shock. Axis/diagonal differences and origin heating remain visible, with links to earlier1D radial examples.",
                "ja": "実際の2次元Cartesian Euler計算の密度場。正方形全域128²セル、初期圧力ゼロ、γ=5/3、t=.6。白破線は厳密衝撃円。軸・対角方向の差と原点過熱を残し、1D半径例にも辿れます。"
              },
              "height": 728,
              "sha256": "17cb2f697122c8ada6e578f23c109d1549c15287be05438f25e9c500a19ddb1f",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/noh-cartesian/results/noh-cartesian-2d-preview.png",
              "width": 1312
            },
            "name": {
              "en": "Noh problem: cold converging flow and outward shock",
              "ja": "Noh問題：冷たい収束流と外向き衝撃波"
            },
            "note": {
              "en": "Analytic reference for the same Noh problem.1D uses exact conserved-volume means;2D uses density means from shock-split Cartesian cell quadrature. Distinguish points/cell means and p(mean U)/mean p.",
              "ja": "同じNoh問題の解析参照。1Dは保存量の厳密体積平均、2Dは衝撃円で分割した密度の求積セル平均を使用します。点値とセル平均、p(平均U)と平均pを区別します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://doi.org/10.1016/0021-9991(87)90074-X",
          "https://doi.org/10.1016/j.softx.2023.101560",
          "https://github.com/lanl/ExactPack/tree/9bacc477eb791e959c9621e771fc7a725db755fa"
        ],
        "title": {
          "en": "Noh cold-inflow shock: planar, cylindrical and spherical symmetry",
          "ja": "Nohの冷たい流入衝撃波：平面・円筒・球対称"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/noh-shock/?lang=en#noh-shock-en-measurements",
          "ja": "/numerical-methods-atlas/validation/noh-shock/?lang=ja#noh-shock-ja-measurements"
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
        "pointer": "/cases/18",
        "record_sha256": "e0ca1f1a9759bea50f71fb52e947ecbd680e43f9c60b14a49d0062db800f45b6",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-noh/#noh-shock",
      "ja": "/numerical-methods-atlas/ja/read/validation-noh/#noh-shock"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Noh cold-inflow shock: planar, cylindrical and spherical symmetry\". Ideal-gas Euler, gamma=5/3, rho0=1, inward speed 1, p0=0; r in [0,1], t=0.6. Planar (d=1), cylindrical-radial (d=2) and spherical-radial (d=3) finite-volume calculations without a pressure floor. The spherical color picture is a central section of one-dimensional radial data, not a Cartesian three-dimensional computation. A separate full-square2D Cartesian calculation uses [-.5,.5]^2 with32²/64²/128² cells, both momenta and no radial reduction. Its density-cell reference is shock-split quadrature, checked at orders64/128. Analytic continuous solution and independently evaluated ExactPack values. Conserved-volume averages are the FV reference; primitive pressure of a conserved average is distinguished from averaged analytic pressure. The PDE numerical solution is Atlas original code. Model identifier: euler. Reference formula: s=(gamma-1)/2=1/3; rho2=4^d; u2=0; p2=4^d/3; r_s=t/3; upstream rho=(1+t/r)^(d-1), u=-1, p=0. Published parameters: {\"cartesian_2d_grids\": [32, 64, 128], \"gamma\": 1.6666666666666667, \"geometry_dimensions\": [1, 2, 3], \"inward_speed\": 1.0, \"p0\": 0.0, \"rho0\": 1.0, \"time\": 0.6}.",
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
      "title": "Noh cold-inflow shock: planar, cylindrical and spherical symmetry",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-noh"
    },
    "coverage": "Resource metadata for reference-solution noh. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_noh.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-noh-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Noh cold-inflow shock: planar, cylindrical and spherical symmetry\". Ideal-gas Euler, gamma=5/3, rho0=1, inward speed 1, p0=0; r in [0,1], t=0.6. Planar (d=1), cylindrical-radial (d=2) and spherical-radial (d=3) finite-volume calculations without a pressure floor. The spherical color picture is a central section of one-dimensional radial data, not a Cartesian three-dimensional computation. A separate full-square2D Cartesian calculation uses [-.5,.5]^2 with32²/64²/128² cells, both momenta and no radial reduction. Its density-cell reference is shock-split quadrature, checked at orders64/128. Analytic continuous solution and independently evaluated ExactPack values. Conserved-volume averages are the FV reference; primitive pressure of a conserved average is distinguished from averaged analytic pressure. The PDE numerical solution is Atlas original code. Model identifier: euler. Reference formula: s=(gamma-1)/2=1/3; rho2=4^d; u2=0; p2=4^d/3; r_s=t/3; upstream rho=(1+t/r)^(d-1), u=-1, p=0. Published parameters: {\"cartesian_2d_grids\": [32, 64, 128], \"gamma\": 1.6666666666666667, \"geometry_dimensions\": [1, 2, 3], \"inward_speed\": 1.0, \"p0\": 0.0, \"rho0\": 1.0, \"time\": 0.6}.",
        "keywords": [
          "reference-solution",
          "noh",
          "Nohの冷たい流入衝撃波：平面・円筒・球対称",
          "Noh cold-inflow shock: planar, cylindrical and spherical symmetry",
          "nma-reference-solution-noh"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Noh cold-inflow shock: planar, cylindrical and spherical symmetry",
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
  "id": "nma-reference-solution-noh",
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
    "noh",
    "Nohの冷たい流入衝撃波：平面・円筒・球対称",
    "Noh cold-inflow shock: planar, cylindrical and spherical symmetry",
    "nma-reference-solution-noh"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Noh cold-inflow shock: planar, cylindrical and spherical symmetry",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-noh",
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

# Noh cold-inflow shock: planar, cylindrical and spherical symmetry

NaN metadata entry for the reference solution "Noh cold-inflow shock: planar, cylindrical and spherical symmetry". Ideal-gas Euler, gamma=5/3, rho0=1, inward speed 1, p0=0; r in [0,1], t=0.6. Planar (d=1), cylindrical-radial (d=2) and spherical-radial (d=3) finite-volume calculations without a pressure floor. The spherical color picture is a central section of one-dimensional radial data, not a Cartesian three-dimensional computation. A separate full-square2D Cartesian calculation uses [-.5,.5]^2 with32²/64²/128² cells, both momenta and no radial reduction. Its density-cell reference is shock-split quadrature, checked at orders64/128. Analytic continuous solution and independently evaluated ExactPack values. Conserved-volume averages are the FV reference; primitive pressure of a conserved average is distinguished from averaged analytic pressure. The PDE numerical solution is Atlas original code. Model identifier: euler. Reference formula: s=(gamma-1)/2=1/3; rho2=4^d; u2=0; p2=4^d/3; r_s=t/3; upstream rho=(1+t/r)^(d-1), u=-1, p=0. Published parameters: {"cartesian_2d_grids": [32, 64, 128], "gamma": 1.6666666666666667, "geometry_dimensions": [1, 2, 3], "inward_speed": 1.0, "p0": 0.0, "rho0": 1.0, "time": 0.6}.

## Identity and scope

- Card ID: nma-reference-solution-noh
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/18
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Nohの冷たい流入衝撃波：平面・円筒・球対称



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
