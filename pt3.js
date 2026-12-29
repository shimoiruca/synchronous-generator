// 揚水のページの3D。可逆式ポンプ水車と発電電動機、入口弁、圧縮空気の設備(日英で共通)。S:運転の状態(pt.js)
// 角度aは手前(+z)を0とし、上から見て反時計回り。90°〜340°を作り、右手前を切り開いて中を見せる。水車の水とランナはaが増える向きに回る
// O: ほかの3Dの中に置くときの部品の作り手(発電方式の種類で使う)
function PT3(S,MD,stage,AIR,num,O){const L=(a,b)=>LANG==='en'?b:a,D=Math.PI/180,PI=Math.PI,oc=v=>v?L('開','Open'):L('閉','Closed');
const V=[[L('全体','Overall'),[.4,.85,-.4],20.5,[1,.5,1.5],1.0],[L('ランナとガイドベーン','Runner and guide vanes'),[.1,0,.1],5.6,[.62,.42,1.1],1.05],[L('吸出し管と水面','Draft tube and water level'),[-.9,-2,0],8.6,[.5,.18,1.4],1.15],[L('発電電動機','Generator-motor'),[0,3.35,0],7.2,[.9,.45,1.3],1.05],[L('上から(水の道)','From above (water path)'),[.7,0,-.3],12.6,[.0,1,.05],1.2],[L('空気の設備','Air equipment'),[-1.9,1.3,.2],9.6,[.15,.42,1.3],1.15],[L('入口弁','Inlet valve'),[4.1,.15,-2.6],6,[.45,.45,1.3],1.15]];
const lvY=()=>-.3-(1-S.lev)*1.3,RY=()=>k&&k.view===4?.75:5.25;let k=null;
const LB=[[L('うず巻きケーシング','Spiral casing'),()=>[-.99,-.1,2.5],[0,4]],[L('水圧管','Penstock'),()=>[5.6,.55,-2.64],[0,4,6]],[L('入口弁(球形弁)','Inlet valve (spherical)'),()=>[4.1,.95,-2.64],[0,4,6],()=>oc(S.ivo>.5)],[L('ステーベーン','Stay vanes'),()=>[1.86*Math.sin(-.42),.05,1.86*Math.cos(-.42)],[1]],[L('ガイドベーン','Guide vanes'),()=>[1.46*Math.sin(-.5),.1,1.46*Math.cos(-.5)],[0,1,4],()=>S.gvo>.02?(S.gvo*100).toFixed(0)+'%':L('全閉','Closed')],[L('ランナ','Runner'),()=>[.75,-.1,.75],[0,1,4]],[L('上カバー','Head cover'),()=>[1.2*Math.sin(-.36),.6,1.2*Math.cos(-.36)],[1]],[L('調速リング','Regulating ring'),()=>[-2.02,.98,.2],[1],null,1],[L('水車軸受','Turbine bearing'),()=>[.1,.9,.48],[1]],[L('ランナシール','Runner seal'),()=>[1.24*Math.sin(.6),.26,1.24*Math.cos(.6)],[1],null,1],
 [L('吸出し管','Draft tube'),()=>[-1.5,-3.6,-.6],[0,2]],[L('発電電動機','Generator-motor'),()=>[-1.4,3.0,.85],[0]],[L('固定子の鉄心と巻線','Stator core and winding'),()=>[1.5*Math.sin(-.35),3.1,1.5*Math.cos(-.35)],[3]],[L('回転子の磁極','Rotor poles'),()=>[.6,3.0,1.08],[3]],[L('空気冷却器','Air cooler'),()=>[-1.95,3.0,1.1],[3],null,1],[L('スラスト軸受','Thrust bearing'),()=>[.2,4.02,.55],[3]],[L('スリップリング','Slip rings'),()=>[.1,4.68,.27],[3]],[L('下部案内軸受','Lower guide bearing'),()=>[.1,2.1,.48],[3],null,1],[L('主軸','Main shaft'),()=>[.1,1.35,.19],[0,3],null,1],
 [L('水面','Water level'),()=>[-.3,lvY(),0],[0,1,2],()=>S.lev<.95?L('空気で押し下げ','Depressed by air'):null],[L('回転の向き','Rotation direction'),()=>[0,RY(),.78],[0,3,4],()=>S.spd>.005?(MD[S.md].dir>0?L('↺ 水車の向き','↺ Turbine direction'):L('↻ ポンプの向き','↻ Pump direction')):L('停止','Stop')],[L('ランナ室の空気','Air in runner chamber'),()=>[.9,-.35,.5],[1,2],()=>S.lev<.5?'':null],
 [L('空気圧縮機','Air compressor'),()=>[-3.5,1.75,-1.5],[5]],[L('圧縮空気槽','Compressed air receiver'),()=>[-3.85,2.9,1.2],[0,5]],[L('給気弁','Air supply valve'),()=>[-3.02,1.75,.7],[5],()=>AIR().sup>.5?L('開','Open'):AIR().sup>0?L('補給','Make-up'):L('閉','Closed')],[L('排気弁','Air exhaust valve'),()=>[3.05,1.75,-.8],[0,5],()=>oc(AIR().exh)],[L('大気へ','To atmosphere'),()=>[3.7,3.05,-.85],[5],null,1],[L('水位検出器','Water level detector'),()=>[-1.3,-1.45,0],[0,2]],[L('シール冷却水','Seal cooling water'),()=>[2.3,1.1,.98],[1,5],()=>AIR().cool?L('流す','On'):L('止める','Off')]];
k=O||K3('pt','pump',V,LB);if(!k)return null;
const{T,mt,tr,mesh,bx,cy,lat,re,grp,lin,pts,rm,scene:W,H}=k,S0=90,SL=250,cap=mt(0xc93f2a,.05,.65),conc=mt(0xaeaca4,0,.95),cc=mt(0x9a5a4a,0,.9),sst=mt(0xd6cdbd,.92,.27),paint=rm('paint'),cast=rm('cast'),steel=rm('steel'),zn=rm('zinc'),brz=rm('bronze'),shf=rm('shaft'),gry=rm('gray'),cu=rm('cu'),dark=mt(0x2a3237,.4,.5);
const at=(a,r,y)=>[r*Math.sin(a),y,r*Math.cos(a)],vis=(a,g=.03)=>{a=((a/D)%360+360)%360;return a>S0+g/D&&a<S0+SL-g/D},ring=(n,o=0)=>range(0,n-1,n-1,i=>(i+o)*2*PI/n);
const inst=(g,m,l,par)=>{const o=new T.InstancedMesh(g,m,l.length),q=new T.Object3D();l.forEach(([p,ry=0,sy=1],i)=>{q.position.set(...p);q.rotation.set(0,ry,0);q.scale.set(1,sy,1);q.updateMatrix();o.setMatrixAt(i,q.matrix)});o.frustumCulled=false;par.add(o);return o},CG=(r,h,s=6)=>new T.CylinderGeometry(r,r,h,s),BG=(w,h,d)=>new T.BoxGeometry(w,h,d);
const surf=(nu,nv,f,m,p)=>{const v=[],ix=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)v.push(...f(i/nu,j/nv));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;ix.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return mesh(g,m,p)};
const TB=(P,r,m,p,n=40,s=10)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(q=>new T.Vector3(...q)),false,'catmullrom',.1),n,r,s),m,p);
// 上から見る視点で外すもの(TOP)と、その視点だけで出すもの(LOW)
const TOP=grp(),LOW=grp(),GEN=grp(TOP),COV=grp(TOP);

// ---- うず巻きケーシング: 入口(a=180°)から巻き終わりへ細くなる。水は全周で内側へ入る ----
const Rs=p=>.17+.45*Math.sqrt(Math.max(0,1-p)),t0=p=>Math.asin(Math.min(.95,.2/Rs(p))),Rc=p=>2.06+Rs(p)*Math.cos(t0(p)),R0=Rs(0),C0=Rc(0),cas=(a0,a1,up,m,par,d=0)=>surf(Math.ceil((a1-a0)/5),18,(u,v)=>{const a=(a0+(a1-a0)*u)*D,p=(a-PI)/(2*PI),q=t0(p),t=up?q+(PI-q)*v:PI+(PI-q)*v,r=Rs(p)+d;return at(a,Rc(p)-r*Math.cos(t),r*Math.sin(t))},m,par);
for(const[a,b]of[[180,340],[450,530]]){cas(a,b,true,paint,TOP);cas(a,b,false,paint,W)}cas(340,450,false,paint,LOW);
for(const a of[340,450]){const g=surf(1,36,(u,v)=>{const p=(a*D-PI)/(2*PI),q=t0(p),t=q+(2*PI-2*q)*v,r=Rs(p)+.055*u;return at(a*D,Rc(p)-r*Math.cos(t),r*Math.sin(t))},cap,TOP)}
for(let a=200;a<530;a+=20){if(a>=335&&a<=455)continue;const p=(a*D-PI)/(2*PI),q=t0(p);TB(range(q+.1,2*PI-q-.1,26,t=>at(a*D,Rc(p)-(Rs(p)+.006)*Math.cos(t),(Rs(p)+.006)*Math.sin(t))),.012,cast,TOP,40,5)}
// ステーリングとステーベーン、ガイドベーン
lat(re(1.68,2.09,.2,.3),steel,TOP,cap,S0,SL);lat(re(1.68,2.09,-.3,-.2),steel,W,cap,S0,SL);{const g=lat(re(1.68,2.09,-.3,-.2),steel,LOW,null,-20,110)}
const vane=(ch,h,t)=>REAL.foil(T,(u,v)=>[[0,(u-.5)*h,(v-.5)*ch],[1,0,0],t],2,18),sv=vane(.4,.4,.085),TA=PI/2;
inst(sv,sst,ring(20,.5).filter(a=>vis(a)).map(a=>[at(a,1.88,0),a+TA+.62]),W);inst(sv,sst,ring(20,.5).filter(a=>!vis(a)).map(a=>[at(a,1.88,0),a+TA+.62]),LOW);
const GVR=1.46,LA=.27,gvg=vane(.5,.39,.085),GV=ring(20).map(a=>{const on=vis(a,.06),v=mesh(gvg,sst,on?W:LOW,...at(a,GVR,0)),o={a,v,on};if(on){const p=at(a,GVR,0);cy(.045,.86,shf,TOP,p[0],.62,p[2],'y',14);const ar=grp(TOP,p[0],.95,p[2]);bx(.09,.07,LA+.06,cast,ar,0,0,LA/2);cy(.085,.13,cast,ar,0,0,0,'y',16);cy(.03,.04,zn,ar,0,.08,0,'y',6);cy(.03,.13,brz,ar,0,.03,LA,'y',10);o.ar=ar;o.l=mesh(BG(1,.035,.06),steel,TOP)}return o});
// ---- 上カバー、下カバー、軸受、軸封 ----
lat([[.42,.34],[1.28,.34],[1.28,.2],[1.68,.2],[1.68,.3],[1.98,.3],[1.98,.42],[1.62,.42],[1.56,.54],[.6,.62],[.6,.74],[.42,.74]],paint,COV,cap,S0,SL);
{const g=new T.ExtrudeGeometry(new T.Shape([[.6,.6],[1.36,.55],[1.36,.62],[.8,.86],[.6,.86]].map(p=>new T.Vector2(...p))),{depth:.05,bevelEnabled:false});g.translate(0,0,-.025);inst(g,paint,ring(20,.5).filter(a=>vis(a)).map(a=>[[0,0,0],a-H]),COV)}
inst(CG(.03,.06),zn,ring(40).filter(a=>vis(a)).map(a=>[at(a,1.88,.45)]),COV);inst(CG(.075,.16,14),cast,GV.filter(o=>o.on).map(o=>[at(o.a,GVR,.6)]),COV);
lat([[1.28,-.2],[1.68,-.2],[1.68,-.46],[1.2,-.46],[.82,-.7],[.75,-.7],[.75,-.63],[1.24,-.38],[1.28,-.34]],paint,W,cap,S0,SL);
lat([[.3,.8],[.62,.8],[.62,1.14],[.56,1.14],[.56,.86],[.3,.86]],paint,COV,cap,S0,SL);lat(re(.2,.29,.88,1.08),brz,COV,null,S0,SL);lat(re(.21,.64,1.14,1.18),steel,COV,cap,S0,SL);lat(re(.22,.4,.44,.5),brz,COV,null,S0,SL);lat(re(.22,.4,.52,.58),dark,COV,null,S0,SL);lat(re(.22,.4,.6,.7),steel,COV,cap,S0,SL);
// 調速リングと支え、サーボモータ
lat(re(1.86,1.91,.42,.9),paint,COV,cap,S0,SL);const RG=grp(TOP);lat(re(1.88,2.12,.9,1.0),steel,RG,cap,S0,SL);inst(CG(.035,.16,10),brz,GV.filter(o=>o.on).map(o=>[at(o.a+.17,2.0,1.02)]),RG);
const SV=[205,290].map((g,i)=>{const a=g*D,d=i?-1:1,t=[Math.cos(a)*d,0,-Math.sin(a)*d],c=at(a,2.2,.95),q=grp(TOP,c[0]+t[0]*.95,.95,c[2]+t[2]*.95);q.rotation.y=Math.atan2(-t[2],t[0]);cy(.13,.62,mt(0x3f7f72,.35,.4),q,0,0,0,'x',20);for(const x of[-.32,.32])cy(.165,.05,cast,q,x,0,0,'x',20);const rod=mesh(BG(1,.07,.07),shf,TOP),e=at(a,2.16,.95);bx(.12,.12,.12,cast,RG,...e);return{rod,p:[c[0]+t[0]*.62,.95,c[2]+t[2]*.62],a}});
// ---- ランナ(7枚の長い羽根)。外周が薄く、直径が大きい ----
const R=grp(),cr=v=>[1.25-.8*v,.15-.42*Math.pow(v,1.8)],bd=v=>[1.25-.55*v,-.15-.35*Math.pow(v,1.5)],crm=mt(0xd6cdbd,.92,.27),bdm=tr(0xd6cdbd,.32);
lat([[.02,.28],[1.12,.28],[1.25,.22],...range(0,1,16,cr),[.3,-.44],[.14,-.54],[.02,-.56]],crm,R);
{const ot=range(1,0,14,v=>[bd(v)[0]+.03,bd(v)[1]-.045]),b=lat([...range(0,1,14,bd),...ot],bdm,R)}for(const r of[1.13,1.19])lat(re(r,r+.025,.28,.325),steel,R);lat(re(1.225,1.262,-.31,-.17),steel,R);
{const P=(u,v,a0)=>{const c=cr(v),b=bd(v),r=c[0]+(b[0]-c[0])*u;return at(a0-(1.95-.2*u)*Math.pow(v,.92),r,c[1]+(b[1]-c[1])*u)},v3=a=>new T.Vector3(...a),g=REAL.foil(T,(u,v)=>{const e=.01,p=P(u,v,0),a=v3(P(u,Math.min(1,v+e),0)).sub(v3(P(u,Math.max(0,v-e),0))),b=v3(P(Math.min(1,u+e),v,0)).sub(v3(P(Math.max(0,u-e),v,0))),n=a.cross(b).normalize();return[p,n.toArray(),.085]},10,30);inst(g,sst,ring(7).map(a=>[[0,0,0],a]),R)}
// 主軸と継手
const SH=grp(R);cy(.19,1.45,shf,SH,0,1.0,0);cy(.36,.08,shf,SH,0,1.6,0);cy(.36,.08,shf,SH,0,1.69,0);cy(.2,3.2,shf,SH,0,3.3,0);inst(CG(.035,.3),zn,ring(12).map(a=>[at(a,.29,1.645)]),SH);
// ---- 水車ピットの壁、機械を置く床 ----
lat(re(2.45,2.78,.74,2.28),conc,TOP,cc,S0,SL);lat(re(2.42,2.45,.74,2.28),paint,TOP,cap,S0,SL);lat(re(2.78,5.35,1.08,1.25),conc,TOP,cc,215,115);for(const[a,r]of[[225,4.9],[272,5],[322,4.9]])cy(.16,2.9,conc,TOP,...at(a*D,r,-.37),'y',18);
{const n=26,a0=218,a1=327,y=1.25,rr=5.22;for(const h of[.5,.95])TB(range(a0,a1,n,a=>at(a*D,rr,y+h)),.02,mt(0xd2a52a,.25,.42),TOP,60,6);inst(CG(.018,.95,6),mt(0xd2a52a,.25,.42),range(a0,a1,12,a=>[at(a*D,rr,y+.475)]),TOP)}
// ---- 発電電動機: 12極 ----
{const cw=vis,lam=rm('lam'),insu=rm('insu');lat(re(1.31,1.72,2.55,3.45),lam,GEN,cap,S0,SL);inst(BG(.06,1.12,.09),insu,ring(60).filter(a=>vis(a,.02)).map(a=>[at(a,1.315,3),a]),GEN);
 const lp=s=>{const y=3+s*.55;return new T.TubeGeometry(new T.CatmullRomCurve3([at(0,1.34,y),at(.03,1.36,y+s*.06),at(.19,1.52,y+s*.2),at(.35,1.6,y+s*.05),at(.37,1.6,y)].map(q=>new T.Vector3(...q))),14,.028,6)};for(const s of[1,-1])inst(lp(s),insu,ring(60).filter(a=>vis(a,.05)&&vis(a+.37,.02)).map(a=>[[0,0,0],a]),GEN);
 for(const y of[3.83,3.9,3.97])lat(re(1.5,1.56,y-.05,y-.005),cu,GEN,null,S0,SL);
 for(const y of[2.5,3.5])lat(re(1.42,1.74,y-.045,y+.045),steel,GEN,cap,S0,SL);inst(CG(.022,1.14,8),zn,ring(24).filter(a=>vis(a)).map(a=>[at(a,1.78,3)]),GEN);
 lat(re(1.98,2.04,2.28,4.05),paint,GEN,cap,S0,SL);for(const y of[2.31,2.75,3.25,4.0])lat(re(1.74,1.98,y-.025,y+.025),paint,GEN,cap,S0,SL);lat(re(2.0,2.62,2.28,2.36),paint,GEN,cap,S0,SL);inst(CG(.04,.1),zn,ring(16,.5).filter(a=>vis(a)).map(a=>[at(a,2.5,2.41)]),GEN);
 for(const g of[118,168,218,268,316]){const q=grp(GEN,...at(g*D,2.16,3.1));q.rotation.y=g*D;bx(.86,1.02,.05,gry,q,0,0,-.1);for(const x of[-.41,.41])bx(.05,1.02,.24,gry,q,x,0,0);for(const y of[-.5,.5])bx(.9,.09,.27,gry,q,0,y,0);inst(BG(.01,.92,.17),rm('fin'),range(0,17,17,i=>[[-.36+i*.0424,0,.01]]),q);for(const x of[-.25,.25]){cy(.045,.2,gry,q,x,-.5,.2,'z',12);cy(.075,.025,zn,q,x,-.5,.3,'z',14)}}
 // 回転子
 const rt=grp(SH),lz=rm('lamd');lat(re(.2,.42,2.55,3.45),paint,rt);inst(BG(.07,.8,.4),paint,ring(6).map(a=>[at(a,.58,3),a]),rt);lat(re(.74,.96,2.55,3.45),lz,rt);inst(BG(.24,.92,.24),lam,ring(12).map(a=>[at(a,1.06,3),a]),rt);inst(BG(.38,1.04,.15),cu,ring(12).map(a=>[at(a,1.06,3),a]),rt);
 {const sh=new T.Shape(range(-1,1,10,t=>new T.Vector2(.225*t,1.262-.022*t*t)).concat([new T.Vector2(.225,1.17),new T.Vector2(-.225,1.17)])),g=new T.ExtrudeGeometry(sh,{depth:.94,bevelEnabled:false});g.rotateX(-H);g.scale(1,1,-1);inst(g,lam,ring(12).map(a=>[at(a,0,2.53),a]),rt)}
 const pn=mt(0xb0432c,.1,.5),ps=mt(0x34709f,.1,.5);inst(BG(.2,.2,.012),pn,ring(6).map(a=>[at(a,1.264,3.2),a]),rt);inst(BG(.2,.2,.012),ps,ring(6,.5).map(a=>[at(a,1.264,3.2),a]),rt);
 for(const y of[2.47,3.53]){lat(re(.76,1.02,y-.015,y+.015),steel,rt);inst(BG(.012,.12,.2),steel,ring(24).map(a=>[at(a,.9,y+(y>3?.07:-.07)),a+.45]),rt)}
 // 下部ブラケットと案内軸受、上部ブラケットとスラスト軸受
 const br=(y,r1,r2,h)=>{const m=(r1+r2)/2,l=r2-r1;inst(BG(.1,h,l),paint,ring(6,.42).filter(a=>vis(a)).map(a=>[at(a,m,y),a]),GEN);for(const s of[-1,1])inst(BG(.26,.035,l),paint,ring(6,.42).filter(a=>vis(a)).map(a=>[at(a,m,y+s*h/2),a]),GEN)};br(2.1,.55,2.44,.26);br(4.18,.66,2.0,.26);
 lat([[.24,1.95],[.58,1.95],[.58,2.27],[.52,2.27],[.52,2.01],[.24,2.01]],paint,GEN,cap,S0,SL);lat(re(.21,.3,2.03,2.22),brz,GEN,null,S0,SL);
 lat([[.24,3.8],[.7,3.8],[.7,4.34],[.64,4.34],[.64,3.86],[.24,3.86]],paint,GEN,cap,S0,SL);lat(re(.23,.73,4.34,4.38),steel,GEN,cap,S0,SL);lat(re(.2,.56,4.02,4.12),shf,SH);for(let i=0;i<8;i++){const a=(i+.5)*45*D;if(!vis(a,.1))continue;const s=new T.Shape();s.absarc(0,0,.56,-.32,.32,false);s.absarc(0,0,.3,.32,-.32,true);const g=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false});g.rotateX(-H);mesh(g,brz,GEN,0,3.945,0).rotation.y=a-H;cy(.05,.08,steel,GEN,...at(a,.43,3.9))}
 // スリップリングとブラシ
 for(const y of[4.58,4.76]){lat(re(.2,.28,y-.05,y+.05),brz,SH);for(const a of[200,250,300]){bx(.07,.07,.12,dark,GEN,...at(a*D,.35,y)).rotation.y=a*D}}for(const a of[200,250,300])cy(.02,.5,steel,GEN,...at(a*D,.43,4.62));lat(re(.41,.45,4.85,4.88),steel,GEN,null,190,120)}
// ---- 吸出し管: 円すい、曲がり、広がり。奥の半分を残す ----
lat([[.75,-.7],[.8,-.7],[1.05,-2.25],[1.0,-2.25]],paint,W,cap,S0,180);for(const y of[-1.1,-1.6,-2.1])lat(re(.78-(y+.7)*.161,.85-(y+.7)*.161,y-.03,y+.03),cast,W,cap,S0,180);
const DP=new T.CatmullRomCurve3([[0,-2.25,0],[0,-2.8,0],[-.42,-3.42,0],[-1.35,-3.78,0],[-3,-3.82,0],[-4.7,-3.66,0]].map(p=>new T.Vector3(...p))),dsec=(u,q,f)=>{const p=DP.getPoint(u),t=DP.getTangent(u),hi=1-.28*u,wd=1+.42*u*u;return[p.x-t.y*hi*q*Math.cos(f),p.y+t.x*hi*q*Math.cos(f),wd*q*Math.sin(f)]};
surf(44,26,(u,v)=>dsec(u,1,PI+PI*v),paint,W);for(const f of[0,PI])surf(44,1,(u,v)=>{const p=dsec(u,1+.055*v,f);p[2]=.004;return p},cap,W);for(const u of[.3,.55,.8])TB(range(PI,2*PI,20,f=>dsec(u,1.03,f)),.035,cast,W,40,6);
// 水位検出器: 立ち上げ管と、高さの違う2つの検出部
{const g=grp(W,-1.3,0,.0),y1=mt(0xe0b02c,.2,.45);cy(.05,1.5,gry,g,0,-1.45,0,'y',12);for(const y of[-.85,-2.05])cy(.025,.4,gry,g,.22,y,0,'x',8);for(const y of[-1.1,-1.75]){bx(.16,.14,.16,y1,g,-.08,y,0);cy(.02,.1,dark,g,-.2,y,0,'x',8)}}
const wat=mesh(new T.CylinderGeometry(1,1,1,40,1,true),tr(0x2f8fd8,.25)),wtop=mesh(new T.CircleGeometry(1,48),tr(0x56bccb,.55));wtop.rotation.x=-H;let wy=null;const rAt=y=>y>-.7?Math.min(1.2,.76+(y+.7)*1.3):.75-(y+.7)*.161;
// ---- 水圧管と入口弁(球形弁)。手前の半分を開いて中を見せる ----
const PX=[0,2.3,3.28,4.92,6.7],pipe=(x0,x1,r,f0,f1,m,par)=>surf(6,24,(u,v)=>{const f=f0+(f1-f0)*v;return[x0+(x1-x0)*u,r*Math.sin(f),-C0+r*Math.cos(f)]},m,par);
pipe(0,2.3,R0,0,PI,paint,TOP);pipe(0,2.3,R0,PI,2*PI,paint,W);for(const[a,b]of[[2.3,3.28],[4.92,6.7]]){pipe(a,b,R0-.02,PI*.62,PI*2,paint,W);for(const f of[PI*.62,PI*2])surf(4,1,(u,v)=>{const r=R0-.02+.055*v;return[a+(b-a)*u,r*Math.sin(f),-C0+r*Math.cos(f)]},cap,W)}
for(const x of[1.3,5.7]){const g=new T.TorusGeometry(R0+.02,.035,8,40);g.rotateY(H);mesh(g,cast,x<2?TOP:W,x,0,-C0)}
for(const x of[3.2,3.3,4.9,5.0]){const o=lat(re(R0-.02,.82,-.045,.045),gry,W,null,0,360);o.rotation.z=H;o.position.set(x,0,-C0)}{const q=grp(W,0,0,-C0);q.rotation.z=H;for(const x of[-3.25,-4.95])inst(CG(.032,.26),zn,ring(20).map(a=>[at(a,.74,x)]),q)}
const BV=grp(W,4.1,0,-C0);{const g=new T.SphereGeometry(.98,48,28,PI*.0,PI*1.0,.3,PI-.6);const o=mesh(g,paint,BV);o.rotation.y=PI;const e=lat(range(.3,PI-.3,24,t=>[.98*Math.sin(t),.98*Math.cos(t)]).concat(range(PI-.3,.3,24,t=>[.93*Math.sin(t),.93*Math.cos(t)])),paint,BV,cap,92,176)}
const BR=grp(BV);{const n=22,y=.56,p=[...range(-y,y,n,h=>[Math.sqrt(.8*.8-h*h),h]),[.57,y],[.57,-y]],g=lat(p,sst,BR);g.rotation.z=H;const d=new T.SphereGeometry(.84,32,10,0,2*PI,0,.78);d.rotateX(H);d.scale(1,1,1);mesh(d,steel,BR);cy(.17,.62,shf,BR,0,1.05,0);cy(.17,.5,shf,BR,0,-.98,0);bx(.8,.1,.16,cast,BR,.32,1.34,0);cy(.05,.2,zn,BR,.66,1.38,0)}
lat(re(.18,.3,.86,1.2),gry,BV);lat(re(.18,.3,-1.15,-.86),gry,BV);bx(1.7,.55,1.3,conc,W,4.1,-1.45,-C0);bx(.5,.3,.5,gry,W,4.1,-1.1,-C0);
const BC=grp(BV,1.35,1.34,.95);cy(.12,.7,mt(0x3f7f72,.35,.4),BC,0,0,0,'x',18);for(const x of[-.35,.35])cy(.15,.04,cast,BC,x,0,0,'x',18);bx(.3,1.1,.1,paint,BV,1.35,.72,1.02);const brd=mesh(BG(1,.06,.06),shf,BV);let iva=S.ivo;
// ---- 圧縮空気の設備 ----
const EQ=grp(TOP),lamp=()=>mt(0xe2492f,.1,.45,{}),valve=(x,y,z,ry=0)=>{const g=grp(TOP,x,y,z);g.rotation.y=ry;cy(.13,.2,gry,g,0,0,0,'x',20);for(const s of[-.15,.15])cy(.13,.035,zn,g,s,0,0,'x',20);cy(.03,.26,shf,g,0,.2,0);const m=lamp();bx(.2,.2,.2,m,g,0,.4,0);return m};
{// 空気槽: 鏡板、脚、圧力計、安全弁、マンホール
 const g=grp(EQ,-3.85,0,.95),m=mt(0x9db2ae,.35,.4);cy(.44,1.55,m,g,0,2.42,0,'y',40);for(const[y,s]of[[3.195,1],[1.645,-1]]){const d=mesh(new T.SphereGeometry(.44,32,12,0,2*PI,0,H),m,g,0,y,0);d.scale.y=.5*s}for(const y of[1.7,3.14])lat(re(.44,.452,y-.012,y+.012),cast,g).position.set(0,0,0);for(let i=0;i<3;i++){const a=i*120*D+.4;bx(.07,.5,.1,cast,g,.36*Math.sin(a),1.5,.36*Math.cos(a)).rotation.y=a;bx(.16,.03,.16,cast,g,.36*Math.sin(a),1.265,.36*Math.cos(a))}
 cy(.15,.1,m,g,.12,2.1,.46,'z',24);cy(.19,.04,zn,g,.12,2.1,.52,'z',24);cy(.02,.24,zn,g,-.12,3.5,0);cy(.09,.04,mt(0xe8ebe6,.1,.4),g,-.12,3.62,.03,'z',20);cy(.035,.2,brz,g,.12,3.5,0);cy(.05,.12,mt(0xc0402c,.2,.4),g,.12,3.64,0)}
{// 圧縮機: 台、電動機、2気筒、ベルトの覆い、中間冷却器
 const g=grp(EQ,-3.55,1.25,-1.5);g.rotation.y=.35;const b=mt(0x3b6f8f,.3,.42);bx(1.35,.1,.7,cast,g,0,.05,0);cy(.19,.5,b,g,-.38,.33,.02,'x',24);inst(BG(.44,.42,.012),b,range(0,7,7,i=>[[-.38,.33,.02],0]),g);for(let i=0;i<8;i++){const o=bx(.44,.42,.012,b,g,-.38,.33,.02);o.rotation.x=i*PI/8}cy(.16,.08,dark,g,-.68,.33,.02,'x',20);bx(.36,.34,.4,cast,g,.32,.3,.02);for(const s of[-1,1]){const c=grp(g,.32,.46,.02);c.rotation.x=s*.55;cy(.11,.34,cast,c,0,.16,0,'y',20);for(let i=0;i<6;i++)cy(.155,.014,steel,c,0,.05+i*.048,0,'y',20);cy(.12,.06,b,c,0,.35,0,'y',20)}bx(.07,.5,.56,mt(0xd2a52a,.25,.42),g,-.04,.36,.02);TB([[.32,.88,.24],[.45,.95,0],[.32,.88,-.2]],.03,cu,g,16,8)}
const SP=[[-3.3,2.1,-1.6],[-3.3,2.35,-1.2],[-3.8,2.35,-.3],[-3.85,2.35,.55]],AP=[[-3.42,1.75,.85],[-1.05,1.75,.25],[-.95,1.65,.22],[-.95,.62,.22],[-.95,.1,.22]],EP=[[.8,.1,-.42],[.85,.62,-.45],[.85,1.65,-.46],[.95,1.75,-.47],[3.6,1.75,-.85],[3.7,1.85,-.86],[3.7,2.9,-.86]],CP=[[3.3,1.1,1.4],[1.05,1.1,.45],[.98,1.02,.42],[.98,.5,.42]];
{const pg=tr(0xb9c4c8,.36),seg=(P,r,m)=>{for(let i=1;i<P.length;i++){const A=new T.Vector3(...P[i-1]),B=new T.Vector3(...P[i]),o=mesh(CG(r,A.distanceTo(B),16),m,TOP);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize())}},fl=(P,r)=>{const o=lat(re(r*.9,r*1.75,-.03,.03),zn,TOP);o.position.set(...P);return o};
 seg(SP,.045,pg);seg(AP.slice(0,4),.075,pg);seg(EP.slice(1),.075,pg);seg(CP,.045,tr(0x2f8fd8,.4));for(const p of[AP[3],EP[1]])fl(p,.075);const e=fl(AP[0],.075);e.rotation.z=H;e.rotation.y=.24;
 cy(.14,.34,gry,TOP,3.7,3.02,-.86,'y',20);inst(CG(.145,.012,20),dark,range(0,5,5,i=>[[3.7,2.9+i*.045,-.86]]),TOP);const o=mesh(new T.ConeGeometry(.2,.12,20),gry,TOP,3.7,3.28,-.86)}
const vs=valve(-3.02,1.75,.75,.24),ve=valve(3.05,1.75,-.77,.14),vc=valve(2.3,1.1,.97,-.4);
// 回転の向きの矢印
const ym=mt(0xf2c94c,.1,.5),arw=grp(W,0,5.2,0);mesh(new T.TorusGeometry(.78,.04,8,48,PI*1.5),ym,arw).rotation.x=H;const tip=mesh(new T.ConeGeometry(.12,.28,18),ym,arw);

// ---- 水と空気の粒。水の道は1本ずつ決めておき、発電では順に、揚水では逆に進む ----
const NP=innerWidth<700?520:900,pp=k.wpts(NP,.1),cw=lin(0x9fe6ff),cair=lin(0xfff2b0),ccool=lin(0x56bccb),onC=lin(0x3fbf6f),offC=lin(0xe2492f),rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)},Q=range(0,NP-1,NP-1,i=>({s:rnd(i),e:rnd(i+.31),h:rnd(i+.57),f:rnd(i+.83)*2*PI}));
const path=(q,s)=>{const rr=.84*Math.sqrt(q.h);if(s<.16){const x=6.5*(1-s/.16);return[x,R0*rr*Math.sin(q.f),-C0-R0*rr*Math.cos(q.f)]}
 const aE=PI+q.e*2*PI*.96;if(s<.5){const g=(s-.16)/.34,a=PI+(aE-PI)*Math.min(1,g*1.25),p=(a-PI)/(2*PI),z=Math.max(0,(g-.75)/.25),r=Rc(p)-Rs(p)*rr*Math.cos(q.f)*-1;return at(a+z*.3,r*(1-z)+1.7*z,Rs(p)*rr*Math.sin(q.f)*(1-z)+(q.h-.5)*.32*z)}
 if(s<.6){const g=(s-.5)/.1;return at(aE+.3+.42*g,1.7-.45*g,(q.h-.5)*(.32-.04*g))}
 if(s<.72){const g=(s-.6)/.12,u=.08+.84*(1-q.h),c=cr(g),b=bd(g);return at(aE+.72+.55*g,c[0]+(b[0]-c[0])*u,c[1]+(b[1]-c[1])*u)}
 const u=.08+.84*(1-q.h),r1=.45+.25*u,qr=.25+.68*u;if(s<.86){const g=(s-.72)/.14;return at(aE+1.27+.35*g,r1+(qr*1.0-r1)*g,(-.27-.23*u)*(1-g)-2.25*g)}
 return dsec((s-.86)/.14*.98,qr,PI/2-(aE+1.62))};
const along=(P,f)=>{const L2=[];let tot=0;for(let i=1;i<P.length;i++){const d=Math.hypot(...P[i].map((v,j)=>v-P[i-1][j]));L2.push(d);tot+=d}let x=f*tot;for(let i=0;i<L2.length;i++){if(x<=L2[i])return P[i].map((v,j)=>v+(P[i+1][j]-v)*x/L2[i]);x-=L2[i]}return P.at(-1)};
let t=0,ang=0,vw=-1,wt=0;
const upd=dt=>{t+=dt;const M=MD[S.md];if(M.seq){S.tq+=dt/22;if(S.tq>1.08)S.tq=0;const s=stage(),tq=S.tq,f=q=>clamp(q,0,1);S.lev=s<1?1:s===1?1-f((tq-.1)/.12):s>=4?f((tq-.62)/.12):0;S.spd=s<2?0:s===2?f((tq-.25)/.3):1;S.gvo=s>=5?f((tq-.78)/.1)*.7:0;S.ivo=s>=5?1:0;num()}
 else{S.lev+=(M.lv-S.lev)*Math.min(1,dt*2);S.spd+=((M.sp??1)-S.spd)*Math.min(1,dt*2);S.gvo+=(M.gv-S.gvo)*Math.min(1,dt*3);S.ivo=M.iv}
 if(k.view!==vw){vw=k.view;const top=vw===4;TOP.visible=SH.visible=!top;LOW.visible=top;crm.transparent=top;crm.opacity=top?.22:1;crm.depthWrite=!top;crm.needsUpdate=true;arw.position.y=top?.7:5.2;k.need()}
 ang+=dt*1.6*S.spd*M.dir;R.rotation.y=ang;const ga=S.gvo*.62,ph=ga*LA/2.0;RG.rotation.y=ph;
 for(const o of GV){o.v.rotation.y=o.a+TA+.07+ga;if(o.on){const h=o.a-.12+ga,p=at(o.a,GVR,1.0),q=at(o.a+.17+ph,2.0,1.0);o.ar.rotation.y=h;k.bar(o.l,[p[0]+LA*Math.sin(h),1.0,p[2]+LA*Math.cos(h)],q)}}
 for(const v of SV)k.bar(v.rod,at(v.a+ph,2.16,.95),v.p);
 iva+=(S.ivo-iva)*Math.min(1,(dt||1)*2.2);BR.rotation.y=-(1-iva)*H;{const a=BR.rotation.y;k.bar(brd,[.66*Math.cos(a),1.34,-.66*Math.sin(a)],[1.05,1.34,.95])}
 const y=lvY();if(wy===null||Math.abs(wy-y)>.01){wy=y;wat.geometry.dispose();const Y=Math.min(y,-.7);wat.geometry=new T.CylinderGeometry(rAt(Y)-.01,.98,Y+2.25,40,1,true);wat.position.y=(Y-2.25)/2}wtop.position.y=y;wtop.scale.setScalar(rAt(y));wat.visible=wtop.visible=S.lev<.98;
 if(M.dir>0){tip.position.set(.78,0,0);tip.rotation.set(-H,0,0)}else{tip.position.set(0,0,-.78);tip.rotation.set(0,0,-H)}arw.visible=S.spd>.005;
 const flow=M.seq?(stage()>=5?S.gvo/.7:0):(M.lv&&M.gv?1:0);let j=0;wt+=dt*.075*flow*M.dir;
 if(flow>.02)for(const q of Q){const p=path(q,((q.s+wt)%1+1)%1);pp.put(j++,p[0],p[1],p[2],cw)}
 const A=AIR();vs.color.copy(A.sup?onC:offC);ve.color.copy(A.exh?onC:offC);vc.color.copy(A.cool?onC:offC);
 const line=(P,n,v,c)=>{for(let i=0;i<n&&j<NP;i++){const p=along(P,((i/n)+t*v)%1);pp.put(j++,p[0],p[1],p[2],c)}};if(A.sup){line(SP,Math.round(14*A.sup)+6,.3,cair);line(AP,Math.round(50*A.sup)+10,.3,cair)}if(A.exh)line(EP,60,.3,cair);if(A.cool)line(CP,26,.35,ccool);
 if(S.lev<.97)for(let i=0;i<110&&j<NP;i++){const a=i*2.4+t*(A.exh?.6:1.5)*(M.dir||1),yy=y+.05+((i*.53)%1)*Math.max(.05,.05-y),r=(.15+.85*Math.sqrt((i*.37)%1))*(yy<-.45?.72:1.15);pp.put(j++,r*Math.sin(a),yy,r*Math.cos(a),cair)}
 for(;j<NP;j++)pp.put(j,0,-99,0,cw);pp.up();if(cur==='pump'&&MD[S.md].seq&&Math.round(t*10)%3===0)num()};
k.start(upd);return k}
