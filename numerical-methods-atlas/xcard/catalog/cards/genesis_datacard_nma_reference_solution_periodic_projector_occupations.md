---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"A three-wave periodic projector and Fermi-occupation model\". Authored rank-one periodic linear model and finite-N Helmholtz forces. No real metal/element pseudopotential/norm conservation/Hartree-XC/long MD claim. N=1.5 is a mean independent-particle Fermi occupation count, not an integer-N canonical many-body ensemble. Dimensionless G=-1,0,1,p=G+k,k=±.25 with equal.5weights,T=.05,mean electron countN=1.5 and spin factor2. No physical lattice-constant or metal mapping. Check an independent cubic spectral oracle, Hermiticity, electron number, entropy, analytic force and fixed-N free-energy differences. Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation. Reference type: semi-analytic. Model identifier: finite-projector-fermi-model. Reference formula: H_{GG\\prime}(k,R)=\\tfrac12(G+k)^2\\delta_{GG\\prime}+V_{GG\\prime}+\\eta\\beta_G\\beta_{G\\prime}^*,\\quad\\beta_G=e^{-(G+k)^2/(2\\sigma^2)}e^{-i(G+k)R};\\quad f_{kn}=\\frac{2}{1+e^{(\\varepsilon_{kn}-\\mu)/T}},\\quad\\sum_{kn}w_kf_{kn}=1.5;\\quad F=\\sum_{kn}w_kf_{kn}\\varepsilon_{kn}-TS,\\quad F_R=-\\sum_{kn}w_kf_{kn}\\langle u_{kn}|\\partial_RH_k|u_{kn}\\rangle. Published parameters: {\"case_id\": \"periodic-projector-occupations\", \"case_input_keys\": [\"periodic101\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/periodic101\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}."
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
    "legacy_id": "periodic-projector-occupations",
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
      "en": "A three-wave periodic projector and Fermi-occupation model",
      "ja": "3平面波の非局所projectorと有限温度占有"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution periodic-projector-occupations. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Authored rank-one periodic linear model and finite-N Helmholtz forces. No real metal/element pseudopotential/norm conservation/Hartree-XC/long MD claim. N=1.5 is a mean independent-particle Fermi occupation count, not an integer-N canonical many-body ensemble. Dimensionless G=-1,0,1,p=G+k,k=±.25 with equal.5weights,T=.05,mean electron countN=1.5 and spin factor2. No physical lattice-constant or metal mapping.",
          "ja": "G=-1,0,1、k=±0.25、等重み、T=.05、電子数1.5の自作線形模型です。 無次元のG=-1,0,1、p=G+k、k=±.25、重み各.5、T=.05、平均電子数N=1.5、スピン係数2。実在格子定数や金属へ換算しません。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Selected displayed Bloch/periodic operator/plane-wave basis context; no material calculations reproduced.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Selected displayed Bloch/periodic operator/plane-wave basis context; no material calculations reproduced.",
            "review_level": "selected-official-documentation",
            "role": "independent-reference-convention-and-limits",
            "title": "DFTK periodic problems and plane-wave discretisations",
            "url": "https://docs.dftk.org/stable/guide/periodic_problems/"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Official separable Kleinman-Bylander/norm-conserving/GTH formats and approximation limits introduction. Our rank-one kernel is authored and is not an element-fitted norm-conserving potential.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Official separable Kleinman-Bylander/norm-conserving/GTH formats and approximation limits introduction. Our rank-one kernel is authored and is not an element-fitted norm-conserving potential.",
            "review_level": "selected-official-documentation",
            "role": "independent-reference-convention-and-limits",
            "title": "DFTK Pseudopotentials",
            "url": "https://docs.dftk.org/stable/examples/pseudopotentials/"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Selected Fermi-Dirac smearing temperature, partial occupations, explicit unconverged fast-example warning and energy Entropy term. No magnesium run, no new k/basis/cutoff scans.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Selected Fermi-Dirac smearing temperature, partial occupations, explicit unconverged fast-example warning and energy Entropy term. No magnesium run, no new k/basis/cutoff scans.",
            "review_level": "selected-official-documentation",
            "role": "independent-reference-convention-and-limits",
            "title": "DFTK Temperature and metallic systems",
            "url": "https://docs.dftk.org/stable/examples/metallic_systems/"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Signature, Hermitian lower-triangle handling, all ascending eigenvalues/normalized columns, LinAlgError and LAPACK syevd/heevd notes.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Signature, Hermitian lower-triangle handling, all ascending eigenvalues/normalized columns, LinAlgError and LAPACK syevd/heevd notes.",
            "review_level": "selected-official-documentation",
            "role": "mathematical-or-numerical-contract",
            "title": "NumPy2.0 numpy.linalg.eigh",
            "url": "https://numpy.org/doc/2.0/reference/generated/numpy.linalg.eigh.html"
          }
        ],
        "components": [
          "stored state or function",
          "independent reference",
          "error and study diagnostics"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "system",
        "formula": "H_{GG\\prime}(k,R)=\\tfrac12(G+k)^2\\delta_{GG\\prime}+V_{GG\\prime}+\\eta\\beta_G\\beta_{G\\prime}^*,\\quad\\beta_G=e^{-(G+k)^2/(2\\sigma^2)}e^{-i(G+k)R};\\quad f_{kn}=\\frac{2}{1+e^{(\\varepsilon_{kn}-\\mu)/T}},\\quad\\sum_{kn}w_kf_{kn}=1.5;\\quad F=\\sum_{kn}w_kf_{kn}\\varepsilon_{kn}-TS,\\quad F_R=-\\sum_{kn}w_kf_{kn}\\langle u_{kn}|\\partial_RH_k|u_{kn}\\rangle",
        "id": "periodic-projector-occupations",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "finite-projector-fermi-model",
        "parameters": {
          "case_id": "periodic-projector-occupations",
          "case_input_keys": [
            "periodic101"
          ],
          "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/periodic101",
            "member": "inputs.json",
            "registry_group": "quantum-small",
            "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#periodic-projector-occupations",
          "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#periodic-projector-occupations"
        },
        "reference_scope": "Check an independent cubic spectral oracle, Hermiticity, electron number, entropy, analytic force and fixed-N free-energy differences. Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/finite-projector-fermi/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/finite-projector-fermi/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=ja"
                },
                "id": "periodic-projector-occupations",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "schrodinger",
                  "pseudopotentials"
                ],
                "name": {
                  "en": "A three-wave periodic projector and Fermi-occupation model",
                  "ja": "3平面波の非局所projectorと有限温度占有"
                },
                "scope": {
                  "en": "Show a genuine rank-one nonlocal kernel and finite-temperature occupations in a three-wave periodic educational model.",
                  "ja": "3平面波の小周期模型で、非局所projectorと有限温度占有・力を示します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/finite-projector-fermi/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/finite-projector-fermi/?lang=ja"
            },
            "id": "finite-projector-fermi",
            "image": {
              "caption": {
                "en": "Show a genuine rank-one nonlocal kernel and finite-temperature occupations in a three-wave periodic educational model. Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation.",
                "ja": "3平面波の小周期模型で、非局所projectorと有限温度占有・力を示します。 自作3平面波の線形Hamiltonianです。平均占有の独立粒子Fermi模型であり、整数粒子の正準多体系ではありません。自己無撞着Hartree/XC、元素適合ノルム保存擬ポテンシャル、実金属、一般材料、長時間MDは未検証。"
              },
              "height": 640,
              "sha256": "0209e46d2c2a5690ad05796c1d2077f0f5f34b38aba51cbcfed8deb40d4764f5",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png",
              "width": 1600
            },
            "name": {
              "en": "A three-wave periodic projector and Fermi-occupation model",
              "ja": "3平面波の非局所projectorと有限温度占有"
            },
            "note": {
              "en": "Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation.",
              "ja": "自作3平面波の線形Hamiltonianです。平均占有の独立粒子Fermi模型であり、整数粒子の正準多体系ではありません。自己無撞着Hartree/XC、元素適合ノルム保存擬ポテンシャル、実金属、一般材料、長時間MDは未検証。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://docs.dftk.org/stable/guide/periodic_problems/",
          "https://docs.dftk.org/stable/examples/pseudopotentials/",
          "https://docs.dftk.org/stable/examples/metallic_systems/",
          "https://numpy.org/doc/2.0/reference/generated/numpy.linalg.eigh.html"
        ],
        "title": {
          "en": "A three-wave periodic projector and Fermi-occupation model",
          "ja": "3平面波の非局所projectorと有限温度占有"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=en#periodic-projector-occupations-en-measurements",
          "ja": "/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=ja#periodic-projector-occupations-ja-measurements"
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
        "pointer": "/cases/125",
        "record_sha256": "89ed6a39487b09b5c9dc2ecd81aacb256e7147510dc1ef54dbdad1c35f6d2397",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#periodic-projector-occupations",
      "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#periodic-projector-occupations"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"A three-wave periodic projector and Fermi-occupation model\". Authored rank-one periodic linear model and finite-N Helmholtz forces. No real metal/element pseudopotential/norm conservation/Hartree-XC/long MD claim. N=1.5 is a mean independent-particle Fermi occupation count, not an integer-N canonical many-body ensemble. Dimensionless G=-1,0,1,p=G+k,k=±.25 with equal.5weights,T=.05,mean electron countN=1.5 and spin factor2. No physical lattice-constant or metal mapping. Check an independent cubic spectral oracle, Hermiticity, electron number, entropy, analytic force and fixed-N free-energy differences. Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation. Reference type: semi-analytic. Model identifier: finite-projector-fermi-model. Reference formula: H_{GG\\prime}(k,R)=\\tfrac12(G+k)^2\\delta_{GG\\prime}+V_{GG\\prime}+\\eta\\beta_G\\beta_{G\\prime}^*,\\quad\\beta_G=e^{-(G+k)^2/(2\\sigma^2)}e^{-i(G+k)R};\\quad f_{kn}=\\frac{2}{1+e^{(\\varepsilon_{kn}-\\mu)/T}},\\quad\\sum_{kn}w_kf_{kn}=1.5;\\quad F=\\sum_{kn}w_kf_{kn}\\varepsilon_{kn}-TS,\\quad F_R=-\\sum_{kn}w_kf_{kn}\\langle u_{kn}|\\partial_RH_k|u_{kn}\\rangle. Published parameters: {\"case_id\": \"periodic-projector-occupations\", \"case_input_keys\": [\"periodic101\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/periodic101\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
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
      "title": "A three-wave periodic projector and Fermi-occupation model",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-periodic-projector-occupations"
    },
    "coverage": "Resource metadata for reference-solution periodic-projector-occupations. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_periodic_projector_occupations.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-periodic-projector-occupations-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"A three-wave periodic projector and Fermi-occupation model\". Authored rank-one periodic linear model and finite-N Helmholtz forces. No real metal/element pseudopotential/norm conservation/Hartree-XC/long MD claim. N=1.5 is a mean independent-particle Fermi occupation count, not an integer-N canonical many-body ensemble. Dimensionless G=-1,0,1,p=G+k,k=±.25 with equal.5weights,T=.05,mean electron countN=1.5 and spin factor2. No physical lattice-constant or metal mapping. Check an independent cubic spectral oracle, Hermiticity, electron number, entropy, analytic force and fixed-N free-energy differences. Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation. Reference type: semi-analytic. Model identifier: finite-projector-fermi-model. Reference formula: H_{GG\\prime}(k,R)=\\tfrac12(G+k)^2\\delta_{GG\\prime}+V_{GG\\prime}+\\eta\\beta_G\\beta_{G\\prime}^*,\\quad\\beta_G=e^{-(G+k)^2/(2\\sigma^2)}e^{-i(G+k)R};\\quad f_{kn}=\\frac{2}{1+e^{(\\varepsilon_{kn}-\\mu)/T}},\\quad\\sum_{kn}w_kf_{kn}=1.5;\\quad F=\\sum_{kn}w_kf_{kn}\\varepsilon_{kn}-TS,\\quad F_R=-\\sum_{kn}w_kf_{kn}\\langle u_{kn}|\\partial_RH_k|u_{kn}\\rangle. Published parameters: {\"case_id\": \"periodic-projector-occupations\", \"case_input_keys\": [\"periodic101\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/periodic101\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "periodic-projector-occupations",
          "3平面波の非局所projectorと有限温度占有",
          "A three-wave periodic projector and Fermi-occupation model",
          "nma-reference-solution-periodic-projector-occupations"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "A three-wave periodic projector and Fermi-occupation model",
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
  "id": "nma-reference-solution-periodic-projector-occupations",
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
    "periodic-projector-occupations",
    "3平面波の非局所projectorと有限温度占有",
    "A three-wave periodic projector and Fermi-occupation model",
    "nma-reference-solution-periodic-projector-occupations"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "A three-wave periodic projector and Fermi-occupation model",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-periodic-projector-occupations",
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

# A three-wave periodic projector and Fermi-occupation model

NaN metadata entry for the reference solution "A three-wave periodic projector and Fermi-occupation model". Authored rank-one periodic linear model and finite-N Helmholtz forces. No real metal/element pseudopotential/norm conservation/Hartree-XC/long MD claim. N=1.5 is a mean independent-particle Fermi occupation count, not an integer-N canonical many-body ensemble. Dimensionless G=-1,0,1,p=G+k,k=±.25 with equal.5weights,T=.05,mean electron countN=1.5 and spin factor2. No physical lattice-constant or metal mapping. Check an independent cubic spectral oracle, Hermiticity, electron number, entropy, analytic force and fixed-N free-energy differences. Authored linear3-wave Hamiltonian with independent-particle mean Fermi occupations, not an integer-particle canonical many-body ensemble. No self-consistent Hartree/XC, element-fitted norm-conserving PSP, real metal, general material or longMD validation. Reference type: semi-analytic. Model identifier: finite-projector-fermi-model. Reference formula: H_{GG\prime}(k,R)=\tfrac12(G+k)^2\delta_{GG\prime}+V_{GG\prime}+\eta\beta_G\beta_{G\prime}^*,\quad\beta_G=e^{-(G+k)^2/(2\sigma^2)}e^{-i(G+k)R};\quad f_{kn}=\frac{2}{1+e^{(\varepsilon_{kn}-\mu)/T}},\quad\sum_{kn}w_kf_{kn}=1.5;\quad F=\sum_{kn}w_kf_{kn}\varepsilon_{kn}-TS,\quad F_R=-\sum_{kn}w_kf_{kn}\langle u_{kn}|\partial_RH_k|u_{kn}\rangle. Published parameters: {"case_id": "periodic-projector-occupations", "case_input_keys": ["periodic101"], "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/periodic101", "member": "inputs.json", "registry_group": "quantum-small", "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-periodic-projector-occupations
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/125
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

3平面波の非局所projectorと有限温度占有



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
