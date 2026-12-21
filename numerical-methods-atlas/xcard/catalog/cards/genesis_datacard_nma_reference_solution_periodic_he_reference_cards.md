---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Immutable periodic-helium energy and force reference audit\". Audit saved six-coordinate FD and Gaussian/PW comparisons; source versions, local-only He GTH, XC/units/cell/electron count fixed. No new k/basis/cutoff scans. Artificial He2,4electrons,5bohr cell. Stored geometry/localGTH version/LDA_X+VWN/Libxc/PySCF/DFTK versions remain fixed in saved-data/periodic-he-reference.json. Energy hartree; force hartree/bohr. Run zero electronic calculations. Preserve cell, units, local-only GTH, XC, electron counts and engine-version provenance; identify shared Libxc formulas. Audit of stored6force components, energy differences and Gaussian/PW comparisons; zero new electronic solves. No new basis/k/cutoff scans, materials, metals or longMD claim. Reference type: numerical-reference. Model identifier: kohn-sham-model. Reference formula: F_{A\\alpha}=-\\frac{\\partial E}{\\partial R_{A\\alpha}},\\quad F^{\\rm FD}_{A\\alpha}=-\\frac{E(R_{A\\alpha}+\\delta)-E(R_{A\\alpha}-\\delta)}{2\\delta}. Published parameters: {\"case_id\": \"periodic-he-reference-cards\", \"case_input_keys\": [], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}."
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
    "legacy_id": "periodic-he-reference-cards",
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
      "en": "Immutable periodic-helium energy and force reference audit",
      "ja": "保存周期Heエネルギー・力の参照台帳"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution periodic-he-reference-cards. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Audit saved six-coordinate FD and Gaussian/PW comparisons; source versions, local-only He GTH, XC/units/cell/electron count fixed. No new k/basis/cutoff scans. Artificial He2,4electrons,5bohr cell. Stored geometry/localGTH version/LDA_X+VWN/Libxc/PySCF/DFTK versions remain fixed in saved-data/periodic-he-reference.json. Energy hartree; force hartree/bohr.",
          "ja": "人工2He・4電子・5bohrセル、局所のみのGTH、固定LDA_X+VWNとコード版です。 人工He2、4電子、5bohrセル。保存した幾何・局所GTH版・LDA_X+VWN/Libxc・PySCF/DFTK版をsaved-data/periodic-he-reference.jsonに固定。エネルギーhartree、力hartree/bohr。"
        },
        "bounds": [],
        "citations": [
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
        "formula": "F_{A\\alpha}=-\\frac{\\partial E}{\\partial R_{A\\alpha}},\\quad F^{\\rm FD}_{A\\alpha}=-\\frac{E(R_{A\\alpha}+\\delta)-E(R_{A\\alpha}-\\delta)}{2\\delta}",
        "id": "periodic-he-reference-cards",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "kohn-sham-model",
        "parameters": {
          "case_id": "periodic-he-reference-cards",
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
          "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#periodic-he-reference-cards",
          "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#periodic-he-reference-cards"
        },
        "reference_scope": "Run zero electronic calculations. Preserve cell, units, local-only GTH, XC, electron counts and engine-version provenance; identify shared Libxc formulas. Audit of stored6force components, energy differences and Gaussian/PW comparisons; zero new electronic solves. No new basis/k/cutoff scans, materials, metals or longMD claim.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/periodic-dft-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-dft/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-dft/?lang=ja"
                },
                "id": "periodic-he-dft",
                "input": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/inputs.json",
                "kind": "common",
                "method_ids": [
                  "kohn-sham-dft",
                  "electronic-bases",
                  "scf",
                  "xc-functionals",
                  "pseudopotentials",
                  "k-point"
                ],
                "name": {
                  "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
                  "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF"
                },
                "scope": {
                  "en": "Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated.",
                  "ja": "固定した1原子単純立方Heセル（格子定数4 bohr、価電子2、非偏極LDA_X＋VWN5、局所GTH）。PySCFを使う実行・検証ワークフロー。11設定でk点・Gaussian軌道基底・FFT補助格子・SCFを別々に比較し、Γ／2³は独立DFTK平面波参照と照合。平衡He結晶・完全基底・金属・一般物質は未検証。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-dft/?lang=ja"
            },
            "id": "periodic-he-dft",
            "image": {
              "caption": {
                "en": "Periodic LDA for fixed He: separate Gamma/k sampling, Gaussian orbital basis, FFT grid and SCF. Includes independently converged DFTK plane-wave reference differences.",
                "ja": "固定Heセルの周期LDA：Γ点とkメッシュ、Gaussian軌道基底・FFT格子・SCFを分離。DFTK平面波参照の打切り収束と差も表示。"
              },
              "height": 1125,
              "sha256": "cfc54c4f1adb395de91152204cadbf44f6653864032d1fe7307fb6c44ecc3168",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/periodic-dft/2026-11-22/results/preview.png",
              "width": 1950
            },
            "name": {
              "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
              "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF"
            },
            "note": {
              "en": "Audit of stored6force components, energy differences and Gaussian/PW comparisons; zero new electronic solves. No new basis/k/cutoff scans, materials, metals or longMD claim.",
              "ja": "既存の6力成分・エネルギー差分・Gaussian/PW比較の保存値照合です。電子計算の追加0回。新しい基底/k/カットオフ走査、一般物質、金属、長時間MDへ拡張しません。"
            },
            "relation": "same-problem"
          },
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-forces/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-forces/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/periodic-forces-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-forces/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-forces/?lang=ja"
                },
                "id": "periodic-he-forces",
                "input": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/inputs.json",
                "kind": "common",
                "method_ids": [
                  "kohn-sham-dft",
                  "electronic-bases",
                  "scf",
                  "xc-functionals",
                  "pseudopotentials",
                  "k-point"
                ],
                "name": {
                  "en": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
                  "ja": "周期He₂の原子間力：解析力・有限差分・BOMD接続"
                },
                "scope": {
                  "en": "Asymmetric two-He periodic cell with local GTH and LDA exchange plus VWN5. Compare PySCF analytic forces, including Gaussian-basis derivatives, with energy finite differences for all six coordinates and independent DFTK plane waves. Separate force basis, k-point, SCF and FFT refinement. BOMD coverage is a force interface and short step comparison; long NVE, CPMD and general materials remain unvalidated.",
                  "ja": "非対称な2原子He周期セル・局所GTH・LDA交換＋VWN5。PySCFの解析力（Gaussian基底の微分を含む）を全6座標のエネルギー有限差分とDFTK平面波参照で照合し、力の基底・k点・SCF・FFT収束を分離。BOMDの力供給と短い刻み比較に限定し、長時間NVE・CPMD・一般物質は未検証。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=ja"
                },
                "id": "periodic-he-reference-cards",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "kohn-sham-dft",
                  "pseudopotentials"
                ],
                "name": {
                  "en": "Immutable periodic-helium energy and force reference audit",
                  "ja": "保存周期Heエネルギー・力の参照台帳"
                },
                "scope": {
                  "en": "Map saved periodic-He energies and six-coordinate forces to unchanged independent references and criteria.",
                  "ja": "既存周期Heのエネルギーと6座標力を、保存参照と元の受入基準へ対応付けます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-forces/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/periodic-he-forces/?lang=ja"
            },
            "id": "periodic-he-forces",
            "image": {
              "caption": {
                "en": "Asymmetric-He₂ analytic forces versus energy finite differences and DFTK reference. Force k-point, basis, FFT and SCF refinement, plus a local BOMD interface check.",
                "ja": "非対称He₂の解析力をエネルギー有限差分とDFTK参照で比較。力のk点・基底・FFT・SCF収束とBOMDの局所接続確認。"
              },
              "height": 518,
              "sha256": "ea952ee104c44d0b229c56751d9c147629d58f661ebb95c2821e6b895b24e4fb",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/periodic-forces/2026-11-22/results/preview.png",
              "width": 1680
            },
            "name": {
              "en": "Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface",
              "ja": "周期He₂の原子間力：解析力・有限差分・BOMD接続"
            },
            "note": {
              "en": "Audit of stored6force components, energy differences and Gaussian/PW comparisons; zero new electronic solves. No new basis/k/cutoff scans, materials, metals or longMD claim.",
              "ja": "既存の6力成分・エネルギー差分・Gaussian/PW比較の保存値照合です。電子計算の追加0回。新しい基底/k/カットオフ走査、一般物質、金属、長時間MDへ拡張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://docs.dftk.org/stable/examples/pseudopotentials/",
          "https://pyscf.org/user/scf.html"
        ],
        "title": {
          "en": "Immutable periodic-helium energy and force reference audit",
          "ja": "保存周期Heエネルギー・力の参照台帳"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=en#periodic-he-reference-cards-en-measurements",
          "ja": "/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=ja#periodic-he-reference-cards-ja-measurements"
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
        "pointer": "/cases/124",
        "record_sha256": "7adf545d5e49c4654a9418d297119cf3cadafae9eff75b7cc4332cab2758d6d8",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#periodic-he-reference-cards",
      "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#periodic-he-reference-cards"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Immutable periodic-helium energy and force reference audit\". Audit saved six-coordinate FD and Gaussian/PW comparisons; source versions, local-only He GTH, XC/units/cell/electron count fixed. No new k/basis/cutoff scans. Artificial He2,4electrons,5bohr cell. Stored geometry/localGTH version/LDA_X+VWN/Libxc/PySCF/DFTK versions remain fixed in saved-data/periodic-he-reference.json. Energy hartree; force hartree/bohr. Run zero electronic calculations. Preserve cell, units, local-only GTH, XC, electron counts and engine-version provenance; identify shared Libxc formulas. Audit of stored6force components, energy differences and Gaussian/PW comparisons; zero new electronic solves. No new basis/k/cutoff scans, materials, metals or longMD claim. Reference type: numerical-reference. Model identifier: kohn-sham-model. Reference formula: F_{A\\alpha}=-\\frac{\\partial E}{\\partial R_{A\\alpha}},\\quad F^{\\rm FD}_{A\\alpha}=-\\frac{E(R_{A\\alpha}+\\delta)-E(R_{A\\alpha}-\\delta)}{2\\delta}. Published parameters: {\"case_id\": \"periodic-he-reference-cards\", \"case_input_keys\": [], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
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
      "title": "Immutable periodic-helium energy and force reference audit",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-periodic-he-reference-cards"
    },
    "coverage": "Resource metadata for reference-solution periodic-he-reference-cards. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_periodic_he_reference_cards.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-periodic-he-reference-cards-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Immutable periodic-helium energy and force reference audit\". Audit saved six-coordinate FD and Gaussian/PW comparisons; source versions, local-only He GTH, XC/units/cell/electron count fixed. No new k/basis/cutoff scans. Artificial He2,4electrons,5bohr cell. Stored geometry/localGTH version/LDA_X+VWN/Libxc/PySCF/DFTK versions remain fixed in saved-data/periodic-he-reference.json. Energy hartree; force hartree/bohr. Run zero electronic calculations. Preserve cell, units, local-only GTH, XC, electron counts and engine-version provenance; identify shared Libxc formulas. Audit of stored6force components, energy differences and Gaussian/PW comparisons; zero new electronic solves. No new basis/k/cutoff scans, materials, metals or longMD claim. Reference type: numerical-reference. Model identifier: kohn-sham-model. Reference formula: F_{A\\alpha}=-\\frac{\\partial E}{\\partial R_{A\\alpha}},\\quad F^{\\rm FD}_{A\\alpha}=-\\frac{E(R_{A\\alpha}+\\delta)-E(R_{A\\alpha}-\\delta)}{2\\delta}. Published parameters: {\"case_id\": \"periodic-he-reference-cards\", \"case_input_keys\": [], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "periodic-he-reference-cards",
          "保存周期Heエネルギー・力の参照台帳",
          "Immutable periodic-helium energy and force reference audit",
          "nma-reference-solution-periodic-he-reference-cards"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Immutable periodic-helium energy and force reference audit",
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
  "id": "nma-reference-solution-periodic-he-reference-cards",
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
    "periodic-he-reference-cards",
    "保存周期Heエネルギー・力の参照台帳",
    "Immutable periodic-helium energy and force reference audit",
    "nma-reference-solution-periodic-he-reference-cards"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Immutable periodic-helium energy and force reference audit",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-periodic-he-reference-cards",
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

# Immutable periodic-helium energy and force reference audit

NaN metadata entry for the reference solution "Immutable periodic-helium energy and force reference audit". Audit saved six-coordinate FD and Gaussian/PW comparisons; source versions, local-only He GTH, XC/units/cell/electron count fixed. No new k/basis/cutoff scans. Artificial He2,4electrons,5bohr cell. Stored geometry/localGTH version/LDA_X+VWN/Libxc/PySCF/DFTK versions remain fixed in saved-data/periodic-he-reference.json. Energy hartree; force hartree/bohr. Run zero electronic calculations. Preserve cell, units, local-only GTH, XC, electron counts and engine-version provenance; identify shared Libxc formulas. Audit of stored6force components, energy differences and Gaussian/PW comparisons; zero new electronic solves. No new basis/k/cutoff scans, materials, metals or longMD claim. Reference type: numerical-reference. Model identifier: kohn-sham-model. Reference formula: F_{A\alpha}=-\frac{\partial E}{\partial R_{A\alpha}},\quad F^{\rm FD}_{A\alpha}=-\frac{E(R_{A\alpha}+\delta)-E(R_{A\alpha}-\delta)}{2\delta}. Published parameters: {"case_id": "periodic-he-reference-cards", "case_input_keys": [], "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "public_inputs": {"edition": "2026-11-25", "json_pointer": "", "member": "inputs.json", "registry_group": "quantum-small", "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-periodic-he-reference-cards
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/124
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

保存周期Heエネルギー・力の参照台帳



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
