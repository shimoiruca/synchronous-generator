// 可変翼ページ: 圧油導入装置の詳細。止まっている環状の油室から、回る管の横穴へ圧油を渡す
{const YA=1.65,YB=-.6,ST=.27,G=.035,CA=62,S0=CA*RAD,RI=.55,RO=1,W=1.1;let k=null,st=0,play=!still,tm=0,dir=1,y=-.2,th=0,run=0,amp=.25,fix=false,gl=0,manual=false,spin=true;
const STEP=[['止まった管から、輪の形の油室へ','圧油タンクの油は、配圧弁を通って、止まっている箱の上の油室に入ります。油室は管を囲む輪の形なので、油は管のまわり全体に広がります。',0,1],['回る横穴へ流れ込む','管の横穴は、どの向きを向いていても油室の中にあります。管が回り続けても油の入口は途切れず、圧力の差で管の中へ流れ込みます。',3,1],['内管を下り、戻り油はすき間を上る','内管に入った油は、管と一緒に回りながら下ります。ランナから押し出された油は、内管と外管の間を上り、外管の横穴から下の油室へ出ます。',0,1],['狭いすき間で、漏れを抑える','回る管と止まった箱は、触れさせずに油の膜で仕切ります。圧力は、狭いすき間を通る間に下がります。油が少しずつ流れ、潤滑と冷却も受け持ちます。',2,1],['軸の振れに、ブッシュがついていく','長い管の上端は、回ると少し振れます。浮動ブッシュは箱の溝の中で横に動けるので、油膜に押されて管についていき、すき間を保ちます。',2,1],['漏れた油を集めて戻す','上のすき間を抜けた油はふたの上の受け皿に、下のすき間を抜けた油は油切りで振り飛ばして受け皿に集めます。どちらも集油槽へ戻します。',0,1],['管が上下しても、入口は外れない','二重管はランナのピストンと一緒に上下します。油室の高さは、行程の分だけ余裕があります。管の動きは、羽根の角度の検出にも使います。',1,1],['閉じるときは、送りと戻りが入れ替わる','配圧弁が逆に動き、圧油は下の油室から内管と外管の間を下ります。内管の油は上の油室へ戻ります。中央のブッシュは、両方向の圧力差を受け持ちます。',0,-1],['角度を保つ間も、圧力をかけ続ける','羽根を止めている間は、主な流れが止まります。水の力に負けないように圧力は残し、すき間から漏れた分だけを補います。',0,0]];
const VW=[['全体の断面',[.35,.25,0],16.8,[-.12,.16,1]],['上の油室と横穴',[.3,1.75,0],6.2,[-.16,.2,1]],['浮動ブッシュ',[.62,2.62,0],2.5,[-.3,.12,1]],['横穴の高さで輪切り',[.55,1.5,0],9,[.0,1,.34]]];
const ui=()=>{$('oh-say').innerHTML=`<b>${STEP[st][0]}</b>${STEP[st][1]}`;$('oh-steps').innerHTML=STEP.map((s,i)=>`<button data-i="${i}" aria-pressed="${i===st}" class="${i<st?'done':i===st&&play?'go':''}">${s[0]}</button>`).join('');$('oh-play').textContent=play?'一時停止':'順に再生';$('oh-fix').setAttribute('aria-pressed',fix);[...$('oh-d').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===dir))};
const DUR=[6,6.5,6.5,6,7.5,6,7,6.5,5];
function set(i,v=true){st=i;tm=0;manual=false;dir=STEP[i][3];y=dir<0?ST*.9:dir?-ST*.9:0;amp=i===4?.85:.2;fix=false;gl=0;if(v&&k&&!k.lock)k.set(STEP[i][2]);$('oh-a').value=amp*100;ui();num();if(still)k?.snap()}
$('oh-steps').onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;play=false;if(k)k.lock=false;set(+i)};$('oh-play').onclick=()=>{play=!play;if(k)k.lock=false;if(still){play=false;set((st+1)%STEP.length)}else if(play&&(st===STEP.length-1||manual))set(0);ui()};
const hold=()=>{play=false;manual=true};
$('oh-d').onclick=e=>{const d=e.target.dataset.d;if(d===undefined)return;hold();dir=+d;ui();num();if(still)k?.snap()};
$('oh-a').oninput=()=>{hold();amp=$('oh-a').value/100;num();if(k&&!k.lock&&k.view!==2)k.set(2);ui();if(still)k?.snap()};$('oh-fix').onclick=()=>{hold();fix=!fix;if(fix&&amp<.7){amp=.85;$('oh-a').value=85}if(k){k.lock=false;k.set(2)}ui();num();if(still)k?.snap()};
const hit=()=>fix&&amp*.06>G*.97;
// 漏れ量: 平行なすき間の層流。D=200 mm、L=100 mm、μ=0.04 Pa·s
const leak=(h,p)=>Math.PI*.2*Math.pow(h/1000,3)*p*1e6/(12*.04*.1)*6e4;
function num(){$('oh-a-v').textContent=amp<.05?'なし':amp<.5?'小さい':'大きい';const h=+$('oh-h').value,p=+$('oh-p').value;$('oh-h-v').textContent=h.toFixed(2)+' mm';$('oh-p-v').textContent=p.toFixed(1)+' MPa';const q=leak(h,p);
 $('oh-r').innerHTML=[['上の油室(内管側)',dir>0?'圧油':dir<0?'戻り油':'保持圧'],['下の油室(外管側)',dir>0?'戻り油':dir<0?'圧油':'保持圧'],['ブッシュ',hit()?'管と接触':fix?'固定(接触なし)':'管に追従']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');
 $('oh-q').innerHTML=[['1か所の漏れ',q.toFixed(q<10?1:0)+' L/min'],['すき間 0.10 mm のときとの比',Math.pow(h/.1,3).toFixed(1)+' 倍']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');
 if(cur!=='kaplan'||!$('oh-c').clientWidth)return;const m=Math.ceil(leak(.25,p)/10)*10;plot($('oh-c'),{x:[.05,.25],y:[0,m],xt:[.05,.1,.15,.2,.25],yt:range(0,m,4,v=>Math.round(v)),xl:'半径方向のすき間 [mm]',yl:'漏れ [L/min]',h:270,fx:x=>x.toFixed(2)+' mm',s:[{d:range(.05,.25,60,x=>[x,leak(x,p)]),c:'--c1',n:'漏れ',w:3}],pts:[{x:h,y:q,n:q.toFixed(1)+' L/min',a:h>.15?'end':'start',dx:h>.15?-10:10,dy:-8}]})}
$('oh-h').oninput=$('oh-p').oninput=num;
function build(){const A=()=>dir>0?'圧油が入る':dir<0?'戻り油が出る':'圧力を保つ',B=()=>dir>0?'戻り油が出る':dir<0?'圧油が入る':'圧力を保つ',cs=Math.cos(S0),sn=Math.sin(S0);
 const LB=[['箱(止まっている)',()=>[-1.7,.6,.9],[0]],['上の油室',()=>[-1.15,1.9,.6],[0,1],A],['下の油室',()=>[-1.3,-.3,.7],[0],B],['内管の横穴',()=>[0,YA+y,-.48],[0,1]],['外管の横穴',()=>[0,YB+y,-.9],[0]],['内管の中',()=>[0,-1.6,.1],[0],()=>dir>0?'圧油が下る':dir<0?'戻り油が上る':'保持'],['内管と外管の間',()=>[-.62,-1.4,.32],[0],()=>dir>0?'戻り油が上る':dir<0?'圧油が下る':'保持'],['浮動ブッシュ(上)',()=>[.62,2.65,.33],[0,1]],['浮動ブッシュ(中央)',()=>[.62,.65,.33],[0,1],()=>dir?'圧油と戻り油を仕切る':''],['浮動ブッシュ(下)',()=>[1,-1.55,.55],[0]],['上の受け皿',()=>[1,3.08,.5],[0]],['油切り',()=>[-1.2,-2.15+y,.6],[0]],['下の受け皿',()=>[-1.4,-2.7,.8],[0]],['絶縁板',()=>[2.32,YA+.25,.1],[0]],['変位計',()=>[1.15,4.05,.2],[0],()=>'羽根 '+((y/ST+1)*50).toFixed(0)+'%'],['配圧弁との配管',()=>[3.1,YA,.15],[0,1,3],A],['中空の主軸',()=>[-1.4,-3.4,.7],[0]],
  ['浮動ブッシュ(回らない)',()=>[.7*sn+of[0],2.72,.7*cs+of[1]],[2],()=>hit()?'管と接触して摩耗':fix?'固定した場合':'横に動いて追従'],['狭いすき間',()=>[(RI+G/2)*sn+of[0],2.6,(RI+G/2)*cs+of[1]],[2],()=>'ここで圧力が下がる'],['溝の余裕',()=>[.86*sn,2.65,.86*cs],[2]],['横の面で押し付けて仕切る',()=>[.73*sn,2.84,.73*cs],[2]],['回る内管',()=>[.48*sn+of[0],2.9,.48*cs+of[1]],[2]],['油室の側(圧力が高い)',()=>[.95*sn,2.3,.95*cs+.02],[2],()=>dir<0?'戻り側なので低い':''],['外の側(大気圧)',()=>[.85*sn,3.02,.85*cs],[2]],
  ['輪の形の油室',()=>[-1,YA,.5],[3],()=>'全周に広がる'],['回る内管と4つの横穴',()=>[-.35,YA,.35],[3]],['止まっている箱',()=>[-1.2,YA,-1.25],[3]],['管の中',()=>[0,YA-.1,0],[3],()=>dir<0?'下から上ってくる':'下へ流れる']];
 let of=[0,0];k=K3('oh','kaplan',VW,LB);if(!k)return;const{T,R,mt,tr,mesh,grp,lat,cy,bx,re,H,lin}=k;R.localClippingEnabled=true;
 const cp=[new T.Plane(new T.Vector3(cs,0,-sn),0),new T.Plane(new T.Vector3(-cs,0,-sn),0)],cl={clippingPlanes:cp,clipIntersection:true};
 const C={head:mt(0x4f7f8a,.3,.5),cut:mt(0xdb3a20,.05,.7),cut2:mt(0xf2c14e,.05,.6),bush:mt(0xe3b85a,.5,.4),bcut:mt(0xffd98a,.2,.55),pin:mt(0xa9babc,.5,.35,cl),pout:mt(0xd5dedd,.55,.32,cl),pip:mt(0x8fa3a5,.4,.45),ins:mt(0x7a5ba8,.1,.6),tray:mt(0x2f6f7c,.3,.5),sen:mt(0xffd65a,.2,.5),shaft:mt(0xb9c5c6,.5,.35),sl:mt(0xd5dedd,.55,.32)};
 const OC=[0xff5a3c,0x56aef5,0xe0b45a].map(lin),oc=o=>OC.map(c=>new T.MeshStandardMaterial({color:c,roughness:.6,side:T.DoubleSide,transparent:true,opacity:o,depthWrite:false})),OM=oc(.46),IM=oc(.5),SM=[0xb8321c,0x2f7fc0].map(c=>mt(c,.05,.7)),main=grp(),sec=grp(),half=(p,m,g=main,c=C.cut)=>lat(p,m,g,c,CA,360-2*CA),col=(o,m)=>o.traverse(q=>{if(q.isMesh)q.material=m});
 // 箱。油室2つと、ブッシュの溝3か所
 const U=.66,V=.9;half([[1.55,-1.85],[1.9,-1.85],[1.9,2.95],[U,2.95],[U,2.85],[V,2.85],[V,2.45],[U,2.45],[U,2.35],[1.55,2.35],[1.55,.95],[U,.95],[U,.85],[V,.85],[V,.45],[U,.45],[U,.35],[1.55,.35],[1.55,-1.25],[1.11,-1.25],[1.11,-1.35],[1.35,-1.35],[1.35,-1.75],[1.11,-1.75],[1.11,-1.85]],C.head);
 half([[1.3,2.95],[1.4,2.95],[1.4,3.42],[.72,3.42],[.72,3.36],[1.3,3.36]],C.tray);half([[1.8,-1.85],[1.9,-1.85],[1.9,-2.82],[1.13,-2.82],[1.13,-2.5],[1.19,-2.5],[1.19,-2.75],[1.8,-2.75]],C.tray);half(re(1.15,1.55,-3.9,-3.05),C.shaft);
 const ca=half(re(RI+.01,1.54,.96,2.34),OM[0],main,OM[0]),cb=half(re(RO+.01,1.54,-1.24,.34),OM[1],main,OM[1]);
 // 送り管・戻り管・漏れ油の管(絶縁板つき)
 const tube=(yy,r,x1=1.85,x2=3.6,p=main)=>{const o=mesh(new T.CylinderGeometry(r,r,x2-x1,24,1,true),tr(0xbfe0e2,.28),p,(x1+x2)/2,yy,0);o.rotation.z=H;return o};for(const yy of[YA,YB]){tube(yy,.2);for(const[x,m]of[[2.2,C.pip],[2.32,C.ins],[2.44,C.pip]]){const f=lat(re(.2,.4,-.055,.055),m,main);f.rotation.z=H;f.position.set(x,yy,0)}}tube(3.1,.09,1.35,3.2);tube(-2.66,.09);
 // 回る管。横穴のある帯は、穴のまわりを格子で張る
 const off=grp(main),pg=grp(off),cg=grp(off);
 const band=(r1,r2,yc,hh,rh,m)=>{const v=[],ix=[],tc=Math.atan2(hh,45*RAD),ts=[...range(0,2*Math.PI,40,x=>x),tc,Math.PI-tc,Math.PI+tc,2*Math.PI-tc].sort((a,b)=>a-b),n=ts.length-1,s=6,P=(i,j,r,q)=>{const t=ts[i],c=Math.cos(t),d=Math.sin(t),a0=rh/r2*c,y0=rh*d,e=Math.min(45*RAD/Math.max(1e-6,Math.abs(c)),hh/Math.max(1e-6,Math.abs(d))),f=j/s,a=a0+(e*c-a0)*f+q*H,yy=y0+(e*d-y0)*f;return[r*Math.sin(a),yc+yy,r*Math.cos(a)]};for(let q=0;q<4;q++){const quad=(F)=>{const b=v.length/3;for(let i=0;i<=n;i++)for(let j=0;j<=F.s;j++)v.push(...F.p(i,j));for(let i=0;i<n;i++)for(let j=0;j<F.s;j++){const a=b+i*(F.s+1)+j,c=a+F.s+1;ix.push(a,c,a+1,c,c+1,a+1)}};quad({s,p:(i,j)=>P(i,j,r2,q)});quad({s,p:(i,j)=>P(i,j,r1,q)});quad({s:1,p:(i,j)=>P(i,0,j?r1:r2,q)})}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return mesh(g,m,pg)};
 const R1=.42,R2=.85,hA=.17,hB=.21,hh=.35,capS=(r1,r2,a,b)=>[S0,-S0].map(f=>{const o=mesh(new T.ShapeGeometry(new T.Shape(re(r1,r2,a,b).map(p=>new T.Vector2(...p)))),C.cut2,cg);o.rotation.y=f-H;return o});
 const solid=(r1,r2,a,b,m)=>{lat(re(r1,r2,a,b),m,pg);capS(r1,r2,a,b)};solid(R1,RI,-3.9,YA-hh,C.pin);solid(R1,RI,YA+hh,4.2,C.pin);solid(R2,RO,-3.9,YB-hh,C.pout);solid(R2,RO,YB+hh,.02,C.pout);solid(RI,R2,-.12,.02,C.pout);solid(RO,1.42,-2.18,-2.1,C.pout);solid(RI,.8,3.95,4.02,C.pin);band(R1,RI,YA,hh,hA,C.pin);band(R2,RO,YB,hh,hB,C.pout);
 const dyn=[[R1,RI,YA,hA],[R2,RO,YB,hB]].flatMap(([r1,r2,yc,rh])=>[S0,-S0].map(f=>({r2,yc,rh,f,a:[0,1].map(()=>{const o=mesh(new T.PlaneGeometry(r2-r1,1),C.cut2,cg);o.rotation.y=f-H;const r=(r1+r2)/2;o.position.set(r*Math.sin(f),yc,r*Math.cos(f));return o})})));
 const io=half(re(0,R1-.015,-3.9,4.1),IM[0],cg,IM[0]),oo=half(re(RI+.015,R2-.015,-3.9,-.13),IM[1],cg,IM[1]);
 // 浮動ブッシュと、すき間の圧力の帯
 const BU=[[RI,.8,2.47,2.83,.66],[RI,.8,.47,.83,.66],[RO,1.25,-1.73,-1.37,1.11]].map(([r,ro,a,b],i)=>{const g=grp(main);half(re(r+G,ro,a,b),C.bush,g,C.bcut);const fs=[S0,-S0].map(f=>{const q=new T.PlaneGeometry(G,b-a,1,8),c=new Float32Array(q.attributes.position.count*3);q.setAttribute('color',new T.BufferAttribute(c,3));const o=mesh(q,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false}),g);o.rotation.y=f-H;o.position.set((r+G/2)*Math.sin(f)*1.001,(a+b)/2,(r+G/2)*Math.cos(f)*1.001);return q});return{g,a,b,r,fs}});
 const wear=range(0,2,2,i=>{const o=mesh(new T.SphereGeometry(.045,14,10),mt(0xff3a1c,.1,.4,{emissive:lin(0xff3a1c),emissiveIntensity:.9}),main);o.visible=false;return o});
 // 変位計と受け
 bx(.1,1.1,.1,C.tray,main,1.45,3.95,0);bx(.5,.22,.26,C.sen,main,1.2,4.35,0);const beam=cy(.018,1,mt(0xff5a3c,.1,.5),main,1,4.1,0);
 // 輪切りの図
 {const f=lat(re(1.55,1.9,.95,YA),C.head,sec);mesh(new T.RingGeometry(1.55,1.9,64),C.cut,sec,0,YA+.002,0).rotation.x=-H;mesh(new T.CircleGeometry(1.55,64),C.tray,sec,0,.95,0).rotation.x=-H}const so=mesh(new T.RingGeometry(RI+.01,1.54,64),SM[0],sec,0,.96,0);so.rotation.x=-H;tube(YA,.2,1.85,3.6,sec);{const g=bx(.4,.36,.36,C.tray,sec,1.72,YA-.15,0);g.visible=false}
 const sp=grp(sec),dA=Math.asin(hA/RI)/RAD;for(let i=0;i<4;i++){lat(re(R1,RI,.95,YA),C.sl,sp,C.sl,i*90+dA,90-2*dA);lat(re(R1,RI,.95,YA-hA),C.sl,sp,C.sl,i*90-dA,2*dA);const o=mesh(new T.RingGeometry(R1,RI,14,1,(i*90+dA)*RAD,(90-2*dA)*RAD),C.cut2,sp,0,YA+.003,0);o.rotation.set(-H,0,0);o.rotation.z=-H}
 const sc=mesh(new T.CircleGeometry(R1,40),SM[0],sec,0,YA-.45,0);sc.rotation.x=-H;
 // 油の粒。送りは「管 → 油室 → 横穴 → 管の中」を進み、戻りは逆にたどる
 const N=460,LN=90,pt=k.pts(N*2+LN,.1),rd=Math.random,DC=[0xfff0ea,0xf0f9ff,0xffd75a].map(lin),wr=a=>((a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,mk=()=>range(1,N,N-1,()=>({u:rd(),j:rd()*6.28,q:Math.sqrt(rd()),s:rd()-.5,h:rd()*4|0,p:0}));
 // u: 0〜.22 管、〜.55 油室、〜.62 横穴、〜1 管の中
 const fl=[{L:mk(),y:YA,rp:RI,ri:[0,.37],rh:hA*.8},{L:mk(),y:YB,rp:RO,ri:[.6,.81],rh:hB*.8}];for(const f of fl)for(const p of f.L){const e=H+p.s*5.4;p.p=wr(e)}
 const ease=t=>t*t*(3-2*t);let on0=0;
 function flow(f,o,d,dt,c){f.L.forEach((p,i)=>{const q=p.u;p.u+=d*dt*(q<.22?.16:q<.55?.1:q<.62?.1:.13);if(p.u>1){p.u-=1}if(p.u<0)p.u+=1;const u=p.u;let x,yy,z,hy=f.y+y+f.rh*p.q*Math.sin(p.j)*.8;
   if(u<.22){const t=u/.22;x=3.5-t*1.95;yy=f.y+.16*p.q*Math.sin(p.j);z=.16*p.q*Math.cos(p.j);p.hk=undefined}
   else if(u<.62){const t=(u-.22)/.33;if(p.hk===undefined){const s0=Math.round((p.p-th)/H);p.hk=((s0%4)+4)%4}const ha=th+p.hk*H+f.rh*p.q*Math.cos(p.j)/f.rp;
     if(u<.55){const tt=Math.min(1,t*1.5),w=ease(clamp((t-.45)/.55,0,1)),a0=H+wr(p.p-H)*ease(tt),a=a0+wr(ha-a0)*w,r=1.5-(1.5-f.rp-.04)*ease(clamp(t*1.02,0,1))*(.75+.25*w);x=r*Math.sin(a);z=r*Math.cos(a);yy=f.y+(p.s*.9)*Math.sin(Math.PI*clamp(t,0,1))*(1-w)+(hy-f.y)*w;p.la=a}
     else{const t2=(u-.55)/.07,r=f.rp-t2*(f.rp-f.ri[1]);x=r*Math.sin(ha);z=r*Math.cos(ha);yy=hy}}
   else{const t=(u-.62)/.38,r1=f.ri[0]+(f.ri[1]-f.ri[0])*(.1+.9*p.q),r=f.ri[1]+(r1-f.ri[1])*Math.min(1,t*5),a=(p.hk??p.h)*H+th+p.s*1.5*Math.min(1,t*4);x=r*Math.sin(a);z=r*Math.cos(a);yy=f.y+y-t*(f.y+3.7)}
   const sv=k.view===3;if(sv&&(yy>YA+.1||yy<.9||f!==fl[0]))yy=-99;pt.put(o+i,x+(u>.55?of[0]:0),yy,z+(u>.55?of[1]:0),c)})}
 const lk=range(1,LN,LN-1,i=>({u:rd(),f:(rd()<.5?1:-1),s:rd(),b:Math.min(2,(i-1)/30|0)}));
 let tmr=0;const pose=dt=>{if(dt){tm+=dt;if(play&&tm>DUR[st]){if(st<STEP.length-1)set(st+1);else{play=false;ui()}}th+=spin?dt*(st===1&&!manual?.55:W):0;
   if(!manual&&!play&&dir&&Math.abs(y)>=ST*.97){tmr+=dt;if(tmr>1.4){tmr=0;y=-Math.sign(dir)*ST*.9}}y=clamp(y+dir*dt*(play?.5/DUR[st]:.085),-ST,ST);$('oh-y').value=(y/ST+1)*50;$('oh-y-v').textContent=((y/ST+1)*50).toFixed(0)+'%'}
  const full=Math.abs(y)>=ST&&manual,fd=full?0:dir,a=amp*.06;of=[a*Math.sin(th),a*Math.cos(th)];const lim=G*.97;const bo=fix?[0,0]:[of[0]*.94,of[1]*.94];if(fix&&a>lim)of=of.map(v=>v/a*lim);
  off.position.set(of[0],y,of[1]);pg.rotation.y=th;sp.rotation.y=th;main.visible=k.view!==3;sec.visible=k.view===3;
  for(const d of dyn){let t=Math.abs(wr((d.f-th)-Math.round((d.f-th)/H)*H))*d.r2,e=t<d.rh?Math.sqrt(d.rh*d.rh-t*t):0;d.a.forEach((o,i)=>{const s=i?1:-1;o.scale.y=hh-e;o.position.y=d.yc+s*(hh+e)/2})}
  const pa=dir<0?1:0,pb=dir>0?1:0;col(ca,OM[pa]);col(cb,OM[pb]);col(io,IM[pa]);col(oo,IM[pb]);so.material=sc.material=SM[pa];
  // 圧力の高い側から低い側へ、ブッシュが横の面に押し付けられる
  const P=[pa?.15:1,pb?.15:1],pr=[[P[0],0],[P[1],P[0]],[0,P[1]]];BU.forEach((b,i)=>{const[lo,hi]=pr[i];b.g.position.set(bo[0],clamp((lo-hi)*.03,-.018,.018),bo[1]);for(const q of b.fs){const c=q.attributes.color,v=q.attributes.position;for(let j=0;j<c.count;j++){const t=v.getY(j)/(b.b-b.a)+.5,m=clamp(lo+(hi-lo)*t,0,1),A=OC[1],B=OC[0];c.setXYZ(j,A.r+(B.r-A.r)*m,A.g+(B.g-A.g)*m,A.b+(B.b-A.b)*m)}c.needsUpdate=true}});
  wear.forEach((o,i)=>{o.visible=hit();o.position.set(RI*Math.sin(th)+of[0],[2.55,.65,2.75][i],RI*Math.cos(th)+of[1])});
  beam.position.set(.72,(4.02+y+4.24)/2,0);beam.scale.y=.22-y>0?.22-y:.01;beam.visible=.22-y>.02;
  flow(fl[0],0,fd,dt,DC[dir?pa:2]);flow(fl[1],N,-fd,dt,DC[dir?pb:2]);
  lk.forEach((p,i)=>{const[r]=[[RI,RI,RO][p.b]],[lo,hi]=pr[p.b],d=hi<lo?1:-1,w=Math.abs(hi-lo);p.u+=dt*.22*w;if(p.u>1)p.u-=1;const b=BU[p.b],t=d>0?p.u:1-p.u,f=p.f*(S0-.015);let yy,rr=r+G*(.2+.6*p.s),an=f,ox=of[0],oz=of[1];const s=p.b===1?1:.5,u=p.u;
   if(u<s){const e=u/s;yy=d>0?b.a-.1+(b.b-b.a+.2)*e:b.b+.1-(b.b-b.a+.2)*e}else{const e=(u-s)/(1-s);ox=oz=0;if(p.b===0){yy=3+.06*p.s;rr=.62+(1.25-.62)*Math.min(1,e*2);an=f+(p.f>0?H-S0:S0-3*H)*clamp(e*2-1,0,1)}else{const g=Math.min(1,e*2.2);yy=b.a-.1-(2.1+y-1.83)*g*.9;rr=RO+.03;if(e>.45){const h=(e-.45)/.55;rr=1.42+.3*h;yy=-2.14+y-(.5+y)*h*h}}}
   pt.put(N*2+i,rr*Math.sin(an)+ox,k.view===3||w<.2?-99:yy,rr*Math.cos(an)+oz,DC[2])});pt.up();
  k.hot(C,manual?[]:[[],['pin'],['pin','pout'],['bush','bcut'],['bush','bcut'],['tray'],['sen'],[],[]][st]||[])};
 $('oh-y').oninput=()=>{hold();dir=0;y=($('oh-y').value/50-1)*ST;$('oh-y-v').textContent=$('oh-y').value+'%';ui();num();if(still)k.snap()};
 k.start(pose);window.__oh={k,go(i,v,o={}){play=false;k.lock=true;set(i,false);if(o.y!==undefined)y=o.y;if(o.fix)fix=true;if(o.amp!==undefined)amp=o.amp;manual=!!o.m;k.view=v??STEP[i][2];for(let j=0;j<(o.warm??90);j++)pose(.05);if(o.y!==undefined)y=o.y;ui();num();k.aim();k.snap()},play(i){k.lock=false;set(i);play=true;ui();k.snap()},st:()=>[st,play,y]}}
ui();num();let made=false;const prev=onShow.kaplan;onShow.kaplan=()=>{prev();if(!made){made=true;build();set(0)}k?.run();num()};addEventListener('resize',num)}
