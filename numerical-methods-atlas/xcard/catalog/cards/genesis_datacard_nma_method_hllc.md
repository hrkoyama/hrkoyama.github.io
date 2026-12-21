---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. An approximate Riemann flux that restores the contact wave missing from HLL, improving Euler contact resolution. The released implementation is one-dimensional and perfect-gas, with Davis-type outer acoustic speeds. Contact restoration is not a general positivity or entropy-stability guarantee. This Davis-speed version should not be extended without additional treatment to strong rarefactions, vacuum, general equations of state, MHD or relativistic flow. Exact agreement for a stationary contact does not imply an exact solution for moving shocks or arbitrary problems.",
      "ja": "HLL近似Riemann流束に接触波を加え、Euler方程式の密度接触面を捉えやすくする界面流束。公開例はDavis型の左右音響波速を用いる理想気体・1次元版である。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "hllc",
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
      "en": "HLLC",
      "ja": "HLLC"
    },
    "original_metadata_description": {
      "en": "An approximate Riemann flux that restores the contact wave missing from HLL, improving Euler contact resolution. The released implementation is one-dimensional and perfect-gas, with Davis-type outer acoustic speeds.",
      "ja": "HLL近似Riemann流束に接触波を加え、Euler方程式の密度接触面を捉えやすくする界面流束。公開例はDavis型の左右音響波速を用いる理想気体・1次元版である。"
    },
    "records": [
      {
        "aliases": [
          "HLLC法",
          "HLLC流束",
          "HLLC solver",
          "HLLCリーマンソルバー"
        ],
        "assumptions": [
          "Left/right states are perfect-gas Euler variables (ρ,ρu,E), finite with ρ>0 and p>0, using a physical γ>1.",
          "Outer speeds are S_L=min(u_L−c_L,u_R−c_R) and S_R=max(u_L+c_L,u_R+c_R); the contact speed and two star states are computed algebraically.",
          "HLLC supplies an interface flux. Reconstruction, time integration, CFL control and boundary states are provided by the caller.",
          "The local HLLC branch accepts Euler only; availability of HLL for another model does not make this HLLC implementation applicable to it."
        ],
        "assumptions_ja": [
          "左右状態は理想気体Eulerの(ρ,ρu,E)、有限かつρ>0、p>0で、物理的な比熱比γ>1を使う。",
          "外側波速はS_L=min(u_L−c_L,u_R−c_R)、S_R=max(u_L+c_L,u_R+c_R)。接触速度と左右star状態を代数的に計算する。",
          "HLLCは界面流束であり、再構成、時間積分、CFLと境界状態は呼び出し側が与える。",
          "本実装のHLLC分岐はEuler専用であり、HLLを使える他のモデルにも自動適用できるわけではない。"
        ],
        "boundary_conditions": "Physical boundary conditions do not belong to the interface-flux function. The caller constructs left/right states; the existing one-dimensional solver uses periodic, fixed-initial-endpoint or extrapolated-edge states.",
        "boundary_conditions_ja": "界面流束そのものには物理境界条件を指定しない。呼び出し元が左右状態を作る。既存1次元solverは周期・端点初期値固定・端値外挿を用いる。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "solvers",
          "riemann",
          "benchmarks",
          "equations",
          "advection"
        ],
        "group": {
          "en": "Riemann fluxes & corrections",
          "id": "flux",
          "ja": "数値流束と衝撃波"
        },
        "id": "hllc",
        "limitations": {
          "en": "Contact restoration is not a general positivity or entropy-stability guarantee. This Davis-speed version should not be extended without additional treatment to strong rarefactions, vacuum, general equations of state, MHD or relativistic flow. Exact agreement for a stationary contact does not imply an exact solution for moving shocks or arbitrary problems.",
          "ja": "接触波の復元は一般的な正値性・エントロピー安定性の保証ではない。このDavis型波速版を、強い希薄波・真空や一般EOS、MHD、相対論的流体に追加処理なしで用いない。静止接触の一致テストも、移動衝撃波や全問題での厳密性を意味しない。"
        },
        "metadata_review": {
          "level": "method-specific source-and-code inspection; no numerical rerun; reference access recorded individually",
          "on": "2026-11-22"
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Guaranteed positivity is required near vacuum or extreme rarefactions.",
              "A different HLLC formulation is needed for nonideal gases, shallow water or MHD."
            ],
            "ja": [
              "真空や極端な希薄波に対して正値性の保証が必須。",
              "非理想気体、浅水、MHD等のための別のHLLC定式化が必要。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Inspected the Euler type restriction and wave-speed/star-state formulae.",
                "ja": "numerical_fluxのEuler型検査と波速・star状態の式を確認。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "The flux function accepts two states and does not impose boundaries.",
                "ja": "流束関数は左右状態を受け取り、境界を設定しない。"
              },
              "state": "not-applicable"
            },
            "limitations": {
              "reason": {
                "en": "Separates a local stationary-contact test from general guarantees.",
                "ja": "局所の静止接触テストと一般的保証を区別。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Specified from Euler conserved variables and wave-speed dimensions.",
                "ja": "Eulerの保存変数と波速の次元から指定。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Compute a contact-resolving approximate conservative flux from left/right Euler states.",
            "ja": "セル界面の左右Euler状態から、接触波を含む近似保存流束を求める。"
          },
          "use_when": {
            "en": [
              "Density contacts should be sharper than with HLL for positive perfect-gas states.",
              "A flux component is needed in a Godunov-type solver that separately selects reconstruction, time integration and boundaries."
            ],
            "ja": [
              "正の理想気体状態から、HLLより鮮明な密度接触面を求めたい。",
              "再構成・時間積分・境界条件を別に選ぶGodunov型solverの流束部品が必要。"
            ]
          },
          "variant": {
            "en": "riemann.numerical_flux(...,solver='hllc'): perfect-gas Euler HLLC with Davis-type outer speeds, two star states and a contact wave.",
            "ja": "riemann.numerical_flux(...,solver='hllc')。Davis型外側波速、左右star状態、接触波を使う理想気体Euler版。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "numerical_flux HLL/HLLC branches; exact_euler",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/riemann.py"
              },
              {
                "kind": "implementation",
                "label": "solve numerical_flux call; _pad",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/solvers.py"
              },
              {
                "kind": "test",
                "label": "test_flux_consistency; test_hllc_stationary_contact_is_exact; test_exact_sod_star_and_regions; test_sod_accuracy_and_refinement",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_numerics.py"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "No full-text equation/table audit of Toro et al., Davis or Sod.",
                "No new runs, all-state positivity/entropy proof, alternative wave-speed estimates or equations of state."
              ],
              "ja": [
                "Toroら・Davis・Sod各論文の全文との逐式・数値表照合。",
                "今回の再実行、全状態での正値性・エントロピー安定性、他の波速推定やEOS。"
              ]
            },
            "summary": {
              "en": "Read the HLL/HLLC branches of numerical_flux, the non-vacuum check and bracketed pressure bisection in exact_euler. Inspected flux consistency, stationary-contact and Sod reference/accuracy tests. No rerun was performed.",
              "ja": "riemann.pyのnumerical_fluxのHLL/HLLC分岐、exact_eulerの非真空検査と圧力の区間二分探索を読んだ。test_flux_consistency・test_hllc_stationary_contact_is_exact・Sod参照値/精度のテストを確認。再実行なし。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "HLLC",
          "ja": "HLLC"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/riemann-fluxes/#hllc",
          "ja": "/numerical-methods-atlas/ja/read/riemann-fluxes/#hllc"
        },
        "references": [
          {
            "bibliography_id": "hllc1994",
            "kind": "primary-research",
            "label": "Toro, Spruce & Speares (1994). Restoration of the contact surface in the HLL-Riemann solver.",
            "role": "original-method",
            "scope": "Original HLLC contact-restoration source; no claim that all wave-speed estimates or WAF experiments in the paper are implemented.",
            "supports": {
              "en": "Primary source for restoring the contact wave missing from HLL. Its complete wave-speed alternatives and WAF experiments were not audited.",
              "ja": "HLL近似解へ接触波を復元する考え方の原報。論文中の各波速推定やWAF計算をすべて再現したという意味ではない。"
            },
            "url": "https://doi.org/10.1007/BF01414629",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher abstract and bibliographic record; full text not reviewed.",
              "url": "https://link.springer.com/article/10.1007/BF01414629"
            }
          },
          {
            "bibliography_id": "davis1988-53e27b",
            "kind": "primary-research",
            "label": "Davis (1988). Simplified Second-Order Godunov-Type Methods.",
            "role": "adopted-variant",
            "scope": "Wave-speed-estimation lineage for the Davis-type min/max acoustic bounds identified in riemann.py; the precise local formula was inspected in code, not checked against the full article.",
            "supports": {
              "en": "Primary paper on bounds for approximate Riemann solvers. The exact min/max formula used here was verified in local code; the full paper was not compared.",
              "ja": "近似Riemann解の外側波速推定に関する一次文献。本実装のmin/max音響波速式はコードで確認し、原論文全式との照合は未実施。"
            },
            "url": "https://doi.org/10.1137/0909030",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher abstract and metadata; wave-speed formulae in full text not reviewed.",
              "url": "https://epubs.siam.org/doi/10.1137/0909030"
            }
          },
          {
            "bibliography_id": "sod1978",
            "kind": "primary-research",
            "label": "Sod (1978). A survey of several finite difference methods for systems of nonlinear hyperbolic conservation laws.",
            "role": "reference-solution",
            "scope": "Historical shock-tube comparison used as a benchmark source. The atlas reference is its own non-vacuum ideal-gas Riemann evaluator, with a bracketed numerical pressure solve.",
            "supports": {
              "en": "Benchmark provenance for the Sod shock tube. Atlas reference values come from its non-vacuum ideal-gas Riemann evaluator, rather than transcribed paper tables.",
              "ja": "Sod衝撃波管という比較課題の出典。参照値は本サイトの非真空・理想気体Riemann解評価器で求め、論文表を転記した値とは区別する。"
            },
            "url": "https://doi.org/10.1016/0021-9991(78)90023-2",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher-indexed abstract and bibliographic record; detailed initial-state tables not reviewed.",
              "url": "https://www.sciencedirect.com/science/article/pii/0021999178900232"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "An approximate Riemann flux that restores the contact wave missing from HLL, improving Euler contact resolution. The released implementation is one-dimensional and perfect-gas, with Davis-type outer acoustic speeds.",
          "ja": "HLL近似Riemann流束に接触波を加え、Euler方程式の密度接触面を捉えやすくする界面流束。公開例はDavis型の左右音響波速を用いる理想気体・1次元版である。"
        },
        "test_files": [
          "test_numerics"
        ],
        "units": "Use one consistent unit system on both sides. ρ is density, u, c and wave speeds are length/time, and p and E are energy/volume. Numerical fluxes have conserved-variable units times length/time. γ is dimensionless; released examples are nondimensional.",
        "units_ja": "左右で同じ単位系を使う。ρは密度、uとcと各波速は長さ/時間、pとEはエネルギー/体積。数値流束は保存量×長さ/時間の単位を持つ。γは無次元で、公開例も無次元。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/15",
        "record_sha256": "ba4b93b864a02d4c0246ebff96954a21e22bba0e6f95d8b867508f9fb0c1db91",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/riemann-fluxes/#hllc",
      "ja": "/numerical-methods-atlas/ja/read/riemann-fluxes/#hllc"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. An approximate Riemann flux that restores the contact wave missing from HLL, improving Euler contact resolution. The released implementation is one-dimensional and perfect-gas, with Davis-type outer acoustic speeds. Contact restoration is not a general positivity or entropy-stability guarantee. This Davis-speed version should not be extended without additional treatment to strong rarefactions, vacuum, general equations of state, MHD or relativistic flow. Exact agreement for a stationary contact does not imply an exact solution for moving shocks or arbitrary problems.",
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
      "title": "HLLC",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-hllc"
    },
    "coverage": "Resource metadata for method hllc. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_hllc.md",
        "id": {
          "type": "local",
          "value": "nma-method-hllc-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. An approximate Riemann flux that restores the contact wave missing from HLL, improving Euler contact resolution. The released implementation is one-dimensional and perfect-gas, with Davis-type outer acoustic speeds. Contact restoration is not a general positivity or entropy-stability guarantee. This Davis-speed version should not be extended without additional treatment to strong rarefactions, vacuum, general equations of state, MHD or relativistic flow. Exact agreement for a stationary contact does not imply an exact solution for moving shocks or arbitrary problems.",
        "keywords": [
          "method",
          "hllc",
          "HLLC",
          "HLLC法",
          "HLLC流束",
          "HLLC solver",
          "HLLCリーマンソルバー",
          "nma-method-hllc"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "HLLC",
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
  "id": "nma-method-hllc",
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
    "hllc",
    "HLLC",
    "HLLC法",
    "HLLC流束",
    "HLLC solver",
    "HLLCリーマンソルバー",
    "nma-method-hllc"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "HLLC",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-hllc",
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

# HLLC

Metadata record describing an atlas method resource. An approximate Riemann flux that restores the contact wave missing from HLL, improving Euler contact resolution. The released implementation is one-dimensional and perfect-gas, with Davis-type outer acoustic speeds. Contact restoration is not a general positivity or entropy-stability guarantee. This Davis-speed version should not be extended without additional treatment to strong rarefactions, vacuum, general equations of state, MHD or relativistic flow. Exact agreement for a stationary contact does not imply an exact solution for moving shocks or arbitrary problems.

## Identity and scope

- Card ID: nma-method-hllc
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/15
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

HLLC

HLL近似Riemann流束に接触波を加え、Euler方程式の密度接触面を捉えやすくする界面流束。公開例はDavis型の左右音響波速を用いる理想気体・1次元版である。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
