// 1ページ目: 開度と旋回流・有効/無効電力・ランナ前後の圧力の関係
// 教材用の代表水車: 有効落差100 m、250 min⁻¹、入口周速31.9 m/s、出口平均周速21 m/s、旋回なしの開度85%
const HY={H:100,Hs:2,u1:31.9,u2:21,cm:10,gn:.85};
function hydro(g,H=HY.H,Hs=HY.Hs){
  const G=2*9.81,qr=g*Math.sqrt(H/100)/HY.gn,cm2=HY.cm*qr,cu2=HY.u2*(1-qr),cm1=8.9*qr; // 羽根出口角が一定なので cu2 は流量とともに直線で減る
  const eh=.93-.5*(qr-1)**2,cu1=(eh*9.81*H+HY.u2*cu2)/HY.u1,k1=(cu1*cu1+cm1*cm1)/G,k2=(cu2*cu2+cm2*cm2)/G;
  const k0=(6.6*qr)**2/G,p0=H-Hs-k0-.01*H*qr*qr,p1=H-Hs-k1-.03*H*qr*qr,p2=-Hs-.75*cm2*cm2/G-.2*cu2*cu2/G;
  const S=cu2/cm2;
  const rc=S>.35?Math.min(.62,.3*Math.sqrt(S-.35)):0; // 死水コアの半径/管の半径。旋回が強いほど太くなる傾向だけを表す
  return{qr,cm2,cu2,S,rc,ke:cu2*cu2/G/H,v0:6.6*qr,c1:Math.hypot(cu1,cm1),c2:Math.hypot(cu2,cm2),v3:2*qr,k0,k1,k2,p0,p1,p2,eh,zone:qr<.45?0:qr<.85?1:qr<=1.06?2:3}}
// 速度三角形(下の図と、3D画面の小窓の両方で使う)
function triSVG(h){const k=13,ox=150,oy=62,X=v=>ox+v*k,Y=v=>oy+v*k,cx=X(h.cu2),cy=Y(h.cm2),n=v=>(v<0?'−':'')+Math.abs(v).toFixed(1);
  return`<path d="M20 ${oy}H480M${ox} 24V222" stroke="var(--line)"/><path d="M${cx} ${oy}V${cy}" stroke="var(--sub)" stroke-dasharray="4 4"/>`+arrow(ox,oy,X(21),oy,'var(--c3)',4)+arrow(X(21),oy,cx,cy,'var(--c2)',3)+arrow(ox,oy,cx,cy,'var(--c1)',5)+(Math.abs(h.cu2)>.4?arrow(ox,oy-18,cx,oy-18,'var(--red)',5):'')
   +`<text x="${X(21)+8}" y="${oy+5}" font-size="15">u₂</text><text x="${(X(21)+cx)/2+12}" y="${(oy+cy)/2+14}" font-size="15">w₂</text><text x="${cx-12}" y="${cy+16}" text-anchor="end" font-size="15" font-weight="700">c₂</text><text x="${ox+Math.max(0,h.cu2*k)+8}" y="${oy-24}" font-size="15" font-weight="700">cᵤ₂ ${n(h.cu2)} m/s</text><text class="s" x="20" y="16" font-size="14">← 逆旋回</text><text class="s" x="480" y="16" font-size="14" text-anchor="end">正旋回(ランナの回転方向)→</text>`}
const ZONE=[['強い正旋回','流量が少なく、渦がまとまらずに乱れます。複数の細い渦が現れることもあります。'],['正旋回','ランナと同じ向きの旋回が残ります。中心に死水コアができ、その周りをらせん状の渦心が振れ回ります。'],['ほぼ旋回なし','水が軸方向にまっすぐ抜けます。水圧脈動が小さく、効率もよい範囲です。'],['逆旋回','ランナと逆向きの旋回になり、中心に軸対称に近い太い渦心ができます。流量とともに脈動が大きくなることがあります。']];

// 3ページ目と同じ発電機定数の定常解。P と起電力Eから負荷角と無効電力を求める
function gridOp(P,E){const X=1.3,Y=.95,f=d=>E*Math.sin(d)/X+.5*(1/Y-1/X)*Math.sin(2*d);let pk=0,m=0;for(let d=0;d<=2.2;d+=.01)if(f(d)>m){m=f(d);pk=d}
  if(P>m)return null;let a=-.6,b=pk;for(let i=0;i<40;i++){const c=(a+b)/2;f(c)<P?a=c:b=c}const d=(a+b)/2,Id=(E-Math.cos(d))/X,Iq=Math.sin(d)/Y,Vq=E-Id,Vd=.65*Iq;return{d,E,Vt:Math.hypot(Vq,Vd),Q:Vq*Id-Vd*Iq,Pm:m}}
function avrOp(P,V){let a=.3,b=5;for(let i=0;i<40;i++){const c=(a+b)/2,o=gridOp(P,c);!o||o.Vt<V?a=c:b=c}return gridOp(P,b)}
const powerOf=(g,H=HY.H)=>1.1*g*(H/100)**1.5-.07;

if(typeof document!=='undefined'){
const box=$('rel');box.querySelectorAll('p,.key').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tex(e.innerHTML)});
const g0=()=>+$('w-gate').value/100;let mode='avr';
// 旋回の3状態
const cone=(z)=>{const dir=z===2?1:-1;let s=`<path d="M46 8L30 96H110L94 8Z" fill="#8fd0d3" opacity=".35"/><path d="M46 8L30 96M94 8L110 96" stroke="var(--ink)" stroke-width="2.5"/><path d="M40 8H100" stroke="var(--ink)" stroke-width="5"/>`;
  if(z===0)s+=`<path d="M${range(0,1,60,t=>(70+(4+20*t)*Math.sin(t*9.5)).toFixed(1)+' '+(12+82*t).toFixed(1)).join('L')}" fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/>`;
  if(z===1)s+=[54,70,86].map(x=>`<path d="M${x} 20V80m-5-9l5 9l5-9" fill="none" stroke="var(--c1)" stroke-width="2.5"/>`).join('');
  if(z===2)s+=`<path d="M66 12C50 34 54 62 68 92H72C86 62 90 34 74 12Z" fill="var(--red)"/>`;
  if(z!==1)s+=`<path d="M${z?98:42} 112a28 7 0 0 ${z?1:0} ${z?-56:56} 0" fill="none" stroke="var(--c1)" stroke-width="2.5"/><path d="${z?'M42 112l1 9M42 112l9 2':'M98 112l-1 9M98 112l-9 2'}" stroke="var(--c1)" stroke-width="2.5"/>`;
  return`<svg viewBox="0 0 140 124" aria-hidden="true">${s}</svg>`};
$('w-states').innerHTML=[['正旋回','部分負荷(例 50%)','ランナと同じ向き',50,[0,1]],['ほぼ旋回なし','最高効率点付近(例 85%)','軸方向に抜ける',85,[2]],['逆旋回','過大流量(例 100%)','ランナと逆向き',100,[3]]].map(([a,b,c,g,z],i)=>`<button data-g="${g}" data-z="${z}">${cone(i)}<span><b>${a}</b>${b}<br>${c}</span></button>`).join('');
$('w-states').onclick=e=>{const b=e.target.closest('button');if(b)setG(+b.dataset.g)};
$('w-see').onclick=()=>{$('lift').children[6].click();$('stage').scrollIntoView({behavior:still?'auto':'smooth',block:'center'})};

const rd=(id,l)=>$(id).innerHTML=l.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join(''),n1=(v,d=1)=>(v<0?'−':'')+Math.abs(v).toFixed(d);
function rel(){const g=g0(),H=HY.H,h=hydro(g),pc=v=>v.toFixed(0)+'%';
  $('w-gate-v').textContent=pc(g*100);$('w-head-v').textContent=H+' m';$('w-hs-v').textContent=n1(HY.Hs)+' m';$('w-vr-v').textContent=(+$('w-vr').value).toFixed(1)+'%';$('w-e-v').textContent=(+$('w-e').value).toFixed(2)+' p.u.';
  document.querySelectorAll('#w-states button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.z.split(',').includes(''+h.zone)));
  if(cur!=='model'||!$('w-tri').clientWidth)return;window.airDraw?.(g);
  // --- 速度三角形 ---
  const sv=$('w-tri');sv.setAttribute('viewBox','0 0 500 232');sv.innerHTML=triSVG(h);
  const gz=HY.gn/Math.sqrt(H/100)*100,zs=[.45,.85,1.06].map(q=>Math.min(100,q*gz));
  plot($('w-sw'),{x:[5,100],y:[-10,21],xt:[20,40,60,80,100],yt:[-10,0,10,20],xl:'ガイドベーン開度 [%]',yl:'旋回速度 cᵤ₂ [m/s](+が正旋回)',h:280,fx:x=>'開度 '+pc(x),
   fill:[{d:[[zs[0],-10],[zs[1],-10],[zs[1],21],[zs[0],21]],c:'--red'},{d:[[zs[1],-10],[zs[2],-10],[zs[2],21],[zs[1],21]],c:'--c3'}],
   s:[{d:[[5,hydro(.05).cu2],[100,hydro(1).cu2]],c:'--c1',n:'cᵤ₂'}],pts:[{x:g*100,y:h.cu2,n:ZONE[h.zone][0],dx:g>.6?-10:10,a:g>.6?'end':'start',dy:h.zone>1?22:-12}]});
  const fn=250/60;rd('w-r1',[['状態',ZONE[h.zone][0]],['旋回の強さ cᵤ₂/cₘ₂',n1(h.S,2)],['旋回がなくなる開度',gz>100?'100%超':gz.toFixed(0)+'%'],['旋回の運動エネルギー','落差の'+(h.ke*100).toFixed(1)+'%'],['死水コアの直径(概念)',h.rc?'管径の約'+(h.rc*100).toFixed(0)+'%':'なし'],['渦心の振れ回り(目安)',h.zone===1?`${(.2*fn).toFixed(1)}〜${(.4*fn).toFixed(1)} Hz`:'—']]);$('w-t1').textContent=ZONE[h.zone][1];
  // --- P・Q ---
  const vr=+$('w-vr').value/100,ee=+$('w-e').value,op=x=>{const P=powerOf(x);return mode==='avr'?avrOp(P,vr):gridOp(P,ee)},dp=[],dq=[],dd=[];
  for(let i=5;i<=100;i+=2.5){const o=op(i/100);if(!o)break;dp.push([i,powerOf(i/100)]);dq.push([i,o.Q]);dd.push([i,o.d/RAD])}
  const P=powerOf(g),o=op(g);
  plot($('w-pq'),{x:[5,100],y:[-.75,1.5],xt:[20,40,60,80,100],yt:[-.5,0,.5,1,1.5],xl:'ガイドベーン開度 [%]',yl:'有効電力・無効電力 [p.u.]',h:310,fx:x=>'開度 '+pc(x),s:[{d:dp,c:'--c1',n:'P'},{d:dq,c:'--c2',n:'Q'}],pts:o?[{x:g*100,y:P,n:'P',dx:-10,a:'end'},{x:g*100,y:o.Q,n:'Q',dx:-10,a:'end',dy:P-o.Q>-.15&&P-o.Q<.3?22:-9}]:[]});
  rd('w-r2',o?[['有効電力 P',n1(P,2)],['無効電力 Q',(o.Q<-.005?'進み ':o.Q>.005?'遅れ ':'')+Math.abs(o.Q).toFixed(2)],['負荷角 δ',(o.d/RAD).toFixed(0)+'°'],['端子電圧',(o.Vt*100).toFixed(1)+'%'],['起電力(励磁)',o.E.toFixed(2)]]:[['状態','脱調'],['必要な出力',P.toFixed(2)],['対策','励磁を強める']]);
  $('w-lvr').hidden=mode!=='avr';$('w-le').hidden=mode==='avr';document.querySelectorAll('#w-mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));
  $('w-t2').textContent=!o?'機械入力が最大出力を超え、同期を保てません。励磁を強めるか、開度を下げます。':mode==='avr'?'開度を開くと、AVRが端子電圧を保つために励磁を強めます。送電リアクタンスで消費される無効電力が増える分、Qもゆるやかに増えます。':'励磁が一定のまま開度を開くと、負荷角が広がります。E cosδ が小さくなるので、Qは減ります。開きすぎると進みになり、やがて脱調します。';
  // --- 圧力 ---
  const st=['入口','ランナ入口','ランナ出口','放水口'],pr=[h.p0,h.p1,h.p2,3],kv=[h.k0,h.k1,h.k2,(2*h.qr)**2/19.62],xx=[.35,1.35,2.35,3.35];
  plot($('w-pp'),{x:[0,3.8],y:[-20,120],xt:xx,xf:v=>st[xx.indexOf(v)],yt:[0,50,100],xl:'ケーシング → ランナ → 吸出し管',yl:'水頭 [m](圧力は大気圧基準)',h:310,hover:false,s:[{d:[[0,-10.1],[3.8,-10.1]],c:'--sub',n:'',dash:1,w:1.6},{d:xx.map((x,i)=>[x,pr[i]]),c:'--c1',n:'',w:3.5},{d:xx.map((x,i)=>[x,kv[i]]),c:'--c2',n:'',w:2.4}],
   pts:[{x:xx[1],y:h.p1,n:'p₁ '+n1(h.p1)+' m',dx:10,dy:-10-Math.max(0,h.k1-h.p1)*1.73},{x:xx[2],y:h.p2,n:'p₂ '+n1(h.p2)+' m',dx:-4,dy:26}]});
  const D=f=>range(30,100,40,x=>[x,f(hydro(x/100))]);
  plot($('w-pg'),{x:[30,100],y:[-20,100],xt:[40,60,80,100],yt:[0,25,50,75,100],xl:'ガイドベーン開度 [%]',yl:'圧力水頭 [m]',h:290,fx:x=>'開度 '+pc(x),s:[{d:D(q=>q.p1),c:'--c1',n:'入口 p₁'},{d:D(q=>q.p2),c:'--c2',n:'出口 p₂'},{d:D(q=>q.p1-q.p2),c:'--c3',n:'差 p₁−p₂',dash:1}],pts:g<.3?[]:[{x:g*100,y:h.p1},{x:g*100,y:h.p2}]});
  const ab=h.p2+10.33;rd('w-r3',[['入口圧力 p₁',(h.p1*9.81).toFixed(0)+' kPa'],['出口圧力 p₂',n1(h.p2*9.81,0)+' kPa'],['圧力差 p₁−p₂',(h.p1-h.p2).toFixed(1)+' m'],['落差に対する圧力差',((h.p1-h.p2)/H*100).toFixed(0)+'%'],['出口の絶対圧',ab.toFixed(1)+' m']]);
  $('w-t3').textContent=g<.3?'開度30%未満は羽根への衝突損失が大きく、この簡易式では正しく計算できません。圧力の値は参考にしないでください。':ab<3?'出口の絶対圧がかなり低く、羽根の局所で飽和蒸気圧を下回りやすい状態です。吸出し高さを下げると余裕が増えます。':'出口の平均圧力には飽和蒸気圧(約0.24 m)までの余裕があります。ただし羽根の表面には、平均より圧力の低い場所があります。';
}
// 上の3Dモデルの開度スライダーと相互に連動する
function setG(v){$('w-gate').value=v;$('m-gate').value=v;$('m-gate').oninput?.();rel()}
$('w-gate').oninput=()=>setG(+$('w-gate').value);$('m-gate').addEventListener('input',()=>{$('w-gate').value=$('m-gate').value;rel()});
$('w-head').oninput=e=>{HY.H=+e.target.value;rel()};$('w-hs').oninput=e=>{HY.Hs=+e.target.value;rel()};$('w-vr').oninput=$('w-e').oninput=rel;
$('w-mode').onclick=e=>{const m=e.target.dataset.m;if(m){mode=m;rel()}};
addEventListener('resize',rel);document.fonts?.ready.then(rel);
}else module.exports={hydro,gridOp,avrOp,powerOf,HY};
