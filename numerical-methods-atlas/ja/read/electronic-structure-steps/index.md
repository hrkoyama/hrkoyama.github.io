# 電子状態：演算子・振幅・軌道を決める式

電子状態：演算子・振幅・軌道を決める式

原子単位系・固定核の電子Hamiltonianを共通の出発点にします。波動関数の近似、自己無撞着の解法、確率評価、核との連成は別の選択です。既存の小さな実装範囲は元章で確認できます。

Hartree–Fock：Coulombと交換を具体化する

閉殻RHFの占有空間軌道φⱼを使います。Jは密度の局所Coulomb作用、Kは試験軌道χに依存する非局所交換作用です。


$$
(J_j\chi)(r)=\left[\int\frac{|\phi_j(r\prime)|^2}{|r-r\prime|}\,dr\prime\right]\chi(r),\qquad (K_j\chi)(r)=\phi_j(r)\int\frac{\phi_j^*(r\prime)\chi(r\prime)}{|r-r\prime|}\,dr\prime.
$$

$$
F=h+\sum_{j\in\mathrm{occ}}(2J_j-K_j),\quad FC=SC\varepsilon,\quad C^\dagger SC=I,\quad P_{\mu\nu}=2\sum_{j\in\mathrm{occ}}C_{\mu j}C_{\nu j}^*.
$$
軌道からPとFを作り直すため非線形です。重なりSと二重占有の係数2を保ちます。開殻の規約、相関の欠落、別のSCF停留解や不安定解を区別します。

DIIS：制約付き最小二乗から外挿係数を解く

保存残差eᵢをEuclidベクトルとしてGram行列Bを作ります。Fock行列の成分を残差として無条件に使うのではなく、非直交基底に整合したFPS−SPF等を選びます。


$$
B_{ij}=e_i^Te_j,\quad \min_{\mathbf1^Tc=1}c^TBc,\qquad \begin{pmatrix}B&\mathbf1\\\mathbf1^T&0\end{pmatrix}\begin{pmatrix}c\\\lambda\end{pmatrix}=\begin{pmatrix}0\\1\end{pmatrix}.
$$

$$
F_{\rm ext}=\sum_i c_iF_i,\qquad \sum_i c_i=1.
$$
外挿Fから再び軌道を解き、真のSCF残差を測ります。履歴が線形従属なら拡大系が特異になり、履歴削減や正則化の規約が必要です。負の係数も許すので、エネルギーの単調減少を保証しません。

擬ポテンシャル：局所項と射影子の作用

有限個の非局所射影子βを持つHermitianな有効演算子を例示します。これは一般の有効原子核モデルの形で、特定元素のデータセットを新たに生成するものではありません。


$$
V_{\rm ps}=V_{\rm loc}(r)+\sum_{a,b}|\beta_a\rangle D_{ab}\langle\beta_b|,\quad D=D^\dagger,\quad (V_{\rm nl}\psi)(r)=\sum_{a,b}\beta_a(r)D_{ab}\int\beta_b^*(r\prime)\psi(r\prime)dr\prime.
$$

$$
\int_0^{r_c}|u_l^{\rm ps}(r)|^2dr=\int_0^{r_c}|u_l^{\rm AE}(r)|^2dr\quad\text{(norm-conserving reference channel)}.
$$

$$
|\psi^{\rm AE}\rangle=\mathcal T|\widetilde\psi\rangle,\quad\mathcal T=I+\sum_a(|\phi_a\rangle-|\widetilde\phi_a\rangle)\langle\widetilde p_a|\quad\text{(PAW reconstruction)}.
$$
uは動径関数rRです。norm-conservingは参照チャネルのノルムと外側の一致等を課し、転用可能性を自動では与えません。ultrasoftやPAWには重なり・augmentation等の別の構成があり、上の単純な局所置換とは区別します。元素・価電子・汎関数・相対論・版を固定して比較します。

CC：指数形だけでなく射影残差を零にする

正規直交なスピン軌道で単一参照Φ₀を使います。占有i,j、仮想a,bの励起演算子をTに集め、相似変換したHamiltonianの励起成分を零にします。


$$
T_1=\sum_{ia}t_i^a a_a^\dagger a_i,\quad T_2=\tfrac14\sum_{ijab}t_{ij}^{ab}a_a^\dagger a_b^\dagger a_j a_i,\quad\overline H=e^{-T}He^T.
$$

$$
E_{\rm CC}=\langle\Phi_0|\overline H|\Phi_0\rangle,\qquad 0=\langle\Phi_\mu|\overline H|\Phi_0\rangle\quad(\mu\text{ in the retained excitation set}).
$$
CCSDはT₁+T₂の非線形残差系を解きます。CCSD(T)の摂動3重補正は別の近似でCCSDTではありません。相似変換は一般にHermitianでなく、打切り射影エネルギーに変分上限を要求できません。強い多参照性や小分母では単一参照の妥当性を再確認します。

CASSCF：配置係数と軌道の両方を停留させる

反Hermitianなκで軌道を回転し、選んだCAS内の配置係数cとともにエネルギーを最小化します。固定軌道でcだけを解くCASCIとの違いです。


$$
|\Psi(c,\kappa)\rangle=\sum_{I\in\mathrm{CAS}}c_I|\Phi_I(C e^\kappa)\rangle,\quad\kappa^\dagger=-\kappa,\qquad E=\frac{\langle\Psi|H|\Psi\rangle}{\langle\Psi|\Psi\rangle}.
$$

$$
H_{\rm CAS}(\kappa)c=Ec,\quad c^\dagger c=1,\qquad \frac{\partial E}{\partial\kappa_{pq}}=0\quad\text{for independent orbital rotations}.
$$
活性空間内等の冗長な軌道回転は除きます。活性電子数・軌道数・状態平均を明示し、異なる核配置で活性軌道の性質を追います。活性空間外の動的相関や大域最小まで自動では得られません。

実時間TDDFT：密度依存Hamiltonianを伝播する

直交実空間表現または直交基底を考えます。密度を軌道から作る時間依存KS系で、陰的中点型Cayley伝播は一つの離散化の例です。


$$
i\dot\phi_i=H_s[n](t)\phi_i,\quad n(r,t)=\sum_i f_i|\phi_i(r,t)|^2,\quad H_{1/2}=H_s[n_{1/2}](t_n+h/2),
$$

$$
(I+\tfrac{ih}2H_{1/2})\phi_i^{n+1}=(I-\tfrac{ih}2H_{1/2})\phi_i^n,\qquad U^\dagger U=I\quad(H_{1/2}=H_{1/2}^\dagger).
$$
中点密度と軌道を整合する反復が必要です。Hermitianな中点を正確に使うと直交性を保ちますが、時間依存外場の下で元エネルギー保存を主張しません。断熱汎関数は記憶効果を近似し、この伝播例をCasida線形応答の全式や物理的電子相関の厳密解とはしません。

QMC：標本化する密度と虚時間射影を分ける

VMCでは|Ψ_T|²を標本化し、局所エネルギーを平均します。対称な提案のMH受理比を書けば、単なるエネルギー積分から実際の遷移へつながります。


$$
\pi(R)\propto|\Psi_T(R)|^2,\quad a(R,R\prime)=\min(1,|\Psi_T(R\prime)/\Psi_T(R)|^2),\quad \widehat E=\frac1N\sum_{s=1}^N\frac{H\Psi_T(R_s)}{\Psi_T(R_s)}.
$$

$$
-\partial_\tau\Psi=(H-E_T)\Psi,\quad\Psi(\tau)=\sum_n c_n e^{-\tau(E_n-E_T)}\Psi_n\quad\text{(imaginary time)}.
$$
虚時間では低エネルギー成分が相対的に残りますが、基底状態との重なりを要します。フェルミオンの符号を正の確率へそのまま移せず、固定節等のバイアスが残ります。MCMC相関、walker数、時間刻み、有限サイズの誤差を統計誤差と分けます。

DMRG：局所固有問題とSVD切捨てを往復する

MPSの他のテンソルを固定し、2サイトの結合係数aを最適化します。左右の環境が正規直交なら局所ノルムは単位行列となり、最小化は有効Hamiltonianの最低固有対です。


$$
c_{n_1\cdots n_L}=A_1^{n_1}\cdots A_L^{n_L},\qquad H_{\rm eff}a=Ea,\quad a^\dagger a=1.
$$

$$
a_{(l,n_i),(n_{i+1},r)}=U\Sigma V^\dagger,\quad a_\chi=\sum_{s=1}^{\chi}\sigma_s u_sv_s^\dagger,\quad\|a-a_\chi\|_F^2=\sum_{s>\chi}\sigma_s^2.
$$
切捨てた2つのテンソルを戻し、位置を動かしてsweepします。SVDの局所誤差は正規直交な環境の下で状態ノルムに対応しますが、基底状態の全エネルギー誤差の厳密上界ではありません。軌道順序・bond dimension・sweep・活性空間依存を別に調べます。

CP型連成：仮想電子運動を変分して得る

係数の規約を曖昧にしないため、直交基底の実軌道行列C、対称な乗数Λを使う有限次元模型を示します。電子運動はTDDFTの物理時間発展ではありません。


$$
L=\sum_I\tfrac{M_I}2|\dot R_I|^2+\tfrac\mu2\operatorname{Tr}(\dot C^T\dot C)-E(C,R)+\tfrac12\operatorname{Tr}[\Lambda(C^TC-I)].
$$

$$
M_I\ddot R_I=-\partial_{R_I}E,\quad\mu\ddot C=-\nabla_C E+C\Lambda,\quad C^TC=I,\quad C^T\dot C+\dot C^TC=0.
$$
μ・刻み・拘束精度・仮想運動エネルギーを点検し、電子をBO面近傍に保てる尺度分離を調べます。有限の移動非直交基底なら重なりと基底微分も要ります。この模型式の追加で一般のKS-CPMDや長時間の断熱分離を実装・検証したとはしません。

既存の解説と実装の範囲

表示した仮定のもとで式を導く解説です。既存の入力・数値コード・公差・保存結果を保持し、今回の追加のための数値追試は行いません。

[電子状態全体の式と条件](/numerical-methods-atlas/ja/read/quantum-chemistry/) · [周期表現とk点](/numerical-methods-atlas/ja/read/periodic-dft/) · [限定した小模型の検証](/numerical-methods-atlas/ja/read/validation-quantum-small/)

## 公開範囲

既存の教育用コードと版を固定した検証記録への案内です。今回の本文・翻訳の追加でコードや過去の測定結果を変更せず、原論文全体の再現を主張しません。

## 文献

- PySCF developers (2026). MCSCF: fixed-orbital CASCI versus orbital-optimized CASSCF. https://pyscf.org/user/mcscf.html
- ITensor developers (2026). DMRG tutorial: local optimization, sweeps and SVD truncation. https://itensor.org/docs.cgi?page=tutorials/DMRG

<!-- method-explanations-markdown -->
## 式の補足と適用条件

### 複素残差でHermitian性を保つGram行列

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#diis)

本文の転置による内積は実残差の表記です。複素軌道の行列残差Eᵢを使い、実係数cでHermitianなFᵢを外挿する場合は、Frobeniusノルムの実二次形式を使います。

$$
B_{ij}=\operatorname{Re}\operatorname{Tr}(E_i^\dagger E_j),\qquad \left\|\sum_i c_iE_i\right\|_F^2=c^TBc,\quad c_i\in\mathbb R,\quad\sum_i c_i=1,\qquad F_{\rm ext}=\sum_i c_iF_i=F_{\rm ext}^\dagger.
$$

これで同じ制約付きGram系を使えます。係数は負になり得るため、凸結合やエネルギー単調減少ではありません。ほぼ線形従属な履歴には選別・正則化等が必要で、その変更も収束保証とは区別します。

### PAWでは変換された計量で直交化する

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#pseudopotentials)

PAWの部分波とprojectorは、各原子の増強領域で双対関係を満たし、真の部分波と滑らかな部分波を領域外で一致させます。原子添字を省略すると、本文の再構成は次の作用素です。

$$
\langle\tilde p_i|\tilde\phi_j\rangle=\delta_{ij},\quad T=I+\sum_i(|\phi_i\rangle-|\tilde\phi_i\rangle)\langle\tilde p_i|,\quad\mathcal S=T^\dagger T,\quad\mathcal H=T^\dagger H T.
$$

$$
\mathcal H|\tilde\psi_n\rangle=\varepsilon_n\mathcal S|\tilde\psi_n\rangle,\qquad\langle\tilde\psi_m|\mathcal S|\tilde\psi_n\rangle=\delta_{mn}.
$$

Tが対象空間で単射なら、この計量は正定値です。これは基底そのものの非直交重なりSとは別の起源で、ノルム保存擬ポテンシャルでも非直交AO基底なら行列Sは単位行列ではありません。有限部分波・projector、凍結内殻、データセットの移植性が近似を制限します。

[C. Rostgaard, The PAW Method (2010)](https://gpaw.readthedocs.io/_downloads/9bddceb4e7b454cb847ab3f4edd12d38/paw_note.pdf) §1.1と§1.6の変換・双対性・一般化固有値問題を確認。

### CCSD(T)の非反復三重励起補正

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#coupled-cluster)

実数の正準HFスピン軌道を使います。S,D,Tをそれぞれ一意な正規直交1・2・3重励起行列式の集合とし、a_sは収束したCCSDのT₁またはT₂振幅を、その行列式へ作用させた係数です。VはMP分割の残余相互作用、V_st=〈Φ_s|V|Φ_t〉です。

$$
W_t=\sum_{u\in D}V_{tu}a_u,\qquad L_t=\sum_{s\in S\cup D}a_sV_{st},\qquad D_t=\varepsilon_i+\varepsilon_j+\varepsilon_k-\varepsilon_a-\varepsilon_b-\varepsilon_c,\quad t=(ijk\to abc).
$$

$$
\tilde t_t=W_t/D_t,\qquad E_{\rm CCSD(T)}=E_{\rm CCSD}+\sum_{t\in T}L_t\tilde t_t.
$$

これは原論文の式(14)を中間量で書いた形です。一意な行列式の和なので、無制限の添字和に現れる階乗を重ねません。CCSD(T)ではこの補正を一度評価し、CCSDTのようにT₃を含む連立振幅方程式を反復しません。小さいD_tや多参照性は摂動近似を損ない、変分上界も保証しません。

[K. Raghavachari et al. (1989), Eq. (14)](https://jupiter.chem.uoa.gr/thanost/papers/papers4/CPL_157%281989%29479.pdf) 式(7),(11),(14)と1重・2重からの三重励起補正の区別を確認。

### 軌道係数を列に並べた回転の規約

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#multireference)

HF節と同じくCの第i列を軌道iのAO展開係数とします。軌道添字に作用する反Hermitian κは右から掛けます。

$$
C\prime=C e^\kappa,\quad\kappa^\dagger=-\kappa,\quad C^\dagger S C=I\quad\Longrightarrow\quad C\prime{}^\dagger S C\prime=e^{-\kappa}e^\kappa=I.
$$

これにより非直交AOでも軌道の直交性を保てます。Cを転置して行に軌道を並べる表記とは積の順序が変わります。CASCIはこの回転を固定し、CASSCFは独立な回転と配置係数の両方を最適化します。

### 架空質量と速い電子モードの制約

[該当する式の節](https://hrkoyama.github.io/numerical-methods-atlas/ja/read/electronic-structure-steps/#car-parrinello-md)

BO面の近くで拘束に接する電子変位δCを取り、正の電子曲率κ_eで線形化します。本文の有限次元Lagrangianの規約では、架空質量μと電子周波数は次の関係です。

$$
\mu\,\delta\ddot C+\kappa_e\delta C=0,\qquad\omega_e=\sqrt{\kappa_e/\mu},\qquad\Omega_{\rm ion}\ll\omega_e.
$$

小さいμはイオンとの時間尺度分離を助けますが、速い電子モードを解像する短い刻みを要します。例えばその調和モードへのleapfrogはhω_e<2が安定条件、hω_e≪1が精度の目安です。曲率・ギャップが閉じる場合や電子初期励起が大きい場合、有限μの軌道をBO面上の運動と同一視できません。

<!-- /method-explanations-markdown -->
