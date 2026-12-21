---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Constraints,centre-of-mass removal and canonical statistics\". Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Dimensionless; masses 1/2/3 and kBT=1. Fixed linear constraints Cq=0 and CM⁻¹p=0; redundant rows are compared on the same tangent space. Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical. Reference type: semi-analytic. Model identifier: projected-canonical-model. Reference formula: Cq=0,\\quad CM^{-1}p=0,\\quad f=3-\\mathrm{rank}(C);\\quad \\mathrm{Cov}(p)=T(M-C^T(CM^{-1}C^T)^+C). Published parameters: {\"case_id\": \"projected-canonical-dof\", \"case_input_keys\": [\"constraints\"], \"inputs_sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/constraints\", \"member\": \"inputs.json\", \"registry_group\": \"thermostat-constraint-controls\", \"sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json\"}}."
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
    "legacy_id": "projected-canonical-dof",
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
      "en": "Constraints,centre-of-mass removal and canonical statistics",
      "ja": "拘束・重心除去と正準統計"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution projected-canonical-dof. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Dimensionless; masses 1/2/3 and kBT=1. Fixed linear constraints Cq=0 and CM⁻¹p=0; redundant rows are compared on the same tangent space.",
          "ja": "共通の調和ポテンシャル中の1次元3粒子で質量1/2/3、kBT=1。無拘束・COM・COM相対・冗長行の等価拘束で有効自由度3/2/1/1、各1,024標本を比較します。固定線形拘束Cq=0、CM⁻¹p=0を用い、冗長行は同じ接空間上で比較します。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Description lines29–38:kinetic temperature/effectiveDOF/constraint deduction/default translational subtraction.",
            "publication_year": 2026,
            "publication_year_display": "2026",
            "read_scope": "Description lines29–38:kinetic temperature/effectiveDOF/constraint deduction/default translational subtraction.",
            "review_level": "selected-primary-or-bibliographic-see-provenance",
            "role": "model-or-reference-source",
            "title": "LAMMPS,compute temp",
            "unread_limits": "Package source and simulations.",
            "url": "https://docs.lammps.org/compute_temp.html",
            "year_role": "documentation-version"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "SelectedpreprintAppendixA,A1-A7,OUradialrepresentationandchi-squarelaw;selectedcanonicalslice§IIA.",
            "publication_year": 2008,
            "publication_year_display": "2008",
            "read_scope": "SelectedpreprintAppendixA,A1-A7,OUradialrepresentationandchi-squarelaw;selectedcanonicalslice§IIA.",
            "review_level": "selected-primary-or-bibliographic-see-provenance",
            "role": "model-or-reference-source",
            "title": "Bussi,Donadio,Parrinello,Canonical sampling through velocity-rescaling",
            "unread_limits": "Most8-pagepaperandnumericalexamples;notapackagereproduction.",
            "url": "https://arxiv.org/pdf/0803.4060",
            "year_role": "preprint-version"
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
        "formula": "Cq=0,\\quad CM^{-1}p=0,\\quad f=3-\\mathrm{rank}(C);\\quad \\mathrm{Cov}(p)=T(M-C^T(CM^{-1}C^T)^+C)",
        "id": "projected-canonical-dof",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "projected-canonical-model",
        "parameters": {
          "case_id": "projected-canonical-dof",
          "case_input_keys": [
            "constraints"
          ],
          "inputs_sha256": "31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/constraints",
            "member": "inputs.json",
            "registry_group": "thermostat-constraint-controls",
            "sha256": "31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-thermostat-constraint-controls/#projected-canonical-dof",
          "ja": "/numerical-methods-atlas/ja/read/validation-thermostat-constraint-controls/#projected-canonical-dof"
        },
        "reference_scope": "Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja"
                },
                "id": "projected-canonical-dof",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "langevin-thermostat",
                  "stochastic-velocity-rescaling"
                ],
                "name": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics",
                  "ja": "拘束・重心除去と正準統計"
                },
                "scope": {
                  "en": "Separate effectiveDOF,momentum covariance,transient distributions and time correlations.",
                  "ja": "有効自由度、運動量共分散、過渡分布と時間相関を分けて検証します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=ja"
            },
            "id": "projected-canonical-dof",
            "image": {
              "caption": {
                "en": "Separate effectiveDOF,momentum covariance,transient distributions and time correlations. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
                "ja": "有効自由度、運動量共分散、過渡分布と時間相関を分けて検証します。 固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
              },
              "height": 942,
              "sha256": "1af28c5089da8b6a578920dbc16ea129fe71fa461d1114951d639038065181ab",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png",
              "width": 1914
            },
            "name": {
              "en": "Constraints,centre-of-mass removal and canonical statistics",
              "ja": "拘束・重心除去と正準統計"
            },
            "note": {
              "en": "These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
              "ja": "固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://docs.lammps.org/compute_temp.html",
          "https://arxiv.org/pdf/0803.4060",
          "https://doi.org/10.1214/aop/1176990746",
          "https://arxiv.org/pdf/2403.16651"
        ],
        "title": {
          "en": "Constraints,centre-of-mass removal and canonical statistics",
          "ja": "拘束・重心除去と正準統計"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/projected-canonical-dof/?lang=en#projected-canonical-dof-en-measurements",
          "ja": "/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja#projected-canonical-dof-ja-measurements"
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
        "pointer": "/cases/132",
        "record_sha256": "885a63a8bdc6b16c0fbbb5a79cdbeeb613af4f722aa3aded4cc441fe9fd898f4",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-thermostat-constraint-controls/#projected-canonical-dof",
      "ja": "/numerical-methods-atlas/ja/read/validation-thermostat-constraint-controls/#projected-canonical-dof"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Constraints,centre-of-mass removal and canonical statistics\". Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Dimensionless; masses 1/2/3 and kBT=1. Fixed linear constraints Cq=0 and CM⁻¹p=0; redundant rows are compared on the same tangent space. Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical. Reference type: semi-analytic. Model identifier: projected-canonical-model. Reference formula: Cq=0,\\quad CM^{-1}p=0,\\quad f=3-\\mathrm{rank}(C);\\quad \\mathrm{Cov}(p)=T(M-C^T(CM^{-1}C^T)^+C). Published parameters: {\"case_id\": \"projected-canonical-dof\", \"case_input_keys\": [\"constraints\"], \"inputs_sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/constraints\", \"member\": \"inputs.json\", \"registry_group\": \"thermostat-constraint-controls\", \"sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json\"}}.",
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
      "title": "Constraints,centre-of-mass removal and canonical statistics",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-projected-canonical-dof"
    },
    "coverage": "Resource metadata for reference-solution projected-canonical-dof. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_projected_canonical_dof.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-projected-canonical-dof-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Constraints,centre-of-mass removal and canonical statistics\". Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Dimensionless; masses 1/2/3 and kBT=1. Fixed linear constraints Cq=0 and CM⁻¹p=0; redundant rows are compared on the same tangent space. Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical. Reference type: semi-analytic. Model identifier: projected-canonical-model. Reference formula: Cq=0,\\quad CM^{-1}p=0,\\quad f=3-\\mathrm{rank}(C);\\quad \\mathrm{Cov}(p)=T(M-C^T(CM^{-1}C^T)^+C). Published parameters: {\"case_id\": \"projected-canonical-dof\", \"case_input_keys\": [\"constraints\"], \"inputs_sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/constraints\", \"member\": \"inputs.json\", \"registry_group\": \"thermostat-constraint-controls\", \"sha256\": \"31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "projected-canonical-dof",
          "拘束・重心除去と正準統計",
          "Constraints,centre-of-mass removal and canonical statistics",
          "nma-reference-solution-projected-canonical-dof"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Constraints,centre-of-mass removal and canonical statistics",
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
  "id": "nma-reference-solution-projected-canonical-dof",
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
    "projected-canonical-dof",
    "拘束・重心除去と正準統計",
    "Constraints,centre-of-mass removal and canonical statistics",
    "nma-reference-solution-projected-canonical-dof"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Constraints,centre-of-mass removal and canonical statistics",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-projected-canonical-dof",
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

# Constraints,centre-of-mass removal and canonical statistics

NaN metadata entry for the reference solution "Constraints,centre-of-mass removal and canonical statistics". Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Dimensionless; masses 1/2/3 and kBT=1. Fixed linear constraints Cq=0 and CM⁻¹p=0; redundant rows are compared on the same tangent space. Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical. Reference type: semi-analytic. Model identifier: projected-canonical-model. Reference formula: Cq=0,\quad CM^{-1}p=0,\quad f=3-\mathrm{rank}(C);\quad \mathrm{Cov}(p)=T(M-C^T(CM^{-1}C^T)^+C). Published parameters: {"case_id": "projected-canonical-dof", "case_input_keys": ["constraints"], "inputs_sha256": "31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/constraints", "member": "inputs.json", "registry_group": "thermostat-constraint-controls", "sha256": "31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-projected-canonical-dof
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/132
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

拘束・重心除去と正準統計



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
