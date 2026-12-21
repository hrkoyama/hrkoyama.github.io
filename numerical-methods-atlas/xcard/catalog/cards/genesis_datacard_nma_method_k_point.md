---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Connect periodic boundaries, Bloch representations and Brillouin-zone integration. Limited to a selected local GTH and fixed He cell. Nonlocal/PAW/general-element transferability, metals/smearing, a complete-basis limit and agreement with experiment are unvalidated. BZ quadrature meshes are distinct from band paths.",
      "ja": "周期境界、Bloch表現、Brillouin領域の積分をつなぐ。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "k-point",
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
      "en": "Periodic electronic structure and k-point sampling",
      "ja": "周期電子状態とk点"
    },
    "original_metadata_description": {
      "en": "Connect periodic boundaries, Bloch representations and Brillouin-zone integration.",
      "ja": "周期境界、Bloch表現、Brillouin領域の積分をつなぐ。"
    },
    "records": [
      {
        "aliases": [
          "k点",
          "Monkhorst–Pack",
          "Bloch",
          "Brillouin zone"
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
          "en": "Distinguish metallic occupation/smearing dependence, finite-temperature free energy and zero-temperature energy. Whether Γ-only sampling is adequate depends on the system and cell.",
          "ja": "金属の占有とsmearing幅の依存、有限温度の自由エネルギーと零温度エネルギーを区別します。Γ点だけで十分かは系とセルに依存します。"
        },
        "code_modules": [],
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
        "id": "k-point",
        "limitations": {
          "en": "Limited to a selected local GTH and fixed He cell. Nonlocal/PAW/general-element transferability, metals/smearing, a complete-basis limit and agreement with experiment are unvalidated. BZ quadrature meshes are distinct from band paths.",
          "ja": "選択した局所GTHと固定Heセルでの実行例に限定。非局所・PAW・他元素への移植性、金属・smearing、完全基底極限や実験値との一致は未検証。k点はBZ積分用で、バンド経路とは区別。"
        },
        "metadata_review": {
          "level": "scoped library-backed periodic-He execution and independent-reference checks; general-material validation is not implied",
          "on": "2026-11-22"
        },
        "name": {
          "en": "Periodic electronic structure and k-point sampling",
          "ja": "周期電子状態とk点"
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
          "en": "/numerical-methods-atlas/en/read/periodic-dft/#kpoint-quadrature",
          "ja": "/numerical-methods-atlas/ja/read/periodic-dft/#kpoint-quadrature"
        },
        "references": [
          {
            "id": "monkhorst1976",
            "kind": "primary-paper",
            "label": "Monkhorst, H. J.; Pack, J. D. (1976), Special points for Brillouin-zone integrations",
            "scope": "Primary publication entry point for the quantum-chemistry overview. Bibliographic/introductory review only; full-paper equations and numerical results have not been reproduced.",
            "url": "https://doi.org/10.1103/PhysRevB.13.5188"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Connect periodic boundaries, Bloch representations and Brillouin-zone integration.",
          "ja": "周期境界、Bloch表現、Brillouin領域の積分をつなぐ。"
        },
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
        "pointer": "/methods/103",
        "record_sha256": "ae1575b5ab7b004483e081442a78145537119435a0a62498a4552738292b0969",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/periodic-dft/#kpoint-quadrature",
      "ja": "/numerical-methods-atlas/ja/read/periodic-dft/#kpoint-quadrature"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Connect periodic boundaries, Bloch representations and Brillouin-zone integration. Limited to a selected local GTH and fixed He cell. Nonlocal/PAW/general-element transferability, metals/smearing, a complete-basis limit and agreement with experiment are unvalidated. BZ quadrature meshes are distinct from band paths.",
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
      "title": "Periodic electronic structure and k-point sampling",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-k-point"
    },
    "coverage": "Resource metadata for method k-point. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_k_point.md",
        "id": {
          "type": "local",
          "value": "nma-method-k-point-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Connect periodic boundaries, Bloch representations and Brillouin-zone integration. Limited to a selected local GTH and fixed He cell. Nonlocal/PAW/general-element transferability, metals/smearing, a complete-basis limit and agreement with experiment are unvalidated. BZ quadrature meshes are distinct from band paths.",
        "keywords": [
          "method",
          "k-point",
          "周期電子状態とk点",
          "Periodic electronic structure and k-point sampling",
          "k点",
          "Monkhorst–Pack",
          "Bloch",
          "Brillouin zone",
          "nma-method-k-point"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Periodic electronic structure and k-point sampling",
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
  "id": "nma-method-k-point",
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
    "k-point",
    "周期電子状態とk点",
    "Periodic electronic structure and k-point sampling",
    "k点",
    "Monkhorst–Pack",
    "Bloch",
    "Brillouin zone",
    "nma-method-k-point"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Periodic electronic structure and k-point sampling",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-k-point",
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

# Periodic electronic structure and k-point sampling

Metadata record describing an atlas method resource. Connect periodic boundaries, Bloch representations and Brillouin-zone integration. Limited to a selected local GTH and fixed He cell. Nonlocal/PAW/general-element transferability, metals/smearing, a complete-basis limit and agreement with experiment are unvalidated. BZ quadrature meshes are distinct from band paths.

## Identity and scope

- Card ID: nma-method-k-point
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/103
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

周期電子状態とk点

周期境界、Bloch表現、Brillouin領域の積分をつなぐ。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
