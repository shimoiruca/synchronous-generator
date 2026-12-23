// 軸受と主軸まわりのページ: スラスト軸受、ガイド軸受、主軸封水装置、ブレーキとジャッキ、軸振れの監視
// 数値は考え方を示す例(回転部の重さ2.5 MN、パッド8枚、定格200 min⁻¹)
{const W=2.5,NP=8,AP=.35,MD=[
{n:'全体',k:[],t:'縦軸の水車発電機では、1本の主軸の上に発電機の回転子、下にフランシス水車のランナが付きます。主軸を、<strong>スラスト軸受</strong>が上下の向きに、<strong>ガイド軸受</strong>が横の向きに支えます。主軸が上カバーを貫く所は<strong>主軸封水装置</strong>で水を止め、回転子の下には止めるための<strong>ブレーキ</strong>があります。'},
{n:'スラスト軸受',k:['th','col'],t:'回る<strong>スラストカラー</strong>(鏡板)の下に、扇形の<strong>パッド</strong>を並べます。パッドは少し傾くことができ、すき間に油がくさびの形で引き込まれて、厚さ数十μmの<strong>油膜</strong>ができます。回転部の重さと、ランナを下へ押す水圧スラストを、この油膜で受けます。'},
{n:'ガイド軸受',k:['gd'],t:'主軸のまわりにパッドを並べ、軸が横へ振れないように支えます。発電機の上と下、水車の上に置くことが多く、それぞれ<strong>上部ガイド軸受</strong>、<strong>下部ガイド軸受</strong>、<strong>水車ガイド軸受</strong>と呼びます。'},
{n:'主軸封水装置',k:['seal'],t:'主軸が上カバーを貫く所から、水が発電機側へ漏れないように止めます。軸のまわりのリング(カーボンや樹脂)に、きれいな水を送って冷やし、潤滑します。少し漏れた水は、排水管で抜きます。'},
{n:'ブレーキとジャッキ',k:['brk'],t:'止めるときは、回転が定格の約3割まで下がってから、回転子の下面の<strong>制動環</strong>に、圧縮空気でブレーキのライニングを押し当てます。同じシリンダに高圧の油を送ると、回転子を少し持ち上げる<strong>ジャッキ</strong>になります。'}];
let md=0,F=1.2,n=1,hp=0,k=null,C={},tb=0,brk=0,jk=0;
const st=()=>{const L=W+F,p=L/(NP*AP),h=(hp&&n<.15?25:0)+48*Math.sqrt(Math.max(n,.0001))*Math.sqrt(1.5/p),T=35+28*n*Math.sqrt(p/1.5)+(n<.15&&!hp?18*(1-n/.15):0);return{L,p,h,T}};
$('bg-in').innerHTML=`<h1>軸受と主軸まわり</h1><p>回転部の重さと水の力を受ける軸受、水を止める封水装置、止めるときのブレーキを、主軸に沿って見ます。軸の振れを測って異常を見つけるしくみも扱います。</p><div id="bg-md" class="exm" role="group" aria-label="見る部分">${MD.map((m,i)=>`<button data-m="${i}">${m.n}</button>`).join('')}</div>
<div class="v3"><div><div id="bg-st" class="exs"><svg id="bg-ln" aria-hidden="true"></svg><p id="bg-no" hidden style="padding:20px;color:#fff">このブラウザでは3D表示(WebGL)を使えません。説明と図は見られます。</p></div><div id="bg-vw" class="exv" role="group" aria-label="視点"></div></div>
<div><div id="bg-say" class="exd"></div><div class="ctl" style="grid-template-columns:1fr 1fr"><label for="bg-f">水圧スラスト <output id="bg-f-v"></output><input type="range" id="bg-f" min="0" max="3" step=".1" value="1.2"></label><label for="bg-n">回転速度 <output id="bg-n-v"></output><input type="range" id="bg-n" min="0" max="100" step="5" value="100"></label></div>
<div class="exm" style="margin:6px 0"><button id="bg-hp" aria-pressed="false">高圧給油(起動のとき)</button><button id="bg-b">止める(ブレーキ)</button><button id="bg-j" aria-pressed="false">ジャッキで持ち上げる</button></div><p id="bg-w" class="say" role="status"></p></div></div><div id="bg-r" class="read"></div>
<div id="bg-pa"><h2>軸受の配置</h2><p>スラスト軸受を発電機の上に置き、回転部を上から吊る形を<b>普通形</b>(吊り形)、回転子の下に置いて下から支える形を<b>傘形</b>と呼びます。3Dは普通形の例です。</p><div class="scroll"><table><thead><tr><th></th><th>普通形</th><th>傘形</th></tr></thead><tbody><tr><th>スラスト軸受の位置</th><td>上部ブラケット(回転子の上)</td><td>下部ブラケットか上カバーの上(回転子の下)</td></tr><tr><th>向く機械</th><td>回転が速く、軸が長いもの</td><td>回転が遅く、直径の大きいもの</td></tr><tr><th>よい点</th><td>軸が振れにくい</td><td>機械の高さを低くでき、建屋も低くできる</td></tr></tbody></table></div></div>
<div id="bg-pb"><h2>スラスト軸受</h2><p>回転部の重さに、ランナを下へ押す水圧スラストが加わった荷重を、何枚かのパッドで分けて受けます。パッドは支点で少し傾き、回るカラーとの間に油がくさびの形で入り込んで圧力を持ち、金属どうしが触れない油膜になります。</p>
<table><tbody><tr><th>パッドの材料</th><td>鋼の台に、ホワイトメタルや樹脂を張る。樹脂の軸受を使う例も増えている</td></tr><tr><th>油の冷却</th><td>軸受は油の槽に浸かり、冷却器で油の熱を水へ逃がす</td></tr><tr><th>温度の監視</th><td>パッドと油の温度を測り、上がりすぎたら警報を出し、さらに上がれば止める</td></tr><tr><th>高圧給油(オイルリフタ)</th><td>止まっているときは油膜がない。起動と停止のときに、パッドの面から高圧の油を押し込んでカラーを浮かせ、起動の摩擦と傷みを減らす</td></tr></tbody></table>
<h3>揚水発電機の軸受</h3><p>揚水発電機は、起動と停止の回数が多く、発電と揚水で回る向きも逆になります。そのため、起動の摩擦を小さくする工夫が、とくに大切です。</p></div>
<div id="bg-pc"><h2>ガイド軸受</h2><p>主軸のまわりに、パッドか、筒の形の軸受を置きます。横の向きの力(磁気的な引き合いのかたより、水の力のかたより、アンバランス)を受けて、軸の振れを小さく保ちます。</p><table><tbody><tr><th>パッド形</th><td>パッドの1枚ずつを、すき間を調整してから固定する。すき間が大きいと軸が振れ、小さいと温度が上がる</td></tr><tr><th>水車ガイド軸受</th><td>油で潤滑するもののほか、水で潤滑する樹脂の軸受もある。油が川へ出るおそれがない</td></tr></tbody></table></div>
<div id="bg-pd"><h2>主軸封水装置</h2><p>主軸が上カバーを貫く所で、ランナ室の水が上へ漏れないように止めます。</p><table><tbody><tr><th>しくみ</th><td>軸のまわりに、カーボンや樹脂のリングを並べ、ばねで軸に押し付ける。すき間に清水を送り、冷やしながら潤滑する</td></tr><tr><th>封水</th><td>川の水は土砂を含むので、こした水や別の清水を送る。送水が止まると、リングが焼けたり、早くすり減ったりする</td></tr><tr><th>点検</th><td>漏れる水の量、リングのすり減り、封水の圧力と量を見る。止めている間の水止めに、空気でふくらむ止水シールを持つものもある</td></tr></tbody></table></div>
<div id="bg-pe"><h2>ブレーキとジャッキ</h2><p>止めるとき、ガイドベーンを閉じても、大きな回転部はなかなか止まりません。ゆっくり回り続けると、スラスト軸受の油膜が薄くなって傷むので、回転が定格の約3割まで下がったら、ブレーキで止めます。</p><table><tbody><tr><th>ブレーキ</th><td>下部ブラケットの上のシリンダに圧縮空気を送り、ライニングを回転子の下面の制動環に押し当てる</td></tr><tr><th>ジャッキ</th><td>同じシリンダに高圧の油を送り、回転子を数mm持ち上げる。長く止めた後の起動の前や、軸受の点検のときに使う</td></tr><tr><th>注意</th><td>回転が速いうちにかけると、ライニングと制動環が熱で傷む。ブレーキの粉が発電機の中を汚すので、集じん装置を付ける例もある</td></tr></tbody></table></div>
<div id="bg-pf"><h2>振動と軸振れの監視</h2><p>ガイド軸受の近くに、軸までの距離を測る<b>非接触の変位センサ</b>を、90°ずらして2個付けます。2つの信号を縦と横にとると、軸の中心が描く<b>軌跡</b>(オービット)が見えます。軌跡の形から、振れの原因を見分けます。</p><div id="bg-ob" class="exm" role="group" aria-label="振れの原因">${['正常','アンバランス','芯ずれ','部分負荷の渦'].map((s,i)=>`<button data-o="${i}">${s}</button>`).join('')}</div><div><svg id="bg-oc" role="img" aria-label="軸の中心の軌跡"></svg></div><p class="say" id="bg-os"></p>
<table><tbody><tr><th>回転と同じ周期</th><td>アンバランス、軸の曲がり。回転速度とともに大きくなる</td></tr><tr><th>回転の2倍の周期</th><td>軸の芯ずれ、継手のずれ</td></tr><tr><th>回転より遅い周期</th><td>部分負荷の吸出し管の渦(回転の約1/4〜1/3)。水圧の脈動と一緒に出る</td></tr><tr><th>保護</th><td>振れが大きくなると警報を出し、さらに大きくなると止める</td></tr></tbody></table></div>
<div id="bg-pg"><h2>計算してみる</h2><details><summary>問1 スラスト軸受のパッドの面圧</summary><p>回転部の重さが2.5 MN、水圧スラストが1.2 MNです。面積0.35 m²のパッド8枚で受けるとき、平均の面圧は何MPaですか。</p><p><b>答え 約1.3 MPa</b> $\\frac{(2.5+1.2)\\times10^6}{8\\times0.35}\\fallingdotseq1.32\\times10^6$ Pa。</p></details>
<details><summary>問2 ブレーキで止まるまでの時間</summary><p>回転部の慣性モーメントが $4\\times10^5$ kg·m²、定格回転速度200 min⁻¹です。定格の30%からブレーキをかけ、一定の制動トルク $2\\times10^5$ N·m で止めると、何秒で止まりますか。水と空気の抵抗は考えません。</p><p><b>答え 約12.6秒</b> $\\omega=0.3\\times\\frac{2\\pi\\times200}{60}\\fallingdotseq6.28$ rad/s。$t=\\frac{J\\omega}{T}=\\frac{4\\times10^5\\times6.28}{2\\times10^5}\\fallingdotseq12.6$ s。</p></details>
<details><summary>問3 軸振れの読み方</summary><p>直交する2つのセンサの軌跡が、直径0.24 mmのほぼ円で、回転と同じ周期でした。振れの両振幅はいくつで、何が疑われますか。</p><p><b>答え 両振幅0.24 mm。アンバランスや軸の曲がりが疑われる</b> 回転と同じ周期の円い軌跡は、回転に同期した力(アンバランス)の典型です。</p></details>
<p class="note">3Dの寸法と、面圧・油膜・温度の数値は、考え方を示す模式です。参考資料:<a href="https://www.hitachihyoron.com/jp/pdf/1962/11/1962_11_01.pdf">大形発電機用スラスト軸受の起動摩擦(日立評論 1962)</a>、<a href="https://www.hitachihyoron.com/jp/pdf/1974/12/1974_12_04.pdf">高速・大容量水車発電機のスラスト軸受と高圧オイルリフタ(日立評論 1974)</a>、<a href="https://www.giho.mitsubishielectric.co.jp/giho/pdf/2007/0710154.pdf">水車発電機の技術動向と樹脂軸受(三菱電機技報 2007)</a>、<a href="https://www.hitachihyoron.com/jp/pdf/1978/04/1978_04_07.pdf">水車の水潤滑軸受(日立評論 1978)</a>、<a href="https://patents.google.com/patent/JPS5936498B2/ja">ブレーキ兼ジャッキ装置(特公昭59-36498)</a>、<a href="https://patents.google.com/patent/US4378060">回転子の下面の制動環(US4378060)</a></p></div>`;
document.querySelectorAll('#bg-top p').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tex(e.innerHTML)});
// 軸の軌跡
let ob=0;function orb(){if(cur!=='bearing')return;const g=$('bg-oc'),S=260,c=S/2,sc=c*.8/.2;g.setAttribute('viewBox',`0 0 ${S} ${S}`);g.style.cssText='width:100%;max-width:300px;display:block;margin:auto';
 const f=[t=>[.02*Math.cos(t)+.005*Math.cos(3*t),.02*Math.sin(t)],t=>[.12*Math.cos(t),.1*Math.sin(t)],t=>[.07*Math.cos(t)+.06*Math.cos(2*t),.06*Math.sin(t)-.05*Math.sin(2*t)],t=>{const s=t*.3;return[.04*Math.cos(t)+.11*Math.cos(s),.04*Math.sin(t)+.1*Math.sin(s)]}][ob];
 const P=range(0,ob===3?Math.PI*2*10/.3*.3:Math.PI*4,400,t=>f(ob===3?t/.3*.3:t)).map(([x,y],i)=>(i?'L':'M')+(c+x*sc).toFixed(1)+' '+(c-y*sc).toFixed(1)).join('');
 g.innerHTML=`<circle cx="${c}" cy="${c}" r="${.15*sc}" fill="none" style="stroke:var(--red)" stroke-dasharray="5 4"/><path d="M${c} 8V${S-8}M8 ${c}H${S-8}" style="stroke:var(--grid)"/><path d="${P}" fill="none" stroke="#2f8fd8" stroke-width="2"/><text x="${c+.15*sc*.72}" y="${c-.15*sc*.72-6}" font-size="12" style="fill:var(--red)">警報</text><text x="${S-10}" y="${c-6}" text-anchor="end" font-size="12" class="s">X</text><text x="${c+6}" y="16" font-size="12" class="s">Y</text>`;
 $('bg-os').textContent=['小さくまとまった軌跡です。軸受のすき間の中で、静かに回っています。','回転と同じ周期の大きな楕円です。アンバランスや軸の曲がりが疑われます。','内側に小さな輪を持つ形(回転の2倍の成分)です。軸の芯ずれが疑われます。','回転より遅い周期で、中心が大きくさまよいます。部分負荷の吸出し管の渦が疑われます。'][ob];[...$('bg-ob').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===ob))}
$('bg-ob').onclick=e=>{const o=e.target.dataset.o;if(o!==undefined){ob=+o;orb()}};
function ui(){const M=MD[md],s=st();[...$('bg-md').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===md));$('bg-say').innerHTML=`<b>${M.n}</b>${M.t}`;
 $('bg-f-v').textContent=F.toFixed(1)+' MN';$('bg-n-v').textContent=Math.round(n*100)+'%';$('bg-hp').setAttribute('aria-pressed',!!hp);$('bg-j').setAttribute('aria-pressed',!!jk);
 $('bg-r').innerHTML=[['軸受の荷重',s.L.toFixed(1)+' MN'],['パッドの面圧',s.p.toFixed(2)+' MPa'],['油膜の厚さ',s.h<3?'ほぼ0(金属が触れる)':Math.round(s.h)+' μm'],['パッドの温度',Math.round(s.T)+' ℃'],['回転速度',Math.round(n*200)+' min⁻¹'],['ブレーキ',brk?'かけている':'外れている']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');
 $('bg-w').innerHTML=s.h<3?'<strong style="color:var(--red)">油膜がほとんどありません。</strong>止まっているか、とても遅い回転です。この状態で回すと、パッドが傷みます。高圧給油で浮かせます。':s.p>2?'面圧が高めです。水圧スラストを減らすには、バランスホールやバランス管が役立ちます。':brk?'回転が定格の約3割まで下がったので、ブレーキをかけています。':'油膜で浮いて、正常に回っています。'}
$('bg-md').onclick=e=>{const m=e.target.dataset.m;if(m===undefined)return;md=+m;ui();if(k){k.lock=true;k.set([0,1,2,3,4][md])}};
$('bg-f').oninput=e=>{F=+e.target.value;ui()};$('bg-n').oninput=e=>{n=+e.target.value/100;brk=0;ui()};$('bg-hp').onclick=()=>{hp=!hp;ui()};$('bg-j').onclick=()=>{jk=jk?0:1;if(jk){n=0;$('bg-n').value=0}ui()};
$('bg-b').onclick=()=>{tb=1;if(n<.05)n=1;md=4;ui();k?.set(4)};
function make(){
 const V=[['全体',[0,.6,0],14.2,[1,.3,1.5],1.1],['スラスト軸受',[0,3.05,0],4.2,[.7,.75,1.2],1.05],['ガイド軸受',[0,-1.2,0],4.5,[.8,.5,1.2],1.05],['主軸封水装置',[0,-2.05,0],3.6,[.8,.45,1.2],1.05],['ブレーキとジャッキ',[0,.75,0],6,[1,.35,1.2],1.05]];
 const LB=[['スラスト軸受',()=>[-1.3,3.05,.3],[0,1]],['スラストカラー(鏡板)',()=>[.9,3.15+jy(),.4],[1]],['パッド',()=>[.7,2.9,.5],[1],()=>`${NP}枚`],['油膜',()=>[-.5,2.99+jy()/2,.75],[1],()=>{const h=st().h;return h<3?'ほぼ0':Math.round(h)+' μm'}],['上部ガイド軸受',()=>[-.6,3.45,.2],[0,1],null,1],['下部ガイド軸受',()=>[-.7,.45,.3],[0,4],null,1],['水車ガイド軸受',()=>[-.75,-1.2,.3],[0,2]],['主軸封水装置',()=>[-.6,-2.05,.3],[0,3]],['封水(清水)',()=>[1.4,-1.75,.4],[3]],['排水',()=>[-1.3,-2.35,.2],[3],null,1],['回転子',()=>[-2.1,1.7,.5],[0,4]],['ブレーキ',()=>[1.9,.75,.6],[0,4],()=>brk?'かけている':jk?'ジャッキ':'外れている'],['制動環',()=>[-1.9,.95,.6],[4],null,1],['ランナ',()=>[.9,-3.1,.4],[0],()=>'フランシス水車'],['主軸',()=>[.3,2.3,.3],[0],null,1],['荷重',()=>[0,4.6,0],[0,1],()=>st().L.toFixed(1)+' MN']];
 k=K3('bg','bearing',V,LB);if(!k)return;const{T,mt,tr,mesh,bx,cy,lat,re,grp,lin,pts}=k;
 const S0=40,SL=280,cap=mt(0xe2492f,.2,.55),M=(key,c,m,r)=>C[key]=mt(c,m,r);M('th',0xb87333,.7,.35);M('col',0xcfd8d8,.8,.25);M('gd',0xb87333,.7,.35);M('seal',0x22262a,.2,.8);M('brk',0xe2a23b,.4,.5);
 const R=grp(),sh=mt(0xcfd8d8,.65,.28),jy=()=>jk?.06*(Math.min(1,jt)):0;let jt=0;
 cy(.25,7.6,sh,R,0,.8,0);
 // ランナ(簡略)と上カバー
 {const sc=.72,Y0=-2.95,P=q=>q.map(([r,y])=>[r*sc,y*sc+Y0]),rm=mt(0xc9a24a,.5,.38);lat(P([[.36,.66],[.66,.66],[.7,.44],[1.48,.44],[1.48,.3],[1.0,.28],[.66,.1],[.46,-.3],[.3,-.75],[.16,-.85],[.2,-.4],[.3,-.05],[.36,.3]]),rm,R);lat(P([[1.5,.2],[1.6,.2],[1.36,-.78],[1.26,-.78],[1.42,-.05]]),tr(0xc9a24a,.4),R);
  // 羽根13枚(クラウンとバンドの間のねじれた面)
  const C0=[[1.48,.28],[.62,.06],[.36,-.55]],B0=[[1.5,.15],[1.42,-.35],[1.3,-.76]],nu=10,nv=4;for(let b=0;b<13;b++){const a0=b/13*Math.PI*2,v=[],ix=[];for(let i=0;i<=nu;i++){const u=i/nu,h=u<.5?u*2:(u-.5)*2,c=u<.5?[C0[0][0]+(C0[1][0]-C0[0][0])*h,C0[0][1]+(C0[1][1]-C0[0][1])*h]:[C0[1][0]+(C0[2][0]-C0[1][0])*h,C0[1][1]+(C0[2][1]-C0[1][1])*h],bb=[B0[0][0]+(B0[2][0]-B0[0][0])*u,B0[0][1]+(B0[2][1]-B0[0][1])*u],th=a0+u*.75;for(let j=0;j<=nv;j++){const w=j/nv,r=(c[0]+(bb[0]-c[0])*w)*sc,y=(c[1]+(bb[1]-c[1])*w)*sc+Y0,tt=th+w*.12;v.push(r*Math.sin(tt),y,r*Math.cos(tt))}}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const q=i*(nv+1)+j;ix.push(q,q+nv+1,q+1,q+1,q+nv+1,q+nv+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();mesh(g,rm,R)}}lat(re(.3,1.9,-2.45,-2.3),tr(0x7d97a0,.4),k.scene,cap,S0,SL);
 // 主軸封水装置: 箱、リング、封水と排水の管
 lat([[.27,-2.3],[.55,-2.3],[.55,-1.85],[.27,-1.85]],mt(0x6f8590,.45,.45),k.scene,cap,S0,SL);for(let i=0;i<3;i++)lat(re(.25,.33,-2.22+i*.12,-2.15+i*.12),C.seal,k.scene,cap,S0,SL);
 const seg=(P,m)=>{for(let i=1;i<P.length;i++){const o=mesh(new T.BoxGeometry(1,.07,.07),m,k.scene);k.bar(o,P[i-1],P[i])}};const SW=[[1.6,-1.75,.3],[.6,-1.75,.3],[.45,-2.0,.2]],DR=[[-.45,-2.25,.2],[-1.4,-2.35,.2]];seg(SW,tr(0x2f8fd8,.35));seg(DR,tr(0x8fa7ae,.35));
 // 水車ガイド軸受
 lat([[.27,-1.4],[.75,-1.4],[.75,-1.0],[.27,-1.0]],tr(0x6f8590,.35),k.scene,cap,S0,SL);for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.2;if(a>S0*RAD&&a<(S0+SL)*RAD)bx(.06,.32,.2,C.gd,k.scene,.3*Math.sin(a),-1.2,.3*Math.cos(a)).rotation.y=a}
 // 発電機: 回転子、固定子、制動環、下部ブラケットとブレーキ、下部ガイド軸受
 const rot=grp(R);lat([[.25,1.0],[1.95,1.0],[1.95,2.4],[.25,2.4]],mt(0x8d9aa2,.5,.4),rot,cap,S0,SL);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;bx(.22,1.3,.06,mt(i%2?0xe2492f:0x2f8fd8,.4,.5),rot,1.97*Math.sin(a),1.7,1.97*Math.cos(a)).rotation.y=a}
 lat(re(1.6,1.95,.92,1.0),mt(0x9aa3aa,.85,.3),rot);lat(re(2.05,2.6,.95,2.45),tr(0x6f8590,.35),k.scene,cap,S0,SL);
 for(let i=0;i<4;i++){const a=i/4*Math.PI*2+.4;const o=bx(2.4,.18,.25,tr(0x4d606b,.45),k.scene,1.2*Math.sin(a),.35,1.2*Math.cos(a));o.rotation.y=a+Math.PI/2}
 const BK=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.2;cy(.12,.32,mt(0x4d606b,.5,.5),k.scene,1.78*Math.sin(a),.6,1.78*Math.cos(a));const p=cy(.13,.06,C.brk,k.scene,1.78*Math.sin(a),.8,1.78*Math.cos(a));BK.push(p)}
 lat([[.27,.3],[.7,.3],[.7,.62],[.27,.62]],tr(0x6f8590,.35),k.scene,cap,S0,SL);
 // 上部ブラケット、スラスト軸受(パッド、カラー)、上部ガイド軸受、油の槽
 for(let i=0;i<4;i++){const a=i/4*Math.PI*2+.4;const o=bx(4.8,.16,.24,tr(0x4d606b,.3),k.scene,0,3.8,0);o.rotation.y=a}
 const col=grp(R);lat(re(.25,1.0,3.0,3.12),C.col,col,cap,S0,SL);lat(re(.25,.42,3.12,3.6),C.col,col);
 const film=lat(re(.4,.95,2.985,3.0),new T.MeshBasicMaterial({color:0xf2c94c,transparent:true,opacity:.8,side:T.DoubleSide}),k.scene);
 for(let i=0;i<NP;i++){const a=(i+.5)/NP*Math.PI*2,g=grp(k.scene);g.rotation.y=a;if(a<S0*RAD||a>(S0+SL)*RAD)continue;mesh(new T.CylinderGeometry(.95,.95,.13,8,1,false,-.32,.64),C.th,g,0,2.92,0).geometry.translate(0,0,0);bx(.16,.1,.16,mt(0x4d606b,.5,.5),g,0,2.81,.68)}
 lat([[1.05,2.7],[1.15,2.7],[1.15,3.55],[1.05,3.55]],tr(0x6f8590,.3),k.scene,cap,S0,SL);lat([[.43,2.7],[1.05,2.7],[1.05,2.75],[.43,2.75]],tr(0x6f8590,.3),k.scene);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.2;if(a>S0*RAD&&a<(S0+SL)*RAD)bx(.06,.3,.18,C.gd,k.scene,.47*Math.sin(a),3.4,.47*Math.cos(a)).rotation.y=a}
 const oil=lat(re(.43,1.05,2.75,3.05),tr(0xf2c94c,.12),k.scene);
 const pp=pts(260,.1),cw=lin(0x56bccb),co=lin(0xf2c94c),cs=lin(0xffb35c);let t=0,ang=0;
 const along=(P,f)=>{const L=[];let tot=0;for(let i=1;i<P.length;i++){const d=Math.hypot(...P[i].map((v,j)=>v-P[i-1][j]));L.push(d);tot+=d}let x=f*tot;for(let i=0;i<L.length;i++){if(x<=L[i]){const u=x/L[i];return P[i].map((v,j)=>v+(P[i+1][j]-v)*u)}x-=L[i]}return P.at(-1)};
 const upd=dt=>{t+=dt;if(tb){n=Math.max(0,n-dt*(brk?.25:.08));if(n<.3&&n>0)brk=1;if(n<=0){tb=0;brk=0;n=0}$('bg-n').value=Math.round(n*100);if(Math.round(t*10)%3===0)ui()}
  jt=jk?Math.min(1,jt+dt):Math.max(0,jt-dt);R.position.y=jy();ang+=dt*2.2*n;R.rotation.y=ang;
  const s=st();film.material.color.copy(lin(s.h<3?0xe2492f:s.T>75?0xf28c28:0xf2c94c));film.scale.y=Math.max(.2,Math.min(2.5,s.h/40));
  BK.forEach(o=>{o.position.y=brk||jk?.89+jy():.8;o.material.emissive?.copy(lin(brk?0x802010:0))});
  let j=0;for(let i=0;i<26;i++){const p=along(SW,((i/26)+t*.4)%1);pp.put(j++,p[0],p[1],p[2],cw)}for(let i=0;i<8;i++){const p=along(DR,((i/8)+t*.3)%1);pp.put(j++,p[0],p[1],p[2],cw)}
  if(n>.02||hp)for(let i=0;i<90;i++){const a=i*2.4+ang*(hp&&n<.15?.2:1),r=.45+((i*.37)%1)*.48;pp.put(j++,r*Math.sin(a),2.99+jy()/2,r*Math.cos(a),co)}
  if(brk&&n>0)for(let i=0;i<40;i++){const a=(i%8)/8*Math.PI*2+.2,u=((i*.29+t*3)%1);pp.put(j++,1.78*Math.sin(a)+u*.3*Math.cos(a+ang),.92-u*.2,1.78*Math.cos(a)-u*.3*Math.sin(a+ang),cs)}
  for(;j<260;j++)pp.put(j,0,-99,0,cw);pp.up();k.hot(C,MD[md].k)};
 k.start(upd);window.__bg={k,set(o){if('md'in o){md=o.md;k.set(md)}if('F'in o)F=o.F;if('n'in o)n=o.n;if('hp'in o)hp=o.hp;if('jk'in o)jk=o.jk;if('stop'in o)tb=1;ui()},st}}
ui();let made=false;const go=()=>{if(!made&&cur==='bearing'&&$('bg-st').clientWidth>50&&$('bg-st').clientHeight>50){made=true;make();k?.run()}};new ResizeObserver(go).observe($('bg-st'));const o=onShow.bearing;onShow.bearing=()=>{o?.();go();k?.run();orb();ui()};addEventListener('resize',()=>{if(cur==='bearing')orb()})}
