// 案内羽根のページ: ステーベーンとガイドベーンを3Dで組み、vaneui.js の流れの計算(2次元)を高さ方向にも並べて粒で流す
{let on3=true,k=null,ver=null,rebuild=()=>{};
const st=$('vf-st'),box=document.createElement('div');box.id='vz-st';box.className='exs';box.innerHTML='<svg id="vz-ln" aria-hidden="true"></svg><p id="vz-no" hidden style="padding:20px;color:#fff">このブラウザでは3D表示(WebGL)を使えません。「平面で計算を見る」を使ってください。</p>';st.append(box);
const sw=document.createElement('div');sw.className='qb vz-sw';sw.setAttribute('role','group');sw.setAttribute('aria-label','表示');sw.innerHTML='<button id="vz-3">3Dで見る</button><button id="vz-2">平面で計算を見る</button>';st.before(sw);
const vw=document.createElement('div');vw.id='vz-vw';vw.className='exv';vw.setAttribute('role','group');vw.setAttribute('aria-label','3Dの視点');$('vf-key').before(vw);
const lg=document.createElement('div');lg.className='vz-lg';lg.innerHTML='<span>水の速さ</span><span>遅い</span><i></i><span>速い</span>';vw.after(lg);
const tg=()=>{const a=$('tg-vf-st'),b=$('tg-vz-st');if(a)a.hidden=on3;if(b)b.hidden=!on3};addEventListener('load',tg);setTimeout(tg,0);
 const show=()=>{tg();box.hidden=!on3;$('vf-cv').style.visibility=on3?'hidden':'';for(const id of['vf-key','vf-md','vf-vw','vf-lamp'])$(id).hidden=on3;vw.hidden=lg.hidden=!on3;$('vz-3').setAttribute('aria-pressed',on3);$('vz-2').setAttribute('aria-pressed',!on3);if(on3){make();k?.run()}else window.__vf?.draw?.()};
$('vz-3').onclick=()=>{on3=true;show()};$('vz-2').onclick=()=>{on3=false;show()};
const ang=(x,y)=>Math.atan2(y,x);
function make(){if(k||!window.__vf?.S||box.clientWidth<50||box.clientHeight<50)return;
 const V=[['全体',[0,0,0],10.5,[-.25,.75,1],1.05],['上から',[0,0,0],9.6,[0,1,.05],1.02],['羽根の間',[2.1,0,-1.6],4.4,[.35,.5,1],1.1],['横から',[0,0,0],9,[-.15,.12,1],1.05]];
 const LB=[['ステーベーン(固定)',()=>pos('s'),[0,1,2,3],()=>''],['ガイドベーン(可動)',()=>pos('g'),[0,1,2,3],()=>'開度 '+Math.round(window.__vf.gv*100)+'%'],['ガイドベーンの軸',()=>pos('a'),[0,2,3],()=>''],['上のリング',()=>[-2.6,.62,1.9],[0,3],()=>''],['下のリング',()=>[-3.3,-.6,.8],[0,3],()=>''],['ランナ',()=>[0,.2,1.2],[0,1,3],()=>Math.round(window.__vf.n*250)+' min⁻¹'],['渦巻ケーシングから',()=>[3.9,0,1.6],[0,1],()=>''],['ランナへ',()=>[1.2,-.1,-1.2],[1,2],()=>'']];
 k=K3('vz','gate',V,LB);if(!k)return;const{T,mt,mesh,lat,grp,lin}=k;
 const HB=.42,ring=mt(0x3f5560,.4,.55),top=mt(0x7d97a0,.45,.45,{transparent:true,opacity:.12,depthWrite:false,side:T.DoubleSide}),sv=mt(0x9aa6a8,.55,.35),gv=mt(0xe2902f,.4,.4),sh=mt(0xcfd8d8,.65,.28),rn=mt(0xd6cdbd,.92,.27);
 lat([[1.75,-HB],[4.1,-HB],[4.1,-HB-.16],[1.75,-HB-.16]],ring,k.scene);lat([[1.75,HB],[4.1,HB],[4.1,HB+.16],[1.75,HB+.16]],top,k.scene,null,60,240);
 // ランナ(中心): クラウンとバンドと羽根の目安
 const R=grp(k.scene);lat([[0,HB+.05],[1.62,HB+.05],[1.62,HB-.08],[0,HB-.08]],rn,R);lat([[1.55,-HB+.05],[1.65,-HB+.05],[1.4,-HB-.9],[1.3,-HB-.9]],rn,R);for(let i=0;i<13;i++){const g=grp(R);g.rotation.y=i*Math.PI*2/13;const b=mesh(new T.BoxGeometry(.04,HB*2-.1,.5),rn,g);b.position.set(0,0,1.35);b.rotation.y=.9}
 lat([[0,HB+.05],[.3,HB+.05],[.3,2.2],[0,2.2]],sh,k.scene);
 const P=(x,y)=>[x,-y],X3=([x,y])=>new T.Vector2(x,y);
 let G=null,last={};
 const pos=t=>{const L=last[t];return L?[L[0],t==='a'?HB+.5:t==='s'?HB*.2:-HB*.2,L[1]]:[0,-99,0]};
 const ext=(xy,m,par)=>{const sh=new T.Shape(xy.map(X3));const g=new T.ExtrudeGeometry(sh,{depth:HB*2,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,-HB,0);return mesh(g,m,par)};
 rebuild=()=>{const S=window.__vf.S;if(!S)return;if(G){G.traverse(o=>o.geometry?.dispose());k.scene.remove(G)}G=grp(k.scene);const N=S.N,per=Math.PI*2/N;
  for(const b of S.B){let xy=b.k==='s'?b.p.map(([s,t])=>[Math.exp(s)*Math.cos(t),Math.exp(s)*Math.sin(t)]):b.xy;if(!xy)continue;const n=b.k==='s'?N:N;for(let i=0;i<n;i++){if(b.k==='g'&&S.o?.half&&false)continue;const a=i*per,c=Math.cos(a),s=Math.sin(a),q=xy.map(([x,y])=>[x*c-y*s,x*s+y*c]);const msh=ext(q,b.k==='s'?sv:gv,G);
    if(b.k==='g'){const cx=b.c[0]*c-b.c[1]*s,cy=b.c[0]*s+b.c[1]*c,ax=mesh(new T.CylinderGeometry(.05,.05,.62,12),sh,G);ax.position.set(cx,HB+.29,-cy);if(i===2)last.a=[cx,-cy]}
    if(i===2){const m=q[q.length>>1];last[b.k==='s'?'s':'g']=[m[0],-m[1]]}}}
  ver=S};
 // 粒: 外周から入れ、2次元の流れの場で進める。高さは保つ
 const NP=1800,pts=k.pts(NP,.16),PR=new Float32Array(NP*3),o=[0,0],c0=new T.Color(0x2f6bd8),c1=new T.Color(0x52e0c8),c2=new T.Color(0xfff25a),c3=new T.Color(0xff5a2a),cc=new T.Color();
 const seed=i=>{PR[i*3]=3.75+Math.random()*.04;PR[i*3+1]=Math.random()*Math.PI*2;PR[i*3+2]=(Math.random()*2-1)*HB*.85};for(let i=0;i<NP;i++){seed(i);PR[i*3]=1.78+Math.random()*1.97}
 const col=v=>{const t=Math.max(0,Math.min(1,v));return t<.33?cc.copy(c0).lerp(c1,t/.33):t<.66?cc.copy(c1).lerp(c2,(t-.33)/.33):cc.copy(c2).lerp(c3,(t-.66)/.34)};
 const upd=dt=>{const f=window.__vf;if(!f?.F)return;if(f.S!==ver)rebuild();f.spin();R.rotation.y-=dt*.6*f.n;const fq=f.qf,h=Math.min(dt,.05)*.55*fq;for(let i=0;i<NP;i++){let r=PR[i*3],a=PR[i*3+1];f.smp(r,a,o);const cr=o[0]/r,ct=o[1]/r;r+=h*cr;a+=h*ct/r;if(r<1.76||!isFinite(r)){seed(i);continue}PR[i*3]=r;PR[i*3+1]=a;const sp=Math.hypot(cr,ct)*fq;pts.put(i,r*Math.cos(a),PR[i*3+2],-r*Math.sin(a),col((sp-.25)/1.1))}pts.up()};
 const SR=[[3.36,3.8],[2.64,3.36],[2.46,2.72],[1.99,2.5],[1.8,2.02],[1.74,1.9]],hm=new T.MeshBasicMaterial({color:0xff6a3a,transparent:true,opacity:.45,side:T.DoubleSide,depthWrite:false,toneMapped:false});let hl=null,hs=-2;
 const hlu=()=>{const s=window.__vf.q?.().st??-1;if(s===hs)return;hs=s;if(hl){hl.geometry.dispose();k.scene.remove(hl);hl=null}if(s>=0&&SR[s]){const[a,b]=SR[s];hl=mesh(new T.RingGeometry(a,b,96),hm,k.scene);hl.rotation.x=-Math.PI/2;hl.position.y=-HB+.01}if(still)k.snap()};
 rebuild();k.start(dt=>{upd(dt);hlu()});window.__vz={k}}
// 案内羽根のページが開いたら、3Dを作る
const o=onShow.gate;onShow.gate=()=>{o?.();if(on3){setTimeout(()=>{make();k?.run()},50)}};new ResizeObserver(()=>{if(cur==='gate'&&on3&&!k){make();k?.run()}}).observe(box);
// 動きを減らす設定では毎コマの更新がないので、操作のたびに描き直す
if(still)$('p-gate').addEventListener('input',()=>setTimeout(()=>{if(k&&on3)k.snap()},260));show()}
