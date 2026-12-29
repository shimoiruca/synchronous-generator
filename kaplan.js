// 7ページ目: カプラン水車のランナベーン操作機構。軸はy、羽根の中心がy=0
{const T=window.THREE,box=$('k-st');let R=null,view=0,aim=()=>{},run=()=>{},made=false;
// 協調(カム)の関係: 落差が低いほど、同じガイドベーン開度でも羽根を大きく開く
const camB=(g,h)=>clamp((g-.18)*1.18-(h-1)*.55,0,1);
const STEP=[['協調カムが目標を決める','ガイドベーン開度と有効落差から、効率が最も高い羽根の角度を求めます。この関係をカム曲線といいます。','cam'],['配圧弁が圧油の行き先を切り替える','目標と今の角度の差に応じて弁が動きます。羽根を開くときは、圧油を内管の側へ送ります。','vlv'],['圧油導入装置で、回る軸へ油を渡す','止まっている箱の中に油室が2つあり、その中を主軸と一緒に回る管が通ります。管の横穴から油が入ります。箱と管のすき間は、浮動ブッシュで漏れを抑えます。','head'],['主軸の中の二重管を下る','圧油は内管の中を下ります。戻り油は、内管と外管のすき間を上ります。1本の軸の中で、行きと帰りの油を分けています。羽根を閉じるときは、行きと帰りが入れ替わります。','pipe'],['ピストンを押し上げる','圧油はピストンの下の室へ入ります。上の室の油は、外管の横穴から押し出されます。','pis'],['クロスヘッドとリンクが羽根を回す','ピストンと一体のクロスヘッドが上がり、リンクがレバーを引き上げます。直線の動きが、羽根の軸の回転に変わります。','link'],['管の動きで角度を戻し伝える','二重管はピストンと一緒に上下します。軸の上端の指針で羽根の角度を読み、配圧弁を中立に戻します。','fb']];
let tg=.35,blade=.35,vel=0,dr=0,st=0,auto=true,play=false,tm=0,spin=true,hand=false;
const VW=[['全体',3.4,19.8,[-.35,.22,.9]],['圧油導入装置',6.75,7.6,[-.4,.25,.9]],['主軸の二重管',4,5.4,[-.4,.2,.9]],['ハブ内サーボモータ',1.45,5.6,[-.4,.16,.9]],['クロスヘッドとリンク',.25,5.6,[-.3,.42,.9]]];
$('k-vw').innerHTML=VW.map((v,i)=>`<button data-i="${i}">${v[0]}</button>`).join('');const press=()=>[...$('k-vw').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===view));press();
$('k-vw').onclick=e=>{const i=e.target.dataset.i;if(i!==undefined){view=+i;press();aim()}};
$('k-steps').innerHTML=STEP.map((s,i)=>`<button data-i="${i}">${s[0]}</button>`).join('');
const SV=[0,0,1,2,3,4,1];
function setStep(i,mv=true){st=i;tm=0;hand=false;if(i===0){blade=.2;vel=0;tg=.2}$('k-say').innerHTML=`<b>${STEP[i][0]}</b>${STEP[i][1]}`;[...$('k-steps').children].forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.className=j<i?'done':j===i&&play?'go':''});$('k-play').textContent=play?'一時停止':'順に再生';if(mv){view=SV[i];press();aim()}}
$('k-steps').onclick=e=>{const i=e.target.dataset.i;if(i!==undefined){play=false;setStep(+i);tg=i>0?(blade>.5?.15:.85):.2}};
$('k-play').onclick=()=>{play=!play;setStep(play&&st===STEP.length-1?0:st)};
const ctlv=()=>{const g=+$('k-g').value/100,h=+$('k-h').value/100;$('k-g-v').textContent=(g*100).toFixed(0)+'%';$('k-h-v').textContent=(h*100).toFixed(0)+'%';if(auto)$('k-b').value=camB(g,h)*100;$('k-b-v').textContent=(+$('k-b').value).toFixed(0)+'%';$('k-g2').value=g*100;$('k-g2-v').textContent=(g*100).toFixed(0)+'%';tg=$('k-b').value/100;hand=true;play=false;$('k-play').textContent='順に再生';plots()};
$('k-g').oninput=$('k-h').oninput=ctlv;$('k-g2').oninput=()=>{$('k-g').value=$('k-g2').value;auto=true;$('k-au').setAttribute('aria-pressed',true);ctlv()};$('k-b').oninput=()=>{auto=false;$('k-au').setAttribute('aria-pressed',false);ctlv()};$('k-au').onclick=()=>{auto=!auto;$('k-au').setAttribute('aria-pressed',auto);ctlv()};$('k-ro').onclick=()=>{spin=!spin;$('k-ro').setAttribute('aria-pressed',spin)};
// 効率: 羽根角ごとの山(プロペラ)と、その包絡線(カプラン)
const pk=b=>.18+b/1.18,ef=(g,b,h)=>{const g0=pk(b+(h-1)*.55);return 93-6*(b-.55)**2-900*Math.pow(g-g0,2)*(g<g0?.55:.8)};
function plots(){if(cur!=='kaplan')return;const g=+$('k-g').value/100,h=+$('k-h').value/100,b=+$('k-b').value/100;
 plot($('k-cm'),{x:[0,100],y:[0,105],xt:[0,25,50,75,100],yt:[0,50,100],xl:'ガイドベーン開度 [%]',yl:'ランナベーン開度 [%]',h:290,fx:x=>'GV '+x.toFixed(0)+'%',s:[[.8,'--c2','落差 80%'],[1,'--c1','落差 100%'],[1.2,'--c3','落差 120%']].map(([z,c,n])=>({d:range(0,100,60,x=>[x,camB(x/100,z)*100]),c,n})),pts:[{x:g*100,y:b*100,n:'運転点',dx:g>.8?-9:9,a:g>.8?'end':'start',dy:g>.8?-12:18}]});
 plot($('k-ef'),{x:[15,105],y:[50,98],xt:[20,40,60,80,100],yt:[50,60,70,80,90],xl:'ガイドベーン開度 [%]',yl:'効率 [%](概念)',h:290,hover:false,s:[...[.1,.3,.5,.7,.9].map(z=>({d:range(15,105,90,x=>[x,ef(x/100,z,h)]),c:'--c2',n:'',w:1.5,dash:1})),{d:range(20,100,60,x=>[x,ef(x/100,camB(x/100,h),h)]),c:'--c1',n:'',w:4},{d:range(15,105,90,x=>[x,ef(x/100,b,h)]),c:'--red',n:'',w:2.4}],pts:[{x:g*100,y:Math.max(51,ef(g,b,h)),n:ef(g,b,h).toFixed(0)+'%',dy:-12}]});
 const d=ef(g,camB(g,h),h)-ef(g,b,h);$('k-r').innerHTML=[['協調の目標',(camB(g,h)*100).toFixed(0)+'%'],['いまの羽根',(b*100).toFixed(0)+'%'],['協調からのずれによる効率低下',d<.3?'ほぼなし':d>40?'40%以上':d.toFixed(0)+'%']].map(([a,c])=>`<div>${a}<b>${c}</b></div>`).join('')}
addEventListener('resize',plots);document.fonts?.ready.then(plots);
function build(){
 try{R=GLV(T)}catch{$('k-no').hidden=false;return}
 box.prepend(R.domElement);R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,90),ctl=new T.OrbitControls(cam,R.domElement);ctl.enableDamping=true;
 const hm=new T.HemisphereLight(0xe8fbff,0x5d7476,1.1);scene.add(hm);const a=new T.DirectionalLight(0xfff3e2,2);a.position.set(-5,9,8);scene.add(a);const b=new T.DirectionalLight(0x9fe4ee,1);b.position.set(6,4,-8);scene.add(b);REAL.scene(T,scene,hm,a,b);
 const lin=h=>new T.Color(h).convertSRGBToLinear(),mt=REAL.auto(T);
 const rm=(n,x={})=>{const[c,m,r,q]=REAL.P[n];return REAL.mat(new T.MeshStandardMaterial({color:lin(c),metalness:m,roughness:r,side:T.DoubleSide,...x}),q)},zn=rm('zinc');
 const stn=()=>REAL.mat(new T.MeshStandardMaterial({color:lin(0xd3d8da),metalness:.95,roughness:.23,side:T.DoubleSide}),'metal');
 const C={shaft:rm('shaft'),hub:rm('cast'),cut:rm('cut'),cut2:rm('cuty'),head:rm('paint'),pin:rm('steel'),pout:rm('shaft'),pis:rm('steel'),ch:rm('base'),link:rm('zinc'),blade:stn(),bush:rm('bronze'),oilR:mt(0xc8452e,.1,.6,{transparent:true,opacity:.5,depthWrite:false}),oilB:mt(0x3f7fc0,.1,.6,{transparent:true,opacity:.42,depthWrite:false}),box:mt(0x4d7a62,.3,.42),spl:rm('steel'),ptr:mt(0xd9542f,.25,.4),act:mt(0xc79a2c,.3,.42),gv:stn(),gr:mt(0xb8862b,.3,.42),plt:mt(0xe7ebe6,.1,.5)};
 const mesh=(g,m,p=scene,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o},H=Math.PI/2,bx=(w,h,d,m,p,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),m,p,x,y,z),cy=(r,l,m,p,x,y,z,ax='y',r2=r,s=32)=>{const o=mesh(new T.CylinderGeometry(r2,r,l,s),m,p,x,y,z);if(ax==='x')o.rotation.z=H;if(ax==='z')o.rotation.x=H;return o};
 // 手前(+z)側の130°を切り欠いた回転体。φ=0が+z
 function lat(prof,m,p=scene,full,cap){const v=prof.map(q=>new T.Vector2(...q)),cl=[...v,v[0]],s=48*RAD,l=230*RAD;if(full)return mesh(new T.LatheGeometry(cl,56),m,p);const g=new T.Group();p.add(g);mesh(new T.LatheGeometry(cl,60,s,l),m,g);for(const e of[s,s+l])mesh(new T.ShapeGeometry(new T.Shape(v)),cap||C.cut,g).rotation.y=e-H;return g}
 const re=(r1,r2,y1,y2)=>[[r1,y1],[r2,y1],[r2,y2],[r1,y2]];
 // 主軸、ハブ(サーボのシリンダを兼ねる)
 // 主軸は鍛鋼の削り出し。つばの付け根に丸みを付け、ボルトでハブに締める
 lat([[.36,2.35],[.84,2.35],[.84,2.53],[.82,2.55],[.64,2.55],[.57,2.6],[.53,2.7],[.52,2.84],[.52,3.32],[.56,3.34],[.56,4.76],[.52,4.78],[.52,5.14],[.5,5.2],[.36,5.2]],C.shaft);
 const bol=(R1,y,n,s,h,m=zn)=>{const L=range(0,n-1,n-1,i=>(i+.5)*360/n).filter(a=>a>51&&a<275),o=new T.InstancedMesh(new T.CylinderGeometry(s,s,h,6),m,L.length),q=new T.Matrix4();L.forEach((a,i)=>o.setMatrixAt(i,q.makeTranslation(R1*Math.sin(a*RAD),y,R1*Math.cos(a*RAD))));o.frustumCulled=false;scene.add(o)};lat([[.34,2.1],[.66,2.1],[.66,.9],[.2,.9],[.2,.84],[.95,.72],[1.02,.36],[1.02,.3],[.86,.25],[.86,-.5],[.5,-1.25],[0,-1.4],[0,-1.55],[.6,-1.4],[1.04,-.4],[1.16,0],[1.1,.5],[.88,.95],[.84,2.35],[.34,2.35]],C.hub);
 lat(re(3.02,3.2,-1.1,1.1),C.head);
 // 圧油導入装置(静止)。下の室=戻り側(外管)、上の室=送り側(内管)
 lat([[.3,5.38],[.95,5.38],[.95,7.3],[.2,7.3],[.2,7.15],[.75,7.15],[.75,6.5],[.2,6.5],[.2,6.3],[.75,6.3],[.75,5.6],[.3,5.6]],C.head);
 // 箱のふた、つばとボルト、配管のフランジ
 lat([[.75,7.28],[1.03,7.28],[1.03,7.36],[.24,7.36],[.24,7.3],[.75,7.3]],C.head);lat(re(.95,1.05,5.38,5.46),C.head);lat(re(.95,1.0,6.36,6.44),C.head);bol(.99,7.385,18,.022,.05);bol(1.0,5.48,18,.02,.04);
 for(const y of[6.82,5.95])for(const[x,w]of[[1.02,.05],[1.62,.045],[1.69,.045],[2.37,.05]])cy(.2,w,x>1.5&&x<2?zn:C.head,scene,x,y,0,'x');
 for(const[r,y]of[[.3,5.49],[.2,6.4],[.2,7.22]])lat(re(r-.02,r+.1,y-.07,y+.07),C.bush);
 const oA=lat(re(.17,.74,6.51,7.14),C.oilR,scene,false,C.oilR),oB=lat(re(.3,.74,5.61,6.29),C.oilB,scene,false,C.oilB);
 cy(.12,1.5,C.head,scene,1.65,6.82,0,'x');cy(.12,1.5,C.head,scene,1.65,5.95,0,'x');
 // 回転し、ピストンと一緒に上下する部分
 const mv=new T.Group();scene.add(mv);const tube=(r1,r2,y1,y2,m)=>lat(re(r1,r2,y1,y2),m,mv,false,C.cut2);tube(.24,.28,1.66,5.95,C.pout);tube(.11,.15,1.4,7.35,C.pin);
 const ro=new T.Group();mv.add(ro);for(let i=0;i<4;i++){const q=i*H;for(const[r,y]of[[.275,5.85],[.275,1.8]])cy(.045,.03,C.cut,ro,r*Math.cos(q),y,r*Math.sin(q),Math.abs(Math.cos(q))>.5?'x':'z');cy(.04,.03,C.cut,ro,.145*Math.cos(q),6.8,.145*Math.sin(q),Math.abs(Math.cos(q))>.5?'x':'z')}
 lat(re(.15,.655,1.42,1.58),C.pis,mv,false,C.cut2);lat(re(.11,.19,.34,1.42),C.pis,mv,false,C.cut2);bx(.5,.05,.05,C.ptr,mv,.3,7.82,0);const sc=bx(.05,.95,.16,C.plt,scene,.62,7.85,0);for(let i=0;i<=4;i++)bx(.12,.02,.17,C.hub,scene,.62,7.6+i*.125,0);bx(.12,.35,.12,C.head,scene,.62,7.42,0);
 for(const y of[1.45,1.5,1.55])lat(re(.648,.66,y-.012,y+.012),C.bush,mv);for(let i=0;i<5;i++){const g=new T.Group();g.rotation.y=(i*72+36)*RAD;ro.add(g);for(const x of[-.075,.075])bx(.035,.2,.16,C.ch,g,x,.4,.6);cy(.05,.22,C.bush,g,0,.4,.6,'x');cy(.03,.3,C.shaft,g,0,.4,.6,'x')}
 const cf=lat(re(.19,.6,.34,.46),C.ch,mv,false,C.cut2);
 // 油室(上・下)
 const uO=lat(re(.28,.65,0,1),C.oilB,scene,false,C.oilB),lO=lat(re(.19,.65,0,1),C.oilR,scene,false,C.oilR);
 // 羽根5枚
 const rot=new T.Group();scene.add(rot);const BL=[];// 根元は厚く(取付け部で丸みを付けて太くする)、先端へ向かって薄くなる翼形
 const bg=REAL.foil(T,(u,v)=>{const w=1-v,r=1.12+u*1.82,ch=(1.15+1.15*u)*(1-.12*u*u),x=(w-.5)*ch,tw=.62-.3*u,cb=.1*(1-(2*w-1)**2),c=Math.cos(tw),n=Math.sin(tw);return[[x*c*.98,cb+x*n,Math.sqrt(Math.max(.2,r*r-(x*c)**2*.75))],[-n,c,0],(.2-.135*u)*(1+.45*Math.exp(-u/.07))]},16,24);
 for(let i=0;i<5;i++){const arm=new T.Group();arm.rotation.y=i*72*RAD+36*RAD;rot.add(arm);const bl=new T.Group();arm.add(bl);mesh(bg,C.blade,bl);cy(.3,.14,C.blade,bl,0,0,1.1,'z');cy(.13,.75,C.shaft,bl,0,0,.72,'z');cy(.2,.1,C.bush,arm,0,0,.8,'z');mesh(new T.TorusGeometry(.31,.022,8,36),C.bush,arm,0,0,1.06);const lv=new T.Group();lv.position.z=.46;bl.add(lv);bx(.46,.13,.12,C.link,lv,.19,0,0);cy(.17,.13,C.link,lv,0,0,0,'z');cy(.09,.13,C.link,lv,.36,0,0,'z');cy(.06,.22,C.shaft,lv,.36,0,0,'z');const lk=bx(.08,1,.06,C.link,arm,0,0,.54);cy(.05,.3,C.shaft,arm,0,0,.54,'z');BL.push({bl,lk,arm})}
 // 油の粒: 送り経路Aと戻り経路B
 const cv=document.createElement('canvas');cv.width=cv.height=32;{const x=cv.getContext('2d');x.fillStyle='#fff';x.arc(16,16,15,0,7);x.fill()}const tex0=new T.CanvasTexture(cv);
 const N=520,mk=()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));const o=new T.Points(g,new T.PointsMaterial({size:.085,map:tex0,alphaTest:.4,transparent:true,depthWrite:false,toneMapped:false}));o.frustumCulled=false;scene.add(o);return o},PA=mk(),PB=mk(),rnd=range(1,N,N-1,()=>({a:Math.random()*6.28,r:Math.sqrt(Math.random()),k:Math.random()}));let off=0;
 // 区間 [始点y,終点y,内半径,外半径,長さの比, 横管か]
 const path=(seg,u)=>{let s=u;for(const g of seg){if(s<=g.l)return[g,s/g.l];s-=g.l}const g=seg[seg.length-1];return[g,1]};
 function dots(o,seg,u0,col,ra=0){const p=o.geometry.attributes.position.array;for(let i=0;i<N;i++){const w=rnd[i],[g,k]=path(seg,((w.k+u0)%1+1)%1);let x,y,z;if(g.h){x=2.4-k*(2.4-.7);y=g.y+.09*w.r*Math.cos(w.a);z=.09*w.r*Math.sin(w.a)}else{const r=Math.sqrt(g.r1*g.r1+(g.r2*g.r2-g.r1*g.r1)*w.r*w.r);x=r*Math.cos(w.a-ra);z=r*Math.sin(w.a-ra);y=g.a+(g.b-g.a)*k}p[i*3]=x;p[i*3+1]=y;p[i*3+2]=z}o.geometry.attributes.position.needsUpdate=true;o.material.color.copy(col)}
 C.dot=null;const {dot,...CC}=C;const KM=KP3({T,scene,mt,rm,mesh,bx,cy,re,H,lin,grp:(p=scene,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g},lat:(q,m,p=scene,cp,s0=0,sl=360)=>lat(q,m,p,sl>=360,cp)},{...CC,dot:tex0});delete C.dot;let gvn=.4;
 const RC=lin(0xff7a5f),BC=lin(0x7cc4ff),AC=lin(0xe0b45a),blk=new T.Color(0),glow=lin(0xff4a20),HOT={cam:['act','gr'],vlv:['spl','box'],head:['head','bush'],pipe:['pin','pout'],pis:['pis'],link:['ch','link','blade'],fb:['ptr','pin']};
 const LB=[['ガイドベーン',()=>[-2.72,1.7,.2],[0],()=>(gvn*100).toFixed(0)+'%'],['ガイドリング',()=>[-2.1,2.9,.2],[0]],['復元レバー',()=>[1.7,8.0+(blade-.5)*.25,-.2],[1]],['カムからの指令',()=>[3.95,7.0,.17],[1]],['圧油導入装置(静止)',()=>[.95,6.3,0],[0]],['配圧弁',()=>[2.75,6.6,.35],[0,1],()=>dr>.1?'開く側':dr<-.1?'閉じる側':'中立'],['送り油室 → 内管',()=>[.45,6.8,.3],[1],()=>dr>.1?'圧油':dr<-.1?'戻り油':'保持'],['戻り油室 ← 外管',()=>[.5,5.9,.3],[1],()=>dr>.1?'戻り油':dr<-.1?'圧油':'保持'],['浮動ブッシュ',()=>[.28,6.4,.12],[1]],['角度の指針',()=>[.5,7.35+.47+(blade-.5)*.5,0],[0,1],()=>(blade*100).toFixed(0)+'%'],['内管の中',()=>[0,4.3,.1],[2],()=>dr>.1?'圧油が下る':dr<-.1?'戻り油が上る':'保持'],['外管とのすき間',()=>[-.2,3.8,.08],[2],()=>dr>.1?'戻り油が上る':dr<-.1?'圧油が下る':'保持'],['中空の主軸',()=>[.45,4.8,-.1],[0,2]],['発電機',()=>[2.2,4.3,0],[0]],['サーボモータのピストン',()=>[-.45,1.5+(blade-.5)*.5,.2],[0,3],()=>dr>.1?'上昇':dr<-.1?'下降':'保持'],['上の室',()=>[.5,1.95,.1],[3],()=>dr>.1?'油を押し出す':dr<-.1?'圧油が入る':''],['下の室',()=>[.5,1.08,.1],[3],()=>dr>.1?'圧油が入る':dr<-.1?'油を押し出す':''],['クロスヘッド',()=>[.45,.4+(blade-.5)*.5,.3],[3,4]],['リンクとレバー',()=>[-.3,.2,.5],[4]],['羽根の軸',()=>[0,0,.8],[4]],['ランナベーン',()=>[-1.6,.1,1.3],[0,4],()=>(blade*100).toFixed(0)+'%'],['ディスチャージリング',()=>[3.05,-.6,0],[0]]];
 const tgE=LB.map(()=>{const e=document.createElement('div');e.className='tag';box.append(e);return e}),v3=new T.Vector3();
 function labels(){const w=box.clientWidth,h=box.clientHeight,A=[[],[]];LB.forEach(([n,pos,vs,val],i)=>{const e=tgE[i];e.hidden=!vs.includes(view);if(e.hidden)return;const x=val?val():'',s=n+(x?`<b>${x}</b>`:'');if(e._s!==s)e.innerHTML=e._s=s;v3.set(...pos()).project(cam);const o={e,x:(v3.x+1)*w/2,y:(1-v3.y)*h/2};A[o.x<w/2?0:1].push(o)});let s='';A.forEach((L,sd)=>{L.sort((p,q)=>p.y-q.y);let y=10,rest=L.reduce((p,o)=>p+o.e.offsetHeight+7,0);for(const o of L){const hh=o.e.offsetHeight+7,ty=Math.max(y,Math.min(o.y-14,h-rest-4)),x=sd?w-o.e.offsetWidth-8:8;rest-=hh;y=ty+hh;o.e.style.cssText=`left:0;top:0;transform:translate(${x}px,${ty}px)`;s+=`<path d="M${sd?x:x+o.e.offsetWidth} ${ty+14}L${o.x} ${o.y}" stroke="#f2f8f7" stroke-width="1.3"/><circle cx="${o.x}" cy="${o.y}" r="3.5" fill="#ff7a5f" stroke="#fff"/>`}});$('k-ln').innerHTML=s}
 const goal={p:new T.Vector3(),t:new T.Vector3(),on:0};let clk=0;
 function pose(dt){clk+=dt;const p0=blade;
  if(play){tm+=dt;if(st===0&&tm>2)tg=.2;if(st>=1&&tm<.1)tg=blade>.55?.12:.9;if(tm>(st===0?3.2:4.6)){if(st<STEP.length-1)setStep(st+1);else{play=false;setStep(st,false)}}}
  else if(!hand&&Math.abs(blade-tg)<.01&&dt){tm+=dt;if(tm>1){tm=0;tg=tg>.5?.12:.9}}
  if(still&&!dt)blade=tg;else if(dt){const ac=clamp((tg-blade)*2.6,-.22,.22);vel+=(ac-vel)*(1-Math.exp(-dt*11));blade=clamp(blade+vel*dt,0,1)}
  const v=dt?(blade-p0)/dt:0;dr+=(clamp(v/.1,-1,1)-dr)*(dt?1-Math.exp(-dt*8):1);const y=(blade-.5)*.5;mv.position.y=y;
  const py=1.42+y;lO.position.y=.91;lO.scale.y=Math.max(.02,py-.91);uO.position.y=py+.16;uO.scale.y=Math.max(.02,2.09-py-.16);
  const ca=dr>.06?RC:dr<-.06?BC:AC,cb=dr>.06?BC:dr<-.06?RC:AC;for(const o of[lO,oA])for(const c of o.children)c.material=dr<-.06?C.oilB:C.oilR;for(const o of[uO,oB])for(const c of o.children)c.material=dr<-.06?C.oilR:C.oilB;
  const al=Math.asin(clamp(y/.36,-1,1));if(spin&&!still)rot.rotation.y=ro.rotation.y=rot.rotation.y+dt*.9;{const g=hand?$('k-g').value/100:clamp(tg/1.18+.18,.2,1);gvn=still||!dt?g:gvn+clamp(g-gvn,-dt*.3,dt*.3);KM.up(y,dr,gvn,dt,rot.rotation.y)}
  for(const{bl,lk}of BL){bl.rotation.z=al*.62+.12;const lx=.36*Math.cos(al*.62+.12),ly=.36*Math.sin(al*.62+.12),cx=.4+y;lk.position.set(lx,(ly+cx)/2,.54);lk.scale.y=Math.max(.1,cx-ly)}
  off+=v*dt*1.1;const L=[{h:1,y:6.82,l:.13},{a:6.82+y*0,b:6.8,r1:.16,r2:.6,l:.07},{a:6.8,b:1.4+y,r1:0,r2:.1,l:.62},{a:1.3+y,b:.94,r1:.2,r2:.63,l:.18}],Bk=[{h:1,y:5.95,l:.13},{a:6.1,b:5.8,r1:.3,r2:.7,l:.09},{a:5.8,b:1.8+y,r1:.16,r2:.235,l:.6},{a:1.62+y,b:2.06,r1:.29,r2:.63,l:.18}];dots(PA,L,off,ca,rot.rotation.y);dots(PB,Bk,-off,cb,rot.rotation.y);
  const pu=still?.5:.5+.5*Math.sin(clk*6),hot=new Set((play||!hand?HOT[STEP[st][2]]:[]).map(k=>C[k]));for(const k in C){const m=C[k],h=hot.has(m);m.emissive.copy(h?glow:blk);m.emissiveIntensity=h?.1+.45*pu:0}
  if(hand===false||play){$('k-g2').value=gvn*100;$('k-g2-v').textContent=(gvn*100).toFixed(0)+'%';$('k-b').value=blade*100;$('k-b-v').textContent=(blade*100).toFixed(0)+'%'}}
 aim=()=>{const[,y,d,p]=VW[view],k=Math.max(1,(view?1.15:.9)/cam.aspect);goal.t.set(view===1?1.55:view?0:.45,y,0);goal.p.set(...p).normalize().multiplyScalar(d*k).add(goal.t);goal.on=1;Z.moved=false;Z.base(goal.p.distanceTo(goal.t));Z.fit();if(still){cam.position.copy(goal.p);ctl.target.copy(goal.t);goal.on=0;pose(0);ctl.update();R.render(scene,cam);labels()}};
 ctl.addEventListener('start',()=>goal.on=0);const Z=zoom3d(box,cam,ctl,()=>aim());WTR.btn(box);const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w){R.setSize(2,2,false);return}R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(Z.moved){R.render(scene,cam);return}aim()};new ResizeObserver(size).observe(box);cam.position.set(-5,6,15);size();let last=0;
 const loop=t=>{if(cur!=='kaplan'){last=0;return}requestAnimationFrame(loop);const dt=last?Math.min(.05,(t-last)/1000):0;last=t;const bb=box.getBoundingClientRect();if(bb.bottom<0||bb.top>innerHeight)return;if(!dt)return;if(!still)pose(dt);if(goal.on){const k=1-Math.exp(-dt*4);cam.position.lerp(goal.p,k);ctl.target.lerp(goal.t,k);if(cam.position.distanceTo(goal.p)<.01)goal.on=0}ctl.update();R.render(scene,cam);labels();SND.set(still?{}:{oil:Math.abs(dr)*1.2,speed:spin?.6:0,flow:.25})};
 run=()=>requestAnimationFrame(loop);window.__k={go(v,s,b,t){view=v;press();if(s!==undefined){setStep(s,false);view=v}blade=b??blade;tg=t??blade;vel=0;pose(.016);aim();cam.position.copy(goal.p);ctl.target.copy(goal.t);goal.on=0;ctl.update();R.render(scene,cam);labels()},to(t){tg=t;hand=false;tm=-99},cam:(g,h)=>{$('k-g').value=g;$('k-h').value=h;ctlv()}}}
setStep(0,false);ctlv();hand=false;tg=.2;
onShow.kaplan=()=>{if(!T)$('k-no').hidden=false;else{if(!made){made=true;build()}run()}plots()}}
