---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Map core-electron treatments and effective electronic representations. Limited to a selected local GTH and fixed He cell. Nonlocal/PAW/general-element transferability, metals/smearing, a complete-basis limit and agreement with experiment are unvalidated. BZ quadrature meshes are distinct from band paths.",
      "ja": "内殻の扱いと有効な電子状態表現の位置付けを示す。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "pseudopotentials",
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
      "en": "Pseudopotentials and PAW",
      "ja": "擬ポテンシャル・PAW"
    },
    "original_metadata_description": {
      "en": "Map core-electron treatments and effective electronic representations.",
      "ja": "内殻の扱いと有効な電子状態表現の位置付けを示す。"
    },
    "records": [
      {
        "aliases": [
          "擬ポテンシャル",
          "PAW",
          "norm-conserving",
          "ultrasoft"
        ],
        "assumptions": [
          "Fixed neutral simple-cubic He cell, two valence electrons, unpolarized LDA_X + LDA_C_VWN (VWN5), selected local GTH potential.",
          "Uniform Gamma-centered 3D fractional k meshes and weights are explicit in input.",
          "This is an original PySCF driver and validation workflow, not an independently authored DFT engine. Independent reference is separately executed DFTK."
        ],
        "assumptions_ja": [
          "固定した中性単純立方Heセル・価電子2・スピン非偏極LDA_X＋LDA_C_VWN（VWN5）・選択した局所GTH。",
          "Γを含む3次元一様kメッシュの分率座標と重みを入力に明示。",
          "独自のPySCF実行・検証ワークフローであり、自作DFTエンジンではない。独立参照は別実行のDFTK。"
        ],
        "boundary_conditions": "Three-dimensional Bloch periodic boundary conditions; explicit neutral one-atom cell, two electrons.",
        "boundary_conditions_ja": "3次元Bloch周期境界条件。明示した中性1原子セル・価電子2。",
        "caution": {
          "en": "Do not compare absolute energy zeroes across different pseudopotentials without alignment. Cutoff convergence alone does not establish transferability.",
          "ja": "異なる擬ポテンシャルの全エネルギーの零点を無条件に比較しません。平面波カットオフの収束だけで移植性が証明されるわけではありません。"
        },
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "periodic-he-reference-cards",
            "periodic-projector-occupations"
          ],
          "edition": "2026-11-25",
          "group": "quantum-small"
        },
        "example_scope": {
          "en": "Periodic KS-DFT for one fixed simple-cubic He cell. An educational PySCF workflow separately checks Gamma/k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF tolerances against independent DFTK plane waves with identical GTH parameters and LDA exchange plus VWN5 correlation. Does not validate equilibrium helium solids, general materials or metals.",
          "ja": "固定した1原子単純立方Heセルの周期KS-DFT。PySCFを使う教育用ワークフローで、Γ点／k点、Gaussian軌道基底、FFT補助格子、SCF公差を別々に検査し、同じGTHパラメータ・LDA交換＋VWN5相関のDFTK平面波計算と比較。平衡He結晶や一般物質・金属の検証ではありません。"
        },
        "force_examples": [
          "periodic-he-forces"
        ],
        "force_scope": {
          "en": "Asymmetric two-He periodic cell with local GTH and LDA exchange plus VWN5. Compare PySCF analytic forces, including Gaussian-basis derivatives, with energy finite differences for all six coordinates and independent DFTK plane waves. Separate force basis, k-point, SCF and FFT refinement. BOMD coverage is a force interface and short step comparison; long NVE, CPMD and general materials remain unvalidated.",
          "ja": "非対称な2原子He周期セル・局所GTH・LDA交換＋VWN5。PySCFの解析力（Gaussian基底の微分を含む）を全6座標のエネルギー有限差分とDFTK平面波参照で照合し、力の基底・k点・SCF・FFT収束を分離。BOMDの力供給と短い刻み比較に限定し、長時間NVE・CPMD・一般物質は未検証。"
        },
        "group": {
          "en": "Electronic structure & quantum chemistry",
          "id": "quantum",
          "ja": "電子状態・量子化学"
        },
        "id": "pseudopotentials",
        "limitations": {
          "en": "Limited to a selected local GTH and fixed He cell. Nonlocal/PAW/general-element transferability, metals/smearing, a complete-basis limit and agreement with experiment are unvalidated. BZ quadrature meshes are distinct from band paths.",
          "ja": "選択した局所GTHと固定Heセルでの実行例に限定。非局所・PAW・他元素への移植性、金属・smearing、完全基底極限や実験値との一致は未検証。k点はBZ積分用で、バンド経路とは区別。"
        },
        "metadata_review": {
          "level": "scoped library-backed periodic-He execution and independent-reference checks; general-material validation is not implied",
          "on": "2026-11-22"
        },
        "name": {
          "en": "Pseudopotentials and PAW",
          "ja": "擬ポテンシャル・PAW"
        },
        "next_deliverable": {
          "en": "Maintain fixed inputs, saved references and release integrity for the existing small examples; rerun a few representative cases when needed. Large basis/k-point sweeps, expensive independent-reference regeneration and long BOMD/CPMD trajectories are considered separately only on explicit need.",
          "ja": "既存の小規模例の固定入力・保存済み参照・配布物の整合を維持し、必要時に少数の代表ケースを再実行する。大規模な基底・k点走査、重い独立参照の再生成、長時間BOMD／CPMDは、必要性が指定された場合だけ別途検討する。"
        },
        "origin": "curated-quantum-reading",
        "periodic_examples": [
          "periodic-he-dft"
        ],
        "periodic_scope": {
          "en": "Periodic KS-DFT for one fixed simple-cubic He cell. An educational PySCF workflow separately checks Gamma/k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF tolerances against independent DFTK plane waves with identical GTH parameters and LDA exchange plus VWN5 correlation. Does not validate equilibrium helium solids, general materials or metals.",
          "ja": "固定した1原子単純立方Heセルの周期KS-DFT。PySCFを使う教育用ワークフローで、Γ点／k点、Gaussian軌道基底、FFT補助格子、SCF公差を別々に検査し、同じGTHパラメータ・LDA交換＋VWN5相関のDFTK平面波計算と比較。平衡He結晶や一般物質・金属の検証ではありません。"
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/electronic-structure-steps/#pseudopotentials",
          "ja": "/numerical-methods-atlas/ja/read/electronic-structure-steps/#pseudopotentials"
        },
        "references": [
          {
            "id": "hamann1979",
            "kind": "primary-paper",
            "label": "Hamann, D. R.; Schlüter, M.; Chiang, C. (1979), Norm-Conserving Pseudopotentials",
            "scope": "Primary publication entry point for the quantum-chemistry overview. Bibliographic/introductory review only; full-paper equations and numerical results have not been reproduced.",
            "url": "https://doi.org/10.1103/PhysRevLett.43.1494"
          },
          {
            "id": "vanderbilt1990",
            "kind": "primary-paper",
            "label": "Vanderbilt, D. (1990), Soft self-consistent pseudopotentials in a generalized eigenvalue formalism",
            "scope": "Primary publication entry point for the quantum-chemistry overview. Bibliographic/introductory review only; full-paper equations and numerical results have not been reproduced.",
            "url": "https://doi.org/10.1103/PhysRevB.41.7892"
          },
          {
            "id": "blochl1994",
            "kind": "primary-paper",
            "label": "Blöchl, P. E. (1994), Projector augmented-wave method",
            "scope": "Primary publication entry point for the quantum-chemistry overview. Bibliographic/introductory review only; full-paper equations and numerical results have not been reproduced.",
            "url": "https://doi.org/10.1103/PhysRevB.50.17953"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Map core-electron treatments and effective electronic representations.",
          "ja": "内殻の扱いと有効な電子状態表現の位置付けを示す。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "No new SCF/DFTK/PySCF run, no basis/k/cutoff scans; preserve all old values and criteria. The He GTH is local-only, so its saved success does not test nonlocal projectors.",
                "ja": "新電子計算や基底・k点・cutoff走査は0回です。局所Heの成功を非局所擬ポテンシャルへ拡張しません。"
              },
              {
                "en": "The authored rank-one kernel is not an element-fitted norm-conserving pseudopotential. No self-consistent Hartree/XC, real metal, general material or long-time MD success.",
                "ja": "元素に合わせたノルム保存擬ポテンシャルではありません。実金属、自己無撞着Hartree/XC、一般材料や長時間MDは未検証です。"
              }
            ],
            "release": {
              "case_ids": [
                "periodic-he-reference-cards",
                "periodic-projector-occupations"
              ],
              "edition": "2026-11-25",
              "group": "quantum-small"
            },
            "scope": {
              "en": "Restricted fixed examples: Immutable periodic-helium energy and force reference audit, A three-wave periodic projector and Fermi-occupation model. Saved-reference audits are not new electronic calculations.",
              "ja": "固定した小規模例に限定：保存周期Heエネルギー・力の参照台帳、3平面波の非局所projectorと有限温度占有。保存参照監査は新しい電子計算ではありません。"
            }
          }
        ],
        "test_files": [],
        "units": "Atomic units: bohr, inverse bohr, hartree per neutral primitive cell; k fractions use reciprocal-lattice coordinates.",
        "units_ja": "原子単位系：bohr、逆bohr、中性基本セル当たりhartree。k点の分率値は逆格子基底での座標。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/102",
        "record_sha256": "eaf63094bac3c910762045dabd995d4d31124de57baf66be56b13f01c168c632",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/electronic-structure-steps/#pseudopotentials",
      "ja": "/numerical-methods-atlas/ja/read/electronic-structure-steps/#pseudopotentials"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Map core-electron treatments and effective electronic representations. Limited to a selected local GTH and fixed He cell. Nonlocal/PAW/general-element transferability, metals/smearing, a complete-basis limit and agreement with experiment are unvalidated. BZ quadrature meshes are distinct from band paths.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Pseudopotentials and PAW",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-pseudopotentials"
    },
    "coverage": "Resource metadata for method pseudopotentials. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_pseudopotentials.md",
        "id": {
          "type": "local",
          "value": "nma-method-pseudopotentials-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Map core-electron treatments and effective electronic representations. Limited to a selected local GTH and fixed He cell. Nonlocal/PAW/general-element transferability, metals/smearing, a complete-basis limit and agreement with experiment are unvalidated. BZ quadrature meshes are distinct from band paths.",
        "keywords": [
          "method",
          "pseudopotentials",
          "擬ポテンシャル・PAW",
          "Pseudopotentials and PAW",
          "擬ポテンシャル",
          "PAW",
          "norm-conserving",
          "ultrasoft",
          "nma-method-pseudopotentials"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Pseudopotentials and PAW",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-methods.json"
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
  "id": "nma-method-pseudopotentials",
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
    "method",
    "pseudopotentials",
    "擬ポテンシャル・PAW",
    "Pseudopotentials and PAW",
    "擬ポテンシャル",
    "PAW",
    "norm-conserving",
    "ultrasoft",
    "nma-method-pseudopotentials"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Pseudopotentials and PAW",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-pseudopotentials",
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

# Pseudopotentials and PAW

Metadata record describing an atlas method resource. Map core-electron treatments and effective electronic representations. Limited to a selected local GTH and fixed He cell. Nonlocal/PAW/general-element transferability, metals/smearing, a complete-basis limit and agreement with experiment are unvalidated. BZ quadrature meshes are distinct from band paths.

## Identity and scope

- Card ID: nma-method-pseudopotentials
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/102
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

擬ポテンシャル・PAW

内殻の扱いと有効な電子状態表現の位置付けを示す。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
