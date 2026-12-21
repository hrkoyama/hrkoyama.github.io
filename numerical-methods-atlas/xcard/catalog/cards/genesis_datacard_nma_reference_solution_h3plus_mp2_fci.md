---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"A tiny three-center H3+ RHF / MP2 / FCI example\". Two electrons/3 explicit s orbitals, one fixed non-symmetric triangle. Molecular DFT, CC and general multireference/large molecules remain unimplemented tails. One H3+ geometry[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr, charge+1,2electrons/3s orbitals; energies in hartree. Check independent signed-fermion assembly, determinant perturbation MP2, electron number, SCF stationarity and FCI variational ordering. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational. Reference type: numerical-reference. Model identifier: stationary-schrodinger. Reference formula: H_{pq,rs}=h_{pr}\\delta_{qs}+h_{qs}\\delta_{pr}+(pr|qs);\\quad E_{\\rm MP2}=E_{\\rm RHF}+\\sum_{a,b\\in\\mathrm{virt}}\\frac{(0a|0b)^2}{2\\varepsilon_0-\\varepsilon_a-\\varepsilon_b},\\quad E_{\\rm FCI}=\\lambda_{\\min}(H)+E_{NN}. Published parameters: {\"case_id\": \"h3plus-mp2-fci\", \"case_input_keys\": [\"molecule99\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/molecule99\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}."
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
    "legacy_id": "h3plus-mp2-fci",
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
      "en": "A tiny three-center H3+ RHF / MP2 / FCI example",
      "ja": "3中心H3+の小RHF/MP2/FCI模型"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution h3plus-mp2-fci. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Two electrons/3 explicit s orbitals, one fixed non-symmetric triangle. Molecular DFT, CC and general multireference/large molecules remain unimplemented tails. One H3+ geometry[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr, charge+1,2electrons/3s orbitals; energies in hartree.",
          "ja": "H核3個、電荷+1、2電子、3縮約s軌道の非対称三角形1個です。 H3+の固定3中心[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr、電荷+1、2電子/3s軌道。エネルギーhartree。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "FC=SCe, mean-field orbital/determinant ansatz, stability vs stationarity, RHF/UHF spin symmetry and overlap orthogonalization selected passages. No PySCF execution.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "FC=SCe, mean-field orbital/determinant ansatz, stability vs stationarity, RHF/UHF spin symmetry and overlap orthogonalization selected passages. No PySCF execution.",
            "review_level": "selected-official-documentation",
            "role": "independent-reference-convention-and-limits",
            "title": "PySCF Self-consistent field methods",
            "url": "https://pyscf.org/user/scf.html"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Introduction/total vs correlation energy/spin symmetry selected passages.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Introduction/total vs correlation energy/spin symmetry selected passages.",
            "review_level": "selected-official-documentation",
            "role": "independent-reference-convention-and-limits",
            "title": "PySCF Second-order Moller-Plesset perturbation theory",
            "url": "https://pyscf.org/user/mp.html"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Selected kernel lines53–87 and energy lines167–178: canonical occupied/virtual denominators and direct/exchange contractions. Source read for convention; code not copied into this packet and no fresh PySCF reference.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Selected kernel lines53–87 and energy lines167–178: canonical occupied/virtual denominators and direct/exchange contractions. Source read for convention; code not copied into this packet and no fresh PySCF reference.",
            "review_level": "selected-official-documentation",
            "role": "independent-reference-convention-and-limits",
            "title": "PySCF official mp2 module source",
            "url": "https://pyscf.org/_modules/pyscf/mp/mp2.html"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Introduction and FCI/spin-sector examples: all determinants within a finite symmetry sector, diagonalization, Nalpha/Nbeta. Not full chapter or full package source.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Introduction and FCI/spin-sector examples: all determinants within a finite symmetry sector, diagonalization, Nalpha/Nbeta. Not full chapter or full package source.",
            "review_level": "selected-official-documentation",
            "role": "independent-reference-convention-and-limits",
            "title": "PySCF Configuration interaction (CISD and FCI)",
            "url": "https://pyscf.org/user/ci.html"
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
        "formula": "H_{pq,rs}=h_{pr}\\delta_{qs}+h_{qs}\\delta_{pr}+(pr|qs);\\quad E_{\\rm MP2}=E_{\\rm RHF}+\\sum_{a,b\\in\\mathrm{virt}}\\frac{(0a|0b)^2}{2\\varepsilon_0-\\varepsilon_a-\\varepsilon_b},\\quad E_{\\rm FCI}=\\lambda_{\\min}(H)+E_{NN}",
        "id": "h3plus-mp2-fci",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "stationary-schrodinger",
        "parameters": {
          "case_id": "h3plus-mp2-fci",
          "case_input_keys": [
            "molecule99"
          ],
          "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/molecule99",
            "member": "inputs.json",
            "registry_group": "quantum-small",
            "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#h3plus-mp2-fci",
          "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#h3plus-mp2-fci"
        },
        "reference_scope": "Check independent signed-fermion assembly, determinant perturbation MP2, electron number, SCF stationarity and FCI variational ordering. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h3plus-minimal/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h3plus-minimal/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=ja"
                },
                "id": "h3plus-mp2-fci",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "hartree-fock",
                  "mp2",
                  "configuration-interaction",
                  "scf"
                ],
                "name": {
                  "en": "A tiny three-center H3+ RHF / MP2 / FCI example",
                  "ja": "3中心H3+の小RHF/MP2/FCI模型"
                },
                "scope": {
                  "en": "Demonstrate RHF, MP2 and finite-basis FCI for a tiny fixed three-center H3+ molecule.",
                  "ja": "固定三角形H3+の3中心小分子で、RHF/MP2/有限基底FCIを示します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h3plus-minimal/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h3plus-minimal/?lang=ja"
            },
            "id": "h3plus-minimal",
            "image": {
              "caption": {
                "en": "Demonstrate RHF, MP2 and finite-basis FCI for a tiny fixed three-center H3+ molecule. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.",
                "ja": "固定三角形H3+の3中心小分子で、RHF/MP2/有限基底FCIを示します。 独立な演算子組立と2電子RS2恒等式で固定小模型を照合します。新しい外部PySCF参照はありません。一般分子DFT、CC、多参照法、精密エネルギー・最適化・化学精度は未実装/未検証。MP2は変分上界ではありません。"
              },
              "height": 640,
              "sha256": "36b5f3ecf0079052f304681465ca846fef3dba571cecd86311fa4042cff130d5",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/h3plus-mp2-fci.png",
              "width": 1600
            },
            "name": {
              "en": "A tiny three-center H3+ RHF / MP2 / FCI example",
              "ja": "3中心H3+の小RHF/MP2/FCI模型"
            },
            "note": {
              "en": "Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational.",
              "ja": "独立な演算子組立と2電子RS2恒等式で固定小模型を照合します。新しい外部PySCF参照はありません。一般分子DFT、CC、多参照法、精密エネルギー・最適化・化学精度は未実装/未検証。MP2は変分上界ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://pyscf.org/user/scf.html",
          "https://pyscf.org/user/mp.html",
          "https://pyscf.org/_modules/pyscf/mp/mp2.html",
          "https://pyscf.org/user/ci.html"
        ],
        "title": {
          "en": "A tiny three-center H3+ RHF / MP2 / FCI example",
          "ja": "3中心H3+の小RHF/MP2/FCI模型"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=en#h3plus-mp2-fci-en-measurements",
          "ja": "/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=ja#h3plus-mp2-fci-ja-measurements"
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
        "pointer": "/cases/123",
        "record_sha256": "b046dd76a6d0f440142bffa55a14378e0c25281f78845624deee322a01173c57",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#h3plus-mp2-fci",
      "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#h3plus-mp2-fci"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"A tiny three-center H3+ RHF / MP2 / FCI example\". Two electrons/3 explicit s orbitals, one fixed non-symmetric triangle. Molecular DFT, CC and general multireference/large molecules remain unimplemented tails. One H3+ geometry[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr, charge+1,2electrons/3s orbitals; energies in hartree. Check independent signed-fermion assembly, determinant perturbation MP2, electron number, SCF stationarity and FCI variational ordering. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational. Reference type: numerical-reference. Model identifier: stationary-schrodinger. Reference formula: H_{pq,rs}=h_{pr}\\delta_{qs}+h_{qs}\\delta_{pr}+(pr|qs);\\quad E_{\\rm MP2}=E_{\\rm RHF}+\\sum_{a,b\\in\\mathrm{virt}}\\frac{(0a|0b)^2}{2\\varepsilon_0-\\varepsilon_a-\\varepsilon_b},\\quad E_{\\rm FCI}=\\lambda_{\\min}(H)+E_{NN}. Published parameters: {\"case_id\": \"h3plus-mp2-fci\", \"case_input_keys\": [\"molecule99\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/molecule99\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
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
      "title": "A tiny three-center H3+ RHF / MP2 / FCI example",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-h3plus-mp2-fci"
    },
    "coverage": "Resource metadata for reference-solution h3plus-mp2-fci. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_h3plus_mp2_fci.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-h3plus-mp2-fci-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"A tiny three-center H3+ RHF / MP2 / FCI example\". Two electrons/3 explicit s orbitals, one fixed non-symmetric triangle. Molecular DFT, CC and general multireference/large molecules remain unimplemented tails. One H3+ geometry[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr, charge+1,2electrons/3s orbitals; energies in hartree. Check independent signed-fermion assembly, determinant perturbation MP2, electron number, SCF stationarity and FCI variational ordering. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational. Reference type: numerical-reference. Model identifier: stationary-schrodinger. Reference formula: H_{pq,rs}=h_{pr}\\delta_{qs}+h_{qs}\\delta_{pr}+(pr|qs);\\quad E_{\\rm MP2}=E_{\\rm RHF}+\\sum_{a,b\\in\\mathrm{virt}}\\frac{(0a|0b)^2}{2\\varepsilon_0-\\varepsilon_a-\\varepsilon_b},\\quad E_{\\rm FCI}=\\lambda_{\\min}(H)+E_{NN}. Published parameters: {\"case_id\": \"h3plus-mp2-fci\", \"case_input_keys\": [\"molecule99\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/molecule99\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "h3plus-mp2-fci",
          "3中心H3+の小RHF/MP2/FCI模型",
          "A tiny three-center H3+ RHF / MP2 / FCI example",
          "nma-reference-solution-h3plus-mp2-fci"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "A tiny three-center H3+ RHF / MP2 / FCI example",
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
  "id": "nma-reference-solution-h3plus-mp2-fci",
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
    "h3plus-mp2-fci",
    "3中心H3+の小RHF/MP2/FCI模型",
    "A tiny three-center H3+ RHF / MP2 / FCI example",
    "nma-reference-solution-h3plus-mp2-fci"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "A tiny three-center H3+ RHF / MP2 / FCI example",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-h3plus-mp2-fci",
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

# A tiny three-center H3+ RHF / MP2 / FCI example

NaN metadata entry for the reference solution "A tiny three-center H3+ RHF / MP2 / FCI example". Two electrons/3 explicit s orbitals, one fixed non-symmetric triangle. Molecular DFT, CC and general multireference/large molecules remain unimplemented tails. One H3+ geometry[(0,0,0),(1.5,0,0),(.5,1.5,0)]bohr, charge+1,2electrons/3s orbitals; energies in hartree. Check independent signed-fermion assembly, determinant perturbation MP2, electron number, SCF stationarity and FCI variational ordering. Independent operator assembly and two-electron RS2 identity qualify this fixed toy. No fresh external PySCF scalar. General molecular DFT, CC, multireference methods, precision energetics, geometry optimization and chemical accuracy remain unimplemented/unverified. MP2 is not variational. Reference type: numerical-reference. Model identifier: stationary-schrodinger. Reference formula: H_{pq,rs}=h_{pr}\delta_{qs}+h_{qs}\delta_{pr}+(pr|qs);\quad E_{\rm MP2}=E_{\rm RHF}+\sum_{a,b\in\mathrm{virt}}\frac{(0a|0b)^2}{2\varepsilon_0-\varepsilon_a-\varepsilon_b},\quad E_{\rm FCI}=\lambda_{\min}(H)+E_{NN}. Published parameters: {"case_id": "h3plus-mp2-fci", "case_input_keys": ["molecule99"], "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/molecule99", "member": "inputs.json", "registry_group": "quantum-small", "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-h3plus-mp2-fci
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/123
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

3中心H3+の小RHF/MP2/FCI模型



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
