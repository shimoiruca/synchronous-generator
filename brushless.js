// 励磁装置のページ: 励磁電流が発電機の中を流れる道。ブラシレス励磁と、ブラシを使うサイリスタ励磁を切り替えて比べる
{const TAU=2*Math.PI,Z=['止まっている側','軸と一緒に回る側'],
ST=[[
{n:'永久磁石発電機',z:0,f:'交流',v:1,c:['pmm','pmc'],t:'軸の上端で永久磁石が回り、まわりの止まった巻線に交流が生じます。外の電源がなくても、軸が回れば励磁の元になる電気が得られます。小形機などでは省き、発電機の端子から電気をもらう形もあります。'},
{n:'AVR',z:0,f:'交流から直流へ',v:1,c:['avr'],t:'発電機の端子電圧を見ながら、交流を整流して直流の大きさを決めます。受け持つのは励磁機の界磁だけなので、電流は小さく、盤も小さくできます。'},
{n:'励磁機の界磁',z:0,f:'直流',v:1,c:['exp'],t:'止まっている磁極に直流を流し、電磁石にします。ここまでの電流は、止まった部品の中だけを流れます。この先は電線ではなく、すき間を通る磁束が力を伝えます。'},
{n:'励磁機の電機子',z:1,f:'交流(三相)',v:1,c:['ara','arb','arc'],t:'軸と一緒に回る巻線です。止まった磁束を横切るので、三相の交流が生じます。磁極が回る普通の発電機とは、回る側と止まる側が逆です。電力の大部分は、軸を回す水車の力から生まれます。'},
{n:'回転整流器',z:1,f:'交流から直流へ',v:2,c:['dip','din'],t:'軸と一緒に回る6個のダイオードです。三相の交流を直流に変えます。ダイオードは信号がなくても働くので、回る側へ信号を送る必要がありません。'},
{n:'発電機の界磁コイル',z:1,f:'直流',v:3,c:[],t:'直流は軸に沿った導体を下り、すべての磁極のコイルを順に通って戻ります。隣どうしでコイルの回り方が逆なので、N極とS極が交互に並びます。回る側だけで回路が閉じるので、ブラシはいりません。'},
{n:'発電機の固定子',z:0,f:'交流(三相)',v:3,c:['sa','sb','sc'],t:'回る磁極の磁束が固定子の巻線を横切り、三相の電圧が生じます。端子電圧はAVRへ伝わり、目標より低ければ励磁を強め、高ければ弱めます。'}],[
{n:'励磁用変圧器',z:0,f:'交流',v:0,c:['tr'],t:'発電機の端子から電気をもらい、整流器に合う電圧へ下げます。起動直後は端子に電圧がないので、別の電源から最初の電流を送ります。'},
{n:'サイリスタ整流器とAVR',z:0,f:'交流から直流へ',v:0,c:['avr'],t:'AVRの指令で点弧の時期を変え、直流の電圧を決めます。発電機の界磁電流をすべて受け持つので、ブラシレス励磁より大きな盤になります。'},
{n:'界磁遮断器',z:0,f:'直流',v:1,c:['fcb'],t:'発電機の界磁回路を直接切れます。開くときは、放電抵抗へつないでコイルのエネルギーを逃がします。ブラシレス励磁では、この場所に遮断器を置けません。'},
{n:'ブラシとスリップリング',z:0,f:'直流',v:1,c:['bru','rin'],t:'止まったブラシが、回る2本の輪に触れて電流を渡します。大きな界磁電流のすべてが、この触れ合う面を通ります。ブラシは減るので、点検と交換がいります。'},
{n:'発電機の界磁コイル',z:1,f:'直流',v:3,c:[],t:'輪から軸に沿った導体を下り、すべての磁極のコイルを順に通って、もう一方の輪へ戻ります。磁極の働きはブラシレス励磁と同じです。'},
{n:'発電機の固定子',z:0,f:'交流(三相)',v:3,c:['sa','sb','sc'],t:'回る磁極の磁束が巻線を横切り、三相の電圧が生じます。その一部を励磁用変圧器へ送り、次の励磁に使います。'}]];
$('bl-3d').innerHTML=`<div id="bl-md" class="exm" role="group" aria-label="励磁の方式"><button data-m="0">ブラシレス励磁</button><button data-m="1">サイリスタ励磁(ブラシあり)</button></div><div class="v3"><div><div id="bl-st" class="exs"><svg id="bl-ln" aria-hidden="true"></svg><p id="bl-no" hidden style="padding:20px;color:#fff">このブラウザでは3D表示(WebGL)を使えません。右の説明は読めます。</p></div><div id="bl-vw" class="exv" role="group" aria-label="視点"></div><p class="blk"><span style="--k:#ffd75a">交流</span><span style="--k:#ff5a3c">直流(行き)</span><span style="--k:#8fd0ff">直流(戻り)</span><span style="--k:#5fe0b0">磁束</span></p></div><div><h3>電流が通る順</h3><ol id="bl-li" class="bls"></ol><div class="qb"><button class="main" id="bl-go"></button><button id="bl-all">全部見る</button></div><div id="bl-say" class="exd" role="status" style="margin-top:14px"></div></div></div><div class="ctl" style="margin-top:20px"><label for="bl-i">励磁の強さ <output id="bl-i-v"></output><input type="range" id="bl-i" min="0" max="120" step="5" value="100"></label><div class="qb"><button id="bl-mg" aria-pressed="true">磁束の線</button><button id="bl-ro" aria-pressed="true">回転</button></div></div><div class="read" id="bl-o"></div>`;
let m=0,s=-1,play=false,tm=0,k=null,ro=!still,mg=true,I=1,draw3=()=>{};
const say=()=>{const L=ST[m],x=L[s];$('bl-li').innerHTML=L.map((q,i)=>`<li><button data-i="${i}" class="z${q.z}" aria-pressed="${i===s}"><b>${q.n}</b><small>${Z[q.z]}</small></button></li>`).join('');
 $('bl-say').innerHTML=x?`<b>${x.n}</b><small>${Z[x.z]}/${x.f}</small>${x.t}`:m?'<b>ブラシを使う励磁</b>直流は止まっている盤で作ります。その大きな電流を、ブラシとスリップリングで回る軸へ渡します。':'<b>ブラシレス励磁</b>直流を、軸の上で作ります。止まった側から回る側へ渡すのは電流ではなく磁束なので、触れ合う部品がいりません。';
 [...$('bl-md').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===m));$('bl-go').textContent=play?'一時停止':'順に見る';$('bl-all').setAttribute('aria-pressed',s<0);
 document.querySelectorAll('#bl-ck [data-s]').forEach(g=>g.classList.toggle('on',!m&&+g.dataset.s===s))};
const nums=()=>{I=$('bl-i').value/100;$('bl-i-v').textContent=Math.round(I*100)+'%';const V=1.5*I/(1+.5*I);$('bl-o').innerHTML=[m?['止まった盤から送る電流',(500*I).toFixed(0)+' A']:['止まった盤から送る電流',(5*I).toFixed(1)+' A'],['ブラシを通る電流',m?(500*I).toFixed(0)+' A':'なし'],['発電機の界磁電流',(500*I).toFixed(0)+' A'],['無負荷の端子電圧','定格の '+(V*100).toFixed(0)+'%']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('')};
const go=(i,v=true)=>{s=i;tm=0;say();if(k&&v){k.view=-1;k.set(i<0?0:ST[m][i].v)}draw3()};
$('bl-md').onclick=e=>{const q=e.target.dataset.m;if(q===undefined)return;m=+q;play=false;nums();go(-1)};$('bl-li').onclick=e=>{const b=e.target.closest('button');if(b){play=false;go(+b.dataset.i)}};
$('bl-go').onclick=()=>{play=!play;if(play)go(s<0||s===ST[m].length-1?0:s);else say()};$('bl-all').onclick=()=>{play=false;go(-1)};
$('bl-i').oninput=()=>{nums();draw3()};$('bl-mg').onclick=()=>{mg=!mg;$('bl-mg').setAttribute('aria-pressed',mg);draw3()};$('bl-ro').setAttribute('aria-pressed',ro);$('bl-ro').onclick=()=>{ro=!ro;$('bl-ro').setAttribute('aria-pressed',ro)};
const YR=-1.3,YE=1.75,YD=.78,YP=2.8,pl=(a,r,y)=>[r*Math.sin(a),y,r*Math.cos(a)],D=RAD;
function make(){
 const both=f=>()=>f,only=q=>()=>m===q?'':null,V=[0,1,2,3];
 const LB=[['永久磁石発電機',both([.62,YP,.3]),[0,1],only(0)],['AVR',both([3.3,2.45,.3]),[0,1],only(0)],['励磁機の界磁(止まっている)',both(pl(100*D,1.35,YE+.2)),[1,2],only(0),true],['励磁機の電機子(回る)',both([-.35,YE,.8]),[0,1,2],only(0)],['回転整流器',both([-.45,YD,.6]),[0,1,2],only(0)],
 ['軸の導体',both([.1,.2,.27]),[1,2],()=>'',true],['磁極と界磁コイル',both([-.3,YR+.3,1.7]),[0,3],()=>''],['固定子',both(pl(-75*D,2.3,YR+.3)),[0,3],()=>'',true],['発電機の端子',both([3.3,-.95,.3]),[0,3],()=>'',true],
 ['励磁用変圧器',both([3.3,.15,.3]),[0],only(1)],['サイリスタ整流器・AVR',both([3.3,1.6,.36]),[0,1],only(1)],['界磁遮断器',both([1.95,1.9,.2]),[0,1],only(1),true],['ブラシとスリップリング',both([.3,2,.3]),[0,1,2],only(1)]];
 const VW=[['全体',[.55,.3,0],11.4,[.18,.3,1],1.28],['励磁機のまわり',[1.1,1.75,0],8.2,[.2,.35,1],1.5],['軸の上',[.1,1.1,0],5.6,[-.2,.45,1],1.15],['磁極と固定子',[.5,-1.2,0],8.6,[.1,.55,1],1.4]];
 k=K3('bl','exciter',VW,LB);if(!k)return;const{T,mt,tr,mesh,bx,cy,lat,re,H,grp,lin}=k,cu=[.65,.28];
 rm=k.rm,d3=DT(k),en=()=>mt(0x9a4a22,.55,.34),C={pmm:mt(0x343a3e,.35,.5),pmc:en(),avr:mt(0x2f363b,.2,.5),exc:rm('insu'),exp:rm('lam'),ara:rm('phu'),arb:rm('phv'),arc:rm('phw'),dip:rm('cu'),din:rm('cu2'),coil:rm('cu'),sa:rm('phu'),sb:rm('phv'),sc:rm('phw'),tr:mt(0x8a3b28,.03,.42),fcb:mt(0x2b3035,.12,.5),bru:mt(0x25282b,.12,.5),rin:rm('steel')},zn=rm('zinc'),mkN=mt(0xb8452e,.1,.5),mkS=mt(0x3f78b4,.1,.5),pnt=rm('paint'),lamd=rm('lamd'),st=k.rm('shaft'),ir=k.rm('lam'),dk=mt(0x23292d,.15,.55),wh=mt(0xc9c8b8,.12,.44),cb=mt(0x1f2428,.08,.6),lp=mt(0x5fd38a,.1,.4),insu=k.rm('mica'),glass=tr(0xbfe0e2,.14),
 fx=m=>new T.MeshBasicMaterial({color:lin(0x5fe0b0),transparent:true,opacity:.75,depthTest:false,toneMapped:false}),ml=fx();
 const tube=(P,r,mm,g,cl=false)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(q=>new T.Vector3(...q)),cl),60,r,8,cl),mm,g),wire=(P,r,mm,g)=>{for(let i=1;i<P.length;i++){const a=new T.Vector3(...P[i-1]),b=new T.Vector3(...P[i]),o=cy(r,a.distanceTo(b),mm,g,0,0,0,'y',10);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());mesh(new T.SphereGeometry(r,10,8),mm,g,...P[i])}};
 const R=grp(),S=grp(),G=[0,1].map(()=>({r:grp(R),s:grp(S)})),arm=(g,a)=>{const q=grp(g);q.rotation.y=a;return q};
 // 共通: 軸、発電機の回転子と固定子
 cy(.22,5.75,st,R,0,.2,0);lat(re(.78,1.06,-.74,.74),k.rm('steel'),grp(R,0,YR,0));for(const y of[-.45,.45])lat(re(.2,.8,y-.04,y+.04),pnt,grp(R,0,YR,0));d3.inst(d3.BG(.06,.9,.56),pnt,d3.ring(8,.5).map(a=>[d3.P(a,.5,YR),a]),R);d3.inst(d3.CG(.03,1.56,8),zn,d3.ring(16).map(a=>[d3.P(a,.92,YR)]),R);
 for(const[g,m]of d3.pole(.82,1.42,.72,1.78,{half:.29}))d3.inst(g,m==='cu'?C.coil:rm(m),d3.ring(8).map(a=>[d3.P(a,1.06,YR),a]),R);d3.inst(d3.CG(.016,1.5,8),C.coil,d3.ring(8).flatMap(a=>[-12,-6,0,6,12].map(e=>[d3.P(a+e,1.755,YR)])),R);for(const s of[-1,1])lat(re(1.72,1.76,s*.73-.012,s*.73+.012),C.coil,grp(R,0,YR,0));
 for(let i=0;i<8;i++){const q=arm(R,i*TAU/8);q.position.y=YR;bx(.3,.012,.12,i%2?mkS:mkN,q,0,.715,1.66);
  tube([[.4,.88,1.3],[.52,.95,1.28],[.62,.92,1.12]],.03,C.coil,q)}
 lat(re(2.08,2.5,-.78,.78),lamd,grp(S,0,YR,0),d3.cap,62,236);for(const y of[-.5,-.17,.17,.5])lat(re(2.075,2.505,y-.012,y+.012),dk,grp(S,0,YR,0),dk,62,236);lat(re(2.56,2.6,-.95,.95),pnt,grp(S,0,YR,0),d3.cap,62,236);for(const y of[-.93,-.4,.4,.93])lat(re(2.5,2.66,y-.02,y+.02),pnt,grp(S,0,YR,0),d3.cap,62,236);{const g=grp(S,0,YR,0),c=[C.sa,C.sb,C.sc];const n=54,da=236/n,L=[[],[],[]],B=[[],[],[]],tt=[];for(let i=0;i<n;i++){const a=62+(i+.5)*da,j=(i/3|0)%3;B[j].push([d3.P(a,2.0,0),a]);tt.push([d3.P(a+da/2,2.02,0),a+da/2]);if(i+8<n)for(const s of[-1,1]){const p=d3.P(a,2.0,s*.86),m=d3.P(a+da*4,2.16,s*1.1),e=d3.P(a+da*8,2.27,s*.86);L[j].push([p,m,.07],[m,e,.07])}}d3.inst(d3.BG(.075,1.56,.16),lamd,tt,g);c.forEach((m,j)=>{d3.inst(d3.BG(.062,1.74,.13),m,B[j],g);d3.rods(L[j],m,g)});for(const s of[-1,1])d3.arc(2.36,s*.95,66,294,.022,C.coil,g)}
 bx(.8,.5,.5,dk,S,3.3,-.95,0);for(let i=0;i<3;i++){cy(.06,.2,insu,S,3.08+i*.22,-.62,0);const a=(66+i*9)*D;wire([pl(a,2.2,YR+1.0),pl(a,2.75,YR+1.0),[2.9,-.85-i*.1,.12-i*.12]],.035,C[['sa','sb','sc'][i]],S)}
 // ブラシレス
 {const g=G[0].r,h=G[0].s;for(let i=0;i<8;i++){const q=arm(g,i*TAU/8);q.position.y=YP;bx(.27,.3,.13,C.pmm,q,0,0,.43);bx(.16,.008,.06,i%2?mkS:mkN,q,0,.153,.44)}lat(re(.2,.37,-.16,.16),k.rm('steel'),grp(g,0,YP,0));lat(re(.494,.503,-.13,.13),zn,grp(g,0,YP,0));
  const p=grp(h,0,YP,0);lat(re(.66,.9,-.14,.14),ir,p,d3.cap,60,240);lat(re(.9,.95,-.24,.24),pnt,p,d3.cap,60,240);for(let i=0;i<9;i++){const q=arm(p,(74+i*26.5)*D);for(const y of[-.18,.18])bx(.2,.08,.26,C.pmc,q,0,y,.76)}
  const e=grp(h,0,YE,0);lat(re(1.3,1.48,-.34,.34),k.rm('cast'),e,d3.cap,62,236);d3.inst(d3.CX(.035,.05,6),zn,[90,135,180,225,270].flatMap(a=>[-.2,.2].map(y=>[d3.P(a,1.5,y),a+90])),e);for(const a of[90,135,180,225,270]){const q=arm(e,a*D);bx(.3,.5,.34,C.exp,q,0,0,1.14);bx(.46,.54,.06,C.exp,q,0,0,.98);for(const x of[-1,1]){bx(.1,.62,.2,C.exc,q,x*.21,0,1.14);bx(.5,.1,.2,C.exc,q,0,x*.31,1.14)}}
  const a=grp(g,0,YE,0);lat(re(.2,.7,-.24,.24),ir,a);for(let i=0;i<18;i++){bx(.11,.48,.2,ir,arm(a,i*TAU/18),0,0,.8);const c=[C.ara,C.arb,C.arc][i%3];bx(.1,.5,.14,c,arm(a,(i+.5)*TAU/18),0,0,.78);}{const L=[[],[],[]];for(let i=0;i<18;i++)for(const s of[-1,1]){const A=(i+.5)*20,p=d3.P(A,.8,s*.25),m=d3.P(A+30,.74,s*.37),e=d3.P(A+60,.66,s*.25);L[i%3].push([p,m,.055],[m,e,.055])}[C.ara,C.arb,C.arc].forEach((m,i)=>d3.rods(L[i],m,a));for(const s of[-1,1])lat(re(.79,.83,s*.29-.03,s*.29+.03),k.rm('mica'),a)}
  const d=grp(g,0,YD,0);lat(re(.22,.86,-.12,-.04),k.rm('steel'),d);d3.inst(d3.CG(.022,.05),zn,d3.ring(12).map(a=>[d3.P(a,.27,-.02)]),d);lat(re(.3,.42,-.04,.02),C.dip,d);lat(re(.7,.8,-.04,.02),C.din,d);for(let i=0;i<6;i++){const q=arm(d,(i*60+15)*D);cy(.1,.1,i%2?C.din:C.dip,q,0,.02,.56,'y',6);cy(.065,.12,k.rm('porc'),q,0,.12,.56,'y',20);cy(.03,.06,zn,q,0,.2,.56,'y',12)}
  for(let i=0;i<3;i++){const c=[C.ara,C.arb,C.arc][i];tube([pl((i*120+15)*D,.72,YE-.36),pl((i*120+15)*D,.66,YE-.55),pl((i*120+15)*D,.56,YD+.2)],.03,c,g);tube(range(0,60,8,x=>pl((i*120+15+x)*D,.56,YD+.22)),.022,c,g)}
  lat(re(1.52,1.56,.15,3.15),glass,h,0,75,210);
  bx(1,1.5,.6,wh,h,3.3,1.85,0);bx(.84,1.1,.04,C.avr,h,3.3,1.95,.31);bx(.5,.24,.02,dk,h,3.3,2.25,.34);for(let i=0;i<3;i++)cy(.035,.03,lp,h,3.1+i*.2,1.95,.34,'z',12);bx(.12,1.6,.12,dk,h,3.3,.3,-.1);
  wire([pl(90*D,.9,YP),[2.4,YP,0],[2.4,2.35,0],[2.8,2.35,0]],.03,cb,h);for(const y of[1.95,1.55])wire([[1.48,y,0],[2.8,y,0]],.03,cb,h);wire([[3.62,-.7,0],[3.62,1.1,0]],.018,lp,h)}
 // ブラシとスリップリング
 {const g=G[1].r,h=G[1].s;cy(.27,1.3,insu,g,0,1.68,0);for(const y of[1.35,2])lat(re(.27,.46,y-.13,y+.13),C.rin,g);for(const y of[1.35,2])for(const a of[90,200,320]){const q=arm(h,a*D);bx(.14,.14,.26,C.bru,q,0,y,.59);bx(.2,.2,.18,k.rm('bronze'),q,0,y,.74)}for(const a of[90,200,320])cy(.03,1.1,dk,arm(h,a*D),0,1.68,.86,'y',8);
  bx(1,1.2,.7,wh,h,3.3,1.65,0);bx(.84,.85,.04,C.avr,h,3.3,1.7,.36);for(let i=0;i<3;i++)cy(.035,.03,lp,h,3.1+i*.2,1.95,.39,'z',12);
  for(const x of[2.98,3.3,3.62]){cy(.15,.62,C.tr,h,x,.15,0);bx(.12,.95,.2,ir,h,x,.15,0);cy(.03,.06,k.rm('cu'),h,x,.3,.15,'z',12);cy(.03,.06,k.rm('cu'),h,x,0,.15,'z',12)}for(const y of[-.28,.58])bx(.95,.14,.26,ir,h,3.3,y,0);for(let i=0;i<3;i++)for(const[a,b]of[[-.6,-.3],[.6,1.1]])wire([[3.08+i*.22,a,0],[3.08+i*.22,b,0]],.025,cb,h);
  bx(.5,1.05,.34,C.fcb,h,1.95,1.68,0);for(const y of[1.35,2])bx(.3,.16,.04,dk,h,1.95,y,.18);for(const y of[2,1.35]){wire([[2.8,y,0],[2.2,y,0]],.04,cb,h);wire([[1.7,y,0],[.82,y,0]],.04,cb,h)}}
 // 磁束の線
 const me=grp(G[0].s,0,YE,0),mr=grp(R,0,YR,0);for(const a of[90,135,180,225])for(const y of[-.12,.12])tube([[a,1.14],[a,.8],[a+10,.5],[a+35,.5],[a+45,.8],[a+45,1.14],[a+36,1.38],[a+9,1.38]].map(([t,r])=>pl(t*D,r,y)),.012,ml,me,true);
 for(let i=0;i<8;i++)tube([[0,1.2],[0,1.8],[8,2.2],[37,2.2],[45,1.8],[45,1.2],[34,1.03],[11,1.03]].map(([t,r])=>pl((t+i*45)*D,r,0)),.014,ml,mr,true);for(const g of[me,mr])g.traverse(o=>o.renderOrder=5);
 // 電流の道 [点, 回る側か, 交流なら相(直流は-1), 色, 段階]
 const CA=0xffd75a,CD=0xff5a3c,CN=0x8fd0ff,arc=(a,b,r,y,n=10)=>range(a,b,n,x=>pl(x*D,r,y));
 const coil=[];for(let i=0;i<8;i++){const a=(22.5*0+i*45)*D,p=(x,y,z=1.6)=>[x*Math.cos(a)+z*Math.sin(a),YR+y,-x*Math.sin(a)+z*Math.cos(a)];if(i%2)coil.push(p(-.41,.88),p(.41,.92),p(.41,-.82),p(-.41,-.82),p(-.41,.8),p(.41,.84));else coil.push(p(-.41,.86),p(-.41,-.82),p(.41,-.82),p(.41,.86))}
 const dn=y=>[pl(-35*D,.27,y),pl(-35*D,.27,YR+1.02),pl(-35*D,1.2,YR+1.02)],up=y=>[pl(-62*D,1.2,YR+1.1),pl(-62*D,.27,YR+1.1),pl(-62*D,.27,y)];wire(dn(YD),.035,C.dip,R);wire(up(YD),.035,C.din,R);wire([pl(-35*D,.27,YD),pl(-35*D,.27,1.35)],.035,C.dip,G[1].r);wire([pl(-62*D,.27,YD),pl(-62*D,.27,1.2)],.035,C.din,G[1].r);
 const fld=[];for(const a of[90,135,180,225,270]){fld.push(...[[-11,.36],[-11,-.36],[11,-.36],[11,.36]].map(([t,y])=>pl((a+t)*D,1.05,YE+y)))}
 const out=i=>{const a=(66+i*9)*D;return{P:[pl(a,1.9,YR-.9),pl(a,1.9,YR+1.06),pl(a,2.75,YR+1.06),[2.9,-.79-i*.1,.18-i*.12]],a:i,c:CA,r:0}};
 const A=[[
 {P:[pl(90*D,.9,YP+.04),[2.4,YP+.04,.04],[2.4,2.35,.04],[2.8,2.35,.04]],a:0,c:CA,s:0},{P:arc(70,290,.79,YP+.24,20),a:0,c:CA,s:0},
 {P:[[2.8,1.95,.04],[1.48,1.95,.04],pl(80*D,1.2,YE+.36),...fld],a:-1,c:CD,s:2,q:1},{P:[pl(281*D,1.2,YE-.4),...arc(281,100,1.2,YE-.4,16),[1.48,1.55,.04],[2.8,1.55,.04]],a:-1,c:CN,s:2},
 ...[0,1,2].map(i=>({P:[...arc(i*120-70,i*120+15,.76,YE+.39,8),pl((i*120+15)*D,.93,YE+.2),pl((i*120+15)*D,.93,YE-.2),pl((i*120+15)*D,.74,YE-.42),pl((i*120+15)*D,.69,YE-.55),pl((i*120+15)*D,.62,YD+.25)],a:i,c:CA,r:1,s:3})),
 ...[0,2,4].map(i=>({P:[pl((i*60+15)*D,.56,YD+.22),pl((i*60+15)*D,.37,YD+.05),...arc(i*60+15,325,.37,YD+.05,12),pl(-35*D,.3,YD)],a:-1,c:CD,r:1,s:4})),...[1,3,5].map(i=>({P:[pl(298*D,.3,YD+.05),pl(298*D,.75,YD+.05),...arc(298,i*60+15,.75,YD+.05,12),pl((i*60+15)*D,.56,YD+.22)],a:-1,c:CN,r:1,s:4})),
 {P:[...dn(YD),...coil],a:-1,c:CD,r:1,s:5},{P:up(YD),a:-1,c:CN,r:1,s:5},...[0,1,2].map(i=>({...out(i),s:6}))],[
 ...[0,1,2].map(i=>({P:[[3.08+i*.22,-.6,.04],[3.08+i*.22,-.3,.2],[3.08+i*.22,.55,.2],[3.08+i*.22,1.1,.04]],a:i,c:CA,s:0})),
 {P:[[3.3,1.2,.42],[3.3,2,.42],[2.8,2,.06]],a:-1,c:CD,s:1},{P:[[2.8,1.35,.06],[3.05,1.35,.42],[3.05,1.9,.42]],a:-1,c:CN,s:1},{P:[[2.8,2,.06],[2.2,2,.06],[2.2,2,.23],[1.7,2,.23],[1.7,2,.06]],a:-1,c:CD,s:2},{P:[[1.7,1.35,.06],[1.7,1.35,.23],[2.2,1.35,.23],[2.2,1.35,.06],[2.8,1.35,.06]],a:-1,c:CN,s:2},
 {P:[[1.7,2,.06],[.8,2,.1],...arc(80,-35,.49,2,12)],a:-1,c:CD,s:3},{P:[...arc(-62,80,.49,1.35,12),[.8,1.35,.1],[1.7,1.35,.06]],a:-1,c:CN,s:3},
 {P:[...dn(2),...coil],a:-1,c:CD,r:1,s:4},{P:up(1.35),a:-1,c:CN,r:1,s:4},...[0,1,2].map(i=>({...out(i),s:5}))]].map(L=>L.map(l=>{const d=[0];for(let i=1;i<l.P.length;i++)d.push(d[i-1]+Math.hypot(...l.P[i].map((v,j)=>v-l.P[i-1][j])));return{...l,d,l:d[d.length-1],n:Math.max(3,Math.round(d[d.length-1]*5.5)),k:lin(l.c)}}));
 const N=Math.max(...A.map(L=>L.reduce((a,l)=>a+l.n,0))),pt=k.pts(N,.19);let ph=0,th=.2;
 const upd=dt=>{if(ro)th+=dt*.35;ph+=dt*Math.min(1,I*1.2);R.rotation.y=th;G.forEach((g,i)=>g.r.visible=g.s.visible=i===m);const q=ST[m][s];me.visible=mg&&!m&&I>0&&(s<0||s===2||s===3);mr.visible=mg&&I>0&&(s<0||s>=ST[m].length-2);ml.opacity=.2+.55*Math.min(1,I);
  if(play&&dt){tm+=dt;if(tm>7){if(s<ST[m].length-1)go(s+1);else{play=false;say()}}}
  let j=0;const ct=Math.cos(th),sn=Math.sin(th);for(const l of A[m]){const sh=l.a>=0?.28*Math.sin(ph*5+l.a*2.094):ph*.9,on=s<0||l.s===s;for(let n=0;n<l.n;n++){let x=((n+.5)/l.n*l.l+sh)%l.l;if(x<0)x+=l.l;let i=1;while(l.d[i]<x&&i<l.d.length-1)i++;const f=(x-l.d[i-1])/(l.d[i]-l.d[i-1]||1),a=l.P[i-1],b=l.P[i],X=a[0]+(b[0]-a[0])*f,Y=a[1]+(b[1]-a[1])*f,Q=a[2]+(b[2]-a[2])*f;pt.put(j++,l.r?X*ct+Q*sn:X,I>0&&on?Y:-99,l.r?Q*ct-X*sn:Q,l.k)}}
  for(;j<N;j++)pt.put(j,0,-99,0,CC);pt.up();k.hot(C,q?q.c:[])},CC=lin(0);
 k.start(upd);draw3=()=>{if(still){upd(0);k.snap()}};window.__bl={k,set(a,b,v){m=a;play=false;nums();go(b);if(v!==undefined){k.view=-1;k.set(v)}k.snap()},rot(x){th=x;ro=false}}}
// 回路図。3Dと同じ段階を光らせる
{const L=(d,x='')=>`<path d="${d}" ${x}/>`,X=(x,y,t,a='middle',z=14)=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}">${t}</text>`,co=(x,y,n=4)=>L(`M${x} ${y}`+'a7 7 0 0 1 0 14'.repeat(n)),di=(x,y)=>`<path d="M${x-8} ${y+6}h16l-8 -13z" class="f"/>`+L(`M${x-8} ${y-7}h16`),g=(i,t)=>`<g data-s="${i}">${t}</g>`;
 const Y3=(x,y)=>[0,1,2].map(i=>L(`M${x} ${y+i*34}h8`+'a6 6 0 0 1 12 0'.repeat(3)+'h10')).join('')+L(`M${x} ${y}v68`);
 $('bl-ck').innerHTML=`<rect x="352" y="34" width="400" height="196" rx="8" class="rt"/>${X(552,24,'軸と一緒に回る側')}${X(170,24,'止まっている側')}${X(856,24,'止まっている側')}`
 +g(0,`<circle cx="46" cy="130" r="28" class="b"/>${X(46,135,'PMG')}${X(46,186,'永久磁石')}${X(46,204,'発電機')}${L('M74 120h36M74 130h36M74 140h36')}`)+g(1,`<rect x="110" y="92" width="76" height="76" rx="5" class="b"/>${X(148,135,'AVR')}${X(148,190,'整流と調整')}`)
 +g(2,L('M186 102h106M186 158h106')+co(292,102)+X(268,190,'励磁機の界磁'))+`<path d="M312 118h26M312 130h26M312 142h26" class="m"/>${X(325,222,'磁束',undefined,13)}<path d="M325 208V154" class="m" stroke-dasharray="3 4"/>`
 +g(3,Y3(372,96)+X(398,190,'電機子'))+g(4,L('M418 96h66M418 130h110M418 164h154M484 60v140M528 60v140M572 60v140M484 60h132M484 200h132')+[484,528,572].map(x=>di(x,80)+di(x,182)).join('')+X(528,222,'回転整流器(6個)'))
 +g(5,L('M616 60h74v42M616 200h74v-42')+co(690,102)+X(690,222,'界磁コイル'))+`<path d="M710 118h60M710 130h60M710 142h60" class="m"/>`+g(6,Y3(784,96)+L('M822 96h60M822 130h60M822 164h60')+X(826,190,'固定子')+X(890,135,'出力','start'))
 +g(1,L('M866 164v88H148v-54','stroke-dasharray="5 5"')+X(480,268,'端子電圧を測ってAVRへ伝える'))}
// 励磁を変えたときの遅れ
let up=true;const lag=()=>{const te=+$('bl-te').value,tf=5,T=up?1.6:tf/3;$('bl-te-v').textContent=te.toFixed(1)+'秒';$('bl-up').setAttribute('aria-pressed',up);$('bl-dn').setAttribute('aria-pressed',!up);
 const two=x=>(tf*Math.exp(-x/tf)-te*Math.exp(-x/te))/(tf-te),a=up?x=>100+100*(1-Math.exp(-x/tf)):x=>100*Math.exp(-x/T),b=up?x=>100+100*(1-two(x)):x=>100*two(x),X=up?5:15,hit=f=>{for(let x=0;x<60;x+=.01)if(up?f(x)>=130:f(x)<=20)return x.toFixed(1)+'秒'};
 $('bl-lo').innerHTML=[[up?'130%まで増える時間:サイリスタ':'20%まで減る時間:サイリスタ',hit(a)],[up?'130%まで増える時間:ブラシレス':'20%まで減る時間:ブラシレス',hit(b)]].map(([p,q])=>`<div>${p}<b>${q}</b></div>`).join('');
 if(cur!=='exciter')return;plot($('bl-c'),{x:[0,X],y:up?[90,170]:[0,100],xt:up?[0,1,2,3,4,5]:[0,3,6,9,12,15],yt:up?[100,120,140,160]:[0,25,50,75,100],xl:'操作してからの時間 [秒]',yl:'発電機の界磁電流 [%]',h:270,fx:x=>x.toFixed(1)+'秒',s:[{d:range(0,X,90,x=>[x,a(x)]),c:'--sub',n:'サイリスタ励磁',dash:1,at:up?[2.6,a(2.6)+7,'end']:[.15,5]},{d:range(0,X,90,x=>[x,b(x)]),c:'--c1',n:'ブラシレス励磁',w:3,at:up?[2.8,b(2.8)-9]:[5,b(5)+6]}]})};
$('bl-te').oninput=lag;$('bl-up').onclick=()=>{up=true;lag()};$('bl-dn').onclick=()=>{up=false;lag()};
let made=false;const o=onShow.exciter;onShow.exciter=()=>{o();if(!made){made=true;make()}k?.run();lag()};addEventListener('resize',lag);nums();say();lag()}
