---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Separate one displayed path from12,288fixed ensemble paths. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record.",
      "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/scope",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000077",
      "kind": "case",
      "legacy_ids": [
        "immigration-death-ssa"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "code/validated-examples/2026-11-25/biology-ode-controls/cases.json",
              "pointer": "/1",
              "role": "case-definition",
              "sha256": "91bf264f9356abcb76a4f08e4494c5dc22e4dcc027f862e0705f6b3ee56dd78c"
            },
            {
              "path": "code/validated-examples/2026-11-25/biology-ode-controls/inputs.json",
              "role": "input",
              "sha256": "f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8"
            },
            {
              "path": "code/validated-examples/2026-11-25/biology-ode-controls/acceptance.json",
              "role": "acceptance",
              "sha256": "47bb2050ccf15b2d404c2a3e63047d11d8258dc6feb25dc1e2fc14c3863b72ab"
            },
            {
              "path": "code/validated-examples/2026-11-25/biology-ode-controls/cases.json",
              "pointer": "/1/formulas",
              "role": "reference",
              "sha256": "c4ede42b0c0b030e8999230fb3e8f1bb4b2e4454ffabbef88d3e4bf5613b099d"
            },
            {
              "path": "code/validated-examples/2026-11-25/biology-ode-controls/cases.json",
              "pointer": "/1/validation",
              "role": "reference",
              "sha256": "3e1d3e2152e70d10f63e602c37baa6bf758182ff5337ced89e6487d75a7a5460"
            },
            {
              "path": "code/validated-examples/2026-11-25/biology-ode-controls/PROTOCOL.md",
              "role": "reference",
              "sha256": "921cccda952063c89f6a692bc4f804fe4c919d0ffbb7952939289872db85b5de"
            },
            {
              "path": "code/validated-examples/2026-11-25/biology-ode-controls/source-reading.json",
              "role": "reference",
              "sha256": "0c0d3c256fb2ae7c4ec57e7891efe4fae66b8f99530d22a0934923561cf70949"
            },
            {
              "path": "code/validated-examples/2026-11-25/biology-ode-controls/acceptance.json",
              "role": "reference",
              "sha256": "47bb2050ccf15b2d404c2a3e63047d11d8258dc6feb25dc1e2fc14c3863b72ab"
            },
            {
              "path": "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json",
              "pointer": "/cases/1",
              "role": "saved-result",
              "sha256": "c342bc7004e15f80b63a6106726c5c184b20add0174d5f9c78cdb69e41ce88bc"
            },
            {
              "path": "code/validated-examples/2026-11-25/biology-ode-controls/verification.json",
              "role": "saved-verification",
              "sha256": "b6106b16b00c01c4a8fa95e0fc44d8cddf2f41ae19973598df7aa5c4e8a3cef9"
            }
          ],
          "label": {
            "en": "Immigration–death SSA: exact transient laws",
            "ja": "移入–死亡SSA：有限時刻の厳密分布"
          },
          "problem_refs": [
            "NMA-P-000065@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000021@00"
          ]
        }
      ]
    },
    "legacy_id": "immigration-death-ssa",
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
      "en": "Immigration–death SSA: exact transient laws",
      "ja": "移入–死亡SSA：有限時刻の厳密分布"
    },
    "original_metadata_description": {
      "en": "Separate one displayed path from12,288fixed ensemble paths.",
      "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。"
    },
    "records": [
      {
        "additional_figures": [
          {
            "caption": {
              "en": "Separate actual accuracy,reference and statistical measurements,including unmet targets.",
              "ja": "精度・参照・統計の実測値と未達目標を分けて表示します。"
            },
            "file": "immigration-death-ssa-diagnostics.png"
          }
        ],
        "algorithm": {
          "en": "Use direct GillespieSSA with pending event times preserved across observations. Draw open-grid uniforms from rawPCG64; record finite-grid Poisson initialization and all RNG streams.",
          "ja": "Gillespie direct SSAで、次の事象時刻を観測点の間で保持します。生のPCG64から開区間一様数を作り、初期Poissonの有限格子逆CDFと全ストリームを記録します。"
        },
        "assumptions": {
          "en": "Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record.",
          "ja": "移入率6、粒子ごとの死亡率1、時刻0/0.5/2/4。初期0・5・名目上のPoisson(6)定常標本を2seedずつ、各2,048本で比較します。"
        },
        "code_files": [
          "run.py",
          "common.py",
          "ssa.py"
        ],
        "domains": [
          "biology"
        ],
        "edition": "2026-11-25",
        "editorial_note": {
          "en": "Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
          "ja": "有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
        },
        "entry": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=en",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja"
        },
        "execution_navigation": {
          "equations": [
            {
              "id": "bio-chemical-master",
              "name": {
                "en": "Chemical master equation and Gillespie SSA",
                "ja": "化学マスター方程式とGillespie SSA"
              },
              "note": {
                "en": "Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record.",
                "ja": "移入率6、粒子ごとの死亡率1、時刻0/0.5/2/4。初期0・5・名目上のPoisson(6)定常標本を2seedずつ、各2,048本で比較します。"
              },
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-chemical-master-en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-chemical-master-ja"
              }
            },
            {
              "id": "immigration-death-model",
              "name": {
                "en": "Immigration–death reaction and exact transient law",
                "ja": "移入–死亡反応と厳密過渡法則"
              },
              "note": {
                "en": "Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record.",
                "ja": "移入率6、粒子ごとの死亡率1、時刻0/0.5/2/4。初期0・5・名目上のPoisson(6)定常標本を2seedずつ、各2,048本で比較します。"
              },
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#immigration-death-model-en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#immigration-death-model-ja"
              }
            }
          ],
          "figure": {
            "caption": {
              "en": "Immigration–death SSA: exact transient laws: saved validation figure for this execution.",
              "ja": "移入–死亡SSA：有限時刻の厳密分布：この実行例の保存済み検証図。"
            },
            "height": 667,
            "kind": "case-validation",
            "sha256": "e3131f516bf0382697622af312169367ff29b7ab0b5ab15fc838dea6f3996ab5",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png",
            "width": 1624
          },
          "formulation": {
            "latex": [
              "\\varnothing\\xrightarrow{6}N,\\qquad N\\xrightarrow{N} \\varnothing",
              "N(t)\\overset d=\\mathrm{Bin}(n_0,e^{-t})+\\mathrm{Pois}(6(1-e^{-t}))"
            ],
            "note": {
              "en": "Use direct GillespieSSA with pending event times preserved across observations. Draw open-grid uniforms from rawPCG64; record finite-grid Poisson initialization and all RNG streams.",
              "ja": "Gillespie direct SSAで、次の事象時刻を観測点の間で保持します。生のPCG64から開区間一様数を作り、初期Poissonの有限格子逆CDFと全ストリームを記録します。"
            },
            "role": "example-definition",
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=en#immigration-death-ssa-en-algorithm",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja#immigration-death-ssa-ja-algorithm"
            }
          },
          "id": "immigration-death-ssa",
          "kind": "supplement",
          "methods": [
            {
              "id": "gillespie-ssa",
              "name": {
                "en": "Gillespie direct stochastic simulation (SSA)",
                "ja": "Gillespie直接確率シミュレーション（SSA）"
              },
              "status": "educational-example",
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=ja"
              }
            }
          ],
          "name": {
            "en": "Immigration–death SSA: exact transient laws",
            "ja": "移入–死亡SSA：有限時刻の厳密分布"
          },
          "problem": {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja"
                },
                "id": "immigration-death-ssa",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "gillespie-ssa"
                ],
                "name": {
                  "en": "Immigration–death SSA: exact transient laws",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布"
                },
                "scope": {
                  "en": "Separate one displayed path from12,288fixed ensemble paths.",
                  "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/immigration-death-ssa/?lang=ja"
            },
            "id": "immigration-death-ssa",
            "image": {
              "caption": {
                "en": "Separate one displayed path from12,288fixed ensemble paths. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
                "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。 有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
              },
              "height": 667,
              "sha256": "e3131f516bf0382697622af312169367ff29b7ab0b5ab15fc838dea6f3996ab5",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png",
              "width": 1624
            },
            "name": {
              "en": "Immigration–death SSA: exact transient laws",
              "ja": "移入–死亡SSA：有限時刻の厳密分布"
            }
          },
          "references": {
            "cases": [
              {
                "id": "immigration-death-ssa",
                "kind": "analytic",
                "note": {
                  "en": "Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
                  "ja": "有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
                },
                "relation": "same-problem",
                "title": {
                  "en": "Immigration–death SSA: exact transient laws",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-immigration-death-ssa-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-immigration-death-ssa-ja"
                }
              }
            ],
            "note": {
              "en": "Qualify exact Binomial-plus-Poisson transients with directed80/120digit intervals and tail bounds. Combine20DKW and20exact-sum mean goals under nominal union bound0.01; retain five-SE variance goals separately.",
              "ja": "Binomial＋Poissonの厳密過渡法則を、80/120桁の有向区間・尾部上界で照合。20個のDKW目標と20個の厳密和平均目標を名目union bound0.01にまとめ、分散の5SE目標は別に残します。"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=en#immigration-death-ssa-en-validation",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja#immigration-death-ssa-ja-validation"
            }
          }
        },
        "formulas": [
          "\\varnothing\\xrightarrow{6}N,\\qquad N\\xrightarrow{N} \\varnothing",
          "N(t)\\overset d=\\mathrm{Bin}(n_0,e^{-t})+\\mathrm{Pois}(6(1-e^{-t}))"
        ],
        "group": "biology-ode-controls",
        "id": "immigration-death-ssa",
        "limits": {
          "en": "Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
          "ja": "有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
        },
        "measured": {
          "checks": {
            "SSA/all-24578-initial-PCG-state-inc-pairs-unique": true,
            "SSA/all-24578-stream-labels-unique": true,
            "SSA/all-paths": true,
            "SSA/exact-family-count": true,
            "SSA/initial_inverse_monotone": true,
            "SSA/law/0/0.5/1": true,
            "SSA/law/0/0.5/2048": true,
            "SSA/law/0/2.0/1": true,
            "SSA/law/0/2.0/2048": true,
            "SSA/law/0/4.0/1": true,
            "SSA/law/0/4.0/2048": true,
            "SSA/law/5/0.5/1": true,
            "SSA/law/5/0.5/2048": true,
            "SSA/law/5/2.0/1": true,
            "SSA/law/5/2.0/2048": true,
            "SSA/law/5/4.0/1": true,
            "SSA/law/5/4.0/2048": true,
            "SSA/law/stationary/0.0/1": true,
            "SSA/law/stationary/0.0/2048": true,
            "SSA/open_grid_limits": true,
            "SSA/pending_boundary_and_censoring": true,
            "SSA/pending_not_redrawn_at_observations": true,
            "SSA/reaction_equality_is_death": true,
            "SSA/stream-namespaces-unique": true,
            "SSA/t0/0": true,
            "SSA/t0/1": true,
            "SSA/t0/2": true,
            "SSA/t0/3": true,
            "SSA/wrong_stationarity_control": true
          },
          "id": "immigration-death-ssa",
          "metrics": {
            "SSA/DKW/0/1/actual": 0.0044938265744222106,
            "SSA/DKW/0/2/actual": 0.011554936819670791,
            "SSA/DKW/0/3/actual": 0.01814154306809468,
            "SSA/DKW/1/1/actual": 0.0059642975343668775,
            "SSA/DKW/1/2/actual": 0.019536382644266714,
            "SSA/DKW/1/3/actual": 0.01048461957478325,
            "SSA/DKW/2/1/actual": 0.01601739601069163,
            "SSA/DKW/2/2/actual": 0.009983568643240626,
            "SSA/DKW/2/3/actual": 0.00685998885581765,
            "SSA/DKW/3/1/actual": 0.016697788968076333,
            "SSA/DKW/3/2/actual": 0.014638919344433177,
            "SSA/DKW/3/3/actual": 0.01647513015314328,
            "SSA/DKW/4/0/actual": 0.027464889885388755,
            "SSA/DKW/4/1/actual": 0.016762427046282946,
            "SSA/DKW/4/2/actual": 0.008400530933368788,
            "SSA/DKW/4/3/actual": 0.014281296135388755,
            "SSA/DKW/5/0/actual": 0.018227270796282946,
            "SSA/DKW/5/1/actual": 0.02549037468336879,
            "SSA/DKW/5/2/actual": 0.018433547614611245,
            "SSA/DKW/5/3/actual": 0.013083844066631212,
            "fixed_records": 9
          },
          "passed": true,
          "records": [
            {
              "data": null,
              "family_count": 40,
              "finite_grid_initial_CDF_bound": 1.1102230246251568e-16,
              "id": "ssa-exact-law-qualification",
              "laws": [
                {
                  "companions": [
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.094343203784366878015745072833843057464563696263702226961822890139955391390955613",
                          "0.094343203784366878015745072844358336571956444454419735588723194756340513623294400"
                        ],
                        "1": [
                          "0.31707015270615540574661485296884190285624780414564889684098776688262737246235979",
                          "0.31707015270615540574661485300418182156358067338634497178417198932913171899085153"
                        ],
                        "10": [
                          "0.99996280204509635390667778554739361750694916084232098862627049190380787774512526",
                          "0.99996280204509635390667778565884719909771001626193800125550213248558900979156026"
                        ],
                        "11": [
                          "0.99999281014693936157533330664510875600548775610611100432727073571456172713777306",
                          "0.99999281014693936157533330675656568223108933101637157770255804972125167601388258"
                        ],
                        "12": [
                          "0.99999871378095708374357910674553953716926072624047727684704717444209291831195005",
                          "0.99999871378095708374357910685699712140049444117042391573897564608632620494843710"
                        ],
                        "13": [
                          "0.99999978588817966121908942038645011628777317589615112592245988843321133151474579",
                          "0.99999978588817966121908942049790782001364165244386355898416224231727462427661242"
                        ],
                        "14": [
                          "0.99999996667731748331059084510069054332702262695871030282289239098256229394852203",
                          "0.99999996667731748331059084521214826720323757816366433379904912188661577474813314"
                        ],
                        "15": [
                          "0.99999999513131059930264527339934824980859184327925185168830008726028849076013759",
                          "0.99999999513131059930264527351080597685622420806230494561303468821699755433251074"
                        ],
                        "16": [
                          "0.99999999932972581176164415628326437437165749955349650068779813223125469509209583",
                          "0.99999999932972581176164415639472210188723568339771498506861773772794228494363390"
                        ],
                        "17": [
                          "0.99999999991276616372588637042554939189602943494430861404647724169933663234865336",
                          "0.99999999991276616372588637053700711947659197151190174093651604119235736627571295"
                        ],
                        "18": [
                          "0.99999999998923566460864783624005058190171905553764735248309912446862757471634453",
                          "0.99999999998923566460864783635150830949080470890359639741389715633747021367256361"
                        ],
                        "19": [
                          "0.99999999999873726589215657834495681474130325941427923273789032718655620056923812",
                          "0.99999999999873726589215657845641454233144793966775710136905471074930325488322610"
                        ],
                        "2": [
                          "0.57997882967557777897260328824455915934830778528268129243298043221298682225315989",
                          "0.57997882967557777897260328830920228175442088000685589631699954028097443881868173"
                        ],
                        "20": [
                          "0.99999999999985884252876531242636820999996906534658693911694666974922645851278473",
                          "0.99999999999985884252876531253782593759023875398329957257511310979374935589289032"
                        ],
                        "21": [
                          "0.99999999999998492996284764444793297151726719966290128058480278903813710931067831",
                          "0.99999999999998492996284764455939069910755094171849442067515400390968728979397688"
                        ],
                        "22": [
                          "0.99999999999999846038271316317532700074543522911782247464271625969717408758297524",
                          "0.99999999999999846038271316328678472833572047924326716790569521612082536529478373"
                        ],
                        "23": [
                          "0.99999999999999984920150750145346421618616885519529168724577027334826048507649572",
                          "0.99999999999999984920150750156492194377645426011532323213318721690991321057108966"
                        ],
                        "24": [
                          "0.99999999999999998581591119819799860375585121170574264587181518145051644001769953",
                          "0.99999999999999998581591119830945633134613663185250518290026612773360416359429924"
                        ],
                        "25": [
                          "0.99999999999999999871677022931240954075415279235744241222284032678198619725023598",
                          "0.99999999999999999871677022942386726834443821394210538082191480687767815666531812"
                        ],
                        "26": [
                          "0.99999999999999999988817618903077163957204249691657168798334866068523917807949406",
                          "0.99999999999999999988817618914222936716232791863179690293834920142480397112795709"
                        ],
                        "27": [
                          "0.99999999999999999999060115129278795982032273444227475488182605994375804575649235",
                          "0.99999999999999999999060115140424568741060815616891602337907168021937714790914834"
                        ],
                        "28": [
                          "0.99999999999999999999923709750640095539319383237303283491570140167464990062673600",
                          "0.99999999999999999999923709761785868298347925410063664635350825604720246294835833"
                        ],
                        "29": [
                          "0.99999999999999999999994012786352388367198587578828686870701945627204348561343247",
                          "0.99999999999999999999994012797498161126227129751596903831085821906097590681464330"
                        ],
                        "3": [
                          "0.78687183704154375453264497751946761568814325319325548426612122888532599625924851",
                          "0.78687183704154375453264497760717056254958709881821894693398285128208667608025030"
                        ],
                        "30": [
                          "0.99999999999999999999999545204168771373509640686525263154615504794381656634199532",
                          "0.99999999999999999999999545215314544132538182859294096745717275132103672810977109"
                        ],
                        "31": [
                          "0.99999999999999999999999966527418140333763998085634293194294038854438754042191350",
                          "0.99999999999999999999999966538563913092792540258403173745127764811627011673435115"
                        ],
                        "32": [
                          "0.99999999999999999999999997610752073508969153495388263273326052120747275006578543",
                          "0.99999999999999999999999997621897846267997695668157147288637544199652671465382384"
                        ],
                        "33": [
                          "0.99999999999999999999999999834450054712307941171765753477955410180850898667714964",
                          "0.99999999999999999999999999845595827471336483344534637741115226091785661841486588"
                        ],
                        "34": [
                          "0.99999999999999999999999999988854227240971457827231115719630645888562026814386690",
                          "1"
                        ],
                        "4": [
                          "0.90898091971907761364235086887867914380221291346921725206049271390811758566652917",
                          "0.90898091971907761364235086897999209153702896836117607535504051518833815557043101"
                        ],
                        "5": [
                          "0.96663633596414731293131781754541821583426272296286144494941242663099916160851915",
                          "0.96663633596414731293131781765315730524702627318724845026906818781073017158159080"
                        ],
                        "6": [
                          "0.98932197455808840534158967121172764851805224868150806552001213453573224348603230",
                          "0.98932197455808840534158967132199522765743095078242737498095821011234097665027139"
                        ],
                        "7": [
                          "0.99697292020227894013500485016679071700873417132086423903159954270983998996866326",
                          "0.99697292020227894013500485027791105316353114286096865272319142622730451957335595"
                        ],
                        "8": [
                          "0.99923072960367455309653727264674719314264857807977772675292000128938315074573360",
                          "0.99923072960367455309653727275811917960265708724302983278608368148838747727763075"
                        ],
                        "9": [
                          "0.99982298212078238367567315245654763061840966532767305483850002628284240458865962",
                          "0.99982298212078238367567315256798562819813463992800702068404028159160529304586803"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "1.114577275902854217276888428E-28",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "1.1145772759028542172768884280369354111437973185613207855075140576788851990600828E-28"
                        ],
                        "precision": 80,
                        "support": [
                          0,
                          34
                        ]
                      }
                    },
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.0943432037843668780157450728338430574645636962637022269618228901399553913909556734886204400190615957764592829839238780515",
                          "0.0943432037843668780157450728443583365719564444544197355887231947563405136232943431161971976987311730029955236689357022426"
                        ],
                        "1": [
                          "0.317070152706155405746614852968841902856247804145648896840987766882627372462359999275449010349440579742465174669750270723",
                          "0.317070152706155405746614853004181821563580673386344971784171989329131718990851335827110762038300385370386917530029128597"
                        ],
                        "10": [
                          "0.999962802045096353906677785547393617506949160842320988626270491903807877745125944075122013122612137762233085172657688540",
                          "0.999962802045096353906677785658847199097710016261938001255502132485589009791559548880860830755948472073970536315065776059"
                        ],
                        "11": [
                          "0.999992810146939361575333306645108756005487756106111004327270735714561727137773758948455148208051441735499806269884563506",
                          "0.999992810146939361575333306756565682231089331016371577702558049721251676013881858333502761763214940858885880834324353903"
                        ],
                        "12": [
                          "0.999998713780957083743579106745539537169260726240477276847047174442092918311950763428298556355161285082435674635120970783",
                          "0.999998713780957083743579106856997121400494441170423915738975646086326204948436368328728109809339069967691021099983622028"
                        ],
                        "13": [
                          "0.999999785888179661219089420386450116287773175896151125922459888433211331514746510855137204770792763487108988779671849497",
                          "0.999999785888179661219089420497907820013641652443863558984162242317274624276611665890341071132253916838682261508727157771"
                        ],
                        "14": [
                          "0.999999966677317483310590845100690543327022626958710302822892390982562293948522778491675911036882547930323568930496119315",
                          "0.999999966677317483310590845212148267203237578163664333799049121886615774748132389166207408287581391952516639424892053623"
                        ],
                        "15": [
                          "0.999999995131310599302645273399348249808591843279251851688300087260288490760138358868042903988435601797704930877081013208",
                          "0.999999995131310599302645273510805976856224208062304945613034688216997554332509982341572976025034197739889335159253668115"
                        ],
                        "16": [
                          "0.999999999329725811761644156283264374371657499553496500687798132231254695092096614883212287355107499027427544959881544096",
                          "0.999999999329725811761644156394722101887235683397714985068617737727942284943633131912364475161478462347521495052309804517"
                        ],
                        "17": [
                          "0.999999999912766163725886370425549391896029434944308614046477241699336632348654156951667848869445578724154046167496556961",
                          "0.999999999912766163725886370537007119476591971511901740936516041192357366275712165160056446026638324083941462462659528885"
                        ],
                        "18": [
                          "0.999999999989235664608647836240050581901719055537647352483099124468627574716345339184515495836050085040739506759194424597",
                          "0.999999999989235664608647836351508309490804708903596397413897156337470213672562811250751593901217967520657696419954636221"
                        ],
                        "19": [
                          "0.999999999998737265892156578344956814741303259414279232737890327186556200569238936358899095324677046285762943586598208393",
                          "0.999999999998737265892156578456414542331447939667757101369054710749303254883225284481269254366389503649314066852026245626"
                        ],
                        "2": [
                          "0.579978829675577778972603288244559159348307785282681292432980432212986822253160234825616411865630703246197920567061285550",
                          "0.579978829675577778972603288309202281754420880006855896316999540280974438818681394928841656998906408496211841458730555461"
                        ],
                        "20": [
                          "0.999999999999858842528765312426368209999969065346586939116946669749226458512785552806517934777188567743791726207691626510",
                          "0.999999999999858842528765312537825937590238753983299572575113109793749355892889486622503220081341007521108099004388772498"
                        ],
                        "21": [
                          "0.999999999999984929962847644447932971517267199662901280584802789038137109310679152793100876966066568459783252980812538987",
                          "0.999999999999984929962847644559390699107550941718494420675154003909687289793976041497516421618871822134582008628416465408"
                        ],
                        "22": [
                          "0.999999999999998460382713163175327000745435229117822474642716259697174087582976087549674368556994629226097687650783168671",
                          "0.999999999999998460382713163286784728335720479243267167905695216120825365294782871271515445239405002014758464483041179742"
                        ],
                        "23": [
                          "0.999999999999999849201507501453464216186168855195291687245770273348260485076496587886618149521141959375044316849313934032",
                          "0.999999999999999849201507501564921943776454260115323232133187216909913210571088790890206175893723325847411045415719487735"
                        ],
                        "24": [
                          "0.999999999999999985815911198197998603755851211705742645871815181450516440017700405548187317762601015555975621945046012130",
                          "0.999999999999999985815911198309456331346136631852505182900266127733604163594298348392646051385779808738112642658848945073"
                        ],
                        "25": [
                          "0.999999999999999998716770229312409540754152792357442412222840326781986197250236854276085185635254972613433106930274313354",
                          "0.999999999999999998716770229423867268344438213942105380821914806877678156665317213578562650695716502525338793640215809983"
                        ],
                        "26": [
                          "0.999999999999999999888176189030771639572042496916571687983348660685239178079494962980284592868179625820095804955866305964",
                          "0.999999999999999999888176189142229367162327918631796902938349201424803971127956172007368924957881876718594001335630968862"
                        ],
                        "27": [
                          "0.999999999999999999990601151292787959820322734442274754881826059943758045756493272884179227180752094435423291968356376835",
                          "0.999999999999999999990601151404245687410608156168916023379071680219377147909147419029842892615110107593107147806050489077"
                        ],
                        "28": [
                          "0.999999999999999999999237097506400955393193832373032834915701401674649900626736929948164119384065235437155105061857051010",
                          "0.999999999999999999999237097617858682983479254100636646353508256047202462948357389728806045749720872949425353263413191723"
                        ],
                        "29": [
                          "0.999999999999999999999940127863523883671985875788286868707019456272043485613433408413488098037556651235687975489432157317",
                          "0.999999999999999999999940127974981611262271297515969038310858219060975906814642351358109359521865690691192911895176877603"
                        ],
                        "3": [
                          "0.786871837041543754532644977519467615688143253193255484266121228885325996259248968256468490339010488163823816025852035588",
                          "0.786871837041543754532644977607170562549587098818218946933982851282086676080249843846913992047558161616534022571134853634"
                        ],
                        "30": [
                          "0.999999999999999999999995452041687713735096406865252631546155047943816566341996270229576882274375353114799806929101716313",
                          "0.999999999999999999999995452153145441325381828592940967457172751321036728109770125715522791256387200809984555957508384461"
                        ],
                        "31": [
                          "0.999999999999999999999999665274181403337639980856342931942940388544387540421914469660599562101752560679043907347727832449",
                          "0.999999999999999999999999665385639130927925402584031737451277648116270116734350172771868636872659246908790349866447212071"
                        ],
                        "32": [
                          "0.999999999999999999999999976107520735089691534953882632733260521207472750065786411204695533519885583235588416619354493312",
                          "0.999999999999999999999999976218978462679976956681571472886375441996526714653822851874363892683888596849840452045599997670"
                        ],
                        "33": [
                          "0.999999999999999999999999998344500547123079411717657534779554101808508986677150641244083647802271068144095254329157580605",
                          "0.999999999999999999999999998455958274713364833445346377411152260917856618414864884471197371653336563052346266725486666089"
                        ],
                        "34": [
                          "0.999999999999999999999999999888542272409714578272311157196306458885620268143867921449248594232111480093992137839294615170",
                          "1"
                        ],
                        "4": [
                          "0.908980919719077613642350868878679143802212913469217252060492713908117585666529710819688973229245898089560416456237085322",
                          "0.908980919719077613642350868979992091537028968361176075355040515188338155570430453797112154611639613192338096877012807594"
                        ],
                        "5": [
                          "0.966636335964147312931317817545418215834262722962861444949412426630999161608519746828646800646323114997941254429912256035",
                          "0.966636335964147312931317817653157305247026273187248450269068187810730171581590191720537866604851269728231095656068149644"
                        ],
                        "6": [
                          "0.989321974558088405341589671211727648518052248681508065520012134535732243486032927439364665459669319479033507863629775531",
                          "0.989321974558088405341589671321995227657430950782427374980958210112340976650270734727256971390184553436288620412220454747"
                        ],
                        "7": [
                          "0.996972920202278940135004850166790717008734171320864239031599542709839989968663900340003909474420827107624983363823390795",
                          "0.996972920202278940135004850277911053163531142860968652723191426227304519573355273719877239173412778931462674037178676015"
                        ],
                        "8": [
                          "0.999230729603674553096537272646747193142648578079777726752920001289383150745734253339322790657740989191206630135827136572",
                          "0.999230729603674553096537272758119179602657087243029832786083681488387477277630067523343435967273191259478555226831915171"
                        ],
                        "9": [
                          "0.999822982120782383675673152456547630618409665327673054838500026282842404588660291923398752418235108615868120351446389407",
                          "0.999822982120782383675673152567985628198134639928007020684040281591605293045867341455850125208035330007501775714365033831"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "1.114577275902854217276888428E-28",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "1.11457727590285421727688842803693541114379731856132078550751405767888519906007862160705384731784283104893631881500358412E-28"
                        ],
                        "precision": 120,
                        "support": [
                          0,
                          34
                        ]
                      }
                    }
                  ],
                  "initial": 0,
                  "qualified": true,
                  "scale": 1,
                  "time": 0.5
                },
                {
                  "companions": [
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.0055832273001337503826506202971196814319572556636839147303746376038714849853797039",
                          "0.0055832273001337503826506203020622325462435053731868272683113250231428175153253654"
                        ],
                        "1": [
                          "0.034548945212708315757585779804035932440163467409117253642274951078466966043360934",
                          "0.034548945212708315757585779834620380910387023747122436933290005899065672684718226"
                        ],
                        "10": [
                          "0.98256358123208410314455752289252846068011794505861779864681540725097857027158217",
                          "0.98256358123208410314455752376234272082306203155596749629802707196442587466519460"
                        ],
                        "11": [
                          "0.99281345363979856790094722860901537177877173531541362900958286201762474747922165",
                          "0.99281345363979856790094722948790332990439107531668549121771555888749964180791874"
                        ],
                        "12": [
                          "0.99724480515093721109266264331571350941023764139875189946000842403425739317899283",
                          "0.99724480515093721109266264419852432078395018983440284780910253344529045639642998"
                        ],
                        "13": [
                          "0.99901325128905615105574704129227689436028367227310308239569729977165795071703574",
                          "0.99901325128905615105574704217665322240753476593656847017540565117857780401068941"
                        ],
                        "14": [
                          "0.99966858542296811648473725189502975396970211593083322406328707863747369748568390",
                          "0.99966858542296811648473725277998621645885902380158531670214951245486030819864360"
                        ],
                        "15": [
                          "0.99989524314428186421155992036086648599907478279846740329346247287207463426147200",
                          "0.99989524314428186421155992124602359720138976131331484802380127008465659415486888"
                        ],
                        "16": [
                          "0.99996873674468260913137638666519378338193749515291418464265123221998789544569804",
                          "0.99996873674468260913137638755041595478277688415436062335505030542246667199235937"
                        ],
                        "17": [
                          "0.99999116521168534972221914796641032559824495361396415769502651833674862542099463",
                          "0.99999116521168534972221914885165235179607128819503845498799138389043065505049027"
                        ],
                        "18": [
                          "0.99999762957970813694597011289916607906579539899973774078393749385859844481503432",
                          "0.99999762957970813694597011378441382784442610419925911582388086927652158821581867"
                        ],
                        "19": [
                          "0.99999939468842776145529324298210661210368136530493127224393413230929565881615035",
                          "0.99999939468842776145529324386735592344453639683642547498870709518940426658239559"
                        ],
                        "2": [
                          "0.10968584803688169822772518205860091572012384492647691799008787963921763072764291",
                          "0.10968584803688169822772518215570029593398954470553665879978770017390233101883027"
                        ],
                        "20": [
                          "0.99999985255659709466876559664473327599057941822268389166388809010139845486548218",
                          "0.99999985255659709466876559752998299265916138644306712942571402513693641215473131"
                        ],
                        "21": [
                          "0.99999996567158308080410436657553084138583251889452658288776317270881016741050760",
                          "0.99999996567158308080410436746078065818943854656053570200430206609351255800343771"
                        ],
                        "22": [
                          "0.99999999234609325882125999206730256261097144999049807741662618552635528178400274",
                          "0.99999999234609325882125999295255240302818353668983238308233253634160215479462321"
                        ],
                        "23": [
                          "0.99999999836292137739794586125502619304469558198779169491809450652543985253721963",
                          "0.99999999836292137739794586214027603878830384124267117998662944790824985500846617"
                        ],
                        "24": [
                          "0.99999999966355612263871951927481720306199726222209467872722531144069892548200837",
                          "0.99999999966355612263871952016006704995699223095505683950745966084950855681028964"
                        ],
                        "25": [
                          "0.99999999993346323630421567054612560399180372884385873245128799526125112760693012",
                          "0.99999999993346323630421567143137545112573392870545966101302855059433430145767691"
                        ],
                        "26": [
                          "0.99999999998731996507113865829486306411506798821018323180474543123000098839667085",
                          "0.99999999998731996507113865918011291129667484898300852710033889873402551524499852"
                        ],
                        "27": [
                          "0.99999999999766841243226177798206526296513311041467203324232137121345168485614683",
                          "0.99999999999766841243226177886731511015590093263261463433940571034583978289181726"
                        ],
                        "28": [
                          "0.99999999999958582756935742336051950316749851452779626426365973817926624835657364",
                          "0.99999999999958582756935742424576935035996372820285800818319740872298242722576961"
                        ],
                        "29": [
                          "0.99999999999992884575206803804797336332482977585947868903195209782472078097334031",
                          "0.99999999999992884575206803893322321051759864632836936748293646197965366285110421"
                        ],
                        "3": [
                          "0.23962230563476576557706584234970699791983594586834974885165593030347496073496570",
                          "0.23962230563476576557706584256183260736700639256085756980318078835471531463782615"
                        ],
                        "30": [
                          "0.99999999999998816489602767114518208115401460783001156355532204854859472156730261",
                          "0.99999999999998816489602767203043192834683599056202811680063543620721799163396934"
                        ],
                        "31": [
                          "0.99999999999999809221941034909661859851358743860574364944667879599227423282001676",
                          "0.99999999999999809221941034998186844570641760949926775217518191508364107873579040"
                        ],
                        "32": [
                          "0.99999999999999970168308426818090712070444012447787441653239777070414783472144156",
                          "0.99999999999999970168308426906615696789727172014886991854403113570950528583636178"
                        ],
                        "33": [
                          "0.99999999999999995470971185912740981935639293072181139083716747644671206345504533",
                          "0.99999999999999995470971186001265966654922475038459030345176610676972484101787795"
                        ],
                        "34": [
                          "0.99999999999999999331851137904285182692967243658847155523804457742205732833239976",
                          "0.99999999999999999331851137992810167412250429042968434315646831225852661769672528"
                        ],
                        "35": [
                          "0.99999999999999999904142567072206717702201189073774630876523107107711291159383108",
                          "0.99999999999999999904142567160731702421484374964516809889035377375156920211660585"
                        ],
                        "36": [
                          "0.99999999999999999986615934823472551692814323718841793706287175672014041585528990",
                          "0.99999999999999999986615934911997536412097509682593508918085752419794418334497095"
                        ],
                        "37": [
                          "0.99999999999999999998180012310040814371636763173301795973990759402465267646237049",
                          "0.99999999999999999998180012398565799090919949147290609013699957809826462276771435"
                        ],
                        "38": [
                          "0.99999999999999999999758809644443984473794334870727250054723541311431529305799195",
                          "0.99999999999999999999758809732968969193077520846113693193461596314213466701444224"
                        ],
                        "39": [
                          "0.99999999999999999999968829698286831851184601462225558252998404129589683703842449",
                          "0.99999999999999999999968829786811816570467787437797921612308270092819277282647241"
                        ],
                        "4": [
                          "0.40814951109393423340609690677164848393890430964738356595939303827636737798019816",
                          "0.40814951109393423340609690713296277626663862168093845772581175532164615237777489"
                        ],
                        "40": [
                          "0.99999999999999999999996069237842430398147681696688993681670480568885080595366956",
                          "0.99999999999999999999996069326367415117430867672285470839209543244878566448201842"
                        ],
                        "41": [
                          "0.99999999999999999999999516028391885037551863120512702116299152246271597465542346",
                          "0.99999999999999999999999516116916869756835049096112230544645425338762915836698481"
                        ],
                        "42": [
                          "0.99999999999999999999999941788131054596965356309030536048945027406525481618869711",
                          "0.99999999999999999999999941876656039316248542284630441381035341211436965540333875"
                        ],
                        "43": [
                          "0.99999999999999999999999993156422814359860328091906995442290663765584143470946550",
                          "0.99999999999999999999999993244947799079143514067506946248153408457402389964138267"
                        ],
                        "44": [
                          "0.99999999999999999999999999213197738688191115810567840963581595414234363226894972",
                          "0.99999999999999999999999999301722723407474301786167797131203416349083190095156266"
                        ],
                        "45": [
                          "0.99999999999999999999999999911475015280716814024400043214228326663391011573684426",
                          "1"
                        ],
                        "5": [
                          "0.58301294514426673246567183237678301445683641990341802952503252941105286928280714",
                          "0.58301294514426673246567183289289513505724140821983546414340902942403104403057741"
                        ],
                        "6": [
                          "0.73421118681967073867644392778805013753923358316977442257919044208722963010800230",
                          "0.73421118681967073867644392843801047847861482978157013899187245565655442529027785"
                        ],
                        "7": [
                          "0.84627043094542964260654105988236153290364944894804400933457622305998267244667713",
                          "0.84627043094542964260654106063152230258190300647046757008088250309344502516346247"
                        ],
                        "8": [
                          "0.91894068688246858936109978001233789941638447625879602456468845290851162089616679",
                          "0.91894068688246858936109978082583000205836574363001752805811612645794097912512095"
                        ],
                        "9": [
                          "0.96083095772708368658484638023262613817149986223050009834108774149414545974980711",
                          "0.96083095772708368658484638108320159667754298402558306047221629972638568449980994"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "8.852498471928318597559995679E-28",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "8.8524984719283185975599956785771673336608988426315485827394093970718291452457568E-28"
                        ],
                        "precision": 80,
                        "support": [
                          0,
                          45
                        ]
                      }
                    },
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.00558322730013375038265062029711968143195725566368391473037463760387148498537970803405997397977645298799587231205285928596",
                          "0.00558322730013375038265062030206223254624350537318682726831132502314281751532536157240521205734424860647040242344955714500"
                        ],
                        "1": [
                          "0.0345489452127083157575857798040359324401634674091172536422749510784669660433609583386176757704305116511902161910522524342",
                          "0.0345489452127083157575857798346203809103870237471224369332900058990656726847182045698444546843537275211867966514024419493"
                        ],
                        "10": [
                          "0.982563581232084103144557522892528460680117945058617798646815407250978570271582742869313148528714276112549480741896283681",
                          "0.982563581232084103144557523762342720823062031555967496298027071964425874665194042743911848720262801748560595764804141013"
                        ],
                        "11": [
                          "0.992813453639798567900947228609015371778771735315413629009582862017624747479222246310248637578123496235036139754991450903",
                          "0.992813453639798567900947229487903329904391075316685491217715558887499641807918170892787088708081578897445790766427978307"
                        ],
                        "12": [
                          "0.997244805150937211092662643315713509410237641398751899460008424034257393178993432533879722465184640692461726960211438100",
                          "0.997244805150937211092662644198524320783950189834402847809102533445290456396429394831273066670024797721405167942542737126"
                        ],
                        "13": [
                          "0.999013251289056151055747041292276894360283672273103082395697299771657950717036344237513513200978104894963282640711702395",
                          "0.999013251289056151055747042176653222407534765936568470175405651178577804010688813593662424064212084116903528367135048028"
                        ],
                        "14": [
                          "0.999668585422968116484737251895029753969702115930833224063287078637473697485684523320671665167614791668130780643277198568",
                          "0.999668585422968116484737252779986216458859023801585316702149512454860308198643006211479795039638762055626212561057914435"
                        ],
                        "15": [
                          "0.999895243144281864211559920360866485999074782798467403293462472872074634261472643437691376194139330402256422715005954316",
                          "0.999895243144281864211559921246023597201389761313314848023801270084656594154868287143047139907563643979873582235911159913"
                        ],
                        "16": [
                          "0.999968736744682609131376386665193783381937495152914184642651232219987895445698693112564225973367741998199769541604696507",
                          "0.999968736744682609131376387550415954782776884154360623355050305422466671992358767673057318650878347873770084695830818003"
                        ],
                        "17": [
                          "0.999991165211685349722219147966410325598244953613964157695026518336748625420995291056340418815914563481383464864147264154",
                          "0.999991165211685349722219148851652351796071288195038454987991383890430655050489654428972479174413945352493504778709608116"
                        ],
                        "18": [
                          "0.999997629579708136945970112899166079065795398999737740783937493858598444815034986696815241895097794847514012008622992174",
                          "0.999997629579708136945970113784413827844426104199259115823880869276521588215818048758867573006547998555759329841891543081"
                        ],
                        "19": [
                          "0.999999394688427761455293242982106612103681365304931272243934132309295658816151025399565045456104469119516269069203506139",
                          "0.999999394688427761455293243867355923444536396836425474988707095189404266582394962517993354516464727422052173135770523295"
                        ],
                        "2": [
                          "0.109685848036881698227725182058600915720123844926476917990087879639217630727642979017374562636556273554415591290916833898",
                          "0.109685848036881698227725182155700295933989544705536658799787700173902331018830207453908724755522208999589585448859446226"
                        ],
                        "20": [
                          "0.999999852556597094668765596644733275990579418222683891663888090101398454865482875256561002210438405721575911954734761935",
                          "0.999999852556597094668765597529982992659161386443067129425714025136936412154730680039656202550989160568483037204793400740"
                        ],
                        "21": [
                          "0.999999965671583080804104366575530841385832518894526582887763172708810167410508292404729916884573053940774890742634063842",
                          "0.999999965671583080804104367460780658189438546560535702004302066093512558003437067452473351808749083634142263147637696194"
                        ],
                        "22": [
                          "0.999999992346093258821259992067302562610971449990498077416626185526355281784003453015197440711697199885434319122735316617",
                          "0.999999992346093258821259992952552403028183536689832383082332536341602154794622562935390548954234722087936123288134246243"
                        ],
                        "23": [
                          "0.999999998362921377397945861255026193044695581987791694918094506525439852537220338645494175843957306137565322770620037419",
                          "0.999999998362921377397945862140276038788303841242671179986629447908249855008465506929761340066811273106785461592871923105"
                        ],
                        "24": [
                          "0.999999999663556122638719519274817203061997262222094678727225311440698925482009090515311521354288839737359780328720205976",
                          "0.999999999663556122638719520160067049956992230955056839507459660849508556810288968252391241554296995399183330452007587250"
                        ],
                        "25": [
                          "0.999999999933463236304215670546125603991803728843858732451287995261251127606930851936282440112486205398887039634445593577",
                          "0.999999999933463236304215671431375451125733928705459661013028550594334301457676234370696748662013018913286587453828123970"
                        ],
                        "26": [
                          "0.999999999987319965071138658294863064115067988210183231804745431230000988396671586455299021778790379324308844307168797184",
                          "0.999999999987319965071138659180112911296674848983008527100338898734025515244997827366251008844025630239068126869278153952"
                        ],
                        "27": [
                          "0.999999999997668412432261777982065262965133110414672033242321371213451684856147565723795953215028157638176666278058290062",
                          "0.999999999997668412432261778867315110155900932632614634339405710345839782891816552794475256263899805198961242274350701479"
                        ],
                        "28": [
                          "0.999999999999585827569357423360519503167498514527796264263659738179266248356574386174290600815485389006864922807592080467",
                          "0.999999999999585827569357424245769350359963728202858008183197408722982427225768892987240852225220705114233317371636885541"
                        ],
                        "29": [
                          "0.999999999999928845752068038047973363324829775859478689031952097824720780973341061174118599199029453490649319691063324419",
                          "0.999999999999928845752068038933223210517598646328369367482936461979653662851103479521984002890911255291489079147437544439"
                        ],
                        "3": [
                          "0.239622305634765765577065842349706997919835945868349748851655930303474960734965849839214617005407972166605840444669439557",
                          "0.239622305634765765577065842561832607367006392560857569803180788354715314637826005108502395022976637912655897979200969106"
                        ],
                        "30": [
                          "0.999999999999988164896027671145182081154014607830011563555322048548594721567303360982545132672774390872618356744649851220",
                          "0.999999999999988164896027672030431928346835990562028116800635436207217991633968589965006171252860929782834830107200702350"
                        ],
                        "31": [
                          "0.999999999999998092219410349096618598513587438605743649446678795992274232820017520819659839516470765491665411489956973482",
                          "0.999999999999998092219410349981868445706417609499267752175181915083641078735789648147468616460554390399576134804667420190"
                        ],
                        "32": [
                          "0.999999999999999701683084268180907120704440124477874416532397770704147834721442320094701285303538554534990319122534184610",
                          "0.999999999999999701683084269066156967897271720148869918544031135709505285836361011307764876407854483232855846079066989446"
                        ],
                        "33": [
                          "0.999999999999999954709711859127409819356392930721811390837167476446712063455046113057834142599517987696207787306419661560",
                          "0.999999999999999954709711860012659666549224750384590303451766106769724841017877178036279853269366905824266755054165805107"
                        ],
                        "34": [
                          "0.999999999999999993318511379042851826929672436588471555238044577422057328332400559582607095948251096789273039071238632653",
                          "0.999999999999999993318511379928101674122504290429684343156468312258526617696724506490955142529659745087247993652830314387"
                        ],
                        "35": [
                          "0.999999999999999999041425670722067177022011890737746308765231071077112911593831881711750152306700585537386159754680885246",
                          "0.999999999999999999041425671607317024214843749645168098890353773751569202116605062156850836550187956473042881060665744670"
                        ],
                        "36": [
                          "0.999999999999999999866159348234725516928143237188417937062871756720140415855290707181557247263934483237936606060009597128",
                          "0.999999999999999999866159349119975364120975096825935089180857524197944183344970158060152223038366471623426143956100039289"
                        ],
                        "37": [
                          "0.999999999999999999981800123100408143716367631733017959739907594024652676462371312879832072572672184195000660539241027881",
                          "0.999999999999999999981800123985657990909199491472906090136999578098264622767713547370250699508372849926209961659890927858"
                        ],
                        "38": [
                          "0.999999999999999999997588096444439844737943348707272500547235413114315293057992772246847185080619206598837672460605507644",
                          "0.999999999999999999997588097329689691930775208461136931934615963142134667014441421785083828869810272973629513059098313239"
                        ],
                        "39": [
                          "0.999999999999999999999688296982868318511846014622255582529984041295896837038425319503311760232595870799394637847485662640",
                          "0.999999999999999999999688297868118165704677874377979216123082700928192772826471582775095584866201437089525400539062190761"
                        ],
                        "4": [
                          "0.408149511093934233406096906771648483938904309647383565959393038276367377980198404349140306481795703179422869347668743848",
                          "0.408149511093934233406096907132962776266638621680938457725811755321646152377774657077219592193728115288156598889714683923"
                        ],
                        "40": [
                          "0.999999999999999999999960692378424303981476816966889936816704805688850805953670396913610143056646203029481767488841284704",
                          "0.999999999999999999999960693263674151174308676722854708392095432448785664482017583438570493404711123456251682508348902475"
                        ],
                        "41": [
                          "0.999999999999999999999995160283918850375518631205127021162991522462715974655424299756007827834873329049117834879907257531",
                          "0.999999999999999999999995161169168697568350490961122305446454253387629158366983965375758561159577289915063305375124994690"
                        ],
                        "42": [
                          "0.999999999999999999999999417881310545969653563090305360489450274065254816188697967853734921403514385943258115707754758401",
                          "0.999999999999999999999999418766560393162485422846304413810353412114369655403337898893111455198284650212202441315055484027"
                        ],
                        "43": [
                          "0.999999999999999999999999931564228143598603280919069954422906637655841434709466362461943207425586084764396871053268722543",
                          "0.999999999999999999999999932449477990791435140675069462481534084574023899641381811041476473978061337626438412002245466135"
                        ],
                        "44": [
                          "0.999999999999999999999999992131977386881911158105678409635815954142343632268950586578060165010252527136798240897361015778",
                          "0.999999999999999999999999993017227234074743017861677971312034163490831900951561783712659625786509782285635441016698359228"
                        ],
                        "45": [
                          "0.999999999999999999999999999114750152807168140244000432142283266633910115736845141726059060292817085475427334343033045470",
                          "1"
                        ],
                        "5": [
                          "0.583012945144266732465671832376783014456836419903418029525032529411052869282807467176187181438625210921838301156277530952",
                          "0.583012945144266732465671832892895135057241408219835464143409029424031044030577105276548993837353255256261093813039057422"
                        ],
                        "6": [
                          "0.734211186819670738676443927788050137539233583169774422579190442087229630108002700545605766914708768724373894553168130694",
                          "0.734211186819670738676443928438010478478614829781570138991872455656554425290277467759436195662405961584114585702228131430"
                        ],
                        "7": [
                          "0.846270430945429642606541059882361532903649448948044009334576223059982672446677598187215640295275625702963731948434540490",
                          "0.846270430945429642606541060631522302581903006470467570080882503093445025163462014882015360013032880328633243195806267487"
                        ],
                        "8": [
                          "0.918940686882468589361099780012337899416384476258796024564688452908511620896167308334660305255303088544896595783188076624",
                          "0.918940686882468589361099780825830002058365743630017528058116126457940979125120441501762676236751819749665097640287488758"
                        ],
                        "9": [
                          "0.960830957727083686584846380232626138171499862230500098341087741494145459749807657326432560332841974908823869967602118650",
                          "0.960830957727083686584846381083201596677542984025583060472216299726385684499809411194826495321603133394205529354171618774"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "8.852498471928318597559995679E-28",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "8.85249847192831859755999567857716733366089884263154858273940939707182914524572665656966954441870200748803573720162271159E-28"
                        ],
                        "precision": 120,
                        "support": [
                          0,
                          45
                        ]
                      }
                    }
                  ],
                  "initial": 0,
                  "qualified": true,
                  "scale": 1,
                  "time": 2.0
                },
                {
                  "companions": [
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.0027666829518128707919862007004332857896964109454088726261719267924851601475687583",
                          "0.0027666829518128707919862007004333001261949072349787131539397936447441493651031901"
                        ],
                        "1": [
                          "0.019062739267499965401030554311733945641472575712671894902371305511278605452196028",
                          "0.019062739267499965401030554311734044421469273418138716055609231746417497359823627"
                        ],
                        "10": [
                          "0.96175332780821230263852324331266562150123569677162290937217105372225786704966520",
                          "0.96175332780821230263852324331267060514966165364345820265818147420528892482585230"
                        ],
                        "11": [
                          "0.98227241453590717471037219681860206570771568269233371802683950916910658094885477",
                          "0.98227241453590717471037219681860715568269265404759759849564348369938284634211853"
                        ],
                        "12": [
                          "0.99234404780833907195897772037353743380877038329282249110371714054637454857407381",
                          "0.99234404780833907195897772037354257597330350555687496800551104791750582841924554"
                        ],
                        "13": [
                          "0.99690735467344412172744841411716077674501114789923090055384632894676363191198727",
                          "0.99690735467344412172744841411716594255585400247963450721470341146655374788215778"
                        ],
                        "14": [
                          "0.99882723766676925203834194335459678887738971762193971667748968274051956793462456",
                          "0.99882723766676925203834194335460196463675219886295085650861791665668054879196666"
                        ],
                        "15": [
                          "0.99958112531065355810613542995670079192274137817230306821786195181726749148295463",
                          "0.99958112531065355810613542995670597158862631289379711252757850532978433843607505"
                        ],
                        "16": [
                          "0.99985865520191714903866799113958398056089130083233256789228328200505966081665874",
                          "0.99985865520191714903866799113958916166489073514575255309274561750708743504989029"
                        ],
                        "17": [
                          "0.99995481287979751751090789473508707498758595711675622110689415686918358909665482",
                          "0.99995481287979751751090789473509225658985874921961652395602968195255279248717270"
                        ],
                        "18": [
                          "0.99998627837598949498456315734073431708435184458615871507888232945984799468164379",
                          "0.99998627837598949498456315734073949884967369098911631271829064194093151031049966"
                        ],
                        "19": [
                          "0.99999603285562936983944039715327954888732142899052984179389997540957530966580256",
                          "0.99999603285562936983944039715328473070318939329887283998690364882666017693004298"
                        ],
                        "2": [
                          "0.067055490166195446834543281686913077776688601205940667815500505866006619154378887",
                          "0.067055490166195446834543281686913425247270044483274995709633511234191149935968172"
                        ],
                        "20": [
                          "0.99999890560166334285860131809711629346491495816644543389248661201493848877611300",
                          "0.99999890560166334285860131809712147529566902251356932627835980286025335846626563"
                        ],
                        "21": [
                          "0.99999971135305048449461517735753800431151383388835607286368273507499689396993396",
                          "0.99999971135305048449461517735754318614644317012291111138035032452538232204321205"
                        ],
                        "22": [
                          "0.99999992707856022103638481275838214266812991713847198199148757054955246727382039",
                          "0.99999992707856022103638481275838732450417710767719393150905283541477241743420546"
                        ],
                        "23": [
                          "0.99999998232404523002399206842695121090607773884170406528428138885681794105546273",
                          "0.99999998232404523002399206842695639274241120244696555549020980982579983659203862"
                        ],
                        "24": [
                          "0.99999999588245239385649523350097166179535174428886843523431852419436513218402067",
                          "0.99999999588245239385649523350097684363175546534223723341257135467187979503231351"
                        ],
                        "25": [
                          "0.99999999907687069969169214573253563801188857444263240249073065376096628697736845",
                          "0.99999999907687069969169214573254081984830884844913524799829443419623656755292926"
                        ],
                        "26": [
                          "0.99999999980054235208075924343485603295374923664305015840905173760508764848595938",
                          "0.99999999980054235208075924343486121479017326059768113514224260940765549807367861"
                        ],
                        "27": [
                          "0.99999999995841282846518043827825515939716773880827438662278887037982699721052354",
                          "0.99999999995841282846518043827826034123359258082189033333140334453166974939140882"
                        ],
                        "28": [
                          "0.99999999999162260941113151663047643554840343524161690105646186244257844972286361",
                          "0.99999999999162260941113151663048161738482844934288542167527592992654060940750813"
                        ],
                        "29": [
                          "0.99999999999836775201607725595227200541230246199270972328491502099450908103793472",
                          "0.99999999999836775201607725595227718724872751104620388641886976795337172331862489"
                        ],
                        "3": [
                          "0.16128295617411145122123940088939326881970830002010036063080803078022876921306186",
                          "0.16128295617411145122123940088939410456160534398509088428941608543034894170372738"
                        ],
                        "30": [
                          "0.99999999999969207221782536342562490764760004249024791001140372203738452138651301",
                          "0.99999999999969207221782536342563008948402509840615273300321413848200694988672970"
                        ],
                        "31": [
                          "0.99999999999994369759159823443350984834320675513687659663967169918658150228425314",
                          "0.99999999999994369759159823443351503017963181235666294691645614291370077117096289"
                        ],
                        "32": [
                          "0.99999999999999001322177791024688160310217851917406504217472494409823686581457267",
                          "0.99999999999999001322177791024688678493860357663385141196604649528929163168154779"
                        ],
                        "33": [
                          "0.99999999999999828000901834674008054145990006151212627413575209618171918931813928",
                          "0.99999999999999828000901834674008572329632511901474978316776813636410677177481314"
                        ],
                        "34": [
                          "0.99999999999999971213415080038650037532697560588631489354117184453553471382011490",
                          "0.99999999999999971213415080038650555716340066339635944074977650307671631401287827"
                        ],
                        "35": [
                          "0.99999999999999995314469577481132744257900080376636670542274606717804552576017344",
                          "0.99999999999999995314469577481133262441542586127766012985212216186823546631988766"
                        ],
                        "36": [
                          "0.99999999999999999257740958552736636699365504017623211099847973456895702335628496",
                          "0.99999999999999999257740958552737154883008009768772986930061906602092582900373243"
                        ],
                        "37": [
                          "0.99999999999999999885478447160674412634895341757061301810134330470974838379074100",
                          "0.99999999999999999885478447160674930818537847508214330473332106352830508485337601"
                        ],
                        "38": [
                          "0.99999999999999999982779511705359765476056946189665458888985202856260631684094984",
                          "0.99999999999999999982779511705360283659699451940818991750383433260651515997612773"
                        ],
                        "39": [
                          "0.99999999999999999997474732225820608438332873947384234816474542498899705347087470",
                          "0.99999999999999999997474732225821126621975379698537843826101740079889145024262394"
                        ],
                        "4": [
                          "0.30003540082478326114960475969075214044161084525718415111292174619772512804899172",
                          "0.30003540082478326114960475969075369517597964584962632852446914540534017210577071"
                        ],
                        "40": [
                          "0.99999999999999999999638642451023273309220400340858758379450952117460303902492474",
                          "0.99999999999999999999638642451023791492862906092012378602106975208021379908204160"
                        ],
                        "41": [
                          "0.99999999999999999999949512230574036246428061110702715416212237894204350930051858",
                          "0.99999999999999999999949512230574554430070566861856337249744608110507550085040828"
                        ],
                        "42": [
                          "0.99999999999999999999993108802135049212416462882196965861283037948051321637353362",
                          "0.99999999999999999999993108802135567396058968633350587920725710686837923652769263"
                        ],
                        "43": [
                          "0.99999999999999999999999080626204748923249043154115859104042538735006251748903587",
                          "0.99999999999999999999999080626205267106891548905269481194430226962198002944840704"
                        ],
                        "44": [
                          "0.99999999999999999999999880050699730565065973588481810572646088310270343475294489",
                          "0.99999999999999999999999880050700248748708479339635432667176263504641172075303967"
                        ],
                        "45": [
                          "0.99999999999999999999999984688369678931649375141191527265215142687818056831910956",
                          "0.99999999999999999999999984688370197115291880892345149360287533171760477136188713"
                        ],
                        "46": [
                          "0.99999999999999999999999998086782396944747010697740367388509302777927696261603376",
                          "0.99999999999999999999999998086782915128389516448893989483651121644930270652134478"
                        ],
                        "47": [
                          "0.99999999999999999999999999765890341070842285058345771844460459479574020453167176",
                          "0.99999999999999999999999999765890859254484790809499393939610979209283070877061329"
                        ],
                        "48": [
                          "0.99999999999999999999999999971934592241626893135137085756141444608766073643391621",
                          "0.99999999999999999999999999971935110425269398886290707851293032026081014537785152"
                        ],
                        "49": [
                          "0.99999999999999999999999999996702398658513530565845418773305386436303767249984419",
                          "0.99999999999999999999999999996702916842156036316999040868457102196340167940725482"
                        ],
                        "5": [
                          "0.46348872680020849527826274611762154691063374345954213686159546961166459354739739",
                          "0.46348872680020849527826274611762394863340088030956926357689715728182587343913350"
                        ],
                        "50": [
                          "0.99999999999999999999999999999620098844732194792914018070591819852242433469199735",
                          "0.99999999999999999999999999999620617028374700544067640165743550731323936504899526"
                        ],
                        "51": [
                          "0.99999999999999999999999999999957070685111287816549334312178457707023186052577802",
                          "0.99999999999999999999999999999957588868753793567702956407330190332237645783327401"
                        ],
                        "52": [
                          "0.99999999999999999999999999999995239914246099822015262102440574632514219177577741",
                          "0.99999999999999999999999999999995758097888605573168884197592307455515380755462599"
                        ],
                        "53": [
                          "0.99999999999999999999999999999999481816357494248846377904848267155017995549763225",
                          "1"
                        ],
                        "6": [
                          "0.62394830068190528624550355435861464555503538025283630348428764882544799595249279",
                          "0.62394830068190528624550355435861787875306720648621226515464227995248180176142297"
                        ],
                        "7": [
                          "0.75896600434211054612044133093687925371848568036096289829232647948889239552960575",
                          "0.75896600434211054612044133093688318655617236066685301102978945299514609550951235"
                        ],
                        "8": [
                          "0.85837458045939465897677620941239937151411399590923598651543532342673036954540858",
                          "0.85837458045939465897677620941240381947078136386015409806216478667406032920926982"
                        ],
                        "9": [
                          "0.92343314348251245370500749787468416290165915857266325380206699117620393082282730",
                          "0.92343314348251245370500749787468894798115816161510505755775893189459163628252699"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "5.181836425057511536220951517E-33",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "5.1818364250575115362209515173284498200445023668423660718842788559220848223505359E-33"
                        ],
                        "precision": 80,
                        "support": [
                          0,
                          53
                        ]
                      }
                    },
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.00276668295181287079198620070043328578969641094540887262617192679248516014756876011520788787184364309487142285952631666631",
                          "0.00276668295181287079198620070043330012619490723497871315393979364474414936510318842682263154857417102204826030873741515319"
                        ],
                        "1": [
                          "0.0190627392674999654010305543117339456414725757126718949023713055112786054521960402459519992689793107016276106297218664319",
                          "0.0190627392674999654010305543117340444214692734181387160556092317464174973598236152182374050787834935808232336409604552372"
                        ],
                        "10": [
                          "0.961753327808212302638523243312665621501235696771622909372171053722257867049665755620582744992971094913959070258203951012",
                          "0.961753327808212302638523243312670605149661653643458202658181474205288924825851774323386251672752743084505544195894275920"
                        ],
                        "11": [
                          "0.982272414535907174710372196818602065707715682692333718026839509169106580948855337793505822939927974727144956522919759495",
                          "0.982272414535907174710372196818607155682692654047597598495643483699382846342117988298950237491765722912252469125658426773"
                        ],
                        "12": [
                          "0.992344047808339071958977720373537433808770383292822491103717140546374548574074387902944182482759332101446281466184528865",
                          "0.992344047808339071958977720373542575973303505556874968005511047917505828419244987363421371473843692706758088224311896171"
                        ],
                        "13": [
                          "0.996907354673444121727448414117160776745011147899230900553846328946763631911987863327876041616159520637427260047393704774",
                          "0.996907354673444121727448414117165942555854002479634507214703411466553747882157223014120287042763159009922284341401744716"
                        ],
                        "14": [
                          "0.998827237666769252038341943354596788877389717621939716677489682740519567934625168626076523871929633737429265070420873651",
                          "0.998827237666769252038341943354601964636752198862950856508617916656680548791966095634854160240265858959052488684076616584"
                        ],
                        "15": [
                          "0.999581125310653558106135429956700791922741378172303068217861951817267491482955250882501226228553649888316279224758364625",
                          "0.999581125310653558106135429956705971588626312893797112527578505329784338436074469822740876009966194408907653647653090758"
                        ],
                        "16": [
                          "0.999858655201917149038667991139583980560891300832332567892283282005059660816659361703348541863563163182210486590274931874",
                          "0.999858655201917149038667991139589161664890735145752553092745617507087435049889703900783091308008320442950544816818496144"
                        ],
                        "17": [
                          "0.999954812879797517510907894735087074987585957116756221106894156869183589096655457771321660207915033013487618863975051709",
                          "0.999954812879797517510907894735092256589858749219616523956029681952552792487172107575212926405063927875979054614077276192"
                        ],
                        "18": [
                          "0.999986278375989494984563157340734317084351844586158715078882329459847994681644425864531632311816312640020443828208784986",
                          "0.999986278375989494984563157340739498849673690989116312718290641940931510310499056114119856786638714594128117345868713400"
                        ],
                        "19": [
                          "0.999996032855629369839440397153279548887321428990529841793899975409575309665803197889305871249665805648681020086201973110",
                          "0.999996032855629369839440397153284730703189393298872839986903648826660176930042363356625267043763906636190850835356509289"
                        ],
                        "2": [
                          "0.0670554901661954468345432816869130777766886012059406678155005058660066191543789246850767186822892990952292069688616901125",
                          "0.0670554901661954468345432816869134252472700444832749957096335112341911499359681351592843040651741020481107233980786055549"
                        ],
                        "20": [
                          "0.999998905601663342858601318097116293464914958166445433892486612014938488776113640473610585136687420912088620997297302976",
                          "0.999998905601663342858601318097121475295669022513569326278359802860253358466265001586435862971432531365179485112984567059"
                        ],
                        "21": [
                          "0.999999711353050484494615177357538004311513833888356072863682735074996893969934615019908930065927145522036509121029600517",
                          "0.999999711353050484494615177357543186146443170122911111380350324525382322043211420444301528236853381628303405990908109954"
                        ],
                        "22": [
                          "0.999999927078560221036384812758382142668129917138471981991487570549552467273821052437570689900039538727693278648841653825",
                          "0.999999927078560221036384812758387324504177107677193931509052835414772417434204810910737842347448937840448698756962120672"
                        ],
                        "23": [
                          "0.999999982324045230023992068426951210906077738841704065284281388856817941055463396925011155555325776791672087778568559798",
                          "0.999999982324045230023992068426956392742411202446965555490209809825799836592037960182435558696405965771439664256008954086"
                        ],
                        "24": [
                          "0.999999995882452393856495233500971661795351744288868435234318524194365132184021333132218270378733079239946669130706213497",
                          "0.999999995882452393856495233500976843631755465342237233412571354671879795032312839226758228431189651935458390441923752460"
                        ],
                        "25": [
                          "0.999999999076870699691692145732535638011888574442632402490730653760966286977369122851368584946899553677754061795831057118",
                          "0.999999999076870699691692145732540819848308848449135247998294434196236567552928573445629580814497310621429599175088652266"
                        ],
                        "26": [
                          "0.999999999800542352080759243434856032953749236643050158409051737605087648485960064240335363620319132929247180424310147126",
                          "0.999999999800542352080759243434861214790173260597681135142242609407655498073677925227103431070825159825621778427533278713"
                        ],
                        "27": [
                          "0.999999999958412828465180438278255159397167738808274386622788870379826997210524230836263098844603145650463472063512502251",
                          "0.999999999958412828465180438278260341233592580821890333331403344531669749391408127593299889388668499796900932184536319088"
                        ],
                        "28": [
                          "0.999999999991622609411131516630476435548403435241616901056461862442578449722864309970723817223699293684503757131473173505",
                          "0.999999999991622609411131516630481617384828449342885421675275929926540609407507423792856284371924142081113780846106422910"
                        ],
                        "29": [
                          "0.999999999998367752016077255952272005412302461992709723284915020994509081037935422379590021331693288818779352850296650217",
                          "0.999999999998367752016077255952277187248727511046203886418869767953371723318624175254248785357400833451373397089783722802"
                        ],
                        "3": [
                          "0.161282956174111451221239400889393268819708300020100360630808030780228769213061953233868962207991839279451260725396440795",
                          "0.161282956174111451221239400889394104561605343985090884289416085430348941703727293834195861037403258108244424380614923276"
                        ],
                        "30": [
                          "0.999999999999692072217825363425624907647600042490247910011403722037384521386513722473681118360335641837555883699815889469",
                          "0.999999999999692072217825363425630089484025098406152733003214138482006949886728979422482709683439118074518788075869107612"
                        ],
                        "31": [
                          "0.999999999999943697591598234433509848343206755136876596639671699186581502284253860047511191377184066175416748143438041588",
                          "0.999999999999943697591598234433515030179631812356662946916456142913700771170962162350863880348820151502111632813564863839"
                        ],
                        "32": [
                          "0.999999999999990013221777910246881603102178519174065042174724944098236865814573396367286098293849531463841988270421951808",
                          "0.999999999999990013221777910246886784938603576633851411966046495289291631681547045853859857955121686845731304994617165724"
                        ],
                        "33": [
                          "0.999999999999998280009018346740080541459900061512126274135752096181719189318140019888043327607686994682881964381172694353",
                          "0.999999999999998280009018346740085723296325119014749783167768136364106771774812396112837733574811646366140157367813161987"
                        ],
                        "34": [
                          "0.999999999999999712134150800386500375326975605886314893541171844535534713820115642173969960666774853179814525672404828816",
                          "0.999999999999999712134150800386505557163400663396359440749776503076716314012877508638802063386084938057681615181069393947"
                        ],
                        "35": [
                          "0.999999999999999953144695774811327442579000803766366705422746067178045525760174202385067072369009787564012767649006729750",
                          "0.999999999999999953144695774811332624415425861277660129852122161868235466319886895807773233355883741666154905782377271904"
                        ],
                        "36": [
                          "0.999999999999999992577409585527366366993655040176232110998479734568957023356285725012693050171671201689556365672206932049",
                          "0.999999999999999992577409585527371548830080097687729869300619066020925829003731663798089497001793173527686526913881511473"
                        ],
                        "37": [
                          "0.999999999999999998854784471606744126348953417570613018101343304709748383790741778118020257964229228669157455533058185395",
                          "0.999999999999999998854784471606749308185378475082143304733321063528305084853375226176477391879881777821460991091171693217"
                        ],
                        "38": [
                          "0.999999999999999999827795117053597654760569461896654588889852028562606316840950617856394778188555273315444528074751446651",
                          "0.999999999999999999827795117053602836596994519408189917503834332606515159976126943226046543408360059535004698539657344158"
                        ],
                        "39": [
                          "0.999999999999999999974747322258206084383328739473842348164745424988997053470875485917417448008927907403485598230502779316",
                          "0.999999999999999999974747322258211266219753796985378438261017400798891450242623148321035047115829167342877217473655767096"
                        ],
                        "4": [
                          "0.300035400824783261149604759690752140441610845257184151112921746197725128048991882646161952874405242228610045558532130181",
                          "0.300035400824783261149604759690753695175979645849626328524469145405340172105770552980328268943841297930571132572213109038"
                        ],
                        "40": [
                          "0.999999999999999999996386424510232733092204003408587583794509521174603039024925537056825419153939486986180156867680473904",
                          "0.999999999999999999996386424510237914928629060920123786021069752080213799082040794403305999139702842261757485195539230856"
                        ],
                        "41": [
                          "0.999999999999999999999495122305740362464280611107027154162122378942043509300519386771304046694990309305433180446572123751",
                          "0.999999999999999999999495122305745544300705668618563372497446081105075500850407466067308436653008831622452934201654852028"
                        ],
                        "42": [
                          "0.999999999999999999999931088021350492124164628821969658612830379480513216373534443830770891519756098858990342786453142213",
                          "0.999999999999999999999931088021355673960589686333505879207257106868379236527691814027452361576794041992038224480225678513"
                        ],
                        "43": [
                          "0.999999999999999999999990806262047489232490431541158591040425387350062517489036704623857337928106240637597494912105735440",
                          "0.999999999999999999999990806262052671068915489052694811944302269621980029448406222659359318333750025213014035961141239028"
                        ],
                        "44": [
                          "0.999999999999999999999998800506997305650659735884818105726460883102703434752945724501642035833171601438066765254919205399",
                          "0.999999999999999999999998800507002487487084793396354326671762635046411720753038833101227464453388271103469541991977306916"
                        ],
                        "45": [
                          "0.999999999999999999999999846883696789316493751411915272652151426878180568319110400961327862976845380978526165923887343137",
                          "0.999999999999999999999999846883701971152918808923451493602875331717604771361886286437060414874898104154556085039382476643"
                        ],
                        "46": [
                          "0.999999999999999999999999980867823969447470106977403673885093027779276962616034600402830455770370945534727518266519996473",
                          "0.999999999999999999999999980867829151283895164488939894836511216449302706521343921555163201325118490718758872223397206047"
                        ],
                        "47": [
                          "0.999999999999999999999999997658903410708422850583457718444604594795740204531672608719240522221662350196507782421024809591",
                          "0.999999999999999999999999997658908592544847908094993939396109792092830708770612426361921122622661944939684497440409882350"
                        ],
                        "48": [
                          "0.999999999999999999999999999719345922416268931351370857561414446087660736433917067132412197184952356983931219510737009840",
                          "0.999999999999999999999999999719351104252693988862907078512930320260810145377850644713478995652463676150942549816088527229"
                        ],
                        "49": [
                          "0.999999999999999999999999999967023986585135305658454187733053864363037672499845056274712920657311605924843178223812111399",
                          "0.999999999999999999999999999967029168421560363169990408684571021963401679407253934567228165069596196981138796252009450753"
                        ],
                        "5": [
                          "0.463488726800208495278262746117621546910633743459542136861595469611664593547397626112242730206686296181264129959788462710",
                          "0.463488726800208495278262746117623948633400880309569263576897157281825873439133260850700575392768142597222227216027660786"
                        ],
                        "50": [
                          "0.999999999999999999999999999996200988447321947929140180705918198522424334691998229002131103869929052910264536421309995199",
                          "0.999999999999999999999999999996206170283747005440676401657435507313239365048994373395951420580264206106698201286657809239"
                        ],
                        "51": [
                          "0.999999999999999999999999999999570706851112878165493343121784577070231860525778908466082453984681312644191627638876531420",
                          "0.999999999999999999999999999999575888687537935677029564073301903322376457833273118262607956221226638344971287811031028863"
                        ],
                        "52": [
                          "0.999999999999999999999999999999952399142460998220152621024405746325142191775778314063908736521949706158735731889595984486",
                          "0.999999999999999999999999999999957580978886055731688841975923074555153807554625088405996824740281996438696247213461901800"
                        ],
                        "53": [
                          "0.999999999999999999999999999999994818163574942488463779048482671550179955497633157633928115721144077915177649479949014077",
                          "1"
                        ],
                        "6": [
                          "0.623948300681905286245503554358614645555035380252836303484287648825447995952493112932323554964062138107788260227577977999",
                          "0.623948300681905286245503554358617878753067206486212265154642279952481801761422656763737473679073113963063141850722931672"
                        ],
                        "7": [
                          "0.758966004342110546120441330936879253718485680360962898292326479488892395529606154698772796292800735344820669092795758331",
                          "0.758966004342110546120441330936883186556172360666853011029789452995146095509511967336447509521202862598206413583843418657"
                        ],
                        "8": [
                          "0.858374580459394658976776209412399371514113995909235986515435323426730369545409049251970145333431214993847113323471339620",
                          "0.858374580459394658976776209412403819470781363860154098062164786674060329209269377838310442228634577212993113057415291084"
                        ],
                        "9": [
                          "0.923433143482512453705007497874684162901659158572663253802066991176203930822827817261160452762700717987161431262526597349",
                          "0.923433143482512453705007497874688947981158161615105057557758931894591636282526505682761113317334964651581722773004006061"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "5.181836425057511536220951517E-33",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "5.18183642505751153622095151732844982004450236684236607188427885592208482235052005098582593680945346296783186868187073352E-33"
                        ],
                        "precision": 120,
                        "support": [
                          0,
                          53
                        ]
                      }
                    }
                  ],
                  "initial": 0,
                  "qualified": true,
                  "scale": 1,
                  "time": 4.0
                },
                {
                  "companions": [
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.00088974407785601387791615661522745481530941064033401532235987210992101197441342556",
                          "0.00088974407785601387791615661532662366836415593867395640299425420713567925943147843"
                        ],
                        "1": [
                          "0.0098479423248236251846296091896013808126382079937202709665763627573089772213086847",
                          "0.0098479423248236251846296091906990100856032417210575126410736948573704574584649479"
                        ],
                        "10": [
                          "0.99318700179676994931537106265112293586585025475263450153531273634807412208343837",
                          "0.99318700179676994931537106276182130215832695745529617234925357284092147629315996"
                        ],
                        "11": [
                          "0.99800934762217296682490726800409737354405908033672319881432731453290761544918444",
                          "0.99800934762217296682490726811533322754388970266920375583974951637618005530858841"
                        ],
                        "12": [
                          "0.99947668197421192836117645142060167150468086597169182995840588395713171425789317",
                          "0.99947668197421192836117645153200107125700491484925422168307677867769244225690384"
                        ],
                        "13": [
                          "0.99987516655117610645062314631548646605800984113631029399075547039649959684834482",
                          "0.99987516655117610645062314642693027999576209350071089656221187861223361923707630"
                        ],
                        "14": [
                          "0.99997277765675212351842412744486743455180666809899813929368522182379294917650330",
                          "0.99997277765675212351842412755632212800157399876410928930502502701889318196800160"
                        ],
                        "15": [
                          "0.99999453752803778393096310644929804894758410745475468782660598674455606291581488",
                          "0.99999453752803778393096310656075516770315759493193991102011464591385097678254256"
                        ],
                        "16": [
                          "0.99999898557144545696540474503870373198265310369038996355118764901210455937290114",
                          "0.99999898557144545696540474515016134650703703335353200583935280747341773193872558"
                        ],
                        "17": [
                          "0.99999982476134182748818616616660346383287076161503255196939193852492211500556236",
                          "0.99999982476134182748818616627806117189145355746375550186383919148596512623731313"
                        ],
                        "18": [
                          "0.99999997171390136996454403773472155485162843460519376159857493146233160113518468",
                          "0.99999997171390136996454403784617927928920958063444509459052484361221453726665439"
                        ],
                        "19": [
                          "0.99999999571652539261281416846043800109079666070848832288366877760725470765410001",
                          "0.99999999571652539261281416857189572820365573650611140890838927392986336088725358"
                        ],
                        "2": [
                          "0.049659261751353430298210629391204465356650454280450236523887343358923795798844386",
                          "0.049659261751353430298210629396739373825267485060725073085388809649524402716407054"
                        ],
                        "20": [
                          "0.99999999938925222275987970449863094389402702214569939534598127452880683033285045",
                          "0.99999999938925222275987970461008867141623988449138658756151375030802122534457181"
                        ],
                        "21": [
                          "0.99999999991774253635709393878938565069223602999956884881547427446731471626149260",
                          "0.99999999991774253635709393890084337827335322175227886075782986043740298832713030"
                        ],
                        "22": [
                          "0.99999999998950444164011788546101281185987196914454378062697264887864451069803177",
                          "0.99999999998950444164011788557247053944898757978764893987588926595176658146876457"
                        ],
                        "23": [
                          "0.99999999999872795201633854897021805554245343773761160301256580722881847954575526",
                          "0.99999999999872795201633854908167578313259707988765573597888741268008720167768337"
                        ],
                        "24": [
                          "0.99999999999985320309157117904288618256983624789903862155884732171071047008069106",
                          "0.99999999999985320309157117915434391016010530797689670877479358979399433622444845"
                        ],
                        "25": [
                          "0.99999999999998383397903370387936847257512025412265684870931159093343315352225660",
                          "0.99999999999998383397903370399082620016540387402238461124970970047062034472580495"
                        ],
                        "26": [
                          "0.99999999999999829768504467046412583855893935470973370973961595255510300729727718",
                          "0.99999999999999829768504467057558356614922458670126598856742649966994418097460882"
                        ],
                        "27": [
                          "0.99999999999999982827458192340162114266665217249641146696661377970865361330778608",
                          "0.99999999999999982827458192351307887025693757508397544147335211583083631314024857"
                        ],
                        "28": [
                          "0.99999999999999998337613574017839922741679517932125606717221617232706430652931287",
                          "0.99999999999999998337613574028985695500708059919608677581925476551481883951962020"
                        ],
                        "29": [
                          "0.99999999999999999845324597478912452865421047473087933119950723005345419239053856",
                          "0.99999999999999999845324597490058225624449589628617048522449236841056697675341899"
                        ],
                        "3": [
                          "0.15322408603192365662928879772055455236378202663471004991620084132121665820832418",
                          "0.15322408603192365662928879773763256080499863108233279388610339682485726058652319"
                        ],
                        "30": [
                          "0.99999999999999999986147068334244341763571629171676037489349083271051452871718435",
                          "0.99999999999999999986147068345390114522600171342900905487032086871541884640051689"
                        ],
                        "31": [
                          "0.99999999999999999998804119325631736495079517599551722916264250020120091474285323",
                          "0.99999999999999999998804119336777509254108059772187317055441661896116138231927791"
                        ],
                        "32": [
                          "0.99999999999999999999900364531179517467495219887131881533794222928950229429087679",
                          "0.99999999999999999999900364542325290226523762059889660672463735825499308894798509"
                        ],
                        "33": [
                          "0.99999999999999999999991978827091722778293913607131612715145271936320809448274593",
                          "0.99999999999999999999991978838237495537322455779899602975051943211667661262486778"
                        ],
                        "34": [
                          "0.99999999999999999999999375339007097286743816147839999335655898420703885986091012",
                          "0.99999999999999999999999375350152870045772358320608813993972751808271586948151675"
                        ],
                        "35": [
                          "0.99999999999999999999999952892591593579517485422612291043996828081194266989473424",
                          "0.99999999999999999999999952903737366338546027595381170075123771049455642386902352"
                        ],
                        "36": [
                          "0.99999999999999999999999996555660917578999969867593303769163535870974765645523446",
                          "0.99999999999999999999999996566806690338028512040362187666876965309318297777851106"
                        ],
                        "37": [
                          "0.99999999999999999999999999752537384561679724522213041281468594345895397954484086",
                          "0.99999999999999999999999999763683157320708266694981925535498610180988537433728354"
                        ],
                        "38": [
                          "0.99999999999999999999999999976179960951431880910113069068163212443401791767545305",
                          "0.99999999999999999999999999987325733710460423082881953347119921635333525211625133"
                        ],
                        "39": [
                          "0.99999999999999999999999999988854227240971457827231115719630645888562026814386664",
                          "1"
                        ],
                        "4": [
                          "0.33039092130933959096151589602373400450023419934548412265778985520486305703181216",
                          "0.33039092130933959096151589606055862580583399834524760779019367972240863394298930"
                        ],
                        "5": [
                          "0.54404119773930838827040698590437800917295545373998021116534754687943265756733262",
                          "0.54404119773930838827040698596501560478847589309341784502541047292497890621170581"
                        ],
                        "6": [
                          "0.73556314853843225849233386661767244448763711277343635490126307841431971048968396",
                          "0.73556314853843225849233386669965664152288634779082345136182903537610535193602972"
                        ],
                        "7": [
                          "0.86905326262718426461688617217573383711153246724119245209524165676922351436008688",
                          "0.86905326262718426461688617227259653891888194541926850337437983859172754410101186"
                        ],
                        "8": [
                          "0.94412585911071319211504328805797618308043669253745377014260491150709134758398113",
                          "0.94412585911071319211504328816320630589614275718869469364308198671164910850673911"
                        ],
                        "9": [
                          "0.97922094601430180024368202869263279507590070569341024927412662534295121798250423",
                          "0.97922094601430180024368202880177453652746434292321766154730603980561784762798783"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "1.114577275902854217276888428E-28",
                        "omitted_factor_tail_bounds": [
                          "0E+79",
                          "1.1145772759028542172768884280369354111437973185613207855075140576788851990600828E-28"
                        ],
                        "precision": 80,
                        "support": [
                          0,
                          39
                        ]
                      }
                    },
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.000889744077856013877916156615227454815309410640334015322359872109921011974413426481619719558905512606610815400828320535676",
                          "0.000889744077856013877916156615326623668364155938673956402994254207135679259431477437089902962858204576171188252763199723007"
                        ],
                        "1": [
                          "0.00984794232482362518462960918960138081263820799372027096657636275730897722130869436740430210730217312974459523595547426696",
                          "0.00984794232482362518462960919069901008560324172105751264107369485737045745846493774765124623647595348085798764283889176240"
                        ],
                        "10": [
                          "0.993187001796769949315371062651122935865850254752634501535312736348074122083439266642553145414990177400321689707952495108",
                          "0.993187001796769949315371062761821302158326957455296172349253572840921476293158994909489538983390409271575454320761713899"
                        ],
                        "11": [
                          "0.998009347622172966824907268004097373544059080336723198814327314532907615449185349704714009323864010890313432838840548367",
                          "0.998009347622172966824907268115333227543889702669203755839749516376180055308587421225670558932549411387632518098649848267"
                        ],
                        "12": [
                          "0.999476681974211928361176451420601671504680865971691829958405883957131714257894107076531334635775158093572218512082627261",
                          "0.999476681974211928361176451532001071257004914849254221683076778677692442256902848879213594824721152110729923970963762366"
                        ],
                        "13": [
                          "0.999875166551176106450623146315486466058009841136310293990755470396499596848345779000354805078580414629688115373422817656",
                          "0.999875166551176106450623146426930279995762093500710896562211878612233619237075310686679314955225122186878417047259273139"
                        ],
                        "14": [
                          "0.999972777656752123518424127444867434551806668098998139293685221823792949176504263298264532173050077531237851025517490154",
                          "0.999972777656752123518424127556322128001573998764109289305025027018893181968000586158090832734940761580592820748833336722"
                        ],
                        "15": [
                          "0.999994537528037783930963106449298048947584107454754687826605986744556062915815862844814439221345172125422435111273579828",
                          "0.999994537528037783930963106560755167703157594931939911020114645913850976782541526902182539244902065991066377495830777319"
                        ],
                        "16": [
                          "0.999998985571445456965404745038703731982653103690389963551187649012104559372902134134058436772382244853397069699536442605",
                          "0.999998985571445456965404745150161346507037033353532005839352807473417731938724536817945917357797087436043071794733322802"
                        ],
                        "17": [
                          "0.999999824761341827488186166166603463832870761615032551969391938524922115005563362779558714804848701221521041234978015200",
                          "0.999999824761341827488186166278061171891453557463755501863839191485965126237312071143033547487322841318930484523580593343"
                        ],
                        "18": [
                          "0.999999971713901369964544037734721554851628434605193761598574931462331601135185709095402603337185057090740990702786393402",
                          "0.999999971713901369964544037846179279289209580634445094590524843612214537266653353395383727155515140431284531533455462641"
                        ],
                        "19": [
                          "0.999999995716525392612814168460438001090796660708488322883668777607254707654101056407576437948518524511811224746714613222",
                          "0.999999995716525392612814168571895728203655736506111408908389273929863360887252514676885332160247539655296281687330991549"
                        ],
                        "2": [
                          "0.0496592617513534302982106293912044653566504542804502365238873433589237957988444325338895968564946190001531540225070093155",
                          "0.0496592617513534302982106293967393738252674850607250730853888096495244027164070054529140099549024535416473520145051517576"
                        ],
                        "20": [
                          "0.999999999389252222759879704498630943894027022145699395345981274528806830332851500772068555864984768173768261510524946726",
                          "0.999999999389252222759879704610088671416239884491386587561513750308021225344570738264566904035032485547567793201939010754"
                        ],
                        "21": [
                          "0.999999999917742536357093938789385650692236029999568848815474274467314716261493648731847117904002157199365713871941629889",
                          "0.999999999917742536357093938900843378273353221752278860757829860437402988327129198105885721713900421457968241921186113072"
                        ],
                        "22": [
                          "0.999999999989504441640117885461012811859871969144543780626972648878644510698032843176170372243843957657177747953047496532",
                          "0.999999999989504441640117885572470539448987579787648939875889265951766581468763462691208551115123106622044418817210133812"
                        ],
                        "23": [
                          "0.999999999998727952016338548970218055542453437737611603012565807228818479545756342626765102030321950121956889101339219181",
                          "0.999999999998727952016338549081675783132597079887655735978887412680087201677682246899268597260245086330035170791588794489"
                        ],
                        "24": [
                          "0.999999999999853203091571179042886182569836247899038621558847321710710470080692164158831385219833776840279058427581281640",
                          "0.999999999999853203091571179154343910160105307976896708774793589793994336224447314398115082557785645931415471831000074207"
                        ],
                        "25": [
                          "0.999999999999983833979033703879368472575120254122656848709311590933433153522257716626572901147595598265461331250649994908",
                          "0.999999999999983833979033703990826200165403874022384611249709700470620344725803790954542431544690241005338494382466718497"
                        ],
                        "26": [
                          "0.999999999999998297685044670464125838558939354709733709739615952555103007297278314723865618179819861335058882475516559201",
                          "0.999999999999998297685044670575583566149224586701265988567426499669944180974607650420358940986419847012934441236154228135"
                        ],
                        "27": [
                          "0.999999999999999828274581923401621142666652172496411466966613779708653613307787216296093398495596877502043966115921456729",
                          "0.999999999999999828274581923513078870256937575083975441473352115830836313140247388069299107045862942993792264583859744027"
                        ],
                        "28": [
                          "0.999999999999999983376135740178399227416795179321256067172216172327064306529314003621001780600147768262250899716506598770",
                          "0.999999999999999983376135740289856955007080599196086775819254765514818839519618989020247178527638442004792151460337461060"
                        ],
                        "29": [
                          "0.999999999999999998453245974789124528654210474730879331199507230053454192390539716306681003225947623042690240993659934894",
                          "0.999999999999999998453245974900582256244495896286170485224492368410566976753417785254329147941117679508717473503759290357"
                        ],
                        "3": [
                          "0.153224086031923656629288797720554552363782026634710049916200841321216658208324325978422393950085260702544044673769621896",
                          "0.153224086031923656629288797737632560804998631082332793886103396824857260586523041570804592435999915796852476930305425715"
                        ],
                        "30": [
                          "0.999999999999999999861470683342443417635716291716760374893490832710514528717185533583439639500446742209733166315061258154",
                          "0.999999999999999999861470683453901145226001713429009054870320868715418846400515666599513243348016693843912570824086582540"
                        ],
                        "31": [
                          "0.999999999999999999988041193256317364950795175995517229162642500201200914742854398904543355055971104171028635904343315522",
                          "0.999999999999999999988041193367775092541080597721873170554416618961161382319276681206667724278542650638823187347482971601"
                        ],
                        "32": [
                          "0.999999999999999999999003645311795174674952198871318815337942229289502294290877999607433947905765776853395395111272753582",
                          "0.999999999999999999999003645423252902265237620598896606724637358254993088947983855776522851139164706666156429328463475347"
                        ],
                        "33": [
                          "0.999999999999999999999919788270917227782939136071316127151452719363208094482747133163868279376956374938401906597350054774",
                          "0.999999999999999999999919788382374955373224557798996029750519432116676612624866521226892034477535968732502772128456863369"
                        ],
                        "34": [
                          "0.999999999999999999999993753390070972867438161478399993356558984207038859860911343541930612269910563617553542640872844434",
                          "0.999999999999999999999993753501528700457723583206088139939727518082715869481515481741826011580583891267738318678683008475"
                        ],
                        "35": [
                          "0.999999999999999999999999528925915935795174854226122910439968280811942669894735486414925708051534223551142512994286117651",
                          "0.999999999999999999999999529037373663385460275953811700751237710494556423869022315708228672644153801005371573276517812002"
                        ],
                        "36": [
                          "0.999999999999999999999999965556609175789999698675933037691635358709747656455235716662768622013443729644178202172207274984",
                          "0.999999999999999999999999965668066903380285120403621876668769653093182977778510071258955735767982808028336554399871352962"
                        ],
                        "37": [
                          "0.999999999999999999999999997525373845616797245222130412814685943458953979544842131638139781935289251936887184221004852998",
                          "0.999999999999999999999999997636831573207082666949819255354986101809885374337282901850704372680710727284814447673494450518"
                        ],
                        "38": [
                          "0.999999999999999999999999999761799609514318809101130690681632124434017917675454323487874412186167873705160711659331849052",
                          "0.999999999999999999999999999873257337104604230828819533471199216353335252116250961069487845868508446901341454914862198994"
                        ],
                        "39": [
                          "0.999999999999999999999999999888542272409714578272311157196306458885620268143867921449248594232111480093992137839294615134",
                          "1"
                        ],
                        "4": [
                          "0.330390921309339590961515896023734004500234199345484122657789855204863057031812461168587230833138164622101717617879132369",
                          "0.330390921309339590961515896060558625805833998345247607790193679722408633942988976669555339015758922689990161807022713788"
                        ],
                        "5": [
                          "0.544041197739308388270406985904378009172955453739980211165347546879432657567333112135305535820154610048771299406637507733",
                          "0.544041197739308388270406985965015604788475893093417845025410472924978906211705309342098713975420280903062534195969611819"
                        ],
                        "6": [
                          "0.735563148538432258492333866617672444487637112773436354901263078414319710489684589533065313173291358753718982001276992472",
                          "0.735563148538432258492333866699656641522886347790823451361829035376105351936029053922094509223081948922208220709251976886"
                        ],
                        "7": [
                          "0.869053262627184264616886172175733837111532467241192452095241656769223514360087621526062927630577661500482627201800321728",
                          "0.869053262627184264616886172272596538918881945419268503374379838591727544101011070421398897202547094229054024155108226475"
                        ],
                        "8": [
                          "0.944125859110713192115043288057976183080436692537453770142604911507091347583981961432431142439252606492734542886829125407",
                          "0.944125859110713192115043288163206305896142757188694693643081986711649108506738223469151124482847459075170299057706464393"
                        ],
                        "9": [
                          "0.979220946014301800243682028692632795075900705693410249274126625342951217982505101901432006939154523143969113085745457078",
                          "0.979220946014301800243682028801774536527464342923217661547306039805617847627986904281534757814210098928325305749159918167"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "1.114577275902854217276888428E-28",
                        "omitted_factor_tail_bounds": [
                          "0E+119",
                          "1.11457727590285421727688842803693541114379731856132078550751405767888519906007862160705384731784283104893631881500358412E-28"
                        ],
                        "precision": 120,
                        "support": [
                          0,
                          39
                        ]
                      }
                    }
                  ],
                  "initial": 5,
                  "qualified": true,
                  "scale": 1,
                  "time": 0.5
                },
                {
                  "companions": [
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.0026985097847273533805489957655113353474989523187659639439141896780044057299785323",
                          "0.0026985097847273533805489957679001907220772034959706328150863776867651989452592994"
                        ],
                        "1": [
                          "0.018810168929106556296304309515103603897176924710620422943037224681414708382903229",
                          "0.018810168929106556296304309531755303067339857375544835662903970104740520793004403"
                        ],
                        "10": [
                          "0.96390601190613061040215334402655702502568896048730554089880888849350689622632832",
                          "0.96390601190613061040215334487985467477384305061367622548138034172907203973205780"
                        ],
                        "11": [
                          "0.98355635165743717333951155151912107354678792618010823420297911834113768987526659",
                          "0.98355635165743717333951155238981418355707338075595283313829283589223143364940592"
                        ],
                        "12": [
                          "0.99303511102666739421876726890036355999537221568550787913252262851231073899258188",
                          "0.99303511102666739421876726977944774028884634659983807623897751669746503221882735"
                        ],
                        "13": [
                          "0.99724640694809604204253893889354209350170251150854519061017524323484092933231687",
                          "0.99724640694809604204253893977635432286610514895479808353676139239397705575541875"
                        ],
                        "14": [
                          "0.99898011270453217945946863150002084060815135290157396810155511771094707875363693",
                          "0.99898011270453217945946863238436783272851641396671810901468642393599730771271047"
                        ],
                        "15": [
                          "0.99964490383086469124826910358679809122090043936394839641256197755651000259837845",
                          "0.99964490383086469124826910447173358958426650707049383545915842476744078979235776"
                        ],
                        "16": [
                          "0.99988341648981315818836951857275068809502187359809647598943708134593919549568020",
                          "0.99988341648981315818836951945789732975327562768385074689952472730761594216641258"
                        ],
                        "17": [
                          "0.99996380315015592736296965856055173825602869861284155590767609480545657837272867",
                          "0.99996380315015592736296965944576954219306723118718038706583289781182603754463934"
                        ],
                        "18": [
                          "0.99998934409214939635734666738774978878197461700329157427911423633422797406198285",
                          "0.99998934409214939635734666827299020283401002898724641709504009933715401183858124"
                        ],
                        "19": [
                          "0.99999701841385866024407314637305996843149559649610168391904416842398524658901124",
                          "0.99999701841385866024407314725830717617565144296799133078426543428376675594328838"
                        ],
                        "2": [
                          "0.066742847079322401095428696474381700286610254646596463340976699776123730646898692",
                          "0.066742847079322401095428696533465795464794954407713371959773284199535126117713071"
                        ],
                        "20": [
                          "0.99999920528888588698448458277287315787769650450577328421431243091038708698567785",
                          "0.99999920528888588698448458365812230155263603326962501795406385729253314022736575"
                        ],
                        "21": [
                          "0.99999979780570519039802811700706201203423589235500641574395083218021020671889104",
                          "0.99999979780570519039802811789231168023459916864846434387913565550286931766994565"
                        ],
                        "22": [
                          "0.99999995080157156174408459346428153312143873318466828596902779808744199261233549",
                          "0.99999995080157156174408459434953133676136933584714534130837868782464697172453261"
                        ],
                        "23": [
                          "0.99999998853113521895883212964074176008939354764213670721706020719318445405689708",
                          "0.99999998853113521895883213052599159712941461250619139290334185735392191682487912"
                        ],
                        "24": [
                          "0.99999999743441879042551387688401419215066502610252839917267240046529981172103899",
                          "0.99999999743441879042551387776926403707231651212191339622471178029061647669059769"
                        ],
                        "25": [
                          "0.99999999944842198721583175426143198922675472917096794185934094666885404353678667",
                          "0.99999999944842198721583175514668183593130223739485671293270957012232646318260947"
                        ],
                        "26": [
                          "0.99999999988587024831287998122400041751164117462908968977754640735305019885565580",
                          "0.99999999988587024831287998210925026460343968914391041765552189238288680242751149"
                        ],
                        "27": [
                          "0.99999999997724190888525791067339948231803575473685118240881356821920235236379899",
                          "0.99999999997724190888525791155864932949072101781112477199521194577590598155181640"
                        ],
                        "28": [
                          "0.99999999999562119886967376734837199537360379767356098716378898436269977910347110",
                          "0.99999999999562119886967376823362184256255932439805145892477043380291632663708339"
                        ],
                        "29": [
                          "0.99999999999918611909331207427773101733022160124696611787763081177313450593388839",
                          "0.99999999999918611909331207516298086452233297305468703682777232382862899291048235"
                        ],
                        "3": [
                          "0.16149749993443920382786914745297507923462567451160035586865462071262775985638162",
                          "0.16149749993443920382786914759594071637361235298932566307112715601536044663894687"
                        ],
                        "30": [
                          "0.99999999999985370619555350068046774292330114444949716464187589606697802664346595",
                          "0.99999999999985370619555350156571759011600349763746521173457618771640363887767760"
                        ],
                        "31": [
                          "0.99999999999997454367993467009512092964520099872319067741513671857932266471231668",
                          "0.99999999999997454367993467098037077683801032327574232093868128078126194438445056"
                        ],
                        "32": [
                          "0.99999999999999570770615820564732025758806319060023265007669869582711158787900466",
                          "0.99999999999999570770615820653257010478089125060376466353416338270875134341537396"
                        ],
                        "33": [
                          "0.99999999999999929805455534602479604079187599260801023817816749739609530824935003",
                          "0.99999999999999929805455534691004588798470723096691218918358873615622764399233227"
                        ],
                        "34": [
                          "0.99999999999999988856755776174911632838674902148882051238515683350204302407437140",
                          "0.99999999999999988856755776263436617557958078259926761729088346695771932260300058"
                        ],
                        "35": [
                          "0.99999999999999998281424518920739216239317256580897264560024610905505327072441968",
                          "0.99999999999999998281424519009264200958600441035128539409399903592787542392370296"
                        ],
                        "36": [
                          "0.99999999999999999742302568281301092580802049431363279311081635289551994908969057",
                          "0.99999999999999999742302568369826077300085235178836624124256607977080625906307051"
                        ],
                        "37": [
                          "0.99999999999999999962402856480537624301662136679678177457999825774686786331925282",
                          "0.99999999999999999962402856569062609020945322621995268766647191591207722003153737"
                        ],
                        "38": [
                          "0.99999999999999999994659206026833369006257066019850600233975441111384697815052241",
                          "0.99999999999999999994659206115358353725540251990722620049479686216351156239765877"
                        ],
                        "39": [
                          "0.99999999999999999999260818229502195284413517797885811011185003870463497640884076",
                          "0.99999999999999999999260818318027180003696703772831407325942497868754065817003783"
                        ],
                        "4": [
                          "0.30153986885675935786798004870380317934472980387115369767862698673567739153861152",
                          "0.30153986885675935786798004897074130217272258404183040446993975224544964581585276"
                        ],
                        "40": [
                          "0.99999999999999999999900260845999252894661965372128961223399112144390263754391330",
                          "0.99999999999999999999900260934524237613945151347640624016699210977049825806854309"
                        ],
                        "41": [
                          "0.99999999999999999999986871625822806826897399757092093749766223946489618043528910",
                          "0.99999999999999999999986871714347791546180585732680428722670375902405140062185061"
                        ],
                        "42": [
                          "0.99999999999999999999998313303316209908993913922718016521713791456431764892422255",
                          "0.99999999999999999999998313391841194628277099898316480237870608154232335795238635"
                        ],
                        "43": [
                          "0.99999999999999999999999788367340482228537805865174619012611337000591734383298342",
                          "0.99999999999999999999999788455865466947820991840774388528970240412893930338224925"
                        ],
                        "44": [
                          "0.99999999999999999999999974053618090686213795630744183662588425682987845208142623",
                          "0.99999999999999999999999974142143075405496981606344117557696207788203859486326787"
                        ],
                        "45": [
                          "0.99999999999999999999999996890140777041419596069341086049058972299439511936992909",
                          "0.99999999999999999999999996978665761760702782044941040160194972916239588676907041"
                        ],
                        "46": [
                          "0.99999999999999999999999999597344630903591788022270076104239563820629986624537268",
                          "0.99999999999999999999999999685869615622874973997870032611927362388763509257288330"
                        ],
                        "47": [
                          "0.99999999999999999999999999886098614228344425174186228180996364760955034287659304",
                          "0.99999999999999999999999999974623598947627611149786184944303582943647347888455581"
                        ],
                        "48": [
                          "0.99999999999999999999999999910155615430761598860837103931284286928994237287790217",
                          "0.99999999999999999999999999998680600150044784836437060715887961750044126206881028"
                        ],
                        "49": [
                          "0.99999999999999999999999999911443313541404774150197130675860304218824140563129928",
                          "0.99999999999999999999999999999968298260687960125797087461603913595551398700200493"
                        ],
                        "5": [
                          "0.46661970079999054663666302652134873083933272326020225423261681820634180066127632",
                          "0.46661970079999054663666302693442374966968927697580481986593618303077322142439872"
                        ],
                        "50": [
                          "0.99999999999999999999999999911475015280716814024400043214228326663391011573684393",
                          "1"
                        ],
                        "6": [
                          "0.62831108059376052407895764567603129529077553220453341656486233567958926417146248",
                          "0.62831108059376052407895764623224358337596509947626705987949374672510534991949185"
                        ],
                        "7": [
                          "0.76368139315556685558875061256949626782265167686127368728619735938037002171590054",
                          "0.76368139315556685558875061324554510441762618627272689875152327307170550382775564"
                        ],
                        "8": [
                          "0.86258379383850255318253217895452119987431811613074591702811573750505831743086970",
                          "0.86258379383850255318253217971812337156086568120595606068557275388888457924738214"
                        ],
                        "9": [
                          "0.92664900087685087218448700612187997654664932267663016014457546639289449037360022",
                          "0.92664900087685087218448700694219586297427187329988586678143254614899917721544654"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "8.852498471928318597559995679E-28",
                        "omitted_factor_tail_bounds": [
                          "0E+79",
                          "8.8524984719283185975599956785771673336608988426315485827394093970718291452457568E-28"
                        ],
                        "precision": 80,
                        "support": [
                          0,
                          50
                        ]
                      }
                    },
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.00269850978472735338054899576551133534749895231876596394391418967800440572997853492017047646538317141577801592297235782554",
                          "0.00269850978472735338054899576790019072207720349597063281508637768676519894525929704011310805005594351802630393400191934424"
                        ],
                        "1": [
                          "0.0188101689291065562963043095151036038971769247106204229430372246814147083829032480859240455229553966346057717062485227739",
                          "0.0188101689291065562963043095317553030673398573755448356629039701047405207930043872517331602993877244189460984121129512192"
                        ],
                        "10": [
                          "0.963906011906130610402153344026557025025688960487305540898808888493506896226329182554074305979130518900525053569230684014",
                          "0.963906011906130610402153344879854674773843050613676225481380341729072039732056985583923370757051924964853632157946372165"
                        ],
                        "11": [
                          "0.983556351657437173339511551519121073546787926180108234202979118341137689875267493075859843469295571693885726441986857070",
                          "0.983556351657437173339511552389814183557073380755952833138292835892231433649405076922488048103959480721185003983429732613"
                        ],
                        "12": [
                          "0.993035111026667394218767268900363559995372215685507879132522628512310738992582797134135749644241657125742913491019552244",
                          "0.993035111026667394218767269779447740288846346599838076238977516697465032218826490569124520613345992334971300839029378312"
                        ],
                        "13": [
                          "0.997246406948096042042538938893542093501702511508545190610175243234840929332317801121848611924154337376684794751227069213",
                          "0.997246406948096042042538939776354322866105148954798083536761392393977055755417880763532795561149321603944479284532563532"
                        ],
                        "14": [
                          "0.998980112704532179459468631500020840608151352901573968101555117710947078753637879967750678139908700297991347482465823685",
                          "0.998980112704532179459468632384367832728516413966718109014686423935997307712709593708362554838305203982087647321533388311"
                        ],
                        "15": [
                          "0.999644903830864691248269103586798091220900439363948396412561977556510002598379404661045384170716085651306820943909907130",
                          "0.999644903830864691248269104471733589584266507070493835459158424767440789792356887513593909275375865055182475700756069663"
                        ],
                        "16": [
                          "0.999883416489813158188369518572750688095021873598096475989437081345939195495681170662126623614557194227524540940978642834",
                          "0.999883416489813158188369519457897329753275627683850746899524727307615942166411683221270127053479676946969431523563510090"
                        ],
                        "17": [
                          "0.999963803150155927362969658560551738256028698612841555907676094805456578372729658802160242813973550820475664818439951910",
                          "0.999963803150155927362969659445769542193067231187180387065832897811826037544638442200363713289047908422764651995859157539"
                        ],
                        "18": [
                          "0.999989344092149396357346667387749788781974617003291574279114236334227974061983845802533998558904375222546133991455234632",
                          "0.999989344092149396357346668272990202834010028987246417095040099337154011838580351741920506826142521300949404606063968627"
                        ],
                        "19": [
                          "0.999997018413858660244073146373059968431495596496101683919044168423985246589012232348307084742491899882492563559466062178",
                          "0.999997018413858660244073147258307176175651442967991330784265434283766755943287481503373675411742082118478419578495010274"
                        ],
                        "2": [
                          "0.0667428470793224010954286964743817002866102546465964633409766997761237306468987531635170888283350664321791026759058020370",
                          "0.0667428470793224010954286965334657954647949544077133719597732841995351261177130177084337126924854708070115868583515597570"
                        ],
                        "20": [
                          "0.999999205288885886984484582772873157877696504505773284214312430910387086985678852377390809519618649374883224598886774785",
                          "0.999999205288885886984484583658122301552636033269625017954063857292533140227364846702549258525725766541547160691124483047"
                        ],
                        "21": [
                          "0.999999797805705190398028117007062012034235892355006415743950832180210206718892057269179404079838750809853723223420262805",
                          "0.999999797805705190398028117892311680234599168648464343879135655502869317669944730847151349431666165091130691724787070777"
                        ],
                        "22": [
                          "0.999999950801571561744084593464281533121438733184668285969027798087441992612336518248131582762444437282063052638749841547",
                          "0.999999950801571561744084594349531336761369335847145341308378687824646971724531678414499894029491042371349000936355135112"
                        ],
                        "23": [
                          "0.999999988531135218958832129640741760089393547642136707217060207193184454056898111488281432798495016234440711354446479753",
                          "0.999999988531135218958832130525991597129414612506191392903341857353921916824878176038481116535583012079032599678440592763"
                        ],
                        "24": [
                          "0.999999997434418790425513876884014192150665026102528399172672400465299811721040030339604139339966762503901260252570844665",
                          "0.999999997434418790425513877769264037072316512121913396224711780290616476690596731378495390099785451896337250647176292792"
                        ],
                        "25": [
                          "0.999999999448421987215831754261431989226754729170967941859340946668854043536787725031635331359731941180692636151730607830",
                          "0.999999999448421987215831755146681835931302237394856712932709570122326463182608511234530186052590685368176050474382789204"
                        ],
                        "26": [
                          "0.999999999885870248312879981224000417511641174629089689777546407353050198855656852184237959691721310417736846997439976781",
                          "0.999999999885870248312879982109250264603439689143910417655521892382886802427510520945998165166678012035314281217166187985"
                        ],
                        "27": [
                          "0.999999999977241908885257910673399482318035754736851182408813568219202352363800053329380792908228621376543085324571649401",
                          "0.999999999977241908885257911558649329490721017811124771995211945775905981551815417046951089688026664955581648704143765923"
                        ],
                        "28": [
                          "0.999999999995621198869673767348371995373603797673560987163788984362699779103472174394903806622724372314542303864158825413",
                          "0.999999999995621198869673768233621842562559324398051458924770433802916326637082402386750701522755120812080438056882611678"
                        ],
                        "29": [
                          "0.999999999999186119093312074277731017330221601246966117877630811773134505933889462551958836054150623224085723361916477495",
                          "0.999999999999186119093312075162980864522332973054687036827772323828628992910481346721179205932503336700015063572357438576"
                        ],
                        "3": [
                          "0.161497499934439203827869147452975079234625674511600355868654620712627759856381777251671688589741335770214897328283606411",
                          "0.161497499934439203827869147595940716373612352989325663071127156015360446638946721295702359827666915578597381207378222884"
                        ],
                        "30": [
                          "0.999999999999853706195553500680467742923301144449497164641875896066978026643467025793707905493341185231020486142285517328",
                          "0.999999999999853706195553501565717590116003497637465211734576187716403638877676576303141109770873372391862512271903135054"
                        ],
                        "31": [
                          "0.999999999999974543679934670095120929645200998723190677415136718579322664712317752081594545489260884771173216228608958423",
                          "0.999999999999974543679934670980370776838010323275742320938681280781261944384449528410816827990045149576608788236461582954"
                        ],
                        "32": [
                          "0.999999999999995707706158205647320257588063190600232650076698695827111587879005748469762256511760163654264708114689488188",
                          "0.999999999999995707706158206532570104780891250603764663534163382708751343415372920426484560576517208705380159281143844518"
                        ],
                        "33": [
                          "0.999999999999999298054555346024796040791875992608010238178167497396095308249351134637799187653537259512967170363452413084",
                          "0.999999999999999298054555346910045887984707230966912189183588736156227643992331219577847936940581272564276527328796041310"
                        ],
                        "34": [
                          "0.999999999999999888567557761749116328386749021488820512385156833502043024074372517932441884658319281676458635621244989392",
                          "0.999999999999999888567557762634366175579580782599267617290883466957719322602999522693340788157870351778147802778968373627"
                        ],
                        "35": [
                          "0.999999999999999982814245189207392162393172565808972645600246109055053270724420808224225181498793259267019505139610488772",
                          "0.999999999999999982814245190092642009586004410351285394093999035927875423923701901852173742914351703106870581316427162472"
                        ],
                        "36": [
                          "0.999999999999999997423025682813010925808020494313632793110816352895519949089691700620654049123729805739586523195380372094",
                          "0.999999999999999997423025683698260773000852351788366241242566079770806259063069428409503365086311149074674658812251605229"
                        ],
                        "37": [
                          "0.999999999999999999624028564805376243016621366796781774579998257746867863319253964261528883355630976859297499510707091969",
                          "0.999999999999999999624028565690626090209453226219952687666471915912077220031536282307443831584031028673035972645251971093"
                        ],
                        "38": [
                          "0.999999999999999999946592060268333690062570660198506002339754411113846978150523559516676482899297099126542092090169653055",
                          "0.999999999999999999946592061153583537255402519907226200494796862163511562397657683500271055034568380484951962966550590412"
                        ],
                        "39": [
                          "0.999999999999999999992608182295021952844135177978858110111850038704634976408841907010049827335649823657604026088459309453",
                          "0.999999999999999999992608183180271800036967037728314073259424978687540658170036727605717333948019486254405652414716425435"
                        ],
                        "4": [
                          "0.301539868856759357867980048703803179344729803871153697678626986735677391538611809291838225716950442389305186702188438874",
                          "0.301539868856759357867980048970741302172722584041830404469939752245449645815852491835575622818345185538889730877687596889"
                        ],
                        "40": [
                          "0.999999999999999999999002608459992528946619653721289612233991121443902637543914463583445425577388849956400105712445566907",
                          "0.999999999999999999999002609345242376139451513476406240166992109770498258068541973876268253971494027584905664019377170384"
                        ],
                        "41": [
                          "0.999999999999999999999868716258228068268973997570920937497662239464896180435290249012313366568777864111633578499433510012",
                          "0.999999999999999999999868717143477915461805857326804287226703759024051400621849475978399046260350609221944859606405319473"
                        ],
                        "42": [
                          "0.999999999999999999999983133033162099089939139227180165217137914564317648924223711689626269428251417966903843535675461318",
                          "0.999999999999999999999983133918411946282770998983164802378706081542323357952385216647310525828202447672256284986552087660"
                        ],
                        "43": [
                          "0.999999999999999999999997883673404822285378058651746190126113370005917343832984608240494041721227247711456583287868016754",
                          "0.999999999999999999999997884558654669478209918407743885289702404128939303382248104919747628545109372059871734451318480259"
                        ],
                        "44": [
                          "0.999999999999999999999999740536180906862137956307441836625884256829878452081427413287303565307614929980242568933411694534",
                          "0.999999999999999999999999741421430754054969816063441175576962077882038594863266725153526688041113487839623052808832308412"
                        ],
                        "45": [
                          "0.999999999999999999999999968901407770414195960693410860490589722994395119369930278596147137984515513541908660244989801203",
                          "0.999999999999999999999999969786657617607027820449410401601949729162395886769069687584075929648613542320195225700933618722"
                        ],
                        "46": [
                          "0.999999999999999999999999995973446309035917880222700761042395638206299866245373895622263338697845329383097877327484777312",
                          "0.999999999999999999999999996858696156228749739978700326119273623887635092572882894057151046977619846240004928601382225948"
                        ],
                        "47": [
                          "0.999999999999999999999999998860986142283444251741862281809963647609550342876594238266234138075081793492597872256166256777",
                          "0.999999999999999999999999999746235989476276111497861849443035829436473478884555516270407214872240434734983133086927554523"
                        ],
                        "48": [
                          "0.999999999999999999999999999101556154307615988608371039312842869289942372877903379720539199545632127592949443625948892701",
                          "0.999999999999999999999999999986806001500447848364370607158879617500441262068810009001850329256377531188180250868452937271"
                        ],
                        "49": [
                          "0.999999999999999999999999999114433135414047741501971306758603042188241405631300483731938372159048187939635495391505386812",
                          "0.999999999999999999999999999999682982606879601257970874616039135955513987002004660977735001686239970630057772267981778902"
                        ],
                        "5": [
                          "0.466619700799990546636663026521348730839332723260202254232616818206341800661276736184043992357355886810547196483963300915",
                          "0.466619700799990546636663026934423749669689276975804819865936183030773221424398324183886126257627155478653562636396709581"
                        ],
                        "50": [
                          "0.999999999999999999999999999114750152807168140244000432142283266633910115736845141726059060292817085475427334343033045436",
                          "1"
                        ],
                        "6": [
                          "0.628311080593760524078957645676031295290775532204533416564862335679589264171463030167521623893369444288435830203165453175",
                          "0.628311080593760524078957646232243583375965099476267059879493746725105349919491342700002089957237588803301059236051685239"
                        ],
                        "7": [
                          "0.763681393155566855588750612569496267822651676861273687286197359380370021715901202602529242263890942995041820728538493071",
                          "0.763681393155566855588750613245545104417626186272726898751523273071705503827755023923590007386272787282559228625208731675"
                        ],
                        "8": [
                          "0.862583793838502553182532178954521199874318116130745917028115737505058317430870456257451168126966906581321250695888883105",
                          "0.862583793838502553182532179718123371560865681205956060685572753888884579247381430677381706826748053155634104600136783924"
                        ],
                        "9": [
                          "0.926649000876850872184487006121879976546649322676630160144575466392894490373601050021208118273944421251733988801727539070",
                          "0.926649000876850872184487006942195862974271873299885866781432546148999177215445769098666881970644276065410462700285397589"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "8.852498471928318597559995679E-28",
                        "omitted_factor_tail_bounds": [
                          "0E+119",
                          "8.85249847192831859755999567857716733366089884263154858273940939707182914524572665656966954441870200748803573720162271159E-28"
                        ],
                        "precision": 120,
                        "support": [
                          0,
                          50
                        ]
                      }
                    }
                  ],
                  "initial": 5,
                  "qualified": true,
                  "scale": 1,
                  "time": 2.0
                },
                {
                  "companions": [
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.0025224278699911301563064504078220587418059089228758948418005204230546213811482347",
                          "0.0025224278699911301563064504078220718126145252231472675162411730227852731687247355"
                        ],
                        "1": [
                          "0.017615105050810349828071065687448058575952677459457342586946612255122233108835317",
                          "0.017615105050810349828071065687448149854545660963075600843627732227900310910687441"
                        ],
                        "10": [
                          "0.95815387315896597245304408321145193111124908170933419442030701175295907874241319",
                          "0.95815387315896597245304408321145689610788982677392676857759688372411472813496959"
                        ],
                        "11": [
                          "0.98033304922269524113107303831326021042888931918050220338442151467682758810269730",
                          "0.98033304922269524113107303831326529035439246904109903950377487209425555374140628"
                        ],
                        "12": [
                          "0.99138620580765137560683221119920113258691017325760386839335973226377926777859591",
                          "0.99138620580765137560683221119920626978806272690818937349142818296101424387327480"
                        ],
                        "13": [
                          "0.99647067206619375662485171436143208917613525186359899161634994322392721190150093",
                          "0.99647067206619375662485171436143725272416026600497732750882722844614445700061915"
                        ],
                        "14": [
                          "0.99864237335599756636859155161664125538581722021031434880791165764966704742526968",
                          "0.99864237335599756636859155161664643018724308220145299597103228766736878303829478"
                        ],
                        "15": [
                          "0.99950808260431335302995838035852685045699506925841850886963041304710705681615232",
                          "0.99950808260431335302995838035853202974438464768145864922385058042869474568154633"
                        ],
                        "16": [
                          "0.99983159869603051905554739123834471404219196738449047751126257943575631512085323",
                          "0.99983159869603051905554739123834989500598901395978823446195387062257267312969988"
                        ],
                        "17": [
                          "0.99994538014987258371469569095898077924615334726118405290310255478056147702109474",
                          "0.99994538014987258371469569095898596079954727585129240403757324000584406439855702"
                        ],
                        "18": [
                          "0.99998317253472516818116017224078947015071285131932330774230101083960500579184309",
                          "0.99998317253472516818116017224079465189994073632834560070193732188460508796138411"
                        ],
                        "19": [
                          "0.99999506404311130012919726441061762447497545853711823776438897969204760008676979",
                          "0.99999506404311130012919726441062280628582319485027592283410752368638926467637360"
                        ],
                        "2": [
                          "0.062765619185945854985209183780049456580736884550985373780462125874142218107241384",
                          "0.062765619185945854985209183780049781821908623573811995148221410082325482122822180"
                        ],
                        "20": [
                          "0.99999861850804715785748186745497843259054891119919810879260581782352825409116030",
                          "0.99999861850804715785748186745498361441981530338857308164413786760458305219801282"
                        ],
                        "21": [
                          "0.99999963032829860668484265886532776926778402539819849518188234194608300787837613",
                          "0.99999963032829860668484265886533295110229350462214185201214023020919181405697147"
                        ],
                        "22": [
                          "0.99999990525085128807565011018489477924516137079741745793226997752410134337740196",
                          "0.99999990525085128807565011018489996108109545371891503828658576719297325566347123"
                        ],
                        "23": [
                          "0.99999997669942666382065812024741831270967097912645084859967642450817176308843963",
                          "0.99999997669942666382065812024742349454597529687834893161534133047171202137077248"
                        ],
                        "24": [
                          "0.99999999449347811695542516050663380661099448112978206998308708237218168859797079",
                          "0.99999999449347811695542516050663898844739100474564935427826975741514564771707958"
                        ],
                        "25": [
                          "0.99999999874759009506457291775443691359817699820332245826309755226871874258019268",
                          "0.99999999874759009506457291775444209543459556593159418200326955804353333479349708"
                        ],
                        "26": [
                          "0.99999999972548308416401921908912997452713024824427508209162111028522516774578482",
                          "0.99999999972548308416401921908913515636355388325405752971071276650601234203258369"
                        ],
                        "27": [
                          "0.99999999994193683447304897274645070285629318501999412486689993450191154840349591",
                          "0.99999999994193683447304897274645588469271794165770426411996320206277705102967338"
                        ],
                        "28": [
                          "0.99999999998813519000802166395096016833505260821898958026619525627112206816169454",
                          "0.99999999998813519000802166395096535017147760424902120839804958533423798866118917"
                        ],
                        "29": [
                          "0.99999999999765503641271804894085437258398359392069921351226544037827558866729705",
                          "0.99999999999765503641271804894085955442040863928101770245263956722002720493501054"
                        ],
                        "3": [
                          "0.15280797989418234894254245775669392063614368978919045274096501185569258199072589",
                          "0.15280797989418234894254245775669471246209994491915346580240409380857668489051016"
                        ],
                        "30": [
                          "0.99999999999955127159531462265473390592214119503311998603759962184450261422580173",
                          "0.99999999999955127159531462265473908775856625021941901463248089785209360758920554"
                        ],
                        "31": [
                          "0.99999999999991677902686970823523353247044364925962231300645323839448444934339188",
                          "0.99999999999991677902686970823523871430686870633992106406269226331621725154039060"
                        ],
                        "32": [
                          "0.99999999999998502770278097622254404906260901906445895613481255781562311772611170",
                          "0.99999999999998502770278097622254923089903407649841118199000519351613145292860374"
                        ],
                        "33": [
                          "0.99999999999999738463538141864796671413426116921311744392221702266832867402057612",
                          "0.99999999999999738463538141864797189597068622671110127322836285571617909925863114"
                        ],
                        "34": [
                          "0.99999999999999955605940142532357611880459807037671825776602742367966697570086178",
                          "0.99999999999999955605940142532358130064102312788595405115328865907466725233232287"
                        ],
                        "35": [
                          "0.99999999999999992671627369713722288965459270662739698262019688056237039434571396",
                          "0.99999999999999992671627369713722807149101776413855345928939408945915515011826048"
                        ],
                        "36": [
                          "0.99999999999999998822655351147026188688466030322735327253076367636054443786099182",
                          "0.99999999999999998822655351147026706872108536073882848540841827598657148874946017"
                        ],
                        "37": [
                          "0.99999999999999999815787188549867630038144049981352952886681651670816162844796884",
                          "0.99999999999999999815787188549868148221786555732505620421177049971135792170016448"
                        ],
                        "38": [
                          "0.99999999999999999971910267736230982678839195425488456668876625007963968160478291",
                          "0.99999999999999999971910267736231500862481701176641933207630543344145719712757741"
                        ],
                        "39": [
                          "0.99999999999999999995823003786448384830726628805849752709472353280925437022363275",
                          "0.99999999999999999995823003786448903014369134557003353160112959419529013592458761"
                        ],
                        "4": [
                          "0.28747816306608427344391332261837012386487051063913285529186945398476435613380600",
                          "0.28747816306608427344391332261837161352968729509761389452983154008947295799129382"
                        ],
                        "40": [
                          "0.99999999999999999999393915475609778485755164236766570709119042272147466366804798",
                          "0.99999999999999999999393915475610296669397669987920189663639909970907005280674254"
                        ],
                        "41": [
                          "0.99999999999999999999914136906672288381809476075416845791257495339470423578645670",
                          "0.99999999999999999999914136906672806565451981826570467441480723613488927465178762"
                        ],
                        "42": [
                          "0.99999999999999999999988117052378214012156725101167101464001910860054620893540931",
                          "0.99999999999999999999988117052378732195799230852320723497578152884100606283932037"
                        ],
                        "43": [
                          "0.99999999999999999999998392631281962145628234696340303302750451035080340920622147",
                          "0.99999999999999999999998392631282480329270740447493925389573062111120937687757531"
                        ],
                        "44": [
                          "0.99999999999999999999999787382092964933776656091562085110821655338111901957389615",
                          "0.99999999999999999999999787382093483117419161842715707204871636970485251390359483"
                        ],
                        "45": [
                          "0.99999999999999999999999972483887117186371816427511857540357479261400259329421787",
                          "0.99999999999999999999999972483887635370014322178665479635366628113055248744333213"
                        ],
                        "46": [
                          "0.99999999999999999999999996514393579421327786605070201918687113464130940962648780",
                          "0.99999999999999999999999996514394097604970292356223824013820784469484519390657554"
                        ],
                        "47": [
                          "0.99999999999999999999999999567619142124854222332208258982990078207390916898895977",
                          "0.99999999999999999999999999567619660308496728083361881078139570528179229177357895"
                        ],
                        "48": [
                          "0.99999999999999999999999999947454386794874171877984455702929801975889832685113143",
                          "0.99999999999999999999999999947454904978516677629138077798081262540784496704963526"
                        ],
                        "49": [
                          "0.99999999999999999999999999993741560007113208911016683285805396857319649254343646",
                          "0.99999999999999999999999999993742078190755714662170305380957097274774477400738377"
                        ],
                        "5": [
                          "0.44860403640314326712400704125949894030432086977722900124341558382212344883183805",
                          "0.44860403640314326712400704125950126489705713141090236639252098208524611086102778"
                        ],
                        "50": [
                          "0.99999999999999999999999999999269153421704191888678724347369675052931581690036616",
                          "0.99999999999999999999999999999269671605346697639832346442521404113471308472013807"
                        ],
                        "51": [
                          "0.99999999999999999999999999999916289173741590456098307523743891448501176386963954",
                          "0.99999999999999999999999999999916807357384096207251929618895623862392515033318777"
                        ],
                        "52": [
                          "0.99999999999999999999999999999990592055403069406926487942161685645581703785373294",
                          "0.99999999999999999999999999999991110239045575158080110037313418444498421111917538"
                        ],
                        "53": [
                          "0.99999999999999999999999999999998962096816460159470507172032325100502062382626558",
                          "0.99999999999999999999999999999999480280458965910624129267184057942790965184318779"
                        ],
                        "54": [
                          "0.99999999999999999999999999999999465626417305770923814678024090830802349433274073",
                          "0.99999999999999999999999999999999983810059811522077436773175823675700460261722745"
                        ],
                        "55": [
                          "0.99999999999999999999999999999999481540977244863961697548059177070758699162062020",
                          "0.99999999999999999999999999999999999724619750615115319643210909915739276636891846"
                        ],
                        "56": [
                          "0.99999999999999999999999999999999481813926978475322364545280760218516315253224749",
                          "0.99999999999999999999999999999999999997569484226475986640432493063498307108926411"
                        ],
                        "57": [
                          "0.99999999999999999999999999999999481816348751036943447515138281560274915031741132",
                          "0.99999999999999999999999999999999999999991256788097069610290014405256919436672068"
                        ],
                        "58": [
                          "0.99999999999999999999999999999999481816357494248846377904848267155017995549763204",
                          "1"
                        ],
                        "6": [
                          "0.60924535687258500759884686939399295878347232519077070322072983436365538627037424",
                          "0.60924535687258500759884686939399611579325436471448339705143176128232076808462967"
                        ],
                        "7": [
                          "0.74651736104164418263481672496690571099310411951112354902800224029469271115054459",
                          "0.74651736104164418263481672496690957932395750291225126458944141600798268640957475"
                        ],
                        "8": [
                          "0.84915209882485446865524170210966112240031391774499312918041106046787772694219803",
                          "0.84915209882485446865524170210966552256759002241161581959525037814819807696055068"
                        ],
                        "9": [
                          "0.91735989535958445532264982568239982128102913726885626596846281934033266588146090",
                          "0.91735989535958445532264982568240457488994979851083657028149222362194592244826968"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "5.181836425057511536220951517E-33",
                        "omitted_factor_tail_bounds": [
                          "0E+79",
                          "5.1818364250575115362209515173284498200445023668423660718842788559220848223505359E-33"
                        ],
                        "precision": 80,
                        "support": [
                          0,
                          58
                        ]
                      }
                    },
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.00252242786999113015630645040782205874180590892287589484180052042305462138114823678188396261315248540050392105557494340310",
                          "0.00252242786999113015630645040782207181261452522314726751624117302278527316872473314614772077853282167695449220129343444068"
                        ],
                        "1": [
                          "0.0176151050508103498280710656874480585759526774594573425869466122551222331088353321532395028273705440346216227314895971895",
                          "0.0176151050508103498280710656874481498545456609630756008436277322279003109106874243653322007926041772910864407157793600761"
                        ],
                        "10": [
                          "0.958153873158965972453044083211451931111249081709334194420307011752959078742413930085990710908667625748289737216610622913",
                          "0.958153873158965972453044083211456896107889826773926768577596883724114728134968733644240904682805242731714155049060989160"
                        ],
                        "11": [
                          "0.980333049222695241131073038313260210428889319180502203384421514676827588102698059678073140252948022327195105906308400392",
                          "0.980333049222695241131073038313265290354392469041099039503774872094255553741405407973315222239577822180097508128527741436"
                        ],
                        "12": [
                          "0.991386205807651375606832211199201132586910173257603868393359732263779267778596687798828702119545901647260034536304115965",
                          "0.991386205807651375606832211199206269788062726908189373491428182961014243873273904883013015044292964822093070001205415861"
                        ],
                        "13": [
                          "0.996470672066193756624851714361432089176135251863598991616349943223927211901501727351846622597957290019890855735033301675",
                          "0.996470672066193756624851714361437252724160266004977327508827228446144457000618254134651774050410593374793941169121721610"
                        ],
                        "14": [
                          "0.998642373355997566368591551616641255385817220210314348807911657649667047425270490756475993770217872225808040446795627641",
                          "0.998642373355997566368591551616646430187243082201452995971032287667368783038293861203400943867018035561931041616914774830"
                        ],
                        "15": [
                          "0.999508082604313353029958380358526850456995069258418508869630413047107056816153139108577760160148317761260130247534283398",
                          "0.999508082604313353029958380358532029744384647681458649223850580428694745681545408814075779158048570802720515653191445717"
                        ],
                        "16": [
                          "0.999831598696030519055547391238344714042191967384490477511262579435756315120854061310925225879418208851362242132209527022",
                          "0.999831598696030519055547391238349895005989013959788234461953870622572673129698958775359016828560278577575170992379057721"
                        ],
                        "17": [
                          "0.999945380149872583714695690958980779246153347261184052903102554780561477021095580572230845531984136098079047098318607912",
                          "0.999945380149872583714695690958985960799547275851292404037573240005844064398556088876535772203814720230378789296371757703"
                        ],
                        "18": [
                          "0.999983172534725168181160172240789470150712851319323307742301010839605005791843936607652488303569469648051996939874329291",
                          "0.999983172534725168181160172240794651899940736328345600701937321884605087961383170990593978024016914403120226921588759225"
                        ],
                        "19": [
                          "0.999995064043111300129197264410617624474975458537118237764388979692047600086770643973206140968175961835108670830626280918",
                          "0.999995064043111300129197264410622806285823194850275922834107523686389264676372646913482406062585833261228409554306145773"
                        ],
                        "2": [
                          "0.0627656191859458549852091837800494565807368845509853737804621258741422181072414312137251359437625424115399280680406804675",
                          "0.0627656191859458549852091837800497818219086235738119951482214100823254821228221249223063720549230232845338276632261414160"
                        ],
                        "20": [
                          "0.999998618508047157857481867454978432590548911199198108792605817823528254091161140857061953798799320656866291401389476057",
                          "0.999998618508047157857481867454983614419815303388573081644137867604583052198011858983772687691259021109046464986369373220"
                        ],
                        "21": [
                          "0.999999630328298606684842658865327769267784025398198495181882341946083007878376990304619963527085010818920271405147873619",
                          "0.999999630328298606684842658865332951102293504622141852012140230209191814056970497127510336774714805262249624570824235764"
                        ],
                        "22": [
                          "0.999999905250851288075650110184894779245161370797417457932269977524101343377402835987598556998605987934488715974357011789",
                          "0.999999905250851288075650110184899961081095453718915038286585767192973255663470234268195408334256846883320718285495328010"
                        ],
                        "23": [
                          "0.999999976699426663820658120247418312709670979126450848599676424508171763088440511949557622738841282650207786080347685496",
                          "0.999999976699426663820658120247423494545975296878348931615341330471712021370771487761225246829866968529332798681619154628"
                        ],
                        "24": [
                          "0.999999994493478116955425160506633806610994481129782069983087082372181688597971659804557583999598922272358117494116326452",
                          "0.999999994493478116955425160506638988447391004745649354278269757415145647717078570425483816558983040651586051760848252756"
                        ],
                        "25": [
                          "0.999999998747590095064572917754436913598176998203322458263097552268718742580193557814667995534198608112166712800114696288",
                          "0.999999998747590095064572917754442095434595565931594182003269558043533334793496056473581699754752459653598844995748102625"
                        ],
                        "26": [
                          "0.999999999725483084164019219089129974527130248244275082091621110285225167745785701663833439831165044141274960427962487614",
                          "0.999999999725483084164019219089135156363553883254057529710712766506012342032582663570981579265365265532158959325036338964"
                        ],
                        "27": [
                          "0.999999999941936834473048972746450702856293185019994124866899934501911548403496799401815287067965473190243238733310454091",
                          "0.999999999941936834473048972746455884692717941657704264119963202062777051029672334681687459367720849730706389000268829121"
                        ],
                        "28": [
                          "0.999999999988135190008021663950960168335052608218989580266195256271122068161695440469088412459421872850867487431840727844",
                          "0.999999999988135190008021663950965350171477604249021208398049585334237988661188135390078670070108746468233174779856755081"
                        ],
                        "29": [
                          "0.999999999997655036412718048940854372583983593920699213512265440378275588667297966481820185897061832099350555152424318298",
                          "0.999999999997655036412718048940859554420408639281017702452639567220027204935009493414018590513372089151154097474853111604"
                        ],
                        "3": [
                          "0.152807979894182348942542457756693920636143689789190452740965011855692581990726026223367969394865371984402302163872181250",
                          "0.152807979894182348942542457756694712462099944919153465802404093808576684890510008857363003438916913536631370764193254767"
                        ],
                        "30": [
                          "0.999999999999551271595314622654733905922141195033119986037599621844502614225802657910333592983744778033352762101559672808",
                          "0.999999999999551271595314622654739087758566250219419014632480897852093607589204483239439903029649757104418010628892607467"
                        ],
                        "31": [
                          "0.999999999999916779026869708235233532470443649259622313006453238394484449343392810323208824006426973913774632107445824804",
                          "0.999999999999916779026869708235238714306868706339921064062692263316217251540389526248690831318029649383461082103091487545"
                        ],
                        "32": [
                          "0.999999999999985027702780976222544049062609019064458956134812557815623117726112624454176013327574629605781993564215123244",
                          "0.999999999999985027702780976222549230899034076498411181990005193516131452928602653931817027866570822017017249769669593689"
                        ],
                        "33": [
                          "0.999999999999997384635381418647966714134261169213117443922217022668328674020577062575366533164120329552146047266469930851",
                          "0.999999999999997384635381418647971895970686226711101273228362855716179099258630052283499352695266860977447831075610721007"
                        ],
                        "34": [
                          "0.999999999999999556059401425323576118804598070376718257766027423679666975700862729408867941518656938083741268772418299284",
                          "0.999999999999999556059401425323581300641023127885954051153288659074667252332321764385704612801073799504322475164687302298"
                        ],
                        "35": [
                          "0.999999999999999926716273697137222889654592706627396982620196880562370394345714919672817596760227736260939592185877846032",
                          "0.999999999999999926716273697137228071491017764138553459289394089459155150118259370662576660552549594333909487511063977726"
                        ],
                        "36": [
                          "0.999999999999999988226553511470261886884660303227353272530763676360544437860992785568897169957434472283943317920002366440",
                          "0.999999999999999988226553511470267068721085360738828485408418275986571488749459065074530022261215357267103039855448690100"
                        ],
                        "37": [
                          "0.999999999999999998157871885498676300381440499813529528866816516708161628447969820896534486690528771328039085537087144840",
                          "0.999999999999999998157871885498681482217865557325056204211770499711357921700163367807872659989608771366882669629428615518"
                        ],
                        "38": [
                          "0.999999999999999999719102677362309826788391954254884566688766250079639681604783894135190904345697124910089377238952664901",
                          "0.999999999999999999719102677362315008624817011766419332076305433441457197127576278957408347603022753409394540205001869340"
                        ],
                        "39": [
                          "0.999999999999999999958230037864483848307266288058497527094723532809254370223633737989349588947347484412948737956643052591",
                          "0.999999999999999999958230037864489030143691345570033531601129594195290135924586478538509082420604675200148594694260141281"
                        ],
                        "4": [
                          "0.287478163066084273443913322618370123864870510639132855291869453984764356133806222986549568158414240611467133103513985955",
                          "0.287478163066084273443913322618371613529687295097613894529831540089472957991293570877003256555695413759917287253542208267"
                        ],
                        "40": [
                          "0.999999999999999999993939154756097784857551642367665707091190422721474663668048983453242064763137832483435763668205081105",
                          "0.999999999999999999993939154756102966693976699879201896636399099709070052806741396956275796442812948554208885828650551882"
                        ],
                        "41": [
                          "0.999999999999999999999141369066722883818094760754168457912574953394704235786457704483090555895804492491395407802243199541",
                          "0.999999999999999999999141369066728065654519818265704674414807236134889274651786463026675863813829716669442400327782383786"
                        ],
                        "42": [
                          "0.999999999999999999999881170523782140121567251011671014640019108600546208935410331795356674926360992465215386771247835570",
                          "0.999999999999999999999881170523787321957992308523207234975781528841006062839319219612765571507249899810593085928451264506"
                        ],
                        "43": [
                          "0.999999999999999999999983926312819621456282346963403033027504510350803409206222503404141733922709763126601579738858268859",
                          "0.999999999999999999999983926312824803292707404474939253895730621111209376877574151909476990438831217159991603219529234802"
                        ],
                        "44": [
                          "0.999999999999999999999997873820929649337766560915620851108216553381119019573897187989120617653686647382390092352285045000",
                          "0.999999999999999999999997873820934831174191618427157072048716369704852513903593640136800137337301177681217573708173138921"
                        ],
                        "45": [
                          "0.999999999999999999999999724838871171863718164275118575403574792614002593294218901792088342269768111938989870198857266465",
                          "0.999999999999999999999999724838876353700143221786654796353666281130552487443330933206303526726586631453356602581997654127"
                        ],
                        "46": [
                          "0.999999999999999999999999965143935794213277866050702019186871134641309409626488843403055550397941375552184129785802109079",
                          "0.999999999999999999999999965143940976049702923562238240138207844694845193906574354024492756670368429797721445668700175085"
                        ],
                        "47": [
                          "0.999999999999999999999999995676191421248542223322082589829900782073909168988960817990662332468796526465599217594674042399",
                          "0.999999999999999999999999995676196603084967280833618810781395705281792291773577743254938141169361633840599613022459908591"
                        ],
                        "48": [
                          "0.999999999999999999999999999474543867948741718779844557029298019758898326851132470838716725378077745836474115439724161023",
                          "0.999999999999999999999999999474549049785166776291380777980812625407844967049634044094344084512292488029812410330729165220"
                        ],
                        "49": [
                          "0.999999999999999999999999999937415600071132089110166832858053968573196492543437537877243524019189873445574959663964090109",
                          "0.999999999999999999999999999937420781907557146621703053809570972747744774007382545647543491706051952223874998880039354724"
                        ],
                        "5": [
                          "0.448604036403143267124007041259498940304320869777229001243415583822123448831838383936367306970048558898118571917252797947",
                          "0.448604036403143267124007041259501264897057131410902366392520982085246110861027374173779828801507895047020303979996304459"
                        ],
                        "50": [
                          "0.999999999999999999999999999992691534217041918886787243473696750529315816900367243930148274763343044822087825301923124439",
                          "0.999999999999999999999999999992696716053466976398323464425214041134713084720136842521129318284355250787012211240118065890"
                        ],
                        "51": [
                          "0.999999999999999999999999999999162891737415904560983075237438914485011763869640642815554366950121388271247138025444938004",
                          "0.999999999999999999999999999999168073573840962072519296188956238623925150333186542814394500868951457969509989762072818829"
                        ],
                        "52": [
                          "0.999999999999999999999999999999905920554030694069264879421616856455817037853734039594252558787187072905482987694964669371",
                          "0.999999999999999999999999999999911102390455751580801100373134184444984211119174136015536988384476986922975520340672460412"
                        ],
                        "53": [
                          "0.999999999999999999999999999999989620968164601594705071720323251005020623826266698194785484411547564436080604309812124919",
                          "0.999999999999999999999999999999994802804589659106241292671840579427909651843187376922843391424046411491509358649456506301"
                        ],
                        "54": [
                          "0.999999999999999999999999999999994656264173057709238146780240908308023494332741847494533234453215160209794987372809789492",
                          "0.999999999999999999999999999999999838100598115220774367731758236757004602617227116132824890634743590738665345781515700558"
                        ],
                        "55": [
                          "0.999999999999999999999999999999994815409772448639616975480591770707586991620621318036781987480621576685720925510809371491",
                          "0.999999999999999999999999999999999997246197506151153196432109099157392766368918120234631028507876145833698598441651717178"
                        ],
                        "56": [
                          "0.999999999999999999999999999999994818139269784753223645452807602185163152532248601663562431965478318399961106747833867454",
                          "0.999999999999999999999999999999999999975694842264759866404324930634983071089263774793976968862834447997347728350733468957"
                        ],
                        "57": [
                          "0.999999999999999999999999999999994818163487510369434475151382815602749150317412433124439579619475153491811249334048439150",
                          "0.999999999999999999999999999999999999999912567880970696102900144052569194366720336384500532031417309431034814035355956877"
                        ],
                        "58": [
                          "0.999999999999999999999999999999994818163574942488463779048482671550179955497633157633928115721144077915177649479949014042",
                          "1"
                        ],
                        "6": [
                          "0.609245356872585007598846869393992958783472325190770703220729834363655386270374687354476036544155112640342361137424452415",
                          "0.609245356872585007598846869393996115793254364714483397051431761282320768084629144799395282245471477133793220183195512931"
                        ],
                        "7": [
                          "0.746517361041644182634816724966905710993104119511123549028002240294692711150545141201212481390042598526236263258411689702",
                          "0.746517361041644182634816724966909579323957502912251264589441416007982686409574108116444747762741605348388780594080705406"
                        ],
                        "8": [
                          "0.849152098824854468655241702109661122400313917744993129180411060467877726942198653845111592246823422536410471949603359639",
                          "0.849152098824854468655241702109665522567590022411615819595250378148198076960549947698312752845167972491726450557605570081"
                        ],
                        "9": [
                          "0.917359895359584455322649825682399821281029137268856265968462819340332665881461597493787320870100463890254687960165150042",
                          "0.917359895359584455322649825682404574889949798510836570281492223621945922448268877307537097824867001336778129266498908302"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "5.181836425057511536220951517E-33",
                        "omitted_factor_tail_bounds": [
                          "0E+119",
                          "5.18183642505751153622095151732844982004450236684236607188427885592208482235052005098582593680945346296783186868187073352E-33"
                        ],
                        "precision": 120,
                        "support": [
                          0,
                          58
                        ]
                      }
                    }
                  ],
                  "initial": 5,
                  "qualified": true,
                  "scale": 1,
                  "time": 4.0
                },
                {
                  "companions": [
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.0024787521766663584230451674307748761945480987006831204931054250642301601073546566",
                          "0.0024787521766663584230451675323762034745004538258078151356266732489892878949446126"
                        ],
                        "1": [
                          "0.017351265236664508961316172015424133361836690904781843451737975449611120751482596",
                          "0.017351265236664508961316172726633424321503176780654705949386712742925015264612287"
                        ],
                        "10": [
                          "0.95737907641746189812597663893431232494686022444498741285422163152217572466404918",
                          "0.95737907641746189812597667817622839454262956880100590189795698041391404632686453"
                        ],
                        "11": [
                          "0.97990803646055520044784585938565634255715296983052085500870086109296579283977753",
                          "0.97990803646055520044784589955100972232956979744325708819038517530446811438398190"
                        ],
                        "12": [
                          "0.99117251648210185160878046961132835136229934252328757608594047587836082692764169",
                          "0.99117251648210185160878051023840038622303991176438268133659927274974514841254059"
                        ],
                        "13": [
                          "0.99637150726127722906767336663856158619544382222764144735235875962546622727588669",
                          "0.99637150726127722906767340747873453878925688760490218586562116387833454873341384"
                        ],
                        "14": [
                          "0.99859964616663810512148460822166154398107717067236453503796659551708282742513454",
                          "0.99859964616663810512148464915316346131763559153655340209234483150487286315664523"
                        ],
                        "15": [
                          "0.99949090172878245554300910485490152709533051005025377011220972987372946748483366",
                          "0.99949090172878245554300914582293503032898707310921388858303429855548818892593779"
                        ],
                        "16": [
                          "0.99982512256458658695108079109236652076317551231696223326505090525747195750722084",
                          "0.99982512256458658695108083207409936870824387869896157101704284869946893608942251"
                        ],
                        "17": [
                          "0.99994308285957628038922373917617769499888551311697698496605367303996930692688688",
                          "0.99994308285957628038922378016274560578327569243651957658198704286793272920594652"
                        ],
                        "18": [
                          "0.99998240295790617820193805520411475307745551338364856886638792896746842340010889",
                          "0.99998240295790617820193809619229435147495296368237224510363510759075399357812119"
                        ],
                        "19": [
                          "0.99999481983106298803753204973925277141805656609943959536123032557615235491796847",
                          "0.99999481983106298803753209072794132379864052302316782463678712802953965601143952"
                        ],
                        "2": [
                          "0.061968804416658960576129185769371904863702467517078012327635626605754002683866419",
                          "0.061968804416658960576129188309405086862511345645195378390666831224732197373615309"
                        ],
                        "20": [
                          "0.99999854489301003098821024809979417692023688191417690330968304455875753437332633",
                          "0.99999854489301003098821028908863541549574679082540649849673273416117535474143502"
                        ],
                        "21": [
                          "0.99999960919642347183126116191709172134943125786124470558066953569664472850342857",
                          "0.99999960919642347183126120290597658455206286734033183388528862162735698295000516"
                        ],
                        "22": [
                          "0.99999989946099077387936595659453650619375699675589956074548403327970487235709281",
                          "0.99999989946099077387936599758343326702196725184440237990034931820904288155234249"
                        ],
                        "23": [
                          "0.99999997518218224397887155520604384137053762429363560991891390221441621423196175",
                          "0.99999997518218224397887159619494370592715969997589904407819123905643920292686528"
                        ],
                        "24": [
                          "0.99999999411248011150374795485892067516473278117806962221227136944809404970067898",
                          "0.99999999411248011150374799584782131565345781200877321012265171926828828327049599"
                        ],
                        "25": [
                          "0.99999999865575159970971829077561111527533961883033378516267716158417673021317111",
                          "0.99999999865575159970971833176451194198776935889666300997332223451913206255296736"
                        ],
                        "26": [
                          "0.99999999970419886621878836829484737068547965828854859199738619053865734879297699",
                          "0.99999999970419886621878840928374824037261048510156065609270773803855755007969154"
                        ],
                        "27": [
                          "0.99999999993718714766524838552134431633217744483481854907176597475076415292182273",
                          "0.99999999993718714766524842651024519556924184648042679967479340548731876953007469"
                        ],
                        "28": [
                          "0.99999999998711320797520410349845080468504125623759068273056164279621561094943253",
                          "0.99999999998711320797520414448735168596851999534732668758524033422633903084087110"
                        ],
                        "29": [
                          "0.99999999999744273769450528652819697468908204480368146900479522928837798157583455",
                          "0.99999999999744273769450532751709785639595685373358183680809142293096391249138071"
                        ],
                        "3": [
                          "0.15120388277664786380575521327726744786743402074167035007943092891803976654863406",
                          "0.15120388277664786380575521947494841194452768337427672327322706818834656159162136"
                        ],
                        "30": [
                          "0.99999999999950864363836552313414620868989020251689962625964194658681045570111495",
                          "0.99999999999950864363836556412304709048144422541083286665266164067188888882148263"
                        ],
                        "31": [
                          "0.99999999999990849640169331086432993139972403949365152766380582735424899908020147",
                          "0.99999999999990849640169335185323081320766758767094596920322361829916469069182494"
                        ],
                        "32": [
                          "0.99999999999998346879481727106373937940781788392679250917708655499814372596378018",
                          "0.99999999999998346879481731205264026121883446809471717593145398910427890354251413"
                        ],
                        "33": [
                          "0.99999999999999710013902162746363200631838040109645450581586486911521549448806722",
                          "0.99999999999999710013902166845253288812995571908085739533658678379611785133354854"
                        ],
                        "34": [
                          "0.99999999999999950567035180800478952871436202177345368169329633631234580658058846",
                          "0.99999999999999950567035184899369041052603593984311743405513962991820707741431933"
                        ],
                        "35": [
                          "0.99999999999999991804715126752613081826795887103236782612942744497471100293930638",
                          "0.99999999999999991804715130851503170007964969197379058354974868925342237331388005"
                        ],
                        "36": [
                          "0.99999999999999998677661784411302103319355834590885351686878262975177186899909270",
                          "0.99999999999999998677661788510192191500525198399556944179885019914262492263047351"
                        ],
                        "37": [
                          "0.99999999999999999792193674842440863561392582832125660185354292998588984727905804",
                          "0.99999999999999999792193678941330951742561992324234439178519098453006317387100218"
                        ],
                        "38": [
                          "0.99999999999999999968172394384199615178556279922847814158797876686496110700747361",
                          "0.99999999999999999968172398483089703359725696628130885757250795064386921354055935"
                        ],
                        "39": [
                          "0.99999999999999999995246043544470192350427617936805068616250735715404899311953753",
                          "0.99999999999999999995246047643360280531597035751807262153978748389214706579741429"
                        ],
                        "4": [
                          "0.28505650031663121865019425453911076237303135057855885670712388238646841234578553",
                          "0.28505650031663121865019426622326339956755218996789874059706742363376810791863042"
                        ],
                        "40": [
                          "0.99999999999999999999307090918510778926208318638898656784868664569741217603634711",
                          "0.99999999999999999999307095017400867107377736620358718613487941387938874363594255"
                        ],
                        "41": [
                          "0.99999999999999999999901390534224035498273787034326986760763971231351410524368509",
                          "0.99999999999999999999901394633114123679443205040146736631952701338971679405133693"
                        ],
                        "42": [
                          "0.99999999999999999999986290479325929294283139662245319614463300754438580941616194",
                          "0.99999999999999999999986294578216017475452557671545024920304809903404937268210756"
                        ],
                        "43": [
                          "0.99999999999999999999998136983293635405354212121954854431258556036729814023092614",
                          "0.99999999999999999999998141082183723586523630131740134914028359935651438365384300"
                        ],
                        "44": [
                          "0.99999999999999999999999752415652868056863903821006154633548818120678618534203035",
                          "0.99999999999999999999999756514542956238033321830857649913172480394594143060453421"
                        ],
                        "45": [
                          "0.99999999999999999999999967806634099077065196047546327993854186398538459135684423",
                          "0.99999999999999999999999971905524187258234614057406651913058363122453170353129304"
                        ],
                        "46": [
                          "0.99999999999999999999999995901109911818830581990138524519111408347824525301095037",
                          "1"
                        ],
                        "5": [
                          "0.44567964136461124446352110405332273977974814638282506466035542654858278730236730",
                          "0.44567964136461124446352112232124138471518159788024516138567585016827396351104129"
                        ],
                        "6": [
                          "0.60630278241259127027684795356753471718646494218709127261358697071069716225894906",
                          "0.60630278241259127027684797841921936986281100579259158217428427670277981910345216"
                        ],
                        "7": [
                          "0.74397976045371700668827096743685926924936505287646230800207115142108091222173343",
                          "0.74397976045371700668827099793177192856077906971745994285023435658949912389694720"
                        ],
                        "8": [
                          "0.84723749398456130899683822783885268329654013589349058454343428695386872469382170",
                          "0.84723749398456130899683826256618634758425511766111121335719691650453860249206848"
                        ],
                        "9": [
                          "0.91607598300512417720254973477351495932799019123817610223767637730906059967521388",
                          "0.91607598300512417720254977232246262693323914962354539369517195644789825488881601"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "4.098890088181169418009861475E-26",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "4.0988900881811694180098614754808885916521754746989048923066871412881744917422891E-26"
                        ],
                        "precision": 80,
                        "support": [
                          0,
                          46
                        ]
                      }
                    },
                    {
                      "bounds": null,
                      "cdf": {
                        "0": [
                          "0.00247875217666635842304516743077487619454809870068312049310542506423016010735465778248407924891124185028945469933124008503",
                          "0.00247875217666635842304516753237620347450045382580781513562667324898928789494461123615810786787013103460208921262126145635"
                        ],
                        "1": [
                          "0.0173512652366645089613161720154241333618366909047818434517379754496111207514826044773885547423786929520261828953186805952",
                          "0.0173512652366645089613161727266334243215031767806547059493867127429250152646122786531067550750909172422146244883488301944"
                        ],
                        "10": [
                          "0.957379076417461898125976638934312324946860224444987412854221631522175724664049566719322288646627130873797329042844849078",
                          "0.957379076417461898125976678176228394542629568801005901897956980413914046326864103218072393698343010055941782687335331971"
                        ],
                        "11": [
                          "0.979908036460555200447845859385656342557152969830520855008700861092965792839777926491967198017510812646609952117909460260",
                          "0.979908036460555200447845899551009722329569797443257088190385175304468114383981463315642396428865510098226537421892002331"
                        ],
                        "12": [
                          "0.991172516482101851608780469611328351362299342523287576085940475878360826927642106378289652702952653533016263655441765850",
                          "0.991172516482101851608780510238400386223039911764382681336599272749745148412540143364427397794126760119368914789170337512"
                        ],
                        "13": [
                          "0.996371507261277229067673366638561586195443822227641447352358759625466227275887112479669247173156580095973022826610522276",
                          "0.996371507261277229067673407478734538789256887604902185865621163878334548733413380310020475347324260129126935112529569134"
                        ],
                        "14": [
                          "0.998599646166638105121484608221661543981077170672364535037966595517082827425134972237403359088958262908668776757111417886",
                          "0.998599646166638105121484649153163461317635591536553402092344831504872863156644767572417508584408902990451800965397811257"
                        ],
                        "15": [
                          "0.999490901728782455543009104854901527095330510050253770112209729873729467484834116140497003855278936033747078329311776130",
                          "0.999490901728782455543009145822935030328987073109213888583034298555488188925937322477376321879242760134981747306545108108"
                        ],
                        "16": [
                          "0.999825122564586586951080791092366520763175512316962233265050905257471957507221295104157120642649188455651441418886910470",
                          "0.999825122564586586951080832074099368708243878698961571017042848699468936089422030566735876864805456564180477184475344426"
                        ],
                        "17": [
                          "0.999943082859576280389223739176177694998885513116976984966053673039969306926887358267801867744073983428088275450501663766",
                          "0.999943082859576280389223780162745605783275692436519576581987042867932729205946045186509837447945231774485911259038957245"
                        ],
                        "18": [
                          "0.999982402957906178201938055204114753077455513383648568866387928967468423400109379322350116777882248418900553461039914864",
                          "0.999982402957906178201938096192294351474952963682372245103635107590753993578120716726434490975658490177921055950560161518"
                        ],
                        "19": [
                          "0.999994819831062988037532049739252771418056566099439595361230325576152354917968964918523248051716437363367588622262520474",
                          "0.999994819831062988037532090727941323798640523023167824636787128029539656011439034054831749984410045463216364800514226026"
                        ],
                        "2": [
                          "0.0619688044166589605761291857693719048637024675170780123276356266057540026838664445621019812227810462572363674832810021261",
                          "0.0619688044166589605761291883094050868625113456451953783906668312247321973736152809039526966967532758650522303155315364084"
                        ],
                        "20": [
                          "0.999998544893010030988210248099794176920236881914176903309683044558757534373326840597375187433866694046707699170629302155",
                          "0.999998544893010030988210289088635415495746790825406498496732734161175354741434529253350927687035512048804957455500445379"
                        ],
                        "21": [
                          "0.999999609196423471831261161917091721349431257861244705580669535696644728503429090791332884400195338813376302184448382635",
                          "0.999999609196423471831261202905976584552062867340331833885288621627356982950004670738642121316357073930401698214067936623"
                        ],
                        "22": [
                          "0.999999899460990773879365956594536506193756996755899560745484033279704872357093340844230438118284969204285921188217222767",
                          "0.999999899460990773879365997583433267021967251844402379900349318209042881552341982052812446851626590807200809330040888782"
                        ],
                        "23": [
                          "0.999999975182182243978871555206043841370537624293635609918913902214416214231962275640638495609960524958436256580504746279",
                          "0.999999975182182243978871596194943705927159699975899044078191239056439202926864758917378618730392551731583186142903398041"
                        ],
                        "24": [
                          "0.999999994112480111503747954858920675164732781178069622212271369448094049700679509339740509982879413896973840428576627155",
                          "0.999999994112480111503747995847821315653457812008773210122651719268288283270495453133520161700084041962678780346119025356"
                        ],
                        "25": [
                          "0.999999998655751599709718290775611115275339618830333785162677161584176730213171645427524993432379947242222860552113878565",
                          "0.999999998655751599709718331764511941987769358896663009973322234519132062552966819745394132012809999618141722954890775912"
                        ],
                        "26": [
                          "0.999999999704198866218788368294847370685479658288548591997386190538657348792977522986244489613033916475741865196007090427",
                          "0.999999999704198866218788409283748240372610485101560656092707738038557550079690981271211202084977528307863940479991949117"
                        ],
                        "27": [
                          "0.999999999937187147665248385521344316332177444834818549071765974750764152921823273554848822097623687416523866227983359730",
                          "0.999999999937187147665248426510245195569241846480426799674793405487318769530074128276948328767681423572246655485569987608"
                        ],
                        "28": [
                          "0.999999999987113207975204103498450804685041256237590682730561642796215610949433077248121179058607209760977152163406846008",
                          "0.999999999987113207975204144487351685968519995347326687585240334226339030840870516921034855913975115414614380129622424428"
                        ],
                        "29": [
                          "0.999999999997442737694505286528196974689082044803681469004795229288377981575835105598453390843638283349484728563839291444",
                          "0.999999999997442737694505327517097856395956853733581836808091422930963912491380114571535516702863465450966323159426376874"
                        ],
                        "3": [
                          "0.151203882776647863805755213277267447867434020741670350079430928918039766548634124731528834183585752867656736659205645188",
                          "0.151203882776647863805755219474948411944527683374276723273227068188346561591621285405644579940077993110727441969896948837"
                        ],
                        "30": [
                          "0.999999999999508643638365523134146208689890202516899626259641946586810455701115511268519833200644498067186243843925780531",
                          "0.999999999999508643638365564123047090481444225410832866652661640671888888821482034101635648860641135458236711765387167364"
                        ],
                        "31": [
                          "0.999999999999908496401693310864329931399724039493651527663805827354248999080202041398210112366516668657709117769103810676",
                          "0.999999999999908496401693351853230813207667587670945969203223618299164690691824341107461480891178749008030980527831191331"
                        ],
                        "32": [
                          "0.999999999999983468794817271063739379407817883926792509177086554998143725963780765797527039710117700643432156630074691327",
                          "0.999999999999983468794817312052640261218834468094717175931453989104278903542513523671053824396904551548617405920789445825"
                        ],
                        "33": [
                          "0.999999999999997100139021627463632006318380401096454505815864869115215494488067806597402844681681524640836345513887578719",
                          "0.999999999999997100139021668452532888129955719080857395336586783796117851333547920500797886852491061101451301446781855734"
                        ],
                        "34": [
                          "0.999999999999999505670351808004789528714362021773453681693296336312345806580589049091498574970781022993319437669854558845",
                          "0.999999999999999505670351848993690410526035939843117434055139629918207077414318696411929191991712209846069047716074633954"
                        ],
                        "35": [
                          "0.999999999999999918047151267526130818267958871032367826129427444974711002939306976376200700163198079853745110610877469723",
                          "0.999999999999999918047151308515031700079649691973790583549748689253422373313879400853837415729864406773717804219381967363"
                        ],
                        "36": [
                          "0.999999999999999986776617844113021033193558345908853516868782629751771868999093297590317721028600922663816056101047954870",
                          "0.999999999999999986776617885101921915005251983995569441798850199142624922630472851594155453019556439594992596969933189600"
                        ],
                        "37": [
                          "0.999999999999999997921936748424408635613925828321256601853542929985889847279058646976390751439206789065449182396751276784",
                          "0.999999999999999997921936789413309517425619923242344391785190984530063173871001519281774594201668661133577698497049604017"
                        ],
                        "38": [
                          "0.999999999999999999681723943841996151785562799228478141587978766864961107007474228458402282556670873234128097075020222350",
                          "0.999999999999999999681723984830897033597256966281308857572507950643869213540558677337714458598844275060722714527646932610"
                        ],
                        "39": [
                          "0.999999999999999999952460435444701923504276179368050686162507357154048993119538164071019441190126886183155622410138521667",
                          "0.999999999999999999952460476433602805315970357518072621539787483892147065797413624730935976198409754126437332378508060087"
                        ],
                        "4": [
                          "0.285056500316631218650194254539110762373031350578558856707123882386468412345785644985669113624792812783287290423092609781",
                          "0.285056500316631218650194266223263399567552189967898740597067423633768107918630292158182404805065068979240259451445067478"
                        ],
                        "40": [
                          "0.999999999999999999993070909185107789262083186388986567848686645697412176036347754412912014985145288125509751210406266564",
                          "0.999999999999999999993070950174008671073777366203587186134879413879388743635941866839919203838344575986294525056137229209"
                        ],
                        "41": [
                          "0.999999999999999999999013905342240354982737870343269867607639712313514105243685743243432879442952859141464013961664960938",
                          "0.999999999999999999999013946331141236794432050401467366319527013389716794051336243733916749346627720648712650813839058837"
                        ],
                        "42": [
                          "0.999999999999999999999862904793259292942831396622453196144633007544385809416162598790650145794068226429457480068987631562",
                          "0.999999999999999999999862945782160174754525576715450249203048099034049372682106869004487827276382455600486668779225034499"
                        ],
                        "43": [
                          "0.999999999999999999999981369832936354053542121219548544312585560367298140230926811192587438773293626516154242781637306533",
                          "0.999999999999999999999981410821837235865236301317401349140283599356514383653842305088753559080534279082129555006953310174"
                        ],
                        "44": [
                          "0.999999999999999999999997524156528680568639038210061546335488181206786185342031021974669796906824362891612892242453171300",
                          "0.999999999999999999999997565145429562380333218308576499131724803945941430604533500918426158872009527738717221310734438675"
                        ],
                        "45": [
                          "0.999999999999999999999999678066340990770651960475463279938541863985384591356844916745614111324628461075007378837228619935",
                          "0.999999999999999999999999719055241872582346140574066519130583631224531703531292327029049172177539560892928910151238589142"
                        ],
                        "46": [
                          "0.999999999999999999999999959011099118188305819901385245191114083478245253010951076933128587118255082577189268393068895842",
                          "1"
                        ],
                        "5": [
                          "0.445679641364611244463521104053322739779748146382825064660355426548582787302367469290637448954241284682043954939756967292",
                          "0.445679641364611244463521122321241384715181597880245161385675850168273963511041100261227794643049560021455640429302809847"
                        ],
                        "6": [
                          "0.606302782412591270276847953567534717186464942187091272613586970710697162258949293595605784283689756580800619456421324804",
                          "0.606302782412591270276847978419219369862811005792591582174284276702779819103451908364273184481034051063671021407160552217"
                        ],
                        "7": [
                          "0.743979760453717006688270967436859269249365052876462308002071151421080912221733714428435785994645589636877760470705059814",
                          "0.743979760453717006688270997931771928560779069717459942850234356589499123896946886738312090056449329099855633673895759963"
                        ],
                        "8": [
                          "0.847237493984561308996838227838852683296540135893490584543434286953868724693822030053058287277862464428935616231417861070",
                          "0.847237493984561308996838262566186347584255117661111213357196916504538602492068120518841269238010787626994092873947165773"
                        ],
                        "9": [
                          "0.916075983005124177202549734773514959327990191238176102237676377309060599675214240469473288133340380956974186738559728575",
                          "0.916075983005124177202549772322462626933239149623545393695171956447898254888815609705860722025718426645086399007314769647"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "4.098890088181169418009861475E-26",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "4.09889008818116941800986147548088859165217547469890489230668714128817449174228107316069311040839910489909928027482907197E-26"
                        ],
                        "precision": 120,
                        "support": [
                          0,
                          46
                        ]
                      }
                    }
                  ],
                  "initial": "stationary",
                  "qualified": true,
                  "scale": 1,
                  "time": 0.0
                },
                {
                  "companions": [
                    {
                      "bounds": [
                        4582,
                        5092
                      ],
                      "cdf": {
                        "4090": [
                          "3.0351451757510505642710285753995536289922291121397605586922651372818321868104286E-29",
                          "1.9676639792710708556237894455569597003385907630922045589037145609276091787293067E-28"
                        ],
                        "4582": [
                          "0.00012585680515459865004062918883917401633635260170210199690022750120928337330431471",
                          "0.00012585680515459865004062936583840234389955378609276260920189395430277880701472566"
                        ],
                        "4837": [
                          "0.51557406887995586077033939617801530798570725712791202888834982657118031362052327",
                          "0.51557406887995586077033943970308226866641097656910148924957533460347014644532186"
                        ],
                        "5092": [
                          "0.99988067262095514900846427332144676657286456352592818127021062150465385287930235",
                          "0.99988067262095514900846435757564028234609025600292249695083925395922763346393949"
                        ],
                        "5578": [
                          "0.99999999999999999999999991590218625869921941091204727069954811268975013332719770",
                          "1"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "8.426422786529937023366201930E-26",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "8.4097813741300780589087952729300451887310249866672734936101907397922063630789519E-26"
                        ],
                        "precision": 80,
                        "support": [
                          4090,
                          5578
                        ]
                      }
                    },
                    {
                      "bounds": [
                        4582,
                        5092
                      ],
                      "cdf": {
                        "4090": [
                          "3.03514517575105056427102857539955362899222911213976055869226513728183218681072095093576999729632838352517659213337314866E-29",
                          "1.96766397927107085562378944555695970033859076309220455890371456092760917872913615149523785121145550457807422879874178645E-28"
                        ],
                        "4582": [
                          "0.000125856805154598650040629188839174016336352601702101996900227501209283373304322512801913883377761007051210765966982318448",
                          "0.000125856805154598650040629365838402343899553786092762609201893954302778807014718307751938466027880527415279647720766476765"
                        ],
                        "4837": [
                          "0.515574068879955860770339396178015307985707257127912028888349826571180313620547407943262997141551681650404338593529596550",
                          "0.515574068879955860770339439703082268666410976569101489249575334603470146445297906536518230023872210731262563754310870627"
                        ],
                        "5092": [
                          "0.999880672620955149008464273321446766572864563525928181270210621504653852879356167170466436863292285615834437617937436158",
                          "0.999880672620955149008464357575640282346090256002922496950839253959227633463885686790625378818559810552292943459499931741"
                        ],
                        "5578": [
                          "0.999999999999999999999999915902186258699219410912047270699548112689750133327265063898092602077936369218648156304222360512",
                          "1"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "8.426422786529937023366201930E-26",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "8.40978137413007805890879527293004518873102498666727349361019073979220636307813518436957776329838390172209751016216968278E-26"
                        ],
                        "precision": 120,
                        "support": [
                          4090,
                          5578
                        ]
                      }
                    }
                  ],
                  "initial": 0,
                  "qualified": true,
                  "scale": 2048,
                  "time": 0.5
                },
                {
                  "companions": [
                    {
                      "bounds": [
                        10250,
                        11005
                      ],
                      "cdf": {
                        "10250": [
                          "0.00012948590372644953169076025255740176659034676318908433619471850813814059117566951",
                          "0.00012948590372644953169076154909507033636680166771280123658621477827021384572608006"
                        ],
                        "10627": [
                          "0.51031912128145731768366479487271519314687891107884507332336012430165838095404046",
                          "0.51031912128145731768366482943374597752559123506098127753639104233473588502368338"
                        ],
                        "11005": [
                          "0.99987933490983177475922625016449887849792698810317466972196273975495352920104129",
                          "0.99987933490983177475922631664497926901780033792285334058326720051398195454238518"
                        ],
                        "11721": [
                          "0.99999999999999999999999993479974737005233781466483215364586004822187985078879201",
                          "1"
                        ],
                        "9529": [
                          "1.4828842858193191132279995114683728364552943979127616615777872685984259923381478E-28",
                          "1.4363835835167267753573718608764238190177388929469261943814720773803071236023113E-27"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "6.648834778480450007287206666E-26",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "6.5200252629947662185335167846354139951778120149211134945390552070278197818904948E-26"
                        ],
                        "precision": 80,
                        "support": [
                          9529,
                          11721
                        ]
                      }
                    },
                    {
                      "bounds": [
                        10250,
                        11005
                      ],
                      "cdf": {
                        "10250": [
                          "0.000129485903726449531690760252557401766590346763189084336194718508138140591175680185386401379321977269356909057217380161453",
                          "0.000129485903726449531690761549095070336366801667712801236586214778270213845726071814122249807755491274945064438953474662531"
                        ],
                        "10627": [
                          "0.510319121281457317683664794872715193146878911078845073323360124301658380954068467807195890424269864264713115226224952801",
                          "0.510319121281457317683664829433745977525591235060981277536391042334735885023658110401072916894891055488348509782512879080"
                        ],
                        "11005": [
                          "0.999879334909831774759226250164498878497926988103174669721962739754953529201100857841820758788339210604142931398809079468",
                          "0.999879334909831774759226316644979269017800337922853340583267200513981954542327081693061190646573377444634156366640438793"
                        ],
                        "11721": [
                          "0.999999999999999999999999934799747370052337814664832153645860048221879850788865054609447929721802181104536992212288886709",
                          "1"
                        ],
                        "9529": [
                          "1.48288428581931911322799951146837283645529439791276166157778726859842599233836548551644731995593516617335454272266964406E-28",
                          "1.43638358351672677535737186087642381901773889294692619438147207738030712360217042817994942077080298329614362990797153776E-27"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "6.648834778480450007287206666E-26",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "6.52002526299476621853351678463541399517781201492111349453905520702781978188954630077877111060489453007457239788346476537E-26"
                        ],
                        "precision": 120,
                        "support": [
                          9529,
                          11721
                        ]
                      }
                    }
                  ],
                  "initial": 0,
                  "qualified": true,
                  "scale": 2048,
                  "time": 2.0
                },
                {
                  "companions": [
                    {
                      "bounds": [
                        11663,
                        12467
                      ],
                      "cdf": {
                        "10894": [
                          "1.4119500863942573917879264280467883113197429506921486855186753092351026607414140E-28",
                          "1.4559477343402406938381799393336304667588869352075341978050172115946378579172413E-27"
                        ],
                        "11663": [
                          "0.00012826534500430534152267403357815819884235864850378129104901868995420570613901933",
                          "0.00012826534500430534152267535640930832403699046131041730516120722141689572138263170"
                        ],
                        "12065": [
                          "0.50991208519247823671635877747645352757176491651830459704936418831086737221682096",
                          "0.50991208519247823671635881090655465986688914908776858161997435212773537227319925"
                        ],
                        "12467": [
                          "0.99987618060854741762449918718768814752648573789734222127775794638929859546758763",
                          "0.99987618060854741762449925147677083361082272716499594737070689587970203807451771"
                        ],
                        "13230": [
                          "0.99999999999999999999999993701787163080941636289143077175377209035243215203210571",
                          "1"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "6.429688109456619587099545555E-26",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "6.2982128369190583637108569228246227909647567847967821709897498477250783876859902E-26"
                        ],
                        "precision": 80,
                        "support": [
                          10894,
                          13230
                        ]
                      }
                    },
                    {
                      "bounds": [
                        11663,
                        12467
                      ],
                      "cdf": {
                        "10894": [
                          "1.41195008639425739178792642804678831131974295069214868551867530923510266074156391525509227822348379409459603633346061476E-28",
                          "1.45594773434024069383817993933363046675888693520753419780501721159463785791704177654319748043913136338325394353892917823E-27"
                        ],
                        "11663": [
                          "0.000128265345004305341522674033578158198842358648503781291049018689954205706139027906897818715299803891161221924694889723399",
                          "0.000128265345004305341522675356409308324036990461310417305161207221416895721382621679838620374206466406956794257654455637614"
                        ],
                        "12065": [
                          "0.509912085192478236716358777476453527571764916518304597049364188310867372216846881301555362317384447114068642067677311174",
                          "0.509912085192478236716358810906554659866889149087768581619974352127735372273172068813321756347121297874779213035254582596"
                        ],
                        "12467": [
                          "0.999876180608547417624499187187688147526485737897342221277757946389298595467646229266241742716379180247883061394413272424",
                          "0.999876180608547417624499251476770833610822727164995947370706895879702038074459098920875735899077941881179817588972650139"
                        ],
                        "13230": [
                          "0.999999999999999999999999937017871630809416362891430771753772090352432152032178290102501522749216123146810061192046375612",
                          "1"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "6.429688109456619587099545555E-26",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "6.29821283691905836371085692282462279096475678479678217098974984772507838768531899388079536171923173245753590629081647864E-26"
                        ],
                        "precision": 120,
                        "support": [
                          10894,
                          13230
                        ]
                      }
                    }
                  ],
                  "initial": 0,
                  "qualified": true,
                  "scale": 2048,
                  "time": 4.0
                },
                {
                  "companions": [
                    {
                      "bounds": [
                        10735,
                        11359
                      ],
                      "cdf": {
                        "10735": [
                          "0.00013026514881847239331516108013591628752203866059225963167525899660010996735122064",
                          "0.00013026514881847239331524087062267687089295651605213178729071623723719543335850120"
                        ],
                        "11047": [
                          "0.50829266519999013495864075487064240048046291321115464877999983120146404971012307",
                          "0.50829266519999013495864091784759916806385161238036022266708175116074043885967957"
                        ],
                        "11359": [
                          "0.99987501253253957785639982566888377417550757616198925984611770660611002579935836",
                          "0.99987501253253957785640006911814661602154879529631418732094737025208974315474183"
                        ],
                        "12309": [
                          "0.99999999999999999999999983629943892223590744201476667927486028030172611926894024",
                          "1"
                        ],
                        "9781": [
                          "4.7876013979280103833460955671710251684744306781850100747091414132373355992588027E-55",
                          "7.9769162282632908548816955942569676466961995985830908505328309621932143659175916E-26"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "2.434697226298080611457597514E-25",
                        "omitted_factor_tail_bounds": [
                          "7.9602747336463311968897287285841706630106452891239153928438953971366519313948925E-26",
                          "8.4097813741300780589087952729300451887310249866672734936101907397922063630789519E-26"
                        ],
                        "precision": 80,
                        "support": [
                          9781,
                          12309
                        ]
                      }
                    },
                    {
                      "bounds": [
                        10735,
                        11359
                      ],
                      "cdf": {
                        "10735": [
                          "0.000130265148818472393315161080135916287522038660592259631675258996600109967351238169239027441616754290370543757605509350655",
                          "0.000130265148818472393315240870622676870892956516052131787290716237237195433358483031925489572090611829007746881245067120590"
                        ],
                        "11047": [
                          "0.508292665199990134958640754870642400480462913211154648779999831201464049710174991230163864704833172795038180679011893128",
                          "0.508292665199990134958640917847599168063851612380360222667081751160740438859627374610099748980698587036332165095235261966"
                        ],
                        "11359": [
                          "0.999875012532539577856399825668883774175507576161989259846117706606110025799463831539791724759056994557336964974404497754",
                          "0.999875012532539577856400069118146616021548795296314187320947370252089743154636625774759282409685872762644322143472181735"
                        ],
                        "12309": [
                          "0.999999999999999999999999836299438922235907442014766679274860280301726119269057499294310137670602458600629695978590349331",
                          "1"
                        ],
                        "9781": [
                          "4.78760139792801038334609556717102516847443067818501007470914141323733559925968308797216665972432265047923242706824809718E-55",
                          "7.97691622826329085488169559425696764669619959858309085053283096219321436591677085139407356140489898318101462200946025904E-26"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "2.434697226298080611457597514E-25",
                        "omitted_factor_tail_bounds": [
                          "7.96027473364633119688972872858417066301064528912391539284389539713665193139407452834869019105264762818549104791688437768E-26",
                          "8.40978137413007805890879527293004518873102498666727349361019073979220636307813518436957776329838390172209751016216968278E-26"
                        ],
                        "precision": 120,
                        "support": [
                          9781,
                          12309
                        ]
                      }
                    }
                  ],
                  "initial": 5,
                  "qualified": true,
                  "scale": 2048,
                  "time": 0.5
                },
                {
                  "companions": [
                    {
                      "bounds": [
                        11615,
                        12411
                      ],
                      "cdf": {
                        "10538": [
                          "1.8277297031780871725015023507495073847737141938630520787336557297343730799448769E-58",
                          "5.1941165946378681840086387611857474540598545477412484054070881606093639231464216E-26"
                        ],
                        "11615": [
                          "0.00012897493212683034431874845144486772246718525032761859803332797518639670205373993",
                          "0.00012897493212683034431880040755298862609072463518618956471311868144298270588437929"
                        ],
                        "12013": [
                          "0.51037699802312187446152111860610947772757335630343160094962787480565572330709443",
                          "0.51037699802312187446152122967614684291790904004735028625018472274437751816463303"
                        ],
                        "12411": [
                          "0.99987696707103577216931901059940106068214846095257904421087243064230799233131650",
                          "0.99987696707103577216931917837963665474160568357838751294237065259998174638035962"
                        ],
                        "13482": [
                          "0.99999999999999999999999988414667657860845083861301974444272389509035173229386667",
                          "1"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "1.677944888302121411405010593E-25",
                        "omitted_factor_tail_bounds": [
                          "5.0653070791443886976051815711796148237895930394952838448230950775014882663186359E-26",
                          "6.5200252629947662185335167846354139951778120149211134945390552070278197818904948E-26"
                        ],
                        "precision": 80,
                        "support": [
                          10538,
                          13482
                        ]
                      }
                    },
                    {
                      "bounds": [
                        11615,
                        12411
                      ],
                      "cdf": {
                        "10538": [
                          "1.82772970317808717250150235074950738477371419386305207873365572973437307994528800444057788657379435835355785620259681227E-58",
                          "5.19411659463786818400863876118574745405985454774124840540708816060936392314598962096239917720779581083869092245283186076E-26"
                        ],
                        "11615": [
                          "0.000128974932126830344318748451444867722467185250327618598033327975186396702053755751607942861892611039276294859119746865000",
                          "0.000128974932126830344318800407552988626090724635186189564713118681442982705884365654585264874263415815634318804180424546977"
                        ],
                        "12013": [
                          "0.510376998023121874461521118606109477727573356303431600949627874805655723307133539022664325990381587502923541782669929574",
                          "0.510376998023121874461521229676146842917909040047350286250184722744377518164596686364452424717230907698909141944695266007"
                        ],
                        "12411": [
                          "0.999876967071035772169319010599401060682148460952579044210872430642307992331394640028910834791207377682355477631612013914",
                          "0.999876967071035772169319178379636654741605683578387512942370652599981746380283047397484407175682812114262156480508307447"
                        ],
                        "13482": [
                          "0.999999999999999999999999884146676578608450838613019744442723895090351732293957894649162840439225805256188965093578553005",
                          "1"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "1.677944888302121411405010593E-25",
                        "omitted_factor_tail_bounds": [
                          "5.06530707914438869760518157117961482378959303949528384482309507750148826631822171730786229613364493401013777429083119718E-26",
                          "6.52002526299476621853351678463541399517781201492111349453905520702781978188954630077877111060489453007457239788346476537E-26"
                        ],
                        "precision": 120,
                        "support": [
                          10538,
                          13482
                        ]
                      }
                    }
                  ],
                  "initial": 5,
                  "qualified": true,
                  "scale": 2048,
                  "time": 2.0
                },
                {
                  "companions": [
                    {
                      "bounds": [
                        11847,
                        12658
                      ],
                      "cdf": {
                        "10921": [
                          "3.0266717912434492839083859883808573525182437835265994885088867603281081791323570E-77",
                          "2.4423042938378883813307560611596333970675558703591259832018480869140681480014006E-26"
                        ],
                        "11847": [
                          "0.00012600675149276106651502037785012230821863146105129188267147345461585423742261959",
                          "0.00012600675149276106651504481174103466725574765547637802796947672794141683440207862"
                        ],
                        "12252": [
                          "0.50784718285130712524312468809385878012304998292953226649464194153514706576732146",
                          "0.50784718285130712524312475623767826579375201425231041491621797680601539229357081"
                        ],
                        "12658": [
                          "0.99987785152526297799578644688614479687945358135084916482706917296804428253564124",
                          "0.99987785152526297799578655738909050380774285759757275718669083697908252617475806"
                        ],
                        "13577": [
                          "0.99999999999999999999999991390958141813134750424325890320292816348700681338278477",
                          "1"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "1.105127334575369795883806988E-25",
                        "omitted_factor_tail_bounds": [
                          "2.3108290212678068858648173323960144494265931461142419279773862588481578400063588E-26",
                          "6.2982128369190583637108569228246227909647567847967821709897498477250783876859902E-26"
                        ],
                        "precision": 80,
                        "support": [
                          10921,
                          13577
                        ]
                      }
                    },
                    {
                      "bounds": [
                        11847,
                        12658
                      ],
                      "cdf": {
                        "10921": [
                          "3.02667179124344928390838598838085735251824378352659948850888676032810817913277386368495791846676582781380016247854456156E-77",
                          "2.44230429383788838133075606115963339706755587035912598320184808691406814800130920132576381015642703131962508524439610205E-26"
                        ],
                        "11847": [
                          "0.000126006751492761066515020377850122308218631461051291882671473454615854237422630318629041746327075926577514508459379885991",
                          "0.000126006751492761066515044811741034667255747655476378027969476727941416834402066507520084178191871592455664999720872259928"
                        ],
                        "12252": [
                          "0.507847182851307125243124688093858780123049982929532266494641941535147065767352631947353577251011874555882311929411202911",
                          "0.507847182851307125243124756237678265793752014252310414916217976806015392293538425668044156100568148095698605181749071022"
                        ],
                        "12658": [
                          "0.999877851525262977995786446886144796879453581350849164827069172968044282535708926132872272187672584711555829132928959944",
                          "0.999877851525262977995786557389090503807742857597572757186690836979082526174690371826654957782054891080178949426314585624"
                        ],
                        "13577": [
                          "0.999999999999999999999999913909581418131347504243258903202928163487006813382866215045810430511166262729561955185880672282",
                          "1"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "1.105127334575369795883806988E-25",
                        "omitted_factor_tail_bounds": [
                          "2.31082902126780688586481733239601444942659314611424192797738625884815784000628786150948018432566758940925100751015937227E-26",
                          "6.29821283691905836371085692282462279096475678479678217098974984772507838768531899388079536171923173245753590629081647864E-26"
                        ],
                        "precision": 120,
                        "support": [
                          10921,
                          13577
                        ]
                      }
                    }
                  ],
                  "initial": 5,
                  "qualified": true,
                  "scale": 2048,
                  "time": 4.0
                },
                {
                  "companions": [
                    {
                      "bounds": [
                        11884,
                        12696
                      ],
                      "cdf": {
                        "11112": [
                          "2.0870562113761139907854402297653297313167278969295321702494099623017295045693999E-28",
                          "2.1790852830587140894445434911847488459040641199009830759837160295437216694333707E-27"
                        ],
                        "11884": [
                          "0.00012674898679005547856159909894252445755475814321462407273269148633815377720948720",
                          "0.00012674898679005547856160107874964001591311765027235413343190398987733015709778432"
                        ],
                        "12290": [
                          "0.50959581462827187661640560288376653401028757086435553345384493194334378235324453",
                          "0.50959581462827187661640564275733609760006786052124234999768833878736953557114368"
                        ],
                        "12696": [
                          "0.99987704088185430222472286332694347192457521481662618314546756947752785334026117",
                          "0.99987704088185430222472293966710457820231728276312286792040956698391679250595916"
                        ],
                        "13464": [
                          "0.99999999999999999999999992562107298836938730234731021627893329882978403749742584",
                          "1"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "7.634930667303018731060876762E-26",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "7.4378927011630612697652689783721066701170215962502508684294809402818042692171099E-26"
                        ],
                        "precision": 80,
                        "support": [
                          11112,
                          13464
                        ]
                      }
                    },
                    {
                      "bounds": [
                        11884,
                        12696
                      ],
                      "cdf": {
                        "11112": [
                          "2.08705621137611399078544022976532973131672789692953217024940996230172950456953992547735167735967258097853766449824416870E-28",
                          "2.17908528305871408944454349118474884590406411990098307598371602954372166943322620127314912472295317948523149084722635512E-27"
                        ],
                        "11884": [
                          "0.000126748986790055478561599098942524457554758143214624072732691486338153777209493687146095027586561820190991119137555092965",
                          "0.000126748986790055478561601078749640015913117650272354133431903989877330157097778015633579167630626766992931667194612956949"
                        ],
                        "12290": [
                          "0.509595814628271876616405602883766534010287570864355533453844931943343782353267609430221323267571532168925331978571460562",
                          "0.509595814628271876616405642757336097600067860521242349997688338787369535571121159072336424677985128384820926781792384271"
                        ],
                        "12696": [
                          "0.999877040881854302224722863326943471924575214816626183145467569477527853340313153580602637658834602190911516121259019425",
                          "0.999877040881854302224722939667104578202317282763122867920409566983916792505908819695154141453506311235591146382969810525"
                        ],
                        "13464": [
                          "0.999999999999999999999999925621072988369387302347310216278933298829784037497491315705190597181957307834054041936123078491",
                          "1"
                        ]
                      },
                      "summary": {
                        "CDF_width_max": "7.634930667303018731060876762E-26",
                        "omitted_factor_tail_bounds": [
                          "0",
                          "7.43789270116306126976526897837210667011702159625025086842948094028180426921659459580638769150203152946420657002440838899E-26"
                        ],
                        "precision": 120,
                        "support": [
                          11112,
                          13464
                        ]
                      }
                    }
                  ],
                  "initial": "stationary",
                  "qualified": true,
                  "scale": 2048,
                  "time": 0.0
                }
              ],
              "nominal_ideal_IID_family_failure_bound": 0.01,
              "per_family_delta": 0.00025,
              "software_PRNG_coverage_guarantee": false,
              "variance_goals_outside_family": true
            },
            {
              "accepted_jumps": 85879,
              "data": "ssa-ensemble-0.npz",
              "diagnostics": [
                {
                  "deterministic_t0": true,
                  "standardized_variance": null,
                  "time": 0.0
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.0044938265744222106,
                  "exact_mean": 2.3608160417241995,
                  "exact_sum_acceptance_bounds": [
                    4582,
                    5092
                  ],
                  "exact_variance": 2.3608160417241995,
                  "mean": 2.3583984375,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 4830,
                  "time": 0.5,
                  "variance": 2.4215610878724965,
                  "variance_estimator_SE_ideal": 0.08122946342314588,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.011554936819670791,
                  "exact_mean": 5.187988300580324,
                  "exact_sum_acceptance_bounds": [
                    10250,
                    11005
                  ],
                  "exact_variance": 5.187988300580324,
                  "mean": 5.228515625,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 10708,
                  "time": 2.0,
                  "variance": 5.49245465925745,
                  "variance_estimator_SE_ideal": 0.16979527360180197,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.01814154306809468,
                  "exact_mean": 5.890106166667595,
                  "exact_sum_acceptance_bounds": [
                    11663,
                    12467
                  ],
                  "exact_variance": 5.890106166667595,
                  "mean": 5.82763671875,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 11935,
                  "time": 4.0,
                  "variance": 5.838864563614436,
                  "variance_estimator_SE_ideal": 0.19176236547012346,
                  "variance_five_SE_goal": true
                }
              ],
              "id": "ssa-ensemble-0",
              "initial_law": 0,
              "paths": 2048,
              "record": 0,
              "seed_label": 101
            },
            {
              "accepted_jumps": 86542,
              "data": "ssa-ensemble-1.npz",
              "diagnostics": [
                {
                  "deterministic_t0": true,
                  "standardized_variance": null,
                  "time": 0.0
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.0059642975343668775,
                  "exact_mean": 2.3608160417241995,
                  "exact_sum_acceptance_bounds": [
                    4582,
                    5092
                  ],
                  "exact_variance": 2.3608160417241995,
                  "mean": 2.36865234375,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 4851,
                  "time": 0.5,
                  "variance": 2.265103800912921,
                  "variance_estimator_SE_ideal": 0.08122946342314588,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.019536382644266714,
                  "exact_mean": 5.187988300580324,
                  "exact_sum_acceptance_bounds": [
                    10250,
                    11005
                  ],
                  "exact_variance": 5.187988300580324,
                  "mean": 5.26123046875,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 10775,
                  "time": 2.0,
                  "variance": 5.425130287845017,
                  "variance_estimator_SE_ideal": 0.16979527360180197,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.01048461957478325,
                  "exact_mean": 5.890106166667595,
                  "exact_sum_acceptance_bounds": [
                    11663,
                    12467
                  ],
                  "exact_variance": 5.890106166667595,
                  "mean": 5.9287109375,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 12142,
                  "time": 4.0,
                  "variance": 5.8004845123961895,
                  "variance_estimator_SE_ideal": 0.19176236547012346,
                  "variance_five_SE_goal": true
                }
              ],
              "id": "ssa-ensemble-1",
              "initial_law": 0,
              "paths": 2048,
              "record": 1,
              "seed_label": 202
            },
            {
              "accepted_jumps": 96395,
              "data": "ssa-ensemble-2.npz",
              "diagnostics": [
                {
                  "deterministic_t0": true,
                  "standardized_variance": null,
                  "time": 0.0
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.01601739601069163,
                  "exact_mean": 5.393469340287366,
                  "exact_sum_acceptance_bounds": [
                    10735,
                    11359
                  ],
                  "exact_variance": 3.5540721344301547,
                  "mean": 5.3388671875,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 10934,
                  "time": 0.5,
                  "variance": 3.480618550012213,
                  "variance_estimator_SE_ideal": 0.11507605944824562,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.009983568643240626,
                  "exact_mean": 5.864664716763388,
                  "exact_sum_acceptance_bounds": [
                    11615,
                    12411
                  ],
                  "exact_variance": 5.7730865223197165,
                  "mean": 5.8291015625,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 11938,
                  "time": 2.0,
                  "variance": 5.812499045859795,
                  "variance_estimator_SE_ideal": 0.18756756320023638,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.00685998885581765,
                  "exact_mean": 5.981684361111266,
                  "exact_sum_acceptance_bounds": [
                    11847,
                    12658
                  ],
                  "exact_variance": 5.980007047971753,
                  "mean": 5.96240234375,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 12211,
                  "time": 4.0,
                  "variance": 6.013729839017465,
                  "variance_estimator_SE_ideal": 0.194562580862502,
                  "variance_five_SE_goal": true
                }
              ],
              "id": "ssa-ensemble-2",
              "initial_law": 5,
              "paths": 2048,
              "record": 2,
              "seed_label": 101
            },
            {
              "accepted_jumps": 96318,
              "data": "ssa-ensemble-3.npz",
              "diagnostics": [
                {
                  "deterministic_t0": true,
                  "standardized_variance": null,
                  "time": 0.0
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.016697788968076333,
                  "exact_mean": 5.393469340287366,
                  "exact_sum_acceptance_bounds": [
                    10735,
                    11359
                  ],
                  "exact_variance": 3.5540721344301547,
                  "mean": 5.328125,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 10912,
                  "time": 0.5,
                  "variance": 3.4330727894479725,
                  "variance_estimator_SE_ideal": 0.11507605944824562,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.014638919344433177,
                  "exact_mean": 5.864664716763388,
                  "exact_sum_acceptance_bounds": [
                    11615,
                    12411
                  ],
                  "exact_variance": 5.7730865223197165,
                  "mean": 5.83837890625,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 11957,
                  "time": 2.0,
                  "variance": 5.431120380053127,
                  "variance_estimator_SE_ideal": 0.18756756320023638,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.01647513015314328,
                  "exact_mean": 5.981684361111266,
                  "exact_sum_acceptance_bounds": [
                    11847,
                    12658
                  ],
                  "exact_variance": 5.980007047971753,
                  "mean": 5.984375,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 12256,
                  "time": 4.0,
                  "variance": 5.955788959452858,
                  "variance_estimator_SE_ideal": 0.194562580862502,
                  "variance_five_SE_goal": true
                }
              ],
              "id": "ssa-ensemble-3",
              "initial_law": 5,
              "paths": 2048,
              "record": 3,
              "seed_label": 202
            },
            {
              "accepted_jumps": 98742,
              "data": "ssa-ensemble-4.npz",
              "diagnostics": [
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.027464889885388755,
                  "exact_mean": 6,
                  "exact_sum_acceptance_bounds": [
                    11884,
                    12696
                  ],
                  "exact_variance": 6,
                  "mean": 5.88134765625,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 12045,
                  "time": 0.0,
                  "variance": 6.038186360756595,
                  "variance_estimator_SE_ideal": 0.1952001844868319,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.016762427046282946,
                  "exact_mean": 6,
                  "exact_sum_acceptance_bounds": [
                    11884,
                    12696
                  ],
                  "exact_variance": 6,
                  "mean": 5.97802734375,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 12243,
                  "time": 0.5,
                  "variance": 5.787010860023815,
                  "variance_estimator_SE_ideal": 0.1952001844868319,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.008400530933368788,
                  "exact_mean": 6,
                  "exact_sum_acceptance_bounds": [
                    11884,
                    12696
                  ],
                  "exact_variance": 6,
                  "mean": 5.97509765625,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 12237,
                  "time": 2.0,
                  "variance": 6.012569604527968,
                  "variance_estimator_SE_ideal": 0.1952001844868319,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.014281296135388755,
                  "exact_mean": 6,
                  "exact_sum_acceptance_bounds": [
                    11884,
                    12696
                  ],
                  "exact_variance": 6,
                  "mean": 5.97900390625,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 12245,
                  "time": 4.0,
                  "variance": 5.959988846101002,
                  "variance_estimator_SE_ideal": 0.1952001844868319,
                  "variance_five_SE_goal": true
                }
              ],
              "id": "ssa-ensemble-4",
              "initial_law": "stationary",
              "paths": 2048,
              "record": 4,
              "seed_label": 101
            },
            {
              "accepted_jumps": 98209,
              "data": "ssa-ensemble-5.npz",
              "diagnostics": [
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.018227270796282946,
                  "exact_mean": 6,
                  "exact_sum_acceptance_bounds": [
                    11884,
                    12696
                  ],
                  "exact_variance": 6,
                  "mean": 5.9248046875,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 12134,
                  "time": 0.0,
                  "variance": 6.1506692339399125,
                  "variance_estimator_SE_ideal": 0.1952001844868319,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.02549037468336879,
                  "exact_mean": 6,
                  "exact_sum_acceptance_bounds": [
                    11884,
                    12696
                  ],
                  "exact_variance": 6,
                  "mean": 5.9404296875,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 12166,
                  "time": 0.5,
                  "variance": 6.16938564820469,
                  "variance_estimator_SE_ideal": 0.1952001844868319,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.018433547614611245,
                  "exact_mean": 6,
                  "exact_sum_acceptance_bounds": [
                    11884,
                    12696
                  ],
                  "exact_variance": 6,
                  "mean": 6.04443359375,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 12379,
                  "time": 2.0,
                  "variance": 5.843163919378969,
                  "variance_estimator_SE_ideal": 0.1952001844868319,
                  "variance_five_SE_goal": true
                },
                {
                  "DKW_epsilon": 0.046841646520958534,
                  "DKW_nominal_pass": true,
                  "DKW_observed": 0.013083844066631212,
                  "exact_mean": 6,
                  "exact_sum_acceptance_bounds": [
                    11884,
                    12696
                  ],
                  "exact_variance": 6,
                  "mean": 6.02197265625,
                  "mean_nominal_pass": true,
                  "precision_scope": "Ideal IID law only; not a rigorous PRNG/logarithm software error bound",
                  "sum": 12333,
                  "time": 4.0,
                  "variance": 5.909140806286639,
                  "variance_estimator_SE_ideal": 0.1952001844868319,
                  "variance_five_SE_goal": true
                }
              ],
              "id": "ssa-ensemble-5",
              "initial_law": "stationary",
              "paths": 2048,
              "record": 5,
              "seed_label": 202
            },
            {
              "censored_events_apply_only_if_time_le_T": true,
              "censored_pending": [
                4.038539015942235,
                -1
              ],
              "data": "ssa-display-path.npz",
              "event_stream": {
                "entropy": [
                  20261125,
                  89,
                  6,
                  11,
                  0,
                  1
                ],
                "final": [
                  "8507087857300828311116692167344953768",
                  "220636679398950238045694472071470436201"
                ],
                "initial": [
                  "297987290153732755092279055134751793670",
                  "220636679398950238045694472071470436201"
                ],
                "raw_uint64": 102,
                "zero_rejections": 0
              },
              "id": "ssa-display-path",
              "init_stream": {
                "entropy": [
                  20261125,
                  89,
                  6,
                  11,
                  0,
                  0
                ],
                "final": [
                  "339509561533911212863925956883845172092",
                  "241108348062973075370265244340899660569"
                ],
                "initial": [
                  "339509561533911212863925956883845172092",
                  "241108348062973075370265244340899660569"
                ],
                "raw_uint64": 0,
                "zero_rejections": 0
              },
              "initial": 5,
              "jumps": 50,
              "pending_generated": 51,
              "seed_label": 11
            },
            {
              "data": null,
              "id": "ssa-stream-state-audit",
              "includes_unused_initial_and_display_streams": true,
              "independence_theorem_claimed": false,
              "stream_count": 24578,
              "unique_entropy_labels": 24578,
              "unique_initial_state_inc_pairs": 24578
            }
          ]
        },
        "method_ids": [
          "gillespie-ssa"
        ],
        "navigation_source_sha256": {
          "catalog/atlas-depth-expansion.json": "72e3b371cecc4c61b9daae4b1c70ec0fb0c2d35935b1743b0559e6e00b51a08a",
          "catalog/atlas-equations.json": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
          "catalog/atlas-execution-discovery.json": "59d15442970b7141e411d7d9095476afcb49f7407489f8d1fc727cd965f37f2f",
          "catalog/atlas-methods.json": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
          "catalog/atlas-problem-links.json": "aa740ae9edb3fa0f5038cfb8be9acc0c7c1b57f8b8f0b5ff11592b993ed02d7c",
          "catalog/atlas-reference-metadata.json": "67e404b2c1aef9aa5f1cccb16a3ce5c7a35335fc7a5195a63c03e77e2bf3064c",
          "catalog/atlas-reference-supplements.json": "4cf39043693c70e4134cea6de19b89b5c371c910ea5d85a90dcd3e1b2fbb4fef",
          "catalog/atlas-terminology.json": "b861b1b1d4323c71bae2594065fd58649cb47e088dae858c4105e6340c4122b9",
          "catalog/atlas-test-problems.json": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
          "code/validated-examples/2026-11-22/biology/atlas-biology-2026-11-22.zip": "d7608d121ad2c5a2b5fb8db8c87bc648f372bb666c3079e6b4835b276d3b5979",
          "code/validated-examples/2026-11-22/biology/cases.json": "fe99de593520876bac63a799263a1bbc105ed82d2bf04a63df28b36b2a27e279",
          "code/validated-examples/2026-11-22/biology/results/result.json": "1eff310ad4bdfc4fcf161686b05e959270c3fe2b8d0546e8a8449ad9d73e824f",
          "code/validated-examples/2026-11-22/biology/results/schnakenberg-nonlinear.png": "9b11bf9725aa4256a36bbfd29ba37c346ea7757456d09aec20505727a1286ff5",
          "code/validated-examples/2026-11-22/biology/results/schnakenberg-pattern.png": "5b4e51780084bfed99e5c8ff2d3a35900014c52745f62577f09cba1ef59a1f59",
          "code/validated-examples/2026-11-22/biology/source-manifest.json": "56947a4fb54ae757408ddddfc5de0884bfe35266032ee425a8d96a815f3362ba",
          "code/validated-examples/2026-11-22/biology/verification.json": "5cafaaef809f46e6ab01327107f7367113b8069931621fc92d446fbf142682bd",
          "code/validated-examples/2026-11-22/foundations-conditioning/atlas-foundations-conditioning-2026-11-22.zip": "71d8f0d3b0bed4a6a97f976aabfd02cc0baf08a30c1655f6b1ea42ea16df3c9d",
          "code/validated-examples/2026-11-22/foundations-conditioning/cases.json": "fe1b43a92ad60c91a1fdbd79342db0269e27cc0ef2f7d1ddcee58e183cf5b66c",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/amg-conditioning.png": "5f49ba07a6c8041814cb9232a60c60cabd0c606f4045916cad93caf7667716b8",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/krylov-eigen-conditioning.png": "bd2eb0349f22e5aeea427cc95010c0f7db2dc806553d8724bdf1883b512f2745",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/qr-svd-conditioning.png": "ebc0a58aaaa831fdce8faa446b1ae8b42823fd5d817a7dd9330058ccf2fd65df",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/quadrature-conditioning.png": "5da9a7a93338c2c9e9349bf22425df1e87a271f5f984a071c6cd1e618613e0f3",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json": "0b8ef84da85f950afa9779feb79052401dcdda707d1ac6bb314c3afa3a1973e9",
          "code/validated-examples/2026-11-22/foundations-conditioning/source-manifest.json": "f5b5b5cb5540a1ea76f60f599bd3afd99ffbf312343588e6c7d5c5bcffb3dd9c",
          "code/validated-examples/2026-11-22/foundations-conditioning/verification.json": "3368c373d622c4246868a43ce869f160de34d0d124c0334d4355573e7c8b3b5f",
          "code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip": "1d130f886c31647aa5ba565fb10703a64d8af249c5715b4b2301401a3cfe22e2",
          "code/validated-examples/2026-11-22/foundations/cases.json": "cabfaae3a51cfdefcfcf05a6eb84c7bf35b455cc4823e511933e8e822a04a03f",
          "code/validated-examples/2026-11-22/foundations/results/gauss-adaptive-quadrature.png": "f6b7f8fcb9d96ededd4e215b89d6efca3ac27e62f2ad336984f257c9ed035d84",
          "code/validated-examples/2026-11-22/foundations/results/krylov-eigenvalues.png": "bed0399fc9eb30e8264bace36e5d2faf0ac0bbf6ab822bf60b80cc35dddb6f9d",
          "code/validated-examples/2026-11-22/foundations/results/qr-svd-factorization.png": "ef3466a17be7d5b7bc2ce99de9d09988c1f2a4cef16bfa10d480fd51eaaa6dd4",
          "code/validated-examples/2026-11-22/foundations/results/result.json": "93a27cb8e43d7195d2417fc9110f196b07c826ea1f4e2b240f879ab8ab8b4b77",
          "code/validated-examples/2026-11-22/foundations/results/sa-amg.png": "5c45adc8d863129f320884c1ed61a5c1eb5413cfde3c07a8859e99baef58705e",
          "code/validated-examples/2026-11-22/foundations/source-manifest.json": "1b6302f6727a760526b1a38bad01848f051cb37f19300922616a5ed184980440",
          "code/validated-examples/2026-11-22/foundations/verification.json": "3df61261f1e0f33dcf8d8f1ced1a18a60fbcbec5e020814b46d7bf1c5411aadf",
          "code/validated-examples/2026-11-22/mcmc/atlas-mcmc-2026-11-22.zip": "7fb1cde233b79e2b2d56edac89c6e1bdbe8239c1b7f5e166054f8e3e2cdaac11",
          "code/validated-examples/2026-11-22/mcmc/cases.json": "fa950eafd45ac23aa2eba3374b23ab2d8df934368ab5b833bf812fbdd095fcaa",
          "code/validated-examples/2026-11-22/mcmc/results/mcmc-diagnostic-reference.png": "92a97dcbf430c557cd8622762c1e8bb291bd98224e37d629f2665ce71f1e0a67",
          "code/validated-examples/2026-11-22/mcmc/results/mcmc-multimodal-mixing.png": "6448fed83f9d66d852a572ab2f30d2795ef9e54d4cde342152209aaa4dc59037",
          "code/validated-examples/2026-11-22/mcmc/results/result.json": "530a343f4e59e03aa9369e373507e73a063eb810eb5a24fd820568467567cbd5",
          "code/validated-examples/2026-11-22/mcmc/source-manifest.json": "c288e5c96aefe6f4bfdab4dbd78efc8b27924087aa09ac7e91d61adf63ebf195",
          "code/validated-examples/2026-11-22/mcmc/verification.json": "f39975a549b48345d5b6f833d6226cdae1054ecb9f004d9c845d1ffa8bbc8c9e",
          "code/validated-examples/2026-11-22/mhd-convergence/atlas-mhd-convergence-2026-11-22.zip": "5db2fc202014a576145e98c84e1802540df7d8e26353d469fbd55c8e393fd866",
          "code/validated-examples/2026-11-22/mhd-convergence/cases.json": "a1ebd3a1344c90cc49e11dd790a522434f7fdec27f77d8621a2197a7be738434",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-constraint-control.png": "a16bf22ab58330a8a6612a9da16780d4e53999f4fa2606350dbad19b65c33824",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-ot-convergence.png": "d8b498925ef3fd099b3ec8e5b51fc35ec6033d94a5cc21e2d664e99bdd42dfe2",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-smooth-convergence.png": "ba2ace7b67cc93b4990069a43250de481d998b7e18742e0911748c605fce721b",
          "code/validated-examples/2026-11-22/mhd-convergence/results/result.json": "7b1ddd177a96b1ede21b568b0f8e72e4b23d970d96ace3ab2441b0df0efbfe6b",
          "code/validated-examples/2026-11-22/mhd-convergence/source-manifest.json": "9d5fd8eb67ed3d4ac3965596bbd12152bdc1ae2e03a3a4f060573175d00caf67",
          "code/validated-examples/2026-11-22/mhd-convergence/verification.json": "ddf51e803eb94ca7dc419d0b9fc4aa6ec7204c319e448f7d4b120f5342a319d8",
          "code/validated-examples/2026-11-22/mhd/atlas-mhd-2026-11-22.zip": "2e7eeaaacaeb918671228cc56ab333d0c4ca5a9879241846f5772594552d0b16",
          "code/validated-examples/2026-11-22/mhd/cases.json": "4d7633246bc3652d7ff75d1e2195824e8c883b0336c7d60962ff220b20fbd31c",
          "code/validated-examples/2026-11-22/mhd/results/brio-independent.png": "e0c1f27e6b01d82084e20bc37398423411849374aa103133ca4df8db8e9b5c62",
          "code/validated-examples/2026-11-22/mhd/results/ct-glm-independent.png": "498cd2842f093fe173c7cc19764d36cac1e12ce019f5b7f0eb9bfa74bbb191c1",
          "code/validated-examples/2026-11-22/mhd/results/glm-fourier-mode.png": "d1e2a41d58baa80ea3910c7bab4d7efa0e6fcaa46a694eb102e2cc172d60795f",
          "code/validated-examples/2026-11-22/mhd/results/result.json": "ce1a011a3f2a18727aa7c10a81d712e23b536e9367e4be18d6847b74210a73f6",
          "code/validated-examples/2026-11-22/mhd/results/shu-independent.png": "0e5cc09c13e29f99160d4a22b489f98c9f24f4416515f01d1531d8112680a4e1",
          "code/validated-examples/2026-11-22/mhd/source-manifest.json": "49c66703b1b7891c41437abaf871fc69d9b3a2067731f9a1f7b0a2d4e5ff4061",
          "code/validated-examples/2026-11-22/mhd/verification.json": "272fdb476f16cd8f97e5cf3b8f9c7aab921ff56ed2448a0714a6473fa0c72597",
          "code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip": "18619b7f1223dbe33b58534d4e1248205decf9e706fa31c9e9517542530d379c",
          "code/validated-examples/2026-11-22/models/cases.json": "09b670a3462f7f1395dcdf12b507786b69616c0ea165d2678efe780ddb0cf0e6",
          "code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png": "52686dd168fd30ee8a88cfa758075bc51d47a41de0d918814a1ea27224425637",
          "code/validated-examples/2026-11-22/models/results/gaussian-mcmc.png": "a84e814bcce77c66f1886d01931a061b2317984e35e6e5fbf71dfa33a85e1c44",
          "code/validated-examples/2026-11-22/models/results/langevin-harmonic.png": "0b199f45202724a444c1195b31cae227b9599d50bc92d6c793a93a90f2ff1c14",
          "code/validated-examples/2026-11-22/models/results/reaction-diffusion-fourier.png": "ec48f7b2c2f4989b4bf98a5c5895062ea8bc1cfe95cfb40e2d077561758fd801",
          "code/validated-examples/2026-11-22/models/results/result.json": "d3af162e0e4a1cb0cc14bd41f250cfe16b69e0b6f111cc4ba1c71eb4ca55e266",
          "code/validated-examples/2026-11-22/models/results/turing-schnakenberg.png": "d960e2701881dcd027d21d7d17f2a43c9e14157f1ab8a401e4cb69d95be88893",
          "code/validated-examples/2026-11-22/models/source-manifest.json": "bdbb957f013cd76cd9568da822a815a533750eab7ee9129dcfe36fc2c25530d4",
          "code/validated-examples/2026-11-22/models/verification.json": "f792796e62b62c7be4eaa2d36fa460481563ac3e535e10c838a0a2e4502af3b2",
          "code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip": "940c1b9c867d5fda395bf93d9dac6b38d992bb4d3de29065f1b42108d1d4c0c9",
          "code/validated-examples/2026-11-22/particle-transport/cases.json": "3d3dd9cbc6c62666bb76f893762cf27b33b2606a34e87ffe8c4275e258b96f66",
          "code/validated-examples/2026-11-22/particle-transport/results/dsmc-statistics.png": "4e384a77f7d4288841ef1b99fabe92b1021805bcd8958d8f0ca8da9b869b4303",
          "code/validated-examples/2026-11-22/particle-transport/results/ewald-convergence.png": "377a985727d54477ba021b571b137562f65979026dc848808d4ad50b81b84492",
          "code/validated-examples/2026-11-22/particle-transport/results/fmm-convergence.png": "9358e2e4e7c7d8cb9f5e0bcb4d6cb7c2cf52f0beb7cc14fe64313261aec5363d",
          "code/validated-examples/2026-11-22/particle-transport/results/pic-conservation.png": "3263e20e5502a7ba8cf358ab8f9034acda4ec192a1916bae8316f08217b7e412",
          "code/validated-examples/2026-11-22/particle-transport/results/radiation-convergence.png": "894bbfc64f1a76efb5ed9f5dc370d916cb8e5dc2d758fddd12f8aed34657f20f",
          "code/validated-examples/2026-11-22/particle-transport/results/result.json": "8e189a555c575dba4878c1813f828b29a3045c5015bb4ff2aa1b16c8eab9b138",
          "code/validated-examples/2026-11-22/particle-transport/results/spme-convergence.png": "4207da16dbd3e326736684e40899ced22cd23c00071f5623a1e61d838db52d9e",
          "code/validated-examples/2026-11-22/particle-transport/source-manifest.json": "d5724e7fd43635a489acb3b9ae90ac83fcce734ee89b6f29bc80cbdd4cefac97",
          "code/validated-examples/2026-11-22/particle-transport/verification.json": "a16b3b90fd815909a8f3241dd7c04aeedabb2dd964da603eadd851fd6a0e171d",
          "code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip": "8d2c39d6166a6b8715329574ed699515b0aa5b1f4c08fbec46b97400c50025b6",
          "code/validated-examples/2026-11-22/particles/cases.json": "f6e68b2ec8d0cd56357b1aeecea3f9c40cf22f89e7f9c1b8b9442ad020ddbf86",
          "code/validated-examples/2026-11-22/particles/results/dsmc.png": "a3d1aa68c3e5119d35f9bc51eafe1893d12cb5b763dca4fc552c39eca9e9ffe9",
          "code/validated-examples/2026-11-22/particles/results/ewald.png": "4b92c0acc84d0926cf9a1b0b2f2f7a671831fc8863f66fb7c6fb4fb382501619",
          "code/validated-examples/2026-11-22/particles/results/fmm.png": "4a1ce7d65733be37983a4707a8e29beb6765063d9628027c3f1b202c65b7e967",
          "code/validated-examples/2026-11-22/particles/results/pic.png": "f7b329fb160b94a559bd7553bd6bf398b6b6e133421778418d40a4c69107cb20",
          "code/validated-examples/2026-11-22/particles/results/radiation-transport.png": "bbf48afe15f5b4ac0cd2a25b0fec0dd8b4a9c0948aad929feaf34f01d938d6ae",
          "code/validated-examples/2026-11-22/particles/results/result.json": "ed038f2af0d25bb29235e5f2853e0c8360974e8a499475f4b5cb3146d142ad60",
          "code/validated-examples/2026-11-22/particles/results/spme.png": "4d8b32bf087ffffd40b23a37c8b93d914eae4155b07be837da752bea4a4f0fea",
          "code/validated-examples/2026-11-22/particles/source-manifest.json": "63cefd473db691db611628f6501b2b58d6727c055ffde1b9a4962bfecfacd125",
          "code/validated-examples/2026-11-22/particles/verification.json": "48744c4ce661cb76ce7cba81d55bbbb2737885c472966237e78c9e3dfcbf43b7",
          "code/validated-examples/2026-11-22/splitting/atlas-splitting-2026-11-22.zip": "2ae466a4ea62e204716a388b86033de3a6493a9ab0ef4ad9aec4ebb038d8a404",
          "code/validated-examples/2026-11-22/splitting/cases.json": "f252ee6b994a6827e5579b28127143680170124de50f05057d2890e545dcc84f",
          "code/validated-examples/2026-11-22/splitting/results/reaction-diffusion-splitting.png": "ac165c53c4832328365e2a2c4bc507a6ab73e053ac712d5f402f2b22137bee1d",
          "code/validated-examples/2026-11-22/splitting/results/result.json": "7b1b8338ec2a03eb04e82f3891d4e2fd08a2edb665313dc8bd0991b1a7a9a8f2",
          "code/validated-examples/2026-11-22/splitting/source-manifest.json": "e071ab71032cce9e1a8340cdd80bb58364b7105de764594507024259915f6368",
          "code/validated-examples/2026-11-22/splitting/verification.json": "899af4b800c58e990a6eae62dd5510ff1afed02060ab7fb67e1c5c8ebcd47b53",
          "code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip": "38142da988bf0c790eab7e7f10f8d1e209d074c3627f73a207f5223a24e18d65",
          "code/validated-examples/2026-11-22/thermostats/cases.json": "123566ec7000dce11f2a6a7474d35e45c8fdf24db85a0556e2cbb3911d3acd77",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-kinetic-kernel.png": "c4ea7f308b8cd14669bbe11b9d62edf964f2c21db828bcdf2a5aae2ffdc62a43",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-harmonic.png": "f49ebc2c68942b7a946e9954b6cd0bc09e412a377ded606a59615c2ef447a7c4",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-quartic.png": "6e1ace5cfef29d49e7e500f46acfb64d481d57faf2869598effb70947719952a",
          "code/validated-examples/2026-11-22/thermostats/results/result.json": "7971007807acce9f75261b684b789f196e1d5dffc80797e102d1b0bebbc93f11",
          "code/validated-examples/2026-11-22/thermostats/source-manifest.json": "81a854bdfe3ae33b4eb4bffdccc9ab15a09f2bddbffb294cd2c2cbd07e641580",
          "code/validated-examples/2026-11-22/thermostats/verification.json": "c14f55ac05d93269dbf8eef4a2a4042f75764d5228d06f8e41039d0b60351905",
          "code/validated-examples/2026-11-23-r2/euler-positivity/atlas-euler-positivity-2026-11-23-r2.zip": "0f2c8a3bf94a612f89d8f6f695b94574dd05d70976aa97a497ef47ff4e0c1efe",
          "code/validated-examples/2026-11-23-r2/euler-positivity/cases.json": "52e618b3a97dab879badba192d5c2f74c5a08c25e473f055de81c645a6985d5a",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/euler-double-rarefaction-positivity.png": "f1d024c853686c5733c1139f5836392352cfa2cf1390f1f2a69e3215872b0877",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/result.json": "bee593154817e7a6339cee14fa7c029000002f42ade8ccd6d568119d375fdddc",
          "code/validated-examples/2026-11-23-r2/euler-positivity/source-manifest.json": "86eef08f81c19d211d9908ba195f6fbbdcd4af54dcfaf8df59ebbe9df73b34b9",
          "code/validated-examples/2026-11-23-r2/euler-positivity/verification.json": "4c205d9d21d1ea7efbf3d56e881c8c740f26a983576415a69e95490393af4f3d",
          "code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip": "731bf5ce375327daba93014990053ffc52b38626f132f94303a6d061aca7a7e7",
          "code/validated-examples/2026-11-23-r2/instability-growth/cases.json": "a313678254c42e664fe47d65bc1a5e22ffde0c7824be09e63dd90a665b1a2665",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/kh-initial-growth.png": "a3684897868cbe355eac802f7d232dca8b5cc69b8ac55fd7a1ef90faad37fb73",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/result.json": "a86f27c415bd6e10ae5e1135351f9282e05b6126f100f49dd9306ea9bc35e36f",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/rt-initial-growth.png": "349f1c7cb35695180088bb3b66c4b0c8a26407ee0a4c9bccf4de48b37f160bbf",
          "code/validated-examples/2026-11-23-r2/instability-growth/source-manifest.json": "e9e27e0d2911bdafb09f2280eef3eaad7d602510cdd7f1b0282db740a137c69f",
          "code/validated-examples/2026-11-23-r2/instability-growth/verification.json": "c604289f94d71ea4540a9128763590708c484dc840ea4464178719ee5eea3a3d",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/atlas-noh-cartesian-2026-11-23-r2.zip": "2145beb161f993c1608fc5ac167af5278d58e10f92e74ed37e5fb9c35243b918",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/cases.json": "49b94c1f65e269d4a878be3a4d8778375b88b767f5dd01998ae5fe6b8fc2b3ee",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/noh-cartesian-2d.png": "cca6fdfc8f524ee05f729437b38ce064f276aaebe1485ed6e26045c279ac1ae4",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/result.json": "e121c2f5171ee53491b492019311d002ceb44213f6f7cd43051a3ca68f74c694",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/source-manifest.json": "3f34837f6078bfdc96e5bea2a0ec36c3ae4c48a09c25fcd61560cbb4f4781f93",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json": "7c530b06df5d2878958bd249b3035050592365e23aee79804e600368dfb09f46",
          "code/validated-examples/2026-11-23-r2/sedov/atlas-sedov-2026-11-23-r2.zip": "abb7344023b91b090820de1ebec8d6c6a949b8c06fda73037204a5d6f62b4b73",
          "code/validated-examples/2026-11-23-r2/sedov/cases.json": "aab3ca7447d35997bd38505e1ef79e1693096a29cc52c10e994bdcc9c80c8c03",
          "code/validated-examples/2026-11-23-r2/sedov/results/result.json": "e4767029260bee54e0de2c85b07cbca07c5b99c4eb999b9d609735b6e615ef23",
          "code/validated-examples/2026-11-23-r2/sedov/results/sedov-blast.png": "40a5d1f86e9aecab42be47d61c7c3b1b2e6e04a0cad8938caaa6d7c3ab5f2146",
          "code/validated-examples/2026-11-23-r2/sedov/source-manifest.json": "4a92404602abd0d01096aae1576afb96533c64ea68989615df885a4310e3479f",
          "code/validated-examples/2026-11-23-r2/sedov/verification.json": "1bec773b9e6d657ea7b71996df2bcc2c593f64b8cbb51942ed7d106be3419a03",
          "code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip": "de499fde477a49b1eae10bd6bf04b0800b58105ca5d504ec6eff2ec3272690fd",
          "code/validated-examples/2026-11-23-r2/wall-flow/cases.json": "ed51f9003bbf5ddfa88602dd579ad962c81f95fb5dd3e7ef32973b17f9844d70",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100.png": "264ec174a0aaeb374d6506ba91503f44e6518ebb9f91a7a309ff8a890f372906",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/result.json": "ce92039a849015c3c3bd1de8e6ef77052f6fc5a9765ff961bc20086180996252",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured.png": "8e85ee6e755ba71c723b19b5222e85e450f88c4383bbce7526b23a6d6f04cdb8",
          "code/validated-examples/2026-11-23-r2/wall-flow/source-manifest.json": "5defc88a20d06c6806f1aa18c5a5a9f027c7891d8a237bb5fe980169d1bbdfe4",
          "code/validated-examples/2026-11-23-r2/wall-flow/verification.json": "6daf2fa12cf2e7f604bb54413b82e36bbe72891132e1846abf598f9c9600b096",
          "code/validated-examples/2026-11-23-r3/guderley/atlas-guderley-2026-11-23-r3.zip": "f00ff906861495bd73b2ae75f7c3895fab505ba45ad7a34a2612700405d8466f",
          "code/validated-examples/2026-11-23-r3/guderley/cases.json": "72e621b096fdb1ff229dba33b9243667a7e7c4f9b2593d7331953333707f28f7",
          "code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion.png": "af3c5bc89657b250436a73571bfb793345c17dc283c08d8f9b278060138918f9",
          "code/validated-examples/2026-11-23-r3/guderley/results/result.json": "c85894f329b97d62ef9d093792316028e4b3b9ca38a0488047bdbab2542e84bb",
          "code/validated-examples/2026-11-23-r3/guderley/source-manifest.json": "e436ada98187ba8a1ca755712fc60d1ce5f735379f026d92d63b2cbd19c6d112",
          "code/validated-examples/2026-11-23-r3/guderley/verification.json": "3eb90bb576b4b9579433bb15a93b0acc42948a85f335a45de7c649ec1b61e625",
          "code/validated-examples/2026-11-23-r5/noh/atlas-noh-2026-11-23-r5.zip": "64de5483e9896a3773348b75e1ec2b4630f8a709d68194c1d94772396f531733",
          "code/validated-examples/2026-11-23-r5/noh/cases.json": "9501c9cb57617c09a8ceb0aa7e124ba1e2af303144eaa82045e8632fc7c39fc2",
          "code/validated-examples/2026-11-23-r5/noh/results/noh-shock.png": "11d0f030985cf900b04ce6f8b903be486684c43129f2e3f4226ed81b70041f4f",
          "code/validated-examples/2026-11-23-r5/noh/results/result.json": "4e92acb911d505b3f7e74e39f01acf77e59fbe15577f321ac759f1315e487724",
          "code/validated-examples/2026-11-23-r5/noh/source-manifest.json": "8597cbc7b841502f4e7eca154e86fe8893402c1167614952de682d7307c5595d",
          "code/validated-examples/2026-11-23-r5/noh/verification.json": "48545a33ab2c19e9071616a15a1fcbf90c716096aa1a12550d3cb872ed8d9e36",
          "code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip": "c53624aa03cf7f945297e7bd09d72030e111e035c3ce7174fd2da9e86756b666",
          "code/validated-examples/2026-11-23/coefficient-diffusion/cases.json": "c861a45e8f07dbce47bb74c62a57427117cd1e5d20d3d914a588be0a1c26785a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/checkerboard-diffusion.png": "d64eec93ced27bb3f052e58368a528812aa073d093008d7424cedb8491e34bb0",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/result.json": "13f91d2a2e927aa59a5a043005d98d267cebc1b6a5c57a7ab966b2670f86635c",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/rotated-anisotropic-diffusion.png": "4ed33ed27a1e4f31f1c7dd980ca117f62b8327acb8c227e848b5f8b08755724a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/source-manifest.json": "2d927e3042eb221498be0f5f0bf5e7363cdb280247379f92dfaacce47b62b914",
          "code/validated-examples/2026-11-23/coefficient-diffusion/verification.json": "49dcdd24f0d90110fb0bbb1f28a8a9bce0c8d4fdd3645d0cd5a79722f3fe39c2",
          "code/validated-examples/2026-11-23/double-mach/atlas-double-mach-2026-11-23.zip": "0a68d19746c508e0ac0cf9b5bebe9375c797a87ade1a9fbfbef87d6e5fa63347",
          "code/validated-examples/2026-11-23/double-mach/cases.json": "38eb6a6fb4af35cdd3ca8834b9f3e5c80be22a50615f03aef712bc67b11b85e3",
          "code/validated-examples/2026-11-23/double-mach/results/double-mach-reflection.png": "564ab5c372e1c4ce5e468876142858830f6425eca79a7dc34a18568ecc89edff",
          "code/validated-examples/2026-11-23/double-mach/results/result.json": "3b4a36b9b3e10e7a6984130ee24bb7d5707de0fe24facff3a49b8eabd71ea5fe",
          "code/validated-examples/2026-11-23/double-mach/source-manifest.json": "32ba5521149368b729b31796dcc0006c8fd743e840e1e36533a867a47170d8c8",
          "code/validated-examples/2026-11-23/double-mach/verification.json": "c588b4ce7f539d53b1d5eec4413ce3a1dc104eff975e4adddf0c544460dbb49e",
          "code/validated-examples/2026-11-23/dsmc-wall/atlas-dsmc-wall-2026-11-23.zip": "7b6d5a11874a0042ce772df4c241c72ce42f861c43ed0d44164074ba662da0cb",
          "code/validated-examples/2026-11-23/dsmc-wall/cases.json": "0b1fb2514bff09c0dd5e214348a875f15f37cbde756afbf88ea2fcac188e7bb5",
          "code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-couette.png": "d122d7866e7a6d2b6d61e11c1d6401d2d9cea4a16a183d65b1e98d3fcf36bcd9",
          "code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-fourier.png": "1c8a01a81e2bb848e188aae3d6bb27183ea779f03ca53cd8a355a01dc72aa980",
          "code/validated-examples/2026-11-23/dsmc-wall/results/result.json": "e25dc3114ca3149ec876c88d5cdaf7e1cd8b2639e71e09fd8338f0e488e52824",
          "code/validated-examples/2026-11-23/dsmc-wall/source-manifest.json": "86b7629e41658327280445b9e0a03e9e3c2894886a06f32c1dafcbeb6a7b811b",
          "code/validated-examples/2026-11-23/dsmc-wall/verification.json": "c468aabcd27c1d73d44923b83d0d5a2b267f61114c37beb4743bdfcf8b63a048",
          "code/validated-examples/2026-11-23/fmm3d/atlas-fmm3d-2026-11-23.zip": "61861fb2a1d24437175710a09c4afdc934aab49c1c2f2e3e14b5a3c2d466b59c",
          "code/validated-examples/2026-11-23/fmm3d/cases.json": "ca113f993ead48117c2678734dbb774a07d7911eab0f3392a4ac897b48f1b5f9",
          "code/validated-examples/2026-11-23/fmm3d/results/fmm3d-inverse-r.png": "0ee54214dba1b696efca45dcbf0749c4ddc7c1c031d473632cb8083c2e9f0eaa",
          "code/validated-examples/2026-11-23/fmm3d/results/result.json": "ccb60af7e0a8a3f71ca7b36ddfb6b23eb4cefd91709a10ff00ec28d6aa330199",
          "code/validated-examples/2026-11-23/fmm3d/source-manifest.json": "bc624983d4b0480538aa873ff2a867491e4384d25ea39930b5bb948b98e59c89",
          "code/validated-examples/2026-11-23/fmm3d/verification.json": "b6cc2a0ad2f31c01ebd833447f7f6d9496db6df5f6c14deb93d4f057d177c175",
          "code/validated-examples/2026-11-23/forward-step/atlas-forward-step-2026-11-23.zip": "ae69647a4e63c75c0888a6daf15835d348e9d74de58b5e59926e359e9ffc52cd",
          "code/validated-examples/2026-11-23/forward-step/cases.json": "e7397c94e5d170170b09a6baa4fdf9276d83419118e456cc172ad6c5cf63b363",
          "code/validated-examples/2026-11-23/forward-step/results/forward-step-m3.png": "8f4ad22c5af00347914f9dfee7a84f9a07fdf9da5394674937013fad5f94bf16",
          "code/validated-examples/2026-11-23/forward-step/results/result.json": "636e179813165fbe620caadd825ac699973ea2dde897d13aed8b2d22102e6704",
          "code/validated-examples/2026-11-23/forward-step/source-manifest.json": "77546e263d8e08266cedb57ef5e128a3bee68d7b9597fb56bed2eee5dcbec6dc",
          "code/validated-examples/2026-11-23/forward-step/verification.json": "f40317a2721c2048c6174bf41c03adf5e3eddae07e19ae95e6ed5210a9b01914",
          "code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip": "47f1a4bdb8a6a5fdac82e66ffbe8b32c59242ffb7f9f05b418a37bd5913ffacd",
          "code/validated-examples/2026-11-23/gravity-dynamics/cases.json": "de18f8a723bdd60efac585abf95e17f125e6f4e68823d147445cb0f3e0f172a7",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler.png": "9f19e5bd2d2cc822fb0933f883f39255d3cbd4b7c60de2e57e65c51e1f25b026",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-plummer-short.png": "0c66cdfc63ca13037d6c9f1938c3acd7be577a824c13229d46b88fe020b89821",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/result.json": "d5129ce2c86fa37b8baa3abd0c9822323768e8ff0915abf86b23ef041bae837b",
          "code/validated-examples/2026-11-23/gravity-dynamics/source-manifest.json": "ac07fb7bbb54a8f5ac7e20ceb9ea2ecdbc7ca2fd6d524072f609ef52ee79655b",
          "code/validated-examples/2026-11-23/gravity-dynamics/verification.json": "47839837648f140ffb9696b7974dba4d6858bd15569e0415274a330d6e286ca3",
          "code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip": "46c2c2fd0aea98eb4cc4facef8d30cc81ebd6b1b9e0d965f7ef79167a06c048b",
          "code/validated-examples/2026-11-23/level-set/cases.json": "b077db49bb69055b9612a2153f7d9ea4d9c1025f0bf13b0c94157d2e9235e655",
          "code/validated-examples/2026-11-23/level-set/results/level-set-rotation.png": "54c6d02fd40c0bf702f413f8ce12aaefc43a5f911d681b42ad7634d6a26ebdde",
          "code/validated-examples/2026-11-23/level-set/results/level-set-translation.png": "4e99dec1449e65944b246b2280dd5439a5dbc59a99633b201f57e5cd0453507e",
          "code/validated-examples/2026-11-23/level-set/results/result.json": "7108491721386902c6adaa5ea5c1c709b31a204060346d0c93a06efd4a4a5a31",
          "code/validated-examples/2026-11-23/level-set/source-manifest.json": "7055bd243b522c8de50c2091a983c61b734a589105af49d27d63f0519f9075e4",
          "code/validated-examples/2026-11-23/level-set/verification.json": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042",
          "code/validated-examples/2026-11-23/low-mach/atlas-low-mach-2026-11-23.zip": "717b2ceed76d37cf4c1e570a7a022e1a17d66fce3048648a3edde4164a1513aa",
          "code/validated-examples/2026-11-23/low-mach/cases.json": "8a33dd861d6c635afeb526a2823fa33e88dc84fb49f1ae8a5ba19cbad32ae058",
          "code/validated-examples/2026-11-23/low-mach/results/low-mach-vortex.png": "38635f161af26efd48e0c0a2bc463974e3e81e6b506770a4c6f6c19b24be1970",
          "code/validated-examples/2026-11-23/low-mach/results/result.json": "5e1fdfa86dc57b13857bd571de1070d00ac5237400e0fc9ee9875fae9824d9f5",
          "code/validated-examples/2026-11-23/low-mach/source-manifest.json": "ff359786cf6efff8e5e61f842ae63a866cb7655a4151b2d33ac12501eed98124",
          "code/validated-examples/2026-11-23/low-mach/verification.json": "f747210e1d46900c4f56b01e989696c3feaee35361fe42be11428fd280bacf84",
          "code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip": "51032054029345b8f187ebb12e1a0d8d4473b70312f29585a160fc3b0fdca315",
          "code/validated-examples/2026-11-23/mesh-boundary/cases.json": "30c7d39639f74d4f263a045cccc8ced3e14a466e4e279c4c156fc21ce176f796",
          "code/validated-examples/2026-11-23/mesh-boundary/results/annular-viscous-mms.png": "97721e553477917db10427c66a808671bab2ceeff3453f611bd9c01fdd1745bb",
          "code/validated-examples/2026-11-23/mesh-boundary/results/lshape-fem.png": "4ba5c9954fea288c712fcf996e80b0d1a71ed89b627389487540bfedeaeee89a",
          "code/validated-examples/2026-11-23/mesh-boundary/results/poisson-neumann.png": "ab54df460dfcd7f3d4490154ed981f95e6c534405a8fbeaf79bc7030875c7412",
          "code/validated-examples/2026-11-23/mesh-boundary/results/poisson-robin.png": "74ff75f2f29fa9ebb1fdac5f682d9ec25abb45d1599edb0ae7e917d0f2b3b63b",
          "code/validated-examples/2026-11-23/mesh-boundary/results/result.json": "fd91eff20f607bd816815f8458f6e5b1017139d5c2b6a7521bff3a38287a6402",
          "code/validated-examples/2026-11-23/mesh-boundary/source-manifest.json": "96e55d4c564baf804d3ae7feb86a36c7d7a3d4079f5e47180326fd2c09ee675a",
          "code/validated-examples/2026-11-23/mesh-boundary/verification.json": "1191781061a2ec3339d26d8e9e4db605e9c40e8d5d5dfa6433712b38f43f7d01",
          "code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip": "d9f2f8bff3bf5d9fa7c1118c0968e9c0374fd5e9a6d3f7f99352abc0841e3b7d",
          "code/validated-examples/2026-11-23/moving-waves/cases.json": "0b7092f12334f3ce018f0f837deb59803b8b14e50999a10e34de452b1038f989",
          "code/validated-examples/2026-11-23/moving-waves/results/ale-nonuniform-transport.png": "890de149235b3b4eb59127eb2fa19821f8edf2aada5ee42c35ca901db4719d8d",
          "code/validated-examples/2026-11-23/moving-waves/results/cgrid-rotating-wave.png": "6cbefd032d2e6324686e5ad43cb9d12687a6b65fe45f0f1b729c879e80ed9f6c",
          "code/validated-examples/2026-11-23/moving-waves/results/result.json": "e53ff99821e9977c975cda2a33d99b00d895901f1e428780ef27c10dd5242426",
          "code/validated-examples/2026-11-23/moving-waves/source-manifest.json": "8cf67dddc182fe3519eb33f89deddd711a9ecb639f3760e1edc0c88505eb8be1",
          "code/validated-examples/2026-11-23/moving-waves/verification.json": "29199bb55f03b1167eaa27115c8bb531006a298371f614d8c1397516c5862894",
          "code/validated-examples/2026-11-23/pic-spatial/atlas-pic-spatial-2026-11-23.zip": "51da779a41f2109fbd22d1628463b8be3770ee93b61e49529b1b48a19f431bc3",
          "code/validated-examples/2026-11-23/pic-spatial/cases.json": "162abe59e4c4e975cfc908543556206a50b372572356dcef5f908be739dd4d67",
          "code/validated-examples/2026-11-23/pic-spatial/results/pic-independent-spatial.png": "de8677583f27524c02fa336f64f31346092274ef880931f5b84f96f0ec2862f6",
          "code/validated-examples/2026-11-23/pic-spatial/results/result.json": "79fd92b4793f435e9899d9e50cb17fcdec9d5df116f3790ff7222edf2208ae3f",
          "code/validated-examples/2026-11-23/pic-spatial/source-manifest.json": "cb2990ccac19fc27ae3c21fbf0fe20d49592dfb1dbedfe25fa808094cbe38b55",
          "code/validated-examples/2026-11-23/pic-spatial/verification.json": "8d8a7e9105d39ea8f55a4700e686c074c77930b99a8146130cf2d1a4f58e0edb",
          "code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip": "c80b18e40f259d72aae6375d59faa0bd3c6c1b00b50da06538004bb6462a7185",
          "code/validated-examples/2026-11-23/relativistic/cases.json": "8e0f3c1834cf74a57e20628fcf6580b19b8a7153c6f7c33c9b0b0986ca680a58",
          "code/validated-examples/2026-11-23/relativistic/results/result.json": "30f709ac0ea4dac4819fbfca0c94ff045ca2b566d1245914d1a6aecc5bf86548",
          "code/validated-examples/2026-11-23/relativistic/results/srhd-collision.png": "7d8f6efe75187a64c54f399009f1b26ef8c6ffb9305ff5a33fd1573b9426f7e2",
          "code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven.png": "30955aa6ac1cf89f451811a1050fb3f696fec928512e77b355fd2af340fe9f8a",
          "code/validated-examples/2026-11-23/relativistic/source-manifest.json": "89496dc623ddb7a3c381539d403b1ad657cee8ad772509788f185b7364dd6584",
          "code/validated-examples/2026-11-23/relativistic/verification.json": "d2d62b2d0aa0e5f9f7e3a7e7991f24586fcc7c3baa3a567cd51f0d6f00367737",
          "code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip": "f7e852c18571791492fa4b804cba1fdd744909e690a90d2708a422a4b5e99d66",
          "code/validated-examples/2026-11-23/sem-fr/cases.json": "b1005680e6bd36a330dd178f9eac2c39444dc40c98f5dbf5bfd3ad01ca2c751d",
          "code/validated-examples/2026-11-23/sem-fr/results/fr-periodic-advection.png": "d4afeebdf38e32dcaf3a2c58288ef4ed2f1f79c7c32e89c80f40d71199a11c37",
          "code/validated-examples/2026-11-23/sem-fr/results/result.json": "f934329701c57bd4eb41cec04c0bbf374812ec0372739c3c2d869e9829b54a96",
          "code/validated-examples/2026-11-23/sem-fr/results/sem-poisson-2d.png": "fdad68cc85073ba5d51bc9b48b34c116896d2c99cf497bdda32faa2d27481ef7",
          "code/validated-examples/2026-11-23/sem-fr/source-manifest.json": "800461c1ae226cc1f4350d4fce65a0c24ef2bce851ad862ad55394b47fc321d1",
          "code/validated-examples/2026-11-23/sem-fr/verification.json": "63de17e91ba54215e7de815df931b8b2c6f04c65d5d43037b9c921c14ca75b54",
          "code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip": "259244fc5c237542ba577df62308fd2a3191979dd43717d58df33d8abb902644",
          "code/validated-examples/2026-11-23/shallow-water/cases.json": "9296c20b7609cb4acdcd5a0ce437781dcd2e7635dbfea0a924f8468a3e5a5792",
          "code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break.png": "462d58375af1a86ce16672c5ac827012a17f13902f40b622736382b1ace5fd6a",
          "code/validated-examples/2026-11-23/shallow-water/results/result.json": "49a56493e429dd3b4c9d6f8eba72c53ddd3469689699217157b9823a392c015f",
          "code/validated-examples/2026-11-23/shallow-water/results/swashes-topography.png": "3b91bc40a354bebf41dfae5658f077c4a2eb8ffcbfd537a6211c9c96a52dce2c",
          "code/validated-examples/2026-11-23/shallow-water/source-manifest.json": "0fdab6190462f91176fa2eb4eb452d6fb66c2066b0e07d115b8ea789231614da",
          "code/validated-examples/2026-11-23/shallow-water/verification.json": "e342321ddc1f7692e08dcc7a63478912956f63637c855f2f85eaf0999c4d22cc",
          "code/validated-examples/2026-11-23/slab-ewald/atlas-slab-ewald-2026-11-23.zip": "168b250fd18b209534fe8a767afc689ea11b6b8ca95657a7c0ff0d8803f00414",
          "code/validated-examples/2026-11-23/slab-ewald/cases.json": "e1533bdaff925ba7f441dd1c719988f6a8cbbecfe32516a9cb573518a39b7875",
          "code/validated-examples/2026-11-23/slab-ewald/results/neutral-slab-yb.png": "3eba6d26a3bf4cdde1ed6586f9a740199e73afbaf708e5d706fa3e48aa1e5f2e",
          "code/validated-examples/2026-11-23/slab-ewald/results/result.json": "a81227eaee02508eab1ee1b6bec2a9177131c798191ca2b4338cf7205bb4c8d8",
          "code/validated-examples/2026-11-23/slab-ewald/source-manifest.json": "94e960898e16b4e2f0c571deb81bad3e3602a7a6333a4beaa43a5272a9366311",
          "code/validated-examples/2026-11-23/slab-ewald/verification.json": "1ba388ae7557baa644f6b773811cf78ad23b20b5938db8a5d748fba741bc9684",
          "code/validated-examples/2026-11-23/warm-pic/atlas-warm-pic-2026-11-23.zip": "10661b33b9d36f35721fa1ed55b12b94926fe6fab47b8dd1e5dea52a61415fdb",
          "code/validated-examples/2026-11-23/warm-pic/cases.json": "34d7e1d14e91f84fb40883ccca8343dd216c7850826a7c6070c6139aee358730",
          "code/validated-examples/2026-11-23/warm-pic/results/result.json": "055d3a90ef7eb53cb59405884f2a6f9db3bcf9bbb0cec459f39d5e723615b03e",
          "code/validated-examples/2026-11-23/warm-pic/results/thermal-landau-damping.png": "a6f87bd3c015fffe2ae1c1496e5648aa67bc3fb81d14c0dac3c41f19f84acc01",
          "code/validated-examples/2026-11-23/warm-pic/results/thermal-two-stream.png": "e732225e4276913e1764258dda3fa43b7be3e0fc7dbe47bace295c5a007f1736",
          "code/validated-examples/2026-11-23/warm-pic/source-manifest.json": "c38a3af2f3854853fdfc29033ec482551cf187e76cacf6e85717d26319b98776",
          "code/validated-examples/2026-11-23/warm-pic/verification.json": "c8af7a2828d26a884774f3325c9fc64c489855db9a14eab6325b1f510f8953d1",
          "code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip": "9c119480261013ef8ed0c58716c45af5b9fb9d3e891aef56b95b66fbd8415491",
          "code/validated-examples/2026-11-23/weno-critical/cases.json": "6b68c525e99fe15adbdce97a5d078289e5df0ff5f63cd9c790784a29b979440b",
          "code/validated-examples/2026-11-23/weno-critical/results/result.json": "c4150a350d0854b3b815bd820790711ecdbcc7594690c0ad8c15e23f6aa3d05d",
          "code/validated-examples/2026-11-23/weno-critical/results/weno-critical-epsilon.png": "b2fae938bbb2e2f8b179f079baf86c85ec6ead23cc99ecbf019e4a2c80ec6167",
          "code/validated-examples/2026-11-23/weno-critical/source-manifest.json": "abd8b0a29bb81b7d98b897ec0a0eb409f77873857ec8199c3767f1ede11b43a5",
          "code/validated-examples/2026-11-23/weno-critical/verification.json": "ccbf3c6a2fe7055b324a0d98c152da909242f36e0c82ca3281038e4c9b0c165f",
          "code/validated-examples/2026-11-23/zalesak/atlas-zalesak-2026-11-23.zip": "28e7d2bc93d3a5ba1cb015c874c489e9fd1a2e8a586a46d519800c799b0fb6f8",
          "code/validated-examples/2026-11-23/zalesak/cases.json": "4ff0db4160a4da838ddb57089dae6849d18d3386fedd935365ab53795611831a",
          "code/validated-examples/2026-11-23/zalesak/results/result.json": "51851a31df72eec078e25171deeacd2699a9bfe9eedc55b4bc6831fd233b408d",
          "code/validated-examples/2026-11-23/zalesak/results/zalesak-rotation.png": "1d7ed7b6669b25cbe45951d26ffc82974790c5234237eff32e7456064822ed27",
          "code/validated-examples/2026-11-23/zalesak/source-manifest.json": "d13a134c2e791740190529a8a4eef07eda5126a14101155d254f450d0438eb55",
          "code/validated-examples/2026-11-23/zalesak/verification.json": "aad9b39c23d83e967588361edfdb05724f1ea3fade93843ebb05b5fd829ba44e",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip": "aeffa7e1b442f198ef2de55e453f82e5d6cbe30fc3d0bbd1112354a38a20a25d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json": "9a2f2e0e780151768247923a36b7274b1b014bbeb620de7bbca5a25d46d5bc56",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-fold-continuation.png": "bbe9b09cfbefe52de3bd35c667fb86452e425d3fc1baf539329fb8198d344295",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-matrix-free-jfnk.png": "c7818b4919abe37736a8bb683df9624c2ab5f4eacfce91a77503461acec35998",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/result.json": "6a4dbb22ac61f557b30c49ebb2d6067b41c6ad2f9040fd0752f49dc8b9884b5d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/source-manifest.json": "cfa8230836913a5f81d8e97c77b87716ce6d801095e9c95463e419ee8b94fe8c",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json": "4e08cc95cbb5ed520d43882c83da3ccbb644138d90ccf0bce1d408cb195beba7",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/atlas-maxwell-cylinder-2026-11-24-r2.zip": "bf2f69032cfe912d23e065582397202a695dde241350774a0c69997b70bd1a06",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/cases.json": "68902102c6f2dbf82608ef802b1dbc502aeb95f2c08590e762d4028d2950f2b8",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d.png": "b98bc1a387377a1428efcc57e5e5b987788598f99d9368b924c862118b71121e",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/result.json": "f0f035c4af8fd5d0b4fbf432f01abbbdca73dab2b6f62df90bba0735376ac1cf",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/source-manifest.json": "bd55f11428730f3ad2a4048b74efd4dc4eae9997e55c8bc151d5ed4c0adf2dd6",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json": "85cfc10421948d42deda85916ac2a6d4a41b7ad7af91db890fd91b5c745bf51a",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/atlas-maxwell-grazing-2026-11-24-r2.zip": "a9d0c65eb27e26b05eafd3774b9f651b01baf28e617769bb2bbcb7efb0b90d3d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/cases.json": "6b8417bd334606a183298f805a4337b9bda947fff47de60c34bd7844b69e4c7c",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/dispersive-grazing-pml.png": "55fef04a1f81b1527ecd40df74c6093dc48aa744bb7dadf286c217d69b414218",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/result.json": "01ca786df2c0659e190cee13012170367e8fdd86b9a0e9dcf1c9a71a9a3e2c2d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/source-manifest.json": "6ea7a32ee58596fde26b74b5992fd76b95cfa17895b0f40b7af7438d183fbc0b",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json": "4c8133a8a4042ed925fd21af37d62fe472978af2ac4fecd3518a9d2242db1de0",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/atlas-maxwell-lorentz-2026-11-24-r2.zip": "7af2a66b6defba64c5392f05292d2b49810140253455945d54112eb4594871a1",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/cases.json": "efbaea689701c155491c147a7ed1a7c4f55f6d253fc2a718ba5cd11ca5061c20",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/lorentz-oblique-sp.png": "dd090402eec36d647d7fc8b598bd79502853a28e7ca0fbdaed13fe707c91f489",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/result.json": "6d8ed5f5a1ecfb389610850e093860ef029faa5b1ecd60e719e1a70423429051",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/source-manifest.json": "f2a3b94d686d7114f9675e6d4f3afba01ffc63abdf137f739aa2052bfbdd64b4",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json": "7703e35d6a56ca69a6aaf17e7bd910bccad1c7cf21632e4625eda29c09d37d6d",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip": "19e6bed36d5a49a865881df12170edf9f79b4c5365e35ae91186eaf33bb5bc3a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json": "b88c01a4388790cc795041ffcecfcbdf465e8953443ea522d23247a715900845",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/result.json": "6d61f82c6c4854a92696faebb2f3fcc650b50abc141a945720d432077dd789cf",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/rk45-dense-events.png": "6c0034b85c730a1ebc76032ddbc7b5369b2e0cc1dc8eaa80cdb0ac9a8b73898a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics.png": "0928ef92d1b9c4ec2b502f7f56193f52849bb3e656076ad78dae15b34cdf1670",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction.png": "08b59e9171944215a9a4329f4f2836ddb9bc16008f81bf4264df0ac4923bb14b",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition.png": "9b15a3f5b80d23ad8b618411116389eb2057f7ad24a927abb6327e1a444b0f10",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/source-manifest.json": "f45223afdb2709aae27d4a6bc0b45b32c78e15b17012dc30cfe6f100acf064ef",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json": "56e03be5a74a8b4519e131c8988da000e9429412a97ce9f0bd04c83907e930f3",
          "code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip": "fe1e3d790bd9792d8781243dc4d5ff40d3491a181a11c795569f3f4e542ed7e6",
          "code/validated-examples/2026-11-24-r2/radiation-matter/cases.json": "c5522498e8c797035b7c093d4371d88a7950e19f26ab6c6495faa81e7e1b8ebb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/result.json": "39c457ec19fa3e73ed021778b4fd4fa19d112cf895c344cf7ffed63847ce9e54",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-diffusion1996.png": "964157f16d93c4ac4c67a3301874b08ca2a7ee4f351a59746f5402a57c7bf0bb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-transport1997.png": "2a240064c614ffa562b0e0c48a0cfa3f19a748d9286bed484eccc95e03a1fb75",
          "code/validated-examples/2026-11-24-r2/radiation-matter/source-manifest.json": "9786f8365507f141a6d3bebc3035e5177bc4a8ccec3ac747b8bd5a7eaed50aeb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/verification.json": "cbbc27e98b13939b705bfdcd85593747dd7ef02e7b5eaf2d9ef2a838007107d0",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip": "3d14112335ce8a55cce306ec689d430f172d02a49f4675ae5948a2fab7ca1452",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json": "604f637dccb85e22735600f1cae8e98cec3332d1eab1c4b12ff8d8e293eb33b3",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/fem-mass-eigen.png": "e11b96d613e8926ff6634cec704cc939a47f027573456eceb6db29c5735aac5b",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/pivoted-direct-refinement.png": "8665d2dfac7df143f2866b6631b13473a4a31006ab9a2f1fbae92d47072b147d",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/restarted-shift-invert.png": "8f8a5b33041f5c106a34725d399120fe4e26887129fca43c3d147867f474d84b",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/result.json": "caffe188cea7298dea1a3592fb4815992fa6a4f2900db99ba8443d1199e21dea",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/symmetric-saddle-minres.png": "284a97ea6a236090515681f1691d867300e9a10da2bd0388f647ff6ad4239b46",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/source-manifest.json": "038537fee8708cb5bbc02d18e902ca546db191f7345ecace52147f6675554a95",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json": "4ed120693891dd4f94a207b080fd40fe53d3b1191274ec621de131e83fac16a7",
          "code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip": "6b78fd9d4320e9790bd6ebe2a0ef61a25c55c7fdc0a14dd37d0ca1a37b80a5ee",
          "code/validated-examples/2026-11-24/adjoint/cases.json": "2ee30f6ebfc8e1e49d9fb581e19dcd821f2b6f2b02a2f27400272d0301071645",
          "code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp.png": "0ac69bd544a89a7f831f8b4f1a5a5beccd853d70523b5d99c96aab49f70acef3",
          "code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity.png": "3737963ef529d6e392bbbcd7b3a9cb4e0e50c85ee51bc996cab879d7a2d06678",
          "code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint.png": "acea428c2a5451bf7f9af8238c0fe3a41efa89178960bd8b97efee04f72d1f20",
          "code/validated-examples/2026-11-24/adjoint/results/result.json": "adbb489d0cf730f76cd1bfb1b7b9fe85948c42b4ed90dac7595aa71f1fbbc036",
          "code/validated-examples/2026-11-24/adjoint/source-manifest.json": "3536c89cf5356d8f0bb9eda75674cafd4741862cf7f7d479a0a3c377aa0b3a34",
          "code/validated-examples/2026-11-24/adjoint/verification.json": "4a2d6bb02db35895f7621ead01f1603269523980a83aa3120a04412032dbf604",
          "code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip": "3f4d3ed14053a3a2a6f495c4445fb5c64093e59c07559b6632d2cdd9ea454fad",
          "code/validated-examples/2026-11-24/dae-controls/cases.json": "b5a4e533751629a22667809a1d609ff709a8ebc0b121a7aa3bbb30e70c82f2ca",
          "code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum.png": "2c9ab9c83084ab5d2edae4672b52a53a8a36c027b4977e33815b8ce335e7825d",
          "code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization.png": "85ceac38e47526e37f66ad9295168ab2d4a5e518c9bbbfea90d0456c5cc38495",
          "code/validated-examples/2026-11-24/dae-controls/results/result.json": "a6bbc6b2201ee1f9992a450ffc268e7351f60c1947085b12e4387c05f4e42499",
          "code/validated-examples/2026-11-24/dae-controls/results/robertson-conservation-dae.png": "79352aac7310de162443e3692f9fc32898ce8c3f73bb0d6088ae40aead2e1236",
          "code/validated-examples/2026-11-24/dae-controls/source-manifest.json": "d2fb466758236e7de6b078693209262ad99f3eadc343e9e719fc990a6e3cec4c",
          "code/validated-examples/2026-11-24/dae-controls/verification.json": "cbc490c02eb2c86689652cfb344a208bccaa8faedbd8d893564d4732eccaa46c",
          "code/validated-examples/2026-11-24/dsmc-shock/atlas-dsmc-shock-2026-11-24.zip": "92794cc568e7857346a24489eddaae113eb60754de7ba717254955ace9d8d961",
          "code/validated-examples/2026-11-24/dsmc-shock/cases.json": "d5123d6e0f48145bcf0b25a68cffb2f9250bb019e21ea42760db848aed536b22",
          "code/validated-examples/2026-11-24/dsmc-shock/results/dsmc-planar-shock.png": "7e0e1af4543efca816a5b900b2f4c9d4fc3fccacbf1eb3e367e6e4775c2cd92c",
          "code/validated-examples/2026-11-24/dsmc-shock/results/result.json": "a4cd1e0092935bccd85bc0cf14086d01c723f05e4ce9474c3563283b3a55562e",
          "code/validated-examples/2026-11-24/dsmc-shock/source-manifest.json": "cc8ff5afec49e7f1ccffd2cce91bcf85e4e116c7389342304667bc7c9bb5eccf",
          "code/validated-examples/2026-11-24/dsmc-shock/verification.json": "7e7919032dafc67b5e857acd4464516cb4b742eed89ff8adae7f3c8cf75a96f5",
          "code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip": "4e3ef28ab6c91ae62918b7effc6f37097ec0f5a4ed878d4d33fa06e1945329a2",
          "code/validated-examples/2026-11-24/geometric-controls/cases.json": "f97c3c5cef1540cba0c16b8f8d32d70696d4d22105eaf784ff2e17cd3ccecd8b",
          "code/validated-examples/2026-11-24/geometric-controls/results/kepler-eccentricity.png": "43b8dbc48c05c258930ab6466734c3460613fe1372eb66d6c7c826c077b64b21",
          "code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance.png": "d43c92c73eeae7dbbd83d9d13abdef46d1ed9a408ce3fb5bf958ef7be9172e2a",
          "code/validated-examples/2026-11-24/geometric-controls/results/result.json": "1e0ba587a26f6b15380621e3b04f44f2dee205d5ffe49086fd23c8972c85510b",
          "code/validated-examples/2026-11-24/geometric-controls/results/shake-rattle-pendulum.png": "1f59c992e01e6258c987ec518a675379cb426e43e1f8b2ad4f60085bcbba9794",
          "code/validated-examples/2026-11-24/geometric-controls/source-manifest.json": "ef06a73e7a39a839112d5d1c3bb962860dc37e95eec1fb80e6ade23b64ab844a",
          "code/validated-examples/2026-11-24/geometric-controls/verification.json": "507d5825483d27a7cefe5a3ef683c4e5a818234d4c8098a97772e92de056d50d",
          "code/validated-examples/2026-11-24/globalization-controls/atlas-globalization-controls-2026-11-24.zip": "a8d55166dedf528bbb143080998b5bdd0a95ad37d29d589206499e23dbc9fe4d",
          "code/validated-examples/2026-11-24/globalization-controls/cases.json": "257b16d3e1af5cf9a9b53c747314e9c58d6b0fb2c98f445d4809f8f4eb0e7e66",
          "code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts.png": "47b63b55ad7ff1fe1fc698e63b13c7b464a915a2f51a353f9ad3abfa63438feb",
          "code/validated-examples/2026-11-24/globalization-controls/results/result.json": "64a4ee192598660d6aefcb3bac2693a59bf568a5e2ab4fa7cbe9fe529ffa0218",
          "code/validated-examples/2026-11-24/globalization-controls/source-manifest.json": "3e1ad64fc8d9e844ec4495255e6231f057a4d6750088dd969617ccfbee9f3078",
          "code/validated-examples/2026-11-24/globalization-controls/verification.json": "bb03e72bf192c56a1d2c720660880340c0bff4fc01217f907bb7d949880e09c9",
          "code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip": "ffefd2d5876a3db10596d6e1f089f73be7a82288d63f348bcd960b9497412b44",
          "code/validated-examples/2026-11-24/inverse-optimization/cases.json": "9dfc1a14b447d70b2bd903a397cdf77d28ecb0e462cc876bdb3b44db9197150d",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls.png": "59f4889b7cf7902b90266e488c6fddb2efcc9b7e84826120d9989d2b403f69c6",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds.png": "04478d0ed7086362be1708314eb1d8bf5648f7017bb9efcb729bdec42f67fbe1",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization.png": "507419bc07f14a0101bc449dddfcd1b89de53895ced77d238b4532681872fede",
          "code/validated-examples/2026-11-24/inverse-optimization/results/result.json": "48ded080378cf6e3f6aebf005f41b70c7f6f7065f741d15f3f700e821c919218",
          "code/validated-examples/2026-11-24/inverse-optimization/source-manifest.json": "8d39bdf4a727cd5d32467939fc8eda396921f77e83b58b70272af8ac77d5c618",
          "code/validated-examples/2026-11-24/inverse-optimization/verification.json": "76f3f6b1550ce190e3d3afdd4b9a4e2f75373c58d97ccd655b2ac0bad4a3a74f",
          "code/validated-examples/2026-11-24/lbm-annulus/atlas-lbm-annulus-2026-11-24.zip": "c38c290902c1e344b4905b3141d0212000525f45d97b0104ed35c3b8d4f6eb1b",
          "code/validated-examples/2026-11-24/lbm-annulus/cases.json": "8b29983bdc91a9b27ec825b857e45718240604a673831a6e5facba65a9d27959",
          "code/validated-examples/2026-11-24/lbm-annulus/results/lbm-annular-couette-control.png": "c86a5efb70642d1e1ddc4333aef5900cd6fdf74610f9d4456ba4e49008afcc77",
          "code/validated-examples/2026-11-24/lbm-annulus/results/result.json": "2efe456b62a078d6e80569f071d46680182cba2709816acc4b68f9fea67a488e",
          "code/validated-examples/2026-11-24/lbm-annulus/source-manifest.json": "0f5ae6b66e83fbfcf5b142c533caeddcdc78b0c7e4679da6567547231aa48c3c",
          "code/validated-examples/2026-11-24/lbm-annulus/verification.json": "db353908280ce48e35d925b11a6325dfccb2e40259588f688cde76cfbcacfaa6",
          "code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip": "94781f84128fa97fb59fe1a00a469352db69fcca082ce170fa3b881919f5cdda",
          "code/validated-examples/2026-11-24/lbm-cavity/cases.json": "a72f6113a8c12758aa53865e02bfbaada371c4ccefb9715cefba4e834202346d",
          "code/validated-examples/2026-11-24/lbm-cavity/results/lbm-cavity-re100.png": "76ebf22ef9d76d6d302a4976a01d0a02d866314f10c37b9aa4af61a214a2abf1",
          "code/validated-examples/2026-11-24/lbm-cavity/results/result.json": "0fcabbfdce818c2bf84a977cd53b7fcd7fdbe195fd0e1532d3097f7a86712d5e",
          "code/validated-examples/2026-11-24/lbm-cavity/source-manifest.json": "840d5366e967b00ce902ac881d9785ebdcbd110cfcf0b2f5a2cd15c654e9c690",
          "code/validated-examples/2026-11-24/lbm-cavity/verification.json": "52d15320dd9a967edcc92c7e66e9bb99b99db89e6f765c7ac33b28213dc64f59",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/atlas-lbm-curved-boundary-2026-11-24.zip": "69757fbf7ccab53450d7bdf6ce3023cd6f5ca3b42698d2e8c7a383421a1c640d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/cases.json": "a6423cddd48d0540aa5121e0ea3d8b84e8db9792d8650582e9f6e22fd168e78b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/lbm-cylinder-re20.png": "b43d756e18fa6d84f5219fc00386da735086c577fe7baab622df97d46530ff3e",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/result.json": "954e50130a966eb647e09bb3e6ebd2ce8e73f3cac34fbe5094d0eb5fee77088d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/source-manifest.json": "cac10700634effbdb134202fbaee4b257121293a3c501a15430f8cbd3848db6b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json": "2c16481aa5f2081be0aea7ecd234e0c435d14f9e8bd587db9d879b6ff9b93807",
          "code/validated-examples/2026-11-24/lbm-taylor-green/atlas-lbm-taylor-green-2026-11-24.zip": "90d6999a33f47bbf03f359dc63c5a8d6ab729c0f905a8aad292bd58d1a070a22",
          "code/validated-examples/2026-11-24/lbm-taylor-green/cases.json": "af286deb690d8f0dd3d11e881f7a2f23c212b8610c0cf91560a15b8ac249d016",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/lbm-taylor-green.png": "6dfa4f79ffabe83e6292ffab222102f557e5b2e6a8a6ea56ce36d308d6e38871",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/result.json": "e69681e105bfa75f52761a678fc3f6fabf2548bd7cff9fb345a406c031eb8e8d",
          "code/validated-examples/2026-11-24/lbm-taylor-green/source-manifest.json": "b3970548ea98ed3f4d1f1e5813b12eadb6ebbfebb0c877a54cdaee2cf5902096",
          "code/validated-examples/2026-11-24/lbm-taylor-green/verification.json": "19eae401bd03c04f643579e45210cad612852b42c134573bbefe22582f1075c1",
          "code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip": "54e5f9376beacf41338b3b810657bb4671dabef937d748bc96834e1e3b35f233",
          "code/validated-examples/2026-11-24/mhd-transport/cases.json": "351ec0540ab5aea5c75aebfd90c9800d7e7fc8eb742dbbd534d80f61437a3914",
          "code/validated-examples/2026-11-24/mhd-transport/results/circular-alfven-refinement.png": "912e84a14005ad39654a6af4f60d6ad1332cea79aac1d3db62acdf42a2d9a77e",
          "code/validated-examples/2026-11-24/mhd-transport/results/magnetic-loop-independent.png": "0dbe625cefb48f305a884209bc7c1a1083d7473ff25ce29dd51990409505d2fb",
          "code/validated-examples/2026-11-24/mhd-transport/results/postshock-orszag-tang.png": "8bd8a6fc206ce3031c036a00cb9a1af12277e2fa0c934aa2c478de2429c33412",
          "code/validated-examples/2026-11-24/mhd-transport/results/result.json": "e2aa4b6fdced4ae24243459acffcdc20110481094b837c457fb434432df4da61",
          "code/validated-examples/2026-11-24/mhd-transport/source-manifest.json": "68138759230a5f1b1d874d7503c4932cd3e55dbdf8b0a3d192da53683d89bdd1",
          "code/validated-examples/2026-11-24/mhd-transport/verification.json": "ee680eda66d874deeabe27abfdb59958894a18be83445ed9f48c82f3080fa21e",
          "code/validated-examples/2026-11-24/radiation-geometry/atlas-radiation-geometry-2026-11-24.zip": "20a166a35e5e87275be4c1bcf12a31742b267ddc9f9a424a293852da53c672e0",
          "code/validated-examples/2026-11-24/radiation-geometry/cases.json": "297e1e3fd8ebf0bdd504faf9005f7ef58de0564ecbec7cb6405d2c3cca48f3a4",
          "code/validated-examples/2026-11-24/radiation-geometry/results/opposing-beams2d.png": "27bcf9ed63f5773c8719b6cd70441069b90a0066f30d1a7be6f79b92a53329ca",
          "code/validated-examples/2026-11-24/radiation-geometry/results/result.json": "4453e68f6a856f65097bbfe36a154b74f4437e99a217300e4c010176a3ee7aec",
          "code/validated-examples/2026-11-24/radiation-geometry/results/shadow-absorber2d.png": "31ed880840e9fb99de2f85001a1584449d0f2afd77402d48c06dbe948bffba6f",
          "code/validated-examples/2026-11-24/radiation-geometry/source-manifest.json": "83fec8d3ed8a7b56fe191624cb2222c8720db4553ee2c28f5302ee5da8754d13",
          "code/validated-examples/2026-11-24/radiation-geometry/verification.json": "d98432e748b5b009d442b3a2fc4becff23c20f43fc9c012cce7d6fe74931e4d9",
          "code/validated-examples/2026-11-24/radiation-scattering/atlas-radiation-scattering-2026-11-24.zip": "52323265fbea51e79d109b45acc8c4c69d210ac70a8f49ecac6d4fa1f16c33d9",
          "code/validated-examples/2026-11-24/radiation-scattering/cases.json": "b211e20e6d5d40c1f7d16070b4e111915d7385b03dea26da72ebc1ed744641ed",
          "code/validated-examples/2026-11-24/radiation-scattering/results/isotropic-scattering-slab.png": "3cec1688a221f639f9323e5db61e258798ce6c5761d8e1897ba19d4b8dd13077",
          "code/validated-examples/2026-11-24/radiation-scattering/results/result.json": "7bfe8722dc42743a829debfb52222687f767cee18d1d2aeb9033adb4228e87b5",
          "code/validated-examples/2026-11-24/radiation-scattering/source-manifest.json": "030a887ec8ff157149733ec9707960cdd5459f7d125352f632cc4f6c05cf6def",
          "code/validated-examples/2026-11-24/radiation-scattering/verification.json": "7c1bfd3319d1743eb6de888b52c7e7498954761ffb8e8c3f2b6d5c6d3754011f",
          "code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip": "9ba9d564393bf64d33ec79add1648082e72356335051da99f228e9b0ee5e850a",
          "code/validated-examples/2026-11-24/reverse-higher-ad/cases.json": "444d6805b5f8c87636e6bd1de91ae02ffa9ce3c8aaec7b501d5754e49e3395ca",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products.png": "b8a41fc333194a9cc5b39df62c894f9ffaaef5827b9375a1ee88e7839d3d6c61",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives.png": "7fe40a7026b4a60350785f57d21a937604a2a163a5e10da0a23a641de5f173f5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/result.json": "c7e23a2174d768b1bd95e1170e0e633efbec172c4e3cf3eab8e5f61d020d8374",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality.png": "e75030219736de92e19b2f2ded569a0d19de5fbf3916c1db2ce3d55e9ea0f433",
          "code/validated-examples/2026-11-24/reverse-higher-ad/source-manifest.json": "a6933b5568bf03c5306f25f74bc36435cee98f890bd8b30364390cbb3f0fefb5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/verification.json": "1cb830974a5e0b4571ae3cec9219bddd4ca856a3f5c47130787daaf9ab81f641",
          "code/validated-examples/2026-11-24/steady-rk/atlas-steady-rk-2026-11-24.zip": "a6524122fbc92701504894dff03837587170c0f4d39ce50657d4d5a23d36d3d9",
          "code/validated-examples/2026-11-24/steady-rk/cases.json": "faced210cbcf6c1ef091d18f0af09b5c973a5e04ebb78e44e869071bce2c6e13",
          "code/validated-examples/2026-11-24/steady-rk/results/jameson-steady-linear-modes.png": "29bbdcd63dc7154cb330aca395650a32045cb43159dd07b05b47ddc53774f1c7",
          "code/validated-examples/2026-11-24/steady-rk/results/result.json": "304601760794cdec210ae729223b0d0a57d987a5cc7ddfd5da8323c86fac6e48",
          "code/validated-examples/2026-11-24/steady-rk/source-manifest.json": "05dd64c334156ee7ea2d10c47efa4d5822cfc3ba61ae3ad5867aeea3c6cad13c",
          "code/validated-examples/2026-11-24/steady-rk/verification.json": "037f6c02ee4b1a1ee5147e7340dfd3ed0599c9ae7b53a260479a214160ace43d",
          "code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip": "6a6ecc012df95853e20b2aa6db2fcceb8fce216872805a2b285c1f123a1e9801",
          "code/validated-examples/2026-11-24/stochastic-accuracy/cases.json": "32bbca261339410393cdbaed888ab3b226374b7dc2b9308f0aaedf0c90cc52bb",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-milstein-strong.png": "c685eb0739e84174bb27422cd121b765cd3b9c7997b9a6d7a244bfb2bd3061f1",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-weak-moments.png": "42bb47be2ff7b39fe649775364a1319e035c89c81fc9d9d08701e442ffbf09ea",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/ou-weak-moments.png": "bc9f1e1e4b9a8eec3a6a6acb8891876ea642627046bd2395f07d63453762569a",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/result.json": "9322e0a28a62774d84e4f38504d05063d8e668e11599f4959aab186d06a38016",
          "code/validated-examples/2026-11-24/stochastic-accuracy/source-manifest.json": "996edb048ee701274828fcbac37f400c6da4748e926c51825f256e64a61b86b4",
          "code/validated-examples/2026-11-24/stochastic-accuracy/verification.json": "1bf7faf0bc801f9206bbfa6e0072f7f3af2aae809d7154aa77aabae11c3d31a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip": "313b9cb048b46d4dedd13dc214b7eb25de4fb72af01e267fa69da7e460f81ec3",
          "code/validated-examples/2026-11-24/stochastic-estimation/cases.json": "ec2095c7748dec022e754e3f9898b510f2fd3955d82b52c116374a410c7f3f5a",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc.png": "a2ce774443577b3da74150837a0c44d6bbb6e5898a996c840d4fdff9f52419a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance.png": "4e91eb3f42e994cdf26844cbd3fd7188f3397fe0d889a8477786a49440b5fac8",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json": "267e0b0be6f4a5fbcb8b116837f670d8bfacf09f0a7cda25f8e97956dd180435",
          "code/validated-examples/2026-11-24/stochastic-estimation/source-manifest.json": "17ec6615e238e14afb92b67337262922ff12e299e9f5358457f16db7e6c81def",
          "code/validated-examples/2026-11-24/stochastic-estimation/verification.json": "04589e7e1285b60e3d327c5772d392405e04f5fc9623a0850b38c9eaa9478f90",
          "code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip": "7dbadeb591e3329965c2ab5aa7f6025e5d8c18a438b7264460370ad64bdaf053",
          "code/validated-examples/2026-11-25/approximation-controls/cases.json": "5b422ab05c5f902f238be33541a72991228dae016b0a46fdeaed38df16873a4f",
          "code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold.png": "8515541cb6ae0fb774e093238e0b21983b29749053db2776e45f17dbc7108f51",
          "code/validated-examples/2026-11-25/approximation-controls/results/result.json": "8db40827ec3c82334006c5dee9fab5bb0605045e396e580af75ea68c9e090259",
          "code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw.png": "8cf8b9c5946bbec3a3c4cef110ff3bed1c5ddc9edf77c94b6a454129e2c536fb",
          "code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls.png": "c0ebf146b8708eccd7174ee553417c6224f36c03a97ed6e8a09efe7a894e6a52",
          "code/validated-examples/2026-11-25/approximation-controls/source-manifest.json": "42ed019623f85764b60e8599f22fd4dcc130ac3eadb71e36553a029ddc31f084",
          "code/validated-examples/2026-11-25/approximation-controls/verification.json": "4a492b3d14bd72ead4daa18b68d791fb9b58cc49c426b87c30ebf2b0d439f7ab",
          "code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip": "b67232232a461e8ef0e24d522a3e40c9af64b8d90cd55c9657c955a92772b042",
          "code/validated-examples/2026-11-25/biology-ode-controls/cases.json": "ba2a1ca599d893f8460f853b712f407784d1b963ed2fac778193e275652225c0",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls.png": "103d53258302f2855b7c7c9cca7840245a257909ca12163e8cd7a4d972a5871a",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png": "e3131f516bf0382697622af312169367ff29b7ab0b5ab15fc838dea6f3996ab5",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
          "code/validated-examples/2026-11-25/biology-ode-controls/source-manifest.json": "6b39422e0a480658f7435dbfff210ade94c3016ec5cc7cbfc55e54fff3215016",
          "code/validated-examples/2026-11-25/biology-ode-controls/verification.json": "b6106b16b00c01c4a8fa95e0fc44d8cddf2f41ae19973598df7aa5c4e8a3cef9",
          "code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip": "8abffcd65c0fc14eb1a346dba17e70097e2dc8806b348e114fc449b4fe0e0419",
          "code/validated-examples/2026-11-25/biology-space-controls/cases.json": "9128ac9e123ac817a890e279433ec11d275c52b0e00b33575ca69d6b3d967a46",
          "code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front.png": "1f78a6525f5f45a54a61f6a8d1e6a3f95e34d85a3d9211ef386d42fd8c8378a3",
          "code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux.png": "cf69138e069f3f733193297d9d526814e6d491655054f660a679c3ec530956f1",
          "code/validated-examples/2026-11-25/biology-space-controls/results/result.json": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
          "code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes.png": "f989caee1655dd22ab0a8aa99d3e8b9b4d0805d72bb7e425fffa99ec22e35a33",
          "code/validated-examples/2026-11-25/biology-space-controls/source-manifest.json": "b9ebb71638b3f18fde2d5b32b8042016e0f33ac1daa42173937f957c3f65d0ab",
          "code/validated-examples/2026-11-25/biology-space-controls/verification.json": "2e7efea396ecd14287ef8fe8b7326d88c61955a6201431eda4dbaa09c26daed2",
          "code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip": "843f8394607db82a40af99a34785cce4f22e0f26f3b85d2375f121bcc9ebd6f4",
          "code/validated-examples/2026-11-25/quadrature-controls/cases.json": "f900a3245e2b6ae3b446e553a17f93b507444654bce72ffeb1003b95bc97446b",
          "code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential.png": "54eff6035d84c6fa0bed04722537c85d31653911b6b1196391ea6d538f00cb7e",
          "code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection.png": "9b45e3cc69ef7af27848683d0e7955c215c90da800cd6313d092f0afba36bd5f",
          "code/validated-examples/2026-11-25/quadrature-controls/results/result.json": "08484664c27e9342f071c78695b31198775561ea8f39f663b6859665190ccede",
          "code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions.png": "3f503ee0571df93719f30817552dc5f8152a5042975319acd9a450599f2ecbdc",
          "code/validated-examples/2026-11-25/quadrature-controls/source-manifest.json": "7742ff5dd15bd7b848464e4ada267e7d861825f961ea0e15a982be46e2b8708e",
          "code/validated-examples/2026-11-25/quadrature-controls/verification.json": "cfc7e98903ca8dcc5b11245f15d94b6711aa5ab7992ec29b2c9b291552b85e08",
          "code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip": "b332d168c00bd46862a4b5a98e42054e1749e0b734318e96af0049ab9d255cfc",
          "code/validated-examples/2026-11-25/quantum-small/cases.json": "4db1de209977cdc525037ebb1221db185dae82c042f241e2b7277569b10674a4",
          "code/validated-examples/2026-11-25/quantum-small/results/atomic-reference-cards.png": "c3174a47c54a214446573187e936170f1bb4f1500e2d6beeb8e1e0332718d577",
          "code/validated-examples/2026-11-25/quantum-small/results/h2-rhf-uhf-fci.png": "39903417b2c3c3c1e763fa687cb35c08f53f781951ec34e29ad25ecb32baee77",
          "code/validated-examples/2026-11-25/quantum-small/results/h3plus-mp2-fci.png": "36b5f3ecf0079052f304681465ca846fef3dba571cecd86311fa4042cff130d5",
          "code/validated-examples/2026-11-25/quantum-small/results/periodic-he-reference-cards.png": "15482a6b83ba4d281aa350cc39ad621273694fe0126489b1992f606caa1e51c6",
          "code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png": "0209e46d2c2a5690ad05796c1d2077f0f5f34b38aba51cbcfed8deb40d4764f5",
          "code/validated-examples/2026-11-25/quantum-small/results/quantum-box-ho.png": "a14a5ca14665349629e371d2c96992f3f015a7dcab40b745a0c5f9f6c5a34325",
          "code/validated-examples/2026-11-25/quantum-small/results/result.json": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
          "code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png": "cdd2033e650a54ceb9fb961b3717f7405b12d7fc6983891d03658f1e10a5df2b",
          "code/validated-examples/2026-11-25/quantum-small/source-manifest.json": "b13b8873c5f74ec3b1b25207ed145cf7ece1ceec2e0e254a9b7f18e93f73350c",
          "code/validated-examples/2026-11-25/quantum-small/verification.json": "f78f47618f7524ef69e2b96ed460f1d1e4636cf42775f1ae643e062dabf99dbe",
          "code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip": "d341b8a90e0b6ade7c70760a2c32a9f3825a6b4e162b221c7cc95b10f3cd40c1",
          "code/validated-examples/2026-11-25/small-models/cases.json": "7da1b291ce84a8133573794574cb539f6d3c5512571cafa8f05a67ad1d6acabc",
          "code/validated-examples/2026-11-25/small-models/results/enzyme-qssa.png": "9f8ee2648321815e570a9415a71d42e1b7f8228ece70e9ff797860f23f7eea8c",
          "code/validated-examples/2026-11-25/small-models/results/fno-periodic-heat.png": "ea28a5f74ffda13ea9bc3261d83e8085994e36345dfab622690ac706ca2c3312",
          "code/validated-examples/2026-11-25/small-models/results/lotka-volterra.png": "2b0fbc061793a1f77310488f6351e2b8315fc2bc4da8c2f5946024d5f4e8d029",
          "code/validated-examples/2026-11-25/small-models/results/pinn-poisson.png": "bd65a9cb67aa5e92d5c81903ad94d2e6afae9eb3c9df85b7930c3e1b9231dad3",
          "code/validated-examples/2026-11-25/small-models/results/result.json": "2e0e830c2fa65aea6b67833b260cb617d794f41e4832eb8600db5fe8ab60c627",
          "code/validated-examples/2026-11-25/small-models/results/seir-linearization.png": "3ee8e7e8fdab4934bfc1ef679ccc39722c2412e95331bfb26800ae1c4fe80e04",
          "code/validated-examples/2026-11-25/small-models/source-manifest.json": "20f3e16af0c6684b77e5a132e6d2ccd26f82de14203fdd9474d9bb4866e5914c",
          "code/validated-examples/2026-11-25/small-models/verification.json": "a134ed7650c468598c7222c994e2ae49a87c4584264269747c4bc2141a115145",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip": "836113a7e8859d41b2697177f74cb2c8c8185a6fa4f4630773b914095ed10de1",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json": "8763d8bb27b77b5f014914065a50a49a2e2b2b552128ce4c595b6a391de17c32",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/deterministic-thermostat-contrasts.png": "aecc1b9245f2bf9003cf77c627149b9255606cb728c08b5f00fef00a8fedff2a",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png": "1af28c5089da8b6a578920dbc16ea129fe71fa461d1114951d639038065181ab",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/source-manifest.json": "6e64499f6bda68ad17ccc7402e49a7296b82d500174ce0eb238e0acd076cc45e",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json": "c3273335cc6619c07d956252d65b00abf58ff3497d0a35776b3fc376ae70134e",
          "code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip": "00f72007e16701d4f41b587dc5b8bc3a158f2b6fac3f8b933aeacc3f7973f6bb",
          "code/validated-examples/2026-11-26/variable-eddington-controls/cases.json": "7492e8b233a3707cf64f7aed8b0e604bbde61665a97def6253073d9259fe02cf",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/result.json": "09320fe40bfd9afea94bebd59b881d7a356bc8f4c9e07833e94fd1483974ba4a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/vef-fourier-scattering1d.png": "bf8f354b57aad3bdd6ef72d861b12f04b5369c173b26995502a32d96a7e0d103",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/vet-fourier-source2d.png": "eb3792a2826a804fc272a86872f6ea33a45e455a4eff95ba0161bc526ac5a81a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/source-manifest.json": "8e35c943abc9fe9e5106e4fe0e2170508dabdacceb18ae97595690295ed3ca54",
          "code/validated-examples/2026-11-26/variable-eddington-controls/verification.json": "03a659dbc41042cf40f75128550eb233b3ffc91146db65ff479121ba626512f3",
          "code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip": "ee30e4ddf4909e5440bdd19e682bd0d5313c18f3d5f838f296f7079e494180fd",
          "code/validated-examples/2026-12-18/continuum-particle-controls/cases.json": "8b4b8db859d0bb29a4c156beb7d02c5270776c460bed9e1796a409f3b1beb712",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/gsph-sod.png": "a241f52ad25a0448e579a4a93409cb3b985b51bd66786e7f3803dd6b31ae0074",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/result.json": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/saltzman-ale-piston.png": "0556a8dc0d7e640f72a09084e59006581c97b2b25cf8e34eb722d8c54967c67b",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/sph-pressure-acoustics.png": "9e9fc0015e4620abdb5f61ab0cd0ba30dd0883e78742b3b95dcacb77f5a7b37a",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/sphere-zonal-balance.png": "ba2f7b0ecc5739b3461700026043806349712d6a354962b3933158a2988c9525",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/williamson-sphere-transport.png": "4cae679d964da945d9df03a57c269b8318ada9df361d0c9a502ce53486e202c8",
          "code/validated-examples/2026-12-18/continuum-particle-controls/source-manifest.json": "34fe86bffd6e438f32c8a8b6dcda360285c221b6afb685db0ffd206b46c0379f",
          "code/validated-examples/2026-12-18/continuum-particle-controls/verification.json": "edc6ecd8961703ac431cc158468da11cc034bc6f7dc61b56dd8f2f03f67b2638",
          "numerical-methods-atlas/assets/reference-solutions.json": "c33118198faa7b35b4f66d7aad6353206f6d90c848f12e0a059874b91f897edc",
          "numerical-methods-atlas/code-and-data/examples.json": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
          "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b",
          "numerical-methods-atlas/gallery/preview-manifest.json": "16c2cfdb46833d74cc2ede80e6f73ba5a54206616d12ddfe2ab1261a8ab3b6ba",
          "numerical-methods-atlas/locales/messages.json": "5afdb797b5d4cd4464220baa7112e0c0a68fbb1e344c35182c58bd9111b91253",
          "scripts/atlas_terminology.py": "3abe65776c82d3f0c3fd01396ad9efb799ebba3515b50fe7844db0f01778779c"
        },
        "problem_id": "immigration-death-ssa",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-biology-ode-controls/#immigration-death-ssa",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-biology-ode-controls/#immigration-death-ssa"
        },
        "reference_files": [
          "PROTOCOL.md",
          "source-reading.json",
          "acceptance.json"
        ],
        "references": [
          {
            "id": "gillespie1977",
            "review": {
              "en": "Actual selected read scopes and unread limits are recorded in source-reading.json; no full original-paper equation/figure reproduction claim.",
              "ja": "source-reading.jsonに実際の読取範囲と未読部分を記録。原著の全式・全図の再現とは主張しません。"
            },
            "review_level": "selected-primary-or-bibliographic-see-provenance",
            "title": "Gillespie(1977), Exact stochastic simulation of coupled chemical reactions",
            "url": "https://doi.org/10.1021/j100540a008",
            "year": 1977,
            "year_role": "publication"
          },
          {
            "id": "massart1990",
            "review": {
              "en": "Selected original abstract on the author-uploaded page:IID/two-sidedconstant2. Official body access was blocked by an iframe; proof unread.",
              "ja": "著者公開ページの原著抄録でIID・両側定数2を確認。公式本文はiframeで閲覧できず、証明の全読はしていません。"
            },
            "review_level": "selected-primary-abstract",
            "title": "Massart(1990),The Tight Constant in the Dvoretzky–Kiefer–Wolfowitz Inequality",
            "url": "https://doi.org/10.1214/aop/1176990746",
            "year": 1990,
            "year_role": "publication"
          },
          {
            "id": "reeve2024",
            "review": {
              "en": "Selected v1pp1–3:IIDsetup,Theorem1,Corollaries1/2. Detailed proofs unread.",
              "ja": "v1の1–3頁、IID設定・定理1・系1/2のみ確認。詳細な証明は未読です。"
            },
            "review_level": "selected-primary-theorem",
            "title": "Reeve(2024),A short proof of the Dvoretzky–Kiefer–Wolfowitz–Massart inequality",
            "url": "https://arxiv.org/pdf/2403.16651",
            "year": 2024,
            "year_role": "preprint-version"
          }
        ],
        "release": {
          "archive": {
            "archive_directory": "atlas-biology-ode-controls-2026-11-25",
            "bytes": 3097433,
            "file": "atlas-biology-ode-controls-2026-11-25.zip",
            "sha256": "b67232232a461e8ef0e24d522a3e40c9af64b8d90cd55c9657c955a92772b042"
          },
          "base": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/",
          "code_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/run.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/common.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/ssa.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/hh.py"
          ],
          "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip",
          "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json",
          "manifest": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/source-manifest.json",
          "passed_tests": 11,
          "results": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/result.json",
          "test_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/test_models.py"
          ],
          "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/verification.json"
        },
        "scope": {
          "en": "These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems.",
          "ja": "共通22実行例の台帳とは別に管理する追加検証集です。配布ZIPを独立展開し、各グループの全固定入力と検査を実行した記録を示します。設定・手法・刻み幅の違いを独立した物理問題の数には加算しません。"
        },
        "source_sha256": {
          "catalog/atlas-depth-expansion.json": "72e3b371cecc4c61b9daae4b1c70ec0fb0c2d35935b1743b0559e6e00b51a08a",
          "catalog/atlas-equations.json": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
          "catalog/atlas-terminology.json": "b861b1b1d4323c71bae2594065fd58649cb47e088dae858c4105e6340c4122b9",
          "code/validated-examples/2026-11-22/biology/atlas-biology-2026-11-22.zip": "d7608d121ad2c5a2b5fb8db8c87bc648f372bb666c3079e6b4835b276d3b5979",
          "code/validated-examples/2026-11-22/biology/cases.json": "fe99de593520876bac63a799263a1bbc105ed82d2bf04a63df28b36b2a27e279",
          "code/validated-examples/2026-11-22/biology/results/result.json": "1eff310ad4bdfc4fcf161686b05e959270c3fe2b8d0546e8a8449ad9d73e824f",
          "code/validated-examples/2026-11-22/biology/source-manifest.json": "56947a4fb54ae757408ddddfc5de0884bfe35266032ee425a8d96a815f3362ba",
          "code/validated-examples/2026-11-22/biology/verification.json": "5cafaaef809f46e6ab01327107f7367113b8069931621fc92d446fbf142682bd",
          "code/validated-examples/2026-11-22/foundations-conditioning/atlas-foundations-conditioning-2026-11-22.zip": "71d8f0d3b0bed4a6a97f976aabfd02cc0baf08a30c1655f6b1ea42ea16df3c9d",
          "code/validated-examples/2026-11-22/foundations-conditioning/cases.json": "fe1b43a92ad60c91a1fdbd79342db0269e27cc0ef2f7d1ddcee58e183cf5b66c",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json": "0b8ef84da85f950afa9779feb79052401dcdda707d1ac6bb314c3afa3a1973e9",
          "code/validated-examples/2026-11-22/foundations-conditioning/source-manifest.json": "f5b5b5cb5540a1ea76f60f599bd3afd99ffbf312343588e6c7d5c5bcffb3dd9c",
          "code/validated-examples/2026-11-22/foundations-conditioning/verification.json": "3368c373d622c4246868a43ce869f160de34d0d124c0334d4355573e7c8b3b5f",
          "code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip": "1d130f886c31647aa5ba565fb10703a64d8af249c5715b4b2301401a3cfe22e2",
          "code/validated-examples/2026-11-22/foundations/cases.json": "cabfaae3a51cfdefcfcf05a6eb84c7bf35b455cc4823e511933e8e822a04a03f",
          "code/validated-examples/2026-11-22/foundations/results/result.json": "93a27cb8e43d7195d2417fc9110f196b07c826ea1f4e2b240f879ab8ab8b4b77",
          "code/validated-examples/2026-11-22/foundations/source-manifest.json": "1b6302f6727a760526b1a38bad01848f051cb37f19300922616a5ed184980440",
          "code/validated-examples/2026-11-22/foundations/verification.json": "3df61261f1e0f33dcf8d8f1ced1a18a60fbcbec5e020814b46d7bf1c5411aadf",
          "code/validated-examples/2026-11-22/mcmc/atlas-mcmc-2026-11-22.zip": "7fb1cde233b79e2b2d56edac89c6e1bdbe8239c1b7f5e166054f8e3e2cdaac11",
          "code/validated-examples/2026-11-22/mcmc/cases.json": "fa950eafd45ac23aa2eba3374b23ab2d8df934368ab5b833bf812fbdd095fcaa",
          "code/validated-examples/2026-11-22/mcmc/results/result.json": "530a343f4e59e03aa9369e373507e73a063eb810eb5a24fd820568467567cbd5",
          "code/validated-examples/2026-11-22/mcmc/source-manifest.json": "c288e5c96aefe6f4bfdab4dbd78efc8b27924087aa09ac7e91d61adf63ebf195",
          "code/validated-examples/2026-11-22/mcmc/verification.json": "f39975a549b48345d5b6f833d6226cdae1054ecb9f004d9c845d1ffa8bbc8c9e",
          "code/validated-examples/2026-11-22/mhd-convergence/atlas-mhd-convergence-2026-11-22.zip": "5db2fc202014a576145e98c84e1802540df7d8e26353d469fbd55c8e393fd866",
          "code/validated-examples/2026-11-22/mhd-convergence/cases.json": "a1ebd3a1344c90cc49e11dd790a522434f7fdec27f77d8621a2197a7be738434",
          "code/validated-examples/2026-11-22/mhd-convergence/results/result.json": "7b1ddd177a96b1ede21b568b0f8e72e4b23d970d96ace3ab2441b0df0efbfe6b",
          "code/validated-examples/2026-11-22/mhd-convergence/source-manifest.json": "9d5fd8eb67ed3d4ac3965596bbd12152bdc1ae2e03a3a4f060573175d00caf67",
          "code/validated-examples/2026-11-22/mhd-convergence/verification.json": "ddf51e803eb94ca7dc419d0b9fc4aa6ec7204c319e448f7d4b120f5342a319d8",
          "code/validated-examples/2026-11-22/mhd/atlas-mhd-2026-11-22.zip": "2e7eeaaacaeb918671228cc56ab333d0c4ca5a9879241846f5772594552d0b16",
          "code/validated-examples/2026-11-22/mhd/cases.json": "4d7633246bc3652d7ff75d1e2195824e8c883b0336c7d60962ff220b20fbd31c",
          "code/validated-examples/2026-11-22/mhd/results/result.json": "ce1a011a3f2a18727aa7c10a81d712e23b536e9367e4be18d6847b74210a73f6",
          "code/validated-examples/2026-11-22/mhd/source-manifest.json": "49c66703b1b7891c41437abaf871fc69d9b3a2067731f9a1f7b0a2d4e5ff4061",
          "code/validated-examples/2026-11-22/mhd/verification.json": "272fdb476f16cd8f97e5cf3b8f9c7aab921ff56ed2448a0714a6473fa0c72597",
          "code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip": "18619b7f1223dbe33b58534d4e1248205decf9e706fa31c9e9517542530d379c",
          "code/validated-examples/2026-11-22/models/cases.json": "09b670a3462f7f1395dcdf12b507786b69616c0ea165d2678efe780ddb0cf0e6",
          "code/validated-examples/2026-11-22/models/results/result.json": "d3af162e0e4a1cb0cc14bd41f250cfe16b69e0b6f111cc4ba1c71eb4ca55e266",
          "code/validated-examples/2026-11-22/models/source-manifest.json": "bdbb957f013cd76cd9568da822a815a533750eab7ee9129dcfe36fc2c25530d4",
          "code/validated-examples/2026-11-22/models/verification.json": "f792796e62b62c7be4eaa2d36fa460481563ac3e535e10c838a0a2e4502af3b2",
          "code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip": "940c1b9c867d5fda395bf93d9dac6b38d992bb4d3de29065f1b42108d1d4c0c9",
          "code/validated-examples/2026-11-22/particle-transport/cases.json": "3d3dd9cbc6c62666bb76f893762cf27b33b2606a34e87ffe8c4275e258b96f66",
          "code/validated-examples/2026-11-22/particle-transport/results/result.json": "8e189a555c575dba4878c1813f828b29a3045c5015bb4ff2aa1b16c8eab9b138",
          "code/validated-examples/2026-11-22/particle-transport/source-manifest.json": "d5724e7fd43635a489acb3b9ae90ac83fcce734ee89b6f29bc80cbdd4cefac97",
          "code/validated-examples/2026-11-22/particle-transport/verification.json": "a16b3b90fd815909a8f3241dd7c04aeedabb2dd964da603eadd851fd6a0e171d",
          "code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip": "8d2c39d6166a6b8715329574ed699515b0aa5b1f4c08fbec46b97400c50025b6",
          "code/validated-examples/2026-11-22/particles/cases.json": "f6e68b2ec8d0cd56357b1aeecea3f9c40cf22f89e7f9c1b8b9442ad020ddbf86",
          "code/validated-examples/2026-11-22/particles/results/result.json": "ed038f2af0d25bb29235e5f2853e0c8360974e8a499475f4b5cb3146d142ad60",
          "code/validated-examples/2026-11-22/particles/source-manifest.json": "63cefd473db691db611628f6501b2b58d6727c055ffde1b9a4962bfecfacd125",
          "code/validated-examples/2026-11-22/particles/verification.json": "48744c4ce661cb76ce7cba81d55bbbb2737885c472966237e78c9e3dfcbf43b7",
          "code/validated-examples/2026-11-22/splitting/atlas-splitting-2026-11-22.zip": "2ae466a4ea62e204716a388b86033de3a6493a9ab0ef4ad9aec4ebb038d8a404",
          "code/validated-examples/2026-11-22/splitting/cases.json": "f252ee6b994a6827e5579b28127143680170124de50f05057d2890e545dcc84f",
          "code/validated-examples/2026-11-22/splitting/results/result.json": "7b1b8338ec2a03eb04e82f3891d4e2fd08a2edb665313dc8bd0991b1a7a9a8f2",
          "code/validated-examples/2026-11-22/splitting/source-manifest.json": "e071ab71032cce9e1a8340cdd80bb58364b7105de764594507024259915f6368",
          "code/validated-examples/2026-11-22/splitting/verification.json": "899af4b800c58e990a6eae62dd5510ff1afed02060ab7fb67e1c5c8ebcd47b53",
          "code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip": "38142da988bf0c790eab7e7f10f8d1e209d074c3627f73a207f5223a24e18d65",
          "code/validated-examples/2026-11-22/thermostats/cases.json": "123566ec7000dce11f2a6a7474d35e45c8fdf24db85a0556e2cbb3911d3acd77",
          "code/validated-examples/2026-11-22/thermostats/results/result.json": "7971007807acce9f75261b684b789f196e1d5dffc80797e102d1b0bebbc93f11",
          "code/validated-examples/2026-11-22/thermostats/source-manifest.json": "81a854bdfe3ae33b4eb4bffdccc9ab15a09f2bddbffb294cd2c2cbd07e641580",
          "code/validated-examples/2026-11-22/thermostats/verification.json": "c14f55ac05d93269dbf8eef4a2a4042f75764d5228d06f8e41039d0b60351905",
          "code/validated-examples/2026-11-23-r2/euler-positivity/atlas-euler-positivity-2026-11-23-r2.zip": "0f2c8a3bf94a612f89d8f6f695b94574dd05d70976aa97a497ef47ff4e0c1efe",
          "code/validated-examples/2026-11-23-r2/euler-positivity/cases.json": "52e618b3a97dab879badba192d5c2f74c5a08c25e473f055de81c645a6985d5a",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/result.json": "bee593154817e7a6339cee14fa7c029000002f42ade8ccd6d568119d375fdddc",
          "code/validated-examples/2026-11-23-r2/euler-positivity/source-manifest.json": "86eef08f81c19d211d9908ba195f6fbbdcd4af54dcfaf8df59ebbe9df73b34b9",
          "code/validated-examples/2026-11-23-r2/euler-positivity/verification.json": "4c205d9d21d1ea7efbf3d56e881c8c740f26a983576415a69e95490393af4f3d",
          "code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip": "731bf5ce375327daba93014990053ffc52b38626f132f94303a6d061aca7a7e7",
          "code/validated-examples/2026-11-23-r2/instability-growth/cases.json": "a313678254c42e664fe47d65bc1a5e22ffde0c7824be09e63dd90a665b1a2665",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/result.json": "a86f27c415bd6e10ae5e1135351f9282e05b6126f100f49dd9306ea9bc35e36f",
          "code/validated-examples/2026-11-23-r2/instability-growth/source-manifest.json": "e9e27e0d2911bdafb09f2280eef3eaad7d602510cdd7f1b0282db740a137c69f",
          "code/validated-examples/2026-11-23-r2/instability-growth/verification.json": "c604289f94d71ea4540a9128763590708c484dc840ea4464178719ee5eea3a3d",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/atlas-noh-cartesian-2026-11-23-r2.zip": "2145beb161f993c1608fc5ac167af5278d58e10f92e74ed37e5fb9c35243b918",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/cases.json": "49b94c1f65e269d4a878be3a4d8778375b88b767f5dd01998ae5fe6b8fc2b3ee",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/result.json": "e121c2f5171ee53491b492019311d002ceb44213f6f7cd43051a3ca68f74c694",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/source-manifest.json": "3f34837f6078bfdc96e5bea2a0ec36c3ae4c48a09c25fcd61560cbb4f4781f93",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json": "7c530b06df5d2878958bd249b3035050592365e23aee79804e600368dfb09f46",
          "code/validated-examples/2026-11-23-r2/sedov/atlas-sedov-2026-11-23-r2.zip": "abb7344023b91b090820de1ebec8d6c6a949b8c06fda73037204a5d6f62b4b73",
          "code/validated-examples/2026-11-23-r2/sedov/cases.json": "aab3ca7447d35997bd38505e1ef79e1693096a29cc52c10e994bdcc9c80c8c03",
          "code/validated-examples/2026-11-23-r2/sedov/results/result.json": "e4767029260bee54e0de2c85b07cbca07c5b99c4eb999b9d609735b6e615ef23",
          "code/validated-examples/2026-11-23-r2/sedov/source-manifest.json": "4a92404602abd0d01096aae1576afb96533c64ea68989615df885a4310e3479f",
          "code/validated-examples/2026-11-23-r2/sedov/verification.json": "1bec773b9e6d657ea7b71996df2bcc2c593f64b8cbb51942ed7d106be3419a03",
          "code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip": "de499fde477a49b1eae10bd6bf04b0800b58105ca5d504ec6eff2ec3272690fd",
          "code/validated-examples/2026-11-23-r2/wall-flow/cases.json": "ed51f9003bbf5ddfa88602dd579ad962c81f95fb5dd3e7ef32973b17f9844d70",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/result.json": "ce92039a849015c3c3bd1de8e6ef77052f6fc5a9765ff961bc20086180996252",
          "code/validated-examples/2026-11-23-r2/wall-flow/source-manifest.json": "5defc88a20d06c6806f1aa18c5a5a9f027c7891d8a237bb5fe980169d1bbdfe4",
          "code/validated-examples/2026-11-23-r2/wall-flow/verification.json": "6daf2fa12cf2e7f604bb54413b82e36bbe72891132e1846abf598f9c9600b096",
          "code/validated-examples/2026-11-23-r3/guderley/atlas-guderley-2026-11-23-r3.zip": "f00ff906861495bd73b2ae75f7c3895fab505ba45ad7a34a2612700405d8466f",
          "code/validated-examples/2026-11-23-r3/guderley/cases.json": "72e621b096fdb1ff229dba33b9243667a7e7c4f9b2593d7331953333707f28f7",
          "code/validated-examples/2026-11-23-r3/guderley/results/result.json": "c85894f329b97d62ef9d093792316028e4b3b9ca38a0488047bdbab2542e84bb",
          "code/validated-examples/2026-11-23-r3/guderley/source-manifest.json": "e436ada98187ba8a1ca755712fc60d1ce5f735379f026d92d63b2cbd19c6d112",
          "code/validated-examples/2026-11-23-r3/guderley/verification.json": "3eb90bb576b4b9579433bb15a93b0acc42948a85f335a45de7c649ec1b61e625",
          "code/validated-examples/2026-11-23-r5/noh/atlas-noh-2026-11-23-r5.zip": "64de5483e9896a3773348b75e1ec2b4630f8a709d68194c1d94772396f531733",
          "code/validated-examples/2026-11-23-r5/noh/cases.json": "9501c9cb57617c09a8ceb0aa7e124ba1e2af303144eaa82045e8632fc7c39fc2",
          "code/validated-examples/2026-11-23-r5/noh/results/result.json": "4e92acb911d505b3f7e74e39f01acf77e59fbe15577f321ac759f1315e487724",
          "code/validated-examples/2026-11-23-r5/noh/source-manifest.json": "8597cbc7b841502f4e7eca154e86fe8893402c1167614952de682d7307c5595d",
          "code/validated-examples/2026-11-23-r5/noh/verification.json": "48545a33ab2c19e9071616a15a1fcbf90c716096aa1a12550d3cb872ed8d9e36",
          "code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip": "c53624aa03cf7f945297e7bd09d72030e111e035c3ce7174fd2da9e86756b666",
          "code/validated-examples/2026-11-23/coefficient-diffusion/cases.json": "c861a45e8f07dbce47bb74c62a57427117cd1e5d20d3d914a588be0a1c26785a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/result.json": "13f91d2a2e927aa59a5a043005d98d267cebc1b6a5c57a7ab966b2670f86635c",
          "code/validated-examples/2026-11-23/coefficient-diffusion/source-manifest.json": "2d927e3042eb221498be0f5f0bf5e7363cdb280247379f92dfaacce47b62b914",
          "code/validated-examples/2026-11-23/coefficient-diffusion/verification.json": "49dcdd24f0d90110fb0bbb1f28a8a9bce0c8d4fdd3645d0cd5a79722f3fe39c2",
          "code/validated-examples/2026-11-23/double-mach/atlas-double-mach-2026-11-23.zip": "0a68d19746c508e0ac0cf9b5bebe9375c797a87ade1a9fbfbef87d6e5fa63347",
          "code/validated-examples/2026-11-23/double-mach/cases.json": "38eb6a6fb4af35cdd3ca8834b9f3e5c80be22a50615f03aef712bc67b11b85e3",
          "code/validated-examples/2026-11-23/double-mach/results/result.json": "3b4a36b9b3e10e7a6984130ee24bb7d5707de0fe24facff3a49b8eabd71ea5fe",
          "code/validated-examples/2026-11-23/double-mach/source-manifest.json": "32ba5521149368b729b31796dcc0006c8fd743e840e1e36533a867a47170d8c8",
          "code/validated-examples/2026-11-23/double-mach/verification.json": "c588b4ce7f539d53b1d5eec4413ce3a1dc104eff975e4adddf0c544460dbb49e",
          "code/validated-examples/2026-11-23/dsmc-wall/atlas-dsmc-wall-2026-11-23.zip": "7b6d5a11874a0042ce772df4c241c72ce42f861c43ed0d44164074ba662da0cb",
          "code/validated-examples/2026-11-23/dsmc-wall/cases.json": "0b1fb2514bff09c0dd5e214348a875f15f37cbde756afbf88ea2fcac188e7bb5",
          "code/validated-examples/2026-11-23/dsmc-wall/results/result.json": "e25dc3114ca3149ec876c88d5cdaf7e1cd8b2639e71e09fd8338f0e488e52824",
          "code/validated-examples/2026-11-23/dsmc-wall/source-manifest.json": "86b7629e41658327280445b9e0a03e9e3c2894886a06f32c1dafcbeb6a7b811b",
          "code/validated-examples/2026-11-23/dsmc-wall/verification.json": "c468aabcd27c1d73d44923b83d0d5a2b267f61114c37beb4743bdfcf8b63a048",
          "code/validated-examples/2026-11-23/fmm3d/atlas-fmm3d-2026-11-23.zip": "61861fb2a1d24437175710a09c4afdc934aab49c1c2f2e3e14b5a3c2d466b59c",
          "code/validated-examples/2026-11-23/fmm3d/cases.json": "ca113f993ead48117c2678734dbb774a07d7911eab0f3392a4ac897b48f1b5f9",
          "code/validated-examples/2026-11-23/fmm3d/results/result.json": "ccb60af7e0a8a3f71ca7b36ddfb6b23eb4cefd91709a10ff00ec28d6aa330199",
          "code/validated-examples/2026-11-23/fmm3d/source-manifest.json": "bc624983d4b0480538aa873ff2a867491e4384d25ea39930b5bb948b98e59c89",
          "code/validated-examples/2026-11-23/fmm3d/verification.json": "b6cc2a0ad2f31c01ebd833447f7f6d9496db6df5f6c14deb93d4f057d177c175",
          "code/validated-examples/2026-11-23/forward-step/atlas-forward-step-2026-11-23.zip": "ae69647a4e63c75c0888a6daf15835d348e9d74de58b5e59926e359e9ffc52cd",
          "code/validated-examples/2026-11-23/forward-step/cases.json": "e7397c94e5d170170b09a6baa4fdf9276d83419118e456cc172ad6c5cf63b363",
          "code/validated-examples/2026-11-23/forward-step/results/result.json": "636e179813165fbe620caadd825ac699973ea2dde897d13aed8b2d22102e6704",
          "code/validated-examples/2026-11-23/forward-step/source-manifest.json": "77546e263d8e08266cedb57ef5e128a3bee68d7b9597fb56bed2eee5dcbec6dc",
          "code/validated-examples/2026-11-23/forward-step/verification.json": "f40317a2721c2048c6174bf41c03adf5e3eddae07e19ae95e6ed5210a9b01914",
          "code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip": "47f1a4bdb8a6a5fdac82e66ffbe8b32c59242ffb7f9f05b418a37bd5913ffacd",
          "code/validated-examples/2026-11-23/gravity-dynamics/cases.json": "de18f8a723bdd60efac585abf95e17f125e6f4e68823d147445cb0f3e0f172a7",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/result.json": "d5129ce2c86fa37b8baa3abd0c9822323768e8ff0915abf86b23ef041bae837b",
          "code/validated-examples/2026-11-23/gravity-dynamics/source-manifest.json": "ac07fb7bbb54a8f5ac7e20ceb9ea2ecdbc7ca2fd6d524072f609ef52ee79655b",
          "code/validated-examples/2026-11-23/gravity-dynamics/verification.json": "47839837648f140ffb9696b7974dba4d6858bd15569e0415274a330d6e286ca3",
          "code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip": "46c2c2fd0aea98eb4cc4facef8d30cc81ebd6b1b9e0d965f7ef79167a06c048b",
          "code/validated-examples/2026-11-23/level-set/cases.json": "b077db49bb69055b9612a2153f7d9ea4d9c1025f0bf13b0c94157d2e9235e655",
          "code/validated-examples/2026-11-23/level-set/results/result.json": "7108491721386902c6adaa5ea5c1c709b31a204060346d0c93a06efd4a4a5a31",
          "code/validated-examples/2026-11-23/level-set/source-manifest.json": "7055bd243b522c8de50c2091a983c61b734a589105af49d27d63f0519f9075e4",
          "code/validated-examples/2026-11-23/level-set/verification.json": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042",
          "code/validated-examples/2026-11-23/low-mach/atlas-low-mach-2026-11-23.zip": "717b2ceed76d37cf4c1e570a7a022e1a17d66fce3048648a3edde4164a1513aa",
          "code/validated-examples/2026-11-23/low-mach/cases.json": "8a33dd861d6c635afeb526a2823fa33e88dc84fb49f1ae8a5ba19cbad32ae058",
          "code/validated-examples/2026-11-23/low-mach/results/result.json": "5e1fdfa86dc57b13857bd571de1070d00ac5237400e0fc9ee9875fae9824d9f5",
          "code/validated-examples/2026-11-23/low-mach/source-manifest.json": "ff359786cf6efff8e5e61f842ae63a866cb7655a4151b2d33ac12501eed98124",
          "code/validated-examples/2026-11-23/low-mach/verification.json": "f747210e1d46900c4f56b01e989696c3feaee35361fe42be11428fd280bacf84",
          "code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip": "51032054029345b8f187ebb12e1a0d8d4473b70312f29585a160fc3b0fdca315",
          "code/validated-examples/2026-11-23/mesh-boundary/cases.json": "30c7d39639f74d4f263a045cccc8ced3e14a466e4e279c4c156fc21ce176f796",
          "code/validated-examples/2026-11-23/mesh-boundary/results/result.json": "fd91eff20f607bd816815f8458f6e5b1017139d5c2b6a7521bff3a38287a6402",
          "code/validated-examples/2026-11-23/mesh-boundary/source-manifest.json": "96e55d4c564baf804d3ae7feb86a36c7d7a3d4079f5e47180326fd2c09ee675a",
          "code/validated-examples/2026-11-23/mesh-boundary/verification.json": "1191781061a2ec3339d26d8e9e4db605e9c40e8d5d5dfa6433712b38f43f7d01",
          "code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip": "d9f2f8bff3bf5d9fa7c1118c0968e9c0374fd5e9a6d3f7f99352abc0841e3b7d",
          "code/validated-examples/2026-11-23/moving-waves/cases.json": "0b7092f12334f3ce018f0f837deb59803b8b14e50999a10e34de452b1038f989",
          "code/validated-examples/2026-11-23/moving-waves/results/result.json": "e53ff99821e9977c975cda2a33d99b00d895901f1e428780ef27c10dd5242426",
          "code/validated-examples/2026-11-23/moving-waves/source-manifest.json": "8cf67dddc182fe3519eb33f89deddd711a9ecb639f3760e1edc0c88505eb8be1",
          "code/validated-examples/2026-11-23/moving-waves/verification.json": "29199bb55f03b1167eaa27115c8bb531006a298371f614d8c1397516c5862894",
          "code/validated-examples/2026-11-23/pic-spatial/atlas-pic-spatial-2026-11-23.zip": "51da779a41f2109fbd22d1628463b8be3770ee93b61e49529b1b48a19f431bc3",
          "code/validated-examples/2026-11-23/pic-spatial/cases.json": "162abe59e4c4e975cfc908543556206a50b372572356dcef5f908be739dd4d67",
          "code/validated-examples/2026-11-23/pic-spatial/results/result.json": "79fd92b4793f435e9899d9e50cb17fcdec9d5df116f3790ff7222edf2208ae3f",
          "code/validated-examples/2026-11-23/pic-spatial/source-manifest.json": "cb2990ccac19fc27ae3c21fbf0fe20d49592dfb1dbedfe25fa808094cbe38b55",
          "code/validated-examples/2026-11-23/pic-spatial/verification.json": "8d8a7e9105d39ea8f55a4700e686c074c77930b99a8146130cf2d1a4f58e0edb",
          "code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip": "c80b18e40f259d72aae6375d59faa0bd3c6c1b00b50da06538004bb6462a7185",
          "code/validated-examples/2026-11-23/relativistic/cases.json": "8e0f3c1834cf74a57e20628fcf6580b19b8a7153c6f7c33c9b0b0986ca680a58",
          "code/validated-examples/2026-11-23/relativistic/results/result.json": "30f709ac0ea4dac4819fbfca0c94ff045ca2b566d1245914d1a6aecc5bf86548",
          "code/validated-examples/2026-11-23/relativistic/source-manifest.json": "89496dc623ddb7a3c381539d403b1ad657cee8ad772509788f185b7364dd6584",
          "code/validated-examples/2026-11-23/relativistic/verification.json": "d2d62b2d0aa0e5f9f7e3a7e7991f24586fcc7c3baa3a567cd51f0d6f00367737",
          "code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip": "f7e852c18571791492fa4b804cba1fdd744909e690a90d2708a422a4b5e99d66",
          "code/validated-examples/2026-11-23/sem-fr/cases.json": "b1005680e6bd36a330dd178f9eac2c39444dc40c98f5dbf5bfd3ad01ca2c751d",
          "code/validated-examples/2026-11-23/sem-fr/results/result.json": "f934329701c57bd4eb41cec04c0bbf374812ec0372739c3c2d869e9829b54a96",
          "code/validated-examples/2026-11-23/sem-fr/source-manifest.json": "800461c1ae226cc1f4350d4fce65a0c24ef2bce851ad862ad55394b47fc321d1",
          "code/validated-examples/2026-11-23/sem-fr/verification.json": "63de17e91ba54215e7de815df931b8b2c6f04c65d5d43037b9c921c14ca75b54",
          "code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip": "259244fc5c237542ba577df62308fd2a3191979dd43717d58df33d8abb902644",
          "code/validated-examples/2026-11-23/shallow-water/cases.json": "9296c20b7609cb4acdcd5a0ce437781dcd2e7635dbfea0a924f8468a3e5a5792",
          "code/validated-examples/2026-11-23/shallow-water/results/result.json": "49a56493e429dd3b4c9d6f8eba72c53ddd3469689699217157b9823a392c015f",
          "code/validated-examples/2026-11-23/shallow-water/source-manifest.json": "0fdab6190462f91176fa2eb4eb452d6fb66c2066b0e07d115b8ea789231614da",
          "code/validated-examples/2026-11-23/shallow-water/verification.json": "e342321ddc1f7692e08dcc7a63478912956f63637c855f2f85eaf0999c4d22cc",
          "code/validated-examples/2026-11-23/slab-ewald/atlas-slab-ewald-2026-11-23.zip": "168b250fd18b209534fe8a767afc689ea11b6b8ca95657a7c0ff0d8803f00414",
          "code/validated-examples/2026-11-23/slab-ewald/cases.json": "e1533bdaff925ba7f441dd1c719988f6a8cbbecfe32516a9cb573518a39b7875",
          "code/validated-examples/2026-11-23/slab-ewald/results/result.json": "a81227eaee02508eab1ee1b6bec2a9177131c798191ca2b4338cf7205bb4c8d8",
          "code/validated-examples/2026-11-23/slab-ewald/source-manifest.json": "94e960898e16b4e2f0c571deb81bad3e3602a7a6333a4beaa43a5272a9366311",
          "code/validated-examples/2026-11-23/slab-ewald/verification.json": "1ba388ae7557baa644f6b773811cf78ad23b20b5938db8a5d748fba741bc9684",
          "code/validated-examples/2026-11-23/warm-pic/atlas-warm-pic-2026-11-23.zip": "10661b33b9d36f35721fa1ed55b12b94926fe6fab47b8dd1e5dea52a61415fdb",
          "code/validated-examples/2026-11-23/warm-pic/cases.json": "34d7e1d14e91f84fb40883ccca8343dd216c7850826a7c6070c6139aee358730",
          "code/validated-examples/2026-11-23/warm-pic/results/result.json": "055d3a90ef7eb53cb59405884f2a6f9db3bcf9bbb0cec459f39d5e723615b03e",
          "code/validated-examples/2026-11-23/warm-pic/source-manifest.json": "c38a3af2f3854853fdfc29033ec482551cf187e76cacf6e85717d26319b98776",
          "code/validated-examples/2026-11-23/warm-pic/verification.json": "c8af7a2828d26a884774f3325c9fc64c489855db9a14eab6325b1f510f8953d1",
          "code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip": "9c119480261013ef8ed0c58716c45af5b9fb9d3e891aef56b95b66fbd8415491",
          "code/validated-examples/2026-11-23/weno-critical/cases.json": "6b68c525e99fe15adbdce97a5d078289e5df0ff5f63cd9c790784a29b979440b",
          "code/validated-examples/2026-11-23/weno-critical/results/result.json": "c4150a350d0854b3b815bd820790711ecdbcc7594690c0ad8c15e23f6aa3d05d",
          "code/validated-examples/2026-11-23/weno-critical/source-manifest.json": "abd8b0a29bb81b7d98b897ec0a0eb409f77873857ec8199c3767f1ede11b43a5",
          "code/validated-examples/2026-11-23/weno-critical/verification.json": "ccbf3c6a2fe7055b324a0d98c152da909242f36e0c82ca3281038e4c9b0c165f",
          "code/validated-examples/2026-11-23/zalesak/atlas-zalesak-2026-11-23.zip": "28e7d2bc93d3a5ba1cb015c874c489e9fd1a2e8a586a46d519800c799b0fb6f8",
          "code/validated-examples/2026-11-23/zalesak/cases.json": "4ff0db4160a4da838ddb57089dae6849d18d3386fedd935365ab53795611831a",
          "code/validated-examples/2026-11-23/zalesak/results/result.json": "51851a31df72eec078e25171deeacd2699a9bfe9eedc55b4bc6831fd233b408d",
          "code/validated-examples/2026-11-23/zalesak/source-manifest.json": "d13a134c2e791740190529a8a4eef07eda5126a14101155d254f450d0438eb55",
          "code/validated-examples/2026-11-23/zalesak/verification.json": "aad9b39c23d83e967588361edfdb05724f1ea3fade93843ebb05b5fd829ba44e",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip": "aeffa7e1b442f198ef2de55e453f82e5d6cbe30fc3d0bbd1112354a38a20a25d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json": "9a2f2e0e780151768247923a36b7274b1b014bbeb620de7bbca5a25d46d5bc56",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/result.json": "6a4dbb22ac61f557b30c49ebb2d6067b41c6ad2f9040fd0752f49dc8b9884b5d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/source-manifest.json": "cfa8230836913a5f81d8e97c77b87716ce6d801095e9c95463e419ee8b94fe8c",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json": "4e08cc95cbb5ed520d43882c83da3ccbb644138d90ccf0bce1d408cb195beba7",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/atlas-maxwell-cylinder-2026-11-24-r2.zip": "bf2f69032cfe912d23e065582397202a695dde241350774a0c69997b70bd1a06",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/cases.json": "68902102c6f2dbf82608ef802b1dbc502aeb95f2c08590e762d4028d2950f2b8",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/result.json": "f0f035c4af8fd5d0b4fbf432f01abbbdca73dab2b6f62df90bba0735376ac1cf",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/source-manifest.json": "bd55f11428730f3ad2a4048b74efd4dc4eae9997e55c8bc151d5ed4c0adf2dd6",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json": "85cfc10421948d42deda85916ac2a6d4a41b7ad7af91db890fd91b5c745bf51a",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/atlas-maxwell-grazing-2026-11-24-r2.zip": "a9d0c65eb27e26b05eafd3774b9f651b01baf28e617769bb2bbcb7efb0b90d3d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/cases.json": "6b8417bd334606a183298f805a4337b9bda947fff47de60c34bd7844b69e4c7c",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/result.json": "01ca786df2c0659e190cee13012170367e8fdd86b9a0e9dcf1c9a71a9a3e2c2d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/source-manifest.json": "6ea7a32ee58596fde26b74b5992fd76b95cfa17895b0f40b7af7438d183fbc0b",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json": "4c8133a8a4042ed925fd21af37d62fe472978af2ac4fecd3518a9d2242db1de0",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/atlas-maxwell-lorentz-2026-11-24-r2.zip": "7af2a66b6defba64c5392f05292d2b49810140253455945d54112eb4594871a1",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/cases.json": "efbaea689701c155491c147a7ed1a7c4f55f6d253fc2a718ba5cd11ca5061c20",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/result.json": "6d8ed5f5a1ecfb389610850e093860ef029faa5b1ecd60e719e1a70423429051",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/source-manifest.json": "f2a3b94d686d7114f9675e6d4f3afba01ffc63abdf137f739aa2052bfbdd64b4",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json": "7703e35d6a56ca69a6aaf17e7bd910bccad1c7cf21632e4625eda29c09d37d6d",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip": "19e6bed36d5a49a865881df12170edf9f79b4c5365e35ae91186eaf33bb5bc3a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json": "b88c01a4388790cc795041ffcecfcbdf465e8953443ea522d23247a715900845",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/result.json": "6d61f82c6c4854a92696faebb2f3fcc650b50abc141a945720d432077dd789cf",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/source-manifest.json": "f45223afdb2709aae27d4a6bc0b45b32c78e15b17012dc30cfe6f100acf064ef",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json": "56e03be5a74a8b4519e131c8988da000e9429412a97ce9f0bd04c83907e930f3",
          "code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip": "fe1e3d790bd9792d8781243dc4d5ff40d3491a181a11c795569f3f4e542ed7e6",
          "code/validated-examples/2026-11-24-r2/radiation-matter/cases.json": "c5522498e8c797035b7c093d4371d88a7950e19f26ab6c6495faa81e7e1b8ebb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/result.json": "39c457ec19fa3e73ed021778b4fd4fa19d112cf895c344cf7ffed63847ce9e54",
          "code/validated-examples/2026-11-24-r2/radiation-matter/source-manifest.json": "9786f8365507f141a6d3bebc3035e5177bc4a8ccec3ac747b8bd5a7eaed50aeb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/verification.json": "cbbc27e98b13939b705bfdcd85593747dd7ef02e7b5eaf2d9ef2a838007107d0",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip": "3d14112335ce8a55cce306ec689d430f172d02a49f4675ae5948a2fab7ca1452",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json": "604f637dccb85e22735600f1cae8e98cec3332d1eab1c4b12ff8d8e293eb33b3",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/result.json": "caffe188cea7298dea1a3592fb4815992fa6a4f2900db99ba8443d1199e21dea",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/source-manifest.json": "038537fee8708cb5bbc02d18e902ca546db191f7345ecace52147f6675554a95",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json": "4ed120693891dd4f94a207b080fd40fe53d3b1191274ec621de131e83fac16a7",
          "code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip": "6b78fd9d4320e9790bd6ebe2a0ef61a25c55c7fdc0a14dd37d0ca1a37b80a5ee",
          "code/validated-examples/2026-11-24/adjoint/cases.json": "2ee30f6ebfc8e1e49d9fb581e19dcd821f2b6f2b02a2f27400272d0301071645",
          "code/validated-examples/2026-11-24/adjoint/results/result.json": "adbb489d0cf730f76cd1bfb1b7b9fe85948c42b4ed90dac7595aa71f1fbbc036",
          "code/validated-examples/2026-11-24/adjoint/source-manifest.json": "3536c89cf5356d8f0bb9eda75674cafd4741862cf7f7d479a0a3c377aa0b3a34",
          "code/validated-examples/2026-11-24/adjoint/verification.json": "4a2d6bb02db35895f7621ead01f1603269523980a83aa3120a04412032dbf604",
          "code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip": "3f4d3ed14053a3a2a6f495c4445fb5c64093e59c07559b6632d2cdd9ea454fad",
          "code/validated-examples/2026-11-24/dae-controls/cases.json": "b5a4e533751629a22667809a1d609ff709a8ebc0b121a7aa3bbb30e70c82f2ca",
          "code/validated-examples/2026-11-24/dae-controls/results/result.json": "a6bbc6b2201ee1f9992a450ffc268e7351f60c1947085b12e4387c05f4e42499",
          "code/validated-examples/2026-11-24/dae-controls/source-manifest.json": "d2fb466758236e7de6b078693209262ad99f3eadc343e9e719fc990a6e3cec4c",
          "code/validated-examples/2026-11-24/dae-controls/verification.json": "cbc490c02eb2c86689652cfb344a208bccaa8faedbd8d893564d4732eccaa46c",
          "code/validated-examples/2026-11-24/dsmc-shock/atlas-dsmc-shock-2026-11-24.zip": "92794cc568e7857346a24489eddaae113eb60754de7ba717254955ace9d8d961",
          "code/validated-examples/2026-11-24/dsmc-shock/cases.json": "d5123d6e0f48145bcf0b25a68cffb2f9250bb019e21ea42760db848aed536b22",
          "code/validated-examples/2026-11-24/dsmc-shock/results/result.json": "a4cd1e0092935bccd85bc0cf14086d01c723f05e4ce9474c3563283b3a55562e",
          "code/validated-examples/2026-11-24/dsmc-shock/source-manifest.json": "cc8ff5afec49e7f1ccffd2cce91bcf85e4e116c7389342304667bc7c9bb5eccf",
          "code/validated-examples/2026-11-24/dsmc-shock/verification.json": "7e7919032dafc67b5e857acd4464516cb4b742eed89ff8adae7f3c8cf75a96f5",
          "code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip": "4e3ef28ab6c91ae62918b7effc6f37097ec0f5a4ed878d4d33fa06e1945329a2",
          "code/validated-examples/2026-11-24/geometric-controls/cases.json": "f97c3c5cef1540cba0c16b8f8d32d70696d4d22105eaf784ff2e17cd3ccecd8b",
          "code/validated-examples/2026-11-24/geometric-controls/results/result.json": "1e0ba587a26f6b15380621e3b04f44f2dee205d5ffe49086fd23c8972c85510b",
          "code/validated-examples/2026-11-24/geometric-controls/source-manifest.json": "ef06a73e7a39a839112d5d1c3bb962860dc37e95eec1fb80e6ade23b64ab844a",
          "code/validated-examples/2026-11-24/geometric-controls/verification.json": "507d5825483d27a7cefe5a3ef683c4e5a818234d4c8098a97772e92de056d50d",
          "code/validated-examples/2026-11-24/globalization-controls/atlas-globalization-controls-2026-11-24.zip": "a8d55166dedf528bbb143080998b5bdd0a95ad37d29d589206499e23dbc9fe4d",
          "code/validated-examples/2026-11-24/globalization-controls/cases.json": "257b16d3e1af5cf9a9b53c747314e9c58d6b0fb2c98f445d4809f8f4eb0e7e66",
          "code/validated-examples/2026-11-24/globalization-controls/results/result.json": "64a4ee192598660d6aefcb3bac2693a59bf568a5e2ab4fa7cbe9fe529ffa0218",
          "code/validated-examples/2026-11-24/globalization-controls/source-manifest.json": "3e1ad64fc8d9e844ec4495255e6231f057a4d6750088dd969617ccfbee9f3078",
          "code/validated-examples/2026-11-24/globalization-controls/verification.json": "bb03e72bf192c56a1d2c720660880340c0bff4fc01217f907bb7d949880e09c9",
          "code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip": "ffefd2d5876a3db10596d6e1f089f73be7a82288d63f348bcd960b9497412b44",
          "code/validated-examples/2026-11-24/inverse-optimization/cases.json": "9dfc1a14b447d70b2bd903a397cdf77d28ecb0e462cc876bdb3b44db9197150d",
          "code/validated-examples/2026-11-24/inverse-optimization/results/result.json": "48ded080378cf6e3f6aebf005f41b70c7f6f7065f741d15f3f700e821c919218",
          "code/validated-examples/2026-11-24/inverse-optimization/source-manifest.json": "8d39bdf4a727cd5d32467939fc8eda396921f77e83b58b70272af8ac77d5c618",
          "code/validated-examples/2026-11-24/inverse-optimization/verification.json": "76f3f6b1550ce190e3d3afdd4b9a4e2f75373c58d97ccd655b2ac0bad4a3a74f",
          "code/validated-examples/2026-11-24/lbm-annulus/atlas-lbm-annulus-2026-11-24.zip": "c38c290902c1e344b4905b3141d0212000525f45d97b0104ed35c3b8d4f6eb1b",
          "code/validated-examples/2026-11-24/lbm-annulus/cases.json": "8b29983bdc91a9b27ec825b857e45718240604a673831a6e5facba65a9d27959",
          "code/validated-examples/2026-11-24/lbm-annulus/results/result.json": "2efe456b62a078d6e80569f071d46680182cba2709816acc4b68f9fea67a488e",
          "code/validated-examples/2026-11-24/lbm-annulus/source-manifest.json": "0f5ae6b66e83fbfcf5b142c533caeddcdc78b0c7e4679da6567547231aa48c3c",
          "code/validated-examples/2026-11-24/lbm-annulus/verification.json": "db353908280ce48e35d925b11a6325dfccb2e40259588f688cde76cfbcacfaa6",
          "code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip": "94781f84128fa97fb59fe1a00a469352db69fcca082ce170fa3b881919f5cdda",
          "code/validated-examples/2026-11-24/lbm-cavity/cases.json": "a72f6113a8c12758aa53865e02bfbaada371c4ccefb9715cefba4e834202346d",
          "code/validated-examples/2026-11-24/lbm-cavity/results/result.json": "0fcabbfdce818c2bf84a977cd53b7fcd7fdbe195fd0e1532d3097f7a86712d5e",
          "code/validated-examples/2026-11-24/lbm-cavity/source-manifest.json": "840d5366e967b00ce902ac881d9785ebdcbd110cfcf0b2f5a2cd15c654e9c690",
          "code/validated-examples/2026-11-24/lbm-cavity/verification.json": "52d15320dd9a967edcc92c7e66e9bb99b99db89e6f765c7ac33b28213dc64f59",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/atlas-lbm-curved-boundary-2026-11-24.zip": "69757fbf7ccab53450d7bdf6ce3023cd6f5ca3b42698d2e8c7a383421a1c640d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/cases.json": "a6423cddd48d0540aa5121e0ea3d8b84e8db9792d8650582e9f6e22fd168e78b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/result.json": "954e50130a966eb647e09bb3e6ebd2ce8e73f3cac34fbe5094d0eb5fee77088d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/source-manifest.json": "cac10700634effbdb134202fbaee4b257121293a3c501a15430f8cbd3848db6b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json": "2c16481aa5f2081be0aea7ecd234e0c435d14f9e8bd587db9d879b6ff9b93807",
          "code/validated-examples/2026-11-24/lbm-taylor-green/atlas-lbm-taylor-green-2026-11-24.zip": "90d6999a33f47bbf03f359dc63c5a8d6ab729c0f905a8aad292bd58d1a070a22",
          "code/validated-examples/2026-11-24/lbm-taylor-green/cases.json": "af286deb690d8f0dd3d11e881f7a2f23c212b8610c0cf91560a15b8ac249d016",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/result.json": "e69681e105bfa75f52761a678fc3f6fabf2548bd7cff9fb345a406c031eb8e8d",
          "code/validated-examples/2026-11-24/lbm-taylor-green/source-manifest.json": "b3970548ea98ed3f4d1f1e5813b12eadb6ebbfebb0c877a54cdaee2cf5902096",
          "code/validated-examples/2026-11-24/lbm-taylor-green/verification.json": "19eae401bd03c04f643579e45210cad612852b42c134573bbefe22582f1075c1",
          "code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip": "54e5f9376beacf41338b3b810657bb4671dabef937d748bc96834e1e3b35f233",
          "code/validated-examples/2026-11-24/mhd-transport/cases.json": "351ec0540ab5aea5c75aebfd90c9800d7e7fc8eb742dbbd534d80f61437a3914",
          "code/validated-examples/2026-11-24/mhd-transport/results/result.json": "e2aa4b6fdced4ae24243459acffcdc20110481094b837c457fb434432df4da61",
          "code/validated-examples/2026-11-24/mhd-transport/source-manifest.json": "68138759230a5f1b1d874d7503c4932cd3e55dbdf8b0a3d192da53683d89bdd1",
          "code/validated-examples/2026-11-24/mhd-transport/verification.json": "ee680eda66d874deeabe27abfdb59958894a18be83445ed9f48c82f3080fa21e",
          "code/validated-examples/2026-11-24/radiation-geometry/atlas-radiation-geometry-2026-11-24.zip": "20a166a35e5e87275be4c1bcf12a31742b267ddc9f9a424a293852da53c672e0",
          "code/validated-examples/2026-11-24/radiation-geometry/cases.json": "297e1e3fd8ebf0bdd504faf9005f7ef58de0564ecbec7cb6405d2c3cca48f3a4",
          "code/validated-examples/2026-11-24/radiation-geometry/results/result.json": "4453e68f6a856f65097bbfe36a154b74f4437e99a217300e4c010176a3ee7aec",
          "code/validated-examples/2026-11-24/radiation-geometry/source-manifest.json": "83fec8d3ed8a7b56fe191624cb2222c8720db4553ee2c28f5302ee5da8754d13",
          "code/validated-examples/2026-11-24/radiation-geometry/verification.json": "d98432e748b5b009d442b3a2fc4becff23c20f43fc9c012cce7d6fe74931e4d9",
          "code/validated-examples/2026-11-24/radiation-scattering/atlas-radiation-scattering-2026-11-24.zip": "52323265fbea51e79d109b45acc8c4c69d210ac70a8f49ecac6d4fa1f16c33d9",
          "code/validated-examples/2026-11-24/radiation-scattering/cases.json": "b211e20e6d5d40c1f7d16070b4e111915d7385b03dea26da72ebc1ed744641ed",
          "code/validated-examples/2026-11-24/radiation-scattering/results/result.json": "7bfe8722dc42743a829debfb52222687f767cee18d1d2aeb9033adb4228e87b5",
          "code/validated-examples/2026-11-24/radiation-scattering/source-manifest.json": "030a887ec8ff157149733ec9707960cdd5459f7d125352f632cc4f6c05cf6def",
          "code/validated-examples/2026-11-24/radiation-scattering/verification.json": "7c1bfd3319d1743eb6de888b52c7e7498954761ffb8e8c3f2b6d5c6d3754011f",
          "code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip": "9ba9d564393bf64d33ec79add1648082e72356335051da99f228e9b0ee5e850a",
          "code/validated-examples/2026-11-24/reverse-higher-ad/cases.json": "444d6805b5f8c87636e6bd1de91ae02ffa9ce3c8aaec7b501d5754e49e3395ca",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/result.json": "c7e23a2174d768b1bd95e1170e0e633efbec172c4e3cf3eab8e5f61d020d8374",
          "code/validated-examples/2026-11-24/reverse-higher-ad/source-manifest.json": "a6933b5568bf03c5306f25f74bc36435cee98f890bd8b30364390cbb3f0fefb5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/verification.json": "1cb830974a5e0b4571ae3cec9219bddd4ca856a3f5c47130787daaf9ab81f641",
          "code/validated-examples/2026-11-24/steady-rk/atlas-steady-rk-2026-11-24.zip": "a6524122fbc92701504894dff03837587170c0f4d39ce50657d4d5a23d36d3d9",
          "code/validated-examples/2026-11-24/steady-rk/cases.json": "faced210cbcf6c1ef091d18f0af09b5c973a5e04ebb78e44e869071bce2c6e13",
          "code/validated-examples/2026-11-24/steady-rk/results/result.json": "304601760794cdec210ae729223b0d0a57d987a5cc7ddfd5da8323c86fac6e48",
          "code/validated-examples/2026-11-24/steady-rk/source-manifest.json": "05dd64c334156ee7ea2d10c47efa4d5822cfc3ba61ae3ad5867aeea3c6cad13c",
          "code/validated-examples/2026-11-24/steady-rk/verification.json": "037f6c02ee4b1a1ee5147e7340dfd3ed0599c9ae7b53a260479a214160ace43d",
          "code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip": "6a6ecc012df95853e20b2aa6db2fcceb8fce216872805a2b285c1f123a1e9801",
          "code/validated-examples/2026-11-24/stochastic-accuracy/cases.json": "32bbca261339410393cdbaed888ab3b226374b7dc2b9308f0aaedf0c90cc52bb",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/result.json": "9322e0a28a62774d84e4f38504d05063d8e668e11599f4959aab186d06a38016",
          "code/validated-examples/2026-11-24/stochastic-accuracy/source-manifest.json": "996edb048ee701274828fcbac37f400c6da4748e926c51825f256e64a61b86b4",
          "code/validated-examples/2026-11-24/stochastic-accuracy/verification.json": "1bf7faf0bc801f9206bbfa6e0072f7f3af2aae809d7154aa77aabae11c3d31a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip": "313b9cb048b46d4dedd13dc214b7eb25de4fb72af01e267fa69da7e460f81ec3",
          "code/validated-examples/2026-11-24/stochastic-estimation/cases.json": "ec2095c7748dec022e754e3f9898b510f2fd3955d82b52c116374a410c7f3f5a",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json": "267e0b0be6f4a5fbcb8b116837f670d8bfacf09f0a7cda25f8e97956dd180435",
          "code/validated-examples/2026-11-24/stochastic-estimation/source-manifest.json": "17ec6615e238e14afb92b67337262922ff12e299e9f5358457f16db7e6c81def",
          "code/validated-examples/2026-11-24/stochastic-estimation/verification.json": "04589e7e1285b60e3d327c5772d392405e04f5fc9623a0850b38c9eaa9478f90",
          "code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip": "7dbadeb591e3329965c2ab5aa7f6025e5d8c18a438b7264460370ad64bdaf053",
          "code/validated-examples/2026-11-25/approximation-controls/cases.json": "5b422ab05c5f902f238be33541a72991228dae016b0a46fdeaed38df16873a4f",
          "code/validated-examples/2026-11-25/approximation-controls/results/result.json": "8db40827ec3c82334006c5dee9fab5bb0605045e396e580af75ea68c9e090259",
          "code/validated-examples/2026-11-25/approximation-controls/source-manifest.json": "42ed019623f85764b60e8599f22fd4dcc130ac3eadb71e36553a029ddc31f084",
          "code/validated-examples/2026-11-25/approximation-controls/verification.json": "4a492b3d14bd72ead4daa18b68d791fb9b58cc49c426b87c30ebf2b0d439f7ab",
          "code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip": "b67232232a461e8ef0e24d522a3e40c9af64b8d90cd55c9657c955a92772b042",
          "code/validated-examples/2026-11-25/biology-ode-controls/cases.json": "ba2a1ca599d893f8460f853b712f407784d1b963ed2fac778193e275652225c0",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
          "code/validated-examples/2026-11-25/biology-ode-controls/source-manifest.json": "6b39422e0a480658f7435dbfff210ade94c3016ec5cc7cbfc55e54fff3215016",
          "code/validated-examples/2026-11-25/biology-ode-controls/verification.json": "b6106b16b00c01c4a8fa95e0fc44d8cddf2f41ae19973598df7aa5c4e8a3cef9",
          "code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip": "8abffcd65c0fc14eb1a346dba17e70097e2dc8806b348e114fc449b4fe0e0419",
          "code/validated-examples/2026-11-25/biology-space-controls/cases.json": "9128ac9e123ac817a890e279433ec11d275c52b0e00b33575ca69d6b3d967a46",
          "code/validated-examples/2026-11-25/biology-space-controls/results/result.json": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
          "code/validated-examples/2026-11-25/biology-space-controls/source-manifest.json": "b9ebb71638b3f18fde2d5b32b8042016e0f33ac1daa42173937f957c3f65d0ab",
          "code/validated-examples/2026-11-25/biology-space-controls/verification.json": "2e7efea396ecd14287ef8fe8b7326d88c61955a6201431eda4dbaa09c26daed2",
          "code/validated-examples/2026-11-25/continuum-particle-controls/ale_piston.py": "a0afb8cfc9372a8865ec1d73fef62cb5516eedc5bb5396f4f281ff5f671d2cae",
          "code/validated-examples/2026-11-25/continuum-particle-controls/gsph.py": "aa9d35837e97a772a46e9aa358f56f1ca9bc7b69e98e34d8626fc3e742bbf5e2",
          "code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
          "code/validated-examples/2026-11-25/continuum-particle-controls/sphere.py": "b352773dd6418e04e3f44892cb3e89873f9d650153a0da0f7a04ada90d39b56b",
          "code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip": "843f8394607db82a40af99a34785cce4f22e0f26f3b85d2375f121bcc9ebd6f4",
          "code/validated-examples/2026-11-25/quadrature-controls/cases.json": "f900a3245e2b6ae3b446e553a17f93b507444654bce72ffeb1003b95bc97446b",
          "code/validated-examples/2026-11-25/quadrature-controls/results/result.json": "08484664c27e9342f071c78695b31198775561ea8f39f663b6859665190ccede",
          "code/validated-examples/2026-11-25/quadrature-controls/source-manifest.json": "7742ff5dd15bd7b848464e4ada267e7d861825f961ea0e15a982be46e2b8708e",
          "code/validated-examples/2026-11-25/quadrature-controls/verification.json": "cfc7e98903ca8dcc5b11245f15d94b6711aa5ab7992ec29b2c9b291552b85e08",
          "code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip": "b332d168c00bd46862a4b5a98e42054e1749e0b734318e96af0049ab9d255cfc",
          "code/validated-examples/2026-11-25/quantum-small/cases.json": "4db1de209977cdc525037ebb1221db185dae82c042f241e2b7277569b10674a4",
          "code/validated-examples/2026-11-25/quantum-small/results/result.json": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
          "code/validated-examples/2026-11-25/quantum-small/source-manifest.json": "b13b8873c5f74ec3b1b25207ed145cf7ece1ceec2e0e254a9b7f18e93f73350c",
          "code/validated-examples/2026-11-25/quantum-small/verification.json": "f78f47618f7524ef69e2b96ed460f1d1e4636cf42775f1ae643e062dabf99dbe",
          "code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip": "d341b8a90e0b6ade7c70760a2c32a9f3825a6b4e162b221c7cc95b10f3cd40c1",
          "code/validated-examples/2026-11-25/small-models/cases.json": "7da1b291ce84a8133573794574cb539f6d3c5512571cafa8f05a67ad1d6acabc",
          "code/validated-examples/2026-11-25/small-models/results/result.json": "2e0e830c2fa65aea6b67833b260cb617d794f41e4832eb8600db5fe8ab60c627",
          "code/validated-examples/2026-11-25/small-models/source-manifest.json": "20f3e16af0c6684b77e5a132e6d2ccd26f82de14203fdd9474d9bb4866e5914c",
          "code/validated-examples/2026-11-25/small-models/verification.json": "a134ed7650c468598c7222c994e2ae49a87c4584264269747c4bc2141a115145",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip": "836113a7e8859d41b2697177f74cb2c8c8185a6fa4f4630773b914095ed10de1",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json": "8763d8bb27b77b5f014914065a50a49a2e2b2b552128ce4c595b6a391de17c32",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/source-manifest.json": "6e64499f6bda68ad17ccc7402e49a7296b82d500174ce0eb238e0acd076cc45e",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json": "c3273335cc6619c07d956252d65b00abf58ff3497d0a35776b3fc376ae70134e",
          "code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip": "00f72007e16701d4f41b587dc5b8bc3a158f2b6fac3f8b933aeacc3f7973f6bb",
          "code/validated-examples/2026-11-26/variable-eddington-controls/cases.json": "7492e8b233a3707cf64f7aed8b0e604bbde61665a97def6253073d9259fe02cf",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/result.json": "09320fe40bfd9afea94bebd59b881d7a356bc8f4c9e07833e94fd1483974ba4a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/source-manifest.json": "8e35c943abc9fe9e5106e4fe0e2170508dabdacceb18ae97595690295ed3ca54",
          "code/validated-examples/2026-11-26/variable-eddington-controls/verification.json": "03a659dbc41042cf40f75128550eb233b3ffc91146db65ff479121ba626512f3",
          "code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip": "ee30e4ddf4909e5440bdd19e682bd0d5313c18f3d5f838f296f7079e494180fd",
          "code/validated-examples/2026-12-18/continuum-particle-controls/cases.json": "8b4b8db859d0bb29a4c156beb7d02c5270776c460bed9e1796a409f3b1beb712",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/result.json": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
          "code/validated-examples/2026-12-18/continuum-particle-controls/source-manifest.json": "34fe86bffd6e438f32c8a8b6dcda360285c221b6afb685db0ffd206b46c0379f",
          "code/validated-examples/2026-12-18/continuum-particle-controls/verification.json": "edc6ecd8961703ac431cc158468da11cc034bc6f7dc61b56dd8f2f03f67b2638",
          "scripts/atlas_terminology.py": "3abe65776c82d3f0c3fd01396ad9efb799ebba3515b50fe7844db0f01778779c"
        },
        "study_outcomes": {
          "classification_basis": "stored observed comparison; separate uncertainty classifications retained",
          "counts": {
            "met": 40,
            "total": 40,
            "unmet": 0,
            "unresolved": 0
          },
          "goals": [
            {
              "name": "SSA/DKW/0/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0044938265744222106,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/0/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  4582,
                  5092
                ],
                "observed": true,
                "sum": 4830
              }
            },
            {
              "name": "SSA/DKW/0/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.011554936819670791,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/0/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  10250,
                  11005
                ],
                "observed": true,
                "sum": 10708
              }
            },
            {
              "name": "SSA/DKW/0/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.01814154306809468,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/0/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11663,
                  12467
                ],
                "observed": true,
                "sum": 11935
              }
            },
            {
              "name": "SSA/DKW/1/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0059642975343668775,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/1/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  4582,
                  5092
                ],
                "observed": true,
                "sum": 4851
              }
            },
            {
              "name": "SSA/DKW/1/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.019536382644266714,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/1/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  10250,
                  11005
                ],
                "observed": true,
                "sum": 10775
              }
            },
            {
              "name": "SSA/DKW/1/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.01048461957478325,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/1/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11663,
                  12467
                ],
                "observed": true,
                "sum": 12142
              }
            },
            {
              "name": "SSA/DKW/2/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.01601739601069163,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/2/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  10735,
                  11359
                ],
                "observed": true,
                "sum": 10934
              }
            },
            {
              "name": "SSA/DKW/2/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.009983568643240626,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/2/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11615,
                  12411
                ],
                "observed": true,
                "sum": 11938
              }
            },
            {
              "name": "SSA/DKW/2/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.00685998885581765,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/2/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11847,
                  12658
                ],
                "observed": true,
                "sum": 12211
              }
            },
            {
              "name": "SSA/DKW/3/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.016697788968076333,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/3/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  10735,
                  11359
                ],
                "observed": true,
                "sum": 10912
              }
            },
            {
              "name": "SSA/DKW/3/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.014638919344433177,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/3/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11615,
                  12411
                ],
                "observed": true,
                "sum": 11957
              }
            },
            {
              "name": "SSA/DKW/3/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.01647513015314328,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/3/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11847,
                  12658
                ],
                "observed": true,
                "sum": 12256
              }
            },
            {
              "name": "SSA/DKW/4/0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.027464889885388755,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/4/0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11884,
                  12696
                ],
                "observed": true,
                "sum": 12045
              }
            },
            {
              "name": "SSA/DKW/4/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.016762427046282946,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/4/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11884,
                  12696
                ],
                "observed": true,
                "sum": 12243
              }
            },
            {
              "name": "SSA/DKW/4/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.008400530933368788,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/4/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11884,
                  12696
                ],
                "observed": true,
                "sum": 12237
              }
            },
            {
              "name": "SSA/DKW/4/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.014281296135388755,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/4/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11884,
                  12696
                ],
                "observed": true,
                "sum": 12245
              }
            },
            {
              "name": "SSA/DKW/5/0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.018227270796282946,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/5/0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11884,
                  12696
                ],
                "observed": true,
                "sum": 12134
              }
            },
            {
              "name": "SSA/DKW/5/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.02549037468336879,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/5/1",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11884,
                  12696
                ],
                "observed": true,
                "sum": 12166
              }
            },
            {
              "name": "SSA/DKW/5/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.018433547614611245,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/5/2",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11884,
                  12696
                ],
                "observed": true,
                "sum": 12379
              }
            },
            {
              "name": "SSA/DKW/5/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.013083844066631212,
                "epsilon": 0.046841646520958534,
                "observed": true
              }
            },
            {
              "name": "SSA/exact-mean/5/3",
              "observed": true,
              "outcome": "met",
              "stored": {
                "bounds": [
                  11884,
                  12696
                ],
                "observed": true,
                "sum": 12333
              }
            }
          ],
          "schema_version": 1,
          "source": {
            "acceptance_sha256": "47bb2050ccf15b2d404c2a3e63047d11d8258dc6feb25dc1e2fc14c3863b72ab",
            "acceptance_url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/acceptance.json",
            "collection": "study_goals",
            "json_pointer": "/study_goals",
            "prefix": "SSA/",
            "result_sha256": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
            "result_url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/result.json"
          }
        },
        "summary": {
          "en": "Separate one displayed path from12,288fixed ensemble paths.",
          "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。"
        },
        "title": {
          "en": "Immigration–death SSA: exact transient laws",
          "ja": "移入–死亡SSA：有限時刻の厳密分布"
        },
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/",
        "validation": {
          "en": "Qualify exact Binomial-plus-Poisson transients with directed80/120digit intervals and tail bounds. Combine20DKW and20exact-sum mean goals under nominal union bound0.01; retain five-SE variance goals separately.",
          "ja": "Binomial＋Poissonの厳密過渡法則を、80/120桁の有向区間・尾部上界で照合。20個のDKW目標と20個の厳密和平均目標を名目union bound0.01にまとめ、分散の5SE目標は別に残します。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000065",
      "NMA-S-000021",
      "nma-method-gillespie-ssa"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/cases/139",
        "record_sha256": "24edc02e7aa5484fbc9125fb3d0762c88fc06df18b0eb298c65d1889f66f15b7",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-biology-ode-controls/#immigration-death-ssa",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-biology-ode-controls/#immigration-death-ssa"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Separate one displayed path from12,288fixed ensemble paths. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Immigration–death SSA: exact transient laws",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000077"
    },
    "coverage": "Resource metadata for case immigration-death-ssa. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000077.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000077-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Separate one displayed path from12,288fixed ensemble paths. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record.",
        "keywords": [
          "case",
          "immigration-death-ssa",
          "移入–死亡SSA：有限時刻の厳密分布",
          "Immigration–death SSA: exact transient laws",
          "gillespie-ssa",
          "NMA-C-000077"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Immigration–death SSA: exact transient laws",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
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
  "id": "NMA-C-000077",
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
    "case",
    "immigration-death-ssa",
    "移入–死亡SSA：有限時刻の厳密分布",
    "Immigration–death SSA: exact transient laws",
    "gillespie-ssa",
    "NMA-C-000077"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Immigration–death SSA: exact transient laws",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000077",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000065",
      "target_label": "Immigration–death SSA: exact transient laws",
      "type": "references"
    },
    {
      "target": "NMA-S-000021",
      "target_label": "Independent checks of membrane dynamics and reaction SSA",
      "type": "references"
    },
    {
      "target": "nma-method-gillespie-ssa",
      "target_label": "Gillespie direct stochastic simulation (SSA)",
      "type": "references"
    }
  ],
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

# Immigration–death SSA: exact transient laws

Metadata record describing an atlas case resource. Separate one displayed path from12,288fixed ensemble paths. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record.

## Identity and scope

- Card ID: NMA-C-000077
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /cases/139
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

移入–死亡SSA：有限時刻の厳密分布

1本の軌跡と12,288本の固定アンサンブルを分けて検証します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000065 — Immigration–death SSA: exact transient laws
- NMA-S-000021 — Independent checks of membrane dynamics and reaction SSA
- nma-method-gillespie-ssa — Gillespie direct stochastic simulation (SSA)
