---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Connect atomic, Gaussian, Slater, plane-wave and real-space representations. Atomic/molecular example scope: Basis refinement in an H₂ s-Gaussian subspace. Monotone energy lowering alone is not convergence: report the last change and stated tolerance. No complete-basis, angular-momentum or systematic BSSE validation. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
      "ja": "原子軌道・Gaussian・Slater・平面波・実空間格子をつなぐ。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "electronic-bases",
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
      "en": "Electronic-structure basis sets",
      "ja": "電子状態計算の基底"
    },
    "original_metadata_description": {
      "en": "Connect atomic, Gaussian, Slater, plane-wave and real-space representations.",
      "ja": "原子軌道・Gaussian・Slater・平面波・実空間格子をつなぐ。"
    },
    "records": [
      {
        "aliases": [
          "Gaussian",
          "Slater",
          "平面波",
          "plane waves",
          "basis set"
        ],
        "assumptions": [
          "Atomic/molecular examples: Born–Oppenheimer, nonrelativistic isolated H2 closed-shell RHF, two electrons.",
          "Atomic/molecular examples: STO-3G comparison and nested atom-centered s-type Gaussian spaces; angular polarization is not included.",
          "Atomic/molecular examples: Overlap eigenvalues and condition numbers are checked; nearly dependent inputs fail instead of silently deleting functions.",
          "Periodic KS-DFT for one fixed simple-cubic He cell. An educational PySCF workflow separately checks Gamma/k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF tolerances against independent DFTK plane waves with identical GTH parameters and LDA exchange plus VWN5 correlation. Does not validate equilibrium helium solids, general materials or metals."
        ],
        "assumptions_ja": [
          "原子・分子の実行例：Born–Oppenheimer・非相対論・孤立H₂、2電子の閉殻RHF。",
          "原子・分子の実行例：STO-3Gと入れ子の原子中心s型Gaussian基底を比較。角運動量を増やす分極関数は含まない。",
          "原子・分子の実行例：重なり行列の固有値・条件数を確認。線形従属に近い入力は基底を黙って削らず失敗させる。",
          "固定した1原子単純立方Heセルの周期KS-DFT。PySCFを使う教育用ワークフローで、Γ点／k点、Gaussian軌道基底、FFT補助格子、SCF公差を別々に検査し、同じGTHパラメータ・LDA交換＋VWN5相関のDFTK平面波計算と比較。平衡He結晶や一般物質・金属の検証ではありません。"
        ],
        "boundary_conditions": "Atomic/molecular examples: Isolated finite molecule; analytic whole-space Gaussian integrals with no finite spatial box. Periodic He: three-dimensional Bloch boundaries in the fixed one-atom simple-cubic cell.",
        "boundary_conditions_ja": "原子・分子の実行例：孤立した有限分子。空間全域の解析Gaussian積分で、有限箱の境界は設けない。 周期He：固定1原子単純立方セルの3次元Bloch境界。",
        "caution": {
          "en": "Changing the basis is different from changing electron correlation or the functional. Check near-linear dependence, basis-set superposition error and pseudopotential compatibility.",
          "ja": "基底を変える操作と電子相関・汎関数を変える操作は別です。線形従属、基底重なり誤差、擬ポテンシャルとの整合性も確認します。"
        },
        "code_modules": [],
        "example_scope": {
          "en": "New H₂ closed-shell RHF example: original s-Gaussian integrals, independent PySCF comparisons, SCF residuals and basis refinement. Limited to finite s-type subspaces; does not validate general molecules, molecular DFT, periodic systems or correct dissociation.",
          "ja": "新しいH₂の閉殻RHF例：自作s型Gaussian積分、独立PySCF比較、SCF残差・基底拡大を確認。有限のs型部分空間に限定し、一般分子・分子DFT・周期系・正しい解離極限は検証しません。"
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
        "id": "electronic-bases",
        "limitations": {
          "en": "Atomic/molecular example scope: Basis refinement in an H₂ s-Gaussian subspace. Monotone energy lowering alone is not convergence: report the last change and stated tolerance. No complete-basis, angular-momentum or systematic BSSE validation. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
          "ja": "原子・分子の実行例の範囲：H₂のs型Gaussian部分空間での基底拡大試験です。エネルギーの単調低下だけでは収束とせず、最終差と指定公差を示します。完全基底極限、角運動量収束、BSSEの系統評価は未検証。 周期He側では別のPySCFドライバーがVWN5相関と周期k点積分を扱う。"
        },
        "metadata_review": {
          "level": "scoped H2 implementation with independent-reference and finite-s-subspace convergence evidence; full angular/complete-basis convergence untested",
          "molecular_scope_note": {
            "en": "New H₂ closed-shell RHF example: original s-Gaussian integrals, independent PySCF comparisons, SCF residuals and basis refinement. Limited to finite s-type subspaces; does not validate general molecules, molecular DFT, periodic systems or correct dissociation.",
            "ja": "新しいH₂の閉殻RHF例：自作s型Gaussian積分、独立PySCF比較、SCF残差・基底拡大を確認。有限のs型部分空間に限定し、一般分子・分子DFT・周期系・正しい解離極限は検証しません。"
          },
          "on": "2026-11-22"
        },
        "molecular_examples": [
          "h2-rhf"
        ],
        "molecular_scope": {
          "en": "New H₂ closed-shell RHF example: original s-Gaussian integrals, independent PySCF comparisons, SCF residuals and basis refinement. Limited to finite s-type subspaces; does not validate general molecules, molecular DFT, periodic systems or correct dissociation.",
          "ja": "新しいH₂の閉殻RHF例：自作s型Gaussian積分、独立PySCF比較、SCF残差・基底拡大を確認。有限のs型部分空間に限定し、一般分子・分子DFT・周期系・正しい解離極限は検証しません。"
        },
        "name": {
          "en": "Electronic-structure basis sets",
          "ja": "電子状態計算の基底"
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
          "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#electronic-bases",
          "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#electronic-bases"
        },
        "references": [
          {
            "id": "boys1950",
            "kind": "primary-paper",
            "label": "Boys, S. F. (1950), Electronic wave functions - I. A general method of calculation for the stationary states of any molecular system",
            "scope": "Primary publication entry point for the quantum-chemistry overview. Bibliographic/introductory review only; full-paper equations and numerical results have not been reproduced.",
            "url": "https://doi.org/10.1098/rspa.1950.0036"
          },
          {
            "id": "roothaan1951",
            "kind": "primary-paper",
            "label": "Roothaan, C. C. J. (1951), New Developments in Molecular Orbital Theory",
            "scope": "Primary publication entry point for the quantum-chemistry overview. Bibliographic/introductory review only; full-paper equations and numerical results have not been reproduced.",
            "url": "https://doi.org/10.1103/RevModPhys.23.69"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Connect atomic, Gaussian, Slater, plane-wave and real-space representations.",
          "ja": "原子軌道・Gaussian・Slater・平面波・実空間格子をつなぐ。"
        },
        "test_files": [],
        "units": "Atomic/molecular examples: Atomic units in the displayed electronic equations (hbar = m_e = e = 4 pi epsilon_0 = 1); dimensionless conventions are stated where needed. Periodic He: bohr, inverse bohr and hartree per neutral primitive cell; reciprocal-lattice fractional k coordinates.",
        "units_ja": "原子・分子の実行例：原子単位系：距離bohr、エネルギーhartree。Gaussian基底は空間全域で規格化。 周期He：bohr・逆bohr・中性基本セル当たりhartree、逆格子での分率k座標。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/95",
        "record_sha256": "43b08701a301d2e183baab08924967c585c2b3c6182f495a63c510e8c6e4831f",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/quantum-chemistry/#electronic-bases",
      "ja": "/numerical-methods-atlas/ja/read/quantum-chemistry/#electronic-bases"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Connect atomic, Gaussian, Slater, plane-wave and real-space representations. Atomic/molecular example scope: Basis refinement in an H₂ s-Gaussian subspace. Monotone energy lowering alone is not convergence: report the last change and stated tolerance. No complete-basis, angular-momentum or systematic BSSE validation. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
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
      "title": "Electronic-structure basis sets",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-electronic-bases"
    },
    "coverage": "Resource metadata for method electronic-bases. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_electronic_bases.md",
        "id": {
          "type": "local",
          "value": "nma-method-electronic-bases-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Connect atomic, Gaussian, Slater, plane-wave and real-space representations. Atomic/molecular example scope: Basis refinement in an H₂ s-Gaussian subspace. Monotone energy lowering alone is not convergence: report the last change and stated tolerance. No complete-basis, angular-momentum or systematic BSSE validation. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.",
        "keywords": [
          "method",
          "electronic-bases",
          "電子状態計算の基底",
          "Electronic-structure basis sets",
          "Gaussian",
          "Slater",
          "平面波",
          "plane waves",
          "basis set",
          "nma-method-electronic-bases"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Electronic-structure basis sets",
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
  "id": "nma-method-electronic-bases",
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
    "electronic-bases",
    "電子状態計算の基底",
    "Electronic-structure basis sets",
    "Gaussian",
    "Slater",
    "平面波",
    "plane waves",
    "basis set",
    "nma-method-electronic-bases"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Electronic-structure basis sets",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-electronic-bases",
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

# Electronic-structure basis sets

Metadata record describing an atlas method resource. Connect atomic, Gaussian, Slater, plane-wave and real-space representations. Atomic/molecular example scope: Basis refinement in an H₂ s-Gaussian subspace. Monotone energy lowering alone is not convergence: report the last change and stated tolerance. No complete-basis, angular-momentum or systematic BSSE validation. A separate PySCF periodic-He driver additionally uses VWN5 correlation and periodic k-point quadrature.

## Identity and scope

- Card ID: nma-method-electronic-bases
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/95
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

電子状態計算の基底

原子軌道・Gaussian・Slater・平面波・実空間格子をつなぐ。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
