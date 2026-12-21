---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Particles and long-range fields: assignment, kernels and translations\". Linked methods: Cloud-in-cell assignment and interpolation; FFT particle–mesh forces; Barnes–Hut octree; Monopole and second-moment expansion; P³M short-range correction; TreePM force splitting; Fast multipole translations; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME. Linked code: Periodic PM particles: mass, internal force and mesh field; Independently coded PIC spatial pipeline; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Cloud-in-cell assignment and interpolation — code and checks; FFT particle–mesh forces — code and checks; Barnes–Hut: 192 particles against direct summation; Short-time32body dynamics from a cold Plummer-density sample; Barnes–Hut octree — code and checks; Monopole and second-moment expansion — code and checks; 2D logarithmic FMM with M2M, M2L and L2L; FMM: direct and analytic references, order and tree depth; Actual3D1/r FMM: multilevel translations, force and ownership; Fast multipole translations — code and checks; Mesh/order convergence of B-spline smooth PME; SPME: mesh, interpolation order, mesh phase and conservation; Particle mesh Ewald / PME — code and checks; Smooth particle mesh Ewald / SPME — code and checks. Scope of linked resources: Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "particle-field-steps",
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
      "en": "Particles and long-range fields: assignment, kernels and translations",
      "ja": "粒子と遠距離場：割当て・核・展開移動"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter particle-field-steps. See the original record for evidence and limitations."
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
        "id": "particle-field-steps",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "periodic-particles",
                "method_ids": [
                  "cic",
                  "pm"
                ],
                "name": {
                  "en": "Periodic PM particles: mass, internal force and mesh field",
                  "ja": "周期PM粒子群：質量・内力・格子場"
                },
                "note": {
                  "en": "Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields.",
                  "ja": "入力JSONに保存した19粒子の周期CIC–FFT–CIC計算。質量、内力和、単粒子自己力、整数箱長移動を確認し、別の正弦密度の解析的周期Poisson場と照合。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-particles/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-particles/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "pic-independent-spatial",
                "method_ids": [
                  "pic",
                  "cic",
                  "verlet"
                ],
                "name": {
                  "en": "Independently coded PIC spatial pipeline",
                  "ja": "PIC空間演算の独立実装照合"
                },
                "note": {
                  "en": "Compare vectorized CIC/FFT with separately authored scalar-particle CIC/dense DFT; each trajectory sources its own field at every kick.",
                  "ja": "ベクトル化CIC/FFTと、別に書いた粒子ループCIC・密なDFTを、それぞれが自己無撞着な場を毎kick計算する軌道全体で照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "thermal-landau-damping",
                "method_ids": [
                  "pic",
                  "cic",
                  "verlet"
                ],
                "name": {
                  "en": "Warm PIC linear Landau damping",
                  "ja": "温かいPICの線形Landau減衰"
                },
                "note": {
                  "en": "Advance thermal Maxwellian full-f particles and compare damping rate, frequency and signed-field history with qualified independent linear references.",
                  "ja": "熱速度1のMaxwell分布を自己無撞着に動かし、減衰率・周波数・符号付き場の履歴を独立した線形参照で調べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-landau-damping/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-landau-damping/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "thermal-two-stream",
                "method_ids": [
                  "pic",
                  "cic",
                  "verlet"
                ],
                "name": {
                  "en": "Warm PIC two-stream initial growth",
                  "ja": "温かいPICの二流初期成長"
                },
                "note": {
                  "en": "Evolve counter-streaming warm Maxwellians; distinguish fixed-window growth and transients using dielectric and Volterra references.",
                  "ja": "温度を持つ対向Maxwell二流を時間発展し、固定した線形窓の成長率と過渡を分散式・Volterra参照から分けて検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-two-stream/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-two-stream/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-cic",
                "method_ids": [
                  "cic"
                ],
                "name": {
                  "en": "Cloud-in-cell assignment and interpolation — code and checks",
                  "ja": "Cloud-in-cellの割当てと補間：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-pm",
                "method_ids": [
                  "pm"
                ],
                "name": {
                  "en": "FFT particle–mesh forces — code and checks",
                  "ja": "FFT粒子格子力：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "barnes-hut",
                "method_ids": [
                  "barnes-hut"
                ],
                "name": {
                  "en": "Barnes–Hut: 192 particles against direct summation",
                  "ja": "Barnes–Hut：192粒子と直接和の比較"
                },
                "note": {
                  "en": "Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark.",
                  "ja": "孤立・軟化重力の静的な力の比較。軌道計算・周期系・実行速度の比較ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/barnes-hut/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/barnes-hut/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "gravity-plummer-short",
                "method_ids": [
                  "verlet",
                  "barnes-hut"
                ],
                "name": {
                  "en": "Short-time32body dynamics from a cold Plummer-density sample",
                  "ja": "冷たいPlummer密度由来32粒子の短時間力学"
                },
                "note": {
                  "en": "Separate time and tree-force errors for the same softened finite-N ODE with independent DOP853/direct-force references and budgets.",
                  "ja": "同じ軟化有限N ODEで時間誤差と木近似誤差を分け、独立DOP853・直接力と収支を比較。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-barnes-hut",
                "method_ids": [
                  "barnes-hut"
                ],
                "name": {
                  "en": "Barnes–Hut octree — code and checks",
                  "ja": "Barnes–Hut八分木：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-multipole",
                "method_ids": [
                  "multipole"
                ],
                "name": {
                  "en": "Monopole and second-moment expansion — code and checks",
                  "ja": "単極と2次モーメント展開：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multipole/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multipole/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "fmm",
                "method_ids": [
                  "fmm"
                ],
                "name": {
                  "en": "2D logarithmic FMM with M2M, M2L and L2L",
                  "ja": "2次元対数核のM2M・M2L・L2Lを持つFMM"
                },
                "note": {
                  "en": "Evaluate a free-space log potential with uniform-quadtree multipole and local expansions and compare with direct sums.",
                  "ja": "自由空間の対数ポテンシャルを一様四分木の多重極・局所展開で評価し、直接和と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "fmm-convergence",
                "method_ids": [
                  "fmm"
                ],
                "name": {
                  "en": "FMM: direct and analytic references, order and tree depth",
                  "ja": "FMM：直接和・解析配置と展開次数・木の深さ"
                },
                "note": {
                  "en": "Compare a 96-particle 2D logarithmic kernel with independent all-pairs sums; measure order/depth, rotation/translation and approximate net-force errors.",
                  "ja": "96粒子の2次元対数核を別の全対直接和と照合し、展開次数・木の深さ、回転・平行移動、合力の近似誤差を測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm-convergence/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "fmm3d-inverse-r",
                "method_ids": [
                  "fmm"
                ],
                "name": {
                  "en": "Actual3D1/r FMM: multilevel translations, force and ownership",
                  "ja": "真3D 1/r FMM：多段変換・力・適応所有権"
                },
                "note": {
                  "en": "Run uncompressed Chebyshev FMM at actual leaf levels2/3 and a separate adaptive configuration; compare independent direct potentials and accelerations.",
                  "ja": "非圧縮Chebyshev FMMを真の葉レベル2/3と別の適応配置で実行し、独立直接和のポテンシャル・加速度と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm3d-inverse-r/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm3d-inverse-r/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-fmm",
                "method_ids": [
                  "fmm"
                ],
                "name": {
                  "en": "Fast multipole translations — code and checks",
                  "ja": "高速多重極法の移動演算：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "spme",
                "method_ids": [
                  "pme",
                  "spme"
                ],
                "name": {
                  "en": "Mesh/order convergence of B-spline smooth PME",
                  "ja": "Bスプラインsmooth PMEの格子・次数収束"
                },
                "note": {
                  "en": "A small smooth-PME example assigns charge with B-splines and evaluates the Ewald reciprocal contribution by FFT.",
                  "ja": "電荷をBスプラインで格子へ割り当て、FFTでEwald逆空間項を評価するsmooth PME（SPME）の小規模例です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "spme-convergence",
                "method_ids": [
                  "pme",
                  "spme"
                ],
                "name": {
                  "en": "SPME: mesh, interpolation order, mesh phase and conservation",
                  "ja": "SPME：格子・補間次数・格子位相と保存則"
                },
                "note": {
                  "en": "Compare B-spline SPME with the same independent theta reference; measure mesh/order/phase effects, charge partition, energy gradients and net force.",
                  "ja": "BスプラインSPMEを同じ独立theta参照へ照合し、格子・次数・位相への依存、電荷の保持、エネルギー勾配と合力を測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spme-convergence/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-pme",
                "method_ids": [
                  "pme"
                ],
                "name": {
                  "en": "Particle mesh Ewald / PME — code and checks",
                  "ja": "Particle Mesh Ewald（PME）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-spme",
                "method_ids": [
                  "spme"
                ],
                "name": {
                  "en": "Smooth particle mesh Ewald / SPME — code and checks",
                  "ja": "Smooth PME（SPME）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "cic",
                "name": {
                  "en": "Cloud-in-cell assignment and interpolation",
                  "ja": "Cloud-in-cellの割当てと補間"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=ja"
                }
              },
              {
                "id": "pm",
                "name": {
                  "en": "FFT particle–mesh forces",
                  "ja": "FFT粒子格子力"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=ja"
                }
              },
              {
                "id": "barnes-hut",
                "name": {
                  "en": "Barnes–Hut octree",
                  "ja": "Barnes–Hut八分木"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=ja"
                }
              },
              {
                "id": "multipole",
                "name": {
                  "en": "Monopole and second-moment expansion",
                  "ja": "単極と2次モーメント展開"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multipole/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multipole/?lang=ja"
                }
              },
              {
                "id": "p3m",
                "name": {
                  "en": "P³M short-range correction",
                  "ja": "P³M短距離補正"
                },
                "status": "reading-only",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p3m/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p3m/?lang=ja"
                }
              },
              {
                "id": "treepm",
                "name": {
                  "en": "TreePM force splitting",
                  "ja": "TreePM力分割"
                },
                "status": "reading-only",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/treepm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/treepm/?lang=ja"
                }
              },
              {
                "id": "fmm",
                "name": {
                  "en": "Fast multipole translations",
                  "ja": "高速多重極法の移動演算"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=ja"
                }
              },
              {
                "id": "pme",
                "name": {
                  "en": "Particle mesh Ewald / PME",
                  "ja": "Particle Mesh Ewald（PME）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=ja"
                }
              },
              {
                "id": "spme",
                "name": {
                  "en": "Smooth particle mesh Ewald / SPME",
                  "ja": "Smooth PME（SPME）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "particle-field-steps",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/particle-field-steps/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/"
        },
        "title": {
          "en": "Particles and long-range fields: assignment, kernels and translations",
          "ja": "粒子と遠距離場：割当て・核・展開移動"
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
        "pointer": "/chapters/particle-field-steps",
        "record_sha256": "263e110ff530f30f5658c6593d4c3de55787e027cbc41034202ad6231fb668df",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/particle-field-steps/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/particle-field-steps/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Particles and long-range fields: assignment, kernels and translations\". Linked methods: Cloud-in-cell assignment and interpolation; FFT particle–mesh forces; Barnes–Hut octree; Monopole and second-moment expansion; P³M short-range correction; TreePM force splitting; Fast multipole translations; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME. Linked code: Periodic PM particles: mass, internal force and mesh field; Independently coded PIC spatial pipeline; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Cloud-in-cell assignment and interpolation — code and checks; FFT particle–mesh forces — code and checks; Barnes–Hut: 192 particles against direct summation; Short-time32body dynamics from a cold Plummer-density sample; Barnes–Hut octree — code and checks; Monopole and second-moment expansion — code and checks; 2D logarithmic FMM with M2M, M2L and L2L; FMM: direct and analytic references, order and tree depth; Actual3D1/r FMM: multilevel translations, force and ownership; Fast multipole translations — code and checks; Mesh/order convergence of B-spline smooth PME; SPME: mesh, interpolation order, mesh phase and conservation; Particle mesh Ewald / PME — code and checks; Smooth particle mesh Ewald / SPME — code and checks. Scope of linked resources: Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields.",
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
      "title": "Particles and long-range fields: assignment, kernels and translations",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-particle-field-steps"
    },
    "coverage": "Resource metadata for chapter particle-field-steps. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_particle_field_steps.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-particle-field-steps-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Particles and long-range fields: assignment, kernels and translations\". Linked methods: Cloud-in-cell assignment and interpolation; FFT particle–mesh forces; Barnes–Hut octree; Monopole and second-moment expansion; P³M short-range correction; TreePM force splitting; Fast multipole translations; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME. Linked code: Periodic PM particles: mass, internal force and mesh field; Independently coded PIC spatial pipeline; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Cloud-in-cell assignment and interpolation — code and checks; FFT particle–mesh forces — code and checks; Barnes–Hut: 192 particles against direct summation; Short-time32body dynamics from a cold Plummer-density sample; Barnes–Hut octree — code and checks; Monopole and second-moment expansion — code and checks; 2D logarithmic FMM with M2M, M2L and L2L; FMM: direct and analytic references, order and tree depth; Actual3D1/r FMM: multilevel translations, force and ownership; Fast multipole translations — code and checks; Mesh/order convergence of B-spline smooth PME; SPME: mesh, interpolation order, mesh phase and conservation; Particle mesh Ewald / PME — code and checks; Smooth particle mesh Ewald / SPME — code and checks. Scope of linked resources: Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields.",
        "keywords": [
          "chapter",
          "particle-field-steps",
          "粒子と遠距離場：割当て・核・展開移動",
          "Particles and long-range fields: assignment, kernels and translations",
          "nma-chapter-particle-field-steps"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Particles and long-range fields: assignment, kernels and translations",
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
  "id": "nma-chapter-particle-field-steps",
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
    "particle-field-steps",
    "粒子と遠距離場：割当て・核・展開移動",
    "Particles and long-range fields: assignment, kernels and translations",
    "nma-chapter-particle-field-steps"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Particles and long-range fields: assignment, kernels and translations",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-particle-field-steps",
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

# Particles and long-range fields: assignment, kernels and translations

NaN metadata entry for the chapter "Particles and long-range fields: assignment, kernels and translations". Linked methods: Cloud-in-cell assignment and interpolation; FFT particle–mesh forces; Barnes–Hut octree; Monopole and second-moment expansion; P³M short-range correction; TreePM force splitting; Fast multipole translations; Particle mesh Ewald / PME; Smooth particle mesh Ewald / SPME. Linked code: Periodic PM particles: mass, internal force and mesh field; Independently coded PIC spatial pipeline; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Cloud-in-cell assignment and interpolation — code and checks; FFT particle–mesh forces — code and checks; Barnes–Hut: 192 particles against direct summation; Short-time32body dynamics from a cold Plummer-density sample; Barnes–Hut octree — code and checks; Monopole and second-moment expansion — code and checks; 2D logarithmic FMM with M2M, M2L and L2L; FMM: direct and analytic references, order and tree depth; Actual3D1/r FMM: multilevel translations, force and ownership; Fast multipole translations — code and checks; Mesh/order convergence of B-spline smooth PME; SPME: mesh, interpolation order, mesh phase and conservation; Particle mesh Ewald / PME — code and checks; Smooth particle mesh Ewald / SPME — code and checks. Scope of linked resources: Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields.

## Identity and scope

- Card ID: nma-chapter-particle-field-steps
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/particle-field-steps
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

粒子と遠距離場：割当て・核・展開移動



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
