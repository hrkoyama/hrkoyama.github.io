---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Sedov–Taylor point blast: energy-normalized spherical similarity solution\". Ideal-gas Euler in spherical radial symmetry, gamma=5/3, ambient rho0=1 and p0=0, explosion energy E0=1, r in [0,1], t=0.05. The similarity reference describes ideal instantaneous point deposition. Finite-volume runs instead deposit energy inside radius 0.03, with a paired radius-0.015 sensitivity calculation. The reference uses a numerical similarity-ODE integration, a tiny-core regular asymptote and split shell quadrature; it is semi-analytic, not closed-form exact cell means. The gallery picture is a central section of one-dimensional spherical-radial data, not a two-dimensional Cartesian computation. Fixed-radius errors include point-source model discrepancy, so their refinement slope is not a pure spatial order; the paired-radius calculation is only a sensitivity diagnostic. Energy-normalized spherical similarity solution integrated independently of the FV solver. Reference resolution and shell quadrature are checked separately; selected pinned ExactPack point probes are an independent evaluator comparison, not a second numerical Euler engine. Finite deposition radius and grid error remain distinct. The fixed-radius point-source comparison includes model discrepancy; its refinement slope is not a pure spatial order. The paired-radius test does not fully separate deposition and PDE errors. Model identifier: euler. Reference formula: R_s(t)=beta*(E0*t^2/rho0)^(1/5), beta≈1.15166641793; D=2*R_s/(5*t); rho=rho0*G(r/R_s), u=D*V(r/R_s), p=rho0*D^2*P(r/R_s). Published parameters: {\"deposit_radius\": 0.03, \"energy\": 1.0, \"gamma\": 1.6666666666666667, \"geometry_dimension\": 3, \"p0\": 0.0, \"rho0\": 1.0, \"sensitivity_deposit_radius\": 0.015, \"time\": 0.05}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "sedov",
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
      "en": "Sedov–Taylor point blast: energy-normalized spherical similarity solution",
      "ja": "Sedov–Taylorの点爆発：エネルギー正規化した球対称自己相似解"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution sedov. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Ideal-gas Euler in spherical radial symmetry, gamma=5/3, ambient rho0=1 and p0=0, explosion energy E0=1, r in [0,1], t=0.05. The similarity reference describes ideal instantaneous point deposition. Finite-volume runs instead deposit energy inside radius 0.03, with a paired radius-0.015 sensitivity calculation. The reference uses a numerical similarity-ODE integration, a tiny-core regular asymptote and split shell quadrature; it is semi-analytic, not closed-form exact cell means. The gallery picture is a central section of one-dimensional spherical-radial data, not a two-dimensional Cartesian computation. Fixed-radius errors include point-source model discrepancy, so their refinement slope is not a pure spatial order; the paired-radius calculation is only a sensitivity diagnostic.",
          "ja": "理想気体Eulerの球半径対称、γ=5/3、周囲密度1・圧力0、爆発エネルギー1、r∈[0,1]、t=0.05。自己相似参照は瞬間的な理想点源を表しますが、有限体積計算は半径0.03の内部へ投入し、同じ最細格子で半径0.015も比較します。参照は相似ODEの数値積分、小さな中心域の正則漸近形、衝撃位置で分割する球殻求積を含む半解析解であり、閉形式の厳密セル平均ではありません。ギャラリー図は1次元球半径データの中心断面で、2D Cartesian計算ではありません。固定投入半径での誤差には点源とのモデル差が含まれ、その傾きは純粋な空間収束次数ではなく、投入半径の変更も感度診断に留まります。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Original theoretical similarity assumptions, Euler reduction, strong-shock conditions, energy normalization and regular-center exponent checked in selected original pp159–167 via a university-hosted scan. Publisher access returned403; no full publisher-text review or PDF redistribution is claimed.",
            "review_url": "https://homepage.physics.uiowa.edu/~ghowes/teach/phys7729/docs/Taylor50a.pdf",
            "role": "original-similarity-theory",
            "title": "G. I. Taylor (1950), The formation of a blast wave by a very intense explosion I. Theoretical discussion, Proceedings of the Royal Society A201(1065),159–174",
            "url": "https://doi.org/10.1098/rspa.1950.0049"
          },
          {
            "note": "Cite the software paper separately from Taylor1950 and the selected pinned reference implementation. ExactPack evaluates a reference and is not a numerical Euler solver.",
            "role": "reference-software-paper",
            "title": "Jasper Thrussell and Jim Michael Ferguson (2023), ExactPack: A python library of exact analytic solutions, SoftwareX24,101560",
            "url": "https://doi.org/10.1016/j.softx.2023.101560"
          },
          {
            "note": "BSD-3-Clause. The selected unmodified pinned Sedov evaluator was actually run at npts6001/12001 with gamma=5/3,rho0=E0=1,t=.05,geometry3 and probes xi=.15,.25,.5,.75,.9,1.05. Source hashes, invocation and point values are archived. The upstream small-radius warning for density/internal energy is retained; the central region and shock jump are excluded from these point probes. This does not validate other ExactPack solvers or an independent PDE engine.",
            "role": "executed-reference-implementation",
            "title": "LANL ExactPack, commit9bacc477eb791e959c9621e771fc7a725db755fa, selected Sedov evaluator",
            "url": "https://github.com/lanl/ExactPack/tree/9bacc477eb791e959c9621e771fc7a725db755fa/exactpack/solvers/sedov"
          }
        ],
        "components": [
          "density",
          "radial momentum",
          "total energy"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "R_s(t)=beta*(E0*t^2/rho0)^(1/5), beta≈1.15166641793; D=2*R_s/(5*t); rho=rho0*G(r/R_s), u=D*V(r/R_s), p=rho0*D^2*P(r/R_s).",
        "id": "sedov",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "euler",
        "parameters": {
          "deposit_radius": 0.03,
          "energy": 1.0,
          "gamma": 1.6666666666666667,
          "geometry_dimension": 3,
          "p0": 0.0,
          "rho0": 1.0,
          "sensitivity_deposit_radius": 0.015,
          "time": 0.05
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-sedov/#sedov-blast",
          "ja": "/numerical-methods-atlas/ja/read/validation-sedov/#sedov-blast"
        },
        "reference_scope": "Energy-normalized spherical similarity solution integrated independently of the FV solver. Reference resolution and shell quadrature are checked separately; selected pinned ExactPack point probes are an independent evaluator comparison, not a second numerical Euler engine. Finite deposition radius and grid error remain distinct. The fixed-radius point-source comparison includes model discrepancy; its refinement slope is not a pure spatial order. The paired-radius test does not fully separate deposition and PDE errors.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sedov/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sedov/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/sedov/atlas-sedov-2026-11-23-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sedov-blast/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sedov-blast/?lang=ja"
                },
                "id": "sedov-blast",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/sedov/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "rusanov",
                  "heun"
                ],
                "name": {
                  "en": "Sedov–Taylor point blast: lightweight spherical-radial validation",
                  "ja": "Sedov–Taylor点爆発：球対称の軽量検証"
                },
                "scope": {
                  "en": "A lightweight spherical-radial Euler finite-volume example deposits unit energy inside fixed radius0.03. Three grids of128/256/512 radial cells measure differences from a point-blast similarity reference and conservation budgets. The picture is a section display of1D spherical data, not a2D Cartesian calculation.",
                  "ja": "球対称Euler方程式を半径方向の有限体積法で解く軽量例です。固定した半径0.03の領域に総エネルギー1を与え、128・256・512セルで点爆発の相似参照からの差と保存収支を測ります。図は1次元球対称データの断面表示で、2次元Cartesian計算ではありません。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/sedov/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sedov/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sedov/?lang=ja"
            },
            "id": "sedov",
            "image": {
              "caption": {
                "en": "A central-section view of saved one-dimensional spherical-radial Euler density:gamma5/3,E=rho0=1,p0=0,t=.05,512 shells and finite deposition radius.03. Point-source reference differences and shock errors remain visible; this is not an actual2D Cartesian computation.",
                "ja": "1次元球対称Eulerの保存済み半径密度を中心断面に表示。γ=5/3、E=ρ0=1、p0=0、t=.05、512球殻、有限投入半径.03。半解析的な点源参照との違いと衝撃層の誤差を残した図で、実2D Cartesian計算ではありません。"
              },
              "height": 728,
              "sha256": "ce5d4651b188e6cd5caab2cf6840829788e1952386e8bb7d235928d2a982d847",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/sedov/results/sedov-blast-preview.png",
              "width": 1312
            },
            "name": {
              "en": "Sedov–Taylor point blast",
              "ja": "Sedov–Taylorの点爆発"
            },
            "note": {
              "en": "An energy-normalized spherical similarity reference. Numerical integration of similarity ODEs and shell quadrature make this semi-analytic, not closed-form exact cell means. Finite-radius deposition is distinct from the singular ideal point-blast initial data. At fixed finite deposition radius, comparison with the point-source similarity reference includes deposition-model discrepancy; its refinement slope is not a pure spatial order. Changing deposition radius on the same finest grid is a sensitivity diagnostic, not a complete separation of continuum deposition and PDE-discretization errors.",
              "ja": "エネルギー正規化した球対称の自己相似参照。相似ODEの数値積分・球殻平均の求積を含む半解析解で、閉形式の厳密セル平均とは区別します。有限半径の投入初期値は理想点爆発の特異初期値と一致しません。 固定した有限の投入半径で点源の自己相似参照と比べるため、誤差曲線には投入モデルの差も含まれ、純粋な空間精度の収束次数ではありません。同じ最細格子で投入半径を変える比較は感度診断であり、連続極限の投入誤差とPDE離散化誤差を完全に分離する検証ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://doi.org/10.1098/rspa.1950.0049",
          "https://doi.org/10.1016/j.softx.2023.101560",
          "https://github.com/lanl/ExactPack/tree/9bacc477eb791e959c9621e771fc7a725db755fa"
        ],
        "title": {
          "en": "Sedov–Taylor point blast: energy-normalized spherical similarity solution",
          "ja": "Sedov–Taylorの点爆発：エネルギー正規化した球対称自己相似解"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/sedov-blast/?lang=en#sedov-blast-en-measurements",
          "ja": "/numerical-methods-atlas/validation/sedov-blast/?lang=ja#sedov-blast-ja-measurements"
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
        "pointer": "/cases/19",
        "record_sha256": "80cae3ce4f7fb1193d4405ae4f85b7bf5a68dabf8f5d08eb891c567ca2f0bfd2",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-sedov/#sedov-blast",
      "ja": "/numerical-methods-atlas/ja/read/validation-sedov/#sedov-blast"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Sedov–Taylor point blast: energy-normalized spherical similarity solution\". Ideal-gas Euler in spherical radial symmetry, gamma=5/3, ambient rho0=1 and p0=0, explosion energy E0=1, r in [0,1], t=0.05. The similarity reference describes ideal instantaneous point deposition. Finite-volume runs instead deposit energy inside radius 0.03, with a paired radius-0.015 sensitivity calculation. The reference uses a numerical similarity-ODE integration, a tiny-core regular asymptote and split shell quadrature; it is semi-analytic, not closed-form exact cell means. The gallery picture is a central section of one-dimensional spherical-radial data, not a two-dimensional Cartesian computation. Fixed-radius errors include point-source model discrepancy, so their refinement slope is not a pure spatial order; the paired-radius calculation is only a sensitivity diagnostic. Energy-normalized spherical similarity solution integrated independently of the FV solver. Reference resolution and shell quadrature are checked separately; selected pinned ExactPack point probes are an independent evaluator comparison, not a second numerical Euler engine. Finite deposition radius and grid error remain distinct. The fixed-radius point-source comparison includes model discrepancy; its refinement slope is not a pure spatial order. The paired-radius test does not fully separate deposition and PDE errors. Model identifier: euler. Reference formula: R_s(t)=beta*(E0*t^2/rho0)^(1/5), beta≈1.15166641793; D=2*R_s/(5*t); rho=rho0*G(r/R_s), u=D*V(r/R_s), p=rho0*D^2*P(r/R_s). Published parameters: {\"deposit_radius\": 0.03, \"energy\": 1.0, \"gamma\": 1.6666666666666667, \"geometry_dimension\": 3, \"p0\": 0.0, \"rho0\": 1.0, \"sensitivity_deposit_radius\": 0.015, \"time\": 0.05}.",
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
      "title": "Sedov–Taylor point blast: energy-normalized spherical similarity solution",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-sedov"
    },
    "coverage": "Resource metadata for reference-solution sedov. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_sedov.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-sedov-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Sedov–Taylor point blast: energy-normalized spherical similarity solution\". Ideal-gas Euler in spherical radial symmetry, gamma=5/3, ambient rho0=1 and p0=0, explosion energy E0=1, r in [0,1], t=0.05. The similarity reference describes ideal instantaneous point deposition. Finite-volume runs instead deposit energy inside radius 0.03, with a paired radius-0.015 sensitivity calculation. The reference uses a numerical similarity-ODE integration, a tiny-core regular asymptote and split shell quadrature; it is semi-analytic, not closed-form exact cell means. The gallery picture is a central section of one-dimensional spherical-radial data, not a two-dimensional Cartesian computation. Fixed-radius errors include point-source model discrepancy, so their refinement slope is not a pure spatial order; the paired-radius calculation is only a sensitivity diagnostic. Energy-normalized spherical similarity solution integrated independently of the FV solver. Reference resolution and shell quadrature are checked separately; selected pinned ExactPack point probes are an independent evaluator comparison, not a second numerical Euler engine. Finite deposition radius and grid error remain distinct. The fixed-radius point-source comparison includes model discrepancy; its refinement slope is not a pure spatial order. The paired-radius test does not fully separate deposition and PDE errors. Model identifier: euler. Reference formula: R_s(t)=beta*(E0*t^2/rho0)^(1/5), beta≈1.15166641793; D=2*R_s/(5*t); rho=rho0*G(r/R_s), u=D*V(r/R_s), p=rho0*D^2*P(r/R_s). Published parameters: {\"deposit_radius\": 0.03, \"energy\": 1.0, \"gamma\": 1.6666666666666667, \"geometry_dimension\": 3, \"p0\": 0.0, \"rho0\": 1.0, \"sensitivity_deposit_radius\": 0.015, \"time\": 0.05}.",
        "keywords": [
          "reference-solution",
          "sedov",
          "Sedov–Taylorの点爆発：エネルギー正規化した球対称自己相似解",
          "Sedov–Taylor point blast: energy-normalized spherical similarity solution",
          "nma-reference-solution-sedov"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Sedov–Taylor point blast: energy-normalized spherical similarity solution",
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
  "id": "nma-reference-solution-sedov",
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
    "sedov",
    "Sedov–Taylorの点爆発：エネルギー正規化した球対称自己相似解",
    "Sedov–Taylor point blast: energy-normalized spherical similarity solution",
    "nma-reference-solution-sedov"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Sedov–Taylor point blast: energy-normalized spherical similarity solution",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-sedov",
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

# Sedov–Taylor point blast: energy-normalized spherical similarity solution

NaN metadata entry for the reference solution "Sedov–Taylor point blast: energy-normalized spherical similarity solution". Ideal-gas Euler in spherical radial symmetry, gamma=5/3, ambient rho0=1 and p0=0, explosion energy E0=1, r in [0,1], t=0.05. The similarity reference describes ideal instantaneous point deposition. Finite-volume runs instead deposit energy inside radius 0.03, with a paired radius-0.015 sensitivity calculation. The reference uses a numerical similarity-ODE integration, a tiny-core regular asymptote and split shell quadrature; it is semi-analytic, not closed-form exact cell means. The gallery picture is a central section of one-dimensional spherical-radial data, not a two-dimensional Cartesian computation. Fixed-radius errors include point-source model discrepancy, so their refinement slope is not a pure spatial order; the paired-radius calculation is only a sensitivity diagnostic. Energy-normalized spherical similarity solution integrated independently of the FV solver. Reference resolution and shell quadrature are checked separately; selected pinned ExactPack point probes are an independent evaluator comparison, not a second numerical Euler engine. Finite deposition radius and grid error remain distinct. The fixed-radius point-source comparison includes model discrepancy; its refinement slope is not a pure spatial order. The paired-radius test does not fully separate deposition and PDE errors. Model identifier: euler. Reference formula: R_s(t)=beta*(E0*t^2/rho0)^(1/5), beta≈1.15166641793; D=2*R_s/(5*t); rho=rho0*G(r/R_s), u=D*V(r/R_s), p=rho0*D^2*P(r/R_s). Published parameters: {"deposit_radius": 0.03, "energy": 1.0, "gamma": 1.6666666666666667, "geometry_dimension": 3, "p0": 0.0, "rho0": 1.0, "sensitivity_deposit_radius": 0.015, "time": 0.05}.

## Identity and scope

- Card ID: nma-reference-solution-sedov
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/19
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Sedov–Taylorの点爆発：エネルギー正規化した球対称自己相似解



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
