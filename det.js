// 詳しい3Dモデルの共通部品: 並べた部品、扇形、管、フランジ、ばね、磁極
// 角度は度。手前(+z)が0で、x=r·sin、z=r·cos。S0〜S0+SLの範囲だけを作り、残りを切り開く
function DT(k,S0=80,SL=250,W=k.scene){const{T,mt,mesh,lat,re,grp,rm,H}=k,D=Math.PI/180,PI=Math.PI,cap=mt(0xc93f2a,.05,.65);
const P=(a,r,y)=>[r*Math.sin(a*D),y,r*Math.cos(a*D)],vis=(a,g=2)=>{a=((a%360)+360)%360;return a>S0+g&&a<S0+SL-g||a+360>S0+g&&a+360<S0+SL-g},ring=(n,o=0)=>range(0,n-1,n-1,i=>(i+o)*360/n);
const BG=(w,h,d)=>new T.BoxGeometry(w,h,d),CG=(r,h,s=6)=>new T.CylinderGeometry(r,r,h,s),CZ=(r,h,s=10)=>CG(r,h,s).rotateX(H),CX=(r,h,s=10)=>CG(r,h,s).rotateZ(H);
const inst=(g,m,l,par=W)=>{const o=new T.InstancedMesh(g,m,l.length),q=new T.Object3D();q.rotation.order='YXZ';l.forEach(([p,a=0,x=0,z=0],i)=>{q.position.set(...p);q.rotation.set(x*D,a*D,z*D);q.updateMatrix();o.setMatrixAt(i,q.matrix)});o.frustumCulled=false;par.add(o);return o};
const cl=(p,m,g=W)=>lat(p,m,g,cap,S0,SL),curve=(p,c)=>new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),!!c,'catmullrom',.12),tubeG=(p,r,n=40,s=8,c)=>new T.TubeGeometry(curve(p,c),n,r,s,!!c),TB=(p,r,m,g=W,n=40,s=8)=>mesh(tubeG(p,r,n,s),m,g),arc=(r,y,a0,a1,t,m,g=W)=>TB(range(a0,a1,30,a=>P(a,r,y)),t,m,g,60,8);
// 扇形の板(+zを向く。halfはラジアン)
const sect=(r0,r1,half,h)=>{const s=new T.Shape();s.absarc(0,0,r1,-half,half,false);s.absarc(0,0,r0,half,-half,true);const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:10});g.rotateX(-H);g.rotateY(-H);return g};
// 形の輪郭[x,y]を厚さdで押し出す。zは中心ふり分け
const ext=(pts,d,b=0)=>{const g=new T.ExtrudeGeometry(new T.Shape(pts.map(p=>new T.Vector2(...p))),{depth:d-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:12});g.translate(0,0,-d/2+b);return g};
const helixG=(r,h,n,t,s=6)=>new T.TubeGeometry(new T.CatmullRomCurve3(range(0,n*12,n*12,i=>new T.Vector3(r*Math.cos(i/6*PI),h*i/(n*12),r*Math.sin(i/6*PI)))),n*12,t,s);
const seg=(p,r,m,g=W)=>{for(let i=1;i<p.length;i++){const A=new T.Vector3(...p[i-1]),B=new T.Vector3(...p[i]),o=mesh(CG(r,A.distanceTo(B),18),m,g);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize())}};
const zn=rm('zinc');
// フランジ: 中心p、向きq(向く先の点)、管の半径r。ボルト付き
const fl=(p,q,r,g=W,m=zn)=>{const o=grp(g,...p);lat(re(r*.9,r*2,-r*.28,r*.28),m,o);inst(CG(r*.2,r*.95),zn,ring(8).map(a=>[P(a,r*1.55,0)]),o);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...q).sub(new T.Vector3(...p)).normalize());return o};
const bolts=(r,y,n,s=.03,o=0,all=1,g=W,h=1.6)=>inst(CG(s,s*h),zn,ring(n,o).filter(a=>all||vis(a)).map(a=>[P(a,r,y)]),g);
// 突極の磁極(+zを向く。底が原点): 鉄心、弧のついた磁極片、コイル
const pole=(w,h,d,R,o={})=>{const half=o.half||w*.78/R,sg=sect(R-d*.24,R,half,h*.98);sg.translate(0,-h*.49,-R+d);return[[BG(w*.72,h*.96,d*.8).translate(0,0,d*.4),'lam'],[sg,'lam'],[BG(w*1.12,h*1.06,d*.12).translate(0,0,d*.14),'insu'],...range(0,3,3,i=>[BG(w*1.08,h*1.04,d*.115).translate(0,0,d*(.27+i*.14)),'cu'])]};
// フランシス水車のランナ(中心の高さy、入口の半径がおよそ0.585*q)
const runner=(q,y,n,par,m,band,bm,op={})=>{const cr=v=>[(.57-.4*Math.pow(v,.85))*q,y+(.13-.32*Math.pow(v,1.5))*q],bd=v=>[(.585-.14*Math.sin(v*H))*q,y+(-.13-.2*v)*q],g=grp(par);lat([[.05*q,y+.2*q],[.23*q,y+.2*q],[.23*q,y+.165*q],[.535*q,y+.165*q],[.574*q,y+.153*q],...range(0,1,16,cr),[.11*q,y-.27*q],[.016*q,y-.306*q],[.016*q,y+.2*q]],m,op.fix||g,op.fix?cap:undefined,op.fix?S0:0,op.fix?SL:360);lat([...range(0,1,14,bd),...range(1,0,14,v=>[bd(v)[0]+.018*q,bd(v)[1]])],bm||m,g);
 const pt=(u,v)=>{const c=cr(v),b=bd(v),f=.95*Math.pow(v,1.5)*(1-.2*u)-.2*Math.sin(v*2.4),r=c[0]+(b[0]-c[0])*u;return[r*Math.sin(-f),c[1]+(b[1]-c[1])*u,r*Math.cos(-f)]},X=a=>new T.Vector3(...a),e=.01;inst(REAL.foil(T,(u,v)=>{const a=X(pt(u,Math.min(1,v+e))).sub(X(pt(u,Math.max(0,v-e)))),b=X(pt(Math.min(1,u+e),v)).sub(X(pt(Math.max(0,u-e),v)));return[pt(u,v),a.cross(b).normalize().toArray(),.03*q]},8,18),m,ring(n).map(a=>[[0,0,0],a]),g);return g};
// 2点を結ぶ丸棒・角棒をまとめて描く。l=[[A,B,太さ]]
const rods=(l,m,par=W,box)=>{const o=new T.InstancedMesh(box?BG(1,1,1):CX(.5,1,10),m,l.length),q=new T.Object3D(),X=new T.Vector3(1,0,0);l.forEach(([a,b,w],i)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),L=A.distanceTo(B);q.position.copy(A).add(B).multiplyScalar(.5);q.scale.set(L,w,w);q.quaternion.setFromUnitVectors(X,B.sub(A).normalize());q.updateMatrix();o.setMatrixAt(i,q.matrix)});o.frustumCulled=false;par.add(o);return o};
// がいしの形: 高さh、胴の半径r、ひだの半径R、ひだの間隔p(大小のひだを交互に)
const shed=(h,r,R,p=.09)=>{const n=Math.max(2,Math.round(h/p)),q=h/n,v=[[0,0],[r,0]];for(let i=0;i<n;i++){const y=i*q,e=i%2?R*.86:R;v.push([r,y+q*.18],[e,y+q*.1],[e+.004,y+q*.22],[r+.012,y+q*.62],[r,y+q*.75])}v.push([r,h],[0,h]);return new T.LatheGeometry(v.map(a=>new T.Vector2(...a)),24)};
return{rods,shed,runner,T,D,PI,cap,P,vis,ring,BG,CG,CZ,CX,inst,cl,TB,tubeG,arc,sect,ext,helixG,seg,fl,bolts,pole,zn}}
