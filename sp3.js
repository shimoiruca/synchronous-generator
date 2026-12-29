// 回転速度の検出器の3D(日英で共通)。速度の検出はPMGかSSGの一方なので、選んだ方式の部品だけを軸に付ける。横に計器用変圧器(VT)
// S:{n:速度[%], md:見ている方式, th:軸の角度[rad]}
function SP3(k,S){const{T,mt,tr,mesh,bx,cy,lat,re,grp,rm,lin,H}=k,S0=62,SL=236,d=DT(k,S0,SL),{D,PI,cap,P,vis,ring,BG,CG,CZ,CX,inst,rods,sect,ext,TB,helixG}=d,W=k.scene,cl=(p,m,g=W)=>lat(p,m,g,cap,S0,SL);
 const zn=rm('zinc'),stl=rm('steel'),sh=rm('shaft'),cast=rm('cast'),paint=mt(0x5d7276,.3,.44),lam=rm('lam'),cu=rm('cu'),en=mt(0x9a4a22,.55,.34),brz=rm('bronze'),bk=mt(0x1f2529,.12,.55),blk=mt(0x2a2f33,.1,.7),cab=mt(0xc9c8b8,.12,.44),fr4=mt(0xb58a4a,.02,.6),epo=mt(0x6e2f22,.02,.34),alu=mt(0xb9bfc2,.85,.36),con=mt(0xa9a79e,0,.95);
 const YG=.1,YP=1.72,NP=20,NZ=60;
 // ── 発電機の上ブラケット(床)と主軸 ──
 lat([[.5,-1.3],[2.6,-1.3],[2.6,-1.15],[.5,-1.15]],paint,W,cap,S0,SL);inst(CG(.05,.05),zn,ring(24).filter(a=>vis(a)).map(a=>[P(a,2.4,-1.125)]));for(const a of ring(8,.5).filter(a=>vis(a,6)))inst(BG(.06,.22,1.7),paint,[[P(a,1.6,-1.41),a]]);
 const R=grp();lat([[.02,-1.9],[.3,-1.9],[.3,-.3],[.34,-.28],[.34,-.12],[.26,-.1],[.26,.42],[.22,.46],[.22,.92],[.02,.92]],sh,R);
 // 方式ごとの組。take()で、直前までに足した部品をまとめて移す
 const QP=[grp(R),grp()],QG=[grp(R),grp()];let nR=R.children.length,nW=W.children.length;const take=q=>{R.children.slice(nR).forEach(o=>q[0].add(o));W.children.slice(nW).forEach(o=>q[1].add(o));nR=R.children.length;nW=W.children.length};
 // 継手: PMGの軸を、絶縁した継手でつなぐ
 lat([[.02,.92],[.33,.92],[.33,1.0],[.02,1.0]],stl,R);lat([[.02,1.0],[.33,1.0],[.33,1.03],[.02,1.03]],fr4,R);lat([[.02,1.03],[.33,1.03],[.33,1.11],[.14,1.13],[.12,1.2],[.12,2.42],[.02,2.42]],sh,R);inst(CG(.028,.28),zn,ring(6).map(a=>[P(a,.26,1.015)]),R);
 take(QP);
 // ── SSG: 歯車、ピックアップ、腕 ──
 lat([[.02,.92],[.2,.92],[.2,.96],[.17,.985],[.02,.985]],stl,R);inst(CG(.022,.04),zn,ring(6).map(a=>[P(a,.13,.995)]),R);
 {const s=new T.Shape(),r0=.86,r1=.94,q=360/NZ;for(let i=0;i<NZ;i++)for(const[a,r]of[[-.27,r0],[-.23,r1],[.23,r1],[.27,r0]]){const t=(i+a)*q*D,x=r*Math.sin(t),y=r*Math.cos(t);i||a!==-.27?s.lineTo(x,y):s.moveTo(x,y)}s.closePath();for(let i=0;i<6;i++){const h=new T.Path(),t=(i+.5)*60*D;h.absarc(.56*Math.sin(t),.56*Math.cos(t),.13,0,6.2832,true);s.holes.push(h)}const c=new T.Path();c.absarc(0,0,.25,0,6.2832,true);s.holes.push(c);const g=new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:20});g.rotateX(H);g.translate(0,YG+.06,0);mesh(g,rm('steel'),R);lat(re(.25,.38,YG-.12,YG+.12),stl,R);inst(CG(.026,.05),zn,ring(6).map(a=>[P(a,.32,YG+.14)]),R)}
 // 切り開いたピックアップ(手前右)と、予備のピックアップ(左奥)
 const PA=52,pk=(a,open)=>{const g=grp(W,0,YG,0);g.rotation.y=a*D;const b=grp(g,0,0,.985);b.rotation.x=H; // +yが外向き
  const c0=open?235:0,c1=open?250:360,L=(p,m)=>lat(p,m,b,cap,c0,c1);L([[.066,0],[.085,0],[.085,.62],[.066,.62]],stl);inst(CG(.13,.045),zn,[[[0,.3,0]],[[0,.42,0]]],b);L([[.03,.0],[.066,.0],[.066,.02],[.03,.02]],fr4);
  lat([[.002,.0],[.02,.0],[.026,.03],[.026,.26],[.002,.26]],rm('steel'),b);const mg=lat(re(.002,.05,.262,.42),mt(0x3b4146,.6,.4),b);if(open){lat(re(.031,.036,.03,.25),fr4,b);lat(re(.036,.062,.035,.245),en,b,en,c0,c1);inst(new T.TorusGeometry(.0615,.0035,6,40).rotateX(H),en,range(0,22,22,i=>[[0,.04+i*.0092,0]]),b).visible=false}
  L([[.0,.62],[.085,.62],[.085,.68],[.05,.72],[.0,.72]],bk);TB([[0,.72,0],[0,.95,0],[.05,1.12,.12],[.05,1.15,.6],[.05,1.15,.95]],.02,bk,b,30,8);
  // 取付け腕
  bx(.4,.05,.36,paint,g,0,0,1.36).rotation.x=H;bx(.4,.05,.5,paint,g,0,-.42,1.6);bx(.05,.75,.3,paint,g,-.17,-.52,1.5);bx(.05,.75,.3,paint,g,.17,-.52,1.5);bx(.5,.05,.55,paint,g,0,-1.12,1.55);inst(CG(.03,.05),zn,[[-.18,1.38],[.18,1.38],[-.18,1.74],[.18,1.74]].map(([x,z])=>[[x,-1.08,z]]),g);return{g,b,mg}};
 const p1=pk(PA,true);pk(236,false);
 // 磁束の線(歯が正面に来ると濃くなる)
 const fm=new T.MeshBasicMaterial({color:lin(0x5fe0b0),transparent:true,opacity:.5,depthTest:false,toneMapped:false});{for(const s of[-1,1])for(const e of[0,1]){const o=mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[0,.42,0],[0,.1,0],[0,-.06-.03*e,0],[s*(.05+.04*e),-.09-.05*e,0],[s*(.1+.05*e),-.04,0],[s*(.12+.05*e),.2,0],[s*(.09+.05*e),.44,0],[0,.45+.03*e,0]].map(q=>new T.Vector3(...q)),true),70,.0045,6,true),fm,p1.b);o.renderOrder=6}}
 take(QG);
 // ── PMG: 磁石の回転子と、巻線を巻いた固定子 ──
 const G=[1.36,2.08],RM=.56;lat(re(.12,.2,G[0]+.02,G[1]-.02),stl,R);inst(BG(.035,.5,.27),cast,ring(5).map(a=>[P(a,.31,YP),a]),R);lat(re(.41,.475,G[0]+.05,G[1]-.05),stl,R);const mag=mt(0x33383c,.35,.5);inst(sect(.478,RM-.012,7.1*D,.56).translate(0,-.28,0),mag,ring(NP).map(a=>[[0,YP,0],a]),R);for(const y of[-.2,0,.2])lat(re(RM-.011,RM-.004,YP+y-.05,YP+y+.05),alu,R);
 for(const[i,c]of[[0,0xb8452e],[1,0x3f78b4]])inst(sect(.49,RM-.02,5*D,.008),mt(c,.1,.5),ring(NP/2,i/2).map(a=>[[0,YP+.281,0],a]),R);
 cl(re(.665,.86,YP-.28,YP+.28),lam);const NS=60,as=ring(NS).filter(a=>vis(a,1.5));inst(BG(.036,.56,.09),lam,as.map(a=>[P(a,.622,YP),a]));inst(BG(.027,.62,.066),en,ring(NS,.5).filter(a=>vis(a,2)).map(a=>[P(a,.632,YP),a]));
 const cm=[0,1,2].map(()=>mt(0x9a4a22,.5,.36,{emissive:lin(0xffa030),emissiveIntensity:0}));{const l=[[],[],[]];ring(NS,.5).forEach((a,i)=>{const b=a+9,e=a+18;if(!vis(a,2)||!vis(e,2))return;for(const s of[-1,1])l[i%3].push([P(a,.63,YP+s*.31),P(b,.71,YP+s*.42),.028],[P(b,.71,YP+s*.42),P(e,.77,YP+s*.31),.028])});l.forEach((q,i)=>rods(q,cm[i]))}for(const s of[-1,1])d.arc(.8,YP+s*.4,S0+2,S0+SL-2,.018,cu);
 // 枠、軸受、ふた、絶縁板、端子箱
 cl([[.86,G[0]-.16],[.93,G[0]-.16],[.93,G[1]+.16],[.86,G[1]+.16]],cast);inst(BG(.025,.66,.08),cast,ring(28).filter(a=>vis(a,3)).map(a=>[P(a,.96,YP),a]));cl([[.2,G[1]+.16],[1.0,G[1]+.16],[1.0,G[1]+.23],[.5,G[1]+.23],[.3,G[1]+.42],[.2,G[1]+.42]],cast);cl([[.2,G[0]-.23],[1.0,G[0]-.23],[1.0,G[0]-.16],[.2,G[0]-.16]],cast);for(const y of[2.42,1.17]){const z=y>2?G[1]+.29:G[0]-.195;lat(re(.12,.15,z-.05,z+.05),stl,W,cap,S0,SL);lat(re(.175,.205,z-.05,z+.05),stl,W,cap,S0,SL);inst(new T.SphereGeometry(.026,12,10),zn,ring(14).map(a=>[P(a,.163,z)]),W)}cl([[.0,G[1]+.42],[.3,G[1]+.42],[.3,G[1]+.45],[.0,G[1]+.47]],cast);inst(CG(.022,.05),zn,ring(16).filter(a=>vis(a,2)).flatMap(a=>[P(a,.965,G[1]+.25),P(a,.965,G[0]-.25)]).map(p=>[p]));
 // PMGを支える胴と、軸電流を切る絶縁板
 cl(re(.94,1.0,G[0]-.31,G[0]-.23),paint);cl(re(.88,1.06,G[0]-.345,G[0]-.31),fr4);cl(re(.88,1.06,G[0]-.42,G[0]-.345),paint);for(const a of ring(5,.5).filter(a=>vis(a,8)&&Math.abs(a-236)>18)){inst(BG(.18,2.1,.05),paint,[[P(a,1.02,-.1),a]]);inst(BG(.05,2.1,.16),paint,[[P(a,1.09,-.1),a]])}cl([[.96,-1.15],[1.2,-1.15],[1.2,-1.09],[.96,-1.09]],paint);
 {const g=grp(W);g.rotation.y=78*D;bx(.36,.44,.2,cast,g,0,YP,1.09);bx(.32,.4,.03,paint,g,0,YP,1.2);inst(CZ(.016,.03),zn,[-.13,.13].flatMap(x=>[-.17,.17].map(y=>[[x,YP+y,1.22]])),g);cy(.04,.08,zn,g,0,YP-.26,1.1)}
 take(QP);
 // ── 信号の線と、制御盤(速度を計算する基板)、VT ──
 const CX0=3.55;TB([P(78,1.1,YP-.3),[1.6,.9,.5],[2.1,.4,.5],[2.7,.75,.45],[CX0-.62,.75,.3]],.028,bk,QP[1],50,8);TB([P(PA,2.05,-.05),[2.0,-.4,1.2],[2.5,-.1,.8],[CX0-.62,.35,.3]],.024,bk,QG[1],50,8);nR=R.children.length;nW=W.children.length;
 {const g=grp(W,CX0,.45,0);bx(1.2,3.2,.05,cab,g,0,0,-.42);for(const s of[-1,1])bx(.05,3.2,.85,cab,g,s*.6,0,0);bx(1.26,.06,.92,cab,g,0,1.62,0);bx(1.26,.14,.92,blk,g,0,-1.66,0);bx(1.1,2.9,.02,zn,g,0,0,-.36);for(let i=0;i<3;i++){const y=.95-i*.72;bx(.98,.5,.4,blk,g,0,y,-.12);bx(.98,.5,.02,alu,g,0,y,.09);for(let j=0;j<7;j++){bx(.11,.42,.015,j%3?mt(0xd5d6cf,.1,.45):blk,g,-.4+j*.135,y,.105);cy(.012,.012,mt(0x4fd07a,.1,.4,{emissive:lin(0x35c060),emissiveIntensity:.6}),g,-.4+j*.135,y+.16,.118,'z',8)}}bx(1.0,.12,.12,mt(0xe3e2d6,.02,.6),g,0,-1.25,-.2)}
 // 表示器
 const cv=document.createElement('canvas');cv.width=384;cv.height=120;const x2=cv.getContext('2d'),tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;const ds=mesh(new T.PlaneGeometry(.8,.25),new T.MeshBasicMaterial({map:tx,toneMapped:false}),W,CX0,1.4,.12);let dk='';
 // VT: モールド形。発電機の端子から
 {const g=grp(W,3.4,-1.0,1.25);bx(1.5,.1,.7,paint,g,0,-.25,0);for(const x of[-.48,0,.48]){const m=ext([[-.17,-.2],[.17,-.2],[.17,.12],[.1,.2],[-.1,.2],[-.17,.12]],.42,.02);mesh(m,epo,g,x,0,0);inst(d.shed(.34,.045,.08,.06),epo,[[[x,.2,-.08]]],g);cy(.02,.1,cu,g,x,.58,-.08);bx(.22,.1,.05,blk,g,x,-.12,.23);inst(CZ(.012,.03),brz,[-.06,.06].map(e=>[[x+e,-.12,.265]]),g)}rods([[[-.48,.62,-.08],[-.48,.95,-.3],.035],[[0,.62,-.08],[0,1.05,-.3],.035],[[.48,.62,-.08],[.48,1.15,-.3],.035]],cu,g);rods([[[-.48,.95,-.3],[1.6,.95,-.3],.045],[[0,1.05,-.3],[1.6,1.05,-.3],.045],[[.48,1.15,-.3],[1.6,1.15,-.3],.045]],cu,g);for(let i=0;i<3;i++)TB([[-.48+i*.48,-.12,.29],[-.48+i*.48,-.18,.42],[-.2,-.18,.46+i*.03],[-.75,-.1,.35]],.012,bk,g,20,6)}
 const N=90,PT=k.pts(N,.1),yl=lin(0xffd24a),or=lin(0xff9a4a),gr=lin(0x7fe0a0),cA=new T.CatmullRomCurve3([P(78,1.1,YP-.3),[1.6,.9,.55],[2.1,.4,.55],[2.7,.75,.5],[CX0-.62,.75,.35]].map(p=>new T.Vector3(...p))),cB=new T.CatmullRomCurve3([P(PA,2.05,0),[2.0,-.35,1.25],[2.5,-.05,.85],[CX0-.62,.38,.35]].map(p=>new T.Vector3(...p)));let ph=0;
 const upd=(dt,q)=>{QP.forEach(g=>g.visible=S.md===0);QG.forEach(g=>g.visible=S.md!==0);R.rotation.y=S.th;ph+=dt*(.15+q.n/100*.5);const e=S.th/D*NP/2;cm.forEach((m,i)=>m.emissiveIntensity=(S.md===0?.75:.0)*Math.min(1.2,q.n/100)*Math.abs(Math.sin((e+i*120)*D)));
  const f=((PA-S.th/D)/(360/NZ)%1+1)%1,al=Math.max(0,1-Math.abs(f>.5?f-1:f)*3.6);fm.opacity=(S.md===1?.14+.8*al:0);
  let j=0;const run=(c,col,on)=>{if(on)for(let i=0;i<28;i++){const p=c.getPoint((i/28+ph)%1);PT.put(j++,p.x,p.y+.03,p.z+.04,col)}};run(cA,yl,S.md===0&&q.n>1);run(cB,or,S.md===1&&q.n>.5);for(;j<N;j++)PT.put(j,0,-99,0,yl);PT.up();
  const t=q.txt;if(t!==dk){dk=t;x2.fillStyle='#0c1a14';x2.fillRect(0,0,384,120);x2.fillStyle='#7dffb0';x2.font='bold 54px monospace';x2.textAlign='center';x2.fillText(t,192,82);tx.needsUpdate=true}};
 return{upd,PA,YG,YP,NP,NZ,CX0,P}}
