// 案内羽根のページ: 1枚のガイドベーンの部品と、サイドギャップ(端面すき間)・立ち合いすき間の調整
// 羽根の高さ400 mm、弦長640 mmの模式(3Dでは1単位を400 mmとし、すき間だけを大きく描く)。羽根は上カバー側の調整ナットで吊る形
{const GS=.2,T0=.8,GT0=.5,PITCH=2,CH=1.6,DL=.3,VL=[[-.4,0],[-.37,.045],[-.25,.075],[-.05,.07],[.15,.045],[.4,.004],[.4,-.004],[.15,-.04],[-.05,-.06],[-.25,-.06],[-.37,-.035]],
MD=[{n:'組み立て(水なし)',t:'水を抜いた状態です。すき間はこの状態で測り、調整します。上下のすき間の<strong>合計</strong>は、上下の摩耗板の間隔から羽根の高さを引いた値で決まります。調整ナットや調整シムで変えられるのは、上と下への<strong>配分</strong>だけです。',d:0},
{n:'運転中(水圧あり)',t:'水圧で上カバーがわずかに持ち上がった状態です。この模型では羽根を上カバー側で吊っている(ナットでもシムでも同じ)ので、羽根もカバーと一緒に上がります。上のすき間はほとんど変わらず、<strong>下のすき間が広がります</strong>。組み立てのときは、これを見込んで下を小さめに配分しています。',d:DL}];
let md=0,ad=0,sh=.5,th=0,wr=0,tl=0,k=null,C={},hot=null,hotT=0,move=()=>{};
const SH0=.5,st=()=>{const d=MD[md].d,dl=ad?sh-SH0:th/360*PITCH,gt=GT0-dl+wr/2,gb=T0-GT0+dl+wr/2+d;return{d,dl,gt,gb,to:gt-tl/2,ti:gt+tl/2,bo:gb+tl/2,bi:gb-tl/2}};
const f2=v=>v.toFixed(2),sg=v=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(2);
const PT=[['vane','羽根(ガイドベーン)','水に向きを付け、量を決める。上下に軸があり、3か所の軸受で支える','端面と、閉じたときに隣と当たる面の摩耗',0],
['plt','摩耗板(フェーシングプレート)','上カバーと下リングの、羽根の端面が向き合う所に張った板。ステンレスなど硬い材料','土砂で削れると、すき間が広がる。交換か機械加工で直す',2],
['bus','軸受(ブッシュ)','上の軸受、中間の軸受、下の軸受の3か所。給油のいらない樹脂や含油金属が増えている','すり減ると羽根が傾き、外周側と内周側ですき間が違ってくる',1],
['pack','軸封(パッキン)とパッキン押え','軸が上カバーを貫く所で水を止める。押えで締める形と、締めなくてよい形がある','水漏れが増えたら締め直すか交換',1],
['nut','調整ナットとスラスト座金','軸の上のねじにはまり、軸受箱の上の座金に載って羽根を吊る。回すと羽根が上下する','サイドギャップの配分を決める。回したあとは回り止めで固定',1],
['shim','つば(カラー)と調整シム','シムで吊る形では、軸に付けたつばが、軸受箱の上に重ねた薄い板(シム)に載って羽根を支える。シムの厚さで羽根の高さが決まる','シムを足すと羽根が上がる。調整のたびに羽根を持ち上げて抜き差しする',1],
['lock','回り止め','調整ナットが緩まないように押さえる板','調整のときに外し、終わったら必ず付け直す',1],
['box','軸受箱','上カバーにボルトで留め、上の軸受とパッキンを収める','外すと、羽根を残したまま軸受を交換できる形がある',1],
['arm','アーム(羽根側・リンク側の2枚)','羽根側はキーで軸に固定し、リンク側は弱点ピンでつなぐ。リンクに引かれた動きを羽根の回転に変える','ピン穴のがたは、開度のずれになる',4],
['pin','弱点ピン','羽根に異物がはさまると先に切れ、ほかの羽根と機構を守る。切れたことは電気信号で知らせる','切れたら原因を除いてから交換。ピンの代わりに、すべる摩擦継手を使う形もある',4],
['ecc','偏心ピンとリンク','偏心ピンは中心をずらしたピン。回すとリンクの実長が変わり、1枚ごとに閉じた角度をそろえる','立ち合いすき間の調整に使う。調整後は位置に印を付けておく',4],
['ring','下リングと下のふた','下の軸受を収め、羽根の下端の向かいに摩耗板を持つ','下の軸受は水の中にあり、土砂が入りやすい',3]];
$('gd-in').innerHTML=`<p>ガイドベーン1枚を、上カバーと下リングにはさまれた所で切って見ます。羽根の上下の端面と摩耗板の間のすき間が<b>サイドギャップ</b>(端面すき間)です。小さいほど漏れは減りますが、なくなると羽根が当たって動かなくなります。すき間は見やすいように大きく描いています。</p><div id="gd-md" class="exm" role="group" aria-label="状態">${MD.map((m,i)=>`<button data-m="${i}">${m.n}</button>`).join('')}</div>
<div class="v3"><div><div id="gd-st" class="exs"><svg id="gd-ln" aria-hidden="true"></svg><p id="gd-no" hidden style="padding:20px;color:#fff">このブラウザでは3D表示(WebGL)を使えません。説明と表は見られます。</p></div><div id="gd-vw" class="exv" role="group" aria-label="視点"></div></div>
<div><div id="gd-say" class="exd"></div><div id="gd-ad" class="exm" role="group" aria-label="高さの調整のしかた" style="margin:0 0 8px"><button data-a="0">調整ナットで吊る</button><button data-a="1">調整シムで吊る</button></div><div class="ctl" style="grid-template-columns:1fr 1fr"><label for="gd-s" style="grid-column:1/-1" hidden>調整シムの厚さ(厚くすると羽根が上がる) <output id="gd-s-v"></output><input type="range" id="gd-s" min="0" max="1" step=".05" value=".5"></label><label for="gd-n" style="grid-column:1/-1">調整ナットを回す角度(締める向きで羽根が上がる) <output id="gd-n-v"></output><input type="range" id="gd-n" min="-180" max="180" step="15" value="0"></label><label for="gd-w">摩耗板の摩耗(上下の合計) <output id="gd-w-v"></output><input type="range" id="gd-w" min="0" max="1.2" step=".05" value="0"></label><label for="gd-t">軸受の摩耗による傾き <output id="gd-t-v"></output><input type="range" id="gd-t" min="0" max=".4" step=".02" value="0"></label></div>
<div class="gd-gap" aria-hidden="true"><svg id="gd-g"></svg></div><p id="gd-w2" class="say" role="status"></p></div></div><div id="gd-r" class="read"></div>
<div id="gd-pa"><h2>1枚のガイドベーンを組み立てる部品</h2><p>羽根は上下の軸で支えられ、上の軸の先でアームを介して調速リングにつながります。部品の名前を押すと、3Dでその部品が光ります。</p><div class="scroll"><table class="gd-pt"><thead><tr><th>部品</th><th>役割</th><th>点検と保守</th></tr></thead><tbody>${PT.map(p=>`<tr><th><button data-k="${p[0]}">${p[1]}</button></th><td>${p[2]}</td><td>${p[3]}</td></tr>`).join('')}</tbody></table></div><p class="note">部品の形と組み合わせは、縦軸フランシス水車の代表例です。軸受の数、アームの分け方、弱点ピンか摩擦継手か、調整ナットの位置は、製造者と年代で違います。</p></div>
<div id="gd-pb"><h2>サイドギャップ(端面すき間)の調整</h2><p>サイドギャップは、羽根の上端と上カバーの摩耗板、下端と下リングの摩耗板の間のすき間です。上と下の<b>合計</b>は「摩耗板の間隔 − 羽根の高さ」で決まり、組み立ててからは変えられません。調整できるのは、羽根を上げ下げして<b>上と下にどう分けるか</b>です。</p>
<h3>調整の手順</h3><ol class="gd-ol"><li><b>止めて水を抜く</b> ガイドベーンを全閉にし、サーボモータの圧油を抜いて、羽根が動かないようにします。</li><li><b>4か所を測る</b> すきまゲージ(厚さの決まった薄い板)を差し込み、上と下、外周側の端と内周側の端の4か所を、羽根ごとに測ります。</li><li><b>合計を確かめる</b> 上と下の和が設計の範囲かを見ます。和はナットでは変わりません。</li><li><b>配分を直す</b> ナットの形では、回り止めを外し、調整ナットを回して羽根を上げ下げします。ねじのピッチが2 mmなら、ナットの1面(60°)で約0.33 mm動きます。シムの形では、下の「調整シムで合わせる方法」のとおり、シムの厚さを変えます。</li><li><b>固定して確かめる</b> 回り止めやつばの締め付けボルトを元に戻し、全開から全閉まで何度か動かして、当たりや引っかかりがないかを見てから、もう一度測ります。</li><li><b>記録する</b> 羽根ごとの値を残し、前回の点検と比べて、摩耗の進み方を見ます。</li></ol>
<h3>測った値から分かること</h3><div class="scroll"><table><tbody><tr><th>上と下の配分がずれている</th><td>ナットかシムで羽根を上げ下げして直す</td></tr><tr><th>外周側と内周側で差がある</th><td>羽根が傾いている。軸受の摩耗か、上下の摩耗板が平行でないことが多い。ナットやシムでは直せないので、軸受の交換や摩耗板の修正をする</td></tr><tr><th>合計が大きい</th><td>土砂で摩耗板や羽根の端面が削れている。摩耗板の交換や機械加工、羽根の端面の肉盛りで設計の値に戻す</td></tr><tr><th>すき間がほとんどない所がある</th><td>運転中に当たってかじるおそれがある。異物のかみ込みや、軸受箱の取り付けのずれも疑う</td></tr></tbody></table></div>
<h3>運転中に、すき間が変わる理由</h3><p>水が入ると、上カバーは水圧で上へ押され、わずかにたわみます。この模型のように羽根を上カバー側で吊る形では、羽根もカバーと一緒に上がるので、下のすき間が広がります。「運転中」のボタンで確かめられます。上下にどう配分するかは、この変化と軸受の構造を見込んで、機種ごとに設計で決まっています。</p>
<h3>調整シムで合わせる方法</h3><p>軸の上部に<b>つば(カラー)</b>を設け、つばと軸受箱の間に<b>調整シム</b>(厚さの決まった薄い金属板)を重ねて入れる形です。羽根の重さはつばからシムを通して軸受箱が受け、羽根の高さはシムの厚さで決まります。上の「調整シムで吊る」のボタンで、3Dでも確かめられます。</p>
<ol class="gd-ol"><li><b>必要な厚さを計算する</b> 測ったすき間から、羽根を何mm上げ下げするかを決めます。足すシムの厚さは「いまの上のすき間 − 目標の上のすき間」です。答えが負なら、その分シムを抜きます。</li><li><b>羽根を持ち上げる</b> つばの締め付けボルトを外し、ジャッキや吊り具で羽根をわずかに持ち上げて、つばとシムの間を空けます。アームを外さないと作業できない形もあります。</li><li><b>シムを抜き差しする</b> 厚さの違う板(例えば0.05 mm、0.1 mm、0.5 mm)を組み合わせて、必要な厚さにします。割り形のシムなら、軸を抜かずに入れ替えられます。シムは枚数と厚さを記録しておきます。</li><li><b>下ろして締め付ける</b> 羽根を下ろしてつばをシムに載せ、ボルトを締めます。全開から全閉まで動かしてから、もう一度4か所を測ります。</li></ol>
<div class="scroll"><table><thead><tr><th></th><th>調整ナット</th><th>調整シム</th></tr></thead><tbody><tr><th>調整の細かさ</th><td>ナットを回す角度で、ほぼ連続に変えられる</td><td>シムの厚さの刻み(0.05 mmなど)で決まる</td></tr><tr><th>作業</th><td>回り止めを外して回すだけで、羽根を持ち上げなくてよい</td><td>羽根を持ち上げて、シムを抜き差しする</td></tr><tr><th>調整後のずれ</th><td>回り止めを忘れると、ナットが緩んで高さが変わる</td><td>板を重ねて締め付けるので、緩みにくい</td></tr><tr><th>記録と再現</th><td>ナットの角度は残りにくい</td><td>シムの枚数と厚さで、高さをそのまま記録できる</td></tr></tbody></table></div>
<h3>そのほかの方法</h3><p>ねじ付きの<b>スラストリング</b>の位置で決める形もあります。古い水車では、羽根の端面を削って合わせていました。</p></div>
<div id="gd-pc"><h2>立ち合いすき間(閉じたときの羽根どうし)の調整</h2><p>全閉のとき、羽根の先は隣の羽根の根元に当たって水を止めます。ここにすき間があると、止めていても水が漏れ、ランナが止まりにくくなります。落差の高い水車ほど、きびしく管理します。</p><div><svg id="gd-c" role="img" aria-label="親羽根から順に、隣の羽根を当てていく順序"></svg></div>
<h3>羽根1枚ずつ合わせる手順(例)</h3><ol class="gd-ol"><li><b>全閉の位置に置く</b> 水を抜いた状態で、サーボモータとリンクを全閉(締め込み)の位置に置き、圧油を抜きます。</li><li><b>リンクを外す</b> 全部の羽根のリンクを外し、羽根を自由に回せるようにします。</li><li><b>親羽根を決める</b> 1枚を親羽根にして、わずかに(0.5 mm未満)開いておきます。</li><li><b>順に当てる</b> 隣の羽根を回して親羽根に当て、その次の羽根を前の羽根に当てる、と1周たどります。たどる向きは、羽根どうしが当たる点の位置で決まります。</li><li><b>残りを1か所にまとめる</b> 1周すると、すき間は最後の1か所に集まるので、そこを合わせます。</li><li><b>リンクをつなぐ</b> 羽根の外側にワイヤを回して締め、閉じた形を保ったまま、偏心ピンやリンクの長さを合わせてつなぎます。ワイヤを外し、圧油を戻し、全開と全閉を何度か繰り返して、もう一度測ります。</li></ol>
<h3>締め込みは、調整の代わりにならない</h3><p>羽根が当たったあとも、サーボモータを閉じる側へ少し動かして押し付けるのが<b>締め込み</b>です。小さなすき間を詰める助けにはなりますが、羽根ごとに力がかたよるので、すき間が大きいまま締め込みで閉じると、弱点ピンが切れることもあります。</p>
<p class="note">上と下と中ほどですき間が違うときは、羽根や当たり面が平行でないためで、組み立てたままではほとんど直せません。</p></div>
<div id="gd-pd"><h2>計算してみる</h2><details><summary>問1 調整ナットを1面回すと、羽根は何mm動くか</summary><p>ねじのピッチは2 mmです。六角の調整ナットを1面分(60°)回すと、羽根は何mm上下しますか。</p><p><b>答え 約0.33 mm</b> 1回転(360°)で1ピッチ動くので、$2\\times\\frac{60}{360}\\fallingdotseq0.33$ mm。</p></details>
<details><summary>問2 上下の配分を決める</summary><p>上下の摩耗板の間隔が400.85 mm、羽根の高さが400.05 mmでした。上のすき間を0.50 mmにしたいとき、下のすき間はいくつになりますか。</p><p><b>答え 0.30 mm</b> 合計は $400.85-400.05=0.80$ mm。下は $0.80-0.50=0.30$ mm。ナットを回しても合計0.80 mmは変わりません。</p></details>
<details><summary>問3 端面すき間からの漏れ</summary><p>止めている水車で、羽根の端面(上下の合計すき間0.8 mm、弦の長さ0.64 m)の所を、落差100 mの水が抜けるとします。流量係数0.6、羽根20枚のとき、漏れはおよそ何 m³/sですか。</p><p><b>答え 約0.27 m³/s</b> すき間の面積は1枚で $0.64\\times0.8\\times10^{-3}\\fallingdotseq5.1\\times10^{-4}$ m²。流速は $\\sqrt{2\\times9.8\\times100}\\fallingdotseq44$ m/s。$0.6\\times5.1\\times10^{-4}\\times44\\times20\\fallingdotseq0.27$ m³/s。摩耗で合計が1.6 mmになると、漏れは約2倍になります。</p></details>
<details><summary>問4 足すシムの厚さ</summary><p>シムで羽根を吊る形で、上のすき間が0.70 mm、下のすき間が0.10 mmでした。上を0.50 mmにするには、シムを何mm足せばよいですか。0.05 mm、0.1 mm、0.5 mmの板があるとき、どう組み合わせますか。</p><p><b>答え 0.20 mm足す(0.1 mmを2枚、または0.1 mm 1枚と0.05 mm 2枚)</b> 足す厚さは $0.70-0.50=0.20$ mm。羽根が0.20 mm上がるので、上は0.50 mm、下は $0.10+0.20=0.30$ mmになります。</p></details>
<p class="note">寸法とすき間の値は、考え方を示すための例です。実際の設計値と許容値は、水車の製造者の図面と保守基準に従います。参考資料:<a href="https://corpora.tika.apache.org/base/docs/govdocs1/263/263254.pdf">水車の分解整備の手順(米国開墾局 FIST 2-7、付録Dに羽根の調整)</a>、<a href="https://patents.google.com/patent/US4090809">スラストリングとパッキンの調整機構(US4090809)</a>、<a href="https://patents.google.com/patent/US4203703">端面すき間と上カバー(US4203703)</a>、<a href="https://ntnuopen.ntnu.no/ntnu-xmlui/handle/11250/233385">上カバーのたわみと端面すき間の漏れ(NTNU)</a>、<a href="https://patents.google.com/patent/JPH07229468A/ja">偏心ピン・弱点ピン(JPH07229468A)</a></p></div>`;
document.querySelectorAll('#gd-top p').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tex(e.innerHTML)});
// 立ち合いの順序の図: 20枚を上から見る
{const N=20,cx=170,cy=150,R=108,s=[];for(let i=0;i<N;i++){const a=-Math.PI/2-i*2*Math.PI/N,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a),d=a-1.15,c=i===0;s.push(`<line x1="${x-22*Math.cos(d)}" y1="${y-22*Math.sin(d)}" x2="${x+22*Math.cos(d)}" y2="${y+22*Math.sin(d)}" stroke="${c?'var(--red)':'#c29a3e'}" stroke-width="${c?6:5}" stroke-linecap="round"/><text x="${cx+(R+34)*Math.cos(a)}" y="${cy+(R+34)*Math.sin(a)+4}" text-anchor="middle" font-size="11.5" style="fill:var(--ink)">${i+1}</text>`)}
 $('gd-c').setAttribute('viewBox','0 0 520 300');$('gd-c').style.cssText='width:100%;max-width:620px;display:block';
 $('gd-c').innerHTML=s.join('')+`<path d="M ${cx-60} ${cy-20} A 64 64 0 0 0 ${cx-20} ${cy+58}" fill="none" stroke="var(--sub)" stroke-width="2" marker-end="url(#gda)"/><defs><marker id="gda" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--sub)"/></marker></defs><text x="${cx}" y="${cy+4}" text-anchor="middle" font-size="12" class="s">たどる向き</text>
 <g font-size="13.5" style="fill:var(--ink)"><text x="330" y="70"><tspan font-weight="700" style="fill:var(--red)">1</tspan> 親羽根(少し開けておく)</text><text x="330" y="100">2, 3, 4 … の順に、</text><text x="330" y="120">前の羽根に当てていく</text><text x="330" y="150">1周すると、残ったすき間が</text><text x="330" y="170">最後の1か所に集まる</text></g>`}
function ui(){const s=st(),M=MD[md];[...$('gd-md').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===md));[...$('gd-ad').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===ad));$('gd-n').parentNode.hidden=!!ad;$('gd-s').parentNode.hidden=!ad;$('gd-s-v').textContent=f2(sh)+' mm('+sg(sh-SH0)+' mm)';$('gd-say').innerHTML=`<b>${M.n}</b>${M.t}`;
 $('gd-n-v').textContent=(th>0?'+':'')+th+'°('+sg(s.dl)+' mm)';$('gd-w-v').textContent=f2(wr)+' mm';$('gd-t-v').textContent=f2(tl)+' mm';
 const mn=Math.min(s.to,s.ti,s.bo,s.bi),tot=s.gt+s.gb,lk=Math.round(tot/T0*100);
 $('gd-r').innerHTML=[['上(外周側)',s.to],['上(内周側)',s.ti],['下(外周側)',s.bo],['下(内周側)',s.bi],['上下の合計',tot]].map(([a,b])=>`<div>${a}<b>${b<0?'当たる':f2(b)+' mm'}</b></div>`).join('')+`<div>漏れ(設計を100%)<b>${lk}%</b></div>`;
 $('gd-w2').innerHTML=mn<.05?'<strong style="color:var(--red)">羽根が摩耗板に当たるおそれがあります。</strong>羽根の高さを戻すか、傾きの原因(軸受の摩耗)を直します。':tot>T0*1.5?'合計のすき間が大きく、漏れが増えています。ナットでは直せないので、摩耗板の交換や機械加工、羽根の端面の肉盛りが要ります。':tl>=.1?'外周側と内周側で差があります。羽根が傾いているので、ナットではなく軸受の摩耗を直します。':Math.abs(s.gt-GT0)<.01&&md===0?'設計どおりの配分です(上0.50 mm、下0.30 mm)。':md===1?'運転中は、組み立てのときより下のすき間が広がっています。':ad?'シムを足した厚さの分だけ羽根が上がり、上のすき間が減って下のすき間が増えます。合計は変わりません。':'ナットを回すと、上と下のすき間が同じだけ逆向きに変わり、合計は変わりません。';
 // 上下のすき間の棒グラフ(2本)
 const g=$('gd-g'),W=340,mx=2;g.setAttribute('viewBox',`0 0 ${W} 58`);g.innerHTML=[['上のすき間',s.gt],['下のすき間',s.gb]].map(([a,v],i)=>{const y=6+i*26,w=Math.max(0,Math.min(1,v/mx))*(W-120);return`<text x="0" y="${y+13}" font-size="12.5" style="fill:var(--ink)">${a}</text><rect x="72" y="${y}" width="${W-120}" height="18" rx="3" style="fill:var(--line)" opacity=".5"/><rect x="72" y="${y}" width="${w}" height="18" rx="3" fill="${v<.05?'#e0115f':'#2f8fd8'}"/><text x="${W-44}" y="${y+13}" font-size="12.5" style="fill:var(--ink)">${f2(v)}</text>`}).join('');
 move();if(k&&still)k.snap()}
$('gd-ad').onclick=e=>{const a=e.target.dataset.a;if(a===undefined)return;ad=+a;ui()};$('gd-s').oninput=e=>{sh=+e.target.value;ui()};
$('gd-md').onclick=e=>{const m=e.target.dataset.m;if(m===undefined)return;md=+m;ui()};
$('gd-n').oninput=e=>{th=+e.target.value;ui()};$('gd-w').oninput=e=>{wr=+e.target.value;ui()};$('gd-t').oninput=e=>{tl=+e.target.value;ui()};
document.querySelector('#gd-pa .gd-pt').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=PT.find(q=>q[0]===b.dataset.k);hot=p[0];hotT=3.5;if(k){k.lock=true;k.set(p[4]);if(still){k.hot(C,[hot]);k.snap()}}};
function make(){
 const V=[['全体',[0,1.05,0],6.4,[1,.5,1.7],1.1],['上の軸受とナット',[0,2.02,0],2.5,[.9,.45,1.6],1.05],['すき間を測る',[0,.55,0],3.9,[0,.08,1],1.3],['下の軸受',[0,-.32,0],2.4,[.9,.25,1.6],1.05],['アームとピン',[.45,2.48,-.15],2.6,[.7,1.2,1],1.05]];
 const yc=()=>MD[md].d*GS,yv=()=>(st().gb-wr/2)*GS,gy=(x,top)=>{const s=st(),dl=(x/CH)*tl;return top?1+yv()-x*tl*GS/CH+(s.gt+dl)*GS/2:-wr/2*GS+(s.gb-dl)*GS/2};
 const LB=[['羽根(ガイドベーン)',()=>[-.45,.45,.12],[0]],['上カバー',()=>[-1.15,1.42+yc(),.35],[0,2]],['下リング',()=>[-1.15,-.35,.35],[0,2,3]],['摩耗板',()=>[.95,1.11+yc(),.55],[0,2],null,1],['摩耗板',()=>[.95,-.03,.55],[2]],
  ['中間の軸受',()=>[.16,1.36+yc(),.06],[0,1],null,1],['軸封(パッキン)',()=>[.16,1.66+yc(),.06],[1]],['パッキン押え',()=>[.2,1.73+yc(),.1],[1],null,1],['上の軸受',()=>[.16,1.92+yc(),.06],[1]],['軸受箱',()=>[.42,1.64+yc(),.2],[0,1]],
  ['スラスト座金',()=>[.27,2.095+yc(),.05],[1]],['調整ナット',()=>[.24,2.18+yc(),.14],[0,1,4],()=>ad?null:(th>0?'+':'')+th+'°'],['回り止め',()=>[.33,2.26+yc(),.0],[1],()=>ad?null:'',1],['つば(カラー)',()=>[.25,2.19+yv(),.14],[0,1,4],()=>ad?'':null],['調整シム',()=>[.27,2.11+yc()+sh*GS/2,.06],[0,1],()=>ad?f2(sh)+' mm':null],
  ['アーム(羽根側)',()=>[.55,2.37+yv(),.12],[4]],['アーム(リンク側)',()=>[.9,2.47+yv(),.12],[4]],['弱点ピン',()=>[.5,2.56+yv(),0],[0,4]],['偏心ピン',()=>[.92,2.66+yv(),0],[4]],['リンク',()=>[.92,2.6+yv(),-1],[0,4]],['キー',()=>[.15,2.37+yv(),0],[4],null,1],
  ['下の軸受',()=>[.16,-.3,.06],[3]],['下のふた',()=>[.3,-.64,.1],[3]],['回転の中心',()=>[0,2.66+yv(),0],[1]],
  ['上(外周側)',()=>[-.78,gy(-.78,1),.25],[2],()=>f2(st().to)+' mm'],['上(内周側)',()=>[.78,gy(.78,1),.25],[2],()=>f2(st().ti)+' mm'],['下(外周側)',()=>[-.78,gy(-.78,0),.25],[2],()=>f2(st().bo)+' mm'],['下(内周側)',()=>[.78,gy(.78,0),.25],[2],()=>f2(st().bi)+' mm']];
 k=K3('gd','gate',V,LB);if(!k)return;const{T,mt,mesh,bx,cy,lat,re,grp}=k;
 const S0=45,SL=270,cap=mt(0xe2492f,.2,.55),M=(key,c,m,r)=>C[key]=mt(c,m,r);
 M('vane',0xd6cdbd,.92,.27);M('plt',0xd9e4ea,.8,.25);M('bus',0xb87333,.75,.35);M('pack',0x22262a,.1,.85);M('nut',0xaab4bb,.85,.3);M('lock',0xd04a2a,.4,.5);M('box',0x6f8590,.45,.5);M('arm',0x8d9aa2,.6,.4);M('pin',0xe23b2a,.4,.45);M('ecc',0x4ab0e0,.5,.4);M('ring',0x617784,.4,.55);M('shim',0xd8dde2,.85,.3);
 const cov=mt(0x7d97a0,.45,.45),stm=mt(0xcfd8d8,.65,.28);
 // 下リング(動かない)
 const G0=grp();lat([[.19,-.6],[1.3,-.6],[1.3,-.05],[.19,-.05]],C.ring,G0,cap,S0,SL);const bp=grp(G0,0,-.05,0);lat([[.19,0],[1.3,0],[1.3,.05],[.19,.05]],C.plt,bp,cap,S0,SL);
 lat(re(.12,.19,-.55,-.06),C.bus,G0,cap,S0,SL);lat([[0,-.68],[.34,-.68],[.34,-.6],[0,-.6]],C.ring,G0,cap,S0,SL);
 // 上カバー側(水圧で持ち上がる)
 const GC=grp(),y0=1+T0*GS,tp=grp(GC,0,y0+.05,0);lat([[.19,-.05],[1.3,-.05],[1.3,0],[.19,0]],C.plt,tp,cap,S0,SL);
 lat([[.19,y0+.05],[1.3,y0+.05],[1.3,1.6],[.19,1.6]],cov,GC,cap,S0,SL);lat(re(.12,.19,y0+.1,1.56),C.bus,GC,cap,S0,SL);
 lat([[.19,1.6],[.46,1.6],[.46,1.67],[.3,1.67],[.3,2.08],[.19,2.08]],C.box,GC,cap,S0,SL);for(let i=0;i<6;i++){const a=(60+i*50)*RAD;cy(.03,.12,C.box,GC,.4*Math.sin(a),1.71,.4*Math.cos(a))}
 lat(re(.12,.19,1.6,1.69),C.pack,GC,cap,S0,SL);lat(re(.12,.19,1.69,1.76),C.box,GC,cap,S0,SL);lat(re(.12,.19,1.78,2.06),C.bus,GC,cap,S0,SL);lat(re(.12,.28,2.08,2.11),C.bus,GC,cap,S0,SL);
 const nut=cy(.26,.14,C.nut,GC,0,2.18,0,'y',6),lck=bx(.16,.025,.1,C.lock,GC,.3,2.262,0);
 // 調整シム: 軸受箱の上に、0.05 mmの薄い板を重ねる(厚さは図の縮尺どおり)
 const SG=grp(GC,0,2.11,0),sm=[mt(0xc8ccd0,.85,.3),mt(0x9aa3aa,.85,.3)],shs=[];for(let i=0;i<20;i++){const o=lat(re(.13,.27,i*.05*GS,(i+1)*.05*GS),sm[i%2],SG,C.shim,45,270);shs.push(o)}
 // 羽根側(調整ナットで吊る)
 const GV=grp(),col=lat(re(.12,.26,2.15,2.23),C.shim,GV,cap,45,270),sp=new T.Shape(VL.map(([x,y])=>new T.Vector2(x*2,y*2)));const vg=new T.ExtrudeGeometry(sp,{depth:1,bevelEnabled:false});vg.rotateX(-Math.PI/2);mesh(vg,C.vane,GV);
 cy(.12,1.62,stm,GV,0,1.8,0);cy(.12,.55,stm,GV,0,-.27,0);
 cy(.24,.1,C.arm,GV,0,2.37,0);bx(.52,.08,.2,C.arm,GV,.36,2.37,0);cy(.24,.1,C.arm,GV,0,2.47,0);bx(.86,.08,.24,C.arm,GV,.55,2.47,0);bx(.06,.1,.06,C.arm,GV,.15,2.37,0).material=C.lock;
 cy(.035,.32,C.pin,GV,.5,2.43,0);cy(.055,.3,C.ecc,GV,.92,2.52,0);cy(.095,.05,C.ecc,GV,.95,2.68,.02);bx(.12,.06,1.25,C.ecc,GV,.95,2.62,-.66);
 // すきまゲージ(すき間を測る視点だけ)
 const gm=mt(0xf2c94c,.7,.3),GA=grp(),gg=[-.78,.78].flatMap(x=>[1,0].map(t=>({x,t,o:bx(.05,1,.55,gm,GA,x,0,.42)})));
 move=()=>{const s=st();GC.position.y=s.d*GS;bp.scale.y=Math.max(.05,1-(wr/2*GS)/.05);tp.scale.y=Math.max(.05,1-(wr/2*GS)/.05);
  GV.position.y=(s.gb-wr/2)*GS;GV.rotation.z=-Math.atan(tl*GS/CH);nut.rotation.y=th*RAD;nut.visible=lck.visible=!ad;col.visible=SG.visible=!!ad;shs.forEach((o,i)=>o.visible=i<Math.round(sh/.05));
  GA.visible=k.view===2;for(const q of gg){const dl=(q.x/CH)*tl,v=q.t?s.gt+dl:s.gb-dl,h=Math.max(.004,v*GS);q.o.scale.y=h;q.o.position.y=q.t?1+GV.position.y+(q.x*Math.sin(GV.rotation.z))+h/2:-wr/2*GS+h/2}};
 k.onview=()=>move();
 let t=0;const upd=dt=>{t+=dt;if(hot&&hotT>0){hotT-=dt;k.hot(C,[hot]);if(hotT<=0){hot=null;k.hot(C,[])}}move()};
 k.start(upd);move();window.__gd={k,st,set(o){if('md'in o)md=o.md;if('ad'in o)ad=o.ad;if('sh'in o)sh=o.sh;if('th'in o)th=o.th;if('wr'in o)wr=o.wr;if('tl'in o)tl=o.tl;ui()}}}
ui();let made=false;const go=()=>{if(!made&&cur==='gate'&&$('gd-st').clientWidth>50&&$('gd-st').clientHeight>50){made=true;make();k?.run()}};new ResizeObserver(go).observe($('gd-st'));const o=onShow.gate;onShow.gate=()=>{o?.();go();k?.run()}}
