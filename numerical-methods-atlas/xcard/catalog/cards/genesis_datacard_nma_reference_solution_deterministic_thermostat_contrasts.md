---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"NH,chains,weak coupling and fixed-speed contrasts\". Fix unit masses,kBT1,frequencies1/1.7 and quartic0/.2. Compare NH1,NHC3,Berendsen and fixed-speed baths at two couplings/two steps with256canonical and128heated replicas. Dimensionless, unit masses, kBT=1, frequencies 1/1.7; Q1=2tau², Qj=tau². Two-mode initial-value problem without spatial boundaries; fixed canonical/heated ensembles. Separately test physical reversal,Hext derivative,phi1,local weak-coupling inverses and noninjective rescaling. Retain four distributions,fluctuations,signed correlations and unresolved DKW precision at time20. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity. Reference type: semi-analytic. Model identifier: finite-mode-thermostat-model. Reference formula: \\dot p=-\\nabla U-\\xi_1p,\\quad\\dot\\xi_1=(2K-fT)/Q_1-\\xi_2\\xi_1;\\quad H_{ext}=H+\\sum_jQ_j\\xi_j^2/2+fT\\eta_1+T\\sum_{j>1}\\eta_j. Published parameters: {\"case_id\": \"deterministic-thermostat-contrasts\", \"case_input_keys\": [\"deterministic\", \"correlation_resolution\"], \"inputs_sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/deterministic\", \"member\": \"inputs.json\", \"registry_group\": \"thermostat-constraint-controls\", \"sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json\"}}."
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
    "legacy_id": "deterministic-thermostat-contrasts",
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
      "en": "NH,chains,weak coupling and fixed-speed contrasts",
      "ja": "NH・chain・弱結合・速度固定の比較"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution deterministic-thermostat-contrasts. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Fix unit masses,kBT1,frequencies1/1.7 and quartic0/.2. Compare NH1,NHC3,Berendsen and fixed-speed baths at two couplings/two steps with256canonical and128heated replicas. Dimensionless, unit masses, kBT=1, frequencies 1/1.7; Q1=2tau², Qj=tau². Two-mode initial-value problem without spatial boundaries; fixed canonical/heated ensembles.",
          "ja": "質量1、kBT=1、振動数1/1.7、四次係数0/0.2。NH1・NHC3・Berendsen・固定速さの熱浴を、2結合・2刻み、正準256/加熱128標本で比較します。無次元でQ1=2τ²、Qj=τ²。空間境界のない2モード初期値問題で、正準・加熱アンサンブルを固定します。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Selected temperature coupling equations43/47–53 and NH/NHC mass-period conventions. Authored xi velocity convention and exact frozen subflows independently derived.",
            "publication_year": 2026,
            "publication_year_display": "2026",
            "read_scope": "Selected temperature coupling equations43/47–53 and NH/NHC mass-period conventions. Authored xi velocity convention and exact frozen subflows independently derived.",
            "review_level": "selected-primary-or-bibliographic-see-provenance",
            "role": "model-or-reference-source",
            "title": "GROMACS2026.4,Temperature coupling",
            "unread_limits": "Original NH/MKT papers, package code, rest of manual.",
            "url": "https://manual.gromacs.org/current/reference-manual/algorithms/molecular-dynamics.html",
            "year_role": "documentation-version"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "SelectedoriginalabstracttwosidedCDFbound2exp(-2lambda²),IIDassumptionandunrestrictedlambda. Author-uploadedprimaryarticlepage identifiesMassartupload2014.",
            "publication_year": 1990,
            "publication_year_display": "1990",
            "read_scope": "SelectedoriginalabstracttwosidedCDFbound2exp(-2lambda²),IIDassumptionandunrestrictedlambda. Author-uploadedprimaryarticlepage identifiesMassartupload2014.",
            "review_level": "selected-primary-abstract",
            "role": "model-or-reference-source",
            "title": "Massart(1990),The Tight Constant in the Dvoretzky–Kiefer–Wolfowitz Inequality",
            "unread_limits": "Originalproof/fullbody. OfficialProjectEuclidentryreturnedonlyanti-botiframe;noofficialbodyaccessclaim.",
            "url": "https://doi.org/10.1214/aop/1176990746",
            "year_role": "publication"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "SelectedPDFtextpp1–3:IIDpopulation/empiricalCDFdefinition,Theorem1,Corollary1andCorollary2andMassartcomparison. Supportsfinite-nCDFconcentration;notwhole11-pageproof.",
            "publication_year": 2024,
            "publication_year_display": "2024",
            "read_scope": "SelectedPDFtextpp1–3:IIDpopulation/empiricalCDFdefinition,Theorem1,Corollary1andCorollary2andMassartcomparison. Supportsfinite-nCDFconcentration;notwhole11-pageproof.",
            "review_level": "selected-primary-theorem",
            "role": "model-or-reference-source",
            "title": "Reeve(2024),A short proof of the Dvoretzky–Kiefer–Wolfowitz–Massart inequality",
            "unread_limits": "Detailedproofs/technicallemmas/restofthepaper. HTMLv2locator404;PDFv1used.",
            "url": "https://arxiv.org/pdf/2403.16651",
            "year_role": "preprint-version"
          }
        ],
        "components": [
          "saved numerical state",
          "independent exact or numerical reference",
          "errors and original study goals"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-ivp",
        "field_type": "system",
        "formula": "\\dot p=-\\nabla U-\\xi_1p,\\quad\\dot\\xi_1=(2K-fT)/Q_1-\\xi_2\\xi_1;\\quad H_{ext}=H+\\sum_jQ_j\\xi_j^2/2+fT\\eta_1+T\\sum_{j>1}\\eta_j",
        "id": "deterministic-thermostat-contrasts",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "finite-mode-thermostat-model",
        "parameters": {
          "case_id": "deterministic-thermostat-contrasts",
          "case_input_keys": [
            "deterministic",
            "correlation_resolution"
          ],
          "inputs_sha256": "31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/deterministic",
            "member": "inputs.json",
            "registry_group": "thermostat-constraint-controls",
            "sha256": "31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-thermostat-constraint-controls/#deterministic-thermostat-contrasts",
          "ja": "/numerical-methods-atlas/ja/read/validation-thermostat-constraint-controls/#deterministic-thermostat-contrasts"
        },
        "reference_scope": "Separately test physical reversal,Hext derivative,phi1,local weak-coupling inverses and noninjective rescaling. Retain four distributions,fluctuations,signed correlations and unresolved DKW precision at time20. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-quartic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-quartic/?lang=ja"
                },
                "id": "csvr-langevin-quartic",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "stochastic-velocity-rescaling",
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
                  "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較"
                },
                "scope": {
                  "en": "Compare CSVR and Langevin distributions, temperature/energy fluctuations and correlations for two weakly quartic modes. Independent Boltzmann quadrature provides equilibrium references.",
                  "ja": "弱い四次ポテンシャルを持つ2自由度で、CSVRとLangevinの分布・温度とエネルギーの揺らぎ・相関を比較。正準分布を独立なBoltzmann求積から得ます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=ja"
                },
                "id": "deterministic-thermostat-contrasts",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "nose-hoover",
                  "nose-hoover-chains",
                  "berendsen-thermostat",
                  "velocity-rescaling"
                ],
                "name": {
                  "en": "NH,chains,weak coupling and fixed-speed contrasts",
                  "ja": "NH・chain・弱結合・速度固定の比較"
                },
                "scope": {
                  "en": "Compare distributions,fluctuations and correlations as well as mean temperature on the same two-mode systems.",
                  "ja": "同じ2モード系で、温度平均に加えて分布・揺らぎ・相関を比べます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=ja"
            },
            "id": "thermostatted-quartic",
            "image": {
              "caption": {
                "en": "Compare CSVR and Langevin distributions, temperature/energy fluctuations and correlations for two weakly quartic modes. Independent Boltzmann quadrature provides equilibrium references.",
                "ja": "弱い四次ポテンシャルを持つ2自由度で、CSVRとLangevinの分布・温度とエネルギーの揺らぎ・相関を比較。正準分布を独立なBoltzmann求積から得ます。"
              },
              "height": 936,
              "sha256": "6e1ace5cfef29d49e7e500f46acfb64d481d57faf2869598effb70947719952a",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-quartic.png",
              "width": 1690
            },
            "name": {
              "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
              "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較"
            },
            "note": {
              "en": "Same two-mode quartic system plus a harmonic control; short-time and finite-sample deterministic-bath comparisons.",
              "ja": "同じ2モード四次系と調和対照。決定論的浴の短時間・有限標本比較。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://manual.gromacs.org/current/reference-manual/algorithms/molecular-dynamics.html",
          "https://doi.org/10.1214/aop/1176990746",
          "https://arxiv.org/pdf/2403.16651"
        ],
        "title": {
          "en": "NH,chains,weak coupling and fixed-speed contrasts",
          "ja": "NH・chain・弱結合・速度固定の比較"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=en#deterministic-thermostat-contrasts-en-measurements",
          "ja": "/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=ja#deterministic-thermostat-contrasts-ja-measurements"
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
        "pointer": "/cases/131",
        "record_sha256": "50f96b2f4d27c419a8882954d48c3db076217c512cb341c98d02115e4b292425",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-thermostat-constraint-controls/#deterministic-thermostat-contrasts",
      "ja": "/numerical-methods-atlas/ja/read/validation-thermostat-constraint-controls/#deterministic-thermostat-contrasts"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"NH,chains,weak coupling and fixed-speed contrasts\". Fix unit masses,kBT1,frequencies1/1.7 and quartic0/.2. Compare NH1,NHC3,Berendsen and fixed-speed baths at two couplings/two steps with256canonical and128heated replicas. Dimensionless, unit masses, kBT=1, frequencies 1/1.7; Q1=2tau², Qj=tau². Two-mode initial-value problem without spatial boundaries; fixed canonical/heated ensembles. Separately test physical reversal,Hext derivative,phi1,local weak-coupling inverses and noninjective rescaling. Retain four distributions,fluctuations,signed correlations and unresolved DKW precision at time20. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity. Reference type: semi-analytic. Model identifier: finite-mode-thermostat-model. Reference formula: \\dot p=-\\nabla U-\\xi_1p,\\quad\\dot\\xi_1=(2K-fT)/Q_1-\\xi_2\\xi_1;\\quad H_{ext}=H+\\sum_jQ_j\\xi_j^2/2+fT\\eta_1+T\\sum_{j>1}\\eta_j. Published parameters: {\"case_id\": \"deterministic-thermostat-contrasts\", \"case_input_keys\": [\"deterministic\", \"correlation_resolution\"], \"inputs_sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/deterministic\", \"member\": \"inputs.json\", \"registry_group\": \"thermostat-constraint-controls\", \"sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json\"}}.",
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
      "title": "NH,chains,weak coupling and fixed-speed contrasts",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-deterministic-thermostat-contrasts"
    },
    "coverage": "Resource metadata for reference-solution deterministic-thermostat-contrasts. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_deterministic_thermostat_contrasts.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-deterministic-thermostat-contrasts-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"NH,chains,weak coupling and fixed-speed contrasts\". Fix unit masses,kBT1,frequencies1/1.7 and quartic0/.2. Compare NH1,NHC3,Berendsen and fixed-speed baths at two couplings/two steps with256canonical and128heated replicas. Dimensionless, unit masses, kBT=1, frequencies 1/1.7; Q1=2tau², Qj=tau². Two-mode initial-value problem without spatial boundaries; fixed canonical/heated ensembles. Separately test physical reversal,Hext derivative,phi1,local weak-coupling inverses and noninjective rescaling. Retain four distributions,fluctuations,signed correlations and unresolved DKW precision at time20. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity. Reference type: semi-analytic. Model identifier: finite-mode-thermostat-model. Reference formula: \\dot p=-\\nabla U-\\xi_1p,\\quad\\dot\\xi_1=(2K-fT)/Q_1-\\xi_2\\xi_1;\\quad H_{ext}=H+\\sum_jQ_j\\xi_j^2/2+fT\\eta_1+T\\sum_{j>1}\\eta_j. Published parameters: {\"case_id\": \"deterministic-thermostat-contrasts\", \"case_input_keys\": [\"deterministic\", \"correlation_resolution\"], \"inputs_sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/deterministic\", \"member\": \"inputs.json\", \"registry_group\": \"thermostat-constraint-controls\", \"sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "deterministic-thermostat-contrasts",
          "NH・chain・弱結合・速度固定の比較",
          "NH,chains,weak coupling and fixed-speed contrasts",
          "nma-reference-solution-deterministic-thermostat-contrasts"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "NH,chains,weak coupling and fixed-speed contrasts",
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
  "id": "nma-reference-solution-deterministic-thermostat-contrasts",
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
    "deterministic-thermostat-contrasts",
    "NH・chain・弱結合・速度固定の比較",
    "NH,chains,weak coupling and fixed-speed contrasts",
    "nma-reference-solution-deterministic-thermostat-contrasts"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "NH,chains,weak coupling and fixed-speed contrasts",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-deterministic-thermostat-contrasts",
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

# NH,chains,weak coupling and fixed-speed contrasts

NaN metadata entry for the reference solution "NH,chains,weak coupling and fixed-speed contrasts". Fix unit masses,kBT1,frequencies1/1.7 and quartic0/.2. Compare NH1,NHC3,Berendsen and fixed-speed baths at two couplings/two steps with256canonical and128heated replicas. Dimensionless, unit masses, kBT=1, frequencies 1/1.7; Q1=2tau², Qj=tau². Two-mode initial-value problem without spatial boundaries; fixed canonical/heated ensembles. Separately test physical reversal,Hext derivative,phi1,local weak-coupling inverses and noninjective rescaling. Retain four distributions,fluctuations,signed correlations and unresolved DKW precision at time20. This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity. Reference type: semi-analytic. Model identifier: finite-mode-thermostat-model. Reference formula: \dot p=-\nabla U-\xi_1p,\quad\dot\xi_1=(2K-fT)/Q_1-\xi_2\xi_1;\quad H_{ext}=H+\sum_jQ_j\xi_j^2/2+fT\eta_1+T\sum_{j>1}\eta_j. Published parameters: {"case_id": "deterministic-thermostat-contrasts", "case_input_keys": ["deterministic", "correlation_resolution"], "inputs_sha256": "31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/deterministic", "member": "inputs.json", "registry_group": "thermostat-constraint-controls", "sha256": "31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-deterministic-thermostat-contrasts
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/131
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

NH・chain・弱結合・速度固定の比較



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
