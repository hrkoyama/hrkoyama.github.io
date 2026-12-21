---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Biological model equations and numerical verification\". Linked methods: Classical RK4; Classical RK4; Classical RK4. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Logistic population growth; SIR and SEIR compartment models; Logistic population growth; Michaelis–Menten and full enzyme kinetics; Lotka–Volterra predator–prey; McKendrick age-structured population; SIR and SEIR compartment models; Fisher–KPP invasion front; Monod growth and chemostat; Hodgkin–Huxley membrane dynamics; Turing reaction–diffusion framework; FitzHugh–Nagumo excitation and recovery; Keller–Segel chemotaxis; Gierer–Meinhardt activator–inhibitor; Fluid–elastic structure and immersed boundaries; Chemical master equation and Gillespie SSA; Mackey–Glass delayed physiological feedback; Replicator evolutionary game dynamics; Schnakenberg reaction–diffusion; Shigesada–Kawasaki–Teramoto cross-diffusion; Gray–Scott spatial autocatalysis; Aliev–Panfilov cardiac excitation; Repressilator mRNA–protein network; Genetic toggle switch; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Density-limited growth with carrying capacity K. It is the simplest biological ODE baseline. The linked original is the later 1847 memoir; the 1838 note itself was not audited. The differential equation is not the discrete logistic map. Scoped executed example: One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Logistic growth: analytic solution and time refinement — references and comparison conditions; SIR: independent DOP853 reference, conservation and convergence — references and comparison conditions; Logistic growth: analytic solution and time refinement — references and checks; SIR: independent DOP853 reference, conservation and convergence — references and checks. Scope of linked resources: Use the logistic analytic solution for the specified r, K and initial value and check time refinement. Validation uses its own fixed inputs outside the 18-case reference library. Linked code: Logistic growth: analytic solution and time refinement; Logistic growth: analytic solution and time refinement — code and validation status; SIR: independent DOP853 reference, conservation and convergence; SIR: independent DOP853 reference, conservation and convergence — code and validation status. Linked figures: Logistic growth: analytic solution and time refinement; SIR: independent DOP853 reference, conservation and convergence. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "biological-models",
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
      "en": "Biological model equations and numerical verification",
      "ja": "生物モデル方程式と数値検証"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter biological-models. See the original record for evidence and limitations."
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
        "id": "biological-models",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "logistic-growth",
                "method_ids": [
                  "rk4"
                ],
                "name": {
                  "en": "Logistic growth: analytic solution and time refinement",
                  "ja": "ロジスティック増殖：解析解と刻み幅の収束"
                },
                "note": {
                  "en": "One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.",
                  "ja": "無次元の単一個体群。RK4を全出力時刻で解析解と比較し、非負性と刻み幅の収束を確認。反応拡散・複数種は対象外。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/logistic-growth/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/logistic-growth/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-logistic-growth",
                "name": {
                  "en": "Logistic growth: analytic solution and time refinement — code and validation status",
                  "ja": "ロジスティック増殖：解析解と刻み幅の収束：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/logistic-growth/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/logistic-growth/?lang=ja#code-ja"
                }
              },
              {
                "availability": "run",
                "id": "sir-epidemic",
                "method_ids": [
                  "rk4"
                ],
                "name": {
                  "en": "SIR: independent DOP853 reference, conservation and convergence",
                  "ja": "SIR：独立DOP853参照・人口保存・収束"
                },
                "note": {
                  "en": "Closed homogeneous population-fraction SIR. Compare RK4 with independently implemented SciPy DOP853; check conservation, nonnegativity and time convergence. Excludes SEIR, spatial spread and calibration to observations.",
                  "ja": "閉鎖・均質な人口割合SIR。RK4と別実装のSciPy DOP853を比較。人口保存・非負性・時間収束を確認。SEIR・空間伝播・実データ較正は対象外。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/sir-epidemic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/sir-epidemic/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-sir-epidemic",
                "name": {
                  "en": "SIR: independent DOP853 reference, conservation and convergence — code and validation status",
                  "ja": "SIR：独立DOP853参照・人口保存・収束：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sir-epidemic/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sir-epidemic/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "logistic-growth",
                "id": "bio-logistic",
                "name": {
                  "en": "Logistic population growth",
                  "ja": "ロジスティック個体群増殖"
                },
                "note": {
                  "en": "Density-limited growth with carrying capacity K. It is the simplest biological ODE baseline. The linked original is the later 1847 memoir; the 1838 note itself was not audited. The differential equation is not the discrete logistic map. Scoped executed example: One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "収容力Kを持つ密度依存の連続時間増殖モデル。離散ロジスティック写像とは区別します。 限定した実行例：無次元の単一個体群。RK4を全出力時刻で解析解と比較し、非負性と刻み幅の収束を確認。反応拡散・複数種は対象外。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-logistic-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-logistic-ja"
                }
              },
              {
                "context_problem_id": "sir-epidemic",
                "id": "bio-sir",
                "name": {
                  "en": "SIR and SEIR compartment models",
                  "ja": "SIR・SEIR区画モデル"
                },
                "note": {
                  "en": "Closed, well-mixed normalized population fractions. SEIR adds an exposed compartment and a progression rate. The original general epidemic framework is broader than this SIR specialization. Population-count and fraction conventions give different β definitions. Scoped executed example: Closed homogeneous population-fraction SIR. Compare RK4 with independently implemented SciPy DOP853; check conservation, nonnegativity and time convergence. Excludes SEIR, spatial spread and calibration to observations. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "閉じた一様混合集団の規格化SIR系。SEIRは曝露区画を追加します。人数と割合ではβの定義が異なります。 限定した実行例：閉鎖・均質な人口割合SIR。RK4と別実装のSciPy DOP853を比較。人口保存・非負性・時間収束を確認。SEIR・空間伝播・実データ較正は対象外。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-sir-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-sir-ja"
                }
              },
              {
                "id": "bio-logistic",
                "name": {
                  "en": "Logistic population growth",
                  "ja": "ロジスティック個体群増殖"
                },
                "note": {
                  "en": "Density-limited growth with carrying capacity K. It is the simplest biological ODE baseline. The linked original is the later 1847 memoir; the 1838 note itself was not audited. The differential equation is not the discrete logistic map. Scoped executed example: One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.",
                  "ja": "収容力Kを持つ密度依存の連続時間増殖モデル。離散ロジスティック写像とは区別します。 限定した実行例：無次元の単一個体群。RK4を全出力時刻で解析解と比較し、非負性と刻み幅の収束を確認。反応拡散・複数種は対象外。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-logistic-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-logistic-ja"
                }
              },
              {
                "id": "bio-enzyme",
                "name": {
                  "en": "Michaelis–Menten and full enzyme kinetics",
                  "ja": "Michaelis–Mentenと完全酵素反応系"
                },
                "note": {
                  "en": "Enzyme saturation; the full mass-action system resolves the transient complex C, while the rate law eliminates a fast variable. The 1913 rapid-equilibrium interpretation and the 1925 quasi-steady-state derivation must remain distinct. Scoped executed example: These two small-ε fixed-rate examples are educational. ε is a scale ratio, not itself a certified QSSA error bound. The θ≥0.02 window is not a proof that the initial layer has ended, and the calculation is not an in-vivo prediction.",
                  "ja": "酵素・基質・複合体の反応と飽和速度則。完全反応系、迅速平衡近似、準定常近似の違いは解説先へ。 限定した実行例：2つの小εと固定反応定数だけの教育例です。εは尺度比であり、その値だけを厳密なQSSA誤差上界とはしません。θ≥0.02を初期層終了の証明とは呼ばず、生体内の反応・観測値へ外挿しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-enzyme-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-enzyme-ja"
                }
              },
              {
                "id": "bio-lotka-volterra",
                "name": {
                  "en": "Lotka–Volterra predator–prey",
                  "ja": "Lotka–Volterra捕食・被食"
                },
                "note": {
                  "en": "Coupled prey growth and predation; a phase-plane and long-time integration test. Scoped executed example: This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity.",
                  "ja": "捕食・被食の結合ODE。位相平面と長時間積分を考えるためのモデルです。 限定した実行例：1初期値・有限時間の固定比較です。連続系の閉軌道を引き込み極限周期とは呼びません。RK4の厳密な不変量保存、任意刻みでの正値性、長時間の構造保存は保証しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-lotka-volterra-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-lotka-volterra-ja"
                }
              },
              {
                "id": "bio-age-structure",
                "name": {
                  "en": "McKendrick age-structured population",
                  "ja": "McKendrick年齢構造個体群"
                },
                "note": {
                  "en": "Individuals move through age a at unit speed; newborns enter through a nonlocal renewal boundary. This is the classical age-transport form; the later von Foerster lineage is acknowledged without treating its date as the first appearance. Literature-only.",
                  "ja": "年齢aに沿う輸送と死亡、新生個体の非局所な更新境界を持つモデルです。 文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-age-structure-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-age-structure-ja"
                }
              },
              {
                "id": "bio-sir",
                "name": {
                  "en": "SIR and SEIR compartment models",
                  "ja": "SIR・SEIR区画モデル"
                },
                "note": {
                  "en": "Closed, well-mixed normalized population fractions. SEIR adds an exposed compartment and a progression rate. The original general epidemic framework is broader than this SIR specialization. Population-count and fraction conventions give different β definitions. Scoped executed example: Closed homogeneous population-fraction SIR. Compare RK4 with independently implemented SciPy DOP853; check conservation, nonnegativity and time convergence. Excludes SEIR, spatial spread and calibration to observations.",
                  "ja": "閉じた一様混合集団の規格化SIR系。SEIRは曝露区画を追加します。人数と割合ではβの定義が異なります。 限定した実行例：閉鎖・均質な人口割合SIR。RK4と別実装のSciPy DOP853を比較。人口保存・非負性・時間収束を確認。SEIR・空間伝播・実データ較正は対象外。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-sir-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-sir-ja"
                }
              },
              {
                "id": "bio-fisher-kpp",
                "name": {
                  "en": "Fisher–KPP invasion front",
                  "ja": "Fisher–KPP侵入前線"
                },
                "note": {
                  "en": "Spatial spread of an invading population or advantageous allele, represented by a reaction–diffusion front. Fisher–KPP is a conventional family name; the independent KPP 1937 original remains an archival follow-up. The exact special speed is not the minimal speed. Not implementation of the entire model family. Fixed cases: Fisher–KPP: a special-speed exact front",
                  "ja": "拡散と増殖を結ぶ侵入前線。表示は規格化した代表形で、波の速度と境界条件は解説先へ。 全モデル族の実装ではありません。今回の固定例：Fisher–KPP：特殊波速の厳密前線"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-fisher-kpp-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-fisher-kpp-ja"
                }
              },
              {
                "id": "bio-monod",
                "name": {
                  "en": "Monod growth and chemostat",
                  "ja": "Monod増殖とケモスタット"
                },
                "note": {
                  "en": "Nutrient-limited biomass X, substrate S, yield Y and chemostat dilution d; d=0 gives a closed batch model. This writes one constant-yield extension of saturation growth, not a universal metabolic model. Literature-only.",
                  "ja": "基質S、菌体X、収率Y、希釈率dの代表形。d=0の閉鎖バッチとケモスタットを区別します。 文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-monod-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-monod-ja"
                }
              },
              {
                "id": "bio-hodgkin-huxley",
                "name": {
                  "en": "Hodgkin–Huxley membrane dynamics",
                  "ja": "Hodgkin–Huxley膜動態"
                },
                "note": {
                  "en": "Voltage and gating variables z=m,h,n describe an ionic excitable membrane. A cable extension adds spatial axial current. The original squid-axon model is not a calibrated human cardiac model. No single rate parameter set is selected by this survey. Not implementation of the entire model family. Fixed cases: Hodgkin–Huxley: clamps, rest and firing",
                  "ja": "電位とゲート変数z=m,h,nの膜モデル。元のイカ軸索モデルと、人心筋や空間ケーブルへの拡張を区別します。 全モデル族の実装ではありません。今回の固定例：Hodgkin–Huxley：電位固定・静止平衡・発火"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-hodgkin-huxley-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-hodgkin-huxley-ja"
                }
              },
              {
                "id": "bio-turing",
                "name": {
                  "en": "Turing reaction–diffusion framework",
                  "ja": "Turing反応拡散の枠組み"
                },
                "note": {
                  "en": "A framework for diffusion-driven pattern onset around a homogeneous reaction equilibrium, not a unique choice of f and g. A spot image or unequal diffusion coefficients alone do not establish a Turing mechanism. Boundary conditions determine the available modes. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. No general pattern selection, 2D, biological calibration or fluid-coupling claim.",
                  "ja": "2成分反応拡散の枠組み。f・gは個別に指定する必要があり、模様の画像だけでTuring機構とは判定できません。 限定した実行例：a=0.1,b=0.9、拡散係数0.01/1、長さ2πの1次元周期Schnakenberg系。旧線形発現例を保持し、固定した反射対称の有限振幅初期値の非線形発展と成長後パターンを独立Fourier–Galerkin/Radau参照および空間・時間細分化で比較します。一般の模様選択、2次元、生物実験への較正、流体連成には広げません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-turing-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-turing-ja"
                }
              },
              {
                "id": "bio-fitzhugh-nagumo",
                "name": {
                  "en": "FitzHugh–Nagumo excitation and recovery",
                  "ja": "FitzHugh–Nagumoの興奮と回復"
                },
                "note": {
                  "en": "A normalized fast excitation/slow recovery model for pulses, refractoriness and spiral waves when extended in space. This is a common normalized variant; cubic coefficients, recovery signs and nondimensionalization differ between formulations. Scoped executed example: The executed case has D=0 and no spatial coordinate. Scoped verification of an FHN/BVP-style reduced ODE. It excludes full HH ion channels, spatial axons, patient data and experimental electrophysiology reproduction.",
                  "ja": "高速の興奮と低速の回復を結ぶ規格化した代表形。係数・符号・空間拡張には複数の規約があります。 限定した実行例：公開実行例はD=0の空間なしの縮約ODEです。FHN/BVP型の縮約ODEの限定検証です。HH全イオンチャネル、空間軸索、患者データ、実測電気生理の再現を含みません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-fitzhugh-nagumo-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-fitzhugh-nagumo-ja"
                }
              },
              {
                "id": "bio-keller-segel",
                "name": {
                  "en": "Keller–Segel chemotaxis",
                  "ja": "Keller–Segel走化性"
                },
                "note": {
                  "en": "Cell density n drifts up a chemoattractant gradient; τc=0 gives an elliptic chemical subproblem. This is a common two-field reduction of a more detailed original formulation. Blowup thresholds depend on dimension, domain, boundary and chemical dynamics. Not implementation of the entire model family. Fixed cases: Keller–Segel: a manufactured coupled-flux solution",
                  "ja": "細胞密度が化学物質の勾配に応答する2場の代表的な縮約系。次元・境界・化学場の動態が重要です。 全モデル族の実装ではありません。今回の固定例：Keller–Segel：連成流束の製造解"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-keller-segel-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-keller-segel-ja"
                }
              },
              {
                "id": "bio-gierer-meinhardt",
                "name": {
                  "en": "Gierer–Meinhardt activator–inhibitor",
                  "ja": "Gierer–Meinhardt活性化・抑制"
                },
                "note": {
                  "en": "A representative simplified short-range activation/long-range inhibition model. Source densities, saturation and baseline production vary across the model family. This simplified formula is not a verbatim transcription of every original variant. Literature-only.",
                  "ja": "短距離活性化・長距離抑制の簡略代表形。飽和項や基礎生成項には複数の変種があります。 文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-gierer-meinhardt-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-gierer-meinhardt-ja"
                }
              },
              {
                "id": "bio-immersed-boundary",
                "name": {
                  "en": "Fluid–elastic structure and immersed boundaries",
                  "ja": "流体・弾性構造と埋め込み境界"
                },
                "note": {
                  "en": "Fluid coupled to a deformable structure; biological examples include valves and membranes, once a force/constitutive law is supplied. Immersed boundary is a numerical coupling method, not itself a closed biological constitutive equation. The existing periodic MAC solver does not implement this coupling. Literature-only.",
                  "ja": "流体と変形構造の結合の入口。構造の力・構成則が別途必要で、既存の非圧縮ソルバーだけで実装済みとはなりません。 文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-immersed-boundary-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-immersed-boundary-ja"
                }
              },
              {
                "id": "bio-chemical-master",
                "name": {
                  "en": "Chemical master equation and Gillespie SSA",
                  "ja": "化学マスター方程式とGillespie SSA"
                },
                "note": {
                  "en": "Integer molecule counts, reaction jumps νj and propensities aj; SSA samples paths of this continuous-time Markov model. The 1977 paper is a foundational SSA reference, not a priority claim for all master equations. SSA is a solver; the reaction network is the model. A seed documents a trajectory, not an ensemble validation. Not implementation of the entire model family. Fixed cases: Immigration–death SSA: exact transient laws",
                  "ja": "整数分子数n、反応ジャンプνj、傾向関数ajの確率モデル。Gillespie SSAは軌道を標本化する解法で、反応網自体とは区別します。 全モデル族の実装ではありません。今回の固定例：移入–死亡SSA：有限時刻の厳密分布"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-chemical-master-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-chemical-master-ja"
                }
              },
              {
                "id": "bio-mackey-glass",
                "name": {
                  "en": "Mackey–Glass delayed physiological feedback",
                  "ja": "Mackey–Glass遅延生理フィードバック"
                },
                "note": {
                  "en": "Delayed feedback in a normalized physiological control model; delay can change stability and oscillatory behavior. A scalar initial value alone is insufficient. The delayed ODE is distinct from a spatial reaction–diffusion model. Literature-only.",
                  "ja": "遅延を持つフィードバックODE。初期値1点だけでなく、遅延区間の履歴関数が必要です。 文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-mackey-glass-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-mackey-glass-ja"
                }
              },
              {
                "id": "bio-replicator",
                "name": {
                  "en": "Replicator evolutionary game dynamics",
                  "ja": "レプリケータ進化ゲーム動態"
                },
                "note": {
                  "en": "Strategy fractions reproduce according to relative payoff in a specified matrix game. No universal Lyapunov function or equivalence of fixed point and evolutionarily stable strategy is assumed. Literature-only.",
                  "ja": "利得行列Aに対する戦略割合の動態。定常点と進化的安定戦略の同一視はしません。 文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-replicator-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-replicator-ja"
                }
              },
              {
                "id": "bio-schnakenberg",
                "name": {
                  "en": "Schnakenberg reaction–diffusion",
                  "ja": "Schnakenberg反応拡散"
                },
                "note": {
                  "en": "A simple autocatalytic kinetic law extended in space, useful for reproducible Turing-onset tests. A mathematical chemical pattern model; matching a visual biological pattern does not calibrate it to a tissue. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. The earlier 1D case alone makes no general pattern-selection, biological-calibration or fluid-coupling claim. Not implementation of the entire model family. Fixed cases: Schnakenberg:2D boundaries and initial modes",
                  "ja": "自己触媒反応の空間拡張。反応平衡と分散関係から模様の発生を検証するための数理モデルです。 限定した実行例：a=0.1,b=0.9、拡散係数0.01/1、長さ2πの1次元周期Schnakenberg系。旧線形発現例を保持し、固定した反射対称の有限振幅初期値の非線形発展と成長後パターンを独立Fourier–Galerkin/Radau参照および空間・時間細分化で比較します。この旧1次元例だけから一般の模様選択、生物実験への較正、流体連成へ広げません。 全モデル族の実装ではありません。今回の固定例：Schnakenberg：2D境界と初期モード"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-schnakenberg-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-schnakenberg-ja"
                }
              },
              {
                "id": "bio-skt",
                "name": {
                  "en": "Shigesada–Kawasaki–Teramoto cross-diffusion",
                  "ja": "Shigesada–Kawasaki–Teramoto交差拡散"
                },
                "note": {
                  "en": "Competition with density-dependent self- and cross-dispersal can produce spatial segregation. The displayed homogeneous-environment reduction omits the original environmental-potential terms. It is not equivalent to two independent scalar diffusion equations. Literature-only.",
                  "ja": "自己拡散・交差拡散と競争を含む系。表示は環境ポテンシャルを省いた一様環境での縮約形です。 文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-skt-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-skt-ja"
                }
              },
              {
                "id": "bio-gray-scott",
                "name": {
                  "en": "Gray–Scott spatial autocatalysis",
                  "ja": "Gray–Scott空間自己触媒反応"
                },
                "note": {
                  "en": "A chemical feed/decay model whose spatial extension supports diverse spot and wave patterns. 1983 is the well-mixed CSTR source; Pearson 1993 is the spatial pattern reference. Spot division does not by itself demonstrate cell division or a linear Turing instability. Literature-only.",
                  "ja": "流入・除去を持つ自己触媒反応拡散。斑点分裂の画像だけで細胞分裂や線形Turing不安定性とは判定しません。 文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-gray-scott-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-gray-scott-ja"
                }
              },
              {
                "id": "bio-cardiac",
                "name": {
                  "en": "Aliev–Panfilov cardiac excitation",
                  "ja": "Aliev–Panfilov心筋興奮"
                },
                "note": {
                  "en": "A reduced phenomenological excitation/recovery model for cardiac waves and restitution. Monodomain/bidomain tissue models add conductivity tensors and, for bidomain, an extracellular elliptic constraint. They are not automatically included by this two-variable model. Literature-only.",
                  "ja": "心筋波の興奮・回復を表す現象論的な2変数モデル。単・双領域の組織モデルは追加の構成を要します。 文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-cardiac-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-cardiac-ja"
                }
              },
              {
                "id": "bio-repressilator",
                "name": {
                  "en": "Repressilator mRNA–protein network",
                  "ja": "Repressilator mRNA・タンパク質回路"
                },
                "note": {
                  "en": "Three repressing genes form a cyclic network; retaining mRNA and protein gives six state variables. The six-variable form is distinct from a reduced three-protein oscillator; oscillations are parameter-dependent. Literature-only.",
                  "ja": "3遺伝子の環状抑制。mRNAとタンパク質を残す6変数形で、振動の有無はパラメータに依存します。 文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-repressilator-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-repressilator-ja"
                }
              },
              {
                "id": "bio-toggle",
                "name": {
                  "en": "Genetic toggle switch",
                  "ja": "遺伝子トグルスイッチ"
                },
                "note": {
                  "en": "Mutual repression produces a possible bistable genetic switch in a normalized model. Bistability is not guaranteed for arbitrary Hill exponents or production rates. Induction, mRNA dynamics and noise are additional model choices. Literature-only.",
                  "ja": "相互抑制による規格化した2変数遺伝子スイッチ。任意のHill指数・生成率で双安定になるとは限りません。 文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-toggle-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-toggle-ja"
                }
              },
              {
                "id": "formulation-logistic-growth",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.",
                  "ja": "無次元の単一個体群。RK4を全出力時刻で解析解と比較し、非負性と刻み幅の収束を確認。反応拡散・複数種は対象外。"
                },
                "role": "problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-logistic-growth-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-logistic-growth-ja"
                }
              },
              {
                "id": "formulation-sir-epidemic",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Closed homogeneous population-fraction SIR. Compare RK4 with independently implemented SciPy DOP853; check conservation, nonnegativity and time convergence. Excludes SEIR, spatial spread and calibration to observations.",
                  "ja": "閉鎖・均質な人口割合SIR。RK4と別実装のSciPy DOP853を比較。人口保存・非負性・時間収束を確認。SEIR・空間伝播・実データ較正は対象外。"
                },
                "role": "problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-sir-epidemic-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-sir-epidemic-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "logistic-growth",
                "image": {
                  "caption": {
                    "en": "The same public fixed-input calculation. Shows solutions, analytic/independent references or errors; numerical criteria and CSV are linked in the execution entry.",
                    "ja": "公開した固定入力と同じ計算結果。解・解析参照または独立参照・誤差を図示。数値条件とCSVを実行ページに保存。"
                  },
                  "height": 570,
                  "sha256": "9c758ad2a09ed78fb7c1624ce1e30f56d02e35deb25c0956e884ae1982819080",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/results/logistic-growth/preview.png",
                  "width": 960
                },
                "name": {
                  "en": "Logistic growth: analytic solution and time refinement",
                  "ja": "ロジスティック増殖：解析解と刻み幅の収束"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/logistic-growth/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/logistic-growth/?lang=ja"
                }
              },
              {
                "id": "sir-epidemic",
                "image": {
                  "caption": {
                    "en": "The same public fixed-input calculation. Shows solutions, analytic/independent references or errors; numerical criteria and CSV are linked in the execution entry.",
                    "ja": "公開した固定入力と同じ計算結果。解・解析参照または独立参照・誤差を図示。数値条件とCSVを実行ページに保存。"
                  },
                  "height": 570,
                  "sha256": "4ff50b55a65540eea559f089a1585c9fd894a15f2d1be47d03bfecbfab099c41",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/results/sir-epidemic/preview.png",
                  "width": 960
                },
                "name": {
                  "en": "SIR: independent DOP853 reference, conservation and convergence",
                  "ja": "SIR：独立DOP853参照・人口保存・収束"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sir-epidemic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sir-epidemic/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "logistic-growth",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "context_problem_id": "sir-epidemic",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-logistic-growth",
                "name": {
                  "en": "Logistic growth: analytic solution and time refinement — references and comparison conditions",
                  "ja": "ロジスティック増殖：解析解と刻み幅の収束：参照・比較条件"
                },
                "note": {
                  "en": "Use the logistic analytic solution for the specified r, K and initial value and check time refinement. Validation uses its own fixed inputs outside the 18-case reference library.",
                  "ja": "指定r・K・初期値のロジスティック解析解と時間刻み収束が基準です。18件の参照解一覧とは別の固定入力で検証しています。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/logistic-growth/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/logistic-growth/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-sir-epidemic",
                "name": {
                  "en": "SIR: independent DOP853 reference, conservation and convergence — references and comparison conditions",
                  "ja": "SIR：独立DOP853参照・人口保存・収束：参照・比較条件"
                },
                "note": {
                  "en": "Check an independent DOP853 numerical reference for identical inputs, population conservation, nonnegativity and time refinement. This is not a general closed-form SIR solution.",
                  "ja": "同一入力の独立DOP853数値参照、人口保存、非負性と時間収束を確認します。一般的な閉形式SIR解の提供ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sir-epidemic/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sir-epidemic/?lang=ja#references-ja"
                }
              },
              {
                "id": "validation-logistic-growth",
                "name": {
                  "en": "Logistic growth: analytic solution and time refinement — references and checks",
                  "ja": "ロジスティック増殖：解析解と刻み幅の収束：参照・検証"
                },
                "note": {
                  "en": "One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.",
                  "ja": "無次元の単一個体群。RK4を全出力時刻で解析解と比較し、非負性と刻み幅の収束を確認。反応拡散・複数種は対象外。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/logistic-growth/?lang=en#logistic-growth-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/logistic-growth/?lang=ja#logistic-growth-ja-validation"
                }
              },
              {
                "id": "validation-sir-epidemic",
                "name": {
                  "en": "SIR: independent DOP853 reference, conservation and convergence — references and checks",
                  "ja": "SIR：独立DOP853参照・人口保存・収束：参照・検証"
                },
                "note": {
                  "en": "Separately implemented DOP853 with two-tolerance agreement; not an analytic solution.",
                  "ja": "別実装DOP853と2段階許容誤差の比較。解析解ではありません。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/sir-epidemic/?lang=en#sir-epidemic-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/sir-epidemic/?lang=ja#sir-epidemic-ja-validation"
                }
              }
            ]
          },
          "id": "biological-models",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/biological-models/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/biological-models/"
        },
        "title": {
          "en": "Biological model equations and numerical verification",
          "ja": "生物モデル方程式と数値検証"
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
        "pointer": "/chapters/biological-models",
        "record_sha256": "647401db161ead8fb57980a71052047b43412503e21e8ed72ade8392eec7bc65",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/biological-models/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/biological-models/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Biological model equations and numerical verification\". Linked methods: Classical RK4; Classical RK4; Classical RK4. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Logistic population growth; SIR and SEIR compartment models; Logistic population growth; Michaelis–Menten and full enzyme kinetics; Lotka–Volterra predator–prey; McKendrick age-structured population; SIR and SEIR compartment models; Fisher–KPP invasion front; Monod growth and chemostat; Hodgkin–Huxley membrane dynamics; Turing reaction–diffusion framework; FitzHugh–Nagumo excitation and recovery; Keller–Segel chemotaxis; Gierer–Meinhardt activator–inhibitor; Fluid–elastic structure and immersed boundaries; Chemical master equation and Gillespie SSA; Mackey–Glass delayed physiological feedback; Replicator evolutionary game dynamics; Schnakenberg reaction–diffusion; Shigesada–Kawasaki–Teramoto cross-diffusion; Gray–Scott spatial autocatalysis; Aliev–Panfilov cardiac excitation; Repressilator mRNA–protein network; Genetic toggle switch; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Density-limited growth with carrying capacity K. It is the simplest biological ODE baseline. The linked original is the later 1847 memoir; the 1838 note itself was not audited. The differential equation is not the discrete logistic map. Scoped executed example: One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Logistic growth: analytic solution and time refinement — references and comparison conditions; SIR: independent DOP853 reference, conservation and convergence — references and comparison conditions; Logistic growth: analytic solution and time refinement — references and checks; SIR: independent DOP853 reference, conservation and convergence — references and checks. Scope of linked resources: Use the logistic analytic solution for the specified r, K and initial value and check time refinement. Validation uses its own fixed inputs outside the 18-case reference library. Linked code: Logistic growth: analytic solution and time refinement; Logistic growth: analytic solution and time refinement — code and validation status; SIR: independent DOP853 reference, conservation and convergence; SIR: independent DOP853 reference, conservation and convergence — code and validation status. Linked figures: Logistic growth: analytic solution and time refinement; SIR: independent DOP853 reference, conservation and convergence. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Biological model equations and numerical verification",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-biological-models"
    },
    "coverage": "Resource metadata for chapter biological-models. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_biological_models.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-biological-models-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Biological model equations and numerical verification\". Linked methods: Classical RK4; Classical RK4; Classical RK4. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Logistic population growth; SIR and SEIR compartment models; Logistic population growth; Michaelis–Menten and full enzyme kinetics; Lotka–Volterra predator–prey; McKendrick age-structured population; SIR and SEIR compartment models; Fisher–KPP invasion front; Monod growth and chemostat; Hodgkin–Huxley membrane dynamics; Turing reaction–diffusion framework; FitzHugh–Nagumo excitation and recovery; Keller–Segel chemotaxis; Gierer–Meinhardt activator–inhibitor; Fluid–elastic structure and immersed boundaries; Chemical master equation and Gillespie SSA; Mackey–Glass delayed physiological feedback; Replicator evolutionary game dynamics; Schnakenberg reaction–diffusion; Shigesada–Kawasaki–Teramoto cross-diffusion; Gray–Scott spatial autocatalysis; Aliev–Panfilov cardiac excitation; Repressilator mRNA–protein network; Genetic toggle switch; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Density-limited growth with carrying capacity K. It is the simplest biological ODE baseline. The linked original is the later 1847 memoir; the 1838 note itself was not audited. The differential equation is not the discrete logistic map. Scoped executed example: One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Logistic growth: analytic solution and time refinement — references and comparison conditions; SIR: independent DOP853 reference, conservation and convergence — references and comparison conditions; Logistic growth: analytic solution and time refinement — references and checks; SIR: independent DOP853 reference, conservation and convergence — references and checks. Scope of linked resources: Use the logistic analytic solution for the specified r, K and initial value and check time refinement. Validation uses its own fixed inputs outside the 18-case reference library. Linked code: Logistic growth: analytic solution and time refinement; Logistic growth: analytic solution and time refinement — code and validation status; SIR: independent DOP853 reference, conservation and convergence; SIR: independent DOP853 reference, conservation and convergence — code and validation status. Linked figures: Logistic growth: analytic solution and time refinement; SIR: independent DOP853 reference, conservation and convergence. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "biological-models",
          "生物モデル方程式と数値検証",
          "Biological model equations and numerical verification",
          "nma-chapter-biological-models"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Biological model equations and numerical verification",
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
  "id": "nma-chapter-biological-models",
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
    "biological-models",
    "生物モデル方程式と数値検証",
    "Biological model equations and numerical verification",
    "nma-chapter-biological-models"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Biological model equations and numerical verification",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-biological-models",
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

# Biological model equations and numerical verification

NaN metadata entry for the chapter "Biological model equations and numerical verification". Linked methods: Classical RK4; Classical RK4; Classical RK4. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Logistic population growth; SIR and SEIR compartment models; Logistic population growth; Michaelis–Menten and full enzyme kinetics; Lotka–Volterra predator–prey; McKendrick age-structured population; SIR and SEIR compartment models; Fisher–KPP invasion front; Monod growth and chemostat; Hodgkin–Huxley membrane dynamics; Turing reaction–diffusion framework; FitzHugh–Nagumo excitation and recovery; Keller–Segel chemotaxis; Gierer–Meinhardt activator–inhibitor; Fluid–elastic structure and immersed boundaries; Chemical master equation and Gillespie SSA; Mackey–Glass delayed physiological feedback; Replicator evolutionary game dynamics; Schnakenberg reaction–diffusion; Shigesada–Kawasaki–Teramoto cross-diffusion; Gray–Scott spatial autocatalysis; Aliev–Panfilov cardiac excitation; Repressilator mRNA–protein network; Genetic toggle switch; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Density-limited growth with carrying capacity K. It is the simplest biological ODE baseline. The linked original is the later 1847 memoir; the 1838 note itself was not audited. The differential equation is not the discrete logistic map. Scoped executed example: One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Logistic growth: analytic solution and time refinement — references and comparison conditions; SIR: independent DOP853 reference, conservation and convergence — references and comparison conditions; Logistic growth: analytic solution and time refinement — references and checks; SIR: independent DOP853 reference, conservation and convergence — references and checks. Scope of linked resources: Use the logistic analytic solution for the specified r, K and initial value and check time refinement. Validation uses its own fixed inputs outside the 18-case reference library. Linked code: Logistic growth: analytic solution and time refinement; Logistic growth: analytic solution and time refinement — code and validation status; SIR: independent DOP853 reference, conservation and convergence; SIR: independent DOP853 reference, conservation and convergence — code and validation status. Linked figures: Logistic growth: analytic solution and time refinement; SIR: independent DOP853 reference, conservation and convergence. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-biological-models
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/biological-models
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

生物モデル方程式と数値検証



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
