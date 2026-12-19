// 6ページ目: 入口弁の3Dモデル。流れは+x、弁軸はz、上がy
{const T=window.THREE,box=$('v3-st');let R=null,view=0,set;
const VW=[['全体',[-3.6,5,4.6],[.1,-.35,-.5],12.2],['弁体',[-2.6,1.9,4.6],[0,0,0],6.6],['操作機構',[2.2,1.5,-5.6],[.1,-.5,-1.2],8.4],['バイパス',[.8,-.2,5.4],[0,-.9,.8],7]];
$('v3-vw').innerHTML=VW.map(([n],i)=>`<button data-i="${i}">${n}</button>`).join('');
const press=()=>[...$('v3-vw').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===view));press();
$('v3-vw').onclick=e=>{const i=e.target.dataset.i;if(i!==undefined){view=+i;press();set?.()}};
function build(){
 try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch{$('v3-no').hidden=false;return}
 box.prepend(R.domElement);R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,80),ctl=new T.OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.maxPolarAngle=2;
 scene.add(new T.HemisphereLight(0xe8fbff,0x5d7476,1.05));const a=new T.DirectionalLight(0xfff3e2,2);a.position.set(-5,9,8);scene.add(a);const b=new T.DirectionalLight(0x9fe4ee,1.1);b.position.set(6,5,-8);scene.add(b);
 const lin=h=>new T.Color(h).convertSRGBToLinear(),mt=(c,m=.3,r=.45,x={})=>new T.MeshStandardMaterial({color:lin(c),metalness:m,roughness:r,side:T.DoubleSide,...x});
 const C={pipe:mt(0x2f6672,.2,.6),body:mt(0x3a7885,.25,.5),cut:mt(0xdb3a20,.05,.7),fl:mt(0x9fb0b2,.5),disc:mt(0xd98a48,.5,.35),shaft:mt(0xd5dcdb,.7,.25),lever:mt(0x2f9e85,.2,.5),wt:mt(0x55666a,.5,.5),cyl:mt(0xe7ebe6,.1,.5),rod:mt(0xd5dcdb,.8,.2),base:mt(0xb9b6aa,0,.95),pin:mt(0xc9a227,.4,.4),seal:mt(0x333c3e,.1,.7),by:mt(0x3f7f8a,.3,.5),byv:mt(0x8fa3a5,.3,.4),oil:mt(0x8fa3a5,.2,.5),air:mt(0xaebcbd,.5,.4)};
 const mesh=(g,m,p=scene,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o},H=Math.PI/2;
 const bx=(w,h,d,m,p,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),m,p,x,y,z),cy=(r,l,m,p,x,y,z,ax='y',r2=r,s=36)=>{const o=mesh(new T.CylinderGeometry(r2,r,l,s),m,p,x,y,z);if(ax==='x')o.rotation.z=H;if(ax==='z')o.rotation.x=H;return o};
 // x軸まわりの筒。手前上の120°を切り欠き、断面に朱色のふたを付ける。prof=[半径,x]
 function tube(prof,m,p,full){const g=new T.Group();g.rotation.z=-H;p.add(g);const v=prof.map(q=>new T.Vector2(...q)),cl=[...v,v[0]];if(full){mesh(new T.LatheGeometry(cl,72),m,g);return g}
  const s=40*RAD,l=240*RAD;mesh(new T.LatheGeometry(cl,64,s,l),m,g);for(const e of[s,s+l])mesh(new T.ShapeGeometry(new T.Shape(v)),C.cut,g).rotation.y=e-H;return g}
 const rect=(r1,r2,x1,x2)=>[[r1,x1],[r2,x1],[r2,x2],[r1,x2]];
 // 共通: 床、架台
 bx(10,.18,6.4,C.base,scene,0,-2.55,-.2);
 let stem;const TYPES={},disc=new T.Group();scene.add(disc);const gate=new T.Group();scene.add(gate);
 for(const ty of['bf','bp','ro','gt']){const g=new T.Group(),d=new T.Group(),r=ty==='ro'?.8:1,h=ty==='ro'?1.28:ty==='gt'?.42:.62;scene.add(g);(ty==='gt'?gate:disc).add(d);TYPES[ty]={g,d,r};
  for(const s of[-1,1]){const p=s<0?rect(r,r+.1,-4.6,-h-.3):rect(r,r+.1,h+.3,4.6);tube(p,C.pipe,g);tube(rect(r+.1,r+.34,s*(h+.3)-.07,s*(h+.3)+.07),C.fl,g);tube(rect(r+.1,r+.34,s*(h+.14)-.07,s*(h+.14)+.07),C.fl,g);
   for(let i=0;i<18;i++){const q=(130+i*240/17)*RAD;cy(.045,.42,C.wt,g,s*(h+.22),(r+.23)*Math.cos(q),(r+.23)*Math.sin(q),'x',.045,8)}
   bx(.5,2.5-r-.05,1.1,C.base,g,s*3,-(2.5+r+.05)/2,0)}
  if(ty==='ro'){const o=[];for(let i=0;i<=20;i++){const q=(-58+116*i/20)*RAD;o.push([1.46*Math.cos(q)+.02,1.46*Math.sin(q)])}tube([[r,-1.3],[r+.12,-1.3],...o.map(([a,b])=>[a+.14,b*1.03]),[r+.12,1.3],[r,1.3],...o.slice().reverse()],C.body,g);
   const ball=[];for(let i=0;i<=26;i++){const q=(-54+108*i/26)*RAD;ball.push([1.36*Math.cos(q),1.36*Math.sin(q)])}tube(ball,C.disc,d,true);
  }else tube(rect(r,r+.2,-h-.1,h+.1),C.body,g);
  if(ty==='bf'){const s=mesh(new T.SphereGeometry(1,48,28),C.disc,d);s.scale.set(.97,.19,.97)}
  if(ty==='bp'){for(const y of[-.3,.3]){const s=cy(.92,.1,C.disc,d,0,y,0,'y',.92,56)}for(const z of[-.55,-.2,.2,.55])bx(1.5*Math.sqrt(1-z*z*.9),.56,.07,C.disc,d,0,0,z);const ring=mesh(new T.TorusGeometry(.93,.04,8,60),C.disc,d);ring.rotation.x=H}
  if(ty==='gt'){const s=cy(.99,.26,C.disc,d,0,0,0,'x',.99,56);stem=cy(.07,1,C.shaft,d,0,2,0);
   const w=2.16;bx(.1,2.2,w,C.body,g,-.37,2.1,0);bx(.1,2.2,w,C.body,g,.37,2.1,0);bx(.84,2.2,.1,C.body,g,0,2.1,-w/2);bx(.84,.1,w,C.body,g,0,3.22,0);
   cy(.3,1.6,C.cyl,g,0,4.05,0);cy(.36,.1,C.wt,g,0,4.87,0);cy(.36,.1,C.wt,g,0,3.3,0)}
 }
 cy(.15,3.5,C.shaft,disc,0,0,-.55,'z');for(const z of[1.28,-1.28]){}
 const brg=new T.Group();scene.add(brg);cy(.27,.5,C.body,brg,0,0,-1.45,'z');
 // ---- 操作機構(弁軸の奥側)。寸法は下の操作機構図と同じ比率 ----
 const mec=new T.Group();mec.position.z=-2.15;scene.add(mec);const U=1/85,arm=new T.Group();mec.add(arm);
 bx(194*U,.2,.16,C.lever,arm,21*U,0,0);cy(.22,.26,C.lever,arm,0,0,0,'z');bx(.66,.66,.62,C.wt,arm,112*U,0,-.1);cy(.075,.34,C.shaft,arm,-70*U,0,0,'z');
 const bs=new T.Vector3(-80*U,-160*U,0);bx(.5,.7,.6,C.base,mec,bs.x,-2.2,0);const cyg=new T.Group();cyg.position.copy(bs);mec.add(cyg);cy(.25,1.2,C.cyl,cyg,0,.64,0);cy(.29,.09,C.wt,cyg,0,1.24,0);cy(.29,.09,C.wt,cyg,0,.06,0);const rod=cy(.07,1.1,C.rod,cyg,0,.9,0);
 bx(.9,.6,.5,C.cab||C.cyl,mec,1.35,-2.15,0);const hose=mesh(new T.BufferGeometry(),C.oil,mec);let hk=0;
 cy(.8,.07,C.lever,arm,0,0,.16,'z');bx(.16,.95,.16,C.body,brg,0,.35,-1.62);const pinO=cy(.065,.6,C.pin,scene,0,.66,-1.9,'z');
 // ---- シール ----
 const seal=mesh(new T.TorusGeometry(1,.05,10,60),C.seal);seal.rotation.y=H;
 // ---- バイパス管(手前下) ----
 const byp=new T.Group();scene.add(byp);const bpts=r=>[[-2.3,-r*.55,r*.8],[-2.3,-1.25,1.6],[-1.9,-1.45,1.75],[1.9,-1.45,1.75],[2.3,-1.25,1.6],[2.3,-r*.55,r*.8]].map(p=>new T.Vector3(...p));const bc=new T.CatmullRomCurve3(bpts(1),false,'catmullrom',.15);mesh(new T.TubeGeometry(bc,90,.13,14),C.by,byp);
 mesh(new T.SphereGeometry(.27,24,16),C.byv,byp,0,-1.45,1.75);cy(.05,.4,C.shaft,byp,0,-1.15,1.75);const han=bx(.62,.07,.12,C.pin,byp,0,-.93,1.75);
 const air=new T.Group();scene.add(air);cy(.1,.4,C.air,air,3.4,1.22,-.12);cy(.17,.3,C.air,air,3.4,1.55,-.12);const lvl=mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:lin(0x6fd0ee),transparent:true,opacity:.45,side:T.DoubleSide,depthWrite:false}));lvl.rotation.x=-H;
 // ---- 水の粒 ----
 const N=2600,g=new T.BufferGeometry(),P=new Float32Array(N*3),K=new Float32Array(N*3);g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('color',new T.BufferAttribute(K,3));
 const cv=document.createElement('canvas');cv.width=cv.height=32;{const x=cv.getContext('2d');x.fillStyle='#fff';x.arc(16,16,15,0,7);x.fill()}
 const pts=new T.Points(g,new T.PointsMaterial({size:.075,map:new T.CanvasTexture(cv),alphaTest:.4,transparent:true,vertexColors:true,depthWrite:false,toneMapped:false}));pts.frustumCulled=false;scene.add(pts);
 const q=range(1,N,N-1,()=>({x:-4.5+9*Math.random(),r:Math.sqrt(Math.random())*.93,f:Math.random()*6.283,k:Math.random()})),LO=lin(0x2b5f86),HI=lin(0x8fe6ff),BP=lin(0xfff0a8),c0=new T.Color();
 function water(dt,S,ty){const r=TYPES[ty].r,hb=ty==='ro'?1.4:ty==='gt'?.16:.5,ang=(1-S.o)*H;for(let i=0;i<N;i++){const w=q[i];let X,Y,Z,hide=false;
   if(i<260){w.x+=dt*(S.by>.05&&S.eq<.995?1.5:0);if(w.x>4.5)w.x=-4.5;const t=(w.x+4.5)/9,p=bc.getPoint(t);X=p.x+(w.k-.5)*.12;Y=p.y+.14*Math.cos(w.f);Z=p.z+.14*Math.sin(w.f);hide=!(S.by>.05&&S.eq<.995);c0.copy(BP)}
   else{w.x+=dt*S.q*S.o*3.2+dt*.05*Math.sin(w.f*3+w.x*2);if(w.x>4.55)w.x=-4.55;if(w.x<-4.6)w.x=4.5;X=w.x;Y=r*w.r*Math.cos(w.f);Z=r*w.r*Math.sin(w.f);
    if(ty!=='gt'&&ty!=='ro'&&S.o>.05)Y+=(Y>0?1:-1)*.28*Math.exp(-X*X*1.6)*(1-Math.abs(Y)/r);
    const down=X>0,bl=Math.abs(X)<hb;hide=bl&&S.o<.97&&!(ty==='bf'||ty==='bp')||(ty==='bf'||ty==='bp')&&Math.abs(X*Math.sin(ang)+Y*Math.cos(ang))<(ty==='bf'?.2:.4)&&Math.abs(X*Math.cos(ang)-Y*Math.sin(ang))<.97;
    if(ty==='ro'&&S.o>=.97)hide=false;if(down&&Y>-r+2*r*Math.min(1,S.eq*1.02))hide=true;
    if(Y>0&&Z>.3*r||Z>.75*r)hide=true; // 切り欠き側の粒は省く
    c0.copy(LO).lerp(HI,down?S.eq*(.75+.25*w.k):.75+.25*w.k)}
   P[i*3]=X;P[i*3+1]=hide?-99:Y;P[i*3+2]=Z;K[i*3]=c0.r;K[i*3+1]=c0.g;K[i*3+2]=c0.b}g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true}
 // ---- 名札 ----
 let lastT='';
 const pinP=o=>{const t=(150+90*o)*RAD;return[70*U*Math.cos(t),70*U*Math.sin(t)]},wtP=o=>{const t=(-30+90*o)*RAD;return[112*U*Math.cos(t),112*U*Math.sin(t)]};
 const gtOnly={includes:i=>i===2||i===0&&lastT==='gt'},LB=[['o','弁体',(S,ty)=>ty==='gt'?[0,S.o*2.15,.3]:[.05,.1,.2],[0,1],(S)=>(S.o*100).toFixed(0)+'%'],['o','おもり',S=>[...wtP(S.o),-2.2],[0,2],S=>S.o>.97?'上げた状態':S.o<.03?'下がった状態':'動作中'],['oil','サーボモータ',(S,ty)=>ty==='gt'?[0,4.1,.3]:[-.9,-1.3,-2.1],gtOnly,S=>S.oil>.05?'圧油を供給':S.oil<-.05?'排油':'保持'],
  ['by','バイパス弁',()=>[0,-1.3,1.95],[0,3],S=>S.by>.5?'開':'閉'],['seal','シール',(S,ty)=>ty==='ro'?[1.2,-.7,.2]:[0,-.95,.3],[1],S=>S.seal>.5?'密着':'解除'],['lock','ロックピン',()=>[0,.66,-2.1],[2],S=>S.lock>.5?'ロック':'解除'],['eq','下流側の水圧',(S,ty)=>[3.2,-.5,.4],[0,1,3],S=>(S.eq*100).toFixed(0)+'%'],['','空気弁',(S,ty)=>[3.4,TYPES[ty].r+.6,-.12],[0],S=>S.eq>.01&&S.eq<.99?'排気中':'']];
 const tg=LB.map(()=>{const e=document.createElement('div');e.className='tag';box.append(e);return e}),v=new T.Vector3();
 function labels(S,ty,act){const w=box.clientWidth,h=box.clientHeight,A=[[],[]];LB.forEach(([k,n,pos,vs,val],i)=>{const e=tg[i],on=vs.includes(view)&&!(ty==='gt'&&(n==='おもり'||n==='ロックピン'||n==='シール'));e.hidden=!on;if(!on)return;const tx=val(S);const s=n+(tx?`<b>${tx}</b>`:'');if(e._s!==s)e.innerHTML=e._s=s;const m=k&&act.includes(k);if(e._m!==m){e._m=m;e.classList.toggle('mv',!!m)}v.set(...pos(S,ty)).project(cam);const o={e,x:(v.x+1)*w/2,y:(1-v.y)*h/2};A[o.x<w/2?0:1].push(o)});
  let s='';A.forEach((L,side)=>{L.sort((p,q)=>p.y-q.y);let y=10,rest=L.reduce((p,o)=>p+o.e.offsetHeight+7,0);for(const o of L){const hh=o.e.offsetHeight+7,ty=Math.max(y,Math.min(o.y-14,h-rest-4)),x=side?w-o.e.offsetWidth-8:8;rest-=hh;y=ty+hh;o.e.style.cssText=`left:0;top:0;transform:translate(${x}px,${ty}px)`;s+=`<path d="M${side?x:x+o.e.offsetWidth} ${ty+14}L${o.x} ${o.y}" stroke="#f2f8f7" stroke-width="1.3"/><circle cx="${o.x}" cy="${o.y}" r="3.5" fill="#ff7a5f" stroke="#fff"/>`}});$('v3-ln').innerHTML=s}
 const GL={o:[C.disc,C.lever,C.wt],by:[C.byv,C.pin],seal:[C.seal],lock:[C.pin],oil:[C.cyl,C.oil],eq:[],q:[]},glow=lin(0xff4a20),blk=new T.Color(0);
 const goal={p:new T.Vector3(),t:new T.Vector3(),on:0};let time=0;
 function pose(S,ty,act,dt){time+=dt;if(ty!==lastT){lastT=ty;for(const k in TYPES)TYPES[k].g.visible=TYPES[k].d.visible=k===ty;const G=ty==='gt';mec.visible=brg.visible=pinO.visible=disc.visible=!G;gate.visible=G;seal.visible=!G;const r=TYPES[ty].r;seal.scale.setScalar(ty==='ro'?.98:1);aim()}
  disc.rotation.z=-(1-S.o)*H;gate.position.y=S.o*2.15;{const l=3.7-S.o*2.15;stem.scale.y=l;stem.position.y=.9+l/2}seal.position.x=ty==='ro'?1.24-.12*S.seal:0;if(ty!=='ro')seal.scale.setScalar(1.02-.03*S.seal);
  arm.rotation.z=(-30+90*S.o)*RAD;const[px,py]=pinP(S.o),dx=px-bs.x,dy=py-bs.y,D=Math.hypot(dx,dy);cyg.rotation.z=Math.atan2(dy,dx)-H;rod.position.y=D-.55;
  pinO.position.z=-1.84+.34*(1-S.lock);{const r=TYPES[ty].r,e=Math.min(1,S.eq),y=-r+2*r*e,on=e>.02&&e<.985;lvl.visible=on;if(on){const z=Math.sqrt(Math.max(.01,r*r-y*y));lvl.position.set(2.55,y,-z*.1);lvl.scale.set(4,z*(y>0?1.5:1.9),1)}air.position.y=r-1}han.rotation.y=(1-S.by)*H;
  C.oil.color.copy(lin(S.oil>.05?0xe2482c:S.oil<-.05?0x3f95d6:0x8fa3a5));const a=Math.round(cyg.rotation.z*60);if(a!==hk){hk=a;const t=new T.Vector3(0,1.12,0).applyAxisAngle(new T.Vector3(0,0,1),cyg.rotation.z).add(bs);hose.geometry.dispose();hose.geometry=new T.TubeGeometry(new T.CatmullRomCurve3([t,t.clone().add(new T.Vector3(.5,.05,-.1)),new T.Vector3(.8,-1.5,-.1),new T.Vector3(1.2,-1.85,0)]),30,.045,8)}
  const pu=still?.5:.5+.5*Math.sin(time*6.5),hot=new Set(act.flatMap(k=>GL[k]||[]));for(const k in C){const m=C[k];m.emissive.copy(hot.has(m)?glow:blk);m.emissiveIntensity=hot.has(m)?.15+.6*pu:0}
  C.seal.color.copy(lin(S.seal>.5?0xd1341b:0x333c3e));water(dt,S,ty)}
 function aim(){const[,p,t,d]=VW[view],gt=lastT==='gt',k=Math.max(1,1.35/cam.aspect);goal.t.set(...t);if(gt&&view!==3)goal.t.y+=view===1?.9:1.3;if(gt&&view===2){goal.t.set(0,3,0)}goal.p.set(...p).normalize().multiplyScalar(d*k*(gt&&view!==3?1.2:1)).add(goal.t);goal.on=1;Z.moved=false;Z.base(goal.p.distanceTo(goal.t));Z.fit();if(still){cam.position.copy(goal.p);ctl.target.copy(goal.t);goal.on=0;once()}}
 ctl.addEventListener('start',()=>goal.on=0);const Z=zoom3d(box,cam,ctl,()=>aim());
 const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w){R.setSize(2,2,false);return}R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(Z.moved){R.render(scene,cam);return}aim()};
 const once=()=>{const s=__v.st();ctl.update();R.render(scene,cam);labels(s.S,s.ty,s.act)};
 new ResizeObserver(size).observe(box);cam.position.set(-5,5,9);size();set=aim;let last=0;
 const loop=t=>{if(cur!=='valve'){last=0;return}requestAnimationFrame(loop);const dt=last?Math.min(.05,(t-last)/1000):0;last=t;const bb=box.getBoundingClientRect();if(bb.bottom<0||bb.top>innerHeight)return;const s=__v.st();pose(s.S,s.ty,s.act,still?0:dt);
  if(goal.on){const k=1-Math.exp(-dt*4.5);cam.position.lerp(goal.p,k);ctl.target.lerp(goal.t,k);if(cam.position.distanceTo(goal.p)<.01)goal.on=0}ctl.update();R.render(scene,cam);labels(s.S,s.ty,s.act)};
 run=()=>requestAnimationFrame(loop);window.__v3={go(i){view=i;press();const s=__v.st();pose(s.S,s.ty,s.act,.016);aim();cam.position.copy(goal.p);ctl.target.copy(goal.t);goal.on=0;once()}}}
let run=()=>{},made=false;const o=onShow.valve;onShow.valve=()=>{o();if(!T)$('v3-no').hidden=false;else{if(!made){made=true;build()}run()}}}
