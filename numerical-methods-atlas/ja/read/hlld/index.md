# HLLD：MHD保存則から5波・4中間状態の流束を組み立てる

HLLD：MHD保存則から5波・4中間状態の流束を組み立てる

理想MHDの状態と物理流束から出発し、接触速度、外側の中間状態、Alfvén波の内側状態、最後の流束選択まで順に導きます。退化条件と既存コードのHLLE切り替えも明示します。

式へ進む：[保存変数・物理流束・法線磁場](#mhd-state) · [7特性波と外側速度の評価](#mhd-waves) · [HLLDの5波近似：接触速度と密度を求める](#hlld) · [速い波の内側：接線速度・磁場・エネルギー](#hlld-star) · [Alfvén波の内側：2つの二重星状態](#hlld-double-star) · [跳躍条件から流束を作り、0を挟む状態を選ぶ](#hlld-flux) · [退化・不正な星状態・公開実装の扱い](#hlld-degeneracies) · [HLL・HLLCとの比較と既存MHDコードへ](#existing-reading)

保存変数・物理流束・法線磁場

面の法線をx方向とし、磁気透磁率μ₀=1、理想気体γ>1、ρ>0、p>0を仮定します。Eは単位体積あたりの全エネルギーです。有限体積の更新には一つの界面流束を両側のセルで逆符号に使います。


$$
\partial_tU+\partial_xF(U)=0,\qquad\bar U_i^{n+1}=\bar U_i^n-\frac{\Delta t}{h}(\widehat F_{i+1/2}-\widehat F_{i-1/2}).
$$

$$
\begin{gathered}U=(\rho,\rho u,\rho v,\rho w,E,B_n,B_y,B_z)^T,\quad\boldsymbol v=(u,v,w),\quad\boldsymbol B=(B_n,B_y,B_z),\\E=\frac{p}{\gamma-1}+\tfrac12\rho|\boldsymbol v|^2+\tfrac12|\boldsymbol B|^2,\qquad p_T=p+\tfrac12|\boldsymbol B|^2.\end{gathered}
$$

$$
F(U)=\begin{pmatrix}\rho u\\\rho u^2+p_T-B_n^2\\\rho uv-B_nB_y\\\rho uw-B_nB_z\\(E+p_T)u-B_n(\boldsymbol v\cdot\boldsymbol B)\\0\\uB_y-vB_n\\uB_z-wB_n\end{pmatrix}.
$$
8成分の順序は公開hlld.pyに合わせています。1次元の∇·B=0により法線磁場B_nは共通の一定値で、対応する流束成分は0です。この制約のもとで物理的な波は7本です。多次元での磁場発散制御は別の離散化であり、HLLD流束だけでは完成しません。

7特性波と外側速度の評価

aは音速、c_fとc_sは速い・遅い磁気音波速度、c_aは法線方向のAlfvén速度です。±は順にfとsに対応します。左右それぞれの状態で評価します。固有値は退化して一致する場合があります。


$$
\begin{gathered}a^2=\gamma p/\rho,\quad b^2=|\boldsymbol B|^2/\rho,\quad b_n^2=B_n^2/\rho,\\c_{f,s}^{\,2}=\tfrac12\left[a^2+b^2\pm\sqrt{(a^2+b^2)^2-4a^2b_n^2}\right],\quad c_a=|B_n|/\sqrt\rho,\\\lambda=(u-c_f,u-c_a,u-c_s,u,u+c_s,u+c_a,u+c_f).\end{gathered}
$$
HLLDの5波近似：接触速度と密度を求める

HLLは外側2波の間を一つの状態にします。HLLDは法線速度uと全圧p_Tを内部で共通と仮定し、速い波2本・Alfvén波2本・接触波1本の間に4中間状態を置きます。遅い磁気音波2本は独立には戻しません。下の厳密な不等号は非退化な場合で、退化時には等号となります。


$$
\begin{gathered}S_L\lt S_L^*\lt S_M\lt S_R^*\lt S_R,\\U_L\ \big|_{S_L}\ U_L^*\ \big|_{S_L^*}\ U_L^{**}\ \big|_{S_M}\ U_R^{**}\ \big|_{S_R^*}\ U_R^*\ \big|_{S_R}\ U_R,\\u_K^*=u_K^{**}=S_M,\quad p_{T,K}^*=p_{T,K}^{**}=p_T^*,\quad K=L,R.\end{gathered}
$$
各波では保存則の跳躍条件を使います。以下でF*は跳躍条件で決める流束であり、中間状態の熱力学的圧力を再計算してF(U*)へ代入したものと同一視しません。


$$
S\,(U^{\rm right}-U^{\rm left})=F^{\rm right}-F^{\rm left}.
$$
公開版と同じDavis型の外側速度を選びます。左右の法線運動量の跳躍条件で、共通p_T*を等置してS_Mを解くと次式です。KはLまたはRを表します。


$$
\begin{gathered}S_L=\min(u_L-c_{f,L},u_R-c_{f,R}),\quad S_R=\max(u_L+c_{f,L},u_R+c_{f,R}),\\d_K=S_K-u_K,\qquad S_M=\frac{\rho_Rd_Ru_R-\rho_Ld_Lu_L+p_{T,L}-p_{T,R}}{\rho_Rd_R-\rho_Ld_L}.\end{gathered}
$$
同じ運動量条件で全圧を、質量の跳躍条件で密度を求めます。公開版は左右から得た全圧の算術平均を使い、厳密算術での同じ値を丸め誤差の下でまとめています。


$$
p_T^*=p_{T,K}+\rho_Kd_K(S_M-u_K),\qquad\rho_K^*=\rho_K\frac{d_K}{S_K-S_M}.
$$
速い波の内側：接線速度・磁場・エネルギー

接線成分をv_t=(v,w)、B_t=(B_y,B_z)とします。運動量と誘導方程式の接線成分は次の連立式です。法線の更新だけで止めず、この結合を解くことがMHDで必要になります。


$$
\begin{gathered}\rho_K^*(S_K-S_M)\boldsymbol v_{t,K}^*+B_n\boldsymbol B_{t,K}^*=\rho_Kd_K\boldsymbol v_{t,K}+B_n\boldsymbol B_{t,K},\\(S_K-S_M)\boldsymbol B_{t,K}^*+B_n\boldsymbol v_{t,K}^*=d_K\boldsymbol B_{t,K}+B_n\boldsymbol v_{t,K}.\end{gathered}
$$
ρ_K*(S_K−S_M)=ρ_Kd_Kを代入してこの2×2の結合を消去すると、共通分母D_Kを持つ接線成分が得られます。D_K=0の式にそのまま割り算はできません。


$$
\begin{gathered}D_K=\rho_Kd_K(S_K-S_M)-B_n^2,\\\boldsymbol v_{t,K}^*=\boldsymbol v_{t,K}-\frac{B_n\boldsymbol B_{t,K}(S_M-u_K)}{D_K},\\\boldsymbol B_{t,K}^*=\boldsymbol B_{t,K}\frac{\rho_Kd_K^2-B_n^2}{D_K}.\end{gathered}
$$
エネルギーの跳躍条件を解くと、全圧による仕事と磁場との内積の差を含むE_K*になります。v_K*=(S_M,v_t,K*)、B_K*=(B_n,B_t,K*)です。


$$
E_K^*=\frac{d_KE_K-p_{T,K}u_K+p_T^*S_M+B_n(\boldsymbol v_K\cdot\boldsymbol B_K-\boldsymbol v_K^*\cdot\boldsymbol B_K^*)}{S_K-S_M}.
$$
Alfvén波の内側：2つの二重星状態

B_n≠0、ρ_K*>0の場合を考えます。Alfvén波を挟んで密度と法線速度は変わりません。接触波を挟んで接線速度・接線磁場を共通にすると、左右で異なる密度を残しながら二重星状態を求められます。


$$
q_K=\sqrt{\rho_K^*},\quad\sigma=\operatorname{sgn}(B_n),\quad S_L^*=S_M-\frac{|B_n|}{q_L},\quad S_R^*=S_M+\frac{|B_n|}{q_R},\quad\rho_K^{**}=\rho_K^*.
$$
Alfvén速度を接線運動量・誘導の跳躍条件へ代入すると、次の2本の関係が残ります。これを連立してv_t**とB_t**を消去すれば、平方根密度による重みと磁場の符号が現れる理由を追えます。


$$
\begin{gathered}\boldsymbol v_t^{**}-\boldsymbol v_{t,L}^*=\frac{\sigma}{q_L}(\boldsymbol B_t^{**}-\boldsymbol B_{t,L}^*),\\\boldsymbol v_t^{**}-\boldsymbol v_{t,R}^*=\frac{\sigma}{q_R}(\boldsymbol B_{t,R}^*-\boldsymbol B_t^{**}).\end{gathered}
$$

$$
\begin{gathered}\boldsymbol v_t^{**}=\frac{q_L\boldsymbol v_{t,L}^*+q_R\boldsymbol v_{t,R}^*+\sigma(\boldsymbol B_{t,R}^*-\boldsymbol B_{t,L}^*)}{q_L+q_R},\\\boldsymbol B_t^{**}=\frac{q_L\boldsymbol B_{t,R}^*+q_R\boldsymbol B_{t,L}^*+\sigma q_Lq_R(\boldsymbol v_{t,R}^*-\boldsymbol v_{t,L}^*)}{q_L+q_R}.\end{gathered}
$$
エネルギーは左右のAlfvén波の跳躍条件から、符号が逆の補正になります。v**=(S_M,v_t**)、B**=(B_n,B_t**)とします。


$$
\begin{gathered}E_L^{**}=E_L^*-\sigma q_L(\boldsymbol v_L^*\cdot\boldsymbol B_L^*-\boldsymbol v^{**}\cdot\boldsymbol B^{**}),\\E_R^{**}=E_R^*+\sigma q_R(\boldsymbol v_R^*\cdot\boldsymbol B_R^*-\boldsymbol v^{**}\cdot\boldsymbol B^{**}).\end{gathered}
$$
ここまでで4つの中間保存状態がそろいます。以下は接線の2成分をまとめて書いた8成分ベクトルです。


$$
U_K^*=(\rho_K^*,\rho_K^*S_M,\rho_K^*\boldsymbol v_{t,K}^*,E_K^*,B_n,\boldsymbol B_{t,K}^*)^T,\quad U_K^{**}=(\rho_K^*,\rho_K^*S_M,\rho_K^*\boldsymbol v_t^{**},E_K^{**},B_n,\boldsymbol B_t^{**})^T.
$$
跳躍条件から流束を作り、0を挟む状態を選ぶ

外側から順に流束を組み立てます。二重星の補正に掛けるのはAlfvén波速S_K*です。最後にx/t=0がどの区間に入るかで、界面の数値流束を選びます。


$$
F_K^*=F_K+S_K(U_K^*-U_K),\qquad F_K^{**}=F_K^*+S_K^*(U_K^{**}-U_K^*).
$$

$$
\widehat F_{\rm HLLD}=\begin{cases}F_L,&0\le S_L,\\F_L^*,&S_L\lt 0\le S_L^*,\\F_L^{**},&S_L^*\lt 0\le S_M,\\F_R^{**},&S_M\lt 0\lt S_R^*,\\F_R^*,&S_R^*\le0\lt S_R,\\F_R,&S_R\le0.\end{cases}
$$
この選択と同じ数値流束を隣り合うセルへ逆符号で入れることが有限体積の保存性につながります。再構成、時間積分、境界条件、CFL制限、CT/GLMとの結合は更新全体の別の条件です。

退化・不正な星状態・公開実装の扱い

B_n=0ではAlfvén波がS_Mへ重なり、4中間状態を相異なるまま要求できません。公開版は十分小さいB_nでU_K**をU_K*へ戻し、単一星側の枝へ退化させます。小さいD_Kでは接線速度・磁場を元のK側の値に保ちます。これは実装上の分岐であり、任意の退化に対する数学的極限の証明ではありません。

版を固定した公開hlld.pyでは、順に次の判定式が使われています。ここに表示したのは既存の無次元コードの規約で、新しい推奨公差や変更ではありません。


$$
|D_K|\lt 10^{-10}\max(|p_T^*|,10^{-30}),\qquad B_n^2\lt 10^{-20}\max(|p_T^*|,10^{-30}).
$$
中間状態の密度、内部エネルギー、流束の有限性も確認します。流束が非有限、または4つの中間状態のいずれかが非物理的で、外側波が0を挟む場合、公開版はその面の流束を既存のHLLE枝へ切り替えます。hlle_fallback_facesとdegenerate_facesを別々に数えます。


$$
\mathcal E(U)=E-\frac{|\rho\boldsymbol v|^2}{2\rho}-\tfrac12|\boldsymbol B|^2,\qquad \rho>0,\quad\mathcal E(U)>0.
$$
以上の局所的な切り替えだけで、任意の再構成・時間積分・格子における正値性やエントロピー安定性を主張しません。HLLDが遅い磁気音波まで独立に解像する、あるいは磁場発散を自動的に消す、という説明にもしません。

HLL・HLLCとの比較と既存MHDコードへ

HLLCがEuler系の接触波を戻す構成との対応は、Riemann流束の章へ進めます。MHDのモデル、境界、既存の測定・検証範囲は元のMHD解説を参照します。ここでの導出と過去の実行記録を分けて読みます。

[HLL・HLLE・HLLC・Roeの式](/numerical-methods-atlas/ja/read/riemann-fluxes/#hllc) · [MHDの既存解説・検証記録](/numerical-methods-atlas/ja/read/mhd/) · [再構成・DGとの接続](/numerical-methods-atlas/ja/read/dg-muscl-weno/#numerical-flux) · [版を固定したhlld.py](/code/numerical-methods-atlas/2026-11-21/numart/hlld.py)

## 公開範囲

式の導出と検索・関連解説への導線を追加しました。既存の数値コード・入力・公差・配布版・保存結果を保持し、新しいソルバー実行や数値追試は行っていません。本文の代数的な例を測定結果とは扱いません。

## 文献

- T. Miyoshi and K. Kusano (2005). A multi-state HLL approximate Riemann solver for ideal magnetohydrodynamics. https://doi.org/10.1016/j.jcp.2005.02.017
- T. Miyoshi, T. Minoshima and Y. Matsumoto (2026). CANS+ 1.4: approximate Riemann solvers for MHD, HLLD section. https://www.astro.phys.s.chiba-u.ac.jp/cans/doc/riemann.html
