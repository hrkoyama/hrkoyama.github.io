---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Authored continuum Fourier response for periodic 2D VET\". Static steady grey unit-periodic square; dimensionless st=4, ss=3, sa=1 and c=1, using point samples. q=1+0.3 cos(2pi x)+0.2 sin(2pi(x+y)). Space is2D, but directions cover full S2 and Dzz is retained. Positive prescribed isotropic source; physical angle space remains S2. Independent continuous angular integrals and scalar scattering feedback are evaluated analytically. A distinct fixed angular-integration component check qualifies the formulas. Finite-grid HO/LO solutions differ; their gap is retained. No general boundary, time-dependent, gas-coupled or AP claim. Model identifier: static-grey-variable-eddington-moments. Reference formula: For k>0: R=atan(k/st)/k, A=b/(1-ss*R), B=(1-st*R)/k, C=st*(1-st*R)/k^2, T=(R-C)/2. E=E0+Re(sum A*R*exp(i*k.x)); H=Re(sum -i*A*B*khat*exp(i*k.x)); K=E0*I3/3+Re(sum A*(T*I3+(C-T)*khat*khat^T)*exp(i*k.x)); D=K/E; E0=qmean/(st-ss). Published parameters: {\"angular_measure\": \"dOmega/(4pi)\", \"c\": 1.0, \"fixed_rows\": [{\"id\": \"space-coarse\", \"mu_order\": 12, \"phi_order\": 48, \"shape\": [17, 17]}, {\"id\": \"space-fine\", \"mu_order\": 12, \"phi_order\": 48, \"shape\": [33, 33]}, {\"id\": \"angle-probe\", \"mu_order\": 16, \"phi_order\": 64, \"shape\": [33, 33]}], \"source\": {\"mean\": 1.0, \"modes\": [{\"amplitude\": {\"imag\": 0.0, \"real\": 0.3}, \"wave_numbers\": [1, 0]}, {\"amplitude\": {\"imag\": -0.2, \"real\": 0.0}, \"wave_numbers\": [1, 1]}]}, \"spatial_samples\": \"point values i/N, not exact cell averages\", \"ss\": 3.0, \"st\": 4.0}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "vet-fourier-source2d",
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
      "en": "Authored continuum Fourier response for periodic 2D VET",
      "ja": "本例のために導出した周期2D VETの連続Fourier応答"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution vet-fourier-source2d. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Static steady grey unit-periodic square; dimensionless st=4, ss=3, sa=1 and c=1, using point samples. q=1+0.3 cos(2pi x)+0.2 sin(2pi(x+y)). Space is2D, but directions cover full S2 and Dzz is retained. Positive prescribed isotropic source; physical angle space remains S2.",
          "ja": "静止・定常・灰色の単位周期正方形。σt=4、σs=3、σa=1、c=1の無次元点値。q=1+0.3 cos(2πx)+0.2 sin(2π(x+y))。空間は2Dでも角度は全S²でDzzも保持します。 正の指定等方輻射源を使い、角度空間は球面S²を保ちます。"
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
        "dimension": 2,
        "field_type": "system",
        "formula": "For k>0: R=atan(k/st)/k, A=b/(1-ss*R), B=(1-st*R)/k, C=st*(1-st*R)/k^2, T=(R-C)/2. E=E0+Re(sum A*R*exp(i*k.x)); H=Re(sum -i*A*B*khat*exp(i*k.x)); K=E0*I3/3+Re(sum A*(T*I3+(C-T)*khat*khat^T)*exp(i*k.x)); D=K/E; E0=qmean/(st-ss).",
        "id": "vet-fourier-source2d",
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
              "mu_order": 12,
              "phi_order": 48,
              "shape": [
                17,
                17
              ]
            },
            {
              "id": "space-fine",
              "mu_order": 12,
              "phi_order": 48,
              "shape": [
                33,
                33
              ]
            },
            {
              "id": "angle-probe",
              "mu_order": 16,
              "phi_order": 64,
              "shape": [
                33,
                33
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
                  1,
                  0
                ]
              },
              {
                "amplitude": {
                  "imag": -0.2,
                  "real": 0.0
                },
                "wave_numbers": [
                  1,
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
          "en": "/numerical-methods-atlas/en/read/validation-variable-eddington-controls/#vet-fourier-source2d",
          "ja": "/numerical-methods-atlas/ja/read/validation-variable-eddington-controls/#vet-fourier-source2d"
        },
        "reference_class": "continuous-exact",
        "reference_scope": "Independent continuous angular integrals and scalar scattering feedback are evaluated analytically. A distinct fixed angular-integration component check qualifies the formulas. Finite-grid HO/LO solutions differ; their gap is retained. No general boundary, time-dependent, gas-coupled or AP claim.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/vet-fourier-source2d/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/vet-fourier-source2d/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/vet-fourier-source2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/vet-fourier-source2d/?lang=ja"
                },
                "id": "vet-fourier-source2d",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "variable-eddington-tensor"
                ],
                "name": {
                  "en": "Variable Eddington tensor: a periodic 2D nonparallel-source control",
                  "ja": "可変エディントンテンソル：周期2D非平行源の固定検証"
                },
                "scope": {
                  "en": "Use two nonparallel source modes to compute full-S2 angular moments and a3x3 tensor, then compare conservative moment equations including Dxy with a closed-form reference.",
                  "ja": "非平行な2つの源モードから全S²角度分布と3×3テンソルを求め、Dxyを含む保存的モーメント式と閉形式参照を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/vet-fourier-source2d/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/vet-fourier-source2d/?lang=ja"
            },
            "id": "vet-fourier-source2d",
            "image": {
              "caption": {
                "en": "Use two nonparallel source modes to compute full-S2 angular moments and a3x3 tensor, then compare conservative moment equations including Dxy with a closed-form reference. Pointwise M1 comparison is a closure diagnostic; no M1 PDE is solved. This is not a reproduction of Athena, short characteristics, shadows, crossing beams, RHD or boundary closures, and does not claim exact fixed-grid HO/LO agreement or universal convergence rates.",
                "ja": "非平行な2つの源モードから全S²角度分布と3×3テンソルを求め、Dxyを含む保存的モーメント式と閉形式参照を比較します。 局所M1との比較は閉包の点ごとの診断だけで、M1方程式は解きません。Athena・短い特性線法・影・交差ビーム・RHD・境界閉包の再現でもなく、固定格子でHO/LOの厳密一致や普遍的な収束率を主張しません。"
              },
              "height": 756,
              "sha256": "eb3792a2826a804fc272a86872f6ea33a45e455a4eff95ba0161bc526ac5a81a",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/results/vet-fourier-source2d.png",
              "width": 1687
            },
            "name": {
              "en": "Variable Eddington tensor: a periodic 2D nonparallel-source control",
              "ja": "可変エディントンテンソル：周期2D非平行源の固定検証"
            },
            "note": {
              "en": "The continuum-angle Fourier response to the prescribed positive isotropic source is an analytic reference for this same fixed problem. Keep point/face locations and complex phase distinct, retaining the independent HO/LO discretization gap. Pointwise M1 comparison is a closure diagnostic; no M1 PDE is solved. This is not a reproduction of Athena, short characteristics, shadows, crossing beams, RHD or boundary closures, and does not claim exact fixed-grid HO/LO agreement or universal convergence rates.",
              "ja": "正の指定等方輻射源に対する連続角度Fourier応答が、同じ固定問題の解析参照です。点値・面位置・複素位相を区別し、異なるHO/LO離散化の差は保存します。 局所M1との比較は閉包の点ごとの診断だけで、M1方程式は解きません。Athena・短い特性線法・影・交差ビーム・RHD・境界閉包の再現でもなく、固定格子でHO/LOの厳密一致や普遍的な収束率を主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/PROTOCOL.md",
          "https://hrkoyama.github.io/code/validated-examples/2026-11-26/variable-eddington-controls/analytic_reference.py"
        ],
        "title": {
          "en": "Authored continuum Fourier response for periodic 2D VET",
          "ja": "本例のために導出した周期2D VETの連続Fourier応答"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/vet-fourier-source2d/?lang=en#vet-fourier-source2d-en-measurements",
          "ja": "/numerical-methods-atlas/validation/vet-fourier-source2d/?lang=ja#vet-fourier-source2d-ja-measurements"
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
        "pointer": "/cases/139",
        "record_sha256": "fa86d8005a4c905b111682f5de25b3f31c9f1d9d324893a1d83b3e7c71046822",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-variable-eddington-controls/#vet-fourier-source2d",
      "ja": "/numerical-methods-atlas/ja/read/validation-variable-eddington-controls/#vet-fourier-source2d"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Authored continuum Fourier response for periodic 2D VET\". Static steady grey unit-periodic square; dimensionless st=4, ss=3, sa=1 and c=1, using point samples. q=1+0.3 cos(2pi x)+0.2 sin(2pi(x+y)). Space is2D, but directions cover full S2 and Dzz is retained. Positive prescribed isotropic source; physical angle space remains S2. Independent continuous angular integrals and scalar scattering feedback are evaluated analytically. A distinct fixed angular-integration component check qualifies the formulas. Finite-grid HO/LO solutions differ; their gap is retained. No general boundary, time-dependent, gas-coupled or AP claim. Model identifier: static-grey-variable-eddington-moments. Reference formula: For k>0: R=atan(k/st)/k, A=b/(1-ss*R), B=(1-st*R)/k, C=st*(1-st*R)/k^2, T=(R-C)/2. E=E0+Re(sum A*R*exp(i*k.x)); H=Re(sum -i*A*B*khat*exp(i*k.x)); K=E0*I3/3+Re(sum A*(T*I3+(C-T)*khat*khat^T)*exp(i*k.x)); D=K/E; E0=qmean/(st-ss). Published parameters: {\"angular_measure\": \"dOmega/(4pi)\", \"c\": 1.0, \"fixed_rows\": [{\"id\": \"space-coarse\", \"mu_order\": 12, \"phi_order\": 48, \"shape\": [17, 17]}, {\"id\": \"space-fine\", \"mu_order\": 12, \"phi_order\": 48, \"shape\": [33, 33]}, {\"id\": \"angle-probe\", \"mu_order\": 16, \"phi_order\": 64, \"shape\": [33, 33]}], \"source\": {\"mean\": 1.0, \"modes\": [{\"amplitude\": {\"imag\": 0.0, \"real\": 0.3}, \"wave_numbers\": [1, 0]}, {\"amplitude\": {\"imag\": -0.2, \"real\": 0.0}, \"wave_numbers\": [1, 1]}]}, \"spatial_samples\": \"point values i/N, not exact cell averages\", \"ss\": 3.0, \"st\": 4.0}.",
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
      "title": "Authored continuum Fourier response for periodic 2D VET",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-vet-fourier-source2d"
    },
    "coverage": "Resource metadata for reference-solution vet-fourier-source2d. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_vet_fourier_source2d.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-vet-fourier-source2d-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Authored continuum Fourier response for periodic 2D VET\". Static steady grey unit-periodic square; dimensionless st=4, ss=3, sa=1 and c=1, using point samples. q=1+0.3 cos(2pi x)+0.2 sin(2pi(x+y)). Space is2D, but directions cover full S2 and Dzz is retained. Positive prescribed isotropic source; physical angle space remains S2. Independent continuous angular integrals and scalar scattering feedback are evaluated analytically. A distinct fixed angular-integration component check qualifies the formulas. Finite-grid HO/LO solutions differ; their gap is retained. No general boundary, time-dependent, gas-coupled or AP claim. Model identifier: static-grey-variable-eddington-moments. Reference formula: For k>0: R=atan(k/st)/k, A=b/(1-ss*R), B=(1-st*R)/k, C=st*(1-st*R)/k^2, T=(R-C)/2. E=E0+Re(sum A*R*exp(i*k.x)); H=Re(sum -i*A*B*khat*exp(i*k.x)); K=E0*I3/3+Re(sum A*(T*I3+(C-T)*khat*khat^T)*exp(i*k.x)); D=K/E; E0=qmean/(st-ss). Published parameters: {\"angular_measure\": \"dOmega/(4pi)\", \"c\": 1.0, \"fixed_rows\": [{\"id\": \"space-coarse\", \"mu_order\": 12, \"phi_order\": 48, \"shape\": [17, 17]}, {\"id\": \"space-fine\", \"mu_order\": 12, \"phi_order\": 48, \"shape\": [33, 33]}, {\"id\": \"angle-probe\", \"mu_order\": 16, \"phi_order\": 64, \"shape\": [33, 33]}], \"source\": {\"mean\": 1.0, \"modes\": [{\"amplitude\": {\"imag\": 0.0, \"real\": 0.3}, \"wave_numbers\": [1, 0]}, {\"amplitude\": {\"imag\": -0.2, \"real\": 0.0}, \"wave_numbers\": [1, 1]}]}, \"spatial_samples\": \"point values i/N, not exact cell averages\", \"ss\": 3.0, \"st\": 4.0}.",
        "keywords": [
          "reference-solution",
          "vet-fourier-source2d",
          "本例のために導出した周期2D VETの連続Fourier応答",
          "Authored continuum Fourier response for periodic 2D VET",
          "nma-reference-solution-vet-fourier-source2d"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Authored continuum Fourier response for periodic 2D VET",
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
  "id": "nma-reference-solution-vet-fourier-source2d",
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
    "vet-fourier-source2d",
    "本例のために導出した周期2D VETの連続Fourier応答",
    "Authored continuum Fourier response for periodic 2D VET",
    "nma-reference-solution-vet-fourier-source2d"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Authored continuum Fourier response for periodic 2D VET",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-vet-fourier-source2d",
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

# Authored continuum Fourier response for periodic 2D VET

NaN metadata entry for the reference solution "Authored continuum Fourier response for periodic 2D VET". Static steady grey unit-periodic square; dimensionless st=4, ss=3, sa=1 and c=1, using point samples. q=1+0.3 cos(2pi x)+0.2 sin(2pi(x+y)). Space is2D, but directions cover full S2 and Dzz is retained. Positive prescribed isotropic source; physical angle space remains S2. Independent continuous angular integrals and scalar scattering feedback are evaluated analytically. A distinct fixed angular-integration component check qualifies the formulas. Finite-grid HO/LO solutions differ; their gap is retained. No general boundary, time-dependent, gas-coupled or AP claim. Model identifier: static-grey-variable-eddington-moments. Reference formula: For k>0: R=atan(k/st)/k, A=b/(1-ss*R), B=(1-st*R)/k, C=st*(1-st*R)/k^2, T=(R-C)/2. E=E0+Re(sum A*R*exp(i*k.x)); H=Re(sum -i*A*B*khat*exp(i*k.x)); K=E0*I3/3+Re(sum A*(T*I3+(C-T)*khat*khat^T)*exp(i*k.x)); D=K/E; E0=qmean/(st-ss). Published parameters: {"angular_measure": "dOmega/(4pi)", "c": 1.0, "fixed_rows": [{"id": "space-coarse", "mu_order": 12, "phi_order": 48, "shape": [17, 17]}, {"id": "space-fine", "mu_order": 12, "phi_order": 48, "shape": [33, 33]}, {"id": "angle-probe", "mu_order": 16, "phi_order": 64, "shape": [33, 33]}], "source": {"mean": 1.0, "modes": [{"amplitude": {"imag": 0.0, "real": 0.3}, "wave_numbers": [1, 0]}, {"amplitude": {"imag": -0.2, "real": 0.0}, "wave_numbers": [1, 1]}]}, "spatial_samples": "point values i/N, not exact cell averages", "ss": 3.0, "st": 4.0}.

## Identity and scope

- Card ID: nma-reference-solution-vet-fourier-source2d
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/139
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

本例のために導出した周期2D VETの連続Fourier応答



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
