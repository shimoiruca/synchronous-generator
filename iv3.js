// 翼間渦の3D(日英で共通)。ランナと一緒に回る人から見た、羽根2枚の間の流れ。S.val()が流れの角度と渦の強さを返す(iv.js)
// 流路の中の位置は、v:入口0〜出口1、u:クラウン0〜バンド1、s:負圧面0〜圧力面1 で表す
function IV3(k,s,S){const{T,mt,tr,mesh,bx,cy,grp,lat,re,rm,lin,pts,H}=k,d=DT(k,85,205),{D,PI,cap,P:PO,ring,CG,inst,zn}=d,W=k.scene,Q=5,NB=13,DL=2*PI/NB,sst=mt(0x9aa3a4,.55,.5),pres=mt(0xc9a06a,.75,.34),sh=rm('shaft');
 const cr=v=>[(.57-.4*Math.pow(v,.85))*Q,(.13-.32*Math.pow(v,1.5))*Q],bd=v=>[(.585-.14*Math.sin(v*H))*Q,(-.13-.2*v)*Q],wr=(u,v)=>.95*Math.pow(v,1.5)*(1-.2*u)-.2*Math.sin(v*2.4),sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
 let sl=0,M=0; // sl: 入口の手前で横へ流れる割合、M: 1なら圧力面の側ではがれる
 const at=(v,u,q)=>{const e=clamp(v,0,1),c=cr(e),b=bd(e);let r=c[0]+(b[0]-c[0])*u,y=c[1]+(b[1]-c[1])*u,a=-wr(u,e)+q*DL;if(v<0){const g=-v*Q*.42;r+=g;a-=sl*g/r}if(v>1){const g=(v-1)*Q;y-=g*.42;r*=1-.05*g;a+=.0*g}return[r*Math.sin(a),y,r*Math.cos(a)]};
 // ── ランナ: クラウン、羽根、奥のバンド。手前の羽根は抜き、流路の圧力面の側は透かす ──
 lat([[.25,1.0],[1.15,1.0],[1.15,.83],[2.67,.83],[2.87,.77],...range(0,1,20,cr),[.55,-1.35],[.08,-1.53],[.08,-1.2]],sst,W);cy(.62,.9,sh,W,0,1.4,0,'y',48);lat([[.6,1.0],[1.0,1.0],[1.0,1.14],[.75,1.2],[.6,1.35]],sh,W);inst(CG(.06,.12),zn,ring(12).map(a=>[PO(a,.87,1.2)]));
 lat([...range(0,1,16,bd),...range(1,0,16,v=>[bd(v)[0]+.09,bd(v)[1]])],sst,W,cap,85,205);
 const X=a=>new T.Vector3(...a),pt=(u,v)=>at(v,u,0),nor=(u,v)=>{const e=.01,a=X(pt(u,Math.min(1,v+e))).sub(X(pt(u,Math.max(0,v-e)))),b=X(pt(Math.min(1,u+e),v)).sub(X(pt(Math.max(0,u-e),v)));return a.cross(b).normalize()},blade=REAL.foil(T,(u,v)=>[pt(u,v),nor(u,v).toArray(),.15],10,24);
 inst(blade,sst,[0,3,4,5,6,7,8,9].map(i=>[[0,0,0],i*360/NB]));const gb=mesh(blade,tr(0xc9d6da,.2),W);gb.rotation.y=DL;
 const edge=(f,m,q=.018,n=30)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(range(0,1,n,f).map(X)),n,q,8),m,W),em=mt(0xe8c04a,.2,.4,{emissive:lin(0xe0a020),emissiveIntensity:.35});for(const f of[t=>at(t,0,1),t=>at(t,1,1),t=>at(0,t,1),t=>at(1,t,1)])edge(f,em);
 // バンドの輪郭(手前は線だけ)
 for(const v of[0,1])edge(t=>{const a=(85+205+t*155)*D,b=bd(v);return[b[0]*Math.sin(a),b[1],b[0]*Math.cos(a)]},mt(0x9fb4b8,.4,.4),.014,40);
 // 中間羽根: 流路のまん中、入口から途中まで
 const spl=mesh(REAL.foil(T,(u,v)=>{const w=v*.58;return[at(w,u,.5),X(nor(u,w).toArray()).applyAxisAngle(new T.Vector3(0,1,0),DL*.5).toArray(),.12]},10,16),sst,W);
 // 下からの明かり
 const lt=new T.DirectionalLight(0xe8f4ff,1.1);lt.position.set(4,-7,6);W.add(lt);
 // ── 面の形を毎回計算する部品 ──
 const surf=(nu,nv,m)=>{const a=new Float32Array((nu+1)*(nv+1)*3),ix=[];for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const q=i*(nv+1)+j;ix.push(q,q+nv+1,q+1,q+1,q+nv+1,q+nv+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));g.setIndex(ix);const o=mesh(g,m,W);o.frustumCulled=false;o.set=f=>{for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)a.set(f(i/nu,j/nv),(i*(nv+1)+j)*3);g.attributes.position.needsUpdate=true;g.computeVertexNormals()};return o};
 // 死水域: はがれた流れの内側の、遅い水のたまり。厚さ(流路の幅に対する割合)
 const thick=(v,u,A)=>A*.5*Math.pow(Math.sin(PI*clamp((v-.01)/.86,0,1)),.8)*Math.pow(clamp(1-u/.82,0,1),.75),fs=q=>M?1-q:q;
 const dead=surf(30,18,mt(0x5b63d6,.05,.5,{transparent:true,opacity:.4,depthWrite:false,emissive:lin(0x3b3fb0),emissiveIntensity:.35}));dead.renderOrder=2;
 // 渦の芯: クラウンに根があり、流路のまん中を通って出口へ伸びる
 const CP=[[.3,0,.33],[.4,.05,.37],[.55,.13,.42],[.72,.21,.46],[.9,.28,.49],[1.08,.31,.5],[1.3,.32,.5]],cl=t=>{const x=clamp(t,0,1)*(CP.length-1),i=Math.min(CP.length-2,Math.floor(x)),f=x-i,g=f*f*(3-2*f)*.35+f*.65;return CP[i].map((a,j)=>a+(CP[i+1][j]-a)*g)};
 let ph=0;const ctr=t=>{const[v,u,q]=cl(t),w=.03*Math.sin(ph*2.2+t*7)*t;return X(at(v,u+w,fs(q)+w*.6))},frame=t=>{const p=ctr(t),z=ctr(Math.min(1,t+.02)).sub(ctr(Math.max(0,t-.02))).normalize(),a=new T.Vector3(0,1,0).cross(z).normalize();return[p,a,z.clone().cross(a)]},ringp=(t,r,a)=>{const[p,x,y]=frame(t);return[p.x+(x.x*Math.cos(a)+y.x*Math.sin(a))*r,p.y+(x.y*Math.cos(a)+y.y*Math.sin(a))*r,p.z+(x.z*Math.cos(a)+y.z*Math.sin(a))*r]};
 const wm=mt(0xeafcff,.05,.25,{transparent:true,opacity:.92,emissive:lin(0x8fdcf0),emissiveIntensity:.55}),core=surf(44,12,wm),shed=surf(18,12,wm);core.renderOrder=shed.renderOrder=3;
 // ── 矢印: 流路に沿うもの、入口の流れと羽根の向き ──
 const arrow=(f,c,r=.035)=>{const m=mt(c,.1,.4,{emissive:lin(c),emissiveIntensity:.45}),g=grp(W);mesh(new T.TubeGeometry(new T.CatmullRomCurve3(range(0,.86,16,t=>X(f(t)))),20,r,8),m,g);const A=X(f(.84)),B=X(f(1)),h=mesh(new T.ConeGeometry(r*3,A.distanceTo(B)*1.25,16),m,g);h.position.copy(A.clone().add(B).multiplyScalar(.5));h.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return g};
 const kill=g=>{if(!g)return;g.traverse(o=>{o.geometry?.dispose();o.material?.dispose?.()});W.remove(g)};let AR=[],akey='';
 const arrows=(st,A)=>{const key=[st,M,sl.toFixed(2),A>.25].join();if(key===akey)return;akey=key;AR.forEach(kill);AR=[];
  if(st>=1){const r0=cr(0)[0]*.98,y=.05*Q,mk=(a,b)=>t=>{const g=(1-t)*1.15,q=-(a)*g/(r0+g)+b;return[(r0+g+.12)*Math.sin(q),y,(r0+g+.12)*Math.cos(q)]};AR.push(arrow(mk(sl,DL*.5),0x5cd0ff,.04));AR.push(arrow(mk(S.sl0,DL*.5),0xb8c4c8,.022))}
  if(st>=3&&A>.25){AR.push(arrow(t=>at(.78-.42*t,.06,fs(.1)),0x8f9bff,.026));AR.push(arrow(t=>at(.74-.4*t,.3,fs(.07)),0x8f9bff,.022))}
  if(st>=4&&A>.25){AR.push(arrow(t=>at(.22+.5*t,.12,fs(.78)),0xffb03a,.03));AR.push(arrow(t=>at(.22+.5*t,.42,fs(.74)),0xffb03a,.024))}};
 // ── 粒 ──
 const N=1500,P=k.wpts(N,.07),R=[...Array(N)].map((_,i)=>[(i*.618034)%1,(i*.754878)%1,(i*.56984)%1]),c0=lin(0x5a6cf0),c1=lin(0x6fe0e8),c2=lin(0xffd24a),c3=lin(0xff7a2a),cc=new T.Color(),col=v=>v<.4?cc.copy(c0).lerp(c1,v/.4):v<.75?cc.copy(c1).lerp(c2,(v-.4)/.35):cc.copy(c2).lerp(c3,clamp((v-.75)/.3,0,1)),wc=lin(0xf2ffff);let t=0,A=0,B=0;const lab={A:()=>A,B:()=>B,at,fs:q=>fs(q),ctr,thick};
 lab.upd=dt=>{t+=dt;ph+=dt;const v=S.val(),st=S.stage(),e=dt?1-Math.exp(-dt*3):1;M=v.i<0?1:0;sl+=(clamp(v.sl,-1.7,1.7)-sl)*e;A+=((st>=2?v.S:0)-A)*e;B+=((st>=5?v.S:0)-B)*e;spl.visible=s.md===2;
  dead.visible=A>.03;if(dead.visible)dead.set((a,b)=>{const V=.01+a*.86,u=b*.82;return at(V,u,fs(thick(V,u,A)+.02))});
  // 芯は伸びて、しっぽがちぎれ、出口へ流れていく
  const T0=(t*.42)%1,L=.62+.3*Math.min(1,T0/.65)-(T0>.65?.24:0),cv=B>.12;core.visible=shed.visible=cv;if(cv){const r0=.17*Math.sqrt(B);core.set((a,b)=>{const q=a*L,r=r0*(.55+.45*Math.sin(PI*Math.min(1,a*1.3+.12)))*(1-a**4)*(1+.18*Math.sin(a*26-t*9))+.004;return ringp(q,r,b*2*PI)});const on=T0>.65,f=(T0-.65)/.35;shed.visible=on;if(on)shed.set((a,b)=>{const q=.68+f*.16+a*(.24-.1*f);return ringp(q,r0*.75*Math.sin(PI*clamp(a,.001,.999))*(1-f*.6)+.003,b*2*PI)})}
  arrows(st,A);let j=0;const q=s.q/100,sp=.16+.2*q,nd=Math.round(330*A),nv=Math.round(300*B),nm=820;
  for(let i=0;i<nm;i++){const[a,b,c]=R[i],V=-.32+((a+t*sp*(.8+.4*b))%1)*1.62,u=.04+b*.92,h=V>0&&V<.9?thick(V,u,A):0,w=h+(1-h)*(.05+.9*c);let z=fs(w);if(s.md===2&&V>0&&V<.58&&Math.abs(z-.5)<.05)z=z<.5?.44:.56;const p=at(V,u,z);P.put(j++,p[0],p[1],p[2],col(.38+.3*clamp(V,0,1)+.28*q+.42*h))}
  for(let i=0;i<nd;i++){const[a,b,c]=R[i+nm],an=a*2*PI-t*(.55+.5*c),r=.25+.7*Math.sqrt(c),V=.42+.36*r*Math.cos(an),u=.02+b*.62,h=thick(V,u,A);const p=at(V,u,fs(h*(.5+.42*r*Math.sin(an))));P.put(j++,p[0],p[1],p[2],col(.06+.12*r))}
  for(let i=0;i<nv;i++){const[a,b,c]=R[i+nm+nd],g=(a+t*.22)%1,rr=(.12+.2*b)*Math.sqrt(B)*(.6+.6*g),p=ringp(g*.96,rr,c*2*PI+t*(7-9*b)+g*14);P.put(j++,p[0],p[1],p[2],b<.3?wc:col(.55+.4*(1-b)))}
  for(;j<N;j++)P.put(j,0,-99,0,wc);P.up()};return lab}
