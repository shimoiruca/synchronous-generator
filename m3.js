// 3Dつきの章の共通部品。説明、3D、つまみ、グラフ、読み取り値を1つの形で作る
// o={id,page,p:前書き,md:[場面],c:[[名前,見出し,最小,最大,刻み,初期値,表示]],g:グラフの説明,html,V:視点,LB:名札,make(k,s)→毎コマの処理,ui(s)→{w,r,plot},on(s,k):場面が変わったとき,tick(s,dt)}
function M3(o){const L=(a,b)=>LANG==='en'?b:a,{id}=o,$i=n=>$(id+'-'+n),s={md:0,t:0,run:true};let k=null,upd=null;for(const c of o.c||[])s[c[0]]=c[5];
$i('in').innerHTML=tex(`<p>${o.p}</p><div class="v3"><div><div id="${id}-st" class="exs"><svg id="${id}-ln" aria-hidden="true"></svg><p id="${id}-no" hidden style="padding:20px;color:#fff">${L('このブラウザでは3D表示(WebGL)を使えません。説明とグラフは見られます。','This browser cannot show 3D (WebGL). The text and graphs still work.')}</p></div><div id="${id}-vw" class="exv" role="group" aria-label="${L('視点','Viewpoint')}"></div></div>
<div><div id="${id}-md" class="exm" role="group" aria-label="${L('場面','Scene')}">${o.md.map((n,i)=>`<button data-i="${i}">${n}</button>`).join('')}</div><div id="${id}-b" class="exm" role="group" aria-label="${L('操作','Controls')}"${o.b?'':' hidden'}>${(o.b||[]).map((n,i)=>`<button data-i="${i}">${n}</button>`).join('')}</div>
<div class="ctl">${(o.c||[]).map(c=>`<label id="${id}-l-${c[0]}">${c[1]} <output></output><input type="range" id="${id}-c-${c[0]}" min="${c[2]}" max="${c[3]}" step="${c[4]}" value="${c[5]}"></label>`).join('')}</div><p id="${id}-w" class="say m3w" role="status"></p>${o.g?`<div class="m3g"><svg id="${id}-g" role="img" aria-label="${o.g}"></svg></div>`:''}</div></div><div id="${id}-r" class="read"></div>${o.html}`);
const put=(e,h)=>{if(e._h!==h)e.innerHTML=e._h=h};
let gk='';const ui=()=>{const u=o.ui(s);put($i('w'),u.w);put($i('r'),(u.r||[]).map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join(''));
 for(const c of o.c||[]){const e=$i('c-'+c[0]);if(document.activeElement!==e||+e.value!==s[c[0]])e.value=s[c[0]];const v=c[6]?c[6](s[c[0]]):s[c[0]],q=e.previousElementSibling;if(q.textContent!==String(v))q.textContent=v;$i('l-'+c[0]).hidden=!!u.hide?.includes(c[0])}
 [...$i('md').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===s.md));[...$i('b').children].forEach((b,i)=>{const n=u.b?.[i];b.hidden=n===null;if(n&&b.textContent!==n)b.textContent=n});
 if(o.g)$i('g').parentElement.hidden=!u.plot;if(o.g&&u.plot&&$i('g').clientWidth){const key=$i('g').clientWidth+'|'+(u.key??JSON.stringify([s.md,...(o.c||[]).map(c=>s[c[0]]),s.f,s.go]));if(key!==gk){gk=key;plot($i('g'),{h:200,hover:false,...u.plot})}}};
const all=()=>{ui();if(still)k?.snap()};
$i('md').onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;s.md=+i;s.t=0;o.on?.(s,k);if(k&&o.mv?.[i]!==undefined){k.lock=false;k.set(o.mv[i])}all()};
$i('b').onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;o.act(s,+i,k);all()};
for(const c of o.c||[])$i('c-'+c[0]).oninput=e=>{s[c[0]]=+e.target.value;o.inp?.(s,c[0]);all()};
const make=()=>{k=K3(id,o.page,o.V,o.LB(s));if(!k)return;upd=o.make(k,s);k.start(dt=>{if(dt){s.t+=dt;o.tick?.(s,dt)}upd(dt,s);if(dt&&o.tick)ui()});window['__'+id]={k,s,set(x){const{v,...y}=x;Object.assign(s,y);if('md'in y&&!('t'in y))s.t=0;o.on?.(s,k);ui();if(v!==undefined){k.view=-1;k.set(v)}k.snap()}}};
ui();let made=false;const go=()=>{if(!made&&cur===o.page&&$i('st').clientWidth>50&&$i('st').clientHeight>50){made=true;make();k?.run()}};new ResizeObserver(go).observe($i('st'));const o0=onShow[o.page];onShow[o.page]=()=>{o0?.();go();k?.run();ui()};addEventListener('resize',()=>{gk='';ui()});return s}

// 部品: 人(高さ約1.7)、曲がった管、箱の枠、水面で切る材料
M3.kit=k=>{const{T,mt,cy,grp,mesh}=k,V=p=>p.map(q=>new T.Vector3(...q));
return{man(p,x,y,z,c=0x2f7fd0,s=1){const g=grp(p,x,y,z);g.scale.setScalar(s);const a=mt(c,.05,.7),b=mt(0x26313a,.05,.8),h=mt(0xf0c49a,.05,.7),w=mt(0xffd23a,.1,.5);cy(.09,.78,b,g,-.11,.39,0);cy(.09,.78,b,g,.11,.39,0);cy(.2,.62,a,g,0,1.08,0);cy(.06,.55,a,g,-.27,1.08,.05);cy(.06,.55,a,g,.27,1.08,.05);mesh(new T.SphereGeometry(.13,16,12),h,g,0,1.53,0);mesh(new T.SphereGeometry(.15,16,10,0,7,0,1.6),w,g,0,1.56,0);return g},
tube:(p,r,m,g,n=60)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(V(p),false,'catmullrom',.15),n,r,14),m,g),
crv:p=>new T.CatmullRomCurve3(V(p),false,'catmullrom',.15),
// 平たい帯の線。set(点の列,太さ)で形を変える
rib(n,m,g){const a=new Float32Array(n*6),ix=[];for(let i=0;i<n-1;i++){const j=i*2;ix.push(j,j+1,j+2,j+1,j+3,j+2)}const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(a,3));q.setIndex(ix);const o=mesh(q,m,g);o.frustumCulled=false;o.set=(p,w)=>{for(let i=0;i<n;i++){const u=p[Math.max(0,i-1)],v=p[Math.min(n-1,i+1)],dx=v[0]-u[0],dy=v[1]-u[1],l=Math.hypot(dx,dy)||1,c=p[i],x=-dy/l*w,y=dx/l*w,z=c[2]||0;a.set([c[0]+x,c[1]+y,z,c[0]-x,c[1]-y,z],i*6)}q.attributes.position.needsUpdate=true};return o},
// xy面の矢印。set(角度[rad],長さ,始点x,y)
arw(r,m,g,z=0){const o=grp(g,0,0,z),b=cy(r,1,m,o,.5,0,0,'x',16),h=mesh(new T.ConeGeometry(r*2.3,r*5,20),m,o,1,0,0);h.rotation.z=-Math.PI/2;o.set=(a,l,x=0,y=0)=>{o.visible=l>.04;o.position.x=x;o.position.y=y;o.rotation.z=a;const e=Math.min(r*5,l*.6);h.scale.setScalar(e/(r*5));h.position.x=l-e/2;b.scale.y=Math.max(.001,l-e);b.position.x=(l-e)/2};return o},
// xy面の扇形。set(角1,角2)
sect(r1,r2,m,g,z=0,n=40){const a=new Float32Array((n+1)*6),ix=[];for(let i=0;i<n;i++){const j=i*2;ix.push(j,j+1,j+2,j+1,j+3,j+2)}const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(a,3));q.setIndex(ix);const o=mesh(q,m,g,0,0,z);o.frustumCulled=false;o.set=(s,e)=>{for(let i=0;i<=n;i++){const t=s+(e-s)*i/n,c=Math.cos(t),d=Math.sin(t);a.set([r1*c,r1*d,0,r2*c,r2*d,0],i*6)}q.attributes.position.needsUpdate=true};return o},
// 長さ1のばね。k.barで2点の間に張る
spr(m,g,n=9,r=.07){const p=[];for(let i=0;i<=n*14;i++){const u=i/(n*14),e=u<.08||u>.92?0:r;p.push(new T.Vector3(u-.5,e*Math.cos(u*n*6.283),e*Math.sin(u*n*6.283)))}return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),n*20,.022,6),m,g)},
line(p,c,g){const l=new T.Line(new T.BufferGeometry().setFromPoints(V(p)),new T.LineBasicMaterial({color:k.lin(c),toneMapped:false}));(g||k.scene).add(l);return l},
// 断面の形を奥行きdだけ押し出す
ext(p,d,m,g,x=0,y=0,z=0){const s=new T.Shape(p.map(q=>new T.Vector2(...q))),e=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});return mesh(e,m,g,x,y,z-d/2)}}};
