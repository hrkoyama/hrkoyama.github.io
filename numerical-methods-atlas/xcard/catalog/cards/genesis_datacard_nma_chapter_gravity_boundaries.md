---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Gravity kernels: isolated FFTs and a periodic slab\". Linked methods: Isolated doubled-grid FFT convolution; Horizontal-periodic slab Green-function FFT; Isolated doubled-grid FFT convolution; Horizontal-periodic slab Green-function FFT; Horizontal-periodic slab Green-function FFT. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. A density-field convolution for the gravitational Poisson equation with isolated boundaries, distinct from softened particle-pair forces or fully periodic Poisson examples. This visual compares zero-padded FFT with nonperiodic direct convolution using the same discrete kernel. Linked references: Isolated FFT versus direct nonperiodic convolution — references and comparison conditions; Uniform plane-slab gravity — references and comparison conditions; Sinusoidal sheet gravity — references and comparison conditions. Scope of linked resources: Check zero-padded FFT against nonperiodic direct convolution using the same discrete kernel, cell volumes and self term. This is separate from continuum-kernel discretization error. Linked code: Isolated doubled-grid FFT convolution — code and checks; Horizontal-periodic slab Green-function FFT — code and checks; Isolated FFT versus direct nonperiodic convolution — code and validation status. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Linked figures: Isolated FFT versus direct nonperiodic convolution; Uniform plane-slab gravity; Sinusoidal sheet gravity. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "gravity-boundaries",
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
      "en": "Gravity kernels: isolated FFTs and a periodic slab",
      "ja": "重力核：孤立FFTと周期スラブ"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter gravity-boundaries. See the original record for evidence and limitations."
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
        "id": "gravity-boundaries",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "source",
                "id": "method-hockney",
                "method_ids": [
                  "hockney"
                ],
                "name": {
                  "en": "Isolated doubled-grid FFT convolution — code and checks",
                  "ja": "孤立境界の倍格子FFT畳み込み：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hockney/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hockney/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-slab",
                "method_ids": [
                  "slab"
                ],
                "name": {
                  "en": "Horizontal-periodic slab Green-function FFT — code and checks",
                  "ja": "水平周期スラブGreen関数FFT：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-isolated-convolution",
                "name": {
                  "en": "Isolated FFT versus direct nonperiodic convolution — code and validation status",
                  "ja": "孤立FFTと非周期直接畳み込み：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isolated-convolution/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isolated-convolution/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "isolated-convolution",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. A density-field convolution for the gravitational Poisson equation with isolated boundaries, distinct from softened particle-pair forces or fully periodic Poisson examples. This visual compares zero-padded FFT with nonperiodic direct convolution using the same discrete kernel.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 重力Poisson方程式の孤立境界に対応する密度場の畳み込み問題です。粒子の軟化二体力や全方向周期Poissonの例とは区別し、この図ではゼロ埋めFFTと同じ離散核の非周期直接畳み込みを照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "uniform-slab",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. A gravitational Poisson problem periodic horizontally and isolated vertically, using the zero horizontal mode of a uniform slab. The right-hand side of the representative Poisson equation below is 4πGρ here; fully periodic boundaries and softened particle systems are different cases.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 水平周期・鉛直孤立の重力Poisson問題で、一様平板の零水平モードを扱います。下のPoisson代表式に対し、ここでの右辺は4πGρです。全方向周期境界や軟化粒子系とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "sinusoidal-sheet",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. A gravitational Poisson problem periodic horizontally and isolated vertically, combining nonzero and zero horizontal modes of a sheet density. The Poisson right-hand side is 4πGρ; this differs from fully periodic fields or softened particle-pair forces.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 水平周期・鉛直孤立の重力Poisson問題で、面密度の非零水平モードと零モードを扱います。Poisson代表式の右辺は4πGρです。全方向周期場や軟化粒子の二体力とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "isolated-convolution",
                "image": {
                  "caption": {
                    "en": "Shared boundary-kernel figure; this card links specifically to isolated-convolution.",
                    "ja": "境界核の共有図。このカードは「孤立畳み込み」の問題を案内します。"
                  },
                  "height": 969,
                  "sha256": "d660c26c162d156dba24026b81efa2b78a4b02924f72d16594aa63c19038103c",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/gravity-boundaries.png",
                  "width": 1670
                },
                "name": {
                  "en": "Isolated FFT versus direct nonperiodic convolution",
                  "ja": "孤立FFTと非周期直接畳み込み"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isolated-convolution/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isolated-convolution/?lang=ja"
                }
              },
              {
                "id": "uniform-slab",
                "image": {
                  "caption": {
                    "en": "Shared boundary-kernel figure; this card links specifically to uniform-slab.",
                    "ja": "境界核の共有図。このカードは「一様平面スラブ」の問題を案内します。"
                  },
                  "height": 969,
                  "sha256": "d660c26c162d156dba24026b81efa2b78a4b02924f72d16594aa63c19038103c",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/gravity-boundaries.png",
                  "width": 1670
                },
                "name": {
                  "en": "Uniform plane-slab gravity",
                  "ja": "一様平面スラブの重力"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/uniform-slab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/uniform-slab/?lang=ja"
                }
              },
              {
                "id": "sinusoidal-sheet",
                "image": {
                  "caption": {
                    "en": "Shared boundary-kernel figure; this card links specifically to sinusoidal-sheet.",
                    "ja": "境界核の共有図。このカードは「正弦薄層」の問題を案内します。"
                  },
                  "height": 969,
                  "sha256": "d660c26c162d156dba24026b81efa2b78a4b02924f72d16594aa63c19038103c",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/gravity-boundaries.png",
                  "width": 1670
                },
                "name": {
                  "en": "Sinusoidal sheet gravity",
                  "ja": "正弦波状薄層の重力"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sinusoidal-sheet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sinusoidal-sheet/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "hockney",
                "name": {
                  "en": "Isolated doubled-grid FFT convolution",
                  "ja": "孤立境界の倍格子FFT畳み込み"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hockney/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hockney/?lang=ja"
                }
              },
              {
                "id": "slab",
                "name": {
                  "en": "Horizontal-periodic slab Green-function FFT",
                  "ja": "水平周期スラブGreen関数FFT"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab/?lang=ja"
                }
              },
              {
                "context_problem_id": "isolated-convolution",
                "id": "hockney",
                "name": {
                  "en": "Isolated doubled-grid FFT convolution",
                  "ja": "孤立境界の倍格子FFT畳み込み"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hockney/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hockney/?lang=ja"
                }
              },
              {
                "context_problem_id": "uniform-slab",
                "id": "slab",
                "name": {
                  "en": "Horizontal-periodic slab Green-function FFT",
                  "ja": "水平周期スラブGreen関数FFT"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab/?lang=ja"
                }
              },
              {
                "context_problem_id": "sinusoidal-sheet",
                "id": "slab",
                "name": {
                  "en": "Horizontal-periodic slab Green-function FFT",
                  "ja": "水平周期スラブGreen関数FFT"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/slab/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-isolated-convolution",
                "name": {
                  "en": "Isolated FFT versus direct nonperiodic convolution — references and comparison conditions",
                  "ja": "孤立FFTと非周期直接畳み込み：参照・比較条件"
                },
                "note": {
                  "en": "Check zero-padded FFT against nonperiodic direct convolution using the same discrete kernel, cell volumes and self term. This is separate from continuum-kernel discretization error.",
                  "ja": "同じ離散核・セル体積・自己項を使う非周期直接畳み込みと、ゼロ埋めFFTの一致を確認します。連続核の離散化誤差とは別です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isolated-convolution/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isolated-convolution/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-uniform-slab",
                "name": {
                  "en": "Uniform plane-slab gravity — references and comparison conditions",
                  "ja": "一様平面スラブの重力：参照・比較条件"
                },
                "note": {
                  "en": "Compare with φ=2πz² after aligning the additive gauge; check acceleration -4πz and the zero horizontal mode.",
                  "ja": "一様平板のφ=2πz²を定数ゲージ調整後に比較し、加速度-4πzと零水平モードを確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/uniform-slab/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/uniform-slab/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-sinusoidal-sheet",
                "name": {
                  "en": "Sinusoidal sheet gravity — references and comparison conditions",
                  "ja": "正弦波状薄層の重力：参照・比較条件"
                },
                "note": {
                  "en": "Check the horizontally periodic, vertically isolated field using the analytic exponential kernel for sinusoidal sheet density plus the absolute-value kernel for its uniform part.",
                  "ja": "正弦状面密度の指数減衰核と一様面の絶対値核を足した解析式で、水平周期・鉛直孤立の場を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sinusoidal-sheet/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sinusoidal-sheet/?lang=ja#references-ja"
                }
              }
            ]
          },
          "id": "gravity-boundaries",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/gravity-boundaries/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/gravity-boundaries/"
        },
        "title": {
          "en": "Gravity kernels: isolated FFTs and a periodic slab",
          "ja": "重力核：孤立FFTと周期スラブ"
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
        "pointer": "/chapters/gravity-boundaries",
        "record_sha256": "b913c925faafdb5a62b0beef960411b595fdf11faddd9b5412a9935075fb3ef0",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/gravity-boundaries/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/gravity-boundaries/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Gravity kernels: isolated FFTs and a periodic slab\". Linked methods: Isolated doubled-grid FFT convolution; Horizontal-periodic slab Green-function FFT; Isolated doubled-grid FFT convolution; Horizontal-periodic slab Green-function FFT; Horizontal-periodic slab Green-function FFT. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. A density-field convolution for the gravitational Poisson equation with isolated boundaries, distinct from softened particle-pair forces or fully periodic Poisson examples. This visual compares zero-padded FFT with nonperiodic direct convolution using the same discrete kernel. Linked references: Isolated FFT versus direct nonperiodic convolution — references and comparison conditions; Uniform plane-slab gravity — references and comparison conditions; Sinusoidal sheet gravity — references and comparison conditions. Scope of linked resources: Check zero-padded FFT against nonperiodic direct convolution using the same discrete kernel, cell volumes and self term. This is separate from continuum-kernel discretization error. Linked code: Isolated doubled-grid FFT convolution — code and checks; Horizontal-periodic slab Green-function FFT — code and checks; Isolated FFT versus direct nonperiodic convolution — code and validation status. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Linked figures: Isolated FFT versus direct nonperiodic convolution; Uniform plane-slab gravity; Sinusoidal sheet gravity. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Gravity kernels: isolated FFTs and a periodic slab",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-gravity-boundaries"
    },
    "coverage": "Resource metadata for chapter gravity-boundaries. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_gravity_boundaries.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-gravity-boundaries-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Gravity kernels: isolated FFTs and a periodic slab\". Linked methods: Isolated doubled-grid FFT convolution; Horizontal-periodic slab Green-function FFT; Isolated doubled-grid FFT convolution; Horizontal-periodic slab Green-function FFT; Horizontal-periodic slab Green-function FFT. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. A density-field convolution for the gravitational Poisson equation with isolated boundaries, distinct from softened particle-pair forces or fully periodic Poisson examples. This visual compares zero-padded FFT with nonperiodic direct convolution using the same discrete kernel. Linked references: Isolated FFT versus direct nonperiodic convolution — references and comparison conditions; Uniform plane-slab gravity — references and comparison conditions; Sinusoidal sheet gravity — references and comparison conditions. Scope of linked resources: Check zero-padded FFT against nonperiodic direct convolution using the same discrete kernel, cell volumes and self term. This is separate from continuum-kernel discretization error. Linked code: Isolated doubled-grid FFT convolution — code and checks; Horizontal-periodic slab Green-function FFT — code and checks; Isolated FFT versus direct nonperiodic convolution — code and validation status. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Linked figures: Isolated FFT versus direct nonperiodic convolution; Uniform plane-slab gravity; Sinusoidal sheet gravity. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "gravity-boundaries",
          "重力核：孤立FFTと周期スラブ",
          "Gravity kernels: isolated FFTs and a periodic slab",
          "nma-chapter-gravity-boundaries"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Gravity kernels: isolated FFTs and a periodic slab",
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
  "id": "nma-chapter-gravity-boundaries",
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
    "gravity-boundaries",
    "重力核：孤立FFTと周期スラブ",
    "Gravity kernels: isolated FFTs and a periodic slab",
    "nma-chapter-gravity-boundaries"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Gravity kernels: isolated FFTs and a periodic slab",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-gravity-boundaries",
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

# Gravity kernels: isolated FFTs and a periodic slab

NaN metadata entry for the chapter "Gravity kernels: isolated FFTs and a periodic slab". Linked methods: Isolated doubled-grid FFT convolution; Horizontal-periodic slab Green-function FFT; Isolated doubled-grid FFT convolution; Horizontal-periodic slab Green-function FFT; Horizontal-periodic slab Green-function FFT. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. A density-field convolution for the gravitational Poisson equation with isolated boundaries, distinct from softened particle-pair forces or fully periodic Poisson examples. This visual compares zero-padded FFT with nonperiodic direct convolution using the same discrete kernel. Linked references: Isolated FFT versus direct nonperiodic convolution — references and comparison conditions; Uniform plane-slab gravity — references and comparison conditions; Sinusoidal sheet gravity — references and comparison conditions. Scope of linked resources: Check zero-padded FFT against nonperiodic direct convolution using the same discrete kernel, cell volumes and self term. This is separate from continuum-kernel discretization error. Linked code: Isolated doubled-grid FFT convolution — code and checks; Horizontal-periodic slab Green-function FFT — code and checks; Isolated FFT versus direct nonperiodic convolution — code and validation status. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Linked figures: Isolated FFT versus direct nonperiodic convolution; Uniform plane-slab gravity; Sinusoidal sheet gravity. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-gravity-boundaries
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/gravity-boundaries
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

重力核：孤立FFTと周期スラブ



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
