// ランナのページ: ペルトン水車。ノズルの噴流がバケットを打つ衝動水車。ニードル弁で流量を、デフレクタで噴流をそらす
// 例: 有効落差500 m、ノズル2本、ピッチ円直径1.6 m、定格600 min⁻¹
{const HN=500,D=1.6,NR=600,MD=[
{n:'運転',t:'ノズルから出た水の噴流が、ランナの外周の<strong>バケット</strong>を打ちます。噴流はバケットの真ん中の仕切り(スプリッタ)で左右に分かれ、ほぼ逆向きに折り返して、その反動でランナを回します。水は大気中に出るので、ランナのまわりは水で満たされていません。'},
{n:'ニードル弁で絞る',t:'ノズルの中の<strong>ニードル弁</strong>(槍の形の弁)を前後に動かして、噴流の太さを変え、流量を調整します。噴流の速さは落差で決まるので、ほとんど変わりません。'},
{n:'負荷遮断(デフレクタ)',t:'発電機の負荷が急に切れると、<strong>デフレクタ</strong>が一瞬で噴流の前に入り、水をバケットからそらします。ランナの速度上昇を抑えながら、ニードル弁はゆっくり閉じて、水圧管の水撃を小さくします。'}];
let md=0,nd=.8,k=null,dfl=0,tm=0;
const cj=()=>.97*Math.sqrt(2*9.8*HN),u=()=>Math.PI*D*NR/60,Q=()=>2*nd*1.3;
$('pw-in').innerHTML=`<p><b>ペルトン水車</b>は、高い落差の水をノズルで噴流にして、ランナのバケットに当てる<b>衝動水車</b>です。フランシス水車が水の圧力と速さの両方を使うのに対し、ペルトン水車は噴流の速さだけを使います。</p><div id="pw-md" class="exm" role="group" aria-label="運転">${MD.map((m,i)=>`<button data-m="${i}">${m.n}</button>`).join('')}</div>
<div class="v3"><div><div id="pw-st" class="exs"><svg id="pw-ln" aria-hidden="true"></svg><p id="pw-no" hidden style="padding:20px;color:#fff">このブラウザでは3D表示(WebGL)を使えません。説明と図は見られます。</p></div><div id="pw-vw" class="exv" role="group" aria-label="視点"></div></div>
<div><div id="pw-say" class="exd"></div><div class="ctl"><label for="pw-n">ニードル弁の開度 <output id="pw-n-v"></output><input type="range" id="pw-n" min="0" max="100" step="5" value="80"></label></div><div class="exm"><button id="pw-go">負荷を遮断する</button></div></div></div><div id="pw-r" class="read"></div>
<div id="pw-pa"><h2>ペルトン水車のしくみ</h2><table><tbody><tr><th>ノズルとニードル弁</th><td>水圧管の水を噴流にする。ニードル弁で噴流の太さ(流量)を変える</td></tr><tr><th>バケット</th><td>おわんを2つ並べた形。真ん中のスプリッタで噴流を2つに分け、ほぼ逆向きに折り返す</td></tr><tr><th>デフレクタ</th><td>負荷遮断のとき、噴流をそらしてランナを守る。ニードル弁を急に閉じずにすむ</td></tr><tr><th>ノズルの数</th><td>横軸では1〜2本、縦軸では4〜6本を並べることが多い</td></tr><tr><th>ケーシング</th><td>水の飛び散りを受けるだけで、圧力はかからない。ランナは放水面より上に置く</td></tr></tbody></table>
<h3>いちばん効率のよい速さ</h3><p>噴流がバケットで逆向きに折り返され、出ていく水の速さがほぼ0になるとき、水のエネルギーを最も多く取り出せます。そのためには、バケットの速さ $u$ を噴流の速さ $c$ のおよそ半分にします(実際は0.45〜0.47倍程度)。</p><div class="key">$$c=c_v\\sqrt{2gH},\\qquad u\\fallingdotseq0.46\\,c$$</div></div>
<div id="pw-pb"><h2>フランシス水車との違い</h2><div class="scroll"><table><thead><tr><th></th><th>ペルトン水車</th><th>フランシス水車</th></tr></thead><tbody><tr><th>水の使い方</th><td>噴流の速さだけ(衝動水車)</td><td>圧力と速さ(反動水車)</td></tr><tr><th>向く落差</th><td>高い落差(数百m以上)、少ない流量</td><td>中くらいの落差、中くらいの流量</td></tr><tr><th>比速度</th><td>小さい(ノズル1本あたり十数〜二十数 m·kW)</td><td>大きい</td></tr><tr><th>吸出し管</th><td>ない。ランナの下の落差は使えない</td><td>ある。ランナの出口の圧力を下げて使う</td></tr><tr><th>部分負荷の効率</th><td>ノズルの本数を減らして運転でき、下がりにくい</td><td>大きく下がりやすい</td></tr><tr><th>傷み</th><td>土砂でバケットとニードル弁がすり減る</td><td>キャビテーションと土砂摩耗</td></tr></tbody></table></div></div>
<div id="pw-pc"><h2>デフレクタと水撃</h2><p>ニードル弁を急に閉じると、水圧管の水が急に止められて、大きな水撃が起きます。そこで負荷遮断のときは、まずデフレクタで噴流をそらしてランナの速度上昇を抑え、ニードル弁は水撃が小さくなるよう時間をかけて閉じます。速度の制御と水圧の制御を、2つの装置で分けて受け持つのが、ペルトン水車の特徴です。</p><p>3Dの「負荷を遮断する」で、デフレクタが先に入り、ニードル弁があとからゆっくり閉じる順序を見られます。</p></div>
<div id="pw-pd"><h2>計算してみる</h2><details><summary>問1 噴流の速さ</summary><p>有効落差500 m、速度係数0.97のとき、噴流の速さは何 m/s ですか。</p><p><b>答え 約96 m/s</b> $c=0.97\\sqrt{2\\times9.8\\times500}\\fallingdotseq96.0$ m/s。</p></details>
<details><summary>問2 ランナの回転速度</summary><p>問1の噴流で、バケットの速さを噴流の0.46倍にしたい。ピッチ円直径1.6 mのとき、回転速度は何 min⁻¹ ですか。</p><p><b>答え 約527 min⁻¹</b> $u=0.46\\times96.0\\fallingdotseq44.2$ m/s。$N=\\frac{60u}{\\pi D}=\\frac{60\\times44.2}{\\pi\\times1.6}\\fallingdotseq527$ min⁻¹。同期速度に合わせ、極数から500 min⁻¹などに決めます。</p></details>
<details><summary>問3 出力</summary><p>有効落差500 m、流量2.4 m³/s、効率0.90の水車の出力は何kWですか。</p><p><b>答え 約10,600 kW</b> $P=9.8\\times2.4\\times500\\times0.90\\fallingdotseq1.06\\times10^4$ kW。</p></details>
<p class="note">3Dは、横軸2本ノズルの例を簡単にした模式です。</p></div>`;
document.querySelectorAll('#pw-top p,#pw-top .key').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tex(e.innerHTML)});
function ui(){const M=MD[md];[...$('pw-md').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===md));$('pw-say').innerHTML=`<b>${M.n}</b>${M.t}`;$('pw-n-v').textContent=Math.round(nd*100)+'%';$('pw-n').value=Math.round(nd*100);
 $('pw-r').innerHTML=[['噴流の速さ',cj().toFixed(0)+' m/s'],['バケットの速さ',u().toFixed(0)+' m/s'],['速度比 u/c',(u()/cj()).toFixed(2)],['流量(2本)',Q().toFixed(2)+' m³/s'],['出力',dfl>.5?'0(噴流をそらしている)':(9.8*Q()*HN*.9/1000).toFixed(1)+' MW'],['デフレクタ',dfl>.5?'噴流の前':'退避']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('')}
$('pw-md').onclick=e=>{const m=e.target.dataset.m;if(m===undefined)return;md=+m;if(md===2){tm=0;dfl=0}ui();if(k){k.lock=true;k.set([0,1,2][md])}};$('pw-n').oninput=e=>{nd=+e.target.value/100;ui()};$('pw-go').onclick=()=>{md=2;tm=0;dfl=0;nd=nd||.8;ui();k?.set(2)};
function make(){
 const V=[['全体',[0,0,0],8,[.6,.35,1.4],1.1],['ノズルとニードル弁',[2.2,-1.2,0],3.6,[.6,.4,1.2],1.05],['デフレクタ',[1.6,-1.25,0],3.2,[.3,.6,1.2],1.05],['バケット',[0,-1.25,.0],2.6,[.2,-.2,1],1.05]];
 const LB=[['ランナ',()=>[-.2,.6,.4],[0]],['バケット',()=>[-.5,-1.35,.2],[0,3]],['ニードル弁',()=>[2.6,-1.25,.3],[1],()=>Math.round(nd*100)+'%'],['ノズル',()=>[3.2,-1.05,.3],[0,1]],['デフレクタ',()=>[1.75,-.95,.3],[0,2],()=>dfl>.5?'噴流の前':'退避'],['噴流',()=>[1.2,-1.4,.3],[0,1,2]],['スプリッタ',()=>[0,-1.62,.12],[3],null,1],['主軸',()=>[0,0,1.1],[0]]];
 k=K3('pw','runner',V,LB);if(!k)return;const{T,mt,tr,mesh,bx,cy,grp,lin,pts}=k;
 const R=grp(),st=mt(0xb9c4c6,.7,.3),bm=mt(0xc9a24a,.55,.35,{side:T.DoubleSide});
 mesh(new T.CylinderGeometry(1.15,1.15,.25,48),st,R).rotation.x=Math.PI/2;cy(.15,2.4,mt(0xcfd8d8,.65,.28),k.scene,0,0,.8,'z');
 // バケット18個: 半球2つを並べ、外向きに開く
 for(let i=0;i<18;i++){const a=i/18*Math.PI*2,g=grp(R);g.rotation.z=a;for(const s of[-1,1]){const h=mesh(new T.SphereGeometry(.2,16,10,0,Math.PI*2,0,Math.PI/2),bm,g,s*.13,1.38,0);h.rotation.set(0,0,Math.PI);h.scale.set(1,.7,.8);h.rotation.x=s*.25}bx(.03,.22,.3,bm,g,0,1.36,0)}
 // ノズル、ニードル、デフレクタ(噴流は下側を右から左へ: ランナの下端 y=-1.38 を接線方向に打つ)
 const JY=-1.38;const nz=cy(.2,1.0,mt(0x6f8590,.5,.45),k.scene,3.2,JY,0,'x');mesh(new T.ConeGeometry(.2,.4,24),mt(0x6f8590,.5,.45),k.scene,2.5,JY,0).rotation.z=Math.PI/2;
 const ndl=mesh(new T.ConeGeometry(.09,.5,20),mt(0xe2a23b,.5,.4),k.scene,2.4,JY,0);ndl.rotation.z=Math.PI/2;
 cy(.35,2.2,tr(0x8fa7ae,.35),k.scene,4.8,JY,0,'x');
 const dg=grp(k.scene,2.0,JY+.75,0),df=bx(.12,.8,.36,mt(0xe2492f,.5,.4),dg,0,-.4,0);
 const jt=cy(.08,1.0,tr(0x9fe6ff,.55),k.scene,1.8,JY,0,'x');
 const pp=pts(300,.07),cw=lin(0x9fe6ff);let t=0,ang=0;
 const upd=dt=>{t+=dt;if(md===2){tm+=dt;dfl=Math.min(1,tm/.25);if(tm>.6)nd=Math.max(0,nd-dt*.12);if(Math.round(t*10)%3===0)ui()}else dfl=Math.max(0,dfl-dt*2);
  dg.rotation.z=(1-dfl)*.9;const r=.04+.11*Math.sqrt(nd);ndl.position.x=2.25+(1-nd)*.15;jt.visible=nd>.02;jt.scale.set(r/.08,dfl>.5?.3:1,r/.08);jt.position.x=dfl>.5?2.15:1.8;
  const sp=md===2&&nd<.05?Math.max(0,1-tm*.05):1;ang+=dt*3*sp;R.rotation.z=-ang;
  let j=0;if(nd>.02)for(let i=0;i<300;i++){const f=((i*.618)+t*1.6)%1;let x,y,z;if(dfl>.5){x=2.3-f*1.4;y=JY-f*f*1.4;z=((i*.37)%1-.5)*.25}else if(f<.55){x=2.3-f/.55*2.2;y=JY+((i*.37)%1-.5)*r*1.4;z=((i*.53)%1-.5)*r*1.4}else{const g=(f-.55)/.45,s=i%2?1:-1;x=.1+g*.6;y=JY-.1-g*.4;z=s*(.18+g*.7)}pp.put(j++,x,y,z,cw)}
  for(;j<300;j++)pp.put(j,0,-99,0,cw);pp.up()};
 k.start(upd);window.__pw={k,set(o){if('md'in o){md=o.md;if(md===2){tm=0;dfl=0}}if('nd'in o)nd=o.nd;ui()}}}
ui();let made=false;const go=()=>{if(!made&&cur==='runner'&&$('pw-st').clientWidth>50&&$('pw-st').clientHeight>50){made=true;make();k?.run()}};new ResizeObserver(go).observe($('pw-st'));const o=onShow.runner;onShow.runner=()=>{o?.();go();k?.run()}}
