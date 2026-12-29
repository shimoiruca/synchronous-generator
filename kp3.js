// 可変翼のページで、動く部品を作る(日英で共通)
// 切り開いた所(手前の130°)に回る部品が入らないよう、描くときに切り取る
const KCUT=(T,a0,a1)=>{const n=a=>new T.Vector3(Math.sin(a*RAD),0,Math.cos(a*RAD));return{clippingPlanes:[new T.Plane(n(a1+90),0),new T.Plane(n(a0-90),0)],clipIntersection:true,clipShadows:true}};
// 主軸のしるしとボルト、突極形の発電機、ガイドベーン、配圧弁と復元レバー。C:色を変えて示す部品の材料
function KP3(k,C){const{T,mt,mesh,lat,re,grp,rm,H,cy,bx,scene}=k,S0=48,SL=230,d=DT(k,S0,SL),{P,vis,ring,BG,CG,CX,CZ,inst,rods,cl,arc}=d,X=KCUT(T,-82,48),cm=(n,x)=>rm(n,{...X,...x}),
 paint=rm('paint'),lam=rm('lam'),insu=rm('insu'),cast=rm('cast'),stl=rm('steel'),brz=rm('bronze'),zn=rm('zinc'),blk=mt(0x1e2529,.2,.6),yel=(()=>{const m=mt(0xe0b020,.1,.5);Object.assign(m,X);return m})(),blkX=(()=>{const m=mt(0x20272b,.1,.5);Object.assign(m,X);return m})(),znX=cm('zinc'),paX=cm('paint'),stX=cm('steel');
 const ROT=grp(); // 主軸と一緒に回る部品
 // ハブと主軸の締付ボルト、つなぎ目、回転のしるし
 inst(CG(.035,.07),znX,ring(20,.5).map(a=>[P(a,.73,2.585)]),ROT);inst(CG(.02,.06),znX,ring(20,.5).map(a=>[P(a,.73,2.63)]),ROT);
 inst(BG(.09,.16,.012),yel,ring(12).map(a=>[P(a,.521,3.12),a]),ROT);inst(BG(.09,.16,.012),blkX,ring(12,.5).map(a=>[P(a,.521,3.12),a]),ROT);inst(BG(.09,.12,.012),yel,ring(12).map(a=>[P(a,.521,4.96),a]),ROT);inst(BG(.09,.12,.012),blkX,ring(12,.5).map(a=>[P(a,.521,4.96),a]),ROT);
 inst(CZ(.05,.03,12),znX,ring(5).flatMap(a=>[[P(a,1.07,.62),a],[P(a,.875,1.5),a]]),ROT);inst(CG(.028,.05),znX,ring(24).map(a=>[P(a,.7,-1.21),0]),ROT);
 // ピストンの回り止めの棒(ハブに固定)
 inst(CG(.028,1.2,12),rm('steel'),ring(5,.5).map(a=>[P(a,.47,1.5)]),ROT);
 // ── 発電機: 固定子は切り開き、磁極は主軸と一緒に回る ──
 {const Y=4.05;cl(re(2.4,2.47,Y-.72,Y+.72),paint);for(const y of[-.7,-.3,.3,.7])cl(re(2.36,2.6,Y+y-.02,Y+y+.02),paint);inst(BG(.03,1.38,.13),paint,ring(24,.5).filter(a=>vis(a)).map(a=>[P(a,2.53,Y),a]),scene);inst(CG(.022,.07),zn,ring(36).filter(a=>vis(a)).map(a=>[P(a,2.54,Y+.75)]),scene);
 cl(re(2.12,2.38,Y-.5,Y+.5),lam);for(const y of[-.3,-.1,.1,.3])cl(re(2.118,2.384,Y+y-.008,Y+y+.008),blk);for(const s of[-1,1])cl(re(2.16,2.38,Y+s*.53-.03,Y+s*.53+.03),cast);
 const N=108,at=ring(N).filter(a=>vis(a,1)),as=ring(N,.5).filter(a=>vis(a,1));inst(BG(.068,1,.12),lam,at.map(a=>[P(a,2.09,Y),a]),scene);inst(BG(.046,1.16,.09),insu,as.map(a=>[P(a,2.095,Y),a]),scene);
 const l=[],c=[];for(const a of as)for(const s of[-1,1]){const y=Y+s*.58,b=a+8,e=a+16;if(vis(b,1)&&vis(e,1)){l.push([P(a,2.09,y),P(b,2.17,y+s*.17),.042],[P(b,2.17,y+s*.17),P(e,2.25,y),.042]);c.push([P(b,2.175,y+s*.18)])}}rods(l,insu,scene);inst(new T.SphereGeometry(.032,8,6),insu,c,scene);for(const s of[-1,1])arc(2.3,Y+s*.66,S0+2,S0+SL-2,.03,rm('cu'));
 const NP=16,R=2.0,DP=.36,b=R-DP;cl(re(.56,.74,Y-.42,Y+.42),cast);cl(re(b-.16,b,Y-.46,Y+.46),stl);for(const y of[-.3,.3])cl(re(.72,b-.15,Y+y-.02,Y+y+.02),paint);inst(BG(.06,.58,b-.88),paX,ring(8).map(a=>[P(a,(b+.58)/2,Y),a]),ROT);inst(CG(.03,1.02,8),znX,ring(32).map(a=>[P(a,b-.08,Y)]),ROT);
 for(const[g,m]of d.pole(.36,.88,DP,R,{half:.135}))inst(g,cm(m),ring(NP).map(a=>[P(a,b,Y),a]),ROT);for(const s of[-1,1])inst(BG(.2,.03,.04),cm('cu'),ring(NP,.5).map(a=>[P(a,b+.1,Y+s*.47),a]),ROT);
 [0x3f78b4,0xb8452e].forEach((c,i)=>{const m=mt(c,.1,.5);Object.assign(m,X);inst(BG(.17,.012,.16),m,ring(NP/2,i/2).map(a=>[P(a,b+.18,Y+.475),a]),ROT)});for(const y of[-.46,.46])inst(BG(.05,.05,.24),paX,ring(16).map(a=>[P(a,1.2,Y+y*.72),a]),ROT)}
 // ── ガイドベーン: 上カバー、下の輪、羽根、アーム、リンク、ガイドリング ──
 const YG=1.72,RG=2.72,NG=20,GA=ring(NG).filter(a=>vis(a,5)),n=GA.length;
 cl([[.98,2.3],[1.2,2.27],[3.3,2.27],[3.3,2.42],[1.2,2.42],[.98,2.4]],paint);cl(re(.9,.985,2.24,2.44),brz);cl([[2.98,1.05],[3.42,1.05],[3.42,1.16],[2.5,1.16],[2.5,1.1],[2.98,1.1]],paint);inst(BG(.05,.2,1.5),paint,ring(20,.5).filter(a=>vis(a)).map(a=>[P(a,1.65,2.5),a]),scene);inst(CG(.03,.06),zn,ring(40).filter(a=>vis(a)).map(a=>[P(a,3.2,2.45)]),scene);
 inst(BG(.09,1.1,.34),paint,ring(10,.5).filter(a=>vis(a,3)).map(a=>[P(a,3.24,YG),a+28]),scene);
 const vg=(()=>{const s=new T.Shape(),t=u=>.075*Math.pow(Math.sin(Math.PI*Math.pow(u,.62)),.8);s.moveTo(-.47,0);for(let i=1;i<=18;i++)s.lineTo(-.47+.94*i/18,t(i/18));for(let i=17;i>0;i--)s.lineTo(-.47+.94*i/18,-t(i/18));const g=new T.ExtrudeGeometry(s,{depth:1.08,bevelEnabled:false});g.rotateX(H);g.translate(0,.54,0);return g})();
 const im=(g,m)=>{const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;scene.add(o);return o},Vn=im(vg,C.gv),St=im(CG(.07,1.0,14).translate(0,1.02,0),stl),Ar=im(BG(.12,.07,.38).translate(0,1.24,-.16),C.gr),Pi=im(CG(.035,.16,10).translate(0,1.27,-.31),zn),Lk=im(BG(1,.04,.06),stl);
 const GR=grp();cl([[2.02,2.82],[2.2,2.82],[2.2,2.95],[2.02,2.95]],C.gr);inst(CG(.035,.14,10),zn,GA.map(a=>[P(a+6,2.13,2.99)]),GR);inst(BG(.05,.02,.17),blkX,ring(40).map(a=>[P(a,2.11,2.955),a]),GR);
 const o=new T.Object3D(),q=new T.Vector3(),w=new T.Vector3(),ex=new T.Vector3(1,0,0);
 const gset=g=>{const th=7+clamp(g,0,1)*46,f=(th-33)*RAD,dl=-.31*Math.sin(f)/2.41/RAD;GR.rotation.y=dl*RAD;GA.forEach((a,i)=>{const p=P(a,RG,YG);o.scale.set(1,1,1);o.position.set(...p);o.rotation.set(0,(a+th)*RAD,0);o.updateMatrix();Vn.setMatrixAt(i,o.matrix);St.setMatrixAt(i,o.matrix);o.rotation.y=a*RAD+f;o.updateMatrix();Ar.setMatrixAt(i,o.matrix);Pi.setMatrixAt(i,o.matrix);
  q.set(0,1.32,-.31).applyMatrix4(o.matrix);w.set(...P(a+6+dl,2.13,3.04));o.scale.set(q.distanceTo(w),1,1);o.position.copy(q).add(w).multiplyScalar(.5);o.quaternion.setFromUnitVectors(ex,w.sub(q).normalize());o.updateMatrix();Lk.setMatrixAt(i,o.matrix)});for(const m of[Vn,St,Ar,Pi,Lk])m.instanceMatrix.needsUpdate=true};
 // ── 配圧弁: 胴を切り開き、つばの付いた弁棒が上下して油の行き先を切り替える ──
 const V=grp(scene,2.75,0,0),vl=(p,m,g=V)=>lat(p,m,g,rm('cut'),S0,SL),YA=6.82,YB=5.95,YP=(YA+YB)/2,oil=(c,o)=>mt(c,.05,.5,{transparent:true,opacity:o,depthWrite:false});
 vl([[.15,5.42],[.34,5.42],[.34,7.34],[.15,7.34]],C.box);vl(re(.05,.4,7.34,7.42),C.box);vl(re(0,.4,5.34,5.42),C.box);inst(CG(.02,.05),zn,ring(10,.5).filter(a=>vis(a)).flatMap(a=>[[P(a,.355,7.44)],[P(a,.355,5.32)]]),V);for(const y of[YA,YB,YP])vl(re(.34,.37,y-.17,y+.17),C.box);
 const prt=(y,x,m)=>cy(.1,.02,m,V,x,y,0,'x');prt(YA,-.145,blk);prt(YB,-.145,blk);prt(YP,.145,blk);prt(7.2,.145,blk);prt(5.55,.145,blk);
 cy(.12,.75,C.head,V,.72,YP,0,'x');cy(.2,.05,zn,V,.42,YP,0,'x');cy(.2,.05,zn,V,1.08,YP,0,'x');for(const y of[7.2,5.55]){cy(.075,.5,C.head,V,.58,y,0,'x');cy(.12,.04,zn,V,.36,y,0,'x')}cy(.075,1.72,C.head,V,.83,6.375,0,'y');
 const SP=grp(V);cy(.045,2.6,C.spl,SP,0,6.72,0);const LH=.13;for(const y of[YA,YB]){lat(re(.02,.146,y-LH,y+LH),C.spl,SP);for(const e of[-.07,0,.07])lat(re(.14,.1475,y+e-.008,y+e+.008),blk,SP)}
 const seg=(c,op)=>{const m=mesh(new T.CylinderGeometry(.143,.143,1,24),oil(c,op),V);return m},OP=seg(0xe04a28,.6),O1=seg(0x3f86cc,.5),O2=seg(0x3f86cc,.5),fit=(m,a,b)=>{m.position.y=(a+b)/2;m.scale.y=Math.max(.01,b-a)};
 // 復元レバー: 管の上端、配圧弁、カムからの指令の3点をつなぐ
 const XL=[0,2.75,3.9],YL=8.02,z=-.2,L0=grp(),lev=mesh(BG(1,.09,.05),C.ptr,scene),MA=grp();cy(.045,.8,C.pin,MA,0,7.66,0);lat(re(.045,.13,7.9,8.0),brz,MA);cy(.03,.34,C.ptr,MA,0,YL,-.1,'z');const j=cy(.03,.3,C.ptr,SP,0,YL-.02,-.1,'z');
 const AC=grp(scene,3.95,0,0);lat(re(0,.17,6.55,7.3),C.act,AC);lat(re(0,.21,7.3,7.36),zn,AC);lat(re(0,.21,6.5,6.56),zn,AC);inst(CG(.015,.86),zn,ring(6).map(a=>[P(a,.185,6.93)]),AC);bx(.5,.08,.2,paint,AC,-.35,6.62,-.2);const AR=grp(AC);cy(.05,1.5,C.pin,AR,0,-.75,0);cy(.03,.3,C.ptr,AR,0,0,-.1,'z');bx(1.75,.1,.1,paint,scene,3.35,5.2,-.2);bx(.1,1.5,.1,paint,scene,4.15,5.92,-.2);bx(.34,.12,.24,paint,scene,2.75,5.27,-.1);
 // ── ガイドベーンを通ってランナへ落ちる水 ──
 const WN=300,wp=new Float32Array(WN*3),wg=new T.BufferGeometry();wg.setAttribute('position',new T.BufferAttribute(wp,3));const wo=new T.Points(wg,new T.PointsMaterial({size:.06,map:C.dot,alphaTest:.4,transparent:true,depthWrite:false,toneMapped:false,color:k.lin(0x7fd3f0)}));wo.frustumCulled=false;scene.add(wo);WTR.trail(T,wo,{size:.06,jump:1});const wb=[48.5,277.5].map(d=>WTR.body(T,(u,v)=>{const y=2.2-3.4*u,r1=y>.9?.95:1.2,r2=y>1.12?3.3:2.98,r=r1+(r2-r1)*v,a=d*RAD;return[r*Math.sin(a),y,r*Math.cos(a)]},24,14,3.4,scene,{op:.24}));let wt=0;
 const water=(dt,g)=>{wt+=dt*(.08+.3*g);for(const e of wb)e.userData.sp=.4+1.6*g;for(let i=0;i<WN;i++){const u=((i*.6180339)%1+wt)%1,s=(i*.37)%1,e=(i*.7548)%1;let r,y,a=e*360;if(u<.45){const f=u/.45;r=3.35-f*(1.1+.0*s);y=YG-.5+s-(f>.7?(f-.7)*.5:0);a+=f*f*(62-46*g)}else{const f=(u-.45)/.55,r1=1.2+1.7*((i*.43)%1);r=2.25+(r1-2.25)*Math.min(1,f*1.8);y=(YG-.65+s)*(1-f)-1.7*f;a+=(62-46*g)*(1+f*.7)}const b=((a+82)%360+360)%360;wp[i*3]=r*Math.sin(a*RAD);wp[i*3+1]=b<130?-99:y;wp[i*3+2]=r*Math.cos(a*RAD)}wg.attributes.position.needsUpdate=true};
 return{ROT,up(y,dr,g,dt,an){ROT.rotation.y=an;gset(g);water(dt,g);SP.position.y=dr*.2;MA.position.y=y;const ya=YL+y,yv=YL+dr*.2,yc=ya+(yv-ya)*XL[2]/XL[1];AR.position.y=yc;lev.position.set(XL[2]/2,(ya+yc)/2,z);lev.rotation.z=Math.atan2(yc-ya,XL[2]);lev.scale.x=Math.hypot(XL[2],yc-ya)+.25;
  const s=dr*.2;fit(OP,YB+LH+s,YA-LH+s);fit(O1,YA+LH+s,7.34);fit(O2,5.42,YB-LH+s)}}}
