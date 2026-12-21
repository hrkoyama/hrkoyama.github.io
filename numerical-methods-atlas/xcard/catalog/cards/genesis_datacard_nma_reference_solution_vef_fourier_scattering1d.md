---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Authored continuum Fourier response for periodic 1D VEF\". Static steady grey unit-periodic interval; dimensionless st=4, ss=3, sa=1 and c=1. q=1+0.3 cos(2pi x), sampled as point values at x_i=i/N. Angular averages use (1/2) integral I dmu. Positive prescribed isotropic source; physical angle space remains S2. Independent continuous angular integrals and scalar scattering feedback are evaluated analytically. A distinct fixed angular-integration component check qualifies the formulas. Finite-grid HO/LO solutions differ; their gap is retained. No general boundary, time-dependent, gas-coupled or AP claim. Model identifier: static-grey-variable-eddington-moments. Reference formula: For k>0: R=atan(k/st)/k, A=b/(1-ss*R), B=(1-st*R)/k, C=st*(1-st*R)/k^2, T=(R-C)/2. E=E0+Re(sum A*R*exp(i*k.x)); H=Re(sum -i*A*B*khat*exp(i*k.x)); K=E0*I3/3+Re(sum A*(T*I3+(C-T)*khat*khat^T)*exp(i*k.x)); D=K/E; E0=qmean/(st-ss). Published parameters: {\"angular_measure\": \"dOmega/(4pi)\", \"c\": 1.0, \"fixed_rows\": [{\"id\": \"space-coarse\", \"mu_order\": 32, \"shape\": [33]}, {\"id\": \"space-fine\", \"mu_order\": 32, \"shape\": [65]}, {\"id\": \"angle-probe\", \"mu_order\": 64, \"shape\": [65]}], \"source\": {\"mean\": 1.0, \"modes\": [{\"amplitude\": {\"imag\": 0.0, \"real\": 0.3}, \"wave_numbers\": [1]}]}, \"spatial_samples\": \"point values i/N, not exact cell averages\", \"ss\": 3.0, \"st\": 4.0}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "vef-fourier-scattering1d",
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
      "en": "Authored continuum Fourier response for periodic 1D VEF",
      "ja": "本例のために導出した周期1D VEFの連続Fourier応答"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution vef-fourier-scattering1d. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Static steady grey unit-periodic interval; dimensionless st=4, ss=3, sa=1 and c=1. q=1+0.3 cos(2pi x), sampled as point values at x_i=i/N. Angular averages use (1/2) integral I dmu. Positive prescribed isotropic source; physical angle space remains S2.",
          "ja": "静止・定常・灰色の単位周期区間。無次元でσt=4、σs=3、σa=1、c=1。q=1+0.3 cos(2πx)、x_i=i/Nの点値です。角度平均は(1/2)∫I dμで規格化します。 正の指定等方輻射源を使い、角度空間は球面S²を保ちます。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Derived for these prescribed sources; not a paper benchmark or an ExactPack table. Primary closure code does not import the analytic oracle.",
            "role": "authored-independent-analytic-derivation",
            "title": "Atlas periodic Fourier-response derivation",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/PROTOCOL.md"
          },
          {
            "note": "Section2, PDFpp3–4: transport Eq1, moment equations Eq2, angular tensor and boundary factor Eq3, fixed-point steps. Introduction on independent spatial discretizations also read.",
            "role": "method-context-not-reference-data",
            "title": "High-Order Mixed Finite Element Variable Eddington Factor Methods",
            "url": "https://arxiv.org/pdf/2301.04758"
          }
        ],
        "components": [
          "E",
          "Hx",
          "Hy",
          "Hz",
          "Kxx",
          "Kxy",
          "Kyy",
          "Kzz"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "For k>0: R=atan(k/st)/k, A=b/(1-ss*R), B=(1-st*R)/k, C=st*(1-st*R)/k^2, T=(R-C)/2. E=E0+Re(sum A*R*exp(i*k.x)); H=Re(sum -i*A*B*khat*exp(i*k.x)); K=E0*I3/3+Re(sum A*(T*I3+(C-T)*khat*khat^T)*exp(i*k.x)); D=K/E; E0=qmean/(st-ss).",
        "id": "vef-fourier-scattering1d",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "static-grey-variable-eddington-moments",
        "parameters": {
          "angular_measure": "dOmega/(4pi)",
          "c": 1.0,
          "fixed_rows": [
            {
              "id": "space-coarse",
              "mu_order": 32,
              "shape": [
                33
              ]
            },
            {
              "id": "space-fine",
              "mu_order": 32,
              "shape": [
                65
              ]
            },
            {
              "id": "angle-probe",
              "mu_order": 64,
              "shape": [
                65
              ]
            }
          ],
          "source": {
            "mean": 1.0,
            "modes": [
              {
                "amplitude": {
                  "imag": 0.0,
                  "real": 0.3
                },
                "wave_numbers": [
                  1
                ]
              }
            ]
          },
          "spatial_samples": "point values i/N, not exact cell averages",
          "ss": 3.0,
          "st": 4.0
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-variable-eddington-controls/#vef-fourier-scattering1d",
          "ja": "/numerical-methods-atlas/ja/read/validation-variable-eddington-controls/#vef-fourier-scattering1d"
        },
        "reference_class": "continuous-exact",
        "reference_scope": "Independent continuous angular integrals and scalar scattering feedback are evaluated analytically. A distinct fixed angular-integration component check qualifies the formulas. Finite-grid HO/LO solutions differ; their gap is retained. No general boundary, time-dependent, gas-coupled or AP claim.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/vef-fourier-scattering1d/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/vef-fourier-scattering1d/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/vef-fourier-scattering1d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/vef-fourier-scattering1d/?lang=ja"
                },
                "id": "vef-fourier-scattering1d",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "variable-eddington-factor"
                ],
                "name": {
                  "en": "Variable Eddington factor: a periodic 1D scattering-source control",
                  "ja": "可変エディントン因子：周期1D散乱源の固定検証"
                },
                "scope": {
                  "en": "Iteratively couple formal angular transport to independent moment equations and compare the spatially varying factor f with a closed-form reference.",
                  "ja": "形式的な角度輸送と独立なモーメント方程式を反復結合し、位置で変わる因子fを閉形式参照と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/vef-fourier-scattering1d/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/vef-fourier-scattering1d/?lang=ja"
            },
            "id": "vef-fourier-scattering1d",
            "image": {
              "caption": {
                "en": "Iteratively couple formal angular transport to independent moment equations and compare the spatially varying factor f with a closed-form reference. Position x and angular cosine mu are not two spatial dimensions. This periodic homogeneous educational control does not validate inflow boundaries, time evolution, material/fluid coupling, nonlinear FLD, general AP properties or speedup.",
                "ja": "形式的な角度輸送と独立なモーメント方程式を反復結合し、位置で変わる因子fを閉形式参照と比較します。 図の横軸xと角度余弦μは2つの空間次元ではありません。周期・一様係数の教育例で、流入境界、時間発展、物質・流体結合、非線形FLD、一般AP性や速度向上は検証しません。"
              },
              "height": 985,
              "sha256": "bf8f354b57aad3bdd6ef72d861b12f04b5369c173b26995502a32d96a7e0d103",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/results/vef-fourier-scattering1d.png",
              "width": 1417
            },
            "name": {
              "en": "Variable Eddington factor: a periodic 1D scattering-source control",
              "ja": "可変エディントン因子：周期1D散乱源の固定検証"
            },
            "note": {
              "en": "The continuum-angle Fourier response to the prescribed positive isotropic source is an analytic reference for this same fixed problem. Keep point/face locations and complex phase distinct, retaining the independent HO/LO discretization gap. Position x and angular cosine mu are not two spatial dimensions. This periodic homogeneous educational control does not validate inflow boundaries, time evolution, material/fluid coupling, nonlinear FLD, general AP properties or speedup.",
              "ja": "正の指定等方輻射源に対する連続角度Fourier応答が、同じ固定問題の解析参照です。点値・面位置・複素位相を区別し、異なるHO/LO離散化の差は保存します。 図の横軸xと角度余弦μは2つの空間次元ではありません。周期・一様係数の教育例で、流入境界、時間発展、物質・流体結合、非線形FLD、一般AP性や速度向上は検証しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/PROTOCOL.md",
          "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/analytic_reference.py"
        ],
        "title": {
          "en": "Authored continuum Fourier response for periodic 1D VEF",
          "ja": "本例のために導出した周期1D VEFの連続Fourier応答"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/vef-fourier-scattering1d/?lang=en#vef-fourier-scattering1d-en-measurements",
          "ja": "/numerical-methods-atlas/validation/vef-fourier-scattering1d/?lang=ja#vef-fourier-scattering1d-ja-measurements"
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
        "pointer": "/cases/138",
        "record_sha256": "1125ce3ca1bcddbd64fe58b0bd3ab6234cae0942c974d70a7c3153d51f45b774",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-variable-eddington-controls/#vef-fourier-scattering1d",
      "ja": "/numerical-methods-atlas/ja/read/validation-variable-eddington-controls/#vef-fourier-scattering1d"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Authored continuum Fourier response for periodic 1D VEF\". Static steady grey unit-periodic interval; dimensionless st=4, ss=3, sa=1 and c=1. q=1+0.3 cos(2pi x), sampled as point values at x_i=i/N. Angular averages use (1/2) integral I dmu. Positive prescribed isotropic source; physical angle space remains S2. Independent continuous angular integrals and scalar scattering feedback are evaluated analytically. A distinct fixed angular-integration component check qualifies the formulas. Finite-grid HO/LO solutions differ; their gap is retained. No general boundary, time-dependent, gas-coupled or AP claim. Model identifier: static-grey-variable-eddington-moments. Reference formula: For k>0: R=atan(k/st)/k, A=b/(1-ss*R), B=(1-st*R)/k, C=st*(1-st*R)/k^2, T=(R-C)/2. E=E0+Re(sum A*R*exp(i*k.x)); H=Re(sum -i*A*B*khat*exp(i*k.x)); K=E0*I3/3+Re(sum A*(T*I3+(C-T)*khat*khat^T)*exp(i*k.x)); D=K/E; E0=qmean/(st-ss). Published parameters: {\"angular_measure\": \"dOmega/(4pi)\", \"c\": 1.0, \"fixed_rows\": [{\"id\": \"space-coarse\", \"mu_order\": 32, \"shape\": [33]}, {\"id\": \"space-fine\", \"mu_order\": 32, \"shape\": [65]}, {\"id\": \"angle-probe\", \"mu_order\": 64, \"shape\": [65]}], \"source\": {\"mean\": 1.0, \"modes\": [{\"amplitude\": {\"imag\": 0.0, \"real\": 0.3}, \"wave_numbers\": [1]}]}, \"spatial_samples\": \"point values i/N, not exact cell averages\", \"ss\": 3.0, \"st\": 4.0}.",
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
      "title": "Authored continuum Fourier response for periodic 1D VEF",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-vef-fourier-scattering1d"
    },
    "coverage": "Resource metadata for reference-solution vef-fourier-scattering1d. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_vef_fourier_scattering1d.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-vef-fourier-scattering1d-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Authored continuum Fourier response for periodic 1D VEF\". Static steady grey unit-periodic interval; dimensionless st=4, ss=3, sa=1 and c=1. q=1+0.3 cos(2pi x), sampled as point values at x_i=i/N. Angular averages use (1/2) integral I dmu. Positive prescribed isotropic source; physical angle space remains S2. Independent continuous angular integrals and scalar scattering feedback are evaluated analytically. A distinct fixed angular-integration component check qualifies the formulas. Finite-grid HO/LO solutions differ; their gap is retained. No general boundary, time-dependent, gas-coupled or AP claim. Model identifier: static-grey-variable-eddington-moments. Reference formula: For k>0: R=atan(k/st)/k, A=b/(1-ss*R), B=(1-st*R)/k, C=st*(1-st*R)/k^2, T=(R-C)/2. E=E0+Re(sum A*R*exp(i*k.x)); H=Re(sum -i*A*B*khat*exp(i*k.x)); K=E0*I3/3+Re(sum A*(T*I3+(C-T)*khat*khat^T)*exp(i*k.x)); D=K/E; E0=qmean/(st-ss). Published parameters: {\"angular_measure\": \"dOmega/(4pi)\", \"c\": 1.0, \"fixed_rows\": [{\"id\": \"space-coarse\", \"mu_order\": 32, \"shape\": [33]}, {\"id\": \"space-fine\", \"mu_order\": 32, \"shape\": [65]}, {\"id\": \"angle-probe\", \"mu_order\": 64, \"shape\": [65]}], \"source\": {\"mean\": 1.0, \"modes\": [{\"amplitude\": {\"imag\": 0.0, \"real\": 0.3}, \"wave_numbers\": [1]}]}, \"spatial_samples\": \"point values i/N, not exact cell averages\", \"ss\": 3.0, \"st\": 4.0}.",
        "keywords": [
          "reference-solution",
          "vef-fourier-scattering1d",
          "本例のために導出した周期1D VEFの連続Fourier応答",
          "Authored continuum Fourier response for periodic 1D VEF",
          "nma-reference-solution-vef-fourier-scattering1d"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Authored continuum Fourier response for periodic 1D VEF",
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
  "id": "nma-reference-solution-vef-fourier-scattering1d",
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
    "vef-fourier-scattering1d",
    "本例のために導出した周期1D VEFの連続Fourier応答",
    "Authored continuum Fourier response for periodic 1D VEF",
    "nma-reference-solution-vef-fourier-scattering1d"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Authored continuum Fourier response for periodic 1D VEF",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-vef-fourier-scattering1d",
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

# Authored continuum Fourier response for periodic 1D VEF

NaN metadata entry for the reference solution "Authored continuum Fourier response for periodic 1D VEF". Static steady grey unit-periodic interval; dimensionless st=4, ss=3, sa=1 and c=1. q=1+0.3 cos(2pi x), sampled as point values at x_i=i/N. Angular averages use (1/2) integral I dmu. Positive prescribed isotropic source; physical angle space remains S2. Independent continuous angular integrals and scalar scattering feedback are evaluated analytically. A distinct fixed angular-integration component check qualifies the formulas. Finite-grid HO/LO solutions differ; their gap is retained. No general boundary, time-dependent, gas-coupled or AP claim. Model identifier: static-grey-variable-eddington-moments. Reference formula: For k>0: R=atan(k/st)/k, A=b/(1-ss*R), B=(1-st*R)/k, C=st*(1-st*R)/k^2, T=(R-C)/2. E=E0+Re(sum A*R*exp(i*k.x)); H=Re(sum -i*A*B*khat*exp(i*k.x)); K=E0*I3/3+Re(sum A*(T*I3+(C-T)*khat*khat^T)*exp(i*k.x)); D=K/E; E0=qmean/(st-ss). Published parameters: {"angular_measure": "dOmega/(4pi)", "c": 1.0, "fixed_rows": [{"id": "space-coarse", "mu_order": 32, "shape": [33]}, {"id": "space-fine", "mu_order": 32, "shape": [65]}, {"id": "angle-probe", "mu_order": 64, "shape": [65]}], "source": {"mean": 1.0, "modes": [{"amplitude": {"imag": 0.0, "real": 0.3}, "wave_numbers": [1]}]}, "spatial_samples": "point values i/N, not exact cell averages", "ss": 3.0, "st": 4.0}.

## Identity and scope

- Card ID: nma-reference-solution-vef-fourier-scattering1d
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/138
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

本例のために導出した周期1D VEFの連続Fourier応答



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
