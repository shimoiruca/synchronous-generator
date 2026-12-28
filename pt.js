// ポンプ水車(揚水発電)のページ。可逆式のフランシス形ポンプ水車1台を3Dで見せ、発電・揚水・揚水の起動・調相運転を切り替える
// 寸法と数値は、考え方を示すための例(落差・揚程400 m級、定格500 min⁻¹)
{const MD=[
{n:'発電',t:'上の池の水を落として、ポンプ水車を<strong>水車</strong>として回します。水はうず巻きケーシングから入り、ランナの中を外から内へ流れて、吸出し管から下の池へ出ます。発電電動機は<strong>発電機</strong>として電気を送ります。',dir:1,gv:.8,iv:1,lv:1,P:'+300 MW(送電)',F:'上の池 → 下の池'},
{n:'揚水',t:'系統の電気で発電電動機を<strong>電動機</strong>として回し、ポンプ水車を<strong>ポンプ</strong>として逆向きに回します。水は吸出し管から吸い込まれ、ランナの中を内から外へ押し出されて、うず巻きケーシングから水圧管を上り、上の池へ戻ります。',dir:-1,gv:.7,iv:1,lv:1,P:'−320 MW(受電)',F:'下の池 → 上の池'},
{n:'揚水の起動',t:'',dir:-1,seq:1},
{n:'調相運転',t:'入口弁とガイドベーンを閉じ、圧縮空気でランナ室の水を押し下げて、ランナを<strong>空気の中</strong>で回します。水をかき回す損失が小さくなり、発電電動機は系統につながったまま、無効電力だけを出し入れします。',dir:1,gv:0,iv:0,lv:0,P:'−数 MW(損失分を受電)、無効電力を調整',F:'なし(空気の中で回る)'}];
// 揚水の起動の段階 [始まり, 名前, 説明]
const SQ=[[0,'全閉を確かめる','入口弁とガイドベーンが全閉で、ランナは止まっています。ランナ室は水で満たされています。'],
[.1,'水面を押し下げる','ランナ室に圧縮空気を送り、水面をランナより下へ押し下げます。水の中で回すと、起動に大きな力が要るからです。'],
[.25,'揚水の向きに加速する','起動装置(サイリスタ始動装置など)で、発電電動機を電動機として、揚水の向きへ定格の回転まで加速します。ランナは空気の中で回ります。'],
[.55,'系統に並列する','回転が同期速度にそろったら、遮断器を入れて系統につなぎます。ここから系統の電気で回ります。'],
[.62,'空気を抜いて水を満たす','空気を抜くと、水がランナ室に戻ります。ランナが水を押し始め、締め切りの揚程(呼び水)ができます。'],
[.78,'入口弁とガイドベーンを開く','入口弁を開き、ガイドベーンを開いていくと、水が上の池へ送られ始めます。'],
[.9,'揚水','揚水運転になりました。入力は揚程と回転速度でほぼ決まります。']];
let md=0,k=null,tq=0,spd=1,lev=1,gvo=.8,ivo=1;
$('pt-in').innerHTML=`<h1>ポンプ水車と揚水発電</h1><p>揚水発電所では、1台の機械が、昼は水車と発電機として電気を作り、夜や電気の余るときはポンプと電動機として水を上の池へくみ上げます。可逆式のフランシス形<b>ポンプ水車</b>と<b>発電電動機</b>を、運転のしかたを切り替えて見ます。</p><div id="pt-md" class="exm" role="group" aria-label="運転">${MD.map((m,i)=>`<button data-m="${i}">${m.n}</button>`).join('')}</div>
<div class="v3"><div><div id="pt-st" class="exs"><svg id="pt-ln" aria-hidden="true"></svg><p id="pt-no" hidden style="padding:20px;color:#fff">このブラウザでは3D表示(WebGL)を使えません。説明と図は見られます。</p></div><div id="pt-vw" class="exv" role="group" aria-label="視点"></div></div>
<div><div id="pt-say" class="exd"></div><ol id="pt-sq" class="pt-sq" hidden>${SQ.map(s=>`<li>${s[1]}</li>`).join('')}</ol><p class="note">回転の向きは、上から見た向きです。黄色の粒は空気、水色の粒は水です。空気の流れは「空気の設備」の視点がよく見えます。数値は例です。</p></div></div><div id="pt-r" class="read"></div>
<div id="pt-pa"><h2>揚水発電のしくみ</h2><p>高さの違う2つの池(上部調整池と下部調整池)を水路でつなぎ、間の発電所に機械を置きます。電気が余るときに水をくみ上げておき、足りないときに落として発電します。大きな量の電気を、水の位置のエネルギーとしてためておく<b>蓄電池</b>のような働きをします。</p><div><svg id="pt-gs" role="img" aria-label="上部調整池、発電所、下部調整池のつながり"></svg></div>
<h3>1日の使い方の例</h3><div><svg id="pt-gd" role="img" aria-label="1日の発電と揚水の時間の例"></svg></div><div class="leg"><span><i style="border-color:var(--red)"></i>発電(送電)</span><span><i style="border-color:#2f8fd8"></i>揚水(受電)</span></div><p>以前は、夜間の余った電気でくみ上げ、昼のピークに発電する使い方が中心でした。いまは太陽光の発電が多い昼にくみ上げ、夕方に発電する日も増えています。急な需要の変化や、発電所の事故のときにも、数分で出力を出せる予備の電源になります。</p>
<table><tbody><tr><th>純揚水式</th><td>上の池に川からの水がほとんど入らない。くみ上げた水だけで発電する</td></tr><tr><th>混合揚水式</th><td>上の池に川の水も入る。くみ上げた水と自然の水の両方で発電する</td></tr></tbody></table></div>
<div id="pt-pb"><h2>ポンプ水車のランナの形</h2><p>ポンプ水車のランナは、水車としてもポンプとしても使う形です。ポンプとして高い揚程を出すには、ランナの外周の速さが必要です。そのため、同じ落差の水車のランナより<b>直径が大きく</b>、羽根は<b>枚数が少なく、長く、ゆるやかに曲がって</b>います。</p><div class="scroll"><table><thead><tr><th></th><th>フランシス水車</th><th>ポンプ水車</th></tr></thead><tbody><tr><th>直径</th><td>入口と出口の直径の差が小さめ</td><td>入口(ポンプでは出口)の直径が大きい</td></tr><tr><th>羽根</th><td>枚数が多い</td><td>枚数が少なく(7〜10枚程度)、長い</td></tr><tr><th>回転の向き</th><td>一方向</td><td>発電と揚水で逆になる</td></tr><tr><th>効率の重み</th><td>水車として最高にする</td><td>ポンプの性能を優先し、水車の効率をやや譲る</td></tr></tbody></table></div>
<h3>形を並べて比べる</h3><div><svg id="pt-rc" role="img" aria-label="フランシス水車とポンプ水車のランナの断面と、上から見た羽根"></svg></div><p class="note">同じ流量と落差を想定した模式です。上は軸を通る断面(右半分)、下は上から見た羽根です。</p><h3>ポンプとして見ると</h3><p>揚水では、水はランナの内側から入り、羽根に押されて外へ出ます。回転で生まれる遠心力と、羽根が水を押す力で、水の圧力を上げます。ポンプの揚程は、回転速度の2乗にほぼ比例します。</p>
<h3>揚程と落差の違い</h3><p>くみ上げるときは、水路の損失の分だけ多く持ち上げる必要があります。発電するときは、水路の損失の分だけ使える落差が減ります。このため、同じ池の間でも、ポンプの<b>揚程</b>は水車の<b>有効落差</b>より大きくなります。</p></div>
<div id="pt-pc"><h2>運転モードと切り替え</h2><div class="scroll"><table><thead><tr><th>モード</th><th>回転の向き</th><th>水の流れ</th><th>電気</th></tr></thead><tbody><tr><th>発電</th><td>水車の向き</td><td>上の池から下の池へ</td><td>発電機として送る</td></tr><tr><th>揚水</th><td>逆向き</td><td>下の池から上の池へ</td><td>電動機として受ける</td></tr><tr><th>調相運転</th><td>どちらかの向き</td><td>なし。ランナ室の水を空気で押し下げる</td><td>無効電力を調整する。損失分だけ有効電力を受ける</td></tr><tr><th>揚水の起動</th><td>逆向きへ加速</td><td>はじめは空気の中、並列してから水を満たす</td><td>起動装置で加速し、同期してから並列</td></tr></tbody></table></div>
<h3>揚水の起動の手順</h3><ol class="gd-ol">${SQ.map(s=>`<li><b>${s[1]}</b> ${s[2]}</li>`).join('')}</ol><p>3Dの「揚水の起動」のボタンで、この手順を順に動かして見られます。</p>
<h3>水を押し下げる理由</h3><p>水の中でランナを回すと、ポンプとして水を押すので、大きな力が要ります。起動のときや調相運転のときは、入口弁とガイドベーンを閉じ、ランナ室に圧縮空気を入れて水面をランナより下げ、空気の中で回します。こうすると、回すのに要る力と損失がずっと小さくなります。</p>
<h3>水面押し下げに使う設備</h3><div class="scroll"><table><thead><tr><th>設備</th><th>働き</th></tr></thead><tbody>
<tr><th>空気圧縮機</th><td>高い圧力の空気を作り、圧縮空気槽にためる。押し下げに必要な量を短い時間で送れるよう、前もってためておく</td></tr>
<tr><th>圧縮空気槽</th><td>押し下げ用の空気をためるタンク。ランナ室の水面を押し下げるには、ランナ室と吸出し管の上部を満たすだけの空気が一度に要る</td></tr>
<tr><th>給気弁</th><td>圧縮空気槽からランナ室へ空気を送る弁。上カバーなどからランナ室へ入れる。押し下げた後も、漏れたり水に溶けたりして減る分を補給する</td></tr>
<tr><th>排気弁</th><td>ランナ室の空気を大気へ逃がす弁。揚水を始めるときや、調相運転から戻るときに開け、水をランナ室に戻す</td></tr>
<tr><th>水位検出器と押し下げの制御装置</th><td>ランナ室や吸出し管の水位を測り、決めた高さに保つように給気弁を開け閉めする</td></tr>
<tr><th>ランナシールの冷却水</th><td>空気の中で回すと、ランナと上カバーのすき間(シール)を冷やしていた漏れ水がなくなる。別に冷却水を流して、焼き付きを防ぐ</td></tr>
<tr><th>入口弁とガイドベーンの締め切り</th><td>水が入り込まないように、全閉で閉め切る。ガイドベーンの漏れ水は、押し下げた水面を押し上げる原因になる</td></tr></tbody></table></div>
<h3>空気の流れ(3Dの黄色の粒)</h3><ol class="gd-ol"><li><b>押し下げ</b> 圧縮空気槽 → 給気弁 → ランナ室。水面が吸出し管の中まで下がる。</li><li><b>加速と並列</b> 空気の中でランナが回る。減った分だけ、給気弁から少しずつ補給する。</li><li><b>水を戻す</b> 排気弁を開け、ランナ室の空気を大気へ出す。水がランナ室に戻り、ポンプとして水を押し始める。</li></ol>
<p class="note">空気は水に溶けたり、水と混ざって吸出し管から流れ出たりして減っていきます。そのため調相運転のあいだは補給を続け、そのぶん空気圧縮機の電力も要ります。空気槽の大きさや圧力、弁の配置は発電所ごとに違います。</p>
<h3>モードの切り替えで気をつけること</h3><table><tbody><tr><th>回転の向き</th><td>発電と揚水で逆なので、いったん止めてから、反対の向きに起動する。相の並びも入れ替える(相反転断路器)</td></tr><tr><th>水撃</th><td>揚水中に電気が止まると、ポンプが急に止まり、水が逆に流れようとする。ガイドベーンの閉じ方で水圧の上昇を抑える</td></tr><tr><th>空気の量</th><td>押し下げた水面を保つため、漏れた分の空気を足し続ける</td></tr></tbody></table></div>
<div id="pt-pd"><h2>起動のしかた</h2><p>揚水では、発電電動機を電動機として、止まった状態から同期速度まで加速しなければなりません。代表的な方法を比べます。</p><div class="scroll"><table><thead><tr><th>方法</th><th>しくみ</th><th>特徴</th></tr></thead><tbody>
<tr><th>サイリスタ始動(静止形周波数変換装置)</th><td>サイリスタの変換装置で、0 Hzから少しずつ周波数を上げた電気を送り、同期電動機として加速する</td><td>系統への影響が小さく、何台かで1組を使い回せる。いまの主流</td></tr>
<tr><th>同期始動</th><td>止まっている別の発電機を起動用に回し、2台を電気的につないだまま一緒に加速する</td><td>変換装置がいらない。起動用の発電機と水が要る</td></tr>
<tr><th>制動巻線始動(非同期始動)</th><td>回転子の制動巻線を使い、誘導電動機として系統から直接加速する</td><td>設備は簡単だが、起動の電流が大きく、系統の電圧が下がる</td></tr>
<tr><th>直結の起動用電動機</th><td>主軸に小さな誘導電動機をつなぎ、それで加速する</td><td>機械が大きく、長くなる</td></tr>
<tr><th>直結の起動用水車</th><td>主軸に小さな水車をつなぎ、水の力で加速する</td><td>機械が大きく、複雑になる</td></tr></tbody></table></div>
<p>どの方法でも、加速するあいだはランナ室の水を押し下げて、空気の中で回します。サイリスタ始動と同期始動を組み合わせ、変換装置が使えないときに備える発電所もあります。</p></div>
<div id="pt-pe"><h2>可変速揚水: 揚水の入力を調整する</h2><p>回転速度が一定の揚水機では、揚水の入力は揚程と回転速度でほぼ決まり、ガイドベーンを絞っても効率が下がるだけで、入力はあまり変わりません。<b>可変速揚水</b>では、回転速度を数%変えて、揚水中も入力を調整できます。夜や昼の揚水中にも周波数の調整に加われ、風力や太陽光の出力の変動を吸収しやすくなります。</p>
<div class="ctl"><label for="pt-n">回転速度 <output id="pt-n-v"></output><input type="range" id="pt-n" min="94" max="106" step="1" value="100"></label></div><div><svg id="pt-gq" role="img" aria-label="回転速度ごとのポンプの揚程曲線と、水路の抵抗曲線"></svg></div><div class="leg"><span><i style="border-color:#2f8fd8"></i>いまの回転速度のポンプの曲線</span><span><i style="border-color:var(--sub)"></i>定格の回転速度</span><span><i style="border-color:var(--ink);border-style:dashed"></i>必要な揚程(池の高さの差+水路の損失)</span></div><p class="say" id="pt-sq2"></p>
<h3>回転子に交流を流すしくみ(二次励磁)</h3><p>発電電動機の回転子に三相の巻線を巻き、周波数変換器から低い周波数の交流を流します。回転子の上に回る磁界ができ、回転子の速さに足し引きされて、固定子から見た磁界は系統の周波数にそろいます。回転子の速さが変わっても、系統と同期したまま運転できます。</p><div class="key">$$f_1=f_{\\rm r}+f_2$$</div><p class="note">$f_1$ は系統の周波数、$f_{\\rm r}$ は回転子の回転を周波数に直した値、$f_2$ は回転子に流す交流の周波数(速度が同期速度より遅いときは正、速いときは負)です。</p>
<table><tbody><tr><th>揚水中の入力調整</th><td>回転速度を変えて入力を変えられる</td></tr><tr><th>発電中</th><td>部分負荷で回転速度を最適にでき、効率が上がる</td></tr><tr><th>速い制御</th><td>回転部の慣性を使い、電力をすばやく出し入れできる。系統の安定にも役立つ</td></tr><tr><th>日本での歩み</th><td>二次励磁方式の可変速揚水は日本で生まれ、大河内発電所(関西電力)の400 MW機などが運転している</td></tr></tbody></table>
<p class="note">ポンプの曲線と水路の曲線は、定格点を1とした模式です。実際の入力の調整幅は、キャビテーションや振動の制限でも決まります。</p></div>
<div id="pt-pf"><h2>計算してみる</h2><p class="key">$$P_{\\rm g}=9.8\\,QH\\,\\eta_{\\rm t}\\eta_{\\rm g}\\ \\ \\text{[kW]}\\qquad P_{\\rm p}=\\frac{9.8\\,Q_{\\rm p}H_{\\rm p}}{\\eta_{\\rm p}\\eta_{\\rm m}}\\ \\ \\text{[kW]}$$</p><p class="note">$Q$ は流量[m³/s]、$H$ は有効落差[m]、$H_{\\rm p}$ は全揚程[m]、$\\eta_{\\rm t},\\eta_{\\rm g}$ は水車と発電機の効率、$\\eta_{\\rm p},\\eta_{\\rm m}$ はポンプと電動機の効率です。</p>
<details><summary>問1 揚水に要る電力</summary><p>全揚程400 m、揚水量60 m³/s、ポンプ効率0.88、電動機効率0.98のとき、揚水に要る電力はおよそ何MWですか。</p><p><b>答え 約273 MW</b> $\\frac{9.8\\times60\\times400}{0.88\\times0.98}\\fallingdotseq2.73\\times10^5$ kW。</p></details>
<details><summary>問2 発電の出力</summary><p>有効落差380 m、流量70 m³/s、水車効率0.90、発電機効率0.98のとき、発電の出力はおよそ何MWですか。</p><p><b>答え 約230 MW</b> $9.8\\times70\\times380\\times0.90\\times0.98\\fallingdotseq2.30\\times10^5$ kW。</p></details>
<details><summary>問3 揚水発電の総合効率</summary><p>同じ量の水をくみ上げて、それで発電します。全揚程400 m、有効落差380 m、ポンプ効率0.88、電動機効率0.98、水車効率0.90、発電機効率0.98のとき、総合効率はおよそ何%ですか。</p><p><b>答え 約71%</b> 同じ水の量で比べると、$\\eta=\\frac{H}{H_{\\rm p}}\\eta_{\\rm p}\\eta_{\\rm m}\\eta_{\\rm t}\\eta_{\\rm g}=\\frac{380}{400}\\times0.88\\times0.98\\times0.90\\times0.98\\fallingdotseq0.72$。変圧器などの損失を入れると、70%前後になります。</p></details>
<details><summary>問4 くみ上げにかかる時間</summary><p>上の池の使える容量が600万 m³、揚水量が1台60 m³/sで、2台で揚水します。満水にするまで何時間かかりますか。</p><p><b>答え 約13.9時間</b> $\\frac{6\\times10^6}{2\\times60\\times3600}\\fallingdotseq13.9$ 時間。</p></details>
<p class="note">参考資料:<a href="https://www.hitachihyoron.com/jp/pdf/1971/05/1971_05_06.pdf">揚水発電所の起動方式(日立評論 1971)</a>、<a href="https://www.hitachihyoron.com/jp/pdf/1986/08/1986_08_09.pdf">揚水時の入力調整と回転速度(日立評論 1986)</a>、<a href="https://www.jase-w.eccj.or.jp/technologies-j/pdf/electricity/E-34.pdf">可変速揚水発電システムの原理(東芝)</a>、<a href="https://www.iee.jp/assets/jec/pdf/jec_regulation/jec-tr-40009.pdf">可変速揚水発電システム(電気学会 JEC-TR-40009)</a>、<a href="https://www.env.go.jp/earth/ondanka/min_award/pdf/h21/02.pdf">大河内発電所の可変速揚水(環境省)</a>、<a href="https://www.iee.jp/wp-content/uploads/honbu/03-conference/data-31/symp_161212/doc02.pdf">京極発電所の概要(北海道電力)</a>、<a href="https://patents.google.com/patent/US4158525A">空気で水面を押し下げる揚水起動(US4158525)</a>、<a href="https://patents.google.com/patent/US3945754">圧縮空気槽・給気弁・排気弁・水位検出器による押し下げ制御(US3945754)</a>、<a href="https://patents.google.com/patent/US4472105">空気圧縮機・空気槽・給気弁と排気弁(US4472105)</a>、<a href="https://patents.google.com/patent/US4629393">調相運転への切り替えとランナシールの冷却水(US4629393)</a>、<a href="https://infoscience.epfl.ch/record/256681/files/EPFL_TH8740.pdf?version=1">調相運転とランナ室の空気(EPFL)</a>、<a href="https://arxiv.org/pdf/2107.10462">ポンプ水車ランナの羽根の枚数(7〜9枚)の比較</a>、<a href="https://research.unipd.it/retrieve/f0b06e13-3b39-49b4-914f-cbb7353b2c0e/1-s2.0-S2352152X24018048-main.pdf">ポンプの運転を優先する設計とS字特性</a></p></div>`;
document.querySelectorAll('#pt-top p,#pt-top .key').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tex(e.innerHTML)});
// 図: 池と発電所
{const g=$('pt-gs');g.setAttribute('viewBox','0 0 640 250');g.style.cssText='width:100%;max-width:680px;display:block';
 g.innerHTML=`<path d="M0 90 L120 90 L150 60 L210 60 L250 200 L640 200 L640 250 L0 250Z" fill="#3b4a3f" opacity=".55"/><path d="M14 92h118l-8 -26h-100Z" fill="#56bccb"/><text x="70" y="50" text-anchor="middle" font-size="13" style="fill:var(--ink)">上部調整池</text>
 <path d="M132 86 L300 186 L380 186" fill="none" stroke="#e2492f" stroke-width="10" stroke-linejoin="round"/><path d="M132 86 L300 186 L380 186" fill="none" stroke="#56bccb" stroke-width="6" stroke-linejoin="round"/><text x="215" y="120" font-size="12.5" style="fill:var(--ink)" transform="rotate(31 215 120)">水圧管</text>
 <rect x="370" y="150" width="70" height="50" rx="4" fill="#6f8590"/><text x="405" y="142" text-anchor="middle" font-size="13" style="fill:var(--ink)">発電所</text><circle cx="405" cy="182" r="14" fill="#c9a24a"/>
 <path d="M420 194 L520 214" stroke="#56bccb" stroke-width="8"/><path d="M500 212h130v-12h-130Z" fill="#56bccb"/><text x="570" y="236" text-anchor="middle" font-size="13" style="fill:var(--ink)">下部調整池</text>
 <g font-size="13" font-weight="700"><text x="250" y="70" style="fill:var(--red)">発電: 落とす ↓</text><text x="250" y="232" style="fill:#2f8fd8">揚水: くみ上げる ↑</text></g>`}
// 図: ランナの比較(断面と上から見た羽根)
{const g=$('pt-rc'),W=640,H=440;g.setAttribute('viewBox',`0 0 ${W} ${H}`);g.style.cssText='width:100%;max-width:680px;display:block';
 const sec=(x0,D1,D2,b,h,n,tw,nm,sub)=>{const s=70,cx=x0,y0=40,r1=D1/2*s,r2=D2/2*s,B=b*s,Hh=h*s;
  const crown=`M${cx} ${y0}H${cx+r1}V${y0+12}Q${cx+r2*.9} ${y0+14} ${cx+r2*.55} ${y0+Hh*.55}L${cx+r2*.35} ${y0+Hh}H${cx}Z`,band=`M${cx+r1} ${y0+12+B}Q${cx+r2*1.05} ${y0+B+18} ${cx+r2*1.02} ${y0+Hh}`;
  let top='';const tc=[cx+r1+8,y0+Hh+40+r1];for(let i=0;i<n;i++){const a0=i/n*Math.PI*2;let d='';for(let k=0;k<=12;k++){const u=k/12,r=r1-(r1-r2*.55)*u,a=a0+u*tw;d+=(k?'L':'M')+(tc[0]+r*Math.cos(a)).toFixed(1)+' '+(tc[1]+r*Math.sin(a)).toFixed(1)}top+=`<path d="${d}" fill="none" stroke="#c9a24a" stroke-width="3" stroke-linecap="round"/>`}
  return`<text x="${cx}" y="22" font-size="14" font-weight="700" style="fill:var(--ink)">${nm}</text><path d="${crown}" fill="#9fb4b1" opacity=".8"/><path d="${band}" fill="none" stroke="#9fb4b1" stroke-width="6"/><path d="M${cx+r1} ${y0+12}V${y0+12+B}" stroke="#c9a24a" stroke-width="5"/><text x="${cx+r1+6}" y="${y0+18+B/2}" font-size="12" class="s">入口(D₁)</text><text x="${cx+r2*.4}" y="${y0+Hh+16}" font-size="12" class="s">出口(D₂)</text>
  <circle cx="${tc[0]}" cy="${tc[1]}" r="${r1+4}" fill="none" style="stroke:var(--line)"/><circle cx="${tc[0]}" cy="${tc[1]}" r="${r2*.5}" fill="#9fb4b1" opacity=".6"/>${top}<text x="${tc[0]}" y="${tc[1]+r1+22}" text-anchor="middle" font-size="12.5" style="fill:var(--ink)">${sub}</text>`};
 g.innerHTML=sec(40,2.6,2.2,.45,1.6,15,-.9,'フランシス水車','羽根 15枚(例)')+sec(330,3.4,1.9,.28,1.3,8,-1.6,'ポンプ水車','羽根 8枚(例)、長く巻く')}
// 図: 1日の例
{const g=$('pt-gd'),W=640,Hh=200,L=40,R=10,T=14,B=28,X=h=>L+h/24*(W-L-R),Y=v=>T+(1-(v+1)/2)*(Hh-T-B);g.setAttribute('viewBox',`0 0 ${W} ${Hh}`);g.style.cssText='width:100%;max-width:680px;display:block';
 const S=[[0,-1],[5,-1],[6,0],[7,.6],[9,.4],[10,0],[11,-.8],[14,-.8],[15,0],[16,.4],[17,1],[20,1],[21,.5],[22,0],[23,-1],[24,-1]],P=S.map(([h,v],i)=>(i?'L':'M')+X(h).toFixed(1)+' '+Y(v).toFixed(1)).join('');
 g.innerHTML=`<path d="M${L} ${Y(0)}H${W-R}" style="stroke:var(--sub)"/><path d="${P}L${X(24)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="#2f8fd8" opacity=".15"/><path d="${P}" fill="none" style="stroke:var(--ink)" stroke-width="2"/>`+
 S.filter(s=>s[1]>0).map(s=>`<circle cx="${X(s[0])}" cy="${Y(s[1])}" r="3" style="fill:var(--red)"/>`).join('')+S.filter(s=>s[1]<0).map(s=>`<circle cx="${X(s[0])}" cy="${Y(s[1])}" r="3" fill="#2f8fd8"/>`).join('')+
 [0,6,12,18,24].map(h=>`<text x="${X(h)}" y="${Hh-8}" text-anchor="middle" font-size="12" class="s">${h}時</text>`).join('')+`<text x="${L-6}" y="${Y(.8)}" text-anchor="end" font-size="12" class="s">発電</text><text x="${L-6}" y="${Y(-.8)}" text-anchor="end" font-size="12" class="s">揚水</text><text x="${X(12.5)}" y="${Y(-.8)+20}" text-anchor="middle" font-size="12" class="s">太陽光が多い昼</text><text x="${X(2.5)}" y="${Y(-1)+20}" text-anchor="middle" font-size="12" class="s">夜</text><text x="${X(18.5)}" y="${Y(1)-6}" text-anchor="middle" font-size="12" class="s">夕方のピーク</text>`}
// 可変速: ポンプの揚程曲線 H=1.4n²−0.4Q²、必要な揚程 0.95+0.05Q²(定格点を1とした模式)
function vq(){if(cur!=='pump')return;const n=+$('pt-n').value/100;$('pt-n-v').textContent=Math.round(n*100)+'%';const q=n0=>Math.sqrt(Math.max(0,(1.4*n0*n0-.95)/.45)),Q=q(n),H=.95+.05*Q*Q,Pin=Q*H;
 const c=n0=>range(0,1.5,30,x=>[x,1.4*n0*n0-.4*x*x]);
 plot($('pt-gq'),{x:[0,1.5],y:[.7,1.6],xt:[0,.5,1,1.5],yt:[.8,1,1.2,1.4,1.6],xl:'流量(定格=1)',yl:'揚程(定格=1)',s:[{d:c(1),c:'--sub',n:'定格の回転速度'},{d:c(n),c:'--c1',n:'いまの回転速度',w:3},{d:range(0,1.5,30,x=>[x,.95+.05*x*x]),c:'--ink',dash:1,n:'必要な揚程'}],pts:[{x:Q,y:H,n:'運転点'}],fx:x=>'流量 '+x.toFixed(2)});
 $('pt-sq2').innerHTML=`回転速度 ${Math.round(n*100)}% のとき、揚水量は定格の約${Math.round(Q*100)}%、揚水の入力は約<strong>${Math.round(Pin*100)}%</strong>になります。回転速度を数%変えるだけで、入力を大きく変えられます。`}
$('pt-n').oninput=vq;
function ui(){const M=MD[md];[...$('pt-md').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===md));$('pt-sq').hidden=!M.seq;
 if(!M.seq)$('pt-say').innerHTML=`<b>${M.n}</b>${M.t}`;num()}
const airTxt=()=>{const M=MD[md];if(M.seq){const s=stage();return s===1?'給気して押し下げ':s===2||s===3?'漏れた分を補給':s===4?'排気して水を戻す':'なし'}return md===3?'漏れた分を補給':'なし'};
function stage(){let s=0;SQ.forEach((q,i)=>{if(tq>=q[0])s=i});return s}
function num(){const M=MD[md];let sp,P,F,G,I,L;if(M.seq){const s=stage();sp=spd;G=gvo>.02?'開':'全閉';I=ivo>.5?'開':'全閉';L=lev>.97?'水で満たす':lev<.03?'空気(水面を押し下げ)':s<3?'空気で押し下げ中':'水が戻る途中';P=s<2?'0':s<3?'起動装置から受電':s<5?'系統から受電(空気の中で回る)':'−320 MW(受電)';F=s<6?'なし':'下の池 → 上の池';
  $('pt-say').innerHTML=`<b>揚水の起動 ${s+1}/${SQ.length}: ${SQ[s][1]}</b>${SQ[s][2]}`;[...$('pt-sq').children].forEach((li,i)=>{li.className=i<s?'done':i===s?'on':''})}
 else{sp=1;G=M.gv?'開':'全閉';I=M.iv?'開':'全閉';L=M.lv?'水で満たす':'空気(水面を押し下げ)';P=M.P;F=M.F}
 const dir=M.dir>0?'水車の向き(上から見て反時計回り)':'ポンプの向き(上から見て時計回り)';
 $('pt-r').innerHTML=[['回転',sp>.005?Math.round(sp*500)+' min⁻¹':'停止'],['向き',sp>.005?dir:'—'],['電力',P],['水の流れ',F],['入口弁',I],['ガイドベーン',G],['ランナ室',L],['空気',airTxt()]].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('')}
$('pt-md').onclick=e=>{const m=e.target.dataset.m;if(m===undefined)return;md=+m;tq=0;ui()};
// 3Dは pt3.js。状態を読み書きする窓口だけを渡す
function make(){const AIR=()=>{const M=MD[md];if(M.seq){const s=stage();return{sup:s===1?1:s===2||s===3?.25:0,exh:s===4?1:0,cool:s>=1&&s<=3?1:0}}return md===3?{sup:.25,exh:0,cool:1}:{sup:0,exh:0,cool:0}};
 const S={get md(){return md},get tq(){return tq},set tq(v){tq=v},get spd(){return spd},set spd(v){spd=v},get lev(){return lev},set lev(v){lev=v},get gvo(){return gvo},set gvo(v){gvo=v},get ivo(){return ivo},set ivo(v){ivo=v}};
 k=PT3(S,MD,stage,AIR,num);if(!k)return;window.__pt={k,set(m){md=m;tq=0;ui()},seek(v){tq=v},st:()=>({md,tq,spd,lev,gvo,ivo})}}
ui();let made=false;const go=()=>{if(!made&&cur==='pump'&&$('pt-st').clientWidth>50&&$('pt-st').clientHeight>50){made=true;make();k?.run()}};new ResizeObserver(go).observe($('pt-st'));const o=onShow.pump;onShow.pump=()=>{o?.();go();k?.run();vq()};addEventListener('resize',()=>{if(cur==='pump')vq()})}
