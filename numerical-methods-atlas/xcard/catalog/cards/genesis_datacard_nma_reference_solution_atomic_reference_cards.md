---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Hydrogenic formulas and immutable finite-basis helium reference cards\". Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows. Each of three saved rows uses40 uncontracted functions. Check exact values and electron counts without rerunning SCF or independent references. Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim. Reference type: numerical-reference. Model identifier: stationary-schrodinger. Reference formula: E_n=-\\frac{Z^2}{2n^2},\\quad H_lu=-\\frac12u^{\\prime\\prime}+\\left[\\frac{l(l+1)}{2r^2}-\\frac Zr\\right]u;\\quad \\Psi=u(r)Y_{lm}/r,\\quad\\int|u|^2\\,dr=1,\\quad p_{\\rm He}(r)=2|u|^2,\\quad n_{\\rm He}(r)=\\frac{p_{\\rm He}(r)}{4\\pi r^2};\\quad \\int p_{\\rm He}(r)\\,dr=\\int n_{\\rm He}(\\mathbf r)\\,d^3r=2,\\quad E_x^{\\rm HF}=-E_H/2\\ \\text{one-orbital restricted Hartree--Fock He only}. Published parameters: {\"case_id\": \"atomic-reference-cards\", \"case_input_keys\": [], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}."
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
    "legacy_id": "atomic-reference-cards",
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
      "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
      "ja": "H/Heの式・密度・固定参照カード"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution atomic-reference-cards. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows.",
          "ja": "Hは無限質量点核の1電子、Heは球対称1軌道の閉殻HFまたは交換のみLDAです。 エネルギーhartree、rはbohr。uはbohr^(-1/2)、pはbohr^(-1)、nはbohr^(-3)。保存3行は各40基底関数であり40計算行ではありません。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Earlier same-session R3 selected E7–8,E13–15,E24–35; oscillator/Coulomb normalization and measure. Full chapter/books not audited.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Earlier same-session R3 selected E7–8,E13–15,E24–35; oscillator/Coulomb normalization and measure. Full chapter/books not audited.",
            "review_level": "selected-official-documentation",
            "role": "mathematical-or-numerical-contract",
            "title": "NIST DLMF18.39 Applications in the Physical Sciences",
            "url": "https://dlmf.nist.gov/18.39"
          },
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
        "formula": "E_n=-\\frac{Z^2}{2n^2},\\quad H_lu=-\\frac12u^{\\prime\\prime}+\\left[\\frac{l(l+1)}{2r^2}-\\frac Zr\\right]u;\\quad \\Psi=u(r)Y_{lm}/r,\\quad\\int|u|^2\\,dr=1,\\quad p_{\\rm He}(r)=2|u|^2,\\quad n_{\\rm He}(r)=\\frac{p_{\\rm He}(r)}{4\\pi r^2};\\quad \\int p_{\\rm He}(r)\\,dr=\\int n_{\\rm He}(\\mathbf r)\\,d^3r=2,\\quad E_x^{\\rm HF}=-E_H/2\\ \\text{one-orbital restricted Hartree--Fock He only}",
        "id": "atomic-reference-cards",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "stationary-schrodinger",
        "parameters": {
          "case_id": "atomic-reference-cards",
          "case_input_keys": [],
          "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "",
            "member": "inputs.json",
            "registry_group": "quantum-small",
            "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#atomic-reference-cards",
          "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#atomic-reference-cards"
        },
        "reference_scope": "Each of three saved rows uses40 uncontracted functions. Check exact values and electron counts without rerunning SCF or independent references. Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/quantum-atoms-2026-11-21.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/hydrogenic-atoms/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/hydrogenic-atoms/?lang=ja"
                },
                "id": "hydrogenic-atoms",
                "input": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/inputs.json",
                "kind": "common",
                "method_ids": [
                  "schrodinger"
                ],
                "name": {
                  "en": "Hydrogenic atoms: analytic references and grid refinement",
                  "ja": "水素型原子：解析解と格子収束"
                },
                "scope": {
                  "en": "Isolated one-electron H and He⁺: compare 1s, 2s, 2p and 3d energies and radial orbitals against analytic solutions. Not a direct many-electron or molecular solver.",
                  "ja": "孤立した1電子のH・He⁺について、1s・2s・2p・3dのエネルギーと動径軌道を解析解と比較します。多電子原子や分子の直接解法ではありません。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=ja"
            },
            "id": "hydrogenic-atoms",
            "image": {
              "caption": {
                "en": "Computed from the public atomic-code fixed inputs, with conditions, CSV profiles, convergence checks and independent references linked in the reading.",
                "ja": "公開した原子計算コードの固定入力から計算。条件・CSV・収束検査・独立参照を解説先に保存。"
              },
              "height": 570,
              "sha256": "2f1ea60a391f26c8fd086999e56155ed1bf3bc5c5b80c6d9f2c44ee2c5dca1cf",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/quantum-atoms/hydrogenic.png",
              "width": 960
            },
            "name": {
              "en": "Hydrogenic radial eigenproblems",
              "ja": "水素型原子の動径固有値問題"
            },
            "note": {
              "en": "Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim.",
              "ja": "参照カードの整備・保存値照合であり、新SCF/新独立参照は0回。相関込み厳密He、完全基底極限、全軌道の再実行は主張しません。"
            },
            "relation": "same-problem"
          },
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/quantum-atoms-2026-11-21.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/helium-ground-state/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/helium-ground-state/?lang=ja"
                },
                "id": "helium-ground-state",
                "input": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/inputs.json",
                "kind": "common",
                "method_ids": [
                  "hartree-fock",
                  "kohn-sham-dft",
                  "scf",
                  "hartree-poisson",
                  "xc-functionals"
                ],
                "name": {
                  "en": "Helium: closed-shell HF and exchange-only LDA",
                  "ja": "He：閉殻HF・交換のみLDA"
                },
                "scope": {
                  "en": "Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems.",
                  "ja": "Heの球対称1s²・閉殻HFとスピン非偏極Dirac交換のみLDAを比較します。電子相関・分子・周期系は含みません。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/atomic-reference-cards/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/atomic-reference-cards/?lang=ja"
                },
                "id": "atomic-reference-cards",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "schrodinger",
                  "hartree-fock",
                  "kohn-sham-dft"
                ],
                "name": {
                  "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
                  "ja": "H/Heの式・密度・固定参照カード"
                },
                "scope": {
                  "en": "Map existing H/He formulas and saved finite-basis references to units, normalization and model limits.",
                  "ja": "既存H/Heの式と保存参照を、単位・規格化・模型の限界とともに示します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/helium-ground-state/?lang=ja"
            },
            "id": "helium-ground-state",
            "image": {
              "caption": {
                "en": "Computed from the public atomic-code fixed inputs, with conditions, CSV profiles, convergence checks and independent references linked in the reading.",
                "ja": "公開した原子計算コードの固定入力から計算。条件・CSV・収束検査・独立参照を解説先に保存。"
              },
              "height": 570,
              "sha256": "8ff2541771b6db954c2d5dd8fc1c57edb7f720b90405ad6084d20394cda211e6",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/quantum-atoms/helium.png",
              "width": 960
            },
            "name": {
              "en": "Helium ground state: closed-shell HF and exchange-only LDA",
              "ja": "He基底状態：閉殻HF・交換のみLDA"
            },
            "note": {
              "en": "Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim.",
              "ja": "参照カードの整備・保存値照合であり、新SCF/新独立参照は0回。相関込み厳密He、完全基底極限、全軌道の再実行は主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://dlmf.nist.gov/18.39",
          "https://pyscf.org/user/scf.html"
        ],
        "title": {
          "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
          "ja": "H/Heの式・密度・固定参照カード"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/atomic-reference-cards/?lang=en#atomic-reference-cards-en-measurements",
          "ja": "/numerical-methods-atlas/validation/atomic-reference-cards/?lang=ja#atomic-reference-cards-ja-measurements"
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
        "pointer": "/cases/120",
        "record_sha256": "fa51d70255d4256f410e9ba3352836ba1c72482a457bd6ec18e7d1bc703255e6",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#atomic-reference-cards",
      "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#atomic-reference-cards"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Hydrogenic formulas and immutable finite-basis helium reference cards\". Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows. Each of three saved rows uses40 uncontracted functions. Check exact values and electron counts without rerunning SCF or independent references. Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim. Reference type: numerical-reference. Model identifier: stationary-schrodinger. Reference formula: E_n=-\\frac{Z^2}{2n^2},\\quad H_lu=-\\frac12u^{\\prime\\prime}+\\left[\\frac{l(l+1)}{2r^2}-\\frac Zr\\right]u;\\quad \\Psi=u(r)Y_{lm}/r,\\quad\\int|u|^2\\,dr=1,\\quad p_{\\rm He}(r)=2|u|^2,\\quad n_{\\rm He}(r)=\\frac{p_{\\rm He}(r)}{4\\pi r^2};\\quad \\int p_{\\rm He}(r)\\,dr=\\int n_{\\rm He}(\\mathbf r)\\,d^3r=2,\\quad E_x^{\\rm HF}=-E_H/2\\ \\text{one-orbital restricted Hartree--Fock He only}. Published parameters: {\"case_id\": \"atomic-reference-cards\", \"case_input_keys\": [], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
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
      "title": "Hydrogenic formulas and immutable finite-basis helium reference cards",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-atomic-reference-cards"
    },
    "coverage": "Resource metadata for reference-solution atomic-reference-cards. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_atomic_reference_cards.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-atomic-reference-cards-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Hydrogenic formulas and immutable finite-basis helium reference cards\". Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows. Each of three saved rows uses40 uncontracted functions. Check exact values and electron counts without rerunning SCF or independent references. Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim. Reference type: numerical-reference. Model identifier: stationary-schrodinger. Reference formula: E_n=-\\frac{Z^2}{2n^2},\\quad H_lu=-\\frac12u^{\\prime\\prime}+\\left[\\frac{l(l+1)}{2r^2}-\\frac Zr\\right]u;\\quad \\Psi=u(r)Y_{lm}/r,\\quad\\int|u|^2\\,dr=1,\\quad p_{\\rm He}(r)=2|u|^2,\\quad n_{\\rm He}(r)=\\frac{p_{\\rm He}(r)}{4\\pi r^2};\\quad \\int p_{\\rm He}(r)\\,dr=\\int n_{\\rm He}(\\mathbf r)\\,d^3r=2,\\quad E_x^{\\rm HF}=-E_H/2\\ \\text{one-orbital restricted Hartree--Fock He only}. Published parameters: {\"case_id\": \"atomic-reference-cards\", \"case_input_keys\": [], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "atomic-reference-cards",
          "H/Heの式・密度・固定参照カード",
          "Hydrogenic formulas and immutable finite-basis helium reference cards",
          "nma-reference-solution-atomic-reference-cards"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Hydrogenic formulas and immutable finite-basis helium reference cards",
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
  "id": "nma-reference-solution-atomic-reference-cards",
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
    "atomic-reference-cards",
    "H/Heの式・密度・固定参照カード",
    "Hydrogenic formulas and immutable finite-basis helium reference cards",
    "nma-reference-solution-atomic-reference-cards"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Hydrogenic formulas and immutable finite-basis helium reference cards",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-atomic-reference-cards",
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

# Hydrogenic formulas and immutable finite-basis helium reference cards

NaN metadata entry for the reference solution "Hydrogenic formulas and immutable finite-basis helium reference cards". Three saved 40-function He reference rows, hydrogenic analytic equations, p versus n and finite-grid/basis/model limits. Energies in hartree, radius in bohr; u in bohr^-1/2, p in bohr^-1 and n in bohr^-3. Three saved rows each use40basis functions, not40computed rows. Each of three saved rows uses40 uncontracted functions. Check exact values and electron counts without rerunning SCF or independent references. Curation and saved-value audit only: zero new SCF/independent-reference runs. No correlated-exact He, complete-basis limit or full orbital rerun claim. Reference type: numerical-reference. Model identifier: stationary-schrodinger. Reference formula: E_n=-\frac{Z^2}{2n^2},\quad H_lu=-\frac12u^{\prime\prime}+\left[\frac{l(l+1)}{2r^2}-\frac Zr\right]u;\quad \Psi=u(r)Y_{lm}/r,\quad\int|u|^2\,dr=1,\quad p_{\rm He}(r)=2|u|^2,\quad n_{\rm He}(r)=\frac{p_{\rm He}(r)}{4\pi r^2};\quad \int p_{\rm He}(r)\,dr=\int n_{\rm He}(\mathbf r)\,d^3r=2,\quad E_x^{\rm HF}=-E_H/2\ \text{one-orbital restricted Hartree--Fock He only}. Published parameters: {"case_id": "atomic-reference-cards", "case_input_keys": [], "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "public_inputs": {"edition": "2026-11-25", "json_pointer": "", "member": "inputs.json", "registry_group": "quantum-small", "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-atomic-reference-cards
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/120
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

H/Heの式・密度・固定参照カード



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
