---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Long-time grazing PML in a dispersive medium\". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint; Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint. Scope of linked resources: Couple Yee and midpoint ADE updates to a trapezoidal derivative-memory filter at native times. Separate positive physical dissipation from signed numerical PML work, retaining all physical and auxiliary states. Linked equations: Passive Lorentz–Ohmic Maxwell fields; This execution’s formulation and conditions; Passive Lorentz–Ohmic Maxwell fields. Scope of linked resources: A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation. Use c = 1 and a homogeneous Lorentz medium with epsilon_inf = 1, delta_epsilon = 0.2 and omega_0 = 12 continuing through the PML. Joint refinement uses 512/768/1024 cells and peaks 6/9/12. The normal coarse control has peak 6; the damped fine companion has peak 12. Length 64, layer thickness 12, center 32, width 4 and carrier 6 are fixed. Linked references: Long-time grazing PML in a dispersive medium — references and comparison conditions; Isolated same-grid reference for a long grazing dispersive packet; Isolated same-grid reference for a long grazing dispersive packet; Long-time grazing PML in a dispersive medium — references and checks; Isolated same-grid reference for a long grazing dispersive packet. Scope of linked resources: Use five long trajectories: three joint grid/layer-strength resolutions, a normal control and a weakly damped companion. Reuse the byte-bound no-PML reference only after checking every unchanged reference argument. Retain the old 13 test bodies and add two parameter-policy/peak-12 work regressions; all original 44 long-trajectory gates remain unchanged. Scope of linked resources: Evolve a finite packet with an 80-degree central phase angle to T = 700, isolating boundary error against a no-PML reference on the same grid. Linked figures: Long-time grazing PML in a dispersive medium; Long-time grazing PML in a dispersive medium. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-maxwell-grazing",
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
      "en": "Long-time grazing PML in a dispersive medium",
      "ja": "分散媒質の浅い入射角と長時間PML"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-maxwell-grazing. See the original record for evidence and limitations."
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
        "id": "validation-maxwell-grazing",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "dispersive-grazing-pml",
                "method_ids": [
                  "fdtd",
                  "leapfrog",
                  "implicit-midpoint"
                ],
                "name": {
                  "en": "Long-time grazing PML in a dispersive medium",
                  "ja": "分散媒質の浅い入射角と長時間PML"
                },
                "note": {
                  "en": "Evolve a finite packet with an 80-degree central phase angle to T = 700, isolating boundary error against a no-PML reference on the same grid.",
                  "ja": "80度の中心位相角を持つ有限波束をT=700まで進め、境界誤差を同格子の無PML参照から分離します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "dispersive-grazing-pml",
                "id": "maxwell-lorentz",
                "name": {
                  "en": "Passive Lorentz–Ohmic Maxwell fields",
                  "ja": "受動Lorentz・Ohmic分散Maxwell場"
                },
                "note": {
                  "en": "A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation. Use c = 1 and a homogeneous Lorentz medium with epsilon_inf = 1, delta_epsilon = 0.2 and omega_0 = 12 continuing through the PML. Joint refinement uses 512/768/1024 cells and peaks 6/9/12. The normal coarse control has peak 6; the damped fine companion has peak 12. Length 64, layer thickness 12, center 32, width 4 and carrier 6 are fixed.",
                  "ja": "正の物質エネルギーと直接Ohmic/γ仕事を持つ単一受動Lorentz極。代表式は3Dですが、実装は周期y単一kyの2D s/p成分制限です。PML数値仕事は物理散逸と同一視しません。 c=1、均質Lorentz媒質ε∞=1、Δε=0.2、ω0=12はPML内まで連続。512/768/1024点とpeak6/9/12を同時に細分化します。垂直粗格子はpeak6、弱減衰細格子対照はpeak12。長さ64、層幅12、中心32、幅4、carrier6は固定です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#maxwell-lorentz-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#maxwell-lorentz-ja"
                }
              },
              {
                "id": "formulation-dispersive-grazing-pml",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Couple Yee and midpoint ADE updates to a trapezoidal derivative-memory filter at native times. Separate positive physical dissipation from signed numerical PML work, retaining all physical and auxiliary states.",
                  "ja": "Yee・中点ADEに時刻配置を保った台形微分memoryを結合。正の物理散逸と符号付きPML数値仕事を区別し、補助場を含め全状態を保存します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=en#dispersive-grazing-pml-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=ja#dispersive-grazing-pml-ja-algorithm"
                }
              },
              {
                "id": "maxwell-lorentz",
                "name": {
                  "en": "Passive Lorentz–Ohmic Maxwell fields",
                  "ja": "受動Lorentz・Ohmic分散Maxwell場"
                },
                "note": {
                  "en": "A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation.",
                  "ja": "正の物質エネルギーと直接Ohmic/γ仕事を持つ単一受動Lorentz極。代表式は3Dですが、実装は周期y単一kyの2D s/p成分制限です。PML数値仕事は物理散逸と同一視しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#maxwell-lorentz-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#maxwell-lorentz-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "dispersive-grazing-pml",
                "image": {
                  "caption": {
                    "en": "Actual saved grazing electric field reconstructed over the periodic y direction; gray shading marks the PML. One transverse y period is shown. The displayed x and y scales differ to make the fields visible.",
                    "ja": "保存した浅角度の実電場を周期y方向へ再構成。灰色はPML領域です。 周期y方向の1周期を表示しています。波形を見やすくするため、x軸とy軸の表示縮尺は異なります。"
                  },
                  "height": 520,
                  "sha256": "9fc94253f358d6715bb32e4820843d38c9ee998aeea07048df1093ef227b9e65",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-grazing/results/dispersive-grazing-pml-preview.png",
                  "width": 1050
                },
                "name": {
                  "en": "Long-time grazing PML in a dispersive medium",
                  "ja": "分散媒質の浅い入射角と長時間PML"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dispersive-grazing-pml/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dispersive-grazing-pml/?lang=ja"
                }
              },
              {
                "id": "dispersive-grazing-pml",
                "image": {
                  "caption": {
                    "en": "Long-time grazing PML in a dispersive medium: saved validation figure for this execution.",
                    "ja": "分散媒質の浅い入射角と長時間PML：この実行例の保存済み検証図。"
                  },
                  "height": 690,
                  "kind": "case-validation",
                  "sha256": "55fef04a1f81b1527ecd40df74c6093dc48aa744bb7dadf286c217d69b414218",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-grazing/results/dispersive-grazing-pml.png",
                  "width": 2277
                },
                "name": {
                  "en": "Long-time grazing PML in a dispersive medium",
                  "ja": "分散媒質の浅い入射角と長時間PML"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "dispersive-grazing-pml",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-grazing/results/dispersive-grazing-pml.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-grazing/results/dispersive-grazing-pml.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "dispersive-grazing-pml",
                "id": "fdtd",
                "name": {
                  "en": "Yee finite-difference time-domain method",
                  "ja": "Yee FDTD"
                },
                "note": {
                  "en": "Couple Yee and midpoint ADE updates to a trapezoidal derivative-memory filter at native times. Separate positive physical dissipation from signed numerical PML work, retaining all physical and auxiliary states.",
                  "ja": "Yee・中点ADEに時刻配置を保った台形微分memoryを結合。正の物理散逸と符号付きPML数値仕事を区別し、補助場を含め全状態を保存します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=ja"
                }
              },
              {
                "context_problem_id": "dispersive-grazing-pml",
                "id": "leapfrog",
                "name": {
                  "en": "Two-step leapfrog",
                  "ja": "2ステップleapfrog法"
                },
                "note": {
                  "en": "Couple Yee and midpoint ADE updates to a trapezoidal derivative-memory filter at native times. Separate positive physical dissipation from signed numerical PML work, retaining all physical and auxiliary states.",
                  "ja": "Yee・中点ADEに時刻配置を保った台形微分memoryを結合。正の物理散逸と符号付きPML数値仕事を区別し、補助場を含め全状態を保存します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=ja"
                }
              },
              {
                "context_problem_id": "dispersive-grazing-pml",
                "id": "implicit-midpoint",
                "name": {
                  "en": "Implicit midpoint",
                  "ja": "陰的中点則"
                },
                "note": {
                  "en": "Couple Yee and midpoint ADE updates to a trapezoidal derivative-memory filter at native times. Separate positive physical dissipation from signed numerical PML work, retaining all physical and auxiliary states.",
                  "ja": "Yee・中点ADEに時刻配置を保った台形微分memoryを結合。正の物理散逸と符号付きPML数値仕事を区別し、補助場を含め全状態を保存します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=ja"
                }
              },
              {
                "id": "fdtd",
                "name": {
                  "en": "Yee finite-difference time-domain method",
                  "ja": "Yee FDTD"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=ja"
                }
              },
              {
                "id": "leapfrog",
                "name": {
                  "en": "Two-step leapfrog",
                  "ja": "2ステップleapfrog法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=ja"
                }
              },
              {
                "id": "implicit-midpoint",
                "name": {
                  "en": "Implicit midpoint",
                  "ja": "陰的中点則"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-dispersive-grazing-pml",
                "name": {
                  "en": "Long-time grazing PML in a dispersive medium — references and comparison conditions",
                  "ja": "分散媒質の浅い入射角と長時間PML：参照・比較条件"
                },
                "note": {
                  "en": "Use five long trajectories: three joint grid/layer-strength resolutions, a normal control and a weakly damped companion. Reuse the byte-bound no-PML reference only after checking every unchanged reference argument. Retain the old 13 test bodies and add two parameter-policy/peak-12 work regressions; all original 44 long-trajectory gates remain unchanged.",
                  "ja": "3つの格子・層強度の同時細分化、垂直・弱減衰対照の5長時間計算。参照入力が全て不変なことを確認して同一byteの無PML参照を再利用します。旧13検査本体を保持し、policy・peak12直接仕事の2回帰を追加。全44長時間判定は不変です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dispersive-grazing-pml/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dispersive-grazing-pml/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "dispersive-grazing-pml",
                "id": "dispersive-grazing-pml",
                "name": {
                  "en": "Isolated same-grid reference for a long grazing dispersive packet",
                  "ja": "浅角度分散波束の長時間・同格子孤立境界参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference The homogeneous Lorentz medium continues through the PML: epsilon_inf = 1, delta_epsilon = 0.2, omega_0 = 12, gamma = 0 or 0.005. An Ez-polarized finite-kx Gaussian has carrier omega = 6 and central phase angle 80 degrees. Joint grid/layer refinement uses peaks 6/9/12 on 512/768/1024 cells; the normal control uses 6 and damped fine companion 12. Final time is 700. The central angle is 80 degrees; finite kx bandwidth gives neighboring angles. The no-PML reference shares the discretization and initialization to isolate boundary error from bulk dispersion. Small operator and finite-trajectory checks do not prove global stability for arbitrary angles and materials. The joint family does not measure fixed-PML spatial order; the older 100 checks alone do not prove peak-12 global stability.",
                  "ja": "有限格子の数値参照 均質Lorentz媒質はPML内まで連続し、ε∞=1、Δε=0.2、ω0=12、γ=0または0.005。Ez偏光の有限kx Gaussianはcarrierω=6、中心位相角80度。512/768/1024点とpeak6/9/12を同時細分化し、垂直対照は6、弱減衰細格子対照は12。最終時刻は700です。 有限kx帯域の中心角が80度で、全成分が厳密に80度ではありません。無PML参照は同じ離散化・初期場を使い、伝播分散を除いた境界誤差用です。任意角度・材料での大域安定性証明ではありません。 固定PMLの空間次数を測る族ではなく、旧100検査だけでpeak12の大域安定性が証明されたとはしません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-dispersive-grazing-pml-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-dispersive-grazing-pml-ja"
                }
              },
              {
                "id": "dispersive-grazing-pml",
                "name": {
                  "en": "Isolated same-grid reference for a long grazing dispersive packet",
                  "ja": "浅角度分散波束の長時間・同格子孤立境界参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference The homogeneous Lorentz medium continues through the PML: epsilon_inf = 1, delta_epsilon = 0.2, omega_0 = 12, gamma = 0 or 0.005. An Ez-polarized finite-kx Gaussian has carrier omega = 6 and central phase angle 80 degrees. Joint grid/layer refinement uses peaks 6/9/12 on 512/768/1024 cells; the normal control uses 6 and damped fine companion 12. Final time is 700.",
                  "ja": "有限格子の数値参照 均質Lorentz媒質はPML内まで連続し、ε∞=1、Δε=0.2、ω0=12、γ=0または0.005。Ez偏光の有限kx Gaussianはcarrierω=6、中心位相角80度。512/768/1024点とpeak6/9/12を同時細分化し、垂直対照は6、弱減衰細格子対照は12。最終時刻は700です。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-dispersive-grazing-pml-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-dispersive-grazing-pml-ja"
                }
              },
              {
                "id": "validation-dispersive-grazing-pml",
                "name": {
                  "en": "Long-time grazing PML in a dispersive medium — references and checks",
                  "ja": "分散媒質の浅い入射角と長時間PML：参照・検証"
                },
                "note": {
                  "en": "Use five long trajectories: three joint grid/layer-strength resolutions, a normal control and a weakly damped companion. Reuse the byte-bound no-PML reference only after checking every unchanged reference argument. Retain the old 13 test bodies and add two parameter-policy/peak-12 work regressions; all original 44 long-trajectory gates remain unchanged.",
                  "ja": "3つの格子・層強度の同時細分化、垂直・弱減衰対照の5長時間計算。参照入力が全て不変なことを確認して同一byteの無PML参照を再利用します。旧13検査本体を保持し、policy・peak12直接仕事の2回帰を追加。全44長時間判定は不変です。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=en#dispersive-grazing-pml-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=ja#dispersive-grazing-pml-ja-validation"
                }
              },
              {
                "context_execution_id": "dispersive-grazing-pml",
                "id": "dispersive-grazing-pml",
                "name": {
                  "en": "Isolated same-grid reference for a long grazing dispersive packet",
                  "ja": "浅角度分散波束の長時間・同格子孤立境界参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference The homogeneous Lorentz medium continues through the PML: epsilon_inf = 1, delta_epsilon = 0.2, omega_0 = 12, gamma = 0 or 0.005. An Ez-polarized finite-kx Gaussian has carrier omega = 6 and central phase angle 80 degrees. Joint grid/layer refinement uses peaks 6/9/12 on 512/768/1024 cells; the normal control uses 6 and damped fine companion 12. Final time is 700. The central angle is 80 degrees; finite kx bandwidth gives neighboring angles. The no-PML reference shares the discretization and initialization to isolate boundary error from bulk dispersion. Small operator and finite-trajectory checks do not prove global stability for arbitrary angles and materials. The joint family does not measure fixed-PML spatial order; the older 100 checks alone do not prove peak-12 global stability.",
                  "ja": "有限格子の数値参照 均質Lorentz媒質はPML内まで連続し、ε∞=1、Δε=0.2、ω0=12、γ=0または0.005。Ez偏光の有限kx Gaussianはcarrierω=6、中心位相角80度。512/768/1024点とpeak6/9/12を同時細分化し、垂直対照は6、弱減衰細格子対照は12。最終時刻は700です。 有限kx帯域の中心角が80度で、全成分が厳密に80度ではありません。無PML参照は同じ離散化・初期場を使い、伝播分散を除いた境界誤差用です。任意角度・材料での大域安定性証明ではありません。 固定PMLの空間次数を測る族ではなく、旧100検査だけでpeak12の大域安定性が証明されたとはしません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-dispersive-grazing-pml-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-dispersive-grazing-pml-ja"
                }
              }
            ]
          },
          "id": "validation-maxwell-grazing",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Evolve a finite packet with an 80-degree central phase angle to T = 700, isolating boundary error against a no-PML reference on the same grid.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 80度の中心位相角を持つ有限波束をT=700まで進め、境界誤差を同格子の無PML参照から分離します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-maxwell-grazing/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-maxwell-grazing/"
        },
        "title": {
          "en": "Long-time grazing PML in a dispersive medium",
          "ja": "分散媒質の浅い入射角と長時間PML"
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
        "pointer": "/chapters/validation-maxwell-grazing",
        "record_sha256": "028be30e69fa6dac45c1d88e1f992eedf91e0cdbc3cf811530d2083ce77bbce2",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-maxwell-grazing/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-maxwell-grazing/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Long-time grazing PML in a dispersive medium\". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint; Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint. Scope of linked resources: Couple Yee and midpoint ADE updates to a trapezoidal derivative-memory filter at native times. Separate positive physical dissipation from signed numerical PML work, retaining all physical and auxiliary states. Linked equations: Passive Lorentz–Ohmic Maxwell fields; This execution’s formulation and conditions; Passive Lorentz–Ohmic Maxwell fields. Scope of linked resources: A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation. Use c = 1 and a homogeneous Lorentz medium with epsilon_inf = 1, delta_epsilon = 0.2 and omega_0 = 12 continuing through the PML. Joint refinement uses 512/768/1024 cells and peaks 6/9/12. The normal coarse control has peak 6; the damped fine companion has peak 12. Length 64, layer thickness 12, center 32, width 4 and carrier 6 are fixed. Linked references: Long-time grazing PML in a dispersive medium — references and comparison conditions; Isolated same-grid reference for a long grazing dispersive packet; Isolated same-grid reference for a long grazing dispersive packet; Long-time grazing PML in a dispersive medium — references and checks; Isolated same-grid reference for a long grazing dispersive packet. Scope of linked resources: Use five long trajectories: three joint grid/layer-strength resolutions, a normal control and a weakly damped companion. Reuse the byte-bound no-PML reference only after checking every unchanged reference argument. Retain the old 13 test bodies and add two parameter-policy/peak-12 work regressions; all original 44 long-trajectory gates remain unchanged. Scope of linked resources: Evolve a finite packet with an 80-degree central phase angle to T = 700, isolating boundary error against a no-PML reference on the same grid. Linked figures: Long-time grazing PML in a dispersive medium; Long-time grazing PML in a dispersive medium. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Long-time grazing PML in a dispersive medium",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-maxwell-grazing"
    },
    "coverage": "Resource metadata for chapter validation-maxwell-grazing. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_maxwell_grazing.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-maxwell-grazing-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Long-time grazing PML in a dispersive medium\". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint; Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint. Scope of linked resources: Couple Yee and midpoint ADE updates to a trapezoidal derivative-memory filter at native times. Separate positive physical dissipation from signed numerical PML work, retaining all physical and auxiliary states. Linked equations: Passive Lorentz–Ohmic Maxwell fields; This execution’s formulation and conditions; Passive Lorentz–Ohmic Maxwell fields. Scope of linked resources: A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation. Use c = 1 and a homogeneous Lorentz medium with epsilon_inf = 1, delta_epsilon = 0.2 and omega_0 = 12 continuing through the PML. Joint refinement uses 512/768/1024 cells and peaks 6/9/12. The normal coarse control has peak 6; the damped fine companion has peak 12. Length 64, layer thickness 12, center 32, width 4 and carrier 6 are fixed. Linked references: Long-time grazing PML in a dispersive medium — references and comparison conditions; Isolated same-grid reference for a long grazing dispersive packet; Isolated same-grid reference for a long grazing dispersive packet; Long-time grazing PML in a dispersive medium — references and checks; Isolated same-grid reference for a long grazing dispersive packet. Scope of linked resources: Use five long trajectories: three joint grid/layer-strength resolutions, a normal control and a weakly damped companion. Reuse the byte-bound no-PML reference only after checking every unchanged reference argument. Retain the old 13 test bodies and add two parameter-policy/peak-12 work regressions; all original 44 long-trajectory gates remain unchanged. Scope of linked resources: Evolve a finite packet with an 80-degree central phase angle to T = 700, isolating boundary error against a no-PML reference on the same grid. Linked figures: Long-time grazing PML in a dispersive medium; Long-time grazing PML in a dispersive medium. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-maxwell-grazing",
          "分散媒質の浅い入射角と長時間PML",
          "Long-time grazing PML in a dispersive medium",
          "nma-chapter-validation-maxwell-grazing"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Long-time grazing PML in a dispersive medium",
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
  "id": "nma-chapter-validation-maxwell-grazing",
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
    "validation-maxwell-grazing",
    "分散媒質の浅い入射角と長時間PML",
    "Long-time grazing PML in a dispersive medium",
    "nma-chapter-validation-maxwell-grazing"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Long-time grazing PML in a dispersive medium",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-maxwell-grazing",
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

# Long-time grazing PML in a dispersive medium

NaN metadata entry for the chapter "Long-time grazing PML in a dispersive medium". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint; Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint. Scope of linked resources: Couple Yee and midpoint ADE updates to a trapezoidal derivative-memory filter at native times. Separate positive physical dissipation from signed numerical PML work, retaining all physical and auxiliary states. Linked equations: Passive Lorentz–Ohmic Maxwell fields; This execution’s formulation and conditions; Passive Lorentz–Ohmic Maxwell fields. Scope of linked resources: A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation. Use c = 1 and a homogeneous Lorentz medium with epsilon_inf = 1, delta_epsilon = 0.2 and omega_0 = 12 continuing through the PML. Joint refinement uses 512/768/1024 cells and peaks 6/9/12. The normal coarse control has peak 6; the damped fine companion has peak 12. Length 64, layer thickness 12, center 32, width 4 and carrier 6 are fixed. Linked references: Long-time grazing PML in a dispersive medium — references and comparison conditions; Isolated same-grid reference for a long grazing dispersive packet; Isolated same-grid reference for a long grazing dispersive packet; Long-time grazing PML in a dispersive medium — references and checks; Isolated same-grid reference for a long grazing dispersive packet. Scope of linked resources: Use five long trajectories: three joint grid/layer-strength resolutions, a normal control and a weakly damped companion. Reuse the byte-bound no-PML reference only after checking every unchanged reference argument. Retain the old 13 test bodies and add two parameter-policy/peak-12 work regressions; all original 44 long-trajectory gates remain unchanged. Scope of linked resources: Evolve a finite packet with an 80-degree central phase angle to T = 700, isolating boundary error against a no-PML reference on the same grid. Linked figures: Long-time grazing PML in a dispersive medium; Long-time grazing PML in a dispersive medium. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-maxwell-grazing
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-maxwell-grazing
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

分散媒質の浅い入射角と長時間PML



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
