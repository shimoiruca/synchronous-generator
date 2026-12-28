// 回転子のページ: 全体の分解図と、磁極1個の分解図
{const NP=8,TAU=2*Math.PI,RP=[
{n:'スリップリング',y:'集電環(しゅうでんかん)',c:['slip'],t:'軸に取り付けた2本の輪です。止まっているブラシから、励磁の直流を受け取ります。片方がプラス、もう片方がマイナスです。',a:u=>[.33,2.95+1.35*u,.3]},
{n:'上部ファン',y:'通風翼',c:['fan1'],t:'回転子と一緒に回り、機内に空気を送ります。回転子そのものの風で足りる機種では、付けないこともあります。',a:u=>[-1.3,1.02+1.55*u,.85]},
{n:'磁極間の接続',y:'きょくかんせつぞく',c:['link'],t:'隣り合う界磁コイルを順につなぎ、すべての磁極に同じ電流を流します。遠心力と熱による伸びを逃がすため、しなやかな銅板を使います。',a:u=>[1.0+.35*u,.9+1.0*u,1.4+.45*u]},
{n:'磁極',y:'じきょく',c:['pole','pole2'],t:'鉄心と界磁コイルを組み合わせた電磁石です。N極とS極が交互に並びます。外へ張り出しているので、この形を「突極形」と呼びます。',a:u=>[-.2,.1,1.9+1.25*u]},
{n:'界磁コイル',y:'界磁巻線',c:['coil'],t:'磁極の鉄心を囲む銅のコイルです。直流が流れると、磁極が電磁石になります。磁極と一緒に外れます。',a:u=>[-1.5-.9*u,.55,1.0+.55*u]},
{n:'磁極のくさび',y:'キー・コッタ',c:['key'],t:'リムの溝と磁極の足の間に打ち込み、すき間なく固定します。外すときは、軸の方向に抜きます。',a:u=>[-.14,.95+.85*u,1.35]},
{n:'継鉄(リム)',y:'ロータリム・ヨーク',c:['rim'],t:'磁極を取り付ける厚い輪です。隣の磁極へ向かう磁束の通り道になります。重さを外側に集めて、回転の勢いをためる役目もあります。',a:u=>[-1.1,-.2-.15*u,.95]},
{n:'スパイダ',y:'ハブとアーム',c:['spi'],t:'主軸とリムを結ぶ、放射状の腕です。主軸の回す力をリムへ伝えます。腕の間は、風の通り道になります。',a:u=>[.6,.0-1.95*u,.62]},
{n:'ブレーキリング',y:'制動環',c:['brk'],t:'回転子の下に付けた輪です。停止するとき、下からブレーキシューを押し当てます。摩擦の熱を受けるので、分けて取り付ける形もあります。',a:u=>[1.15,-.9-2.1*u,.75]},
{n:'下部ファン',y:'通風翼',c:['fan2'],t:'下側から空気を送る羽根です。上部ファンと合わせて、上下から同じように冷やします。',a:u=>[-1.3,-1.02-2.9*u,.85],s:1},
{n:'主軸',y:'しゅじく',c:['sh'],t:'水車の回転を受け取ります。下の端の継手(カップリング)で、水車の軸とボルトでつなぎます。中心の穴に、励磁の導体を通す機種があります。',a:u=>[-.28,1.9,.2]}];
const PP=[
{n:'締付ボルト',y:'通しボルト',c:['bolt'],t:'積んだ鋼板を、両端の端板ごと軸の方向に締め付けます。リベットで止める形もあります。',a:u=>[-2.2-2.1*u,.25,.22]},
{n:'制動巻線の短絡環',y:'エンドリング',c:['er'],t:'制動棒の端をつなぐ銅の帯です。隣の磁極の帯とつなぐと、磁極の間もつながった「かご」になります。',a:u=>[1.98+1.35*u,1.1+.35*u,.4]},
{n:'制動棒',y:'ダンパバー',c:['dam'],t:'磁極の表面近くの穴に通した銅の棒です。回転がゆれたときに電流が流れ、ゆれを静めます。',a:u=>[-1.1,1.17+1.25*u,.5]},
{n:'磁極端板',y:'じきょくたんばん',c:['ep'],t:'積んだ鋼板の両端に当てる厚い板です。締め付ける力を均等に伝え、コイルの端の遠心力も受けます。',a:u=>[1.82+.95*u,.5,.3]},
{n:'磁極鉄心',y:'成層鉄心',c:['core'],t:'薄い鋼板を打ち抜いて積みます。頭の広い部分が磁極片で、磁束をなめらかに分け、コイルの抜け止めにもなります。胴にコイルがはまります。',a:u=>[-.4,.95,.75]},
{n:'絶縁つば(外側)',y:'絶縁カラー',c:['ic1'],t:'コイルと磁極片の間に入れる絶縁の枠です。コイルの遠心力を受けながら、鉄心との絶縁を保ちます。',a:u=>[1.2,.66-.55*u,.95]},
{n:'界磁コイル',y:'平打ち銅帯のコイル',c:['cu','ins'],t:'平たい銅の帯を、縦に立てるように重ねて巻きます。帯の間に薄い絶縁をはさみます。表面が空気に触れるので、よく冷えます。',a:u=>[-1.2,.05-1.3*u,.98]},
{n:'絶縁つば(内側)',y:'絶縁カラー',c:['ic2'],t:'コイルの根元側を受ける絶縁の枠です。ばねや詰め物を合わせて、止まっているときのコイルのがたを抑えます。',a:u=>[1.2,-.58-2.0*u,.95]},
{n:'くさび',y:'キー・コッタ',c:['key'],t:'勾配の付いた2本1組の棒です。磁極の足と溝の間に両側から打ち込むと、磁極が外へ引かれた位置で固定されます。',a:u=>[1.9+1.1*u,-1.06-2.3*u,.38]},
{n:'ダブテール',y:'磁極の足',c:['dt'],t:'鉄心の根元の、末広がりの部分です。リムの溝に引っかかり、遠心力に耐えます。T形のものもあります。鉄心と一体なので、一緒に外れます。',a:u=>[-1.4,-1.02,.18]},
{n:'継鉄(リム)の一部',y:'ロータリム',c:['rim'],t:'磁極1個分だけを切り出しました。軸の方向に通る溝へ、磁極の足を差し込みます。',a:u=>[-1.2,-1.5-2.6*u,.9]}];
$('p-rotor').insertAdjacentHTML('afterbegin',EXHTML('rt','回転子のつくり','水車と一緒に回る電磁石です。中心の主軸から、スパイダ、リム、磁極の順に外へ広がります。磁極1個だけを取り出して、中の部品まで分解することもできます。'));
const VW=[['全体',[0,.6,0],14.5,[-.35,.42,1],1.0],['上から',[0,0,0],11.5,[-.05,1,.28],1.05],['下から',[0,-.2,0],13.5,[-.3,-.5,1],1.0],['磁極1個',[0,-.2,0],10.2,[-.5,.36,1],1.25],['端から見る',[.5,-.1,0],8.6,[1,.22,.4],1.1]];
// N極とS極の向き。ns.m 0:ふつう 1:逆向き 2:励磁なし 3:1個だけ逆につなぐ。項目を開いている間だけ3Dに表す
const ns={m:0,B:["ふつうの向き", "電流を逆向きに", "励磁を切る", "1個だけ逆につなぐ"],S:["直流が決まった向きに流れているので、回っている間もNの磁極はNのままです。磁束はN極から出て、隣のS極へ帰ります。", "全部の磁極でNとSが入れ替わり、磁束の向きも逆になります。交互の並びは同じなので、発電はできます。三相の順番も変わりません。順番を決めるのは回転の向きです。", "強い磁石ではなくなります。鉄心に残留磁気が少し残るので、弱いNとSは残ります。", "左手前の磁極がNになり、N・N・Nと並びます。隣にS極がない所では磁束の帰り道がなくなり、電圧が下がります。磁気の力も偏って、振動の原因になります。"]},pole=(i,m)=>(i%2===0)!==(m===1||(m===3&&i===7)); // trueならN
$('p-rotor').insertAdjacentHTML('beforeend',`<div class="band"><div class="in"><div id="rt-ns"><h2>N極とS極は、いつも同じ?</h2><p>正しく組んだ回転子で変わらないのは、<b>N極とS極が交互に並ぶこと</b>です。どの磁極がNになるかは、<b>界磁電流の向き</b>で決まります。ボタンで条件を変えると、3Dの札と磁束の矢印が切り替わります。</p><div id="rt-ns-b" class="exm" role="group" aria-label="N極とS極">${ns.B.map((n,i)=>`<button data-i="${i}">${n}</button>`).join('')}</div><p id="rt-ns-s" class="say" role="status"></p><div id="rt-ns-r" class="read"></div><table><tbody><tr><th>運転中</th><td>界磁に流すのは向きの変わらない直流です。界磁電流を増減しても、変わるのは磁石の強さだけで、NとSは入れ替わりません。</td></tr><tr><th>固定子から見ると</th><td>NとSが交互に通り過ぎます。だから、回転子に直流を流していても、固定子の巻線には交流の電圧が生じます。</td></tr><tr><th>点検で入れ替えるとき</th><td>スリップリングは、マイナス側のほうが減りやすい傾向があります。減り方をそろえるために、プラスとマイナスのつなぎを入れ替えることがあります。</td></tr><tr><th>組み立て後の確認</th><td>小さな直流を流し、方位磁針などで磁極を順に調べて、NとSが交互かを確かめます。</td></tr><tr><th>固定子の磁極との違い</th><td>固定子の三相電流がつくるNとSは、巻線の上を動いていきます(回転磁界)。回転子のNとSは磁極に固定され、磁極ごと回ります。</td></tr></tbody></table><p class="note" style="max-width:none">札は、ある向きに電流を流したときの一例です。コイルのつなぎ方は、「巻線と電気の通り道」で見られます。参考資料:<a href="https://webarchive.library.unt.edu/web/20121017092118/http:/www.usbr.gov/power/data/fist/fist_vol_3/vol3-14.pdf">コレクタリングの減り方(米国開拓局、英語)</a>、<a href="https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4458166">突極形回転子の磁極のつなぎ方(米国特許4458166、英語)</a>。</p></div></div></div>`);
const nsui=()=>{[...$('rt-ns-b').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===ns.m));$('rt-ns-s').textContent=ns.S[ns.m];$('rt-ns-r').innerHTML=`<div>磁極1から順に<b>${range(0,NP-1,NP-1,i=>{const t=pole(i,ns.m)?'N':'S';return ns.m===3&&i===7?`<span style="color:var(--red)">${t}</span>`:t}).join(' ')}${ns.m===2?' (弱い)':''}</b></div>`};
$('rt-ns-b').onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;ns.m=+i;nsui();if(still)window.__ex?.rotor.k?.snap()};nsui();
EX('rt','rotor',VW,[{n:'回転子の全体',h:'組み立てた状態',t:'立て軸の水車発電機の回転子です。「分解する」を押すと、上の部品から順に外れます。磁極は外側へ引き出して見せています。',u:[0,1,2],z:[1.55,-.5],z2:[1.35,0],p:RP},{n:'磁極1個',h:'磁極を1つ取り出した図',t:'上が固定子の側(外側)、下が主軸の側です。左右が軸の方向です。鉄心、コイル、制動巻線、リムへの取付け部に分かれます。',u:[3,4],z:[1.45,-.85],z2:[1.45,-.85],p:PP}],(k,M)=>{
 const{T,mt,mesh,bx,cy,lat,re,H,grp,lin}=k,C={};k.real(6.5);{const n={slip:'bronze',fan1:'gray',fan2:'gray',link:'cu',pole:'lamz',pole2:'lamz',coil:'cu',key:'steel',rim:'lamdz',spi:'paint',brk:'steel',sh:'shaft',ins:'insu',bolt:'zinc',er:'cu',dam:'cu2',ep:'plate',core:'lamz',dt:'lamdz',ic1:'glass',ic2:'glass',cu:'cu'};for(const q in n)C[q]=k.rm(n[q])}
 // 磁極の面に付ける極の札
 const NS=['N','S'].map((t,i)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle=i?'#2f6fa6':'#c0432b';x.fillRect(0,0,128,128);x.strokeStyle='#fff';x.lineWidth=6;x.strokeRect(9,9,110,110);x.fillStyle='#fff';x.font='700 84px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,64,69);const m=new T.CanvasTexture(c);m.encoding=T.sRGBEncoding;return mt(0xffffff,.05,.55,{map:m})});
 M.forEach(m=>m.g=grp());const p=(m,i)=>{const g=grp(M[m].g);g.userData.pi=i;M[m].p[i].g=g;M[m].p[i].o=[0,0,0];return g},E=(m,i,e)=>M[m].p[i].e=e;
 const ex=(pts,m,g,d,hole)=>{const s=new T.Shape(pts.map(q=>new T.Vector2(...q)));if(hole)s.holes.push(new T.Path(hole.map(q=>new T.Vector2(...q))));const G=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:8});G.translate(0,0,-d/2);return mesh(G,m,g)};
 const spin=(g,f)=>{for(let i=0;i<NP;i++){const q=grp(g);q.rotation.y=i*TAU/NP;f(q,i)}return g};
 // 主軸
 {const g=p(0,10);lat([[.06,-3],[.24,-3],[.24,3.4],[.06,3.4]],C.sh,g);lat(re(.06,.5,-3.2,-2.95),C.sh,g);lat(re(.24,.32,-.75,-.68),C.sh,g);for(let i=0;i<8;i++)cy(.05,.42,C.bolt,g,.39*Math.sin(i*TAU/8),-3.08,.39*Math.cos(i*TAU/8),'y',6)}
 {const g=p(0,0);for(const y of[2.75,3.1])lat(re(.28,.4,y-.11,y+.11),C.slip,g);lat(re(.245,.28,2.55,3.3),C.ins,g);for(const x of[-.1,.1])cy(.022,1.7,C.link,g,x+.1,1.85,.28,'y',8);E(0,0,[0,1.35,0])}
 // 磁極: 断面(x: 周方向, y: 半径方向)を軸方向へ押し出す。外向きがz
 const PS=[[-.2,1.42],[.2,1.42],[.2,1.8],[.42,1.8],[.4,1.87],[.2,1.925],[0,1.94],[-.2,1.925],[-.4,1.87],[-.42,1.8],[-.2,1.8]],DT=[[-.09,1.425],[.09,1.425],[.09,1.36],[.14,1.26],[-.14,1.26],[-.09,1.36]],up=g=>{const q=grp(g);q.rotation.x=H;q.scale.z=-1;return q};
 const ring=(w,h,t,r=.07)=>{const f=(a,b,r)=>{const P=[];for(const[cx,cy,s]of[[a-r,b-r,0],[-a+r,b-r,1],[-a+r,-b+r,2],[a-r,-b+r,3]])for(let i=0;i<=5;i++){const t=(s+i/5)*H;P.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return P};return[f(w,h,r+t),f(w-t,h-t,r)]};
 const gP=p(0,3),gC=p(0,4),PG=[],CG=[],PQ=[];spin(gP,(q,i)=>{const s=grp(q);PG.push(s);const m=i%2?C.pole2:C.pole;ex(PS,m,up(s),1.6);ex(DT,m,up(s),1.6);PQ.push(mesh(new T.PlaneGeometry(.34,.34),NS[i%2],s,0,.5,1.946));for(const y of[-.825,.825])bx(.4,.05,.44,C.ep,s,0,y,1.62);for(let j=-2;j<3;j++)for(const y of[-.83,.83])cy(.022,.08,C.dam,s,j*.15,y,1.875-.05*Math.abs(j)/2,'y',8);for(const y of[-.86,.86])bx(.74,.03,.05,C.er,s,0,y,1.865)});
 spin(gC,(q,i)=>{const s=grp(q);CG.push(s);for(let j=0;j<6;j++){const[o,h]=ring(.36,.95,.14),e=ex(o,C.coil,s,.042,h);e.position.z=1.5+j*.053}});
 // N極から隣のS極へ帰る磁束の矢印
 const FX=grp(M[0].g),fa=[],fm=new T.MeshBasicMaterial({color:lin(0xffb648),toneMapped:false,transparent:true}),NW=NS.map(m=>{const q=m.clone();q.color.setScalar(.3);return q});for(let i=0;i<NP;i++){const g=grp(FX);g.rotation.y=(i+.5)*TAU/NP;for(const y of[.15,-.35]){const c=new T.QuadraticBezierCurve3(new T.Vector3(-.62,y,1.9),new T.Vector3(0,y,2.75),new T.Vector3(.62,y,1.9));mesh(new T.TubeGeometry(c,20,.016,6),fm,g);const h=mesh(new T.ConeGeometry(.055,.16,14),fm,g,0,y,2.325);h.rotation.z=-H}fa.push(g)}FX.traverse(o=>o.userData.np=1);let nk='';
 M[0].tick=(dt,t)=>{const on=!!$('rt-ns').offsetParent,m=on?ns.m:0,q=m+'|'+(on&&t<.02);if(q===nk)return;nk=q;PQ.forEach((o,i)=>o.material=(m===2?NW:NS)[pole(i,m)?0:1]);FX.visible=on&&t<.02;fm.opacity=m===2?.25:1;fa.forEach((g,i)=>{const a=pole(i,m),b=pole((i+1)%NP,m);g.visible=a!==b;g.scale.x=a?1:-1})};
 M[0].p[3].e2=u=>PG.forEach(s=>s.position.z=1.25*u);M[0].p[4].e2=u=>{const v=Math.max(u,0);CG.forEach((s,i)=>s.position.z=1.25*M[0].am[3])};
 {const g=p(0,2),L=[];spin(g,(q,i)=>{const s=grp(q);s.rotation.y=TAU/NP/2;L.push(s);for(const d of[-1,1])bx(.26,.035,.12,C.link,s,d*.17,1.0,1.56).rotation.y=d*.2;bx(.1,.12,.12,C.link,s,0,1.03,1.6)});M[0].p[2].e2=u=>L.forEach(s=>s.position.set(0,1.0*u,.5*u))}
 {const g=p(0,5);spin(g,q=>{for(const x of[-.145,.145])bx(.05,1.75,.1,C.key,q,x,.03,1.335).rotation.z=0});E(0,5,[0,.85,0])}
 // リム: 溝つきの輪
 {const g=p(0,6),pt=[];for(let i=0;i<NP;i++){const c=i*TAU/NP,at=(r,x)=>{const a=c+x/r;return[r*Math.sin(a),r*Math.cos(a)]};pt.push(at(1.42,-.1),at(1.36,-.1),at(1.25,-.18),at(1.25,.18),at(1.36,.18-.08),at(1.42,.1));for(let j=1;j<6;j++){const a=c+TAU/NP*j/6;pt.push([1.42*Math.sin(a),1.42*Math.cos(a)])}}const h=range(0,TAU,48,t=>[1.06*Math.sin(t),1.06*Math.cos(t)]).slice(0,-1);for(let j=0;j<5;j++){const e=ex(pt,C.rim,g,.3,h);e.rotation.x=-H;e.scale.y=-1;e.position.y=-.64+j*.32}E(0,6,[0,-.15,0])}
 {const g=p(0,7);lat(re(.25,.46,-.65,.65),C.spi,g);for(let i=0;i<8;i++){const q=grp(g);q.rotation.y=(i+.5)*TAU/8;bx(.07,1.1,.6,C.spi,q,0,0,.75)}for(const y of[-.58,.58])lat(re(.46,.75,y-.03,y+.03),C.spi,g);E(0,7,[0,-1.95,0])}
 {const g=p(0,8);lat(re(1.08,1.4,-.94,-.84),C.brk,g);for(let i=0;i<16;i++)cy(.035,.05,C.bolt,g,1.24*Math.sin(i*TAU/16),-.82,1.24*Math.cos(i*TAU/16),'y',6);E(0,8,[0,-2.1,0])}
 for(const[i,y,c,e]of[[1,.95,C.fan1,1.55],[9,-1.06,C.fan2,-2.9]]){const g=p(0,i);lat(re(1.08,1.42,y-.02,y+.02),c,g);for(let j=0;j<24;j++){const q=grp(g);q.rotation.y=j*TAU/24;const b=bx(.02,.2,.32,c,q,0,y+(i===1?.12:-.12),1.25);b.rotation.y=.45}E(0,i,[0,e,0])}
 // ---- 磁極1個: 上が外側、xが軸方向 ----
 const V=g=>{const q=grp(g);q.rotation.y=H;return q},L=3.2;
 {const g=p(1,4),q=V(g),top=[];for(let i=0;i<=12;i++){const x=.95-i/12*1.9;top.push([x,1.28-.17*x*x/.9])}for(let j=0;j<8;j++){const e=ex([[-.45,-.72],[.45,-.72],[.45,.78],[.95,.86],...top,[-.95,.86],[-.45,.78]],C.core,q,L/8-.012);e.position.z=-L/2+L/8*(j+.5)}}
 {const q=V(p(1,9));for(let j=0;j<8;j++){const e=ex([[-.2,-.72],[.2,-.72],[.2,-.86],[.33,-1.14],[-.33,-1.14],[-.2,-.86]],C.dt,q,L/8-.012);e.position.z=-L/2+L/8*(j+.5)}}
 {const g=p(1,3),S=[-1,1].map(s=>{const q=grp(g),e=ex([[-.45,-.6],[.45,-.6],[.45,.78],[.88,.86],[.8,1.06],[-.8,1.06],[-.88,.86],[-.45,.78]],C.ep,V(q),.16);q.position.x=s*(L/2+.09);return q});M[1].p[3].e2=u=>S.forEach((q,i)=>q.position.x=(i?1:-1)*(L/2+.09+.95*u))}
 {const g=p(1,2);for(const z of[-.72,-.38,0,.38,.72])cy(.05,3.75,C.dam,g,0,1.13-.15*z*z,z,'x',12);E(1,2,[0,1.25,0])}
 {const g=p(1,1),S=[-1,1].map(s=>{const q=grp(g);for(let i=0;i<6;i++){const z=-.75+i*.3;const b=bx(.07,.13,.32,C.er,q,0,1.13-.15*z*z,z);b.rotation.x=.28*z}q.position.x=s*1.86;return q});M[1].p[1].e2=u=>S.forEach((q,i)=>q.position.set((i?1:-1)*(1.86+1.35*u),.35*u,0))}
 {const g=p(1,0);for(const z of[-.25,.25])for(const y of[-.35,.3]){cy(.045,4.0,C.bolt,g,0,y,z,'x',10);for(const s of[-1,1])cy(.09,.08,C.bolt,g,s*1.93,y,z,'x',6)}M[1].p[0].e2=u=>g.position.x=-4.2*u*.5-.0}
 const frame=(y,t,c,g,z=0)=>{const[o,h]=ring(.93,1.98,.42,.12),e=ex(o,c,g,t,h);e.rotation.set(H,0,0);const w=grp(g);w.add(e);w.rotation.y=H;w.position.y=y;return w};
 frame(.71,.07,C.ic1,p(1,5));E(1,5,[0,-.55,0]);{const g=p(1,6);for(let j=0;j<11;j++){const y=.6-j*.108;const[o,h]=ring(.9,1.95,.36,.12),e=ex(o,C.cu,g,.082,h);e.rotation.x=H;const w=grp(g);w.add(e);w.rotation.y=H;w.position.y=y;if(j<10){const[o2,h2]=ring(.89,1.94,.35,.12),f=ex(o2,C.ins,w,.026,h2);f.rotation.x=H;f.position.y=-.054}}E(1,6,[0,-1.3,0])}
 frame(-.6,.07,C.ic2,p(1,7));E(1,7,[0,-2.0,0]);{const g=p(1,8),S=[-1,1].map(s=>{const q=grp(g);ex([[.22*s,-.8],[.35*s,-1.12],[.46*s,-1.12],[.33*s,-.8]],C.key,V(q),3.7);return q});M[1].p[8].e2=u=>S.forEach((q,i)=>q.position.set(1.0*u,-2.3*u,(i?-1:1)*.25*u))}
 {const g=p(1,10);ex([[-1.25,-.7],[-.34,-.7],[-.34,-.8],[-.48,-1.16],[.48,-1.16],[.34,-.8],[.34,-.7],[1.25,-.7],[1.15,-1.75],[-1.15,-1.75]],C.rim,V(g),3.4);E(1,10,[0,-2.6,0])}
 return C});
const up=()=>{const p=+$('rp-p').value,f=+$('rp-f').value,n=120*f/p;$('rp-p-v').textContent=p+'極';$('rp-f-v').textContent=f+' Hz';$('rp-r').innerHTML=[['同期速度',n.toFixed(0)+' min⁻¹'],['1回転でできる波',p/2+'回'],['磁極の間隔',(360/p).toFixed(1)+'°']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('')};$('rp-p').oninput=$('rp-f').oninput=up;up()}
