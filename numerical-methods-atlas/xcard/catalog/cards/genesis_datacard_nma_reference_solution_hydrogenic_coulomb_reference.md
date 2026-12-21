---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Hydrogenic atoms: analytic references and grid refinement\". Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: stationary-schrodinger. Reference formula: E_n=-Z^2/(2n^2) hartree; normalized hydrogenic radial functions on r>=0. Published parameters: {\"charges\": [1, 2], \"domain_radii\": [4, 8, 16, 32], \"domain_step\": 0.01, \"r_max\": 60, \"states\": [[1, 0], [2, 0], [2, 1], [3, 2]], \"steps\": [0.04, 0.02, 0.01]}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "hydrogenic-coulomb-reference",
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
      "en": "Hydrogenic atoms: analytic references and grid refinement",
      "ja": "水素型原子：解析解と格子収束"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution hydrogenic-coulomb-reference. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh.",
          "ja": "非相対論・無限質量の点核。核電荷Z=1,2。縮約動径軌道を一様格子の2次中心差分で離散化。"
        },
        "bounds": [
          [
            0.0,
            60.0
          ]
        ],
        "citations": [
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "atlas-formula-or-saved-result",
            "title": "E_n=−Z²/(2n²) and Laguerre radial solutions, separating finite-grid and finite-box error.",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quantum-atoms/#hydrogenic"
          },
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "solution-background",
            "title": "Original method publication: Schrödinger, E. (1926), Quantisierung als Eigenwertproblem",
            "url": "https://doi.org/10.1002/andp.19263840404"
          }
        ],
        "components": [
          "radial-orbital"
        ],
        "dimension": 1,
        "field_type": "scalar",
        "formula": "E_n=-Z^2/(2n^2) hartree; normalized hydrogenic radial functions on r>=0",
        "id": "hydrogenic-coulomb-reference",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "stationary-schrodinger",
        "parameters": {
          "charges": [
            1,
            2
          ],
          "domain_radii": [
            4,
            8,
            16,
            32
          ],
          "domain_step": 0.01,
          "r_max": 60,
          "states": [
            [
              1,
              0
            ],
            [
              2,
              0
            ],
            [
              2,
              1
            ],
            [
              3,
              2
            ]
          ],
          "steps": [
            0.04,
            0.02,
            0.01
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/quantum-atoms/#hydrogenic",
          "ja": "/numerical-methods-atlas/ja/read/quantum-atoms/#hydrogenic"
        },
        "reference_class": "continuous-exact",
        "reference_contract": {
          "boundary": {
            "en": "Isolated boundaries, u(0)=u(r_max)=0. Main domain r_max=60 bohr; hydrogen 1s has a separate box-truncation study.",
            "ja": "孤立系、u(0)=u(r_max)=0。主計算r_max=60 bohr。H 1sの領域打切り依存は別に検査。"
          },
          "class": "continuous-exact",
          "equation_binding_scope": "Only existing equation IDs are bound. The stiff-cosine problem has no dedicated equation-registry entry; its model tag remains descriptive, not a newly invented catalog ID.",
          "equation_ids": [
            "stationary-schrodinger"
          ],
          "fixed_input_binding": {
            "json_pointer": "/hydrogenic",
            "media_type": "application/json",
            "sha256": "8680ad9e5b04b5689b52849c71d849ddb98f9ecc9bea851a0f09d2ee2fcc6237",
            "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/inputs.json"
          },
          "formula_derivation": {
            "historical_original_solution_verified": false,
            "identity": "Use the existing normalized Coulomb/Laguerre radial reference and E_n=-Z^2/(2*n^2) in atomic units. Analytic infinite-domain energies/orbitals are distinct from the finite-box centered-difference eigenproblem; existing source formulas and saved qualification are linked, not regenerated.",
            "review_scope": "Atlas algebraic identity/source-formula inspection and inherited immutable verification only; no new numerical execution or newly read original-paper body."
          },
          "independence": "Analytic formula distinct from timeintegrator/finite-difference solver; do notlabelsamecode finegridindependent.",
          "physical_model": "schrodinger-coulomb",
          "reference_evaluation": "Inherited immutable result and formula; not regenerated",
          "release_binding": {
            "archive_directory": "quantum-atoms-2026-11-21",
            "download": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/quantum-atoms-2026-11-21.zip",
            "family": "quantum-atoms",
            "manifest": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/source-manifest.json",
            "manifest_sha256": "c6d22b507028150eb09699fc0103d958e04764d1af9f98692f18ae111357d546",
            "recorded_skip_scope": "Preserve the original skipped cases and original edition scope; this card does not claim every packaged test executed.",
            "recorded_verification_counts": {
              "errors": 0,
              "failures": 0,
              "passed": 23,
              "skipped": 0,
              "tests": 23
            },
            "sha256": "f81c61b854e68b9750d960a17a133ee9a00ae7bd0c3ee268263caee626cf44c9",
            "verification": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/verification.json",
            "verification_scope": "Inherited immutable edition; no new run, archive extraction or archive rehash in this metadata migration.",
            "verification_sha256": "48d5d07d230326b03e8c06814146a6618f8b532c7f42ee488ed01f633fb43778",
            "version": "2026-11-21"
          },
          "sampling": {
            "en": "Reducedradialorbitals u(r)=rR_nl(r) at theactual uniform interior r points of dr=.04/.02/.01,rmax=60 bohr; energies compare infinite-domainCoulombvalues and finite-box errors areseparate.",
            "ja": "dr=0.04/0.02/0.01 bohr、rmax=60 bohr の実際の内部動径点で u=rR_nl を評価します。無限領域のエネルギーと有限箱・格子の誤差を区別します。"
          },
          "saved_output_bindings": [
            {
              "format": "json",
              "id": "results",
              "json_pointer": "/hydrogenic",
              "sha256": "953896b55df923dcbf13ced8fdb60b699918597cded8e986807b241f1192e739",
              "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/results.json"
            },
            {
              "format": "csv",
              "id": "hydrogenic-z1-n1-l0",
              "sha256": "b00c67ed623bbd98d3ea29feed6ac89446f54d17cfd6a2ef97d9be46eb2d4cff",
              "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z1-n1-l0.csv"
            },
            {
              "format": "csv",
              "id": "hydrogenic-z1-n2-l0",
              "sha256": "ca41c51afb53299779ac47de455ce12238e57e59bb77a885776960a6b3f7429f",
              "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z1-n2-l0.csv"
            },
            {
              "format": "csv",
              "id": "hydrogenic-z1-n2-l1",
              "sha256": "506ce166c04e8b752b39a4d213a5ba27225c611e632056c37b98e214ff13b4ef",
              "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z1-n2-l1.csv"
            },
            {
              "format": "csv",
              "id": "hydrogenic-z1-n3-l2",
              "sha256": "834d641826f32f21dde2b7cee1985845c29489a5cee1c80d8f925fbabe8a9d77",
              "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z1-n3-l2.csv"
            },
            {
              "format": "csv",
              "id": "hydrogenic-z2-n1-l0",
              "sha256": "7237ffefc37504bab5050a6c35f84b9b1284b2e1ecde9001e684319148a1e82c",
              "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z2-n1-l0.csv"
            },
            {
              "format": "csv",
              "id": "hydrogenic-z2-n2-l0",
              "sha256": "325acf636fee554d4dca765d8d824f46df5291c016261efccd28f328b19734ce",
              "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z2-n2-l0.csv"
            },
            {
              "format": "csv",
              "id": "hydrogenic-z2-n2-l1",
              "sha256": "c15d122c7dd9363296a77e61a987db71e823910705825ae7748ac325d1c4f066",
              "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z2-n2-l1.csv"
            },
            {
              "format": "csv",
              "id": "hydrogenic-z2-n3-l2",
              "sha256": "0b3c44b4035123ba7c385a8137b98bffba50e45e62f8b646e393c027a80d0ab6",
              "url": "https://hrkoyama.github.io/code/quantum-atoms/2026-11-21/results/profiles/hydrogenic-z2-n3-l2.csv"
            }
          ],
          "units": {
            "en": "Atomic units: energy in hartree, distance in bohr.",
            "ja": "原子単位系：エネルギーhartree、距離bohr。"
          }
        },
        "reference_scope": "Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions.",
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
              "en": "An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
              "ja": "既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quantum-atoms/#hydrogenic",
          "https://doi.org/10.1002/andp.19263840404"
        ],
        "title": {
          "en": "Hydrogenic atoms: analytic references and grid refinement",
          "ja": "水素型原子：解析解と格子収束"
        },
        "view": {
          "en": "/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=en",
          "ja": "/numerical-methods-atlas/problems/hydrogenic-atoms/?lang=ja"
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
        "pointer": "/cases/118",
        "record_sha256": "a3e9f562ed9d0062855388d66d978173e9ec2ab3252b7628d1d9e0f0ca1a1fcc",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/quantum-atoms/#hydrogenic",
      "ja": "/numerical-methods-atlas/ja/read/quantum-atoms/#hydrogenic"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Hydrogenic atoms: analytic references and grid refinement\". Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: stationary-schrodinger. Reference formula: E_n=-Z^2/(2n^2) hartree; normalized hydrogenic radial functions on r>=0. Published parameters: {\"charges\": [1, 2], \"domain_radii\": [4, 8, 16, 32], \"domain_step\": 0.01, \"r_max\": 60, \"states\": [[1, 0], [2, 0], [2, 1], [3, 2]], \"steps\": [0.04, 0.02, 0.01]}.",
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
      "title": "Hydrogenic atoms: analytic references and grid refinement",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-hydrogenic-coulomb-reference"
    },
    "coverage": "Resource metadata for reference-solution hydrogenic-coulomb-reference. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_hydrogenic_coulomb_reference.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-hydrogenic-coulomb-reference-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Hydrogenic atoms: analytic references and grid refinement\". Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: stationary-schrodinger. Reference formula: E_n=-Z^2/(2n^2) hartree; normalized hydrogenic radial functions on r>=0. Published parameters: {\"charges\": [1, 2], \"domain_radii\": [4, 8, 16, 32], \"domain_step\": 0.01, \"r_max\": 60, \"states\": [[1, 0], [2, 0], [2, 1], [3, 2]], \"steps\": [0.04, 0.02, 0.01]}.",
        "keywords": [
          "reference-solution",
          "hydrogenic-coulomb-reference",
          "水素型原子：解析解と格子収束",
          "Hydrogenic atoms: analytic references and grid refinement",
          "nma-reference-solution-hydrogenic-coulomb-reference"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Hydrogenic atoms: analytic references and grid refinement",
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
  "id": "nma-reference-solution-hydrogenic-coulomb-reference",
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
    "hydrogenic-coulomb-reference",
    "水素型原子：解析解と格子収束",
    "Hydrogenic atoms: analytic references and grid refinement",
    "nma-reference-solution-hydrogenic-coulomb-reference"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Hydrogenic atoms: analytic references and grid refinement",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-hydrogenic-coulomb-reference",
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

# Hydrogenic atoms: analytic references and grid refinement

NaN metadata entry for the reference solution "Hydrogenic atoms: analytic references and grid refinement". Nonrelativistic infinite-mass point nucleus, Z=1,2. Reduced radial orbitals use second-order central differences on a uniform mesh. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: stationary-schrodinger. Reference formula: E_n=-Z^2/(2n^2) hartree; normalized hydrogenic radial functions on r>=0. Published parameters: {"charges": [1, 2], "domain_radii": [4, 8, 16, 32], "domain_step": 0.01, "r_max": 60, "states": [[1, 0], [2, 0], [2, 1], [3, 2]], "steps": [0.04, 0.02, 0.01]}.

## Identity and scope

- Card ID: nma-reference-solution-hydrogenic-coulomb-reference
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/118
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

水素型原子：解析解と格子収束



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
