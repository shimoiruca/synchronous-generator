// 圧油装置のページ: 安全弁のしくみを3Dの断面で。ばねの力と圧力の釣り合い、吹出しと吹止まり
// 弁座の直径20 mm、吹下り5%の模式。油の弁は圧力に応じて開く逃し弁の性質もあるが、ここでは開閉の差が見えるようにしている
{let p=2.3,ps=2.6,open=false,lift=0,auto=false,at=0,k=null;const D=20,A=Math.PI*D*D/4,BD=.05,pr=()=>ps*(1-BD);
$('rv-in').innerHTML=tex(`<p>圧油装置の<b>安全弁</b>は、圧力が設定値を超えると自動で開き、油を集油槽へ逃がして、タンク・配管・ポンプを守ります。圧力継電器やアンローダが働かないとき(コイルの断線など)の、最後の守りです。断面の3Dで、ばねと圧力の釣り合いを見られます。コイルの断線で安全弁が働くまでの流れは、<a href="#oilunit">「圧油装置」</a>の「アンローダの動き」で断線を入れると見られます。</p>
<div class="v3"><div><div id="rv-st" class="exs"><svg id="rv-ln" aria-hidden="true"></svg><p id="rv-no" hidden style="padding:20px;color:#fff">このブラウザでは3D表示(WebGL)を使えません。説明と図は見られます。</p></div><div id="rv-vw" class="exv" role="group" aria-label="視点"></div></div>
<div><div class="ctl"><label>入口の圧力 <output></output><input type="range" id="rv-p" min="2.0" max="2.9" step=".01" value="2.3"></label><label>設定圧力(調整ねじ) <output></output><input type="range" id="rv-s" min="2.5" max="2.8" step=".01" value="2.6"></label></div>
<div id="rv-md" class="exm" role="group" aria-label="操作"><button data-a="1">圧力を上げてから下げる</button><button data-a="0">止める</button></div>
<div><svg id="rv-g" style="width:100%;display:block" role="img" aria-label="圧力と弁の開き"></svg></div><p id="rv-w" class="say" role="status"></p></div></div><div id="rv-r" class="read"></div>
<div id="rv-a"><h2>部品と働き</h2><table><tbody><tr><th>ノズルと弁座</th><td>入口の圧力を受ける口。先端の弁座に弁体が押し付けられて、ふだんは油を通さない</td></tr><tr><th>弁体と弁体ホルダー</th><td>弁座をふさぐふた。ホルダーのすそが、開いたときに油を受ける小部屋(ハドリング室)をつくる</td></tr><tr><th>吹下り調整リング</th><td>ノズルのまわりのリング。上下させるとハドリング室の形が変わり、吹止まりの圧力が変わる</td></tr><tr><th>弁棒と案内</th><td>弁体をまっすぐ上下させる</td></tr><tr><th>ばねとばね受け</th><td>弁体を弁座へ押し付ける。この力が、開く圧力を決める</td></tr><tr><th>調整ねじと止めナット</th><td>上のばね受けを押し下げ、ばねを縮める量を変えて設定圧力を合わせる。合わせたら止めナットで固定する</td></tr><tr><th>キャップ</th><td>調整ねじを覆い、封印して、勝手に設定を変えられないようにする</td></tr></tbody></table>
<h3>開く圧力は、ばねの力で決まる</h3><div class="key">$$pA\\ \\geqq\\ F_s=kx_0\\qquad\\Rightarrow\\qquad p_{\\text{set}}=\\dfrac{kx_0}{A}$$</div>
<p>$p$ は入口の圧力、$A$ は弁座の面積、$k$ はばね定数、$x_0$ は閉じているときのばねの縮み量です。調整ねじを締めると $x_0$ が増え、設定圧力が上がります。弁座の直径が20 mmなら $A=\\dfrac{\\pi\\times20^2}{4}\\fallingdotseq314\\ \\mathrm{mm^2}$ で、2.6 MPaでは約820 Nの力で押し上げます。</p></div>
<div id="rv-b"><h2>吹出しと吹止まり</h2><p>いったん開くと、油が弁体ホルダーの下に広がって、押し上げる面積が弁座より大きくなります。そのため、設定圧力より低くなっても、しばらく開いたままです。閉じる圧力を<b>吹止まり圧力</b>、設定圧力との差を<b>吹下り</b>といいます。</p>
<div class="key">$$\\text{吹下り}=p_{\\text{set}}-p_{\\text{吹止まり}}$$</div>
<table><tbody><tr><th>吹下りが小さすぎる</th><td>開いてすぐ閉じ、また開く、をくり返す(チャタリング)。弁座が傷み、配管が振動する</td></tr><tr><th>吹下りが大きすぎる</th><td>圧力が下がりすぎるまで開いたままで、油を余計に逃がす</td></tr></tbody></table>
<p>主に気体に使う<b>安全弁</b>は、設定圧力で一気に大きく開きます。主に液体に使う<b>逃し弁(レリーフ弁)</b>は、設定圧力で開き始め、圧力が上がるのに合わせて開きを増やします。油を逃がす弁には逃し弁の性質があります。この教材では、開閉の違いが見えるように、開くときに大きく開き、吹止まりで閉じる動きとしています。</p></div>
<div id="rv-c"><h2>圧油装置での役目と点検</h2><ul><li><b>設定</b>:アンローダが無負荷に切り替える上限の圧力より少し高く、タンクや配管が耐えられる圧力より低くします(この教材では上限2.5 MPa、安全弁2.6 MPa)。</li><li><b>大きさ</b>:アンローダが働かず、ポンプの油が全部来ても、圧力が上がり続けない量を逃がせる大きさにします。</li><li><b>働いたら</b>:安全弁が開いたのは、圧力継電器・電磁弁・アンローダのどこかが働かなかったしるしです。原因を調べます。</li><li><b>点検</b>:吹出し試験で設定圧力を確かめ、キャップの封印を確かめます。弁座から少しずつ漏れると、油が集油槽へ戻り続け、ポンプの補給の回数が増えます。</li></ul><p>圧油タンクは圧力容器なので、タンクそのものにも安全弁を付けることがあります。</p></div>
<div id="rv-e"><h2>参考資料</h2><p class="note">寸法と吹下りの値は模式です。<br><a href="https://www.venn.co.jp/content/download/6550/143080/file/3.安全弁編.pdf">安全弁と逃し弁の違い(ベン)</a>、<a href="https://www.venn.co.jp/content/download/21330/373221/file/1_sf-17_1_SF-17カタログ.pdf">吹出し圧力と吹下り(ベン)</a>、<a href="https://patents.google.com/patent/JPH0972443A/ja">ばね式安全弁の吹出しと吹止り(JPH0972443A)</a>、<a href="https://dam.bakerhughes.com/m/297f2f644411c808/original/PRV-Basics-1-Valve-Magazine-2023-Fall-Issue.pdf">ばね式安全弁のハドリング室と調整リング(Valve Magazine)</a>、<a href="https://www.powermotiontech.com/hydraulic-valves/excessive-blowdown-leads-relief-valve-slowdowns?page=1">吹下りとチャタリング(Power &amp; Motion)</a></p></div>`);
const out=(id,v)=>$(id).previousElementSibling.textContent=v,tgt=()=>open?Math.max(.15,Math.min(1,.45+(p-ps)/(.1*ps)*.55)):0;
function step(){if(!open&&p>=ps)open=true;if(open&&p<pr())open=false}
function ui(){out('rv-p',p.toFixed(2)+' MPa');out('rv-s',ps.toFixed(2)+' MPa');$('rv-p').value=p;[...$('rv-md').children].forEach(b=>b.setAttribute('aria-pressed',(b.dataset.a==='1')===auto));
 const Fp=p*A,Fs=ps*A*(1+.25*lift);
 $('rv-r').innerHTML=[['入口の圧力',p.toFixed(2)+' MPa'],['設定圧力',ps.toFixed(2)+' MPa'],['吹止まり圧力',pr().toFixed(2)+' MPa'],['弁座で押し上げる力 pA',Fp.toFixed(0)+' N'],...(lift>.02?[['ハドリング室で増える力',Math.max(0,Fs-Fp).toFixed(0)+' N']]:[]),['ばねの力',Fs.toFixed(0)+' N'],['弁の開き',(lift*100).toFixed(0)+'%']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');
 $('rv-w').innerHTML=open?(p>=ps?`<b>吹出し</b>:圧力が設定圧力 ${ps.toFixed(2)} MPa を超え、押し上げる力がばねの力に勝って弁体が上がりました。油が出口から集油槽へ流れ、圧力の上がりを止めます。`:`<b>開いたまま</b>:圧力は設定より下がりましたが、弁体ホルダーの下にも圧力がかかっているので、吹止まり圧力 ${pr().toFixed(2)} MPa までは開いています。`):(p>=pr()&&p<ps?`<b>閉</b>:吹止まり圧力と設定圧力の間です。閉じた状態から来たので、設定圧力に届くまでは開きません。`:`<b>閉</b>:ばねの力が押し上げる力より大きく、弁体が弁座に押し付けられています。`);
 const sv=$('rv-g'),w=Math.max(260,sv.clientWidth);if(!sv.clientWidth)return;const X0=2.0,X1=2.9,L=44,h=190,X=v=>L+(v-X0)/(X1-X0)*(w-L-12),Y=v=>h-28-v*(h-48),up=range(X0,X1,90,x=>[x,x<ps?0:Math.max(.15,Math.min(1,.45+(x-ps)/(.1*ps)*.55))]),dn=range(X1,X0,90,x=>[x,x<pr()?0:Math.max(.15,Math.min(1,.45+(x-ps)/(.1*ps)*.55))]),P=a=>'M'+a.map(q=>X(q[0]).toFixed(1)+' '+Y(q[1]).toFixed(1)).join('L');
 sv.setAttribute('viewBox',`0 0 ${w} ${h}`);sv.style.height=h+'px';sv.innerHTML=`${[0,.5,1].map(v=>`<path d="M${L} ${Y(v)}H${w-12}" stroke="var(--grid)"/><text class="s" x="${L-6}" y="${Y(v)+4}" font-size="12" text-anchor="end">${v*100}</text>`).join('')}${[2.0,2.2,2.4,2.6,2.8].map(v=>`<text class="s" x="${X(v)}" y="${h-10}" font-size="12" text-anchor="middle">${v.toFixed(1)}</text>`).join('')}
 <path d="${P(dn)}" fill="none" stroke="var(--c3)" stroke-width="2.2" stroke-dasharray="6 4"/><path d="${P(up)}" fill="none" stroke="var(--c2)" stroke-width="2.6"/><path d="M${X(ps)} 14V${h-28}" stroke="var(--red)" stroke-dasharray="4 4"/><path d="M${X(pr())} 14V${h-28}" stroke="var(--c3)" stroke-dasharray="2 4"/>
 <text x="${X(ps)+4}" y="24" font-size="12" fill="var(--red)">設定</text><text x="${X(pr())-4}" y="24" font-size="12" fill="var(--c3)" text-anchor="end">吹止まり</text><text class="s" x="4" y="14" font-size="12">開き [%]</text><text class="s" x="${w-12}" y="${h-10-14}" font-size="12" text-anchor="end">圧力 [MPa]</text>
 <circle cx="${X(p)}" cy="${Y(lift)}" r="6" fill="var(--red)" stroke="var(--pane)" stroke-width="2"/>`}
const setP=v=>{p=v;step();if(still)lift=tgt();ui()};
$('rv-p').oninput=e=>{auto=false;setP(+e.target.value)};$('rv-s').oninput=e=>{ps=+e.target.value;step();if(still)lift=tgt();ui();if(still)k?.snap()};
$('rv-md').onclick=e=>{const a=e.target.dataset.a;if(a===undefined)return;auto=a==='1';at=0;if(auto&&still){p=ps+.08;step();lift=tgt()}ui();if(still)k?.snap()};
function tick(dt){if(auto){at+=dt;const T=14,u=(at%T)/T;setP(+(u<.5?2.3+(ps+.12-2.3)*u*2:ps+.12-(ps+.12-2.3)*(u-.5)*2).toFixed(3))}lift+=Math.max(-dt*2.5,Math.min(dt*4,tgt()-lift))}
function make(){const V=[['断面',[0,.75,0],7.2,[-.3,.22,1],1.15],['弁座まわり',[0,-.05,0],2.4,[-.25,.25,1],1.1],['調整ねじ',[0,2.45,0],2.8,[-.25,.22,1],1.1]];
 const LB=[['入口(タンク・ポンプ側)',()=>[0,-1.15,.2],[0]],['弁座',()=>[.24,0,.05],[0,1]],['弁体',()=>[0,.08+lift*.32,.1],[0,1],()=>lift>.02?'開':'閉'],['弁体ホルダー',()=>[.36,.0+lift*.32,0],[1]],['ハドリング室',()=>[.3,-.1+lift*.32,.12],[1],()=>open?'油の圧力がかかる':null],['吹下り調整リング',()=>[.38,-.22,.1],[0,1]],['弁棒',()=>[0,1.0,.06],[0]],['ばね',()=>[.24,1.4,0],[0],()=>''],['ばね受け',()=>[.25,2.05-(ps-2.6)*1.5,0],[0,2]],['調整ねじ',()=>[0,2.5,.08],[0,2],()=>''],['止めナット',()=>[.14,2.4,0],[2]],['キャップ(封印)',()=>[.16,2.75,0],[0,2]],['出口(集油槽へ)',()=>[1.5,-.1,0],[0],()=>lift>.02?'流れている':'']];
 k=K3('rv','oilunit',V,LB);if(!k)return;const{T,mt,tr,mesh,lat,re,cy,grp,H,lin}=k,cut=mt(0xdb3a20,.05,.7),C={body:mt(0x5f8f99,.35,.45),seat:mt(0xc8d0d0,.7,.25),disc:mt(0xe8eeee,.5,.3),ring:mt(0xe3b85a,.5,.4),spr:mt(0xd5dcdb,.6,.3),scr:mt(0xe3b85a,.5,.4),cap:tr(0xbfe0e2,.28)},S0=45,SL=270,L=(pr,m,g=k.scene)=>lat(pr,m,g,cut,S0,SL);
 // 本体: 入口のフランジ、ノズル、弁室、出口
 L([[.22,-1.25],[.6,-1.25],[.6,-1.12],[.22,-1.12]],C.body);L([[.22,-1.12],[.32,-1.12],[.32,-.02],[.26,0],[.22,0]],C.seat);L([[.7,-.62],[.78,-.62],[.78,.6],[.36,.6],[.36,.52],[.7,.52]],C.body);L([[.32,-.62],[.78,-.62],[.78,-.55],[.32,-.55]],C.body);
 {const o=mesh(new T.CylinderGeometry(.3,.3,.9,32,1,true),tr(0x7fb0b8,.35),k.scene,1.15,-.1,0);o.rotation.z=H;cy(.42,.08,C.body,k.scene,1.6,-.1,0,'x')}
 const ring=L([[.32,-.28],[.42,-.28],[.42,-.12],[.32,-.12]],C.ring);
 // 動く部分: 弁体、ホルダー、弁棒、下のばね受け
 const mv=grp();L([[0,0],[.3,0],[.3,.1],[0,.1]],C.disc,mv);L([[.3,-.1],[.38,-.1],[.38,.16],[0,.16],[0,.1],[.3,.1]],C.disc,mv);cy(.05,2.0,C.disc,mv,0,1.15,0);L([[.05,.7],[.3,.7],[.3,.76],[.05,.76]],C.disc,mv);
 // ボンネット、案内、ばね、上のばね受け、調整ねじ、止めナット、キャップ
 L([[.36,.6],[.42,.6],[.42,2.3],[.1,2.3],[.1,2.24],[.36,2.24]],C.body);L([[.05,.55],[.14,.55],[.14,.68],[.05,.68]],C.seat);
 const sp=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(range(0,96,96,i=>new T.Vector3(.24*Math.cos(i/12*6.283),i/96,.24*Math.sin(i/12*6.283)))),220,.035,8),C.spr,k.scene);
 const top=grp();L([[.05,0],[.3,0],[.3,.06],[.05,.06]],C.disc,top);cy(.08,.75,C.scr,top,0,.4,0);const nut=cy(.15,.08,C.scr,top,0,.38,0,'y',6);
 const cap=lat([[.12,2.3],[.2,2.3],[.2,2.82],[0,2.9],[0,2.84],[.14,2.78],[.14,2.36],[.12,2.36]],C.cap,k.scene);
 // 粒: 入口の油と、開いたときの流れ
 const N=240,P=k.pts(N,.07),hi=lin(0xff7a52),lo=lin(0x56aef5);
 k.start(dt=>{if(dt)tick(dt);const y=lift*.32,ty=2.05-(ps-2.6)*1.5;mv.position.y=y;top.position.y=ty;sp.position.y=.76+y;sp.scale.y=Math.max(.2,ty-.76-y);
  let j=0;const ph=performance.now()/1000;for(let i=0;i<70;i++){const u=(i/70+ph*(lift>.02?.5:.02))%1,r=.18*Math.sqrt((i*37%70)/70),a=i*2.4;P.put(j++,r*Math.cos(a),-1.1+u*1.05,r*Math.sin(a),hi)}
  if(lift>.02)for(let i=0;i<150;i++){const u=(i/150+ph*.7*lift)%1,a=i*2.399,r0=.3;let x,yy,z;if(u<.35){const v=u/.35;const r=r0+v*.35;x=r*Math.cos(a);z=r*Math.sin(a);yy=.02+y*.5-v*.25}else{const v=(u-.35)/.65;x=.7+v*1.0;yy=-.1+.22*Math.sin(a);z=.22*Math.cos(a)}P.put(j++,x,yy,z,lo)}
  for(;j<N;j++)P.put(j,0,-99,0,hi);P.up();if(dt&&auto)ui();else if(dt&&Math.abs(tgt()-lift)>.002)ui()});
 window.__rv={k,set(o){if('s'in o)ps=o.s;if('p'in o){open=false;p=o.p;step();if(o.p2!==undefined){p=o.p2;step()}}auto=!!o.auto;lift=tgt();ui();k.snap()}}}
ui();addEventListener('resize',ui);let made=false;const go=()=>{if(!made&&cur==='oilunit'&&$('rv-st').clientWidth>50&&$('rv-st').clientHeight>50){made=true;make();k?.run()}};new ResizeObserver(go).observe($('rv-st'));const o=onShow.oilunit;onShow.oilunit=()=>{o?.();go();k?.run();ui()}}
