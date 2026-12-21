---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Neutral slabs: corrected3P and genuine2P references\". Linked methods: Ewald summation; Slab electrostatics and 2D-periodic Ewald; Ewald summation; Slab electrostatics and 2D-periodic Ewald. Scope of linked resources: Full±3D reciprocal sum/self term and2pi Mz²/V correction; independent2P retains zero/self terms and stable exp-erfc evaluation. Linked equations: Coulomb electrostatics with mixed periodic boundaries; Coulomb electrostatics with mixed periodic boundaries; This execution’s formulation and conditions. Scope of linked resources: Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction. Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4. Linked references: Neutral rectangular slab: genuine2P reference and YB — references and comparison conditions; Neutral rectangular slab: genuine2P reference and YB; Neutral rectangular slab: genuine2P reference and YB; Neutral rectangular slab: genuine2P reference and YB — references and checks; Neutral rectangular slab: genuine2P reference and YB. Scope of linked resources: Separate reference cutoff/splitting qualification, energy gradients, vacuum error, all forces, zero-mode control/far gauge and neutral translations. Scope of linked resources: Compare corrected orthorhombic3P Ewald energy/all forces against a separately implemented genuine2P series. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-slab-ewald",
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
      "en": "Neutral slabs: corrected3P and genuine2P references",
      "ja": "中性スラブ：3周期補正と真の2周期参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-slab-ewald. See the original record for evidence and limitations."
    },
    "records": [
      {
        "association_status": "registered",
        "directories": {
          "code": {
            "name": {
              "en": "Code, inputs and validation",
              "ja": "コード・入力・検証"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=ja"
            }
          },
          "equations": {
            "name": {
              "en": "Equations",
              "ja": "方程式"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja"
            }
          },
          "figures": {
            "name": {
              "en": "Test problems by name and figure",
              "ja": "テスト問題の名前と図"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja"
            }
          },
          "methods": {
            "name": {
              "en": "Methods and code reference",
              "ja": "手法・コードの対応表"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=ja"
            }
          },
          "references": {
            "name": {
              "en": "Exact and reference solutions",
              "ja": "厳密解・参照解"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja"
            }
          }
        },
        "id": "validation-slab-ewald",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "neutral-slab-yb",
                "method_ids": [
                  "ewald",
                  "slab-ewald"
                ],
                "name": {
                  "en": "Neutral rectangular slab: genuine2P reference and YB",
                  "ja": "中性長方形スラブ：真2P参照とYB補正"
                },
                "note": {
                  "en": "Compare corrected orthorhombic3P Ewald energy/all forces against a separately implemented genuine2P series.",
                  "ja": "4電荷の長方形3P Ewaldに中性スラブ補正を加え、別実装の真2P和のエネルギー・全力成分と照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/neutral-slab-yb/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/neutral-slab-yb/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "neutral-slab-yb",
                "id": "coulomb-electrostatics",
                "name": {
                  "en": "Coulomb electrostatics with mixed periodic boundaries",
                  "ja": "Coulomb静電場と混合周期境界"
                },
                "note": {
                  "en": "Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction. Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4.",
                  "ja": "中性系・Coulomb定数1。真の2周期の参照と、有限真空厚の3周期＋補正を区別します。 Coulomb定数1、Lx1,Ly1.25、Lz1.5/3/6、4電荷±1、非周期zのMz=.34、alpha3/4。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#coulomb-electrostatics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#coulomb-electrostatics-ja"
                }
              },
              {
                "id": "coulomb-electrostatics",
                "name": {
                  "en": "Coulomb electrostatics with mixed periodic boundaries",
                  "ja": "Coulomb静電場と混合周期境界"
                },
                "note": {
                  "en": "Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction.",
                  "ja": "中性系・Coulomb定数1。真の2周期の参照と、有限真空厚の3周期＋補正を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#coulomb-electrostatics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#coulomb-electrostatics-ja"
                }
              },
              {
                "id": "formulation-neutral-slab-yb",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Full±3D reciprocal sum/self term and2pi Mz²/V correction; independent2P retains zero/self terms and stable exp-erfc evaluation.",
                  "ja": "全±3D波数、自己項、2pi Mz²/Vとその力。独立2Pには横零モード・自己減算と安定exp–erfcを保持。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/neutral-slab-yb/?lang=en#neutral-slab-yb-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/neutral-slab-yb/?lang=ja#neutral-slab-yb-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "neutral-slab-yb",
                "image": {
                  "caption": {
                    "en": "Validation figure from actual saved fixed-input calculation arrays.",
                    "ja": "固定入力を実際に計算した保存配列からの検証図。"
                  },
                  "height": 592,
                  "sha256": "eff9876ae6570ebc5389e65f8a07b774e87e5ebccc7bab97b2e69bdc427c0206",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/slab-ewald/results/neutral-slab-yb-preview.png",
                  "width": 920
                },
                "name": {
                  "en": "Neutral rectangular slab: genuine2P reference and YB",
                  "ja": "中性長方形スラブ：真2P参照とYB補正"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-slab-yb/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-slab-yb/?lang=ja"
                }
              },
              {
                "id": "neutral-slab-yb",
                "image": {
                  "caption": {
                    "en": "Neutral rectangular slab: genuine2P reference and YB: saved validation figure for this execution.",
                    "ja": "中性長方形スラブ：真2P参照とYB補正：この実行例の保存済み検証図。"
                  },
                  "height": 1110,
                  "kind": "case-validation",
                  "sha256": "3eba6d26a3bf4cdde1ed6586f9a740199e73afbaf708e5d706fa3e48aa1e5f2e",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/slab-ewald/results/neutral-slab-yb.png",
                  "width": 1725
                },
                "name": {
                  "en": "Neutral rectangular slab: genuine2P reference and YB",
                  "ja": "中性長方形スラブ：真2P参照とYB補正"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "neutral-slab-yb",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/slab-ewald/results/neutral-slab-yb.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/slab-ewald/results/neutral-slab-yb.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "neutral-slab-yb",
                "id": "ewald",
                "name": {
                  "en": "Ewald summation",
                  "ja": "Ewald法"
                },
                "note": {
                  "en": "Full±3D reciprocal sum/self term and2pi Mz²/V correction; independent2P retains zero/self terms and stable exp-erfc evaluation.",
                  "ja": "全±3D波数、自己項、2pi Mz²/Vとその力。独立2Pには横零モード・自己減算と安定exp–erfcを保持。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ewald/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ewald/?lang=ja"
                }
              },
              {
                "context_problem_id": "neutral-slab-yb",
                "id": "slab-ewald",
                "name": {
                  "en": "Slab electrostatics and 2D-periodic Ewald",
                  "ja": "スラブ静電場と2次元周期Ewald"
                },
                "note": {
                  "en": "Full±3D reciprocal sum/self term and2pi Mz²/V correction; independent2P retains zero/self terms and stable exp-erfc evaluation.",
                  "ja": "全±3D波数、自己項、2pi Mz²/Vとその力。独立2Pには横零モード・自己減算と安定exp–erfcを保持。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab-ewald/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab-ewald/?lang=ja"
                }
              },
              {
                "id": "ewald",
                "name": {
                  "en": "Ewald summation",
                  "ja": "Ewald法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ewald/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ewald/?lang=ja"
                }
              },
              {
                "id": "slab-ewald",
                "name": {
                  "en": "Slab electrostatics and 2D-periodic Ewald",
                  "ja": "スラブ静電場と2次元周期Ewald"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab-ewald/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab-ewald/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-neutral-slab-yb",
                "name": {
                  "en": "Neutral rectangular slab: genuine2P reference and YB — references and comparison conditions",
                  "ja": "中性長方形スラブ：真2P参照とYB補正：参照・比較条件"
                },
                "note": {
                  "en": "Separate reference cutoff/splitting qualification, energy gradients, vacuum error, all forces, zero-mode control/far gauge and neutral translations.",
                  "ja": "参照alpha/打切り資格、エネルギー差分、真空厚、全力、零モード負対照・遠方ゲージと中性平行移動を分離。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-slab-yb/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/neutral-slab-yb/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "neutral-slab-yb",
                "id": "neutral-slab-yb",
                "name": {
                  "en": "Neutral rectangular slab: genuine2P reference and YB",
                  "ja": "中性長方形スラブ：真2P参照とYB補正"
                },
                "note": {
                  "en": "Semi-analytic reference Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4. Neutral fixed4charge Cartesian-z slab only. YB is a finite-gap approximation, not exact2P at arbitrary vacuum. Original Yeh full text not inspected.",
                  "ja": "半解析解 Coulomb定数1、Lx1,Ly1.25、Lz1.5/3/6、4電荷±1、非周期zのMz=.34、alpha3/4。 参照alpha/打切り資格、エネルギー差分、真空厚、全力、零モード負対照・遠方ゲージと中性平行移動を分離。 中性・固定4電荷・Cartesian z法線のみ。YBは有限ギャップ近似で任意真空の厳密2Pではありません。原著YB本文は未読。 中性・固定4電荷・Cartesian z法線のみ。YBは有限ギャップ近似で任意真空の厳密2Pではありません。原著YB本文は未読。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-neutral-slab-yb-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-neutral-slab-yb-ja"
                }
              },
              {
                "id": "neutral-slab-yb",
                "name": {
                  "en": "Neutral rectangular slab: genuine2P reference and YB",
                  "ja": "中性長方形スラブ：真2P参照とYB補正"
                },
                "note": {
                  "en": "Semi-analytic reference Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4.",
                  "ja": "半解析解 Coulomb定数1、Lx1,Ly1.25、Lz1.5/3/6、4電荷±1、非周期zのMz=.34、alpha3/4。 参照alpha/打切り資格、エネルギー差分、真空厚、全力、零モード負対照・遠方ゲージと中性平行移動を分離。 中性・固定4電荷・Cartesian z法線のみ。YBは有限ギャップ近似で任意真空の厳密2Pではありません。原著YB本文は未読。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-neutral-slab-yb-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-neutral-slab-yb-ja"
                }
              },
              {
                "id": "validation-neutral-slab-yb",
                "name": {
                  "en": "Neutral rectangular slab: genuine2P reference and YB — references and checks",
                  "ja": "中性長方形スラブ：真2P参照とYB補正：参照・検証"
                },
                "note": {
                  "en": "Separate reference cutoff/splitting qualification, energy gradients, vacuum error, all forces, zero-mode control/far gauge and neutral translations.",
                  "ja": "参照alpha/打切り資格、エネルギー差分、真空厚、全力、零モード負対照・遠方ゲージと中性平行移動を分離。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/neutral-slab-yb/?lang=en#neutral-slab-yb-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/neutral-slab-yb/?lang=ja#neutral-slab-yb-ja-validation"
                }
              },
              {
                "context_execution_id": "neutral-slab-yb",
                "id": "neutral-slab-yb",
                "name": {
                  "en": "Neutral rectangular slab: genuine2P reference and YB",
                  "ja": "中性長方形スラブ：真2P参照とYB補正"
                },
                "note": {
                  "en": "Semi-analytic reference Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4. Neutral fixed4charge Cartesian-z slab only. YB is a finite-gap approximation, not exact2P at arbitrary vacuum. Original Yeh full text not inspected.",
                  "ja": "半解析解 Coulomb定数1、Lx1,Ly1.25、Lz1.5/3/6、4電荷±1、非周期zのMz=.34、alpha3/4。 参照alpha/打切り資格、エネルギー差分、真空厚、全力、零モード負対照・遠方ゲージと中性平行移動を分離。 中性・固定4電荷・Cartesian z法線のみ。YBは有限ギャップ近似で任意真空の厳密2Pではありません。原著YB本文は未読。 中性・固定4電荷・Cartesian z法線のみ。YBは有限ギャップ近似で任意真空の厳密2Pではありません。原著YB本文は未読。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-neutral-slab-yb-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-neutral-slab-yb-ja"
                }
              }
            ]
          },
          "id": "validation-slab-ewald",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Freeze rectangular boxes and the nonperiodic-z branch; compare the Yeh–Berkowitz correction with a genuine2P reference including self and zero modes.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 長方形の周期箱と非周期zの分枝を固定し、Yeh–Berkowitz補正を真の2周期の自己項・零モード込みの参照と照合します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-slab-ewald/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-slab-ewald/"
        },
        "title": {
          "en": "Neutral slabs: corrected3P and genuine2P references",
          "ja": "中性スラブ：3周期補正と真の2周期参照"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "chapter",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/reading-resources.json",
        "pointer": "/chapters/validation-slab-ewald",
        "record_sha256": "dc136e6ee95648cfd54f723fe04845e03ef3bc3853b53809a9683d4466887c25",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-slab-ewald/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-slab-ewald/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Neutral slabs: corrected3P and genuine2P references\". Linked methods: Ewald summation; Slab electrostatics and 2D-periodic Ewald; Ewald summation; Slab electrostatics and 2D-periodic Ewald. Scope of linked resources: Full±3D reciprocal sum/self term and2pi Mz²/V correction; independent2P retains zero/self terms and stable exp-erfc evaluation. Linked equations: Coulomb electrostatics with mixed periodic boundaries; Coulomb electrostatics with mixed periodic boundaries; This execution’s formulation and conditions. Scope of linked resources: Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction. Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4. Linked references: Neutral rectangular slab: genuine2P reference and YB — references and comparison conditions; Neutral rectangular slab: genuine2P reference and YB; Neutral rectangular slab: genuine2P reference and YB; Neutral rectangular slab: genuine2P reference and YB — references and checks; Neutral rectangular slab: genuine2P reference and YB. Scope of linked resources: Separate reference cutoff/splitting qualification, energy gradients, vacuum error, all forces, zero-mode control/far gauge and neutral translations. Scope of linked resources: Compare corrected orthorhombic3P Ewald energy/all forces against a separately implemented genuine2P series. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Neutral slabs: corrected3P and genuine2P references",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-slab-ewald"
    },
    "coverage": "Resource metadata for chapter validation-slab-ewald. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_slab_ewald.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-slab-ewald-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Neutral slabs: corrected3P and genuine2P references\". Linked methods: Ewald summation; Slab electrostatics and 2D-periodic Ewald; Ewald summation; Slab electrostatics and 2D-periodic Ewald. Scope of linked resources: Full±3D reciprocal sum/self term and2pi Mz²/V correction; independent2P retains zero/self terms and stable exp-erfc evaluation. Linked equations: Coulomb electrostatics with mixed periodic boundaries; Coulomb electrostatics with mixed periodic boundaries; This execution’s formulation and conditions. Scope of linked resources: Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction. Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4. Linked references: Neutral rectangular slab: genuine2P reference and YB — references and comparison conditions; Neutral rectangular slab: genuine2P reference and YB; Neutral rectangular slab: genuine2P reference and YB; Neutral rectangular slab: genuine2P reference and YB — references and checks; Neutral rectangular slab: genuine2P reference and YB. Scope of linked resources: Separate reference cutoff/splitting qualification, energy gradients, vacuum error, all forces, zero-mode control/far gauge and neutral translations. Scope of linked resources: Compare corrected orthorhombic3P Ewald energy/all forces against a separately implemented genuine2P series. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-slab-ewald",
          "中性スラブ：3周期補正と真の2周期参照",
          "Neutral slabs: corrected3P and genuine2P references",
          "nma-chapter-validation-slab-ewald"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Neutral slabs: corrected3P and genuine2P references",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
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
  "id": "nma-chapter-validation-slab-ewald",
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
    "chapter",
    "validation-slab-ewald",
    "中性スラブ：3周期補正と真の2周期参照",
    "Neutral slabs: corrected3P and genuine2P references",
    "nma-chapter-validation-slab-ewald"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Neutral slabs: corrected3P and genuine2P references",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-slab-ewald",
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

# Neutral slabs: corrected3P and genuine2P references

NaN metadata entry for the chapter "Neutral slabs: corrected3P and genuine2P references". Linked methods: Ewald summation; Slab electrostatics and 2D-periodic Ewald; Ewald summation; Slab electrostatics and 2D-periodic Ewald. Scope of linked resources: Full±3D reciprocal sum/self term and2pi Mz²/V correction; independent2P retains zero/self terms and stable exp-erfc evaluation. Linked equations: Coulomb electrostatics with mixed periodic boundaries; Coulomb electrostatics with mixed periodic boundaries; This execution’s formulation and conditions. Scope of linked resources: Neutral system,Coulomb constant1. Distinguish genuine2P references from finite-vacuum3P plus correction. Coulomb1, lateral1×1.25, extendedLz1.5/3/6,4neutral charges±1,physical-z dipole.34 andalpha3/4. Linked references: Neutral rectangular slab: genuine2P reference and YB — references and comparison conditions; Neutral rectangular slab: genuine2P reference and YB; Neutral rectangular slab: genuine2P reference and YB; Neutral rectangular slab: genuine2P reference and YB — references and checks; Neutral rectangular slab: genuine2P reference and YB. Scope of linked resources: Separate reference cutoff/splitting qualification, energy gradients, vacuum error, all forces, zero-mode control/far gauge and neutral translations. Scope of linked resources: Compare corrected orthorhombic3P Ewald energy/all forces against a separately implemented genuine2P series. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-slab-ewald
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-slab-ewald
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

中性スラブ：3周期補正と真の2周期参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
