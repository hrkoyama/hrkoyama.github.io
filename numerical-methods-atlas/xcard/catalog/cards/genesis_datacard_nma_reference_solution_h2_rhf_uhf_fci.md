---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI\". Explicit unchanged STO-3G s contraction, R1.4/3.0bohr, finite-basis FCI and broken-spin UHF; not exact continuum chemistry. Distances1.4/3.0bohr and total energies in hartree. Two electrons in2AOs, each an explicitly supplied three-primitive contracted Hs function. Check two saved PySCF RHF energies, an analytic paired g/u variational polynomial, the even2x2 FCI block and independent fermion assembly. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested. Reference type: semi-analytic. Model identifier: stationary-schrodinger. Reference formula: F^\\sigma=h+J[P^\\alpha+P^\\beta]-K[P^\\sigma],\\quad F^\\sigma C^\\sigma=SC^\\sigma\\varepsilon^\\sigma;\\quad \\langle S^2\\rangle_{1\\alpha,1\\beta}=1-|c_\\alpha^\\dagger S c_\\beta|^2;\\quad H_{pq,rs}=h_{pr}\\delta_{qs}+h_{qs}\\delta_{pr}+(pr|qs),\\quad E_{\\rm tot}=E_{\\rm el}+E_{NN}. Published parameters: {\"case_id\": \"h2-rhf-uhf-fci\", \"case_input_keys\": [\"molecule98\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/molecule98\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}."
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
    "legacy_id": "h2-rhf-uhf-fci",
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
      "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
      "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution h2-rhf-uhf-fci. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Explicit unchanged STO-3G s contraction, R1.4/3.0bohr, finite-basis FCI and broken-spin UHF; not exact continuum chemistry. Distances1.4/3.0bohr and total energies in hartree. Two electrons in2AOs, each an explicitly supplied three-primitive contracted Hs function.",
          "ja": "H-H距離1.4/3.0bohr、2電子、HごとにSTO-3G縮約s軌道を1個用います。 核間距離1.4/3.0bohr、全エネルギーhartree。各Hに同じ明示3primitiveのs型収縮を1つ置く2AO/2電子の固定部分空間。"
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
        "formula": "F^\\sigma=h+J[P^\\alpha+P^\\beta]-K[P^\\sigma],\\quad F^\\sigma C^\\sigma=SC^\\sigma\\varepsilon^\\sigma;\\quad \\langle S^2\\rangle_{1\\alpha,1\\beta}=1-|c_\\alpha^\\dagger S c_\\beta|^2;\\quad H_{pq,rs}=h_{pr}\\delta_{qs}+h_{qs}\\delta_{pr}+(pr|qs),\\quad E_{\\rm tot}=E_{\\rm el}+E_{NN}",
        "id": "h2-rhf-uhf-fci",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "stationary-schrodinger",
        "parameters": {
          "case_id": "h2-rhf-uhf-fci",
          "case_input_keys": [
            "molecule98"
          ],
          "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/molecule98",
            "member": "inputs.json",
            "registry_group": "quantum-small",
            "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#h2-rhf-uhf-fci",
          "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#h2-rhf-uhf-fci"
        },
        "reference_scope": "Check two saved PySCF RHF energies, an analytic paired g/u variational polynomial, the even2x2 FCI block and independent fermion assembly. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/molecular-hf-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/h2-rhf/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/h2-rhf/?lang=ja"
                },
                "id": "h2-rhf",
                "input": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/inputs.json",
                "kind": "common",
                "method_ids": [
                  "hartree-fock",
                  "electronic-bases",
                  "scf"
                ],
                "name": {
                  "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
                  "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大"
                },
                "scope": {
                  "en": "Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation.",
                  "ja": "孤立・Born–Oppenheimer・非相対論・2電子閉殻H₂。3核間距離でSTO-3Gと入れ子s型Gaussian基底を比較。RHFの数値検証であり、分子DFT・周期系・完全基底極限や正しい解離を検証しない。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=ja"
                },
                "id": "h2-rhf-uhf-fci",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "hartree-fock",
                  "configuration-interaction",
                  "scf"
                ],
                "name": {
                  "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
                  "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何"
                },
                "scope": {
                  "en": "Compare RHF, broken-spin UHF and finite-basis FCI for H2 at two fixed geometries in the same minimal basis.",
                  "ja": "同じ最小基底H2の2固定幾何で、RHF/UHF/有限基底FCIとスピン対称性を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/h2-rhf/?lang=ja"
            },
            "id": "h2-rhf",
            "image": {
              "caption": {
                "en": "Fixed-input H₂ RHF: separate geometry, s-basis sequence and SCF-tolerance comparisons. Reading states PySCF differences, histories and remaining finite-basis limits.",
                "ja": "固定入力のH₂ RHF：核間距離・s型基底系列・SCF公差を分けて比較。PySCFとの差、反復履歴と有限基底の残る制約を解説。"
              },
              "height": 570,
              "sha256": "ba6a00cf70bfffc53f66b874a12c783388858aa5277a44e7d5e323132b4bb31d",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/molecular-hf/2026-11-22/results/preview.png",
              "width": 1120
            },
            "name": {
              "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
              "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大"
            },
            "note": {
              "en": "Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested.",
              "ja": "2固定距離のみ。有限基底FCIは連続空間の厳密解ではなく、UHF定常解の一般的な大域最小性は保証しません。角運動量・完全基底・広い解離曲線は未検証。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://pyscf.org/user/scf.html",
          "https://pyscf.org/user/ci.html"
        ],
        "title": {
          "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
          "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=en#h2-rhf-uhf-fci-en-measurements",
          "ja": "/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=ja#h2-rhf-uhf-fci-ja-measurements"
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
        "pointer": "/cases/122",
        "record_sha256": "c8e4ab658bab10b8a1fd67d656c90254415ca5eaf9a928069d8ebf9ff51860a7",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#h2-rhf-uhf-fci",
      "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#h2-rhf-uhf-fci"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI\". Explicit unchanged STO-3G s contraction, R1.4/3.0bohr, finite-basis FCI and broken-spin UHF; not exact continuum chemistry. Distances1.4/3.0bohr and total energies in hartree. Two electrons in2AOs, each an explicitly supplied three-primitive contracted Hs function. Check two saved PySCF RHF energies, an analytic paired g/u variational polynomial, the even2x2 FCI block and independent fermion assembly. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested. Reference type: semi-analytic. Model identifier: stationary-schrodinger. Reference formula: F^\\sigma=h+J[P^\\alpha+P^\\beta]-K[P^\\sigma],\\quad F^\\sigma C^\\sigma=SC^\\sigma\\varepsilon^\\sigma;\\quad \\langle S^2\\rangle_{1\\alpha,1\\beta}=1-|c_\\alpha^\\dagger S c_\\beta|^2;\\quad H_{pq,rs}=h_{pr}\\delta_{qs}+h_{qs}\\delta_{pr}+(pr|qs),\\quad E_{\\rm tot}=E_{\\rm el}+E_{NN}. Published parameters: {\"case_id\": \"h2-rhf-uhf-fci\", \"case_input_keys\": [\"molecule98\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/molecule98\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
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
      "title": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-h2-rhf-uhf-fci"
    },
    "coverage": "Resource metadata for reference-solution h2-rhf-uhf-fci. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_h2_rhf_uhf_fci.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-h2-rhf-uhf-fci-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI\". Explicit unchanged STO-3G s contraction, R1.4/3.0bohr, finite-basis FCI and broken-spin UHF; not exact continuum chemistry. Distances1.4/3.0bohr and total energies in hartree. Two electrons in2AOs, each an explicitly supplied three-primitive contracted Hs function. Check two saved PySCF RHF energies, an analytic paired g/u variational polynomial, the even2x2 FCI block and independent fermion assembly. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested. Reference type: semi-analytic. Model identifier: stationary-schrodinger. Reference formula: F^\\sigma=h+J[P^\\alpha+P^\\beta]-K[P^\\sigma],\\quad F^\\sigma C^\\sigma=SC^\\sigma\\varepsilon^\\sigma;\\quad \\langle S^2\\rangle_{1\\alpha,1\\beta}=1-|c_\\alpha^\\dagger S c_\\beta|^2;\\quad H_{pq,rs}=h_{pr}\\delta_{qs}+h_{qs}\\delta_{pr}+(pr|qs),\\quad E_{\\rm tot}=E_{\\rm el}+E_{NN}. Published parameters: {\"case_id\": \"h2-rhf-uhf-fci\", \"case_input_keys\": [\"molecule98\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/molecule98\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "h2-rhf-uhf-fci",
          "最小基底H2のRHF/UHF/FCI・2固定幾何",
          "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
          "nma-reference-solution-h2-rhf-uhf-fci"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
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
  "id": "nma-reference-solution-h2-rhf-uhf-fci",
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
    "h2-rhf-uhf-fci",
    "最小基底H2のRHF/UHF/FCI・2固定幾何",
    "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
    "nma-reference-solution-h2-rhf-uhf-fci"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-h2-rhf-uhf-fci",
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

# Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI

NaN metadata entry for the reference solution "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI". Explicit unchanged STO-3G s contraction, R1.4/3.0bohr, finite-basis FCI and broken-spin UHF; not exact continuum chemistry. Distances1.4/3.0bohr and total energies in hartree. Two electrons in2AOs, each an explicitly supplied three-primitive contracted Hs function. Check two saved PySCF RHF energies, an analytic paired g/u variational polynomial, the even2x2 FCI block and independent fermion assembly. Only2fixed distances. Finite-basis FCI is not continuum exactness, and UHF stationarity is not a general global-minimum guarantee. Angular/complete-basis convergence and a broad dissociation curve remain untested. Reference type: semi-analytic. Model identifier: stationary-schrodinger. Reference formula: F^\sigma=h+J[P^\alpha+P^\beta]-K[P^\sigma],\quad F^\sigma C^\sigma=SC^\sigma\varepsilon^\sigma;\quad \langle S^2\rangle_{1\alpha,1\beta}=1-|c_\alpha^\dagger S c_\beta|^2;\quad H_{pq,rs}=h_{pr}\delta_{qs}+h_{qs}\delta_{pr}+(pr|qs),\quad E_{\rm tot}=E_{\rm el}+E_{NN}. Published parameters: {"case_id": "h2-rhf-uhf-fci", "case_input_keys": ["molecule98"], "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/molecule98", "member": "inputs.json", "registry_group": "quantum-small", "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-h2-rhf-uhf-fci
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/122
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

最小基底H2のRHF/UHF/FCI・2固定幾何



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
