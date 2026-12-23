// 軸受のページ: 方式の違いを詳しく見る。スラスト軸受、ガイド軸受、主軸封水装置、ブレーキとジャッキの、それぞれの方式を3Dで比べる
// 寸法と動きは、しくみを見せるための模式(すき間や持ち上げ量は大きく描いている)
{const IT=[
{n:'スラスト軸受',T:[
 {n:'ピボット支持',t:'パッドの1枚ずつを、下から<strong>ピボット</strong>(支点)で支えます。パッドは支点のまわりに少し傾くことができ、回るカラーとの間に油がくさびの形で入って油膜ができます。各パッドの高さは決まっているので、カラーが少し傾くと、近い側のパッドに荷重が集まります。',a:['カラーをまっすぐ回す','カラーを少し傾ける'],g:'しくみが簡単で、パッドの傾きが自由',c:'据え付けの水平と、パッドの高さをそろえる調整が大切'},
 {n:'釣合いレバー式',t:'パッドの下に<strong>上のレバー</strong>、その間に<strong>下のレバー</strong>を交互に並べ、シーソーのように組みます。カラーが傾いたり、パッドの高さに差があったりしても、レバーが動いてパッドの高さが追いかけ、荷重が<strong>どのパッドにも等しく</strong>分かれます。',a:['カラーをまっすぐ回す','カラーを少し傾ける'],g:'荷重が自然にそろう。据え付けの少しの誤差を吸収する',c:'部品が多く、軸受の高さが高くなる'},
 {n:'ばね床支持',t:'パッドを、決まった支点ではなく、たくさんの小さな<strong>ばね</strong>の上に載せます(ばね床)。ばねが荷重に合わせて縮み、パッドの面が油膜の圧力に合わせて少したわむので、大きなパッドでも圧力が平らにそろいます。大形の水車発電機で使われます。',a:['カラーをまっすぐ回す','カラーを少し傾ける'],g:'大きな荷重と、大きなパッドに向く',c:'ばねの高さのばらつきや、へたりの管理が必要'}]},
{n:'ガイド軸受',T:[
 {n:'パッド形',t:'主軸のまわりにパッドを並べ、外側の<strong>調整ボルト</strong>(くさび)で1枚ずつ押さえます。組み立てのときに、軸とパッドのすき間を測りながらボルトで合わせます。軸受は油の槽に浸かっています。',a:['すき間がちょうどよい','すき間が大きすぎる','すき間が小さすぎる'],g:'すき間を1枚ずつ合わせられ、軸の芯を出しやすい',c:'すき間が大きいと軸が振れ、小さいと温度が上がる'},
 {n:'筒形(スリーブ)',t:'2つに割った<strong>筒形の軸受</strong>で、軸を囲みます。内面に斜めの溝があり、軸が回ると、油が粘りで引きずられて溝を上がり、下の槽から自然に油が送られます(<strong>自己ポンプ</strong>)。',a:['止まっている','回っている'],g:'形が簡単で、油を送るポンプがいらない例もある',c:'すき間を1か所ずつ調整できない。大きな軸では油の温度が上がりやすい'},
 {n:'水潤滑の樹脂軸受',t:'水車ガイド軸受で、油の代わりに<strong>水</strong>で潤滑します。軸に巻いたステンレスのスリーブのまわりに、樹脂の<strong>板(ステーブ)</strong>を並べ、板の間の溝に、こした水を流します。',a:['水を送っている','水が止まった'],g:'油を使わないので、川へ油が出るおそれがない。油の槽と冷却器がいらない',c:'水が止まると、すぐに温度が上がって傷む。水のろ過が大切'}]},
{n:'主軸封水装置',T:[
 {n:'カーボンリング',t:'軸のまわりに、いくつかに割った<strong>カーボンのリング</strong>を何段か重ね、外側の<strong>ガータばね</strong>で軸へ締め付けます。段と段の間に、川の水より少し高い圧力の<strong>封水</strong>(こした清水)を送り、土砂を含む川の水が入らないようにします。',a:['封水を送っている','封水が止まった'],g:'軸の振れについていきやすい。昔から多く使われている',c:'封水が止まると、土砂が入ってリングと軸のスリーブが削れる'},
 {n:'端面シール',t:'軸に付けた<strong>回るリング</strong>の面に、止まっている<strong>シールリング</strong>を、ばねで上から押し当てます。軸に沿った向きの面で水を止めるので、<strong>軸方向シール</strong>とも呼びます。面と面の間の薄い水の膜で、潤滑と冷却をします。',a:['封水を送っている','封水が止まった'],g:'漏れが少なく、大きな軸に向く。軸のスリーブが削れない',c:'面の平らさが大切。軸が上下に動く量を吸収できる作りにする'},
 {n:'グランドパッキン',t:'編んだ<strong>パッキン</strong>のリングを箱(パッキン箱)に詰め、<strong>パッキン押さえ</strong>をボルトで締めて、軸に押し付けます。水車で最初に使われた方式で、小さな水車に残っています。',a:['締め付けがゆるい','ちょうどよい','締めすぎ'],g:'構造が簡単で、締め付けで漏れを調整できる',c:'少し漏らすのが正しい状態。締めすぎると、熱で焼けて軸を傷める'},
 {n:'止水シール(保守用)',t:'封水装置の下に、ゴムの<strong>ふくらむシール</strong>を置きます。止めているときに空気(または水)を送ると、ふくらんで軸に押し付き、水を止めます。ランナ室の水を抜かずに、上の封水装置を点検できます。',a:['運転中(しぼんでいる)','止めて、空気を送る'],g:'水を抜かずに、封水装置の部品を交換できる',c:'軸が回っているときに、ふくらませてはいけない'}]},
{n:'ブレーキとジャッキ',T:[
 {n:'空気ブレーキ',t:'回転子の下面の<strong>制動環</strong>の下に、シリンダを並べます。圧縮空気を送るとピストンが上がり、<strong>ライニング</strong>(摩擦材)が制動環に押し当たって止めます。空気を抜くと、<strong>戻しばね</strong>でライニングが下がります。',a:['外している','空気を送ってかける'],g:'構造が簡単で、停電でも空気だめの空気で使える',c:'ライニングがすり減り、その粉が発電機の中を汚す'},
 {n:'ブレーキ兼ジャッキ',t:'同じシリンダに、空気の代わりに<strong>高圧の油</strong>を送ると、回転子ごと数mm<strong>持ち上げる</strong>ジャッキになります。持ち上げたら、<strong>ロックナット</strong>を下ろして、油の圧力を抜いても下がらないようにします。',a:['下ろしている','油を送って持ち上げる','ロックナットで支える'],g:'1台でブレーキとジャッキを兼ね、場所をとらない',c:'油と空気の配管の切り替えを確かにする。持ち上げは止まっているときだけ'},
 {n:'電気ブレーキ',t:'発電機を系統から切り離したあと、固定子の巻線の出口を<strong>短絡</strong>し、界磁に電流を流します。回転子が回ると巻線に定格ほどの電流が流れ、その<strong>銅損(I²R)</strong>で回転のエネルギーを熱に変えて減速します。',a:['運転','電気ブレーキをかける'],g:'ライニングがすり減らず、粉も出ない。高い回転からかけられる',c:'回転が遅くなると効きが弱いので、最後は機械ブレーキで止める'}]}];
let it=0,ty=[0,0,0,0],ac=0,k=null,sp=1,tm=0;
const cT=()=>IT[it].T[ty[it]];
// スラスト: パッドの荷重(平均を1)。カラーの傾きに対し、ピボットは偏り、釣合いはそろい、ばねは半分
const load=i=>{const a=(i+.5)/8*Math.PI*2,d=ac&&it===0?Math.cos(a):0;return 1+[.55,0,.25][ty[0]]*d};
$('bq-in').innerHTML=`<p>軸受、封水装置、ブレーキには、いくつかの方式があります。部分ごとに方式を切り替えて、作りと動きの違いを比べます。</p><div id="bq-md" class="exm" role="group" aria-label="部分">${IT.map((m,i)=>`<button data-m="${i}">${m.n}</button>`).join('')}</div>
<div class="v3"><div><div id="bq-st" class="exs"><svg id="bq-ln" aria-hidden="true"></svg><p id="bq-no" hidden style="padding:20px;color:#fff">このブラウザでは3D表示(WebGL)を使えません。説明と表は見られます。</p></div><div id="bq-vw" class="exv" role="group" aria-label="視点"></div></div>
<div><div id="bq-ty" class="exm" role="group" aria-label="方式"></div><div id="bq-say" class="exd"></div><div id="bq-ac" class="exm" role="group" aria-label="操作" style="margin:6px 0"></div><p id="bq-w" class="say" role="status"></p></div></div><div id="bq-r" class="read"></div>
<div id="bq-pa"><h2>スラスト軸受の方式</h2><div class="scroll"><table><thead><tr><th></th><th>ピボット支持</th><th>釣合いレバー式</th><th>ばね床支持</th></tr></thead><tbody><tr><th>パッドの支え</th><td>1か所の支点</td><td>支点の下にレバーを交互に組む</td><td>たくさんのばね</td></tr><tr><th>カラーが傾いたとき</th><td>近い側のパッドに荷重が集まる</td><td>パッドの高さが追いかけ、荷重がそろう</td><td>ばねが縮み、荷重の差が小さくなる</td></tr><tr><th>パッドの形</th><td>支点のまわりに傾く</td><td>支点のまわりに傾く</td><td>決まった支点がなく、面が少したわむ</td></tr></tbody></table></div><p>パッドの面には、ホワイトメタル(バビット)のほか、<b>PTFE</b>などの樹脂を張る例もあります。高圧給油(オイルリフタ)は、どの方式とも組み合わせます。</p><p class="note">釣合いレバー式は、上下のレバーの接点を通して荷重を隣へ伝える作りです。ばね床支持は、ばねの上に支えられて決まった支点がないパッドです。ばね床の軸受を、独立したパッドの軸受に取り替えた例も報告されています。</p></div>
<div id="bq-pb"><h2>ガイド軸受の方式</h2><div class="scroll"><table><thead><tr><th></th><th>パッド形</th><th>筒形(スリーブ)</th><th>水潤滑の樹脂軸受</th></tr></thead><tbody><tr><th>潤滑</th><td>油の槽</td><td>油(溝による自己ポンプ)</td><td>こした水</td></tr><tr><th>すき間の調整</th><td>パッドごとにボルトで合わせる</td><td>軸受を作るときに決まる</td><td>板の厚さと取り付けで決まる</td></tr><tr><th>使われる所</th><td>発電機と水車のガイド軸受</td><td>小・中形の機械</td><td>水車ガイド軸受</td></tr><tr><th>気をつけること</th><td>すき間の大小で、振れと温度が変わる</td><td>油の温度と量</td><td>水が止まらないように監視する</td></tr></tbody></table></div></div>
<div id="bq-pc"><h2>主軸封水装置の方式</h2><div class="scroll"><table><thead><tr><th></th><th>カーボンリング</th><th>端面シール</th><th>グランドパッキン</th></tr></thead><tbody><tr><th>止める面</th><td>軸の外周(半径方向)</td><td>軸に直角な面(軸方向)</td><td>軸の外周(半径方向)</td></tr><tr><th>押し付け</th><td>ガータばね</td><td>軸方向のばね、または水の圧力</td><td>パッキン押さえのボルト</td></tr><tr><th>封水</th><td>段の間に、川の水より高い圧力で送る</td><td>面の間の水膜を作る</td><td>土砂を入れないために送る</td></tr><tr><th>傷み方</th><td>リングと軸のスリーブのすり減り</td><td>面のすり減り</td><td>パッキンが固くなり、軸のスリーブが削れる</td></tr></tbody></table></div><p><b>止水シール(保守用)</b>は、これらの下に置く補助のシールです。止めているときだけふくらませます。</p></div>
<div id="bq-pd"><h2>ブレーキの方式</h2><div class="scroll"><table><thead><tr><th></th><th>空気ブレーキ</th><th>ブレーキ兼ジャッキ</th><th>電気ブレーキ</th></tr></thead><tbody><tr><th>止める力</th><td>ライニングと制動環の摩擦</td><td>ライニングと制動環の摩擦(ブレーキのとき)</td><td>短絡した巻線の銅損</td></tr><tr><th>かける回転速度</th><td>低い回転(例:定格の約3割)から</td><td>同じ</td><td>高い回転から。最後は機械ブレーキ</td></tr><tr><th>ほかの役目</th><td>なし</td><td>油で回転子を持ち上げる</td><td>なし</td></tr><tr><th>気をつけること</th><td>ライニングの粉と熱</td><td>空気と油の切り替え、ロックの確認</td><td>界磁と短絡の操作の順序</td></tr></tbody></table></div><p>起動と停止の多い揚水発電機では、ライニングの摩耗と粉を減らすため、電気ブレーキを使う例があります。</p></div>
<div id="bq-pe"><h2>参考資料</h2><p class="note">3Dの寸法、すき間、持ち上げ量、温度の表し方は、しくみを見せるための模式です。<br>スラスト軸受:<a href="https://uk.comsol.com/paper/download/151405/borras_presentation.pdf">ばね床支持のパッド(Luleå工科大学、COMSOL 2012)</a>、<a href="https://uwspace.uwaterloo.ca/handle/10012/587">大形のばね床スラスト軸受の実験(ウォータールー大学)</a>、<a href="https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5046864">釣合いレバー(US5046864)</a>、<a href="https://www.renewableenergyworld.com/?p=728924961">ばね床軸受の取り替え例(Renewable Energy World)</a><br>ガイド軸受:<a href="https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4892419">調整ボルトで押さえるパッド(US4892419)</a>、<a href="https://patents.google.com/patent/US4764034A/en">自己ポンプの軸受(US4764034A)</a>、<a href="https://koreascience.kr/article/JAKO201307651681210.pdf">水潤滑のガイド軸受(International Journal of Fluid Machinery and Systems)</a><br>封水装置:<a href="https://thordonbearings.com/docs/default-source/hydro-power/technical-papers/hydro-turbine-main-shaft-axial-seals-of-elastic-polymer---principle-practice.pdf">半径方向と軸方向のシール(Thordon)</a>、<a href="https://www.renewableenergyworld.com/?p=728922532">パッキンからカーボンリングへ(Renewable Energy World)</a>、<a href="https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4746268">水力機械の端面シール(US4746268)</a>、<a href="https://www.energy-xprt.com/products/axial-turbine-seal-for-hydroelectric-turbines-and-large-water-pumps-1066834">ふくらむ保守用シール(Environmental XPRT)</a><br>ブレーキ:<a href="https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4720666">電気ブレーキ装置(US4720666)</a>、<a href="https://patents.google.com/patent/JPS5936498B2/ja">ブレーキ兼ジャッキ装置(特公昭59-36498)</a></p></div>`;
// ボタンは選び直したときだけ作り直す(動いている間に作り直すと、押した瞬間に消えて押せない)
let bk='';function btn(){const M=cT(),key=it+'/'+ty[it];if(key!==bk){bk=key;$('bq-ty').innerHTML=IT[it].T.map((x,i)=>`<button data-t="${i}">${x.n}</button>`).join('');$('bq-ac').innerHTML=M.a.map((x,i)=>`<button data-a="${i}">${x}</button>`).join('')}
 [...$('bq-md').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===it));[...$('bq-ty').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===ty[it]));[...$('bq-ac').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===ac))}
function ui(){const M=cT();btn();
 $('bq-say').innerHTML=`<b>${M.n}</b>${M.t}<br><span class="s">よい点:</span>${M.g}<br><span class="s">気をつけること:</span>${M.c}`;
 const tt=ty[it];let R=[],w='';
 if(it===0){const L=range(0,7,8,i=>load(i));R=[['カラーの傾き',ac?'少し傾いている':'なし'],['いちばん重いパッド',Math.round(Math.max(...L)*100)+'%'],['いちばん軽いパッド',Math.round(Math.min(...L)*100)+'%']];w=ac?['支点の高さは動かないので、カラーが近づいた側のパッドに荷重が集まります(赤)。','レバーが動いてパッドの高さが追いかけ、荷重がそろいます。','ばねが縮んで、荷重の差が小さくなります。'][tt]:'荷重は8枚のパッドに等しく分かれています(平均を100%として表示)。'}
 if(it===1){if(tt===0){R=[['すき間',['約0.2 mm','約0.5 mm','約0.05 mm'][ac]],['軸の振れ',['小さい','大きい','小さい'][ac]],['パッドの温度',['ふつう','ふつう','高い'][ac]]];w=['すき間は、軸の振れと温度の両方を見て決めます。','軸が軸受の中で大きく動き、振れが大きくなります。','油膜が薄く、パッドの温度が上がります(赤)。'][ac]}
  if(tt===1){R=[['潤滑','油'],['油の流れ',ac?'溝を上がる':'止まっている']];w=ac?'軸が回ると、油が溝を伝って上がり、上から槽へ戻ります。':'止まっているときは、油は槽にたまっています。'}
  if(tt===2){R=[['潤滑','水'],['水の流れ',ac?'止まった':'流れている'],['板の温度',ac?'急に上がる':'ふつう']];w=ac?'<strong style="color:var(--red)">水が止まると、板がすぐに熱を持ちます。</strong>水の量と圧力を監視し、止まったら機械を止めます。':'水が板の間の溝を流れ、潤滑と冷却をしています。'}}
 if(it===2){if(tt<2){R=[['封水',ac?'止まった':'送っている'],['入る水',ac?'川の水(土砂)':'清水だけ'],['シールの温度',ac?'上がる':'ふつう']];w=ac?'封水が止まると、土砂を含む川の水が入り、シールの面と軸を削ります。':['封水は、手前の管からハウジングの溝に入って軸のまわりを回り、ランタンリングの8つの穴を通って軸に出ます。そこから上下に分かれ、川の水より少し高い圧力で土砂を押し返します。','封水は、手前の管からシールリングのまわりの部屋に入り、シールリングの外側を下りて、回るリングとの面の間へ入ります。面の間の薄い水の膜が、潤滑と冷却をします。'][tt]}
  if(tt===2){R=[['締め付け',['ゆるい','ちょうどよい','締めすぎ'][ac]],['漏れ',['多い','少し(正しい)','ない'][ac]],['パッキンの温度',['ふつう','ふつう','高い'][ac]]];w=['漏れが多すぎます。少しずつ締めます。','少し漏れて、パッキンを冷やしています。これが正しい状態です。封水は、パッキンの間の<b>ランタンリング</b>から軸に入ります。','漏れがなく、摩擦の熱でパッキンが焼け、軸を傷めます(赤)。'][ac]}
  if(tt===3){R=[['軸',ac?'止まっている':'回っている'],['シール',ac?'ふくらんで軸に押し付いた':'しぼんでいる']];w=ac?'水が止まったので、上の封水装置を点検できます。':'運転中はしぼませて、軸に触れないようにします。'}}
 if(it===3){R=[['回転速度',Math.round(sp*100)+'%']];if(tt===0){R.push(['ブレーキ',ac?'かけている':'外れている']);w=ac?'ライニングが制動環に押し当たり、熱と粉が出ます。':'戻しばねで、ライニングが下がっています。'}
  if(tt===1){R.push(['回転子',['下りている','持ち上がった','ロックナットで支えている'][ac]]);w=['シリンダは空気のブレーキとして待っています。','高圧の油で、回転子が持ち上がりました(大きく描いています)。','ロックナットで支えたので、油の圧力を抜いても下がりません。'][ac]}
  if(tt===2){R.push(['巻線',ac?(sp>.12?'短絡して電流が流れている':'電気ブレーキを切った'):'系統につながっている']);w=ac?(sp>.12?'巻線の銅損で、回転のエネルギーを熱に変えています(橙)。':'遅くなると効きが弱いので、最後は機械ブレーキで止めます。'):'系統につながって運転しています。'}}
 $('bq-r').innerHTML=R.map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');$('bq-w').innerHTML=w}
const pick=()=>{ac=0;sp=1;tm=0;ui();if(k){k.show();k.set(it);if(still)k.snap()}};
$('bq-md').onclick=e=>{const m=e.target.dataset.m;if(m===undefined)return;it=+m;if(k)k.lock=true;pick()};
$('bq-ty').onclick=e=>{const t=e.target.dataset.t;if(t===undefined)return;ty[it]=+t;pick()};
$('bq-ac').onclick=e=>{const a=e.target.dataset.a;if(a===undefined)return;ac=+a;tm=0;if(it===3&&ac===1&&ty[3]!==1)sp=1;ui();if(still&&k)k.snap()};
function make(){
 const V=[['スラスト軸受',[0,.3,0],5.2,[1,.55,1.3],1.05],['ガイド軸受',[0,0,0],4.2,[1,.8,1.3],1.05],['主軸封水装置',[0,-.1,0],3.6,[1,.7,1.3],1.05],['ブレーキとジャッキ',[-.3,.5,1.5],4.0,[1.3,.55,1],1.05]];
 const BX=-2.6,BZ=.3,SA=25*Math.PI/180,SX=Math.sin(SA),SZ=Math.cos(SA),on=(i,t)=>()=>it===i&&ty[i]===t?'':null,L=(n,p,i,t,v)=>[n,()=>p,[i],t<0?(v||null):()=>it===i&&ty[i]===t?(v?v():''):null];
 const LB=[L('カラー(回る)',[-1.1,.7,.5],0,-1),L('パッド',[1.2,.48,.5],0,-1,()=>'8枚'),L('ピボット(支点)',[.6,.25,.75],0,0),L('上のレバー',[.75,.22,.6],0,1),L('下のレバー',[-.75,.1,.6],0,1),L('ばね床',[.7,.18,.6],0,2),L('軸受の台',[-1.3,-.15,.5],0,-1),
  L('主軸',[0,1.2,.45],1,-1),L('パッド',[.55,.3,.2],1,0),L('調整ボルト',[.85,0,.3],1,0),L('油の槽',[-.8,-.5,.6],1,0),L('筒形の軸受',[.55,.3,.2],1,1),L('油の溝',[-.4,.1,.4],1,1),L('油の槽',[-.8,-.55,.5],1,1),L('樹脂の板',[.55,.3,.2],1,2),L('ステンレスのスリーブ',[-.45,.55,.1],1,2),L('潤滑の水',[-.5,-.5,.3],1,2),
  L('主軸',[0,1.0,.42],2,-1),L('カーボンリング',[.45,.25,.3],2,0),L('ガータばね',[.53,-.05,.2],2,0),L('封水の入口',[1.4*SX,-.2,1.4*SZ],2,0),L('ハウジングの溝',[.55*Math.sin(-.5),-.2,.55*Math.cos(-.5)],2,0),L('ランタンリングの穴',[.45*Math.sin(.2),-.13,.45*Math.cos(.2)],2,0,()=>'8か所'),L('川の水',[.4,-.8,.3],2,0),L('回るリング',[.7,-.33,.3],2,1),L('シールリング',[.6,-.18,.4],2,1),L('押しばね',[.65,0,.3],2,1),L('封水の入口',[1.4*SX,-.05,1.4*SZ],2,1),L('シールリングの外側を下りる',[.81*Math.sin(-.4),-.12,.81*Math.cos(-.4)],2,1),L('面の間へ',[.62*Math.sin(-.15),-.295,.62*Math.cos(-.15)],2,1),L('パッキン',[.47,-.5,.3],2,2),L('封水の入口',[1.4*SX,-.285,1.4*SZ],2,2),L('ランタンリング',[.45*Math.sin(-.3),-.285,.45*Math.cos(-.3)],2,2),L('パッキン押さえ',[.7,.15,.4],2,2),L('締め付けボルト',[.88,.5,.1],2,2),L('ふくらむシール',[.5,0,.3],2,3),L('空気',[1.3,0,.3],2,3),
  L('制動環',[-.6,.82,1.9],3,-1),L('ライニング',[.2,.56,1.85],3,0),L('ピストン',[.2,.3,1.85],3,0),L('戻しばね',[.2,.1,1.95],3,0),L('圧縮空気',[.6,-.3,1.8],3,0),L('ロックナット',[.25,.4,1.85],3,1),L('高圧の油',[.6,-.3,1.8],3,1),L('固定子の巻線',[-1.85,1.15,1.15],3,2),L('回転子の磁極',[-.4,1.3,1.95],3,2),L('短絡用の遮断器',[BX,2.05,BZ],3,2)];
 k=K3('bq','bearing',V,LB);if(!k)return;const{T,mt,tr,mesh,bx,cy,lat,re,grp,pts,lin}=k,RD=Math.PI/180;
 const cap=mt(0xb5604c,.2,.6),stl=mt(0x8d9aa2,.55,.4),sh=mt(0xcfd8d8,.65,.28),cu=()=>mt(0xb87333,.6,.38),blk=mt(0x22262a,.2,.8),G=[[],[],[],[]],IG=[];
 for(let i=0;i<4;i++){IG.push(grp());for(let j=0;j<IT[i].T.length;j++)G[i].push(grp(IG[i]))}
 const mark=(p,r,y,n,c=0x4d606b)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2;bx(.05,.03,.18,mt(c,.4,.5),p,r*Math.sin(a),y,r*Math.cos(a)).rotation.y=a}};
 const helix=(r,y0,y1,turns,tube,m,p)=>{const P=[];for(let i=0;i<=turns*24;i++){const a=i/24*Math.PI*2;P.push(new T.Vector3(r*Math.cos(a),y0+(y1-y0)*i/(turns*24),r*Math.sin(a)))}return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),turns*24,tube,6),m,p)};
 // ── スラスト軸受 ──
 const I0=IG[0],RC=grp(I0);cy(.3,2.4,sh,I0,0,1.4,0);lat(re(.3,1.45,.58,.76),tr(0xcfd8d8,.16),RC);mark(RC,.95,.775,8);lat(re(.45,1.5,-.25,-.1),stl,I0,cap,40,280);
 const PD=[[],[],[]];
 const pad=(p,a,h,m)=>{const g=grp(p);g.rotation.y=a;const tg=grp(g,0,0,.95),inn=grp(tg,0,0,-.95);lat(re(.55,1.35,0,h),m,inn,null,-17,34);return{g,tg,inn}};
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2,m=cu(),P=pad(G[0][j],a,j===2?.1:.15,m);P.m=m;PD[j].push(P);
  if(j===0){P.inn.position.y=.4;cy(.06,.48,stl,P.g,0,.13,.95);mesh(new T.SphereGeometry(.08,16,10),stl,P.g,0,.38,.95)}
  if(j===1){P.inn.position.y=.4;cy(.06,.06,stl,P.tg,0,.37,0);P.up=bx(.5,.06,.14,mt(0x6f8590,.5,.4),P.g,0,.31,.95);const lg=grp(G[0][j]);lg.rotation.y=a+Math.PI/8;const fl=grp(lg,0,.17,.95);P.lo=bx(.5,.06,.14,mt(0x4d606b,.5,.4),fl,0,0,0);P.fl=fl;bx(.08,.12,.1,stl,lg,0,.05,.95)}
  if(j===2){P.inn.position.y=.42;lat(re(.58,1.32,-.04,0),stl,P.inn,null,-16,32);P.sp=[];for(const r of[.7,.92,1.14])for(const d of[-.2,-.1,0,.1,.2]){const o=cy(.035,1,mt(0x8fa7ae,.6,.35),P.g,r*Math.sin(d),0,r*Math.cos(d)-.95+.95,'y',8);P.sp.push(o)}}}
 // ── ガイド軸受 ──
 const I1=IG[1],SH1=grp(I1);cy(.45,2.4,sh,SH1,0,0,0);mark(SH1,.455,.6,10,0x6f8590);
 // パッド形
 const GP=[];lat(re(.95,1.12,-.5,.45),tr(0x6f8590,.35),G[1][0],cap,40,280);lat(re(.5,1.12,-.6,-.5),tr(0x6f8590,.35),G[1][0]);const oil0=lat(re(.48,.95,-.5,-.1),tr(0xf2c94c,.18),G[1][0]);
 for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2,g=grp(G[1][0]);g.rotation.y=a;const s=grp(g),m=cu();lat(re(.47,.6,-.32,.32),m,s,null,-15,30);cy(.045,.38,stl,g,0,0,.79,'z');bx(.12,.12,.06,stl,g,0,0,.62);GP.push({s,m})}
 // 筒形
 lat(re(.47,.62,-.42,.42),tr(0xb87333,.45),G[1][1],null,2,176);lat(re(.47,.62,-.42,.42),tr(0xb87333,.45),G[1][1],null,182,176);lat(re(.62,.68,-.42,.42),stl,G[1][1],cap,40,280);lat(re(.46,1.0,-.75,-.6),tr(0x6f8590,.35),G[1][1]);const oil1=lat(re(.46,1.0,-.6,-.42),tr(0xf2c94c,.3),G[1][1]);
 for(let i=0;i<4;i++)helix(.468,-.42+i*0,.42,.5,.012,mt(0x7a4a1e,.4,.5),G[1][1]).rotation.y=i*Math.PI/2;
 // 水潤滑
 const SV=[];lat(re(.455,.47,-.5,.5),mt(0xe6ecee,.8,.2),G[1][2]);lat(re(.66,.8,-.5,.5),tr(0x6f8590,.35),G[1][2],cap,40,280);for(let i=0;i<14;i++){const a=i/14*Math.PI*2,m=mt(0x2a2f33,.1,.7);bx(.14,.9,.12,m,G[1][2],.56*Math.sin(a),0,.56*Math.cos(a)).rotation.y=a;SV.push(m)}
 // ── 主軸封水装置 ──
 const I2=IG[2],SH2=grp(I2);cy(.4,2.2,sh,SH2,0,.1,0);mark(SH2,.405,.7,10,0x6f8590);lat(re(.42,1.6,-.75,-.62),tr(0x7d97a0,.45),I2);
 // カーボンリング
 const CR=[];lat(re(.6,.85,-.6,.55),stl,G[2][0],cap,40,280);for(let r=0;r<3;r++){const y=-.48+r*.36;for(let s=0;s<6;s++){const m=mt(0x2c3034,.2,.75);lat(re(.4,.5,y,y+.2),m,G[2][0],null,s*60+2,56);CR.push(m)}mesh(new T.TorusGeometry(.51,.018,8,48),mt(0x9aa3aa,.7,.3),G[2][0],0,y+.1,0).rotation.x=Math.PI/2}
 const sw=(p,y,r0,r1,rg,rl)=>{const g=grp(p);g.rotation.y=SA;cy(.05,1.65-r0,tr(0x2f8fd8,.55),g,0,y,(1.65+r0)/2,'z');cy(.035,r0-r1,tr(0x2f8fd8,.7),g,0,y,(r0+r1)/2,'z');if(rg){lat(re(rg[0],rg[1],y-.05,y+.05),tr(0x2f8fd8,.4),p);lat(re(rl,rg[0],y-.07,y+.07),tr(0x9aa3aa,.45),p);for(let h=0;h<8;h++){const a=h/8*Math.PI*2+.2,o=grp(p);o.rotation.y=a;cy(.022,rg[0]-.39,mt(0x2f8fd8,.2,.4),o,0,y,(rg[0]+.39)/2,'z')}}};
 sw(G[2][0],-.2,.85,.6,[.5,.6],.41);
 // 端面シール
 const RR=grp(G[2][1]);lat(re(.4,.88,-.42,-.3),mt(0xcfd8d8,.7,.25),RR);mark(RR,.7,-.295,8);const FS=[];for(let s=0;s<6;s++){const m=mt(0x2c3034,.2,.75);lat(re(.5,.8,-.29,-.17),m,G[2][1],null,s*60+2,56);FS.push(m)}
 lat(re(.46,.88,.08,.2),stl,G[2][1],cap,40,280);lat(re(.82,.88,-.6,.08),tr(0x6f8590,.35),G[2][1]);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;helix(.035,-.17,.08,4,.008,mt(0x9aa3aa,.7,.3),G[2][1]).position.set(.65*Math.sin(a),0,.65*Math.cos(a))}sw(G[2][1],-.05,.88,.82);
 // グランドパッキン
 const PK=[];lat(re(.42,.78,-.62,.0),tr(0x6f8590,.4),G[2][2],cap,40,280);for(let r=0;r<4;r++){if(r===2)continue;const m=mt(0x8a6a3a,.1,.85);lat(re(.4,.56,-.6+r*.13,-.49+r*.13),m,G[2][2],cap,40,280);PK.push(m)}sw(G[2][2],-.285,.78,.56,[.47,.56],.41);
 const GF=grp(G[2][2]);lat(re(.41,.56,0,.18),stl,GF,cap,40,280);lat(re(.41,1.0,.18,.28),stl,GF,cap,40,280);for(const a of[Math.PI/2,-Math.PI/2])cy(.04,.9,mt(0x6f7a80,.7,.3),G[2][2],.9*Math.sin(a),-.05,.9*Math.cos(a));
 // 止水シール
 lat([[.42,-.3],[.75,-.3],[.75,.3],[.42,.3],[.42,.15],[.65,.15],[.65,-.15],[.42,-.15]],stl,G[2][3],cap,40,280);const TB=mesh(new T.TorusGeometry(.56,.07,12,48),mt(0x222428,.1,.8),G[2][3]);TB.rotation.x=Math.PI/2;cy(.04,.6,tr(0xe8f4f8,.6),G[2][3],1.05,0,0,'x');
 // ── ブレーキとジャッキ ──
 const I3=IG[3],RB=grp(I3);lat(re(1.55,2.05,.62,.74),mt(0x9aa3aa,.85,.3),RB);mark(RB,1.8,.745,24,0x5d6b72);lat(re(1.55,2.05,.74,1.3),tr(0x8d9aa2,.25),RB);
 const cyl=(p,col)=>{lat(re(.17,.21,-.35,.35),tr(0x8fa7ae,.3),p);lat(re(0,.21,-.4,-.35),stl,p);const ps=grp(p);cy(.165,.1,stl,ps,0,0,0);cy(.06,.4,stl,ps,0,.2,0);const sh=bx(.42,.05,.3,blk,ps,0,.44,0);bx(.42,.04,.3,stl,ps,0,.4,0);const fl=lat(re(0,.165,-.35,-.05),tr(col,.4),p);bx(.7,.08,.5,stl,p,0,-.44,0);return{ps,fl,sh}};
 const C0=grp(G[3][0],0,0,1.8),c0=cyl(C0,0xe8f4f8),SG=grp(C0,0,.33,0);helix(.12,-.26,0,5,.012,mt(0x9aa3aa,.7,.3),SG);cy(.04,.9,tr(0xe8f4f8,.6),G[3][0],.45,-.3,1.8,'x');
 const C1=grp(G[3][1],0,0,1.8),c1=cyl(C1,0xf2c94c);const NUT=mesh(new T.CylinderGeometry(.27,.27,.08,6),mt(0xe2a23b,.5,.4),C1,0,.4,0);cy(.04,.9,tr(0xf2c94c,.6),G[3][1],.45,-.3,1.8,'x');
 const C2=grp(G[3][2],0,0,1.8),c2=cyl(C2,0xe8f4f8);const ST=lat(re(2.15,2.45,.8,1.4),stl,G[3][2],cap,-100,80),CL=[];for(let i=0;i<9;i++){const a=(-96+i*9)*RD,m=mt(0xb87333,.6,.38);bx(.06,.62,.1,m,G[3][2],2.12*Math.sin(a),1.1,2.12*Math.cos(a)).rotation.y=a;CL.push(m)}
 const PL=grp(RB);for(let i=0;i<24;i++){const a=i/24*Math.PI*2;bx(.12,.5,.2,mt(i%2?0xe2492f:0x2f8fd8,.4,.5),PL,1.98*Math.sin(a),1.05,1.98*Math.cos(a)).rotation.y=a}
 const BRK=bx(.3,.18,.2,mt(0x4d606b,.5,.5),G[3][2],BX,1.95,BZ),BL=bx(.04,.18,.04,mt(0xe2a23b,.5,.4),G[3][2],BX,2.1,BZ);for(let i=0;i<3;i++){const o=mesh(new T.BoxGeometry(1,.02,.02),mt(0x6f7a80,.5,.4),G[3][2]);k.bar(o,[BX-.08+i*.08,1.86,BZ],[-2.05+i*.1,1.42,.85-i*.12])}
 k.show=()=>{PL.visible=ty[3]===2;IG.forEach((g,i)=>{g.visible=i===it;G[i].forEach((x,j)=>x.visible=j===ty[i])});};
 const pp=pts(400,.06),cb=lin(0x56bccb),cy_=lin(0xf2c94c),cr=lin(0x8a6a3a),cw=lin(0xe8f4f8),cs=lin(0xffb35c),hot=lin(0xe2492f),warm=lin(0xf28c28),blue=lin(0x2f8fd8),cool=lin(0x56bccb);let t=0,ang=0;
 const heat=(m,x)=>{m.emissive.copy(x>0?hot:new T.Color(0));m.emissiveIntensity=x*1.4;m.userData.x=x};
 const pipe=(y,r0)=>{for(let i=0;i<30;i++){const f=((i*.618)+t*.5)%1,r=1.6-f*(1.6-r0);put(r*SX,y,r*SZ,blue)}},flow=(y,rg,r0)=>{pipe(y,rg);for(let i=0;i<40;i++){const f=((i*.37)+t*.35)%1,sg=i%2?1:-1,a=SA+sg*f*Math.PI;put(rg*Math.sin(a),y,rg*Math.cos(a),blue)}for(let i=0;i<32;i++){const a=(i%8)/8*Math.PI*2+.2,f=((i*.29)+t*.6)%1,r=rg-f*(rg-.41);put(r*Math.sin(a),y,r*Math.cos(a),blue)}for(let i=0;i<50;i++){const f=((i*.37)+t*.4)%1,a=i*1.7,sg=i%2?1:-1;put(.405*Math.sin(a),y+sg*f*.4,.405*Math.cos(a),blue)}};let j=0,put;
 const upd=dt=>{t+=dt;tm+=dt;if(still&&!dt){tm=9;if(it===3)sp=ac?(ty[3]===2?.05:0):1}const tt=ty[it];j=0;put=(x,y,z,c)=>{if(j<400)pp.put(j++,x,y,z,c)};
  if(it===0){ang+=dt*1.6;RC.rotation.y=ang;const th=ac?.03:0;RC.rotation.x=th;
   PD[tt].forEach((P,i)=>{const a=(i+.5)/8*Math.PI*2,dy=-th*.95*Math.cos(a)*[0,1,.5][tt],L0=load(i);P.inn.position.y=(tt===2?.42:.4)+dy;P.tg.rotation.z=-.05;
    const q=Math.max(0,Math.min(1,(L0-.6)/.8));P.m.color.copy(lin(0x2f8fd8)).lerp(lin(0xf2c94c),Math.min(1,q*2)).lerp(lin(0xe2492f),Math.max(0,q*2-1));
    if(tt===1){P.up.position.y=.31+dy}
    if(tt===1){const b=PD[1][(i+1)%8],ab=(i+1.5)/8*Math.PI*2,dyb=-th*.95*Math.cos(ab);P.fl.rotation.z=Math.atan2(dy-dyb,.5)*1.4}
    if(tt===2){const h=.38+dy;P.sp.forEach((o,s)=>{o.scale.y=h;o.position.y=h/2})}});
   for(let i=0;i<120;i++){const a=i*.31+ang,r=.6+((i*.37)%1)*.7;put(r*Math.sin(a),.57,r*Math.cos(a),cy_)}}
  if(it===1){const spin=tt===1?ac:1;ang+=dt*2*spin;SH1.rotation.y=ang;let ox=0,oz=0;
   if(tt===0){const c=[.02,.07,.008][ac];GP.forEach((P,i)=>{P.s.position.z=[0,.04,-.012][ac];heat(P.m,ac===2?.5+.5*Math.sin(t*4)**2:0)});ox=c*Math.cos(t*3.3);oz=c*Math.sin(t*3.3);SH1.position.set(ox,0,oz);oil0.visible=true;for(let i=0;i<80;i++){const a=i*.41+ang,r=.47+((i*.29)%1)*.45;put(r*Math.sin(a),-.15-((i*.17)%1)*.3,r*Math.cos(a),cy_)}}
   else SH1.position.set(0,0,0);
   if(tt===1&&ac)for(let i=0;i<120;i++){const f=((i*.618)+t*.35)%1,a=i%4*Math.PI/2+f*Math.PI+ang*.2;if(f<.85){put(.47*Math.cos(a),-.42+f/.85*.84,.47*Math.sin(a),cy_)}else{const g=(f-.85)/.15;put(.66*Math.cos(a),.42-g*.84,.66*Math.sin(a),cy_)}}
   if(tt===2){SV.forEach(m=>heat(m,ac?Math.min(1,tm/1.5):0));if(!ac)for(let i=0;i<140;i++){const a=(Math.floor(i/10)+.5)/14*Math.PI*2,f=((i*.137)+t*.6)%1;put(.53*Math.sin(a),.5-f*1.0,.53*Math.cos(a),blue)}}}
  if(it===2){const spin=tt===3?(ac?0:1):1;ang+=dt*2*spin;SH2.rotation.y=ang;
   if(tt<2){const Ms=tt===0?CR:FS;Ms.forEach(m=>heat(m,ac?Math.min(1,tm/2)*.8:0));if(tt===1)RR.rotation.y=ang;
    if(!ac){if(tt===0)flow(-.2,.55,.6);else{pipe(-.05,.82);for(let i=0;i<40;i++){const f=((i*.37)+t*.35)%1,sg=i%2?1:-1,a=SA+sg*f*Math.PI;put(.81*Math.sin(a),-.05-Math.min(1,f*3)*.12,.81*Math.cos(a),blue)}for(let i=0;i<40;i++){const a=i/40*Math.PI*2,f=((i*.29)+t*.5)%1,r=.8-f*.36;put(r*Math.sin(a),-.295,r*Math.cos(a),blue)}}}
    for(let i=0;i<70;i++){const f=((i*.29)+t*.3)%1,a=i*2.1,top=ac?Math.min(.5,tm*.15):-.5;const y=-.95+f*(top+.95);put((.41+((i*.13)%1)*.05)*Math.sin(a),y,(.41+((i*.13)%1)*.05)*Math.cos(a),cr)}}
   if(tt===2){GF.position.y=[.06,0,-.05][ac];PK.forEach(m=>heat(m,ac===2?Math.min(1,tm/2)*.8:0));flow(-.285,.52,.56);const nd=[60,10,0][ac];for(let i=0;i<nd;i++){const f=((i*.618)+t*.6)%1,a=i*2.4,r=.42+f*.5;put(r*Math.sin(a),.32-f*f*1.0,r*Math.cos(a),blue)}}
   if(tt===3){const f=ac?Math.min(1,tm/1.5):0;TB.scale.set(1-.15*f,1-.15*f,1+.6*f);if(ac&&tm<2)for(let i=0;i<40;i++){const g=((i*.618)+t*.9)%1;put(1.35-g*.6,0,0,cw)}for(let i=0;i<50;i++){const g=((i*.29)+t*.3)%1,a=i*2.1,top=ac?-.25:.5;put(.41*Math.sin(a),-.95+g*(top+.95),.41*Math.cos(a),cr)}}}
  if(it===3){let brake=0,lift=0;
   if(tt===0){if(ac){sp=Math.max(0,sp-dt*.12);brake=1}const pz=brake?.15:0;c0.ps.position.y=pz;c0.fl.scale.y=brake?1.6:1;SG.scale.y=(.26-pz)/.26}
   if(tt===1){if(ac){sp=0}lift=ac?Math.min(1,tm/1.2)*.1:0;if(ac===2)lift=.1;const pz=ac?.15+lift:0;c1.ps.position.y=pz;NUT.position.y=ac===2?.39+.19*(1-Math.min(1,tm)):.33+pz;c1.fl.scale.y=ac===1?1.8:1;c1.fl.visible=ac!==2}
   if(tt===2){if(ac){if(sp>.12){sp=Math.max(0,sp-dt*.16);CL.forEach(m=>heat(m,.8));BL.rotation.z=0;BL.position.x=BX}else{sp=Math.max(0,sp-dt*.12);brake=1;CL.forEach(m=>heat(m,Math.max(0,(m.userData.x||0)-dt*.4)))}}else{CL.forEach(m=>heat(m,0));BL.rotation.z=.6;BL.position.x=BX+.05}c2.ps.position.y=brake?.15:0}
   RB.position.y=lift;ang+=dt*1.2*sp;RB.rotation.y=ang;
   if(brake&&sp>0)for(let i=0;i<60;i++){const u=((i*.29+t*3)%1),s=i%2?1:-1;put(s*u*.35,.6-u*.25,1.8+((i*.37)%1-.5)*.3,cs)}
   if(ac&&tm<1.5&&tt!==2)for(let i=0;i<40;i++){const g=((i*.618)+t*.9)%1;put(.9-g*.7,-.3,1.8,tt===1?cy_:cw)}
   if(Math.round(t*10)%3===0)ui()}
  for(;j<400;j++)pp.put(j,0,-99,0,cb);pp.up()};
 k.show();k.start(upd);window.__bq={k,set(o){if('it'in o)it=o.it;if('ty'in o)ty[it]=o.ty;pick();if('ac'in o){ac=o.ac;tm=o.tm??0;ui();if(still)k.snap()}}}}
ui();let made=false;const go=()=>{if(!made&&cur==='bearing'&&$('bq-st').clientWidth>50&&$('bq-st').clientHeight>50){made=true;make();k?.run()}};new ResizeObserver(go).observe($('bq-st'));const o=onShow.bearing;onShow.bearing=()=>{o?.();go();k?.run()}}
