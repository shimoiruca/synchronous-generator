// 軸電流の3D(日英で共通)。軸、上下の軸受、ブラケット、基礎でできる電流の輪。S.st():{loop,brush,ins,bad}
function SV3(k,S){const{T,mt,tr,mesh,bx,cy,lat,re,grp,rm,lin,H}=k,S0=62,SL=236,d=DT(k,S0,SL),{D,cap,P,vis,ring,BG,CG,CZ,CX,inst,rods,sect,TB,pole}=d,W=k.scene,cl=(p,m,g=W)=>lat(p,m,g,cap,S0,SL);
 const zn=rm('zinc'),paint=rm('paint'),cast=rm('cast'),stl=rm('steel'),sh=rm('shaft'),brz=rm('bronze'),cu=rm('cu'),lam=rm('lam'),insu=rm('insu'),mica=rm('mica'),con=mt(0xa9a79e,0,.95),ccut=REAL.mat(new T.MeshStandardMaterial({color:lin(0x8f8b80),roughness:.95,side:T.DoubleSide}),'cut'),wm=mt(0xd3d0c6,.75,.33),bk=mt(0x20262b,.12,.55),gn=mt(0x3f9a55,.1,.5);
 const YU=2.0,YL=-1.55,R=grp();
 // 基礎(コンクリート)とピット
 lat([[1.55,-2.7],[2.75,-2.7],[2.75,-1.0],[1.95,-1.0],[1.95,-2.2],[1.55,-2.2]],con,W,ccut,S0,SL);lat(re(.0,1.55,-2.7,-2.55),con,W);
 // 主軸と回転子
 lat([[.02,-2.35],[.2,-2.35],[.22,-2.3],[.22,-1.95],[.25,-1.92],[.25,-1.1],[.24,-1.08],[.24,-.62],[.3,-.6],[.3,.6],[.24,.62],[.24,1.5],[.27,1.52],[.27,2.42],[.23,2.45],[.23,2.95],[.02,2.95]],sh,R);
 lat(re(.3,.42,-.5,.5),cast,R);inst(BG(.05,.86,.46),paint,ring(8).map(a=>[P(a,.62,0),a]),R);lat(re(.82,1.0,-.5,.5),stl,R);for(const[g,m]of pole(.36,1.0,.24,1.24,{half:.17}))inst(g,rm(m),ring(14).map(a=>[P(a,1.0,0),a]),R);inst(CG(.009,1.04,8),cu,ring(14).flatMap(a=>[-7,-3.5,0,3.5,7].map(e=>[P(a+e,1.226,0)])),R);for(const s of[-1,1])lat(re(1.21,1.236,s*.515-.01,s*.515+.01),cu,R);
 // 固定子と枠。上部ブラケットの荷重も電流も、枠を通って基礎へ
 cl(re(1.32,1.62,-.52,.52),rm('lamd'));for(const y of[-.26,0,.26])cl(re(1.315,1.625,y-.008,y+.008),bk);{const n=60,as=ring(n,.5).filter(a=>vis(a,1)),l=[];inst(BG(.055,1.16,.09),insu,as.map(a=>[P(a,1.325,0),a]));for(const a of as)for(const s of[-1,1])if(vis(a+9,1)&&vis(a+18,1))l.push([P(a,1.32,s*.58),P(a+9,1.42,s*.74),.045],[P(a+9,1.42,s*.74),P(a+18,1.52,s*.58),.045]);rods(l,insu)}
 cl(re(1.78,1.84,-1.0,1.42),paint);for(const y of[-.95,-.4,.4,1.38])cl(re(1.62,1.9,y-.025,y+.025),paint);inst(CG(.035,.09),zn,ring(20,.5).filter(a=>vis(a,3)).map(a=>[P(a,1.87,-.9)]));
 // 上部ブラケット: H形鋼の腕
 const arms=(y,h,r0,r1,l)=>{const m=(r0+r1)/2,w=r1-r0;inst(BG(.04,h,w),paint,l.map(a=>[P(a,m,y),a]));for(const s of[-1,1])inst(BG(.2,.03,w),paint,l.map(a=>[P(a,m,y+s*h/2),a]))},AU=ring(8,.25).filter(a=>vis(a,6));arms(1.55,.22,.5,1.82,AU);cl(re(.42,.98,1.42,1.46),paint);cl(re(.42,.98,1.62,1.66),paint);
 // 絶縁板(上の軸受台とブラケットの間)、絶縁したボルト
 const ip=grp(),ig=mt(0xc79a4c,0,.55,{emissive:lin(0xffc23a),emissiveIntensity:0});lat(re(.4,1.0,1.66,1.758),ig,ip,ig,S0,SL);const sp=grp();cl(re(.4,.98,1.66,1.758),stl,sp);inst(CG(.03,.22),zn,ring(12).filter(a=>vis(a,3)).map(a=>[P(a,.88,1.8)]));inst(CG(.052,.02,16),mica,ring(12).filter(a=>vis(a,3)).map(a=>[P(a,.88,1.835)]),ip);
 // 上の軸受: 油槽、パッド、ふた
 const brg=(y,rj,h,ro)=>{cl([[rj+.03,y-h],[ro,y-h],[ro,y+h],[ro-.05,y+h],[ro-.05,y-h+.05],[rj+.03,y-h+.05]],paint);cl(re(rj+.02,rj+.045,y-h+.05,y-.02),stl);cl(re(rj+.02,ro+.03,y+h,y+h+.035),stl);const l=ring(8,.5).filter(a=>vis(a,8));inst(sect(rj+.012,rj+.03,.3,h*.95),wm,l.map(a=>[[0,y-h*.4,0],a]));inst(sect(rj+.03,rj+.12,.3,h*.95),stl,l.map(a=>[[0,y-h*.4,0],a]));cl(re(ro-.24,ro-.19,y-h*.55,y+h*.7),paint);inst(CZ(.026,.2),zn,l.map(a=>[P(a,ro-.24,y+h*.1),a]));inst(CZ(.05,.04,6),zn,l.map(a=>[P(a,ro-.15,y+h*.1),a]));inst(CG(.02,.05),zn,ring(20).filter(a=>vis(a,2)).map(a=>[P(a,ro-.02,y+h+.05)]));lat(re(rj+.05,ro-.055,y-h+.05,y+h*.55),tr(0xe8a83a,.14),W,null,S0,SL)};
 brg(YU,.27,.24,.94);brg(YL,.25,.22,.78);
 // 下部ブラケットと、下の軸受台
 const AL=ring(6,.25).filter(a=>vis(a,8));arms(YL-.32,.18,.35,1.95,AL);cl(re(.34,.86,YL-.25,YL-.22),paint);inst(BG(.36,.05,.3),stl,AL.map(a=>[P(a,1.85,-2.19),a]));
 // 油管と絶縁つぎ手
 const PA=300,pipe=mt(0x7c8a8f,.6,.4);TB([P(PA,.94,1.92),P(PA,1.1,1.92),P(PA,1.18,1.8),P(PA,1.18,1.76)],.03,pipe,W,16,10);TB([P(PA,1.18,1.6),P(PA,1.18,1.2),P(PA,1.55,1.1),P(PA,1.75,1.1)],.03,pipe,W,24,10);cy(.05,.12,mica,ip,...P(PA,1.18,1.68));cy(.05,.12,stl,sp,...P(PA,1.18,1.68));for(const y of[1.6,1.76])cy(.062,.025,zn,W,...P(PA,1.18,y),'y',14);
 // 絶縁をまたいで短絡させた金具(絶縁が傷んだとき)
 const bad=grp(),rd=mt(0xb8452e,.6,.4,{emissive:lin(0xff4a20),emissiveIntensity:.5});inst(BG(.05,.3,.03),rd,[[P(-58,1.005,1.72),-58]],bad);for(const y of[1.62,1.83])mesh(CZ(.02,.04),zn,bad,...P(-58,1.02,y)).rotation.y=-58*D;
 // 接地ブラシ
 const GB=grp(),ga=22;lat(re(.22,.235,-2.22,-2.0),cu,R);{const g=grp(GB,0,-2.11,0);g.rotation.y=ga*D;bx(.09,.11,.16,mt(0x4a3a30,.5,.5),g,0,0,.32);bx(.13,.15,.14,brz,g,0,0,.42);bx(.05,.4,.05,zn,g,.1,-.18,.46);cy(.045,.08,rm('porc'),g,.1,-.4,.46);const s=[];for(let i=0;i<=30;i++){const a=i/30*12;s.push([.02*Math.cos(a)*0,.05+.03*Math.sin(a),.46+.02*Math.cos(a)])}TB([[0,.0,.49],[-.02,-.05,.62],[-.05,-.25,.72],[-.05,-.43,.9]],.018,gn,g,20,8);bx(.2,.03,.12,cu,g,-.05,-.435,.95);cy(.02,.05,zn,g,-.05,-.41,.95,'y',6)}
 // 電流の粒、放電、傷
 const N=260,PT=k.pts(N,.085),rC=lin(0xff5a3a),bC=lin(0x6fd0ff),gC=lin(0xffd86a),EA=-60,Q=(r,y)=>P(EA,r,y),LP=[[0,1.2],[0,YL+.05],[.24,YL+.05],[.7,YL],[.74,YL-.24],[1.2,YL-.32],[1.86,YL-.32],[1.88,-1.2],[1.83,-.9],[1.83,1.36],[1.6,1.55],[.96,1.56],[.95,1.75],[.92,YU],[.27,YU+.03],[0,YU+.03],[0,1.2]].map(q=>Q(...q)),mk=p=>{const a=[0];for(let i=1;i<p.length;i++)a.push(a[i-1]+Math.hypot(...p[i].map((v,j)=>v-p[i-1][j])));return u=>{const e=((u%1)+1)%1*a.at(-1);let i=1;while(i<p.length-1&&a[i]<e)i++;const f=(e-a[i-1])/(a[i]-a[i-1]||1);return p[i-1].map((v,j)=>v+(p[i][j]-v)*f)}},lp=mk(LP),gp=mk([[0,0,.0],[0,-2.0,0],P(ga,.2,-2.11),P(ga,.45,-2.11),P(ga+2,.72,-2.35),P(ga+2,.95,-2.53)]);
 const spk=[[YU,.27],[YL,.25]].map(([y,r])=>range(0,2,2,()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(6*3),3));const o=new T.Line(g,new T.LineBasicMaterial({color:0xfff2b8,transparent:true,toneMapped:false}));o.frustumCulled=false;W.add(o);return{o,y,r}})).flat(),lt=[YU,YL].map(y=>{const l=new T.PointLight(0xffb050,0,2.5);l.position.set(...P(-52,.5,y));W.add(l);return l});
 const pit=mt(0x2b2622,.3,.8),pn=[[YU,.2715],[YL,.2515]].map(([y,r])=>{const o=inst(new T.CylinderGeometry(.007,.007,.004,8).rotateX(H),pit,range(0,150,150,i=>[P(i*137.5,r,y-.08+((i*.618)%1)*.17),i*137.5]),R);return o});let wear=0,ph=0,th=0;
 k.start(dt=>{const s=S.st();ph+=dt;th+=dt*1.1;R.rotation.y=th;const on=s.loop;ip.visible=!!s.ins;sp.visible=!s.ins;bad.visible=!!(s.ins&&s.bad);GB.visible=!!s.brush;ig.emissiveIntensity=s.ins&&!s.bad?.12+.1*Math.sin(ph*3):0;
  wear=on?Math.min(1,wear+(dt?dt*.12:1)):Math.max(0,wear-(dt?dt*2:1));pn.forEach(o=>{o.visible=wear>.02;o.count=Math.round(150*wear)});
  let j=0;if(on)for(let i=0;i<150;i++){const p=lp(i/150+ph*.06*(s.brush?.6:1)),n=[Math.cos(EA*D),0,-Math.sin(EA*D)];PT.put(j++,p[0]+n[0]*.05,p[1],p[2]+n[2]*.05+.04,rC)}
  if(s.brush)for(let i=0;i<40;i++){const p=gp(i/40+ph*.12);PT.put(j++,p[0],p[1],p[2]+.05,bC)}
  if(!on&&!s.brush)for(let i=0;i<50;i++){const a=i*137.5+ph*40,y=-1.9+((i*.618)%1)*4.6;if(Math.abs(y)<.62)continue;PT.put(j++,...P(a,.31,y),gC)}for(;j<N;j++)PT.put(j,0,-99,0,rC);PT.up();
  spk.forEach(({o,y,r},i)=>{o.visible=on;if(!on)return;const a=-50+((i*37+Math.floor(ph*9)*53)%95),h=((i*.37+Math.floor(ph*9)*.61)%1-.5)*.18,q=o.geometry.attributes.position;for(let n=0;n<6;n++)q.setXYZ(n,...P(a+(Math.random()-.5)*5,r+.004+n*.022,y+h+(Math.random()-.5)*.03));q.needsUpdate=true});lt.forEach(l=>l.intensity=on?.6+1.1*Math.random():0)})}
