---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Existing releases: Approximate isolated 3D particle gravity with an octree. The public example uses G=1 and a Plummer-softened kernel, with a monopole or the same kernel's full second-moment term, compared with direct summation. Additional fixed examples: Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope. Limits of existing releases: A static-force educational example without time integration, expansion, periodic images or FMM. theta is not a rigorous error bound, and order=2 need not improve every configuration. Targetwise approximation does not guarantee exact action–reaction/total-momentum conservation. Interaction counts are not timings or empirical complexity guarantees for every distribution. Additional fixed examples: Cold finite-N initial value,not an equilibrium Plummer DF or exact continuum orbit. No general BH reciprocity/global symplecticity claim.",
      "ja": "既存配布版：孤立した3次元粒子の重力加速度をoctreeで近似する。公開例はG=1のPlummer軟化核に対し、質量単極子または同じ軟化核の完全な二次モーメント項を使い、直接和と比較する。 追加固定例：冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "barnes-hut",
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
      "en": "Barnes–Hut octree",
      "ja": "Barnes–Hut八分木"
    },
    "original_metadata_description": {
      "en": "Existing releases: Approximate isolated 3D particle gravity with an octree. The public example uses G=1 and a Plummer-softened kernel, with a monopole or the same kernel's full second-moment term, compared with direct summation. Additional fixed examples: Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope.",
      "ja": "既存配布版：孤立した3次元粒子の重力加速度をoctreeで近似する。公開例はG=1のPlummer軟化核に対し、質量単極子または同じ軟化核の完全な二次モーメント項を使い、直接和と比較する。 追加固定例：冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "Barnes Hut",
          "Barnes-Hut法",
          "バーンズ・ハット法",
          "Barnes Hut tree",
          "BH tree"
        ],
        "assumptions": [
          "Positions are finite (N,3), masses positive and finite, and N≥1; ε=softening>0, theta≥0 and order is 0 or 2.",
          "A node is accepted when s/d<theta, with s=2×half and d measured to its center of mass. Target-containing cells are always opened; leaves exclude self terms.",
          "The acceleration kernel is −m r/(r²+ε²)^(3/2). order=2 adds the full Taylor term from S=Σmδδᵀ, retaining trace(S) for the softened kernel."
        ],
        "assumptions_ja": [
          "位置は有限の(N,3)配列、質量は正かつ有限、粒子数は1以上。softening=ε>0、theta≥0、orderは0または2。",
          "節点の一辺s=2×half、質量中心までの距離dについて s/d<theta なら受理する。ただし対象粒子を含むセルは必ず開き、葉では自己項を除く。",
          "加速度核は −m r/(r²+ε²)^(3/2)。order=2はS=Σmδδᵀの完全なTaylor項を加え、軟化された核に必要なtrace(S)項も保持する。"
        ],
        "batch28_existing_variant_labels": true,
        "boundary_conditions": "Isolated boundaries without periodic images; the softened potential −Gm/√(r²+ε²) tends to zero at infinity. This is a different boundary problem from periodic PM, Ewald or TreePM.",
        "boundary_conditions_ja": "孤立境界で周期像を加えない。軟化核のポテンシャル −Gm/√(r²+ε²) は無限遠で零となる規約。周期PM・Ewald・TreePMとは異なる境界問題。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "particle_gravity"
        ],
        "depth_release": {
          "case_ids": [
            "gravity-plummer-short"
          ],
          "edition": "2026-11-23",
          "group": "gravity-dynamics"
        },
        "depth_scope": {
          "en": "Additional fixed examples: Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope.",
          "ja": "追加固定例：冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。"
        },
        "example": {
          "command": "python examples/barnes-hut/run.py --input examples/barnes-hut/input.json --output output-barnes-hut",
          "forces": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/reference/forces.csv",
          "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/input.json",
          "reference": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/reference/result.json",
          "runner": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/run.py",
          "working_directory": "Extracted code edition directory"
        },
        "group": {
          "en": "Particle fields & gravity",
          "id": "long-range",
          "ja": "重力と長距離相互作用"
        },
        "id": "barnes-hut",
        "limitations": {
          "en": "Limits of existing releases: A static-force educational example without time integration, expansion, periodic images or FMM. theta is not a rigorous error bound, and order=2 need not improve every configuration. Targetwise approximation does not guarantee exact action–reaction/total-momentum conservation. Interaction counts are not timings or empirical complexity guarantees for every distribution. Additional fixed examples: Cold finite-N initial value,not an equilibrium Plummer DF or exact continuum orbit. No general BH reciprocity/global symplecticity claim.",
          "ja": "既存配布版の制約：静的な力の教育例で、時間積分・宇宙膨張・周期境界・FMMを含まない。thetaは厳密な誤差上限ではなく、order=2がすべての配置で常に改善する保証もない。対象ごとの近似なので厳密な作用反作用・全運動量保存は保証せず、相互作用回数は実時間や全分布でのO(N log N)の実測ではない。 今回の追加固定例：冷たい有限N初期値で平衡Plummer分布/連続球厳密軌道ではありません。BHの一般相反性・大域symplectic性は主張しません。"
        },
        "metadata_review": {
          "level": "method-specific sources and implementation inspected; no new numerical rerun",
          "on": "2026-11-22",
          "supplemental_review": {
            "level": "Frozen fixed-input source,independent review,actual pytest/main and independently extracted ZIP; see each new release for exact reference independence and failed-attempt history.",
            "on": "2026-11-23"
          }
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Direct comparison of a periodic problem to isolated direct summation.",
              "Unsoftened close encounters or strictly symmetric pair interactions."
            ],
            "ja": [
              "周期系を孤立直接和とそのまま比較したい場合。",
              "近接衝突の非軟化力や厳密な対称相互作用を必要とする場合。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Checked particle inputs, Plummer kernel, acceptance and second-order term in code.",
                "ja": "粒子入力、Plummer核、受理基準と二次項をコードで確認した。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "The tree and isolated direct sum use the same kernel without periodic images.",
                "ja": "周期像なしの孤立直接和とtreeを同じ核で比較する。"
              },
              "state": "specified"
            },
            "limitations": {
              "reason": {
                "en": "Scoped to static cases and targetwise approximation.",
                "ja": "固定静的例とターゲット別の近似に限定した。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Checked G=1 and common position/mass/softening conventions in the fixed example.",
                "ja": "G=1と位置・質量・軟化の共通規約を固定例でも確認した。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Isolated Plummer-softened Newtonian acceleration from positive-mass particles.",
            "ja": "正質量粒子の孤立・Plummer軟化Newton重力加速度。"
          },
          "use_when": {
            "en": [
              "Studying static isolated-force error versus opening angle and expansion order.",
              "Comparing against direct summation with identical positions, masses and softening."
            ],
            "ja": [
              "孤立境界で静的な力と開角・近似次数の関係を調べるとき。",
              "同じ位置・質量・軟化長で直接和と照合するとき。"
            ]
          },
          "variant": {
            "en": "Barnes–Hut octree with geometric s/d opening, monopole or full softened second moment; theta=0 fully opens the tree.",
            "ja": "Barnes–Hut octree、幾何開角s/d、単極子または軟化核の完全二次モーメント。theta=0で全て開く。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "tree_acceleration, _build, direct_acceleration",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/particle_gravity.py"
              },
              {
                "kind": "test",
                "label": "fully-open direct comparison, selected second moment and coincident-particle tests",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_particle_gravity.py"
              },
              {
                "kind": "implementation",
                "label": "fixed static direct-versus-tree runner",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/run.py"
              },
              {
                "kind": "input",
                "label": "192-particle isolated G=1, ε=0.03, theta=0.6, order=2",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/input.json"
              },
              {
                "kind": "reference-output",
                "label": "stored fixed force comparison; two recorded checks",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/examples/barnes-hut/reference/result.json"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "All original-paper opening/multipole details beyond the reviewed abstract.",
                "New trajectory, all-distribution error-bound or wall-clock performance calculations."
              ],
              "ja": [
                "原論文本文にある開角・多重極の全詳細。",
                "動的軌道、全粒子分布の誤差上限、実時間性能の新しい計算。"
              ]
            },
            "summary": {
              "en": "Inspected tree_acceleration/direct_acceleration, existing self-exclusion/fully-open/selected second-moment/coincident-particle tests, and the 192-particle fixed input, runner and stored two-check result; no rerun.",
              "ja": "tree_acceleration/direct_acceleration、自己項・theta=0・選択配置の二次項・重複位置の既存検査、192粒子の固定入力・実行部・保存済み2検査の結果を読んだ。保存結果の再実行は行っていない。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "Barnes–Hut octree",
          "ja": "Barnes–Hut八分木"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/particle-field-steps/#barnes-hut",
          "ja": "/numerical-methods-atlas/ja/read/particle-field-steps/#barnes-hut"
        },
        "references": [
          {
            "bibliography_id": "barnes1986",
            "kind": "primary-research",
            "label": "Barnes, J. & Hut, P. (1986). A hierarchical O(N log N) force-calculation algorithm.",
            "role": "original-method",
            "scope": "Octree hierarchical force evaluation; does not by itself document the atlas's full second-moment expansion of a Plummer-softened kernel.",
            "supports": {
              "en": "Supports hierarchical octree force evaluation; the reviewed abstract does not establish the atlas's softened second-moment formula.",
              "ja": "立方体を八分割する階層的な力計算の出典。今回確認した抄録から、軟化核や二次モーメント式の細部まで確認済みとはしない。"
            },
            "url": "https://doi.org/10.1038/324446a0",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher abstract and bibliographic metadata returned by web search; full article body not reviewed.",
              "url": "https://www.nature.com/articles/324446a0"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Existing releases: Approximate isolated 3D particle gravity with an octree. The public example uses G=1 and a Plummer-softened kernel, with a monopole or the same kernel's full second-moment term, compared with direct summation. Additional fixed examples: Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope.",
          "ja": "既存配布版：孤立した3次元粒子の重力加速度をoctreeで近似する。公開例はG=1のPlummer軟化核に対し、質量単極子または同じ軟化核の完全な二次モーメント項を使い、直接和と比較する。 追加固定例：冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Cold finite-N initial value,not an equilibrium Plummer DF or exact continuum orbit. No general BH reciprocity/global symplecticity claim.",
                "ja": "冷たい有限N初期値で平衡Plummer分布/連続球厳密軌道ではありません。BHの一般相反性・大域symplectic性は主張しません。"
              }
            ],
            "release": {
              "case_ids": [
                "gravity-plummer-short"
              ],
              "edition": "2026-11-23",
              "group": "gravity-dynamics"
            },
            "scope": {
              "en": "Additional fixed examples: Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope.",
              "ja": "追加固定例：冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [
          "test_particle_gravity"
        ],
        "units": "Dimensionless G=1. Positions and softening share a length unit and masses use one consistent unit. With scales L₀,M₀, acceleration is restored with GM₀/L₀².",
        "units_ja": "無次元のG=1。位置と軟化長は同じ長さ単位、質量には一貫した単位を使う。長さL₀・質量M₀で次元を戻す場合、加速度の尺度はGM₀/L₀²。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/75",
        "record_sha256": "eb245c5e034733dac05a227e53d207db7e8c26a31033b846f0892e898629a8b5",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/particle-field-steps/#barnes-hut",
      "ja": "/numerical-methods-atlas/ja/read/particle-field-steps/#barnes-hut"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Existing releases: Approximate isolated 3D particle gravity with an octree. The public example uses G=1 and a Plummer-softened kernel, with a monopole or the same kernel's full second-moment term, compared with direct summation. Additional fixed examples: Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope. Limits of existing releases: A static-force educational example without time integration, expansion, periodic images or FMM. theta is not a rigorous error bound, and order=2 need not improve every configuration. Targetwise approximation does not guarantee exact action–reaction/total-momentum conservation. Interaction counts are not timings or empirical complexity guarantees for every distribution. Additional fixed examples: Cold finite-N initial value,not an equilibrium Plummer DF or exact continuum orbit. No general BH reciprocity/global symplecticity claim.",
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
      "title": "Barnes–Hut octree",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-barnes-hut"
    },
    "coverage": "Resource metadata for method barnes-hut. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_barnes_hut.md",
        "id": {
          "type": "local",
          "value": "nma-method-barnes-hut-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Existing releases: Approximate isolated 3D particle gravity with an octree. The public example uses G=1 and a Plummer-softened kernel, with a monopole or the same kernel's full second-moment term, compared with direct summation. Additional fixed examples: Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope. Limits of existing releases: A static-force educational example without time integration, expansion, periodic images or FMM. theta is not a rigorous error bound, and order=2 need not improve every configuration. Targetwise approximation does not guarantee exact action–reaction/total-momentum conservation. Interaction counts are not timings or empirical complexity guarantees for every distribution. Additional fixed examples: Cold finite-N initial value,not an equilibrium Plummer DF or exact continuum orbit. No general BH reciprocity/global symplecticity claim.",
        "keywords": [
          "method",
          "barnes-hut",
          "Barnes–Hut八分木",
          "Barnes–Hut octree",
          "Barnes Hut",
          "Barnes-Hut法",
          "バーンズ・ハット法",
          "Barnes Hut tree",
          "BH tree",
          "nma-method-barnes-hut"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Barnes–Hut octree",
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
  "id": "nma-method-barnes-hut",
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
    "barnes-hut",
    "Barnes–Hut八分木",
    "Barnes–Hut octree",
    "Barnes Hut",
    "Barnes-Hut法",
    "バーンズ・ハット法",
    "Barnes Hut tree",
    "BH tree",
    "nma-method-barnes-hut"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Barnes–Hut octree",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-barnes-hut",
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

# Barnes–Hut octree

Metadata record describing an atlas method resource. Existing releases: Approximate isolated 3D particle gravity with an octree. The public example uses G=1 and a Plummer-softened kernel, with a monopole or the same kernel's full second-moment term, compared with direct summation. Additional fixed examples: Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope. Limits of existing releases: A static-force educational example without time integration, expansion, periodic images or FMM. theta is not a rigorous error bound, and order=2 need not improve every configuration. Targetwise approximation does not guarantee exact action–reaction/total-momentum conservation. Interaction counts are not timings or empirical complexity guarantees for every distribution. Additional fixed examples: Cold finite-N initial value,not an equilibrium Plummer DF or exact continuum orbit. No general BH reciprocity/global symplecticity claim.

## Identity and scope

- Card ID: nma-method-barnes-hut
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/75
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Barnes–Hut八分木

既存配布版：孤立した3次元粒子の重力加速度をoctreeで近似する。公開例はG=1のPlummer軟化核に対し、質量単極子または同じ軟化核の完全な二次モーメント項を使い、直接和と比較する。 追加固定例：冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
