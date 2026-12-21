---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Immigration–death SSA: exact transient laws\". Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record. Integer particle counts and a fixed time unit; death rate 1 per particle and immigration rate 6. Nonnegative integer counts; death propensity vanishes at N=0. Qualify exact Binomial-plus-Poisson transients with directed80/120digit intervals and tail bounds. Combine20DKW and20exact-sum mean goals under nominal union bound0.01; retain five-SE variance goals separately. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble. The nominal union bound 0.01 covers only 20 DKW plus 20 exact-sum mean goals. Twenty variance five-SE goals are separate; no PRNG/software-wide coverage theorem is claimed. Reference type: analytic. Model identifier: immigration-death-model. Reference formula: \\varnothing\\xrightarrow{6}N,\\qquad N\\xrightarrow{N} \\varnothing;\\quad N(t)\\mid N(0)=n_0\\;\\overset d=\\mathrm{Bin}(n_0,e^{-t})+\\mathrm{Pois}(6(1-e^{-t})). Published parameters: {\"case_id\": \"immigration-death-ssa\", \"case_input_keys\": [\"SSA\"], \"inputs_sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/SSA\", \"member\": \"inputs.json\", \"registry_group\": \"biology-ode-controls\", \"sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json\"}}."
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
    "legacy_id": "immigration-death-ssa",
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
      "en": "Immigration–death SSA: exact transient laws",
      "ja": "移入–死亡SSA：有限時刻の厳密分布"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution immigration-death-ssa. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record. Integer particle counts and a fixed time unit; death rate 1 per particle and immigration rate 6. Nonnegative integer counts; death propensity vanishes at N=0.",
          "ja": "移入率6、粒子ごとの死亡率1、観測時刻0/0.5/2/4。初期値0・5・名目上の定常Poisson(6)を各2seed、各記録2,048軌跡で比較します。粒子数は非負整数、時間単位を固定し、N=0では死亡propensityが零になります。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Carry-forward documentedselectedoriginalarticleextractedpp2343–2345,§IIIA–C,eq8–21andalgorithm0–3,on2026-11-24UTC. Exponentialwaitingandcumulativepropensityselection;repeated-runsvsonepath. No newPDFdownload/bodyread inthisR3batch.",
            "publication_year": 1977,
            "publication_year_display": "1977",
            "read_scope": "Carry-forward documentedselectedoriginalarticleextractedpp2343–2345,§IIIA–C,eq8–21andalgorithm0–3,on2026-11-24UTC. Exponentialwaitingandcumulativepropensityselection;repeated-runsvsonepath. No newPDFdownload/bodyread inthisR3batch.",
            "review_level": "selected-primary-or-bibliographic-see-provenance",
            "role": "model-or-reference-source",
            "title": "Gillespie(1977), Exact stochastic simulation of coupled chemical reactions",
            "unread_limits": "Restofthe21-pagepaper,visualsymbolauditandearlier1976derivation;publisherDOIbodyrequest2026-11-25returned403.",
            "url": "https://doi.org/10.1021/j100540a008",
            "year_role": "publication"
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
        "domain_kind": "nonspatial-stochastic",
        "field_type": "system",
        "formula": "\\varnothing\\xrightarrow{6}N,\\qquad N\\xrightarrow{N} \\varnothing;\\quad N(t)\\mid N(0)=n_0\\;\\overset d=\\mathrm{Bin}(n_0,e^{-t})+\\mathrm{Pois}(6(1-e^{-t}))",
        "id": "immigration-death-ssa",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "immigration-death-model",
        "parameters": {
          "case_id": "immigration-death-ssa",
          "case_input_keys": [
            "SSA"
          ],
          "inputs_sha256": "f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/SSA",
            "member": "inputs.json",
            "registry_group": "biology-ode-controls",
            "sha256": "f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-biology-ode-controls/#immigration-death-ssa",
          "ja": "/numerical-methods-atlas/ja/read/validation-biology-ode-controls/#immigration-death-ssa"
        },
        "reference_scope": "Qualify exact Binomial-plus-Poisson transients with directed80/120digit intervals and tail bounds. Combine20DKW and20exact-sum mean goals under nominal union bound0.01; retain five-SE variance goals separately. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble. The nominal union bound 0.01 covers only 20 DKW plus 20 exact-sum mean goals. Twenty variance five-SE goals are separate; no PRNG/software-wide coverage theorem is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja"
                },
                "id": "immigration-death-ssa",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "gillespie-ssa"
                ],
                "name": {
                  "en": "Immigration–death SSA: exact transient laws",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布"
                },
                "scope": {
                  "en": "Separate one displayed path from12,288fixed ensemble paths.",
                  "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=ja"
            },
            "id": "immigration-death-ssa",
            "image": {
              "caption": {
                "en": "Separate one displayed path from12,288fixed ensemble paths. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
                "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。 有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
              },
              "height": 667,
              "sha256": "e3131f516bf0382697622af312169367ff29b7ab0b5ab15fc838dea6f3996ab5",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png",
              "width": 1624
            },
            "name": {
              "en": "Immigration–death SSA: exact transient laws",
              "ja": "移入–死亡SSA：有限時刻の厳密分布"
            },
            "note": {
              "en": "Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
              "ja": "有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://doi.org/10.1021/j100540a008",
          "https://doi.org/10.1214/aop/1176990746",
          "https://arxiv.org/pdf/2403.16651"
        ],
        "title": {
          "en": "Immigration–death SSA: exact transient laws",
          "ja": "移入–死亡SSA：有限時刻の厳密分布"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/immigration-death-ssa/?lang=en#immigration-death-ssa-en-measurements",
          "ja": "/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja#immigration-death-ssa-ja-measurements"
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
        "pointer": "/cases/127",
        "record_sha256": "403d5c067c920700078260fba3ce9e5796343e8c0e58cbd8cb1f57a0b05d56c9",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-biology-ode-controls/#immigration-death-ssa",
      "ja": "/numerical-methods-atlas/ja/read/validation-biology-ode-controls/#immigration-death-ssa"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Immigration–death SSA: exact transient laws\". Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record. Integer particle counts and a fixed time unit; death rate 1 per particle and immigration rate 6. Nonnegative integer counts; death propensity vanishes at N=0. Qualify exact Binomial-plus-Poisson transients with directed80/120digit intervals and tail bounds. Combine20DKW and20exact-sum mean goals under nominal union bound0.01; retain five-SE variance goals separately. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble. The nominal union bound 0.01 covers only 20 DKW plus 20 exact-sum mean goals. Twenty variance five-SE goals are separate; no PRNG/software-wide coverage theorem is claimed. Reference type: analytic. Model identifier: immigration-death-model. Reference formula: \\varnothing\\xrightarrow{6}N,\\qquad N\\xrightarrow{N} \\varnothing;\\quad N(t)\\mid N(0)=n_0\\;\\overset d=\\mathrm{Bin}(n_0,e^{-t})+\\mathrm{Pois}(6(1-e^{-t})). Published parameters: {\"case_id\": \"immigration-death-ssa\", \"case_input_keys\": [\"SSA\"], \"inputs_sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/SSA\", \"member\": \"inputs.json\", \"registry_group\": \"biology-ode-controls\", \"sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json\"}}.",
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
      "title": "Immigration–death SSA: exact transient laws",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-immigration-death-ssa"
    },
    "coverage": "Resource metadata for reference-solution immigration-death-ssa. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_immigration_death_ssa.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-immigration-death-ssa-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Immigration–death SSA: exact transient laws\". Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record. Integer particle counts and a fixed time unit; death rate 1 per particle and immigration rate 6. Nonnegative integer counts; death propensity vanishes at N=0. Qualify exact Binomial-plus-Poisson transients with directed80/120digit intervals and tail bounds. Combine20DKW and20exact-sum mean goals under nominal union bound0.01; retain five-SE variance goals separately. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble. The nominal union bound 0.01 covers only 20 DKW plus 20 exact-sum mean goals. Twenty variance five-SE goals are separate; no PRNG/software-wide coverage theorem is claimed. Reference type: analytic. Model identifier: immigration-death-model. Reference formula: \\varnothing\\xrightarrow{6}N,\\qquad N\\xrightarrow{N} \\varnothing;\\quad N(t)\\mid N(0)=n_0\\;\\overset d=\\mathrm{Bin}(n_0,e^{-t})+\\mathrm{Pois}(6(1-e^{-t})). Published parameters: {\"case_id\": \"immigration-death-ssa\", \"case_input_keys\": [\"SSA\"], \"inputs_sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/SSA\", \"member\": \"inputs.json\", \"registry_group\": \"biology-ode-controls\", \"sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "immigration-death-ssa",
          "移入–死亡SSA：有限時刻の厳密分布",
          "Immigration–death SSA: exact transient laws",
          "nma-reference-solution-immigration-death-ssa"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Immigration–death SSA: exact transient laws",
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
  "id": "nma-reference-solution-immigration-death-ssa",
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
    "immigration-death-ssa",
    "移入–死亡SSA：有限時刻の厳密分布",
    "Immigration–death SSA: exact transient laws",
    "nma-reference-solution-immigration-death-ssa"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Immigration–death SSA: exact transient laws",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-immigration-death-ssa",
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

# Immigration–death SSA: exact transient laws

NaN metadata entry for the reference solution "Immigration–death SSA: exact transient laws". Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record. Integer particle counts and a fixed time unit; death rate 1 per particle and immigration rate 6. Nonnegative integer counts; death propensity vanishes at N=0. Qualify exact Binomial-plus-Poisson transients with directed80/120digit intervals and tail bounds. Combine20DKW and20exact-sum mean goals under nominal union bound0.01; retain five-SE variance goals separately. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble. The nominal union bound 0.01 covers only 20 DKW plus 20 exact-sum mean goals. Twenty variance five-SE goals are separate; no PRNG/software-wide coverage theorem is claimed. Reference type: analytic. Model identifier: immigration-death-model. Reference formula: \varnothing\xrightarrow{6}N,\qquad N\xrightarrow{N} \varnothing;\quad N(t)\mid N(0)=n_0\;\overset d=\mathrm{Bin}(n_0,e^{-t})+\mathrm{Pois}(6(1-e^{-t})). Published parameters: {"case_id": "immigration-death-ssa", "case_input_keys": ["SSA"], "inputs_sha256": "f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/SSA", "member": "inputs.json", "registry_group": "biology-ode-controls", "sha256": "f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-immigration-death-ssa
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/127
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

移入–死亡SSA：有限時刻の厳密分布



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
