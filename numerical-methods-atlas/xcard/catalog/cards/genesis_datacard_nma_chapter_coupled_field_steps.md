---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Coupled fields and particles: shared edges, walls, forces and collisions\". Linked methods: Constrained transport / CT; GLM divergence cleaning; Half-way bounce-back; Godunov SPH / GSPH; Particle-in-cell / PIC; Radiation transport and moment methods; DSMC and kinetic transport. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Orszag–Tang: matched CT/GLM and converged independent references; Late Orszag-Tang: independent reference and compression structure; Magnetic loop: independent 2D reference and refinement; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Constrained transport / CT — code and checks; GLM divergence cleaning — code and checks; Half-way bounce-back — code and checks; Sod-type particle shock tube with Gaussian-convolution GSPH; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Godunov SPH / GSPH — code and checks; Cold-plasma oscillation with electrostatic CIC PIC; PIC: mesh/time convergence, invariants and particle noise; Independently coded PIC spatial pipeline; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Particle-in-cell / PIC — code and checks; Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics; Isotropic scattering in a finite slab; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Radiation transport and moment methods — code and checks; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC Mach2 planar shock; DSMC and kinetic transport — code and checks. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "coupled-field-steps",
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
      "en": "Coupled fields and particles: shared edges, walls, forces and collisions",
      "ja": "連成場と粒子：共有する辺・壁・力・衝突"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter coupled-field-steps. See the original record for evidence and limitations."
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
        "id": "coupled-field-steps",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "ct-glm-independent",
                "method_ids": [
                  "ct",
                  "glm"
                ],
                "name": {
                  "en": "Orszag–Tang: CT, GLM and independent Athena++",
                  "ja": "Orszag–Tang：CT・GLMと独立Athena++比較"
                },
                "note": {
                  "en": "Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++.",
                  "ja": "同じ周期Orszag–Tang初期値で、CTとGLMの密度・磁場、保存量、div Bを測り、別に実行したAthena++と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "ct-glm-ot-convergence",
                "method_ids": [
                  "ct",
                  "glm"
                ],
                "name": {
                  "en": "Orszag–Tang: matched CT/GLM and converged independent references",
                  "ja": "Orszag–Tang：条件を揃えたCT・GLMと独立参照の収束"
                },
                "note": {
                  "en": "Run CT/GLM with the same OT initial cell averages and dt sequence, comparing with separately executed Athena++ references whose mesh/time sensitivities are separated.",
                  "ja": "同じOT初期セル平均と同じdt列でCT/GLMを計算し、別に実行したAthena++の格子・時間感度を分離した参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "postshock-orszag-tang",
                "method_ids": [
                  "hlld",
                  "muscl",
                  "heun",
                  "ct"
                ],
                "name": {
                  "en": "Late Orszag-Tang: independent reference and compression structure",
                  "ja": "後期Orszag–Tang：独立参照と圧縮構造"
                },
                "note": {
                  "en": "Evolve compressible ideal-MHD Orszag-Tang to T.2 and check density/pressure in interacting compression/shock structure against an independent finite-grid reference.",
                  "ja": "圧縮性理想MHDのOrszag–TangをT=.2まで進め、相互作用する圧縮・衝撃波構造の密度と圧力を独立有限格子参照で検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "magnetic-loop-independent",
                "method_ids": [
                  "hlld",
                  "muscl",
                  "heun",
                  "ct"
                ],
                "name": {
                  "en": "Magnetic loop: independent 2D reference and refinement",
                  "ja": "磁場ループ：独立2次元参照と細分化"
                },
                "note": {
                  "en": "Compare genuine 2D magnetic-loop transport with final conserved fields from independent Athena++, qualified in space and time.",
                  "ja": "実際の2次元磁場ループ輸送を、別実装Athena++の空間・時間感度を検査した終端保存場と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "ct-glm-smooth-convergence",
                "method_ids": [
                  "ct",
                  "glm"
                ],
                "name": {
                  "en": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
                  "ja": "CT・GLM：移動する磁気静力学平衡の格子・時間収束"
                },
                "note": {
                  "en": "Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence.",
                  "ja": "非零の磁気力と圧力勾配が釣り合う構成厳密解を使い、同じ初期セル状態・流束の速度上界・刻み列でCT/GLMを比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-smooth-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-smooth-convergence/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-ct",
                "method_ids": [
                  "ct"
                ],
                "name": {
                  "en": "Constrained transport / CT — code and checks",
                  "ja": "制約輸送法／CT：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-glm",
                "method_ids": [
                  "glm"
                ],
                "name": {
                  "en": "GLM divergence cleaning — code and checks",
                  "ja": "GLM発散クリーニング：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-bounce-back",
                "method_ids": [
                  "bounce-back"
                ],
                "name": {
                  "en": "Half-way bounce-back — code and checks",
                  "ja": "中間壁バウンスバック：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bounce-back/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bounce-back/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "gsph-sod",
                "method_ids": [
                  "gsph",
                  "sph"
                ],
                "name": {
                  "en": "Sod-type particle shock tube with Gaussian-convolution GSPH",
                  "ja": "Gaussian畳込みGSPHによるSod型粒子衝撃管"
                },
                "note": {
                  "en": "ActualInutsuka-linear-overlap variablehGSPH approximation withfirstorderpair states, comparedwithdistinctstandardSPHcontrol. Periodictwointerfaces; centralwindowbeforeouterwaves. Not cubic/MUSCLpaperreproduction or plainSPH-pressure-star surrogate.",
                  "ja": "Gaussian畳込みの線形比体積近似と対称な可変平滑化長を使う、限定GSPH粒子流体計算。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "sph-pressure-acoustics",
                "method_ids": [
                  "gsph",
                  "sph"
                ],
                "name": {
                  "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
                  "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存"
                },
                "note": {
                  "en": "Regular/deterministicallyjitteredperiodicparticles, fixedhSPHcontrol vs adaptivehGSPH. Separateinitialkernelerror and fluidupdate, finiteamplitudeO(A²)linearizedreference remainder. No universalGSPHsuperiorityclaim.",
                  "ja": "規則・摂動粒子の一様圧力と小振幅音波について、初期カーネル誤差と時間発展誤差を区別する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-gsph",
                "method_ids": [
                  "gsph"
                ],
                "name": {
                  "en": "Godunov SPH / GSPH — code and checks",
                  "ja": "Godunov SPH／GSPH：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "pic",
                "method_ids": [
                  "pic"
                ],
                "name": {
                  "en": "Cold-plasma oscillation with electrostatic CIC PIC",
                  "ja": "CIC静電PICの冷たいプラズマ振動"
                },
                "note": {
                  "en": "Couple electrons to a 1D periodic grid by CIC, solving Poisson and particle motion self-consistently.",
                  "ja": "1次元周期セルの電子をCICで格子と結び、Poisson方程式と粒子運動を自洽に進めます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "pic-conservation",
                "method_ids": [
                  "pic"
                ],
                "name": {
                  "en": "PIC: mesh/time convergence, invariants and particle noise",
                  "ja": "PIC：格子・時間収束、保存量と粒子雑音"
                },
                "note": {
                  "en": "Separate quiet-start refinement of a cold 1D periodic plasma from independent-seed initial particle noise; record charge, momentum, Gauss diagnostics and energy error.",
                  "ja": "冷たい1次元周期プラズマのquiet-start収束と、独立seedでの初期粒子雑音を分け、電荷・運動量・Gauss則・エネルギー誤差を保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=ja"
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
                "id": "method-pic",
                "method_ids": [
                  "pic"
                ],
                "name": {
                  "en": "Particle-in-cell / PIC — code and checks",
                  "ja": "Particle-in-Cell（PIC）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "radiation-transport",
                "method_ids": [
                  "radiation-transport"
                ],
                "name": {
                  "en": "Discrete-ordinate radiation transport through an absorbing slab",
                  "ja": "純吸収平板の離散座標輻射輸送"
                },
                "note": {
                  "en": "Discretize steady pure-absorption transfer in angle and space, checking Beer–Lambert rays and integrated exit flux.",
                  "ja": "純吸収の定常輻射輸送を角度と空間で離散化し、Beer–Lambert解と積分された出射フラックスで検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "radiation-convergence",
                "method_ids": [
                  "radiation-transport"
                ],
                "name": {
                  "en": "Radiation transport: space/angle convergence and photon statistics",
                  "ja": "輻射輸送：空間・角度収束と光子統計"
                },
                "note": {
                  "en": "Compare characteristics, independent adaptive integration and photon survival in a pure-absorption slab; separate discrete balance, sampling error and interval coverage.",
                  "ja": "純吸収平板で特性解・独立適応求積・光子生存率を比較し、離散収支と標本誤差・区間被覆を別々に測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "isotropic-scattering-slab",
                "method_ids": [
                  "radiation-transport",
                  "upwind"
                ],
                "name": {
                  "en": "Isotropic scattering in a finite slab",
                  "ja": "等方散乱平板の反射・透過・吸収"
                },
                "note": {
                  "en": "Solve genuinely coupled signed-angle steady transport and compare R/T/A with an independent continuum-angle Fredholm reference.",
                  "ja": "正負の角度を結合した実際の定常輸送を解き、独立な連続角Fredholm参照とR/T/Aを比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "su-olson-diffusion1996",
                "method_ids": [
                  "radiation-transport",
                  "backward-euler"
                ],
                "name": {
                  "en": "Su–Olson1996 non-equilibrium diffusion",
                  "ja": "Su–Olson1996非平衡拡散"
                },
                "note": {
                  "en": "Advance actual radiation/material fields with the Marshak boundary and compare with independently qualified pinned ExactPack integrals.",
                  "ja": "実際の輻射・物質2場とMarshak境界を進め、固定版ExactPackの独立積分参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "su-olson-transport1997",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun"
                ],
                "name": {
                  "en": "Su–Olson transport with an independently published analytical table",
                  "ja": "Su–Olson1997角度輸送の独立公開表比較"
                },
                "note": {
                  "en": "Evolve actual signed-angle transport/material exchange and compare with pinned analytical benchmark tables provided by the2023primary author.",
                  "ja": "物質交換を含む実際の正負角度輸送を進め、2023原著者公開の解析benchmark表と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "shadow-absorber2d",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun",
                  "rusanov"
                ],
                "name": {
                  "en": "Two-dimensional absorber shadow and M1 transport",
                  "ja": "2D吸収影と保存的M1輸送"
                },
                "note": {
                  "en": "Compare the actual evolved circular-absorber shadow with characteristic chord attenuation, signed-angle transport and nonlinear M1.",
                  "ja": "実際の円形吸収体の影を、特性線の円弦減衰・角度輸送・M1で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shadow-absorber2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shadow-absorber2d/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "opposing-beams2d",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun",
                  "rusanov"
                ],
                "name": {
                  "en": "Opposing beams and information loss in the M1 closure",
                  "ja": "2D反向beamとM1閉包の情報損失"
                },
                "note": {
                  "en": "Show the M1 limitation in actual opposing-packet evolution; validate the same closed M1 solver independently with a manufactured solution.",
                  "ja": "保存した反向packetの実進行からM1の限界を示し、別の閉M1MMSで数値実装を検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/opposing-beams2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/opposing-beams2d/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-radiation-transport",
                "method_ids": [
                  "radiation-transport"
                ],
                "name": {
                  "en": "Radiation transport and moment methods — code and checks",
                  "ja": "輻射輸送・モーメント法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
                  "ja": "等質DSMC衝突成分の保存則・Maxwell分布"
                },
                "note": {
                  "en": "Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules.",
                  "ja": "等質なMaxwell分子のランダム二体衝突で、保存則と平衡分布への緩和を検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc-statistics",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
                  "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差"
                },
                "note": {
                  "en": "Distinguish finite-particle equilibrium from the Maxwell limit; compare independent sphere samples, analytic anisotropy decay and across-seed uncertainty.",
                  "ja": "有限粒子数の平衡をMaxwell極限と区別し、独立な球面標本、解析的異方性減衰、seed間誤差と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc-couette",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Couette flow",
                  "ja": "硬球DSMCの有限Kn Couette流"
                },
                "note": {
                  "en": "Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.",
                  "ja": "物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc-fourier",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Fourier heat conduction",
                  "ja": "硬球DSMCの有限Kn Fourier熱伝導"
                },
                "note": {
                  "en": "Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.",
                  "ja": "物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc-planar-shock",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Hard-sphere DSMC Mach2 planar shock",
                  "ja": "硬球DSMCのMach2平面衝撃波"
                },
                "note": {
                  "en": "Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.",
                  "ja": "物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-planar-shock/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-planar-shock/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-dsmc",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "DSMC and kinetic transport — code and checks",
                  "ja": "DSMC・運動論輸送：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "ct",
                "name": {
                  "en": "Constrained transport / CT",
                  "ja": "制約輸送法／CT"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=ja"
                }
              },
              {
                "id": "glm",
                "name": {
                  "en": "GLM divergence cleaning",
                  "ja": "GLM発散クリーニング"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=ja"
                }
              },
              {
                "id": "bounce-back",
                "name": {
                  "en": "Half-way bounce-back",
                  "ja": "中間壁バウンスバック"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bounce-back/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bounce-back/?lang=ja"
                }
              },
              {
                "id": "gsph",
                "name": {
                  "en": "Godunov SPH / GSPH",
                  "ja": "Godunov SPH／GSPH"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=ja"
                }
              },
              {
                "id": "pic",
                "name": {
                  "en": "Particle-in-cell / PIC",
                  "ja": "Particle-in-Cell（PIC）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=ja"
                }
              },
              {
                "id": "radiation-transport",
                "name": {
                  "en": "Radiation transport and moment methods",
                  "ja": "輻射輸送・モーメント法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja"
                }
              },
              {
                "id": "dsmc",
                "name": {
                  "en": "DSMC and kinetic transport",
                  "ja": "DSMC・運動論輸送"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "coupled-field-steps",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/coupled-field-steps/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/"
        },
        "title": {
          "en": "Coupled fields and particles: shared edges, walls, forces and collisions",
          "ja": "連成場と粒子：共有する辺・壁・力・衝突"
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
        "pointer": "/chapters/coupled-field-steps",
        "record_sha256": "6623fae1a28bdd91d72adb68acdb17079e5c599a9daf9babbd31a8d47bff44dc",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/coupled-field-steps/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coupled-field-steps/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Coupled fields and particles: shared edges, walls, forces and collisions\". Linked methods: Constrained transport / CT; GLM divergence cleaning; Half-way bounce-back; Godunov SPH / GSPH; Particle-in-cell / PIC; Radiation transport and moment methods; DSMC and kinetic transport. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Orszag–Tang: matched CT/GLM and converged independent references; Late Orszag-Tang: independent reference and compression structure; Magnetic loop: independent 2D reference and refinement; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Constrained transport / CT — code and checks; GLM divergence cleaning — code and checks; Half-way bounce-back — code and checks; Sod-type particle shock tube with Gaussian-convolution GSPH; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Godunov SPH / GSPH — code and checks; Cold-plasma oscillation with electrostatic CIC PIC; PIC: mesh/time convergence, invariants and particle noise; Independently coded PIC spatial pipeline; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Particle-in-cell / PIC — code and checks; Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics; Isotropic scattering in a finite slab; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Radiation transport and moment methods — code and checks; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC Mach2 planar shock; DSMC and kinetic transport — code and checks. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++.",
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
      "title": "Coupled fields and particles: shared edges, walls, forces and collisions",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-coupled-field-steps"
    },
    "coverage": "Resource metadata for chapter coupled-field-steps. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_coupled_field_steps.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-coupled-field-steps-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Coupled fields and particles: shared edges, walls, forces and collisions\". Linked methods: Constrained transport / CT; GLM divergence cleaning; Half-way bounce-back; Godunov SPH / GSPH; Particle-in-cell / PIC; Radiation transport and moment methods; DSMC and kinetic transport. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Orszag–Tang: matched CT/GLM and converged independent references; Late Orszag-Tang: independent reference and compression structure; Magnetic loop: independent 2D reference and refinement; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Constrained transport / CT — code and checks; GLM divergence cleaning — code and checks; Half-way bounce-back — code and checks; Sod-type particle shock tube with Gaussian-convolution GSPH; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Godunov SPH / GSPH — code and checks; Cold-plasma oscillation with electrostatic CIC PIC; PIC: mesh/time convergence, invariants and particle noise; Independently coded PIC spatial pipeline; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Particle-in-cell / PIC — code and checks; Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics; Isotropic scattering in a finite slab; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Radiation transport and moment methods — code and checks; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC Mach2 planar shock; DSMC and kinetic transport — code and checks. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++.",
        "keywords": [
          "chapter",
          "coupled-field-steps",
          "連成場と粒子：共有する辺・壁・力・衝突",
          "Coupled fields and particles: shared edges, walls, forces and collisions",
          "nma-chapter-coupled-field-steps"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Coupled fields and particles: shared edges, walls, forces and collisions",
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
  "id": "nma-chapter-coupled-field-steps",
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
    "coupled-field-steps",
    "連成場と粒子：共有する辺・壁・力・衝突",
    "Coupled fields and particles: shared edges, walls, forces and collisions",
    "nma-chapter-coupled-field-steps"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Coupled fields and particles: shared edges, walls, forces and collisions",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-coupled-field-steps",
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

# Coupled fields and particles: shared edges, walls, forces and collisions

NaN metadata entry for the chapter "Coupled fields and particles: shared edges, walls, forces and collisions". Linked methods: Constrained transport / CT; GLM divergence cleaning; Half-way bounce-back; Godunov SPH / GSPH; Particle-in-cell / PIC; Radiation transport and moment methods; DSMC and kinetic transport. Linked code: Orszag–Tang: CT, GLM and independent Athena++; Orszag–Tang: matched CT/GLM and converged independent references; Late Orszag-Tang: independent reference and compression structure; Magnetic loop: independent 2D reference and refinement; CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium; Constrained transport / CT — code and checks; GLM divergence cleaning — code and checks; Half-way bounce-back — code and checks; Sod-type particle shock tube with Gaussian-convolution GSPH; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Godunov SPH / GSPH — code and checks; Cold-plasma oscillation with electrostatic CIC PIC; PIC: mesh/time convergence, invariants and particle noise; Independently coded PIC spatial pipeline; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Particle-in-cell / PIC — code and checks; Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics; Isotropic scattering in a finite slab; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Radiation transport and moment methods — code and checks; Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC Mach2 planar shock; DSMC and kinetic transport — code and checks. Scope of linked resources: Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++.

## Identity and scope

- Card ID: nma-chapter-coupled-field-steps
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/coupled-field-steps
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

連成場と粒子：共有する辺・壁・力・衝突



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
