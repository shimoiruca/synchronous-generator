// ランナページ: 比速度とランナ形状。主要寸法は de Siervo・de Leva の統計式の傾向に合わせる
{const A=160,ku=n=>.31+.0025*n,D1=n=>.4+94.5/n,lim=H=>23000/(H+30)+40,ETA=.92;let k=null,same=0,solid=false,S1=null,trio=[],rot=0;
// D3(出口径)を1とした寸法
const dim=n=>{const c=D1(n),b=Math.max(c,.5*(c+.95)+.5*Math.hypot(c-.95,.12)),b0=.1+clamp((n-60)/240,0,1.25)*.25,dep=.3+.06*clamp((n-60)/240,0,1.2);return{rc:c/2,rb:b/2,b0,dep,t:clamp((b/2-.5)/.25,0,1)}};
const bz=(p,u)=>p[0].map((_,i)=>(1-u)**2*p[0][i]+2*u*(1-u)*p[1][i]+u*u*p[2][i]);
const curves=n=>{const d=dim(n),lo=d.t,cr=[[d.rc,0],[d.rc*(.22+.1*lo),-.02-.1*(1-lo)],[.05,-(d.b0+d.dep*.85)]],bd=[[d.rb,-d.b0],[lerp(.47,.52,lo),-d.b0-lerp(.16,.03,lo)],[.5,-(d.b0+d.dep)]];return{d,cr:u=>bz(cr,u),bd:u=>bz(bd,u)}};
function lerp(a,b,t){return a+(b-a)*t}
// 運転条件。nは比速度から決まる
const op=(ns,H,P)=>{const n=ns*H**1.25/Math.sqrt(P*1e3),d3=84.5*ku(ns)*Math.sqrt(H)/n,Q=P*1e3/(9.8*H*ETA),c0=Math.sqrt(19.6*H),d=dim(ns),rm=(d.rc+d.rb)*d3,u=Math.PI*rm*n/60,cu=ETA*9.8*H/u,cm=Q/(Math.PI*rm*d.b0*d3);return{n,d3,d1:D1(ns)*d3,Q,c0,u:u/c0,cu:cu/c0,cm:cm/c0,uu:u,lim:lim(H)}};
const V=()=>({ns:+$('fr-n').value,H:+$('fr-h').value,P:+$('fr-p').value});
const VW=[['3つを縦に並べる',[0,.2,0],7.9,[-.05,.27,1],.8],['1つを詳しく',[0,-.35,0],4.6,[-.35,.4,1]],['横から見る',[0,-.35,0],4.5,[0,.02,1]],['下から見る',[0,-.35,0],4.6,[-.2,-.95,.75]]];
const TR=[[80,'低比速度'],[180,'中比速度'],[300,'高比速度']];
let SY=[];
// 縦に積む高さ。上から低・中・高比速度。全体の中心を0にする
const stack=()=>{const h=TR.map(([n])=>{const d=dim(n),c=same?S3(n)*.8:1;return[.36*c,(d.b0+d.dep+.24)*c]}),g=.16,t=h.reduce((a,b)=>a+b[0]+b[1],2*g);let y=t/2;SY=h.map(([a,b])=>{y-=a;const r=y;y-=b+g;return r})};

function build(){const n1=()=>V().ns,d=()=>dim(n1()),on=[1,2,3];
 const LB=[...TR.map(([n,t],i)=>[`${t}(ns ${n})`,()=>{const c=same?S3(n)*.8:1,d=dim(n);return[(Math.max(d.rc,d.rb)+.2)*c,(SY[i]||0)-d.b0*c/2,0]},[0],()=>same?`出口径 ${(S3(n)/S3(180)*100).toFixed(0)}%`:n===80?'高落差':n===180?'中落差':'低落差']),['クラウン',()=>[d().rc*.55,.02,.1],on],['バンド',()=>{const p=curves(n1()).bd(.5);return[-p[0],p[1],.05]},on],['羽根の入口(外周)',()=>[-(d().rc+d().rb)/2,-d().b0/2,0],on,()=>'入口径 '+(D1(n1())*100).toFixed(0)+'%'],['ガイドベーンの高さ',()=>[(d().rb+.12),-d().b0/2,0],on,()=>'出口径の約'+(d().b0*100).toFixed(0)+'%',1],['羽根の出口',()=>[.3,-(d().b0+d().dep*.92),.1],on,()=>'出口径 100%'],['主軸',()=>[.1,.45,0],[1,2],null,1],['吸出し管へ',()=>[0,-(d().b0+d().dep+.35),0],[1,2],null,1]];
 k=K3('fr','runner',VW,LB);if(!k)return;const{T,mt,tr,mesh,grp,lat,cy}=k,C={cr:mt(0xcfd8d8,.5,.35),bl:mt(0xd6cdbd,.92,.27),bs:mt(0x9fb4b8,.5,.4),bt:tr(0xbfe0e2,.2),gv:tr(0x8fd0d8,.4),sh:mt(0xb9c5c6,.5,.35),dt:tr(0x9fc4c8,.13),rg:tr(0x8fb4b8,.18)};
 function make(ns,x,tri){const g=grp(k.scene,x),r=grp(g),st=grp(g),q=curves(ns),{d}=q,nb=Math.round(lerp(17,13,clamp((ns-60)/240,0,1))),W=lerp(1.2,.8,clamp((ns-60)/240,0,1));
  const cp=range(0,1,24,u=>q.cr(u)),bp=range(0,1,20,u=>q.bd(u));lat([...cp,[0,cp[24][1]],[0,.07],[d.rc,.07]],C.cr,r);const bn=lat([...bp,...[...bp].reverse().map(([a,y])=>[a+.035,y-.012])],C.bs,r);bn.userData.band=1;
  // 羽根: クラウンからバンドまでを結ぶ曲面。出口へ向かって回転と逆向きに寝かせる
  const nu=18,nv=10,v=[],ix=[];for(const sd of[-1,1]){const b=v.length/3;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu,w=j/nv,A1=q.cr(u*.8),B=q.bd(u*.97),R=lerp(A1[0],B[0],w),y=lerp(A1[1],B[1],w),th=-W*Math.pow(u,1.7)*(1+.15*(w-.5))+sd*.011*Math.sin(Math.PI*Math.min(1,u*1.2+.12))/Math.max(.15,R)*.9;v.push(R*Math.cos(th),y,-R*Math.sin(th))}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=b+i*(nv+1)+j,c=a+nv+1;ix.push(a,c,a+1,c,c+1,a+1)}}
  const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(v,3));bg.setIndex(ix);bg.computeVertexNormals();for(let i=0;i<nb;i++)mesh(bg,C.bl,r).rotation.y=i*2*Math.PI/nb;
  cy(.1,tri?.3:.5,C.sh,r,0,tri?.2:.3,0);const rg=Math.max(d.rc,d.rb)+.14,s=new T.Shape();s.moveTo(-.1,0);s.quadraticCurveTo(0,.03,.1,0);s.quadraticCurveTo(0,-.018,-.1,0);const gg=new T.ExtrudeGeometry(s,{depth:d.b0,bevelEnabled:false});gg.rotateX(-k.H);for(let i=0;i<20;i++){const f=i*18*RAD,o=mesh(gg,C.gv,st,rg*Math.cos(f),-d.b0,-rg*Math.sin(f));o.rotation.y=f+k.H+28*RAD}
  lat([[rg-.08,.0],[rg+.16,0],[rg+.16,.025],[rg-.08,.025]],C.rg,st);lat([[d.rb+.05,-d.b0-.025],[rg+.16,-d.b0-.025],[rg+.16,-d.b0],[d.rb+.05,-d.b0]],C.rg,st);const y0=-(d.b0+d.dep);if(!tri)lat([[.54,y0-.01],[.6,y0-.55],[.61,y0-.55],[.55,y0-.01]],C.dt,st);
  const N=tri?260:520;return{g,r,st,q,ns,rg,bn,N,P:range(1,N,N-1,()=>({s:Math.random()*2.1-.5,v:Math.random(),a:Math.random()*6.28})),cu:op(ns,100,20)}}
 const S3=n=>ku(n)/n/(ku(180)/180);window.__S3=S3;trio=TR.map(([n],i)=>make(n,0,1));
 const pt=k.wpts(1400,.046),c1=k.lin(0x4aa3e0),c2=k.lin(0xffe14d),cc=new T.Color();let ns0=0;
 const free=o=>{o.g.traverse(m=>m.geometry?.dispose());k.scene.remove(o.g)};
 const step=dt=>{stack();const ns=n1(),single=k.view>0;if(ns!==ns0){if(S1)free(S1);S1=make(ns,0);ns0=ns}S1.g.visible=single;trio.forEach(o=>o.g.visible=!single);let j=0;
  for(const o of single?[S1]:trio){const sc=!single&&same?S3(o.ns)*.8:1;o.g.scale.setScalar(sc);const oy=single?0:SY[trio.indexOf(o)];o.g.position.y=oy;o.bn.material=solid?C.bs:C.bt;const w=.55+o.ns/230,{d}=o.q;o.r.rotation.y+=dt*w;
   for(const p of o.P){p.s+=dt*.42;if(p.s>(single?1.6:1.25)){p.s=-.5;p.v=Math.random();p.a=Math.random()*6.28}let R,y,cu,sp;const rin=lerp(d.rc,d.rb,p.v),yin=-d.b0*p.v;if(p.s<0){R=lerp(rin,o.rg+.3,-p.s*2);y=yin;cu=o.cu.cu*rin/R;sp=.35+.5*(1+p.s)}else if(p.s<1){const a=o.q.cr(p.s*.8),b=o.q.bd(p.s*.97);R=lerp(a[0],b[0],p.v);y=lerp(a[1],b[1],p.v);cu=o.cu.cu*(1-p.s);sp=.9-.5*p.s}else{const a=o.q.cr(.8),b=o.q.bd(.97);R=lerp(a[0],b[0],p.v)*(1+.12*(p.s-1));y=lerp(a[1],b[1],p.v)-(p.s-1)*.75;cu=0;sp=.35}
    p.a+=dt*cu*2.2/Math.max(.12,R);cc.copy(c1).lerp(c2,clamp(sp,0,1));pt.put(j++,sc*R*Math.cos(p.a),oy+sc*y,-sc*R*Math.sin(p.a),cc)}}
  while(j<1400)pt.put(j++,0,-99,0,c1);pt.up()};
 k.start(step);window.__fr={k,go(v,n,s){if(n)$('fr-n').value=n;same=s||0;$('fr-sz').setAttribute('aria-pressed',!!same);k.view=v;ui();k.aim();k.snap()},ns(n){$('fr-n').value=n;ui()}}}
// ---- 図と数値 ----
function S3(n){return ku(n)/n/(ku(180)/180)}
// 下に固定する操作欄。元の操作欄が画面から外れている間だけ出し、値は元の操作欄と共有する
const FB=[['fb-n','fr-n',''],['fb-h','fr-h',' m'],['fb-q','fr-p',' MW']];
function bar(ns,H,P,o){FB.forEach(([b,a,u])=>{$(b).value=$(a).value;$(b+'-v').textContent=$(a).value+u});const ng=ns>o.lim;$('fb-r').innerHTML=`<span>回転速度 <b>${o.n.toFixed(0)} min⁻¹</b></span><span>入口径 <b>${o.d1.toFixed(2)} m</b></span><span>出口径 <b>${o.d3.toFixed(2)} m</b></span><span class="${ng?'ng':''}">限界 <b>${o.lim.toFixed(0)}</b>${ng?' を超えています':' の内側'}</span>`}
function place(){$('fb').hidden=true}
FB.forEach(([b,a])=>$(b).oninput=()=>{$(a).value=$(b).value;$(a).dispatchEvent(new Event('input'))});$('fb-p').onclick=e=>{const n=e.target.dataset.n;if(n)$('fr-pre').querySelector(`[data-n="${n}"]`).click()};
$('fb-x').onclick=()=>{const m=$('fb').classList.toggle('min');$('fb-x').textContent=m?'操作欄を開く':'たたむ';$('fb-x').setAttribute('aria-expanded',!m)};addEventListener('scroll',place,{passive:true});addEventListener('resize',place);
function ui(){const{ns,H,P}=V(),o=op(ns,H,P);bar(ns,H,P,o);$('fr-n-v').textContent=ns;$('fr-h-v').textContent=H+' m';$('fr-p-v').textContent=P+' MW';
 const t=ns<120?'低比速度':ns<230?'中比速度':'高比速度';$('fr-say').innerHTML=`<b>${t}のランナ(ns ${ns})</b>`+(ns<120?'入口の直径が出口より大きく、平たい形です。水は外周から中心へ、ほぼ半径方向に流れます。流路が細長いので、高い圧力の少ない水に向きます。':ns<230?'入口と出口の直径が近く、高さもあります。水は半径方向から入り、羽根の中で向きを変えて軸方向へ出ます。':'入口の直径が出口より小さく、背の高い形です。羽根の入口が斜めになり、流れは軸方向に近づきます。多くの水を短い流路で通します。');
 $('fr-r').innerHTML=[['回転速度',o.n.toFixed(0)+' min⁻¹'],['出口径',o.d3.toFixed(2)+' m'],['入口径',o.d1.toFixed(2)+' m'],['流量',o.Q.toFixed(1)+' m³/s'],['この落差での比速度の限界',o.lim.toFixed(0)]].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');
 $('fr-w').textContent=ns>o.lim?`比速度 ${ns} は、落差 ${H} m での限界 ${o.lim.toFixed(0)} を超えています。流速が高くなりすぎ、キャビテーションが起きやすい選び方です。`:`限界 ${o.lim.toFixed(0)} の内側です。限界に近いほど、小さく速い水車になり、発電機も小さくできます。`;
 document.querySelectorAll('[data-p=runner] table tr').forEach(r=>{const c=ns<120?1:ns<230?2:3;[...r.children].forEach((e,i)=>e.classList.toggle('frn',i===c))});
 if(cur!=='runner')return;
 plot($('fr-lm'),{x:[30,500],y:[0,360],xt:[50,100,200,300,400,500],yt:[0,100,200,300],xl:'有効落差 H [m]',yl:'比速度 ns [m·kW]',h:300,fx:x=>'H '+x.toFixed(0)+' m',fill:[{d:[...range(30,500,80,x=>[x,Math.min(360,lim(x))]),[500,0],[30,0]],c:'--ok'}],s:[{d:range(30,500,80,x=>[x,lim(x)]),c:'--red',n:'限界',w:3}],pts:[{x:H,y:ns,n:'いま',a:H>380?'end':'start',dx:H>380?-10:10}]});
 const ef=(n,q)=>93.5-2.2*((n-180)/120)**2-(60+n*.45)*Math.abs(1-q)**(2.1-n/900);plot($('fr-ef'),{x:[30,110],y:[50,96],xt:[40,60,80,100],yt:[50,60,70,80,90],xl:'負荷(最高効率点を100%とする)',yl:'効率 [%](概念)',h:300,fx:x=>'負荷 '+x.toFixed(0)+'%',s:[[80,'--c1'],[180,'--c3'],[300,'--c2']].map(([n,c])=>({d:range(30,110,80,x=>[x,ef(n,x/100)]),c,n:'ns '+n})).concat([{d:range(30,110,80,x=>[x,ef(ns,x/100)]),c:'--red',n:'いま',w:3.4}])});
 // 子午面の断面
 const m=$('fr-me'),W=Math.max(300,m.clientWidth),h=300,sc=Math.min((W-60)/2.5,210),X=r=>W/2+r*sc,Y=y=>46-y*sc,path=(n,c,w,da)=>{const q=curves(n),L=f=>range(0,1,24,u=>f(u)),cr=L(q.cr),bd=L(q.bd),e=q.cr(.8),b=q.bd(.97);return[-1,1].map(s=>{const D=a=>'M'+a.map(p=>X(s*p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L');return`${w>2?`<path d="${D(range(0,1,20,u=>q.cr(u*.8)))}L${range(1,0,20,u=>q.bd(u*.97)).map(p=>X(s*p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L')}Z" fill="var(--c2)" opacity=".3"/>`:''}<path d="${D(cr)}" fill="none" stroke="var(${c})" stroke-width="${w}" ${da}/><path d="${D(bd)}" fill="none" stroke="var(${c})" stroke-width="${w}" ${da}/><path d="M${X(s*q.d.rc)} ${Y(0)}L${X(s*q.d.rb)} ${Y(-q.d.b0)}M${X(s*e[0])} ${Y(e[1])}L${X(s*b[0])} ${Y(b[1])}" stroke="var(${c})" stroke-width="${w}" ${da}/>`}).join('')},q=dim(ns),yb=-(q.b0+q.dep);m.setAttribute('viewBox',`0 0 ${W} ${h}`);m.style.height=h+'px';
 m.innerHTML=(ns!==180?path(180,'--sub',1.3,'stroke-dasharray="5 4" opacity=".7"'):'')+path(ns,'--c1',3.2,'')+`<path d="M${X(0)} 10V${Y(yb)+12}" stroke="var(--sub)" stroke-dasharray="10 4 2 4"/>`+arrow(X(q.rc+.34),Y(-q.b0/2),X(q.rb+.05),Y(-q.b0/2),'var(--c3)',4)+arrow(X(-q.rc-.34),Y(-q.b0/2),X(-q.rb-.05),Y(-q.b0/2),'var(--c3)',4)+arrow(X(.28),Y(yb+.02),X(.28),Y(yb-.22),'var(--c3)',4)+arrow(X(-.28),Y(yb+.02),X(-.28),Y(yb-.22),'var(--c3)',4)+`<path d="M${X(-q.rc)} 26H${X(q.rc)}M${X(-.5)} ${Y(yb)+34}H${X(.5)}" stroke="var(--ink)" /><text x="${X(0)}" y="20" text-anchor="middle" font-size="14" font-weight="700">入口径 ${(D1(ns)*100).toFixed(0)}%</text><text x="${X(0)}" y="${Y(yb)+52}" text-anchor="middle" font-size="14" font-weight="700">出口径 100%</text>`;
 // 入口の速度三角形
 const s=$('fr-tr'),k2=Math.min(230,(Math.max(300,s.clientWidth)-70)/1.02),y0=190,x0=24;s.setAttribute('viewBox',`0 0 ${Math.max(300,s.clientWidth)} 230`);s.style.height='230px';const ax=x0+o.cu*k2,ay=y0-o.cm*k2*1.6;s.innerHTML=arrow(x0,y0,x0+o.u*k2,y0,'var(--c3)',4)+arrow(x0,y0,ax,ay,'var(--c1)',4)+arrow(x0+o.u*k2,y0,ax,ay,'var(--c2)',4)+`<path d="M${ax} ${ay}V${y0}" stroke="var(--sub)" stroke-dasharray="4 4"/><text x="${x0+o.u*k2*.6}" y="${y0+22}" font-size="14" text-anchor="middle">周速度 u₁ = ${o.uu.toFixed(0)} m/s</text><text x="${x0}" y="${Math.min(ay-12,y0-50)}" font-size="14">絶対速度 c₁ = ${(Math.hypot(o.cu,o.cm)*o.c0).toFixed(0)} m/s</text><text x="${x0+o.u*k2+6}" y="${(ay+y0)/2}" font-size="14">w₁</text>`}
['fr-n','fr-h','fr-p'].forEach(i=>$(i).oninput=()=>{if(i==='fr-n'&&k&&k.view===0)k.set(1);ui();if(still)k?.snap()});$('fr-pre').onclick=e=>{const n=e.target.dataset.n;if(n){$('fr-n').value=n;$('fr-h').value=e.target.dataset.h;if(k&&k.view===0)k.set(1);ui();if(still)k?.snap()}};
$('fr-sz').onclick=()=>{same^=1;$('fr-sz').setAttribute('aria-pressed',!!same);if(k&&k.view){k.set(0)}else if(still)k?.snap()};$('fr-bn').onclick=()=>{solid=!solid;$('fr-bn').setAttribute('aria-pressed',!solid);if(still)k?.snap()};
let made=false;onShow.runner=()=>{if(!made){made=true;build()}k?.run();ui();place();requestAnimationFrame(place)};addEventListener('resize',ui);document.fonts?.ready.then(ui)}
