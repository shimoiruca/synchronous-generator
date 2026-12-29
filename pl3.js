// ペルトン水車の3D(日英で共通)。S:運転の状態(pl.js)。回転の中心はz軸、噴流はランナの下端を右から左へ打つ
function PL3(k,S){const{T,mt,tr,mesh,bx,cy,lat,re,grp,lin,pts,rm}=k,d=DT(k),{D,PI,cap,P,BG,CG,CZ,inst,ext,helixG,fl,ring,zn}=d,W=k.scene,JY=-1.38,X0=2.2,A2=55*D;
 const sst=mt(0xd6cdbd,.92,.24),sh=rm('shaft'),stl=rm('steel'),paint=rm('paint'),cast=rm('cast'),brz=rm('bronze'),con=mt(0xaeaca4,0,.95),dfm=mt(0xb7663a,.55,.42);
 // ── ランナ: 円板と、2本のボルトで留めたバケット20個 ──
 const R=grp(),NB=20;{const L=(p,m)=>{const o=lat(p,m,R);o.rotation.x=PI/2;return o};L([[.16,-.3],[.42,-.3],[.42,-.12],[.55,-.085],[1.22,-.085],[1.22,.085],[.55,.085],[.42,.12],[.42,.3],[.16,.3]],stl);
  const hb=CZ(.035,.07,6);inst(hb,zn,ring(12).flatMap(a=>[1,-1].map(s=>[[.33*Math.sin(a*D),.33*Math.cos(a*D),s*.32]])),R);
  // 椀の面: q=仕切りから外側へ、p=内周から外周へ。中ほどが深く、外周の端に切欠きがある
  const WZ=.31,HY=.27,DP=.19,th=.022,nu=18,nv=14,srf=(s,p,q,o)=>{const nt=p>0?1-.42*Math.exp(-((q/.3)**2)):1,h=HY*(1-.38*q**4)*nt,dq=Math.pow(Math.max(0,Math.sin(PI*Math.min(1,Math.max(0,.02+q*.93)))),.75),dp=Math.pow(Math.max(0,1-Math.abs(p)**2.4),.6),y=p*h*(1+o*.045),z=s*(q*WZ*(1+o*.04));return[DP*dq*dp*(1)+o*th*(.4+.6*dp)-.012*o*0,1.42+y,z]};
  const v=[],ix=[];for(const s of[1,-1])for(const o of[0,1]){const b=v.length/3;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)v.push(...srf(s,i/nu*2-1,j/nv,o));for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=b+i*(nv+1)+j,c=a+nv+1,f=(s>0)!==(o>0);f?ix.push(a,a+1,c,a+1,c+1,c):ix.push(a,c,a+1,a+1,c,c+1)}
   if(o){const b0=b-(nu+1)*(nv+1),e=[];for(let i=0;i<=nu;i++)e.push(i*(nv+1)+nv);for(let j=nv-1;j>=0;j--)e.push(nu*(nv+1)+j);const e2=[];for(let j=0;j<=nv;j++)e2.push(j);for(const E of[e,e2])for(let i=0;i<E.length-1;i++)ix.push(b0+E[i],b0+E[i+1],b+E[i],b0+E[i+1],b+E[i+1],b+E[i])}}
  const cup=new T.BufferGeometry();cup.setAttribute('position',new T.Float32BufferAttribute(v,3));cup.setIndex(ix);cup.computeVertexNormals();const at=range(0,NB-1,NB-1,i=>[[0,0,0],0,0,i*360/NB]);inst(cup,sst,at,R);
  // 仕切りの刃、背中の補強、円板をはさむ足
  inst(ext([[-.028,1.17],[.03,1.16],[.06,1.3],[.05,1.5],[0,1.57],[-.03,1.52]],.022),sst,at,R);inst(ext([[.06,1.12],[.2,1.12],[.235,1.42],[.19,1.6],[.17,1.6],[.2,1.42]],.035),sst,at,R);for(const s of[-1,1]){const g=ext([[-.03,.96],[.17,.96],[.2,1.02],[.21,1.26],[.02,1.22],[-.02,1.1]],.06);g.translate(0,0,s*.117);inst(g,sst,at,R)}
  const q=new T.Object3D(),bl=[],r2=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];for(let i=0;i<NB;i++)for(const[x,y]of[[.05,1.03],[.13,1.12]])bl.push([[...r2(x,y,i*2*PI/NB),0]]);inst(CZ(.026,.36,6),zn,bl,R);inst(CZ(.036,.31,12),stl,bl,R)}
 cy(.16,2.6,sh,W,0,0,-.55,'z',40);const shm=grp(R);inst(BG(.03,.1,.05),mt(0x3d4c54,.4,.5),[0,120,240].map(a=>[[.15*Math.sin(a*D),.15*Math.cos(a*D),.7],0,0,-a]),shm);{const c=lat([[.05,.7],[.3,.7],[.3,.78],[.05,.78]],stl,R);c.rotation.x=PI/2;inst(CZ(.022,.06,6),zn,ring(8).map(a=>[[.22*Math.sin(a*D),.22*Math.cos(a*D),.8]]),R)}
 // ── ケーシング: 手前を切り取り、奥の壁と胴を見せる。下は放水路 ──
 {const o=[[-2.05,-2.7],[-2.05,.2],[-1.75,1.25],[-1.0,1.95],[0,2.2],[1.0,2.35],[2.5,2.35],[3.15,1.95],[3.4,1.3],[3.4,-2.7]],Z=-.95,F=-.02;mesh(ext(o,.05),paint,W,0,0,Z);
  const E=o.slice(1).map((b,i)=>[o[i],b]).slice(0,6).concat([[[2.5,2.35],[2.78,2.18]],[[3.3,1.56],[3.4,1.3]],[[3.4,1.3],[3.4,-.92]],[[3.4,-1.84],[3.4,-2.7]]]);for(const[A,B]of E){const l=Math.hypot(B[0]-A[0],B[1]-A[1]),an=Math.atan2(B[1]-A[1],B[0]-A[0]),w=bx(l+.05,.05,F-Z,paint,W,(A[0]+B[0])/2,(A[1]+B[1])/2,(F+Z)/2);w.rotation.z=an;const c=bx(l+.05,.055,.012,cap,W,(A[0]+B[0])/2,(A[1]+B[1])/2,F+.006);c.rotation.z=an}
  inst(ext([[-.03,-2.6],[.03,-2.6],[.03,1.9],[-.03,1.9]],.09),paint,[-1.4,-.6,.6,1.4,2.2,2.9].map(x=>[[x,0,Z+.07]]));const bs=lat(re(.17,.5,-.12,.12),cast,W);bs.rotation.x=PI/2;bs.position.z=Z+.1;inst(CZ(.03,.06,6),zn,ring(10).map(a=>[[.4*Math.sin(a*D),.4*Math.cos(a*D),Z+.24]]));
  for(const x of[-2.35,3.7])bx(.6,.9,1.9,con,W,x,-3.15,-.6);bx(6.65,.9,.3,con,W,.67,-3.15,-1.4);for(const x of[-2.12,3.47])bx(.3,.05,1.5,stl,W,x,-2.7,-.6);mesh(BG(5.5,.03,1.5),tr(0x3f9fd0,.45),W,.67,-3.38,-.5);bx(5.5,.05,1.6,mt(0x7d7b72,0,.95),W,.67,-3.6,-.5)}
 // ── ノズル: 先を絞った管の中に、サーボの入った胴とニードル弁。上側(手前)を切り開く ──
 const S0=62,SL=236,noz=[];const nozzle=an=>{const g=grp();g.rotation.z=an;const n=grp(g,X0,JY,0),L=grp(n);L.rotation.z=-PI/2;const c=(p,m,q=L)=>lat(p,m,q,cap,S0,SL),y=v=>v;
  c([[.112,0],[.15,-.01],[.2,.08],[.36,.5],[.4,.62],[.35,.62],[.31,.5],[.112,.03]],sst);c([[.35,.62],[.5,.62],[.5,.7],[.4,.7],[.4,1.72],[.5,1.72],[.5,1.8],[.35,1.8]],paint);inst(CG(.024,.13),zn,ring(14,.5).filter(a=>{a%=360;return a>S0+4&&a<S0+SL-4}).flatMap(a=>[[P(a,.45,.66)],[P(a,.45,1.76)]]),L);
  // 中の胴(流線形)と、支える4枚の板、ピストンとばね
  c([[.08,.62],[.17,.68],[.21,.82],[.21,1.34],[.17,1.5],[.06,1.62],[0,1.64],[0,1.56],[.13,1.44],[.165,1.32],[.165,.84],[.13,.74],[.08,.7]],cast);for(const a of[90,200,270])bx(.16,.42,.03,cast,L,...P(a,.28,1.08)).rotation.y=(a+90)*D;
  const ndl=grp(L);lat([[0,0],[.04,.04],[.09,.13],[.145,.27],[.155,.36],[.13,.46],[.08,.56],[.055,.62],[.055,1.02],[0,1.02]],sst,ndl);cy(.16,.09,stl,ndl,0,1.05,0,'y',32);for(const e of[-.025,.025])mesh(new T.TorusGeometry(.158,.008,8,32),mt(0x24292d,.1,.8),ndl,0,1.05+e,0).rotation.x=PI/2;const sp=mesh(helixG(.1,.3,6,.014,7),zn,L,0,1.14,0);
  // デフレクタ: 軸のまわりに振れて、噴流の前へ入る受け皿
  const dg=grp(g,X0-.24,JY+.84,0);cy(.05,1.1,sh,dg,0,0,-.15,'z',18);for(const s of[-1,1]){mesh(ext([[-.045,.08],[.045,.08],[.06,0],[.035,-.55],[.07,-.74],[-.07,-.74],[-.035,-.5],[-.06,0]],.035),dfm,dg,0,0,s*.17);cy(.085,.06,brz,g,X0-.24,JY+.84,s*.3-.02,'z',20)}mesh(ext([[.13,-.6],[.03,-.78],[-.04,-.9],[-.17,-1.04],[-.2,-1.0],[-.08,-.86],[-.03,-.74],[.09,-.57]],.42),dfm,dg);
  const jt=cy(.1,1,tr(0x9fe6ff,.5),g,0,JY,0,'x',24);noz.push({ndl,sp,dg,jt})};nozzle(0);nozzle(A2);
 // 導水の管: 1本を2本に分ける
 {const co=Math.cos(A2),si=Math.sin(A2),at=(x,y)=>[x*co-y*si,x*si+y*co,0],E1=[X0+1.8,JY,0],E2=at(X0+1.8,JY),F2=at(X0+2.35,JY);d.TB([E2,F2,[F2[0]+.75,F2[1]+.5,0],[F2[0]+1.35,F2[1]+.1,0],[5.35,1.6,0],[5.45,0,0],[5.75,-1.05,0],[6.1,-1.32,0]],.37,paint,W,70,28);cy(.4,2.6,paint,W,E1[0]+1.3,JY,0,'x',36);const f=(x,y)=>{const o=lat(re(.36,.5,-.04,.04),stl,W);o.position.set(x,y,0);return o};f(E1[0]+.05,JY).rotation.z=-PI/2;const f2=f(E2[0]+.03,E2[1]+.05);f2.rotation.z=A2-PI/2;f(6.55,JY).rotation.z=-PI/2;bx(.5,.95,.7,con,W,5.1,-2.25,0);bx(.6,.12,.8,stl,W,5.1,-1.78,0)}
 // ── 動き ──
 const NP=620,pp=k.wpts(NP,.055,{mist:.7,w:.32,ms:8,mo:.16}),cw=lin(0x9fe6ff);let t=0,ang=0;
 k.start(dt=>{t+=dt;S.step(dt,t);const{nd,dfl,md,tm}=S,r=.018+.092*Math.sqrt(nd),on=nd>.02;
  for(const n of noz){n.ndl.position.y=-.27+.25*nd;n.sp.scale.y=(1.44-(1.1+n.ndl.position.y))/.3;n.sp.position.y=1.1+n.ndl.position.y;n.dg.rotation.z=(1-dfl)*1.5;n.jt.visible=on;const a=X0+.02,b=dfl>.5?X0-.26:.12;n.jt.scale.set(r/.1,a-b,r/.1);n.jt.position.x=(a+b)/2}
  const sp=md===2&&nd<.05?Math.max(0,1-tm*.05):1;ang+=dt*3*sp;R.rotation.z=-ang;
  let j=0;if(on)for(const an of[0,A2]){const co=Math.cos(an),si=Math.sin(an);for(let i=0;i<300;i++){const f=((i*.618)+t*1.6)%1;let x,y,z;if(dfl>.5){if(f<.15){x=X0-f/.15*.24;y=JY+((i*.37)%1-.5)*r;z=((i*.53)%1-.5)*r}else{const g=(f-.15)/.85;x=X0-.24-g*.75-.1*((i*.53)%1);y=JY-.1-g*1.75;z=((i*.37)%1-.5)*(.3+g*.3)}}
   else if(f<.55){x=X0-f/.55*(X0-.15);y=JY+((i*.37)%1-.5)*r*1.7;z=((i*.53)%1-.5)*r*1.7}else{const g=(f-.55)/.45,s=i%2?1:-1;x=.08+g*.35-.25*g*((i*.29)%1);y=JY-((i*.31)%1-.5)*.35-g*g*.9;z=s*(.3+g*.42)}let X=x*co-y*si,Y=x*si+y*co;if(an&&f>.55)Y-=((f-.55)/.45)**2*.8;pp.put(j++,X,Math.max(Y,-3.36),z,cw)}}
  for(;j<NP;j++)pp.put(j,0,-99,0,cw);pp.up()})}
