---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Read about D2Q9–BGK collision and streaming, follow the original references and inspect related educational code and checks. Additional fixed examples: LBM Re100 cavity: actual2D fields and Ghia centerlines. See each release for assumptions and checked scope. Additional fixed examples: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. See each release for assumptions and checked scope. Additional fixed examples: Curved LBM annular Couette control: velocity,pressure andtorque. See each release for assumptions and checked scope. Additional fixed examples: Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet. See each release for assumptions and checked scope. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers. Additional fixed examples: Three finite-Mach educational grids. Ghia is a rounded independent numerical reference, not exact. No pointwise corner order/high-Re claim or borrowed success from another cavity solver. A standard C++17compiler is required. Additional fixed examples: Diffusive scaling couples grid,time andMach; amplitude changesRe. No isolated spatial/time/Mach order or exact incompressibility atfiniteMach. Kinetic equilibrium-startup transients remain part of the measured errors. Additional fixed examples: Fixedcircles andslowrotation only. Negative quadratic coefficients preclude a general positivity/stability guarantee; report actual interpolation massnonconservation. Prior linear attemptfailed pressure.617757>.08 andisretained; no radial-average substitution. No changing-solid topology orsubstitute forcylinderflow. Retain the failedquadraticN80pressure.352758>.08;refinebothboundariesatfixedUi/tau/T. Additional fixed examples: Originalpp3/7allow selectingoutflow. AdoptedNEEis independently derived finite reservoir,not claimed exactunread authorimplementation orFEATflowdo-nothing. Nabhvaluesarenotexact adopted-BCtruth andoriginalrangesarenotrigorousenclosures. Retain failedlinear/Zou–Heattempt(outlet-nearstep265). FiniteMach/BC/curveerrors;nogeneralaccuracyguarantee.",
      "ja": "「D2Q9–BGK衝突・並進」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。 追加固定例：LBM Re100蓋駆動キャビティ：実2D場とGhia中心線。条件と検証範囲は各配布版で確認してください。 追加固定例：LBM Taylor–Green渦：格子・刻み・Machの結合感度。条件と検証範囲は各配布版で確認してください。 追加固定例：曲面LBMの環状Couette制御：速度・圧力・torque。条件と検証範囲は各配布版で確認してください。 追加固定例：LBMの実円柱Re20：Schäfer–Turek形状と明示出口。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "d2q9-bgk",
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
      "en": "D2Q9–BGK collision and streaming",
      "ja": "D2Q9–BGK衝突・並進"
    },
    "original_metadata_description": {
      "en": "Read about D2Q9–BGK collision and streaming, follow the original references and inspect related educational code and checks. Additional fixed examples: LBM Re100 cavity: actual2D fields and Ghia centerlines. See each release for assumptions and checked scope. Additional fixed examples: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. See each release for assumptions and checked scope. Additional fixed examples: Curved LBM annular Couette control: velocity,pressure andtorque. See each release for assumptions and checked scope. Additional fixed examples: Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet. See each release for assumptions and checked scope.",
      "ja": "「D2Q9–BGK衝突・並進」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。 追加固定例：LBM Re100蓋駆動キャビティ：実2D場とGhia中心線。条件と検証範囲は各配布版で確認してください。 追加固定例：LBM Taylor–Green渦：格子・刻み・Machの結合感度。条件と検証範囲は各配布版で確認してください。 追加固定例：曲面LBMの環状Couette制御：速度・圧力・torque。条件と検証範囲は各配布版で確認してください。 追加固定例：LBMの実円柱Re20：Schäfer–Turek形状と明示出口。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "LBM",
          "LBM法",
          "lattice Boltzmann",
          "lattice Boltzmann method",
          "格子Boltzmann法",
          "格子ボルツマン法",
          "D2Q9 BGK",
          "D2Q9-BGK法",
          "D2Q9",
          "BGK collision"
        ],
        "assumptions": null,
        "boundary_conditions": null,
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "lattice_boltzmann"
        ],
        "depth_additional_releases": [
          {
            "case_ids": [
              "lbm-taylor-green"
            ],
            "edition": "2026-11-24",
            "group": "lbm-taylor-green"
          },
          {
            "case_ids": [
              "lbm-annular-couette-control"
            ],
            "edition": "2026-11-24",
            "group": "lbm-annulus"
          },
          {
            "case_ids": [
              "lbm-cylinder-re20"
            ],
            "edition": "2026-11-24",
            "group": "lbm-curved-boundary"
          }
        ],
        "depth_release": {
          "case_ids": [
            "lbm-cavity-re100"
          ],
          "edition": "2026-11-24",
          "group": "lbm-cavity"
        },
        "depth_scope": {
          "en": "Additional fixed examples: LBM Re100 cavity: actual2D fields and Ghia centerlines. See each release for assumptions and checked scope. Three finite-Mach educational grids. Ghia is a rounded independent numerical reference, not exact. No pointwise corner order/high-Re claim or borrowed success from another cavity solver. A standard C++17compiler is required. Additional fixed examples: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. See each release for assumptions and checked scope. Diffusive scaling couples grid,time andMach; amplitude changesRe. No isolated spatial/time/Mach order or exact incompressibility atfiniteMach. Kinetic equilibrium-startup transients remain part of the measured errors. Additional fixed examples: Curved LBM annular Couette control: velocity,pressure andtorque. See each release for assumptions and checked scope. Fixedcircles andslowrotation only. Negative quadratic coefficients preclude a general positivity/stability guarantee; report actual interpolation massnonconservation. Prior linear attemptfailed pressure.617757>.08 andisretained; no radial-average substitution. No changing-solid topology orsubstitute forcylinderflow. Retain the failedquadraticN80pressure.352758>.08;refinebothboundariesatfixedUi/tau/T. Additional fixed examples: Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet. See each release for assumptions and checked scope. Originalpp3/7allow selectingoutflow. AdoptedNEEis independently derived finite reservoir,not claimed exactunread authorimplementation orFEATflowdo-nothing. Nabhvaluesarenotexact adopted-BCtruth andoriginalrangesarenotrigorousenclosures. Retain failedlinear/Zou–Heattempt(outlet-nearstep265). FiniteMach/BC/curveerrors;nogeneralaccuracyguarantee.",
          "ja": "追加固定例：LBM Re100蓋駆動キャビティ：実2D場とGhia中心線。条件と検証範囲は各配布版で確認してください。 有限Machでの3格子教育例。Ghiaは丸めた独立数値参照で厳密解ではありません。蓋角は不連続で点ごとの二次精度や高Reを主張せず、他手法の既存キャビティ結果を本LBMの成功に流用しません。標準C++17compilerが必要です。 追加固定例：LBM Taylor–Green渦：格子・刻み・Machの結合感度。条件と検証範囲は各配布版で確認してください。 拡散尺度では格子・時間・Machが結合し、amplitude変更はReも変えます。純空間/純時間/純Mach次数や有限Machの厳密非圧縮性を主張しません。平衡初期化のkinetic startupも実誤差へ含めます。 追加固定例：曲面LBMの環状Couette制御：速度・圧力・torque。条件と検証範囲は各配布版で確認してください。 固定円弧と低速回転のみ。2次補間は負係数を含み一般の正値性や安定性を保証しません。補間mass非保存は実値を記録。以前の線形版は圧力.617757>.08で不合格として保存し、半径平均への置換なし。移動solidの拓撲変化や円柱の代用ではありません。 2次版旧N80の圧力.352758>.08も不合格として保持し、Ui/tau/Tを変えず両境界を固定細分化します。 追加固定例：LBMの実円柱Re20：Schäfer–Turek形状と明示出口。条件と検証範囲は各配布版で確認してください。 原典p3/p7は出口を選択可。採用NEEは独立導出した有限reservoirで、原著NEE全文の同一実装やFEATflow do-nothingと偽りません。Nabh高精度値は同BCの厳密値ではなく、原典範囲も厳密誤差区間ではありません。線形/Zou–He旧試行はstep265出口近傍で不合格として保持。有限Mach/境界/曲面差を含み一般精度保証なし。"
        },
        "group": {
          "en": "Coupling, constraints & particles",
          "id": "coupling",
          "ja": "連成・拘束・粒子法"
        },
        "id": "d2q9-bgk",
        "limitations": {
          "en": "See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers. Additional fixed examples: Three finite-Mach educational grids. Ghia is a rounded independent numerical reference, not exact. No pointwise corner order/high-Re claim or borrowed success from another cavity solver. A standard C++17compiler is required. Additional fixed examples: Diffusive scaling couples grid,time andMach; amplitude changesRe. No isolated spatial/time/Mach order or exact incompressibility atfiniteMach. Kinetic equilibrium-startup transients remain part of the measured errors. Additional fixed examples: Fixedcircles andslowrotation only. Negative quadratic coefficients preclude a general positivity/stability guarantee; report actual interpolation massnonconservation. Prior linear attemptfailed pressure.617757>.08 andisretained; no radial-average substitution. No changing-solid topology orsubstitute forcylinderflow. Retain the failedquadraticN80pressure.352758>.08;refinebothboundariesatfixedUi/tau/T. Additional fixed examples: Originalpp3/7allow selectingoutflow. AdoptedNEEis independently derived finite reservoir,not claimed exactunread authorimplementation orFEATflowdo-nothing. Nabhvaluesarenotexact adopted-BCtruth andoriginalrangesarenotrigorousenclosures. Retain failedlinear/Zou–Heattempt(outlet-nearstep265). FiniteMach/BC/curveerrors;nogeneralaccuracyguarantee.",
          "ja": "対象方程式・境界条件・検証の範囲は解説章と各コードを確認してください。教育用例は汎用ソルバーの完成を意味しません。 今回の追加固定例：有限Machでの3格子教育例。Ghiaは丸めた独立数値参照で厳密解ではありません。蓋角は不連続で点ごとの二次精度や高Reを主張せず、他手法の既存キャビティ結果を本LBMの成功に流用しません。標準C++17compilerが必要です。 今回の追加固定例：拡散尺度では格子・時間・Machが結合し、amplitude変更はReも変えます。純空間/純時間/純Mach次数や有限Machの厳密非圧縮性を主張しません。平衡初期化のkinetic startupも実誤差へ含めます。 今回の追加固定例：固定円弧と低速回転のみ。2次補間は負係数を含み一般の正値性や安定性を保証しません。補間mass非保存は実値を記録。以前の線形版は圧力.617757>.08で不合格として保存し、半径平均への置換なし。移動solidの拓撲変化や円柱の代用ではありません。 2次版旧N80の圧力.352758>.08も不合格として保持し、Ui/tau/Tを変えず両境界を固定細分化します。 今回の追加固定例：原典p3/p7は出口を選択可。採用NEEは独立導出した有限reservoirで、原著NEE全文の同一実装やFEATflow do-nothingと偽りません。Nabh高精度値は同BCの厳密値ではなく、原典範囲も厳密誤差区間ではありません。線形/Zou–He旧試行はstep265出口近傍で不合格として保持。有限Mach/境界/曲面差を含み一般精度保証なし。"
        },
        "metadata_review": {
          "level": "chapter-linked; detailed method-specific curation in progress",
          "on": "2026-11-21",
          "supplemental_review": {
            "level": "Frozen fixed-input source,independent review,actual pytest/main and independently extracted ZIP; see each new release for exact reference independence and failed-attempt history.",
            "on": "2026-11-24"
          }
        },
        "name": {
          "en": "D2Q9–BGK collision and streaming",
          "ja": "D2Q9–BGK衝突・並進"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/lattice-boltzmann/#1954-1992-2002",
          "ja": "/numerical-methods-atlas/ja/read/lattice-boltzmann/#1954-1992-2002"
        },
        "references": [
          {
            "label": "A Model for Collision Processes in Gases. I. Small Amplitude Processes in Charged and Neutral One-Component Systems (1954)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1103/PhysRev.94.511"
          },
          {
            "label": "Lattice BGK Models for Navier-Stokes Equation (1992)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1209/0295-5075/17/6/001"
          },
          {
            "label": "Discrete lattice effects on the forcing term in the lattice Boltzmann method (2002)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1103/PhysRevE.65.046308"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Read about D2Q9–BGK collision and streaming, follow the original references and inspect related educational code and checks. Additional fixed examples: LBM Re100 cavity: actual2D fields and Ghia centerlines. See each release for assumptions and checked scope. Additional fixed examples: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. See each release for assumptions and checked scope. Additional fixed examples: Curved LBM annular Couette control: velocity,pressure andtorque. See each release for assumptions and checked scope. Additional fixed examples: Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet. See each release for assumptions and checked scope.",
          "ja": "「D2Q9–BGK衝突・並進」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。 追加固定例：LBM Re100蓋駆動キャビティ：実2D場とGhia中心線。条件と検証範囲は各配布版で確認してください。 追加固定例：LBM Taylor–Green渦：格子・刻み・Machの結合感度。条件と検証範囲は各配布版で確認してください。 追加固定例：曲面LBMの環状Couette制御：速度・圧力・torque。条件と検証範囲は各配布版で確認してください。 追加固定例：LBMの実円柱Re20：Schäfer–Turek形状と明示出口。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Three finite-Mach educational grids. Ghia is a rounded independent numerical reference, not exact. No pointwise corner order/high-Re claim or borrowed success from another cavity solver. A standard C++17compiler is required.",
                "ja": "有限Machでの3格子教育例。Ghiaは丸めた独立数値参照で厳密解ではありません。蓋角は不連続で点ごとの二次精度や高Reを主張せず、他手法の既存キャビティ結果を本LBMの成功に流用しません。標準C++17compilerが必要です。"
              }
            ],
            "release": {
              "case_ids": [
                "lbm-cavity-re100"
              ],
              "edition": "2026-11-24",
              "group": "lbm-cavity"
            },
            "scope": {
              "en": "Additional fixed examples: LBM Re100 cavity: actual2D fields and Ghia centerlines. See each release for assumptions and checked scope.",
              "ja": "追加固定例：LBM Re100蓋駆動キャビティ：実2D場とGhia中心線。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "Diffusive scaling couples grid,time andMach; amplitude changesRe. No isolated spatial/time/Mach order or exact incompressibility atfiniteMach. Kinetic equilibrium-startup transients remain part of the measured errors.",
                "ja": "拡散尺度では格子・時間・Machが結合し、amplitude変更はReも変えます。純空間/純時間/純Mach次数や有限Machの厳密非圧縮性を主張しません。平衡初期化のkinetic startupも実誤差へ含めます。"
              }
            ],
            "release": {
              "case_ids": [
                "lbm-taylor-green"
              ],
              "edition": "2026-11-24",
              "group": "lbm-taylor-green"
            },
            "scope": {
              "en": "Additional fixed examples: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. See each release for assumptions and checked scope.",
              "ja": "追加固定例：LBM Taylor–Green渦：格子・刻み・Machの結合感度。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "Fixedcircles andslowrotation only. Negative quadratic coefficients preclude a general positivity/stability guarantee; report actual interpolation massnonconservation. Prior linear attemptfailed pressure.617757>.08 andisretained; no radial-average substitution. No changing-solid topology orsubstitute forcylinderflow. Retain the failedquadraticN80pressure.352758>.08;refinebothboundariesatfixedUi/tau/T.",
                "ja": "固定円弧と低速回転のみ。2次補間は負係数を含み一般の正値性や安定性を保証しません。補間mass非保存は実値を記録。以前の線形版は圧力.617757>.08で不合格として保存し、半径平均への置換なし。移動solidの拓撲変化や円柱の代用ではありません。 2次版旧N80の圧力.352758>.08も不合格として保持し、Ui/tau/Tを変えず両境界を固定細分化します。"
              }
            ],
            "release": {
              "case_ids": [
                "lbm-annular-couette-control"
              ],
              "edition": "2026-11-24",
              "group": "lbm-annulus"
            },
            "scope": {
              "en": "Additional fixed examples: Curved LBM annular Couette control: velocity,pressure andtorque. See each release for assumptions and checked scope.",
              "ja": "追加固定例：曲面LBMの環状Couette制御：速度・圧力・torque。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "Originalpp3/7allow selectingoutflow. AdoptedNEEis independently derived finite reservoir,not claimed exactunread authorimplementation orFEATflowdo-nothing. Nabhvaluesarenotexact adopted-BCtruth andoriginalrangesarenotrigorousenclosures. Retain failedlinear/Zou–Heattempt(outlet-nearstep265). FiniteMach/BC/curveerrors;nogeneralaccuracyguarantee.",
                "ja": "原典p3/p7は出口を選択可。採用NEEは独立導出した有限reservoirで、原著NEE全文の同一実装やFEATflow do-nothingと偽りません。Nabh高精度値は同BCの厳密値ではなく、原典範囲も厳密誤差区間ではありません。線形/Zou–He旧試行はstep265出口近傍で不合格として保持。有限Mach/境界/曲面差を含み一般精度保証なし。"
              }
            ],
            "release": {
              "case_ids": [
                "lbm-cylinder-re20"
              ],
              "edition": "2026-11-24",
              "group": "lbm-curved-boundary"
            },
            "scope": {
              "en": "Additional fixed examples: Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet. See each release for assumptions and checked scope.",
              "ja": "追加固定例：LBMの実円柱Re20：Schäfer–Turek形状と明示出口。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [
          "test_new_models"
        ],
        "units": null
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/66",
        "record_sha256": "2eb89190721406cc2eb6d439479cd7a6c035785a1d1bf012c81198cc52e5e3e8",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/lattice-boltzmann/#1954-1992-2002",
      "ja": "/numerical-methods-atlas/ja/read/lattice-boltzmann/#1954-1992-2002"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Read about D2Q9–BGK collision and streaming, follow the original references and inspect related educational code and checks. Additional fixed examples: LBM Re100 cavity: actual2D fields and Ghia centerlines. See each release for assumptions and checked scope. Additional fixed examples: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. See each release for assumptions and checked scope. Additional fixed examples: Curved LBM annular Couette control: velocity,pressure andtorque. See each release for assumptions and checked scope. Additional fixed examples: Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet. See each release for assumptions and checked scope. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers. Additional fixed examples: Three finite-Mach educational grids. Ghia is a rounded independent numerical reference, not exact. No pointwise corner order/high-Re claim or borrowed success from another cavity solver. A standard C++17compiler is required. Additional fixed examples: Diffusive scaling couples grid,time andMach; amplitude changesRe. No isolated spatial/time/Mach order or exact incompressibility atfiniteMach. Kinetic equilibrium-startup transients remain part of the measured errors. Additional fixed examples: Fixedcircles andslowrotation only. Negative quadratic coefficients preclude a general positivity/stability guarantee; report actual interpolation massnonconservation. Prior linear attemptfailed pressure.617757>.08 andisretained; no radial-average substitution. No changing-solid topology orsubstitute forcylinderflow. Retain the failedquadraticN80pressure.352758>.08;refinebothboundariesatfixedUi/tau/T. Additional fixed examples: Originalpp3/7allow selectingoutflow. AdoptedNEEis independently derived finite reservoir,not claimed exactunread authorimplementation orFEATflowdo-nothing. Nabhvaluesarenotexact adopted-BCtruth andoriginalrangesarenotrigorousenclosures. Retain failedlinear/Zou–Heattempt(outlet-nearstep265). FiniteMach/BC/curveerrors;nogeneralaccuracyguarantee.",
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
      "title": "D2Q9–BGK collision and streaming",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-d2q9-bgk"
    },
    "coverage": "Resource metadata for method d2q9-bgk. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_d2q9_bgk.md",
        "id": {
          "type": "local",
          "value": "nma-method-d2q9-bgk-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Read about D2Q9–BGK collision and streaming, follow the original references and inspect related educational code and checks. Additional fixed examples: LBM Re100 cavity: actual2D fields and Ghia centerlines. See each release for assumptions and checked scope. Additional fixed examples: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. See each release for assumptions and checked scope. Additional fixed examples: Curved LBM annular Couette control: velocity,pressure andtorque. See each release for assumptions and checked scope. Additional fixed examples: Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet. See each release for assumptions and checked scope. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers. Additional fixed examples: Three finite-Mach educational grids. Ghia is a rounded independent numerical reference, not exact. No pointwise corner order/high-Re claim or borrowed success from another cavity solver. A standard C++17compiler is required. Additional fixed examples: Diffusive scaling couples grid,time andMach; amplitude changesRe. No isolated spatial/time/Mach order or exact incompressibility atfiniteMach. Kinetic equilibrium-startup transients remain part of the measured errors. Additional fixed examples: Fixedcircles andslowrotation only. Negative quadratic coefficients preclude a general positivity/stability guarantee; report actual interpolation massnonconservation. Prior linear attemptfailed pressure.617757>.08 andisretained; no radial-average substitution. No changing-solid topology orsubstitute forcylinderflow. Retain the failedquadraticN80pressure.352758>.08;refinebothboundariesatfixedUi/tau/T. Additional fixed examples: Originalpp3/7allow selectingoutflow. AdoptedNEEis independently derived finite reservoir,not claimed exactunread authorimplementation orFEATflowdo-nothing. Nabhvaluesarenotexact adopted-BCtruth andoriginalrangesarenotrigorousenclosures. Retain failedlinear/Zou–Heattempt(outlet-nearstep265). FiniteMach/BC/curveerrors;nogeneralaccuracyguarantee.",
        "keywords": [
          "method",
          "d2q9-bgk",
          "D2Q9–BGK衝突・並進",
          "D2Q9–BGK collision and streaming",
          "LBM",
          "LBM法",
          "lattice Boltzmann",
          "lattice Boltzmann method",
          "格子Boltzmann法",
          "格子ボルツマン法",
          "D2Q9 BGK",
          "D2Q9-BGK法",
          "D2Q9",
          "BGK collision",
          "nma-method-d2q9-bgk"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "D2Q9–BGK collision and streaming",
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
  "id": "nma-method-d2q9-bgk",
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
    "d2q9-bgk",
    "D2Q9–BGK衝突・並進",
    "D2Q9–BGK collision and streaming",
    "LBM",
    "LBM法",
    "lattice Boltzmann",
    "lattice Boltzmann method",
    "格子Boltzmann法",
    "格子ボルツマン法",
    "D2Q9 BGK",
    "D2Q9-BGK法",
    "D2Q9",
    "BGK collision",
    "nma-method-d2q9-bgk"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "D2Q9–BGK collision and streaming",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-d2q9-bgk",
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

# D2Q9–BGK collision and streaming

Metadata record describing an atlas method resource. Read about D2Q9–BGK collision and streaming, follow the original references and inspect related educational code and checks. Additional fixed examples: LBM Re100 cavity: actual2D fields and Ghia centerlines. See each release for assumptions and checked scope. Additional fixed examples: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. See each release for assumptions and checked scope. Additional fixed examples: Curved LBM annular Couette control: velocity,pressure andtorque. See each release for assumptions and checked scope. Additional fixed examples: Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet. See each release for assumptions and checked scope. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers. Additional fixed examples: Three finite-Mach educational grids. Ghia is a rounded independent numerical reference, not exact. No pointwise corner order/high-Re claim or borrowed success from another cavity solver. A standard C++17compiler is required. Additional fixed examples: Diffusive scaling couples grid,time andMach; amplitude changesRe. No isolated spatial/time/Mach order or exact incompressibility atfiniteMach. Kinetic equilibrium-startup transients remain part of the measured errors. Additional fixed examples: Fixedcircles andslowrotation only. Negative quadratic coefficients preclude a general positivity/stability guarantee; report actual interpolation massnonconservation. Prior linear attemptfailed pressure.617757>.08 andisretained; no radial-average substitution. No changing-solid topology orsubstitute forcylinderflow. Retain the failedquadraticN80pressure.352758>.08;refinebothboundariesatfixedUi/tau/T. Additional fixed examples: Originalpp3/7allow selectingoutflow. AdoptedNEEis independently derived finite reservoir,not claimed exactunread authorimplementation orFEATflowdo-nothing. Nabhvaluesarenotexact adopted-BCtruth andoriginalrangesarenotrigorousenclosures. Retain failedlinear/Zou–Heattempt(outlet-nearstep265). FiniteMach/BC/curveerrors;nogeneralaccuracyguarantee.

## Identity and scope

- Card ID: nma-method-d2q9-bgk
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/66
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

D2Q9–BGK衝突・並進

「D2Q9–BGK衝突・並進」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。 追加固定例：LBM Re100蓋駆動キャビティ：実2D場とGhia中心線。条件と検証範囲は各配布版で確認してください。 追加固定例：LBM Taylor–Green渦：格子・刻み・Machの結合感度。条件と検証範囲は各配布版で確認してください。 追加固定例：曲面LBMの環状Couette制御：速度・圧力・torque。条件と検証範囲は各配布版で確認してください。 追加固定例：LBMの実円柱Re20：Schäfer–Turek形状と明示出口。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
