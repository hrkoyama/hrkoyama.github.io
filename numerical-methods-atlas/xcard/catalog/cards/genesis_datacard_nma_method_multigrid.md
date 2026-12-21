---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Existing releases: Geometric multigrid combines fine-grid smoothing with coarse-grid correction of smooth error. The public implementation is a fixed-hierarchy V-cycle for zero-Dirichlet Poisson on the unit square. Additional fixed examples: Checkerboard diffusion: shared flux, MG and AMG, Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope. Limits of existing releases: An educational fixed-square, constant-coefficient nested-grid example. It does not implement AMG, irregular meshes, adaptive refinement or specialized smoothing for strong anisotropy/discontinuous coefficients. It does not establish all capabilities of Brandt's paper or optimal work for arbitrary problems. Additional fixed examples: Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
      "ja": "既存配布版：細格子で平滑化し、粗格子で滑らかな誤差を補正する幾何学的多重格子法。公開実装は単位正方形の零Dirichlet Poisson問題に対する固定階層のV-cycle。 追加固定例：係数ジャンプ拡散：共有流束とMG・AMG、回転異方性拡散：完全テンソルQ1とMG・AMG。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "multigrid",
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
      "en": "Geometric multigrid V-cycle",
      "ja": "幾何マルチグリッドVサイクル"
    },
    "original_metadata_description": {
      "en": "Existing releases: Geometric multigrid combines fine-grid smoothing with coarse-grid correction of smooth error. The public implementation is a fixed-hierarchy V-cycle for zero-Dirichlet Poisson on the unit square. Additional fixed examples: Checkerboard diffusion: shared flux, MG and AMG, Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope.",
      "ja": "既存配布版：細格子で平滑化し、粗格子で滑らかな誤差を補正する幾何学的多重格子法。公開実装は単位正方形の零Dirichlet Poisson問題に対する固定階層のV-cycle。 追加固定例：係数ジャンプ拡散：共有流束とMG・AMG、回転異方性拡散：完全テンソルQ1とMG・AMG。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "マルチグリッド法",
          "多重格子法",
          "multigrid method",
          "geometric multigrid",
          "GMG",
          "V-cycle",
          "Vサイクル"
        ],
        "assumptions": [
          "Constant-coefficient −Δu=f on a uniform square interior grid with n=2^k−1 per axis.",
          "Coarse operators are rediscretized five-point operators; restriction is full weighting, prolongation bilinear, with three red-black Gauss–Seidel pre/post sweeps by default.",
          "The one-unknown coarsest problem is solved exactly. Entry points use either mixed absolute/relative residual stopping or the comparison's true relative residual."
        ],
        "assumptions_ja": [
          "定係数の −Δu=f、正方形の一様内部格子、各軸 n=2^k−1 の入れ子格子を仮定する。",
          "粗格子作用素は五点差分の再離散化。full weighting制限、双線形補間、red-black Gauss–Seidelの前後各3回平滑化を標準とする。",
          "最粗格子1未知数は厳密に解く。停止判定は公開入口により絶対値を併用した残差または共通比較用の真の相対残差。"
        ],
        "batch28_existing_variant_labels": true,
        "boundary_conditions": "u=0 on all sides of [0,1]². Error corrections also have homogeneous Dirichlet boundaries, implemented by zero padding.",
        "boundary_conditions_ja": "[0,1]² の全辺で u=0。誤差補正も零Dirichletで、ゼロ埋め込みにより境界値を入れる。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "linear",
          "multigrid",
          "poisson_comparison"
        ],
        "depth_release": {
          "case_ids": [
            "checkerboard-diffusion",
            "rotated-anisotropic-diffusion"
          ],
          "edition": "2026-11-23",
          "group": "coefficient-diffusion"
        },
        "depth_scope": {
          "en": "Additional fixed examples: Checkerboard diffusion: shared flux, MG and AMG, Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope.",
          "ja": "追加固定例：係数ジャンプ拡散：共有流束とMG・AMG、回転異方性拡散：完全テンソルQ1とMG・AMG。条件と検証範囲は各配布版で確認してください。"
        },
        "group": {
          "en": "Linear & nonlinear solvers",
          "id": "solvers",
          "ja": "線形・非線形解法"
        },
        "id": "multigrid",
        "limitations": {
          "en": "Limits of existing releases: An educational fixed-square, constant-coefficient nested-grid example. It does not implement AMG, irregular meshes, adaptive refinement or specialized smoothing for strong anisotropy/discontinuous coefficients. It does not establish all capabilities of Brandt's paper or optimal work for arbitrary problems. Additional fixed examples: Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
          "ja": "既存配布版の制約：固定された正方形・定係数・入れ子格子の教育例。AMG、不規則格子、適応細分化、強い異方性や不連続係数用の特別な平滑化は実装しない。Brandt論文の全機能や任意問題での最適計算量を示すものではない。 今回の追加固定例：係数比100の固定例。P1格子差は厳密誤差上界ではなく、特異交点の次数や普遍的なMG/AMG優劣は主張しません。 指定した角度・異方性の限定例。スカラーTPFAを回転テンソルへ転用せず、一般テンソルへの頑健性は保証しません。"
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
              "Direct input of non-nested meshes, curved domains or strongly anisotropic coefficients.",
              "Treating this example as AMG or a general elliptic solver."
            ],
            "ja": [
              "非入れ子格子、曲がった領域、係数の強い異方性をそのまま入力する場合。",
              "この例をそのままAMGや汎用楕円ソルバーとみなす場合。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Inspected grid restrictions, transfer, smoothing and coarse solve.",
                "ja": "格子条件・転送・平滑化・粗格子解法を関数から確認した。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "Operator and transfer use zero padding for zero Dirichlet boundaries.",
                "ja": "作用素と転送は零Dirichletのゼロ埋め込みを使う。"
              },
              "state": "specified"
            },
            "limitations": {
              "reason": {
                "en": "Scoped to the implemented geometric V-cycle.",
                "ja": "実装された幾何V-cycleの範囲に限定した。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Checked unit-square and h conventions.",
                "ja": "単位正方形とhの規約を確認した。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "The five-point discrete system for constant-coefficient Poisson.",
            "ja": "定係数Poisson方程式の五点差分連立系。"
          },
          "use_when": {
            "en": [
              "Solving Poisson on a regular nested square hierarchy.",
              "Studying smooth-error removal by coarse correction versus relaxation alone."
            ],
            "ja": [
              "規則的な入れ子正方格子のPoissonを解くとき。",
              "緩和だけでは減りにくい滑らかな誤差と粗格子補正を比較して学ぶとき。"
            ]
          },
          "variant": {
            "en": "Geometric V-cycle with rediscretized coarse operators, full weighting, bilinear transfer and red-black GS.",
            "ja": "再離散化した粗格子作用素とfull weighting/双線形転送を使う、red-black GSの幾何V-cycle。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "v_cycle, solve_poisson_multigrid, restrict_full_weighting, prolong_bilinear",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/multigrid.py"
              },
              {
                "kind": "implementation",
                "label": "solve(method='multigrid')",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/poisson_comparison.py"
              },
              {
                "kind": "test",
                "label": "existing multigrid consistency and convergence tests",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_multigrid.py"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "Robustness for anisotropy, discontinuous coefficients or general boundaries.",
                "New convergence-rate or timing measurements."
              ],
              "ja": [
                "異方性・不連続係数や一般境界での頑健性。",
                "新しい収束率・計算時間測定。"
              ]
            },
            "summary": {
              "en": "Inspected multigrid.py and existing fixed-point, transfer, CG-agreement, residual, relaxation-comparison and non-nested-grid rejection tests; no rerun.",
              "ja": "multigrid.pyの全関数と、固定点・転送・CG照合・残差・緩和との比較・非入れ子格子拒否の既存検査を読んだ。今回は再実行していない。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "Geometric multigrid V-cycle",
          "ja": "幾何マルチグリッドVサイクル"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/stationary-linear/#multigrid",
          "ja": "/numerical-methods-atlas/ja/read/stationary-linear/#multigrid"
        },
        "references": [
          {
            "bibliography_id": "brandt1977",
            "kind": "primary-research",
            "label": "Brandt, A. (1977). Multi-Level Adaptive Solutions to Boundary-Value Problems.",
            "role": "formulation",
            "scope": "Multilevel interaction for boundary-value solvers; the atlas implements only a fixed nested-grid geometric V-cycle.",
            "supports": {
              "en": "Primary multilevel boundary-value research; its adaptive capabilities are not claimed for the fixed-grid atlas example.",
              "ja": "粗密の格子間で情報を交換する多重格子法の一次研究。論文中の適応格子機能を実装済みとはしない。"
            },
            "url": "https://doi.org/10.1090/S0025-5718-1977-0431719-X",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Abstract on printed p. 333 available in indexed primary-paper text; full PDF fetched but no readable body extracted. Author bibliography separately checked.",
              "url": "https://web.stanford.edu/class/cme324/classics/brandt.pdf"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Existing releases: Geometric multigrid combines fine-grid smoothing with coarse-grid correction of smooth error. The public implementation is a fixed-hierarchy V-cycle for zero-Dirichlet Poisson on the unit square. Additional fixed examples: Checkerboard diffusion: shared flux, MG and AMG, Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope.",
          "ja": "既存配布版：細格子で平滑化し、粗格子で滑らかな誤差を補正する幾何学的多重格子法。公開実装は単位正方形の零Dirichlet Poisson問題に対する固定階層のV-cycle。 追加固定例：係数ジャンプ拡散：共有流束とMG・AMG、回転異方性拡散：完全テンソルQ1とMG・AMG。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted.",
                "ja": "係数比100の固定例。P1格子差は厳密誤差上界ではなく、特異交点の次数や普遍的なMG/AMG優劣は主張しません。"
              },
              {
                "en": "One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
                "ja": "指定した角度・異方性の限定例。スカラーTPFAを回転テンソルへ転用せず、一般テンソルへの頑健性は保証しません。"
              }
            ],
            "release": {
              "case_ids": [
                "checkerboard-diffusion",
                "rotated-anisotropic-diffusion"
              ],
              "edition": "2026-11-23",
              "group": "coefficient-diffusion"
            },
            "scope": {
              "en": "Additional fixed examples: Checkerboard diffusion: shared flux, MG and AMG, Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope.",
              "ja": "追加固定例：係数ジャンプ拡散：共有流束とMG・AMG、回転異方性拡散：完全テンソルQ1とMG・AMG。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [
          "test_linear",
          "test_multigrid",
          "test_poisson_comparison"
        ],
        "units": "The public problem uses dimensionless [0,1]² and h=1/(n+1). Dimensionally [f]=[u]/[length]²; residual norms have no mesh weights.",
        "units_ja": "公開問題は無次元の [0,1]²、h=1/(n+1)。次元を与える場合 [f]=[u]/[長さ]²、残差ノルムは格子重みなし。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/53",
        "record_sha256": "2288f13dc2ae652c76510c8c878480a1a16343efd08bfb0a444f70e0bf8a0974",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/stationary-linear/#multigrid",
      "ja": "/numerical-methods-atlas/ja/read/stationary-linear/#multigrid"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Existing releases: Geometric multigrid combines fine-grid smoothing with coarse-grid correction of smooth error. The public implementation is a fixed-hierarchy V-cycle for zero-Dirichlet Poisson on the unit square. Additional fixed examples: Checkerboard diffusion: shared flux, MG and AMG, Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope. Limits of existing releases: An educational fixed-square, constant-coefficient nested-grid example. It does not implement AMG, irregular meshes, adaptive refinement or specialized smoothing for strong anisotropy/discontinuous coefficients. It does not establish all capabilities of Brandt's paper or optimal work for arbitrary problems. Additional fixed examples: Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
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
      "title": "Geometric multigrid V-cycle",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-multigrid"
    },
    "coverage": "Resource metadata for method multigrid. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_multigrid.md",
        "id": {
          "type": "local",
          "value": "nma-method-multigrid-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Existing releases: Geometric multigrid combines fine-grid smoothing with coarse-grid correction of smooth error. The public implementation is a fixed-hierarchy V-cycle for zero-Dirichlet Poisson on the unit square. Additional fixed examples: Checkerboard diffusion: shared flux, MG and AMG, Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope. Limits of existing releases: An educational fixed-square, constant-coefficient nested-grid example. It does not implement AMG, irregular meshes, adaptive refinement or specialized smoothing for strong anisotropy/discontinuous coefficients. It does not establish all capabilities of Brandt's paper or optimal work for arbitrary problems. Additional fixed examples: Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
        "keywords": [
          "method",
          "multigrid",
          "幾何マルチグリッドVサイクル",
          "Geometric multigrid V-cycle",
          "マルチグリッド法",
          "多重格子法",
          "multigrid method",
          "geometric multigrid",
          "GMG",
          "V-cycle",
          "Vサイクル",
          "nma-method-multigrid"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Geometric multigrid V-cycle",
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
  "id": "nma-method-multigrid",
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
    "multigrid",
    "幾何マルチグリッドVサイクル",
    "Geometric multigrid V-cycle",
    "マルチグリッド法",
    "多重格子法",
    "multigrid method",
    "geometric multigrid",
    "GMG",
    "V-cycle",
    "Vサイクル",
    "nma-method-multigrid"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Geometric multigrid V-cycle",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-multigrid",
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

# Geometric multigrid V-cycle

Metadata record describing an atlas method resource. Existing releases: Geometric multigrid combines fine-grid smoothing with coarse-grid correction of smooth error. The public implementation is a fixed-hierarchy V-cycle for zero-Dirichlet Poisson on the unit square. Additional fixed examples: Checkerboard diffusion: shared flux, MG and AMG, Rotated diffusion: full-tensor Q1, MG and AMG. See each release for assumptions and checked scope. Limits of existing releases: An educational fixed-square, constant-coefficient nested-grid example. It does not implement AMG, irregular meshes, adaptive refinement or specialized smoothing for strong anisotropy/discontinuous coefficients. It does not establish all capabilities of Brandt's paper or optimal work for arbitrary problems. Additional fixed examples: Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.

## Identity and scope

- Card ID: nma-method-multigrid
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/53
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

幾何マルチグリッドVサイクル

既存配布版：細格子で平滑化し、粗格子で滑らかな誤差を補正する幾何学的多重格子法。公開実装は単位正方形の零Dirichlet Poisson問題に対する固定階層のV-cycle。 追加固定例：係数ジャンプ拡散：共有流束とMG・AMG、回転異方性拡散：完全テンソルQ1とMG・AMG。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
