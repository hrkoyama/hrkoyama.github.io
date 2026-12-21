---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Existing releases: Neutral-cell Ewald sums and an independent theta integral: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs. Ewald: asymmetric-cell energies and forces versus independent theta integration: Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation. Additional fixed examples: Neutral rectangular slab: genuine2P reference and YB. See each release for assumptions and checked scope. Limits of existing releases: Neutral-cell Ewald sums and an independent theta integral: No charged-cell/background correction, triclinic cell, finite-dielectric surface term, slab correction, stress or material-specific force field. Ewald: asymmetric-cell energies and forces versus independent theta integration: One fixed neutral cubic cell. Upper-limit sensitivity is not a rigorous tail bound for arbitrary configurations. The theta reference is an independently formulated original implementation, not an external package or published numerical table. Charged/triclinic/slab cells, stress and long MD are outside scope. Additional fixed examples: Neutral fixed4charge Cartesian-z slab only. YB is a finite-gap approximation, not exact2P at arbitrary vacuum. Original Yeh full text not inspected.",
      "ja": "既存配布版：中性周期セルのEwald和と独立theta積分: 3次元周期Coulomb相互作用の実空間和・逆空間和・自己項を実装し、分割パラメータと打切りを変えて検証します。 Ewald：非対称周期セルのエネルギー・力と独立theta積分: 中性8電荷の全エネルギーと24力成分を、別実装のGaussian/theta積分と比較。分割・実空間・逆空間の打切り、保存則と不変性を分けて測定します。 追加固定例：中性長方形スラブ：真2P参照とYB補正。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "ewald",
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
      "en": "Ewald summation",
      "ja": "Ewald法"
    },
    "original_metadata_description": {
      "en": "Existing releases: Neutral-cell Ewald sums and an independent theta integral: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs. Ewald: asymmetric-cell energies and forces versus independent theta integration: Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation. Additional fixed examples: Neutral rectangular slab: genuine2P reference and YB. See each release for assumptions and checked scope.",
      "ja": "既存配布版：中性周期セルのEwald和と独立theta積分: 3次元周期Coulomb相互作用の実空間和・逆空間和・自己項を実装し、分割パラメータと打切りを変えて検証します。 Ewald：非対称周期セルのエネルギー・力と独立theta積分: 中性8電荷の全エネルギーと24力成分を、別実装のGaussian/theta積分と比較。分割・実空間・逆空間の打切り、保存則と不変性を分けて測定します。 追加固定例：中性長方形スラブ：真2P参照とYB補正。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "Ewald summation",
          "エワルド法",
          "エバルト法",
          "エワルド和"
        ],
        "assumptions": [
          "The initial validation specification is noncoincident point charges in a cubic, triply periodic Coulomb cell with zero net charge and no uniform neutralizing background.",
          "Omit only i=j in the same cell (n=0); retain periodic self images and account separately for the self-energy correction.",
          "Specify splitting, real cutoff and reciprocal/mesh parameters. The mean-potential gauge and the macroscopic surface convention are different choices."
        ],
        "assumptions_ja": [
          "最初の検証仕様は、立方体セル内の重なりのない点電荷と3次元周期Coulomb相互作用です。総電荷はゼロとし、一様中和背景は含めません。",
          "同一粒子の同一セル項（i=j, n=0）のみを除外し、自己の周期像との相互作用は残します。自己エネルギー補正を別に扱います。",
          "分割係数・実空間打切り・逆空間または格子条件を明示します。静電ポテンシャルの平均をゼロにする選択と、巨視的な表面項の境界規約は別です。"
        ],
        "batch28_existing_variant_labels": true,
        "boundary_conditions": "Triply periodic neutral cell; the initial comparison specifies a conducting (tin-foil) exterior with zero macroscopic surface term and separately fixes the mean-potential gauge. Vacuum-exterior, slab and isolated-boundary results are different problems.",
        "boundary_conditions_ja": "3次元周期・中性セル。最初の比較では外部導体（tin-foil）規約で巨視的表面項をゼロとし、平均ポテンシャルを別途固定します。真空外部・slab・孤立境界の結果とは直接比較しません。",
        "code_modules": [],
        "depth_additional_releases": [
          {
            "case_ids": [
              "ewald-convergence"
            ],
            "edition": "2026-11-22",
            "group": "particle-transport"
          },
          {
            "case_ids": [
              "neutral-slab-yb"
            ],
            "edition": "2026-11-23",
            "group": "slab-ewald"
          }
        ],
        "depth_previous_status": "planned",
        "depth_release": {
          "case_ids": [
            "ewald"
          ],
          "edition": "2026-11-22",
          "group": "particles"
        },
        "depth_scope": {
          "en": "Neutral-cell Ewald sums and an independent theta integral: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs. Ewald: asymmetric-cell energies and forces versus independent theta integration: Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation.",
          "ja": "中性周期セルのEwald和と独立theta積分: 3次元周期Coulomb相互作用の実空間和・逆空間和・自己項を実装し、分割パラメータと打切りを変えて検証します。 Ewald：非対称周期セルのエネルギー・力と独立theta積分: 中性8電荷の全エネルギーと24力成分を、別実装のGaussian/theta積分と比較。分割・実空間・逆空間の打切り、保存則と不変性を分けて測定します。"
        },
        "group": {
          "en": "Particle fields & gravity",
          "id": "long-range",
          "ja": "重力と長距離相互作用"
        },
        "id": "ewald",
        "limitations": {
          "en": "Limits of existing releases: Neutral-cell Ewald sums and an independent theta integral: No charged-cell/background correction, triclinic cell, finite-dielectric surface term, slab correction, stress or material-specific force field. Ewald: asymmetric-cell energies and forces versus independent theta integration: One fixed neutral cubic cell. Upper-limit sensitivity is not a rigorous tail bound for arbitrary configurations. The theta reference is an independently formulated original implementation, not an external package or published numerical table. Charged/triclinic/slab cells, stress and long MD are outside scope. Additional fixed examples: Neutral fixed4charge Cartesian-z slab only. YB is a finite-gap approximation, not exact2P at arbitrary vacuum. Original Yeh full text not inspected.",
          "ja": "既存配布版の制約：中性周期セルのEwald和と独立theta積分: 非中性セル、背景補正、非直交セル、誘電率が有限の表面項、スラブ補正、応力、物質固有の力場は扱いません。 Ewald：非対称周期セルのエネルギー・力と独立theta積分: 固定した中性立方セルだけです。上限感度は厳密な全配置の裾誤差保証ではありません。theta参照は別定式化の自作実装であり、第三者計算パッケージや公表された参照数表ではありません。非中性・非直交・スラブ・応力・長時間MDは対象外です。 今回の追加固定例：中性・固定4電荷・Cartesian z法線のみ。YBは有限ギャップ近似で任意真空の厳密2Pではありません。原著YB本文は未読。"
        },
        "metadata_review": {
          "level": "method-specific source curation plus independently extracted dedicated supplement; fixed inputs, numerical checks and scope verified",
          "on": "2026-11-22",
          "supplemental_review": {
            "level": "Frozen fixed-input source,independent review,actual pytest/main and independently extracted ZIP; see each new release for exact reference independence and failed-attempt history.",
            "on": "2026-11-23"
          }
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Isolated, two-dimensionally periodic or slab systems, or nonneutral cells without an explicit background model.",
              "Treating finite cutoffs as an exact reference without separate real- and reciprocal-space convergence checks."
            ],
            "ja": [
              "孤立・2次元周期・slab、または中和背景を指定していない非中性系。",
              "有限打切りの値を収束済みの厳密値と扱う場合。実空間と逆空間の誤差を別々に調べる必要があります。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Specified here as a pre-implementation comparison convention, not an executed setup.",
                "ja": "ここでは実装前の比較仕様として記載し、計算済みの条件とは区別します。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "Specified here as a pre-implementation comparison convention, not an executed setup.",
                "ja": "ここでは実装前の比較仕様として記載し、計算済みの条件とは区別します。"
              },
              "state": "specified"
            },
            "limitations": {
              "reason": {
                "en": "Source curation is separate from completion of implementation and numerical validation.",
                "ja": "文献整理と専用実装・数値検証の完了を区別します。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Specified here as a pre-implementation comparison convention, not an executed setup.",
                "ja": "ここでは実装前の比較仕様として記載し、計算済みの条件とは区別します。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Coulomb energy and forces for neutral point charges and periodic images, distinct from isolated gravity or an electron-density Hartree field.",
            "ja": "周期像を含む中性点電荷のCoulombエネルギーと力。孤立重力や電子密度のHartree場とは区別します。"
          },
          "use_when": {
            "en": [
              "A periodically replicated Coulomb problem with explicitly stated boundary conventions.",
              "A small neutral reference for same-convention PME/SPME energy and force comparisons."
            ],
            "ja": [
              "周期像を含むCoulombエネルギーと力を、明示した境界規約で評価したい場合。",
              "小さな中性系で、PME/SPMEと比較する打切り収束済みの基準を用意する場合。"
            ]
          },
          "variant": {
            "en": "The released example is direct Ewald summation for neutral 3D point charges in a cubic cell with tin-foil boundaries. It includes real/reciprocal/self terms and checks cutoffs, splitting, energy-difference forces and an independent theta integral.",
            "ja": "公開例は中性3D点電荷・立方体・tin-foil境界の直接Ewald和です。実空間・逆空間・自己項を含み、打切り・分割パラメータ、エネルギー有限差分の力と独立theta積分を検査しています。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "fixed-input-results",
                "label": "Fixed-input measured checks / 固定入力の実測判定",
                "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/result.json"
              },
              {
                "kind": "independent-extraction-receipt",
                "label": "Independent ZIP-extraction receipt / ZIP独立展開の記録",
                "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/verification.json"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "No charged-cell/background correction, triclinic cell, finite-dielectric surface term, slab correction, stress or material-specific force field.",
                "One fixed neutral cubic cell. Upper-limit sensitivity is not a rigorous tail bound for arbitrary configurations. The theta reference is an independently formulated original implementation, not an external package or published numerical table. Charged/triclinic/slab cells, stress and long MD are outside scope."
              ],
              "ja": [
                "非中性セル、背景補正、非直交セル、誘電率が有限の表面項、スラブ補正、応力、物質固有の力場は扱いません。",
                "固定した中性立方セルだけです。上限感度は厳密な全配置の裾誤差保証ではありません。theta参照は別定式化の自作実装であり、第三者計算パッケージや公表された参照数表ではありません。非中性・非直交・スラブ・応力・長時間MDは対象外です。"
              ]
            },
            "summary": {
              "en": "In addition to original-source and variant curation, independently extracted the new dedicated supplement ZIP and actually ran its fixed inputs and numerical checks. Dedicated examples and receipts state the adopted variant and scope.",
              "ja": "原典・採用形の整理に加え、新しい専用補助配布版をZIP独立展開し、固定入力と数値判定を実行しました。採用変種と確認範囲は下の専用例・検証記録で確認できます。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "Ewald summation",
          "ja": "Ewald法"
        },
        "next_deliverable": {
          "en": "Preserve the published fixed-input scope; validate conditions, references and criteria separately for extensions.",
          "ja": "公開した固定入力の範囲を維持し、拡張時は条件・参照・公差を別に検証する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/ewald/#model",
          "ja": "/numerical-methods-atlas/ja/read/ewald/#model"
        },
        "references": [
          {
            "bibliography_id": "ewald1921",
            "kind": "primary-research",
            "label": "Ewald, P. P. (1921). Die Berechnung optischer und elektrostatischer Gitterpotentiale.",
            "role": "original-method",
            "scope": "Bibliographic origin of the real/reciprocal decomposition; the complete 1921 derivation was not audited.",
            "supports": {
              "en": "Bibliographic origin of the real/reciprocal decomposition; the complete 1921 derivation was not audited.",
              "ja": "実空間・逆空間へ分解する原法の書誌。1921年原文の全導出は今回監査していません。"
            },
            "url": "https://doi.org/10.1002/andp.19213690304",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "metadata",
              "locator": "Publisher record: author, title, year, volume 369, pp. 253–287",
              "url": "https://onlinelibrary.wiley.com/doi/10.1002/andp.19213690304"
            }
          },
          {
            "bibliography_id": "essmann1995spme",
            "kind": "primary-research",
            "label": "Essmann, U.; Perera, L.; Berkowitz, M. L.; Darden, T.; Lee, H.; Pedersen, L. G. (1995). A smooth particle mesh Ewald method.",
            "role": "formulation",
            "scope": "Full-text formulation used here to check neutrality, self corrections and surface conventions.",
            "supports": {
              "en": "Full-text formulation used here to check neutrality, self corrections and surface conventions.",
              "ja": "今回の比較仕様に必要な中性条件、自己補正と表面項を本文で確認した定式化です。"
            },
            "url": "https://doi.org/10.1063/1.470117",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "full-text",
              "locator": "Sections II–IV, Eqs. (2.1)–(2.5), (4.1)–(4.8), and Appendix A surface-term discussion",
              "url": "https://biomolmd.org/mw/images/e/e0/Spme.pdf"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Existing releases: Neutral-cell Ewald sums and an independent theta integral: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs. Ewald: asymmetric-cell energies and forces versus independent theta integration: Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation. Additional fixed examples: Neutral rectangular slab: genuine2P reference and YB. See each release for assumptions and checked scope.",
          "ja": "既存配布版：中性周期セルのEwald和と独立theta積分: 3次元周期Coulomb相互作用の実空間和・逆空間和・自己項を実装し、分割パラメータと打切りを変えて検証します。 Ewald：非対称周期セルのエネルギー・力と独立theta積分: 中性8電荷の全エネルギーと24力成分を、別実装のGaussian/theta積分と比較。分割・実空間・逆空間の打切り、保存則と不変性を分けて測定します。 追加固定例：中性長方形スラブ：真2P参照とYB補正。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Neutral fixed4charge Cartesian-z slab only. YB is a finite-gap approximation, not exact2P at arbitrary vacuum. Original Yeh full text not inspected.",
                "ja": "中性・固定4電荷・Cartesian z法線のみ。YBは有限ギャップ近似で任意真空の厳密2Pではありません。原著YB本文は未読。"
              }
            ],
            "release": {
              "case_ids": [
                "neutral-slab-yb"
              ],
              "edition": "2026-11-23",
              "group": "slab-ewald"
            },
            "scope": {
              "en": "Additional fixed examples: Neutral rectangular slab: genuine2P reference and YB. See each release for assumptions and checked scope.",
              "ja": "追加固定例：中性長方形スラブ：真2P参照とYB補正。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
        "units": "Comparison convention: fixed length ℓ₀, charge q₀ and Coulomb prefactor kₑ; energy unit kₑq₀²/ℓ₀ and force unit kₑq₀²/ℓ₀². The splitting coefficient has inverse-length units. Do not mix reduced kₑ=1 and SI conventions or reuse gravitational-PM signs.",
        "units_ja": "比較仕様：長さℓ₀、電荷q₀、Coulomb係数kₑを固定。エネルギー単位はkₑq₀²/ℓ₀、力はkₑq₀²/ℓ₀²、分割係数は長さの逆数です。kₑ=1の無次元化とSIを混ぜず、周期重力PMの符号・規約を流用しません。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/90",
        "record_sha256": "382f98a546415c40d84f88a399e5b11d493ab3dff6630b69f75101f1d9943a44",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/ewald/#model",
      "ja": "/numerical-methods-atlas/ja/read/ewald/#model"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Existing releases: Neutral-cell Ewald sums and an independent theta integral: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs. Ewald: asymmetric-cell energies and forces versus independent theta integration: Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation. Additional fixed examples: Neutral rectangular slab: genuine2P reference and YB. See each release for assumptions and checked scope. Limits of existing releases: Neutral-cell Ewald sums and an independent theta integral: No charged-cell/background correction, triclinic cell, finite-dielectric surface term, slab correction, stress or material-specific force field. Ewald: asymmetric-cell energies and forces versus independent theta integration: One fixed neutral cubic cell. Upper-limit sensitivity is not a rigorous tail bound for arbitrary configurations. The theta reference is an independently formulated original implementation, not an external package or published numerical table. Charged/triclinic/slab cells, stress and long MD are outside scope. Additional fixed examples: Neutral fixed4charge Cartesian-z slab only. YB is a finite-gap approximation, not exact2P at arbitrary vacuum. Original Yeh full text not inspected.",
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
      "title": "Ewald summation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-ewald"
    },
    "coverage": "Resource metadata for method ewald. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_ewald.md",
        "id": {
          "type": "local",
          "value": "nma-method-ewald-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Existing releases: Neutral-cell Ewald sums and an independent theta integral: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs. Ewald: asymmetric-cell energies and forces versus independent theta integration: Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation. Additional fixed examples: Neutral rectangular slab: genuine2P reference and YB. See each release for assumptions and checked scope. Limits of existing releases: Neutral-cell Ewald sums and an independent theta integral: No charged-cell/background correction, triclinic cell, finite-dielectric surface term, slab correction, stress or material-specific force field. Ewald: asymmetric-cell energies and forces versus independent theta integration: One fixed neutral cubic cell. Upper-limit sensitivity is not a rigorous tail bound for arbitrary configurations. The theta reference is an independently formulated original implementation, not an external package or published numerical table. Charged/triclinic/slab cells, stress and long MD are outside scope. Additional fixed examples: Neutral fixed4charge Cartesian-z slab only. YB is a finite-gap approximation, not exact2P at arbitrary vacuum. Original Yeh full text not inspected.",
        "keywords": [
          "method",
          "ewald",
          "Ewald法",
          "Ewald summation",
          "エワルド法",
          "エバルト法",
          "エワルド和",
          "nma-method-ewald"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Ewald summation",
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
  "id": "nma-method-ewald",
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
    "ewald",
    "Ewald法",
    "Ewald summation",
    "エワルド法",
    "エバルト法",
    "エワルド和",
    "nma-method-ewald"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Ewald summation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-ewald",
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

# Ewald summation

Metadata record describing an atlas method resource. Existing releases: Neutral-cell Ewald sums and an independent theta integral: Implement real-space, reciprocal-space and self Ewald terms for neutral 3D periodic Coulomb charges; vary splitting and cutoffs. Ewald: asymmetric-cell energies and forces versus independent theta integration: Compare a neutral eight-charge cell energy and all 24 force components with a separately coded Gaussian/theta integral. Separate splitting and real/reciprocal truncation from invariants and conservation. Additional fixed examples: Neutral rectangular slab: genuine2P reference and YB. See each release for assumptions and checked scope. Limits of existing releases: Neutral-cell Ewald sums and an independent theta integral: No charged-cell/background correction, triclinic cell, finite-dielectric surface term, slab correction, stress or material-specific force field. Ewald: asymmetric-cell energies and forces versus independent theta integration: One fixed neutral cubic cell. Upper-limit sensitivity is not a rigorous tail bound for arbitrary configurations. The theta reference is an independently formulated original implementation, not an external package or published numerical table. Charged/triclinic/slab cells, stress and long MD are outside scope. Additional fixed examples: Neutral fixed4charge Cartesian-z slab only. YB is a finite-gap approximation, not exact2P at arbitrary vacuum. Original Yeh full text not inspected.

## Identity and scope

- Card ID: nma-method-ewald
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/90
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Ewald法

既存配布版：中性周期セルのEwald和と独立theta積分: 3次元周期Coulomb相互作用の実空間和・逆空間和・自己項を実装し、分割パラメータと打切りを変えて検証します。 Ewald：非対称周期セルのエネルギー・力と独立theta積分: 中性8電荷の全エネルギーと24力成分を、別実装のGaussian/theta積分と比較。分割・実空間・逆空間の打切り、保存則と不変性を分けて測定します。 追加固定例：中性長方形スラブ：真2P参照とYB補正。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
