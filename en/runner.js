const HY={H:100,Hs:2,u1:31.9,u2:21,cm:10,gn:.85};
function hydro(g,H=HY.H,Hs=HY.Hs){
  const G=2*9.81,qr=g*Math.sqrt(H/100)/HY.gn,cm2=HY.cm*qr,cu2=HY.u2*(1-qr),cm1=8.9*qr; // 羽根出口角が一定なので cu2 は流量とともに直線で減る
  const eh=.93-.5*(qr-1)**2,cu1=(eh*9.81*H+HY.u2*cu2)/HY.u1,k1=(cu1*cu1+cm1*cm1)/G,k2=(cu2*cu2+cm2*cm2)/G;
  const k0=(6.6*qr)**2/G,p0=H-Hs-k0-.01*H*qr*qr,p1=H-Hs-k1-.03*H*qr*qr,p2=-Hs-.75*cm2*cm2/G-.2*cu2*cu2/G;
  const S=cu2/cm2;
  const rc=S>.35?Math.min(.62,.3*Math.sqrt(S-.35)):0; // 死水コアの半径/管の半径。旋回が強いほど太くなる傾向だけを表す
  return{qr,cm2,cu2,S,rc,ke:cu2*cu2/G/H,v0:6.6*qr,c1:Math.hypot(cu1,cm1),c2:Math.hypot(cu2,cm2),v3:2*qr,k0,k1,k2,p0,p1,p2,eh,zone:qr<.45?0:qr<.85?1:qr<=1.06?2:3}}
function triSVG(h){const k=13,ox=150,oy=62,X=v=>ox+v*k,Y=v=>oy+v*k,cx=X(h.cu2),cy=Y(h.cm2),n=v=>(v<0?'−':'')+Math.abs(v).toFixed(1);
  return`<path d="M20 ${oy}H480M${ox} 24V222" stroke="var(--line)"/><path d="M${cx} ${oy}V${cy}" stroke="var(--sub)" stroke-dasharray="4 4"/>`+arrow(ox,oy,X(21),oy,'var(--c3)',4)+arrow(X(21),oy,cx,cy,'var(--c2)',3)+arrow(ox,oy,cx,cy,'var(--c1)',5)+(Math.abs(h.cu2)>.4?arrow(ox,oy-18,cx,oy-18,'var(--red)',5):'')
   +`<text x="${X(21)+8}" y="${oy+5}" font-size="15">u₂</text><text x="${(X(21)+cx)/2+12}" y="${(oy+cy)/2+14}" font-size="15">w₂</text><text x="${cx-12}" y="${cy+16}" text-anchor="end" font-size="15" font-weight="700">c₂</text><text x="${ox+Math.max(0,h.cu2*k)+8}" y="${oy-24}" font-size="15" font-weight="700">cᵤ₂ ${n(h.cu2)} m/s</text><text class="s" x="20" y="16" font-size="14">← Reverse swirl</text><text class="s" x="480" y="16" font-size="14" text-anchor="end">Forward swirl (runner direction) →</text>`}
const ZONE=[['Strong forward swirl','Flow is low and the vortex breaks up. Several thin vortices may appear.'],['Forward swirl','Swirl in the runner\'s direction remains. A dead-water core forms in the center and a helical vortex core precesses around it.'],['Almost no swirl','Water leaves straight along the axis. Pressure pulsation is small and efficiency is good.'],['Reverse swirl','The swirl is opposite to the runner, and a thick, nearly axisymmetric vortex core forms. Pulsation may grow with flow.']];

function gridOp(P,E){const X=1.3,Y=.95,f=d=>E*Math.sin(d)/X+.5*(1/Y-1/X)*Math.sin(2*d);let pk=0,m=0;for(let d=0;d<=2.2;d+=.01)if(f(d)>m){m=f(d);pk=d}
  if(P>m)return null;let a=-.6,b=pk;for(let i=0;i<40;i++){const c=(a+b)/2;f(c)<P?a=c:b=c}const d=(a+b)/2,Id=(E-Math.cos(d))/X,Iq=Math.sin(d)/Y,Vq=E-Id,Vd=.65*Iq;return{d,E,Vt:Math.hypot(Vq,Vd),Q:Vq*Id-Vd*Iq,Pm:m}}
function avrOp(P,V){let a=.3,b=5;for(let i=0;i<40;i++){const c=(a+b)/2,o=gridOp(P,c);!o||o.Vt<V?a=c:b=c}return gridOp(P,b)}
const powerOf=(g,H=HY.H)=>1.1*g*(H/100)**1.5-.07;

if(typeof document!=='undefined'){
const box=$('rel');box.querySelectorAll('p,.key').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tex(e.innerHTML)});
const g0=()=>+$('w-gate').value/100;let mode='avr';
const cone=(z)=>{const dir=z===2?1:-1;let s=`<path d="M46 8L30 96H110L94 8Z" fill="#8fd0d3" opacity=".35"/><path d="M46 8L30 96M94 8L110 96" stroke="var(--ink)" stroke-width="2.5"/><path d="M40 8H100" stroke="var(--ink)" stroke-width="5"/>`;
  if(z===0)s+=`<path d="M${range(0,1,60,t=>(70+(4+20*t)*Math.sin(t*9.5)).toFixed(1)+' '+(12+82*t).toFixed(1)).join('L')}" fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/>`;
  if(z===1)s+=[54,70,86].map(x=>`<path d="M${x} 20V80m-5-9l5 9l5-9" fill="none" stroke="var(--c1)" stroke-width="2.5"/>`).join('');
  if(z===2)s+=`<path d="M66 12C50 34 54 62 68 92H72C86 62 90 34 74 12Z" fill="var(--red)"/>`;
  if(z!==1)s+=`<path d="M${z?98:42} 112a28 7 0 0 ${z?1:0} ${z?-56:56} 0" fill="none" stroke="var(--c1)" stroke-width="2.5"/><path d="${z?'M42 112l1 9M42 112l9 2':'M98 112l-1 9M98 112l-9 2'}" stroke="var(--c1)" stroke-width="2.5"/>`;
  return`<svg viewBox="0 0 140 124" aria-hidden="true">${s}</svg>`};
$('w-states').innerHTML=[['Forward swirl','Part load (e.g. 50%)','Same direction as the runner',50,[0,1]],['Almost no swirl','Near best efficiency (e.g. 85%)','Leaves axially',85,[2]],['Reverse swirl','Excessive flow (e.g. 100%)','Opposite to the runner',100,[3]]].map(([a,b,c,g,z],i)=>`<button data-g="${g}" data-z="${z}">${cone(i)}<span><b>${a}</b>${b}<br>${c}</span></button>`).join('');
$('w-states').onclick=e=>{const b=e.target.closest('button');if(b)setG(+b.dataset.g)};
$('w-see').onclick=()=>{$('lift').children[6].click();$('stage').scrollIntoView({behavior:still?'auto':'smooth',block:'center'})};

const rd=(id,l)=>$(id).innerHTML=l.map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join(''),n1=(v,d=1)=>(v<0?'−':'')+Math.abs(v).toFixed(d);
function rel(){const g=g0(),H=HY.H,h=hydro(g),pc=v=>v.toFixed(0)+'%';
  $('w-gate-v').textContent=pc(g*100);$('w-head-v').textContent=H+' m';$('w-hs-v').textContent=n1(HY.Hs)+' m';$('w-vr-v').textContent=(+$('w-vr').value).toFixed(1)+'%';$('w-e-v').textContent=(+$('w-e').value).toFixed(2)+' p.u.';
  document.querySelectorAll('#w-states button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.z.split(',').includes(''+h.zone)));
  if(cur!=='model'||!$('w-tri').clientWidth)return;window.airDraw?.(g);
  const sv=$('w-tri');sv.setAttribute('viewBox','0 0 500 232');sv.innerHTML=triSVG(h);
  const gz=HY.gn/Math.sqrt(H/100)*100,zs=[.45,.85,1.06].map(q=>Math.min(100,q*gz));
  plot($('w-sw'),{x:[5,100],y:[-10,21],xt:[20,40,60,80,100],yt:[-10,0,10,20],xl:'Guide vane opening [%]',yl:'Swirl velocity cᵤ₂ [m/s] (+ is forward)',h:280,fx:x=>'Opening '+pc(x),
   fill:[{d:[[zs[0],-10],[zs[1],-10],[zs[1],21],[zs[0],21]],c:'--red'},{d:[[zs[1],-10],[zs[2],-10],[zs[2],21],[zs[1],21]],c:'--c3'}],
   s:[{d:[[5,hydro(.05).cu2],[100,hydro(1).cu2]],c:'--c1',n:'cᵤ₂'}],pts:[{x:g*100,y:h.cu2,n:ZONE[h.zone][0],dx:g>.6?-10:10,a:g>.6?'end':'start',dy:h.zone>1?22:-12}]});
  const fn=250/60;rd('w-r1',[['State',ZONE[h.zone][0]],['Swirl strength cᵤ₂/cₘ₂',n1(h.S,2)],['Opening with zero swirl',gz>100?'Over 100%':gz.toFixed(0)+'%'],['Kinetic energy of swirl (share of head)',''+(h.ke*100).toFixed(1)+'%'],['Dead-water core diameter (share of pipe, concept)',h.rc?'About '+(h.rc*100).toFixed(0)+'%':'None'],['Vortex precession (estimate)',h.zone===1?`${(.2*fn).toFixed(1)}–${(.4*fn).toFixed(1)} Hz`:'—']]);$('w-t1').textContent=ZONE[h.zone][1];
  // --- P・Q ---
  const vr=+$('w-vr').value/100,ee=+$('w-e').value,op=x=>{const P=powerOf(x);return mode==='avr'?avrOp(P,vr):gridOp(P,ee)},dp=[],dq=[],dd=[];
  for(let i=5;i<=100;i+=2.5){const o=op(i/100);if(!o)break;dp.push([i,powerOf(i/100)]);dq.push([i,o.Q]);dd.push([i,o.d/RAD])}
  const P=powerOf(g),o=op(g);
  plot($('w-pq'),{x:[5,100],y:[-.75,1.5],xt:[20,40,60,80,100],yt:[-.5,0,.5,1,1.5],xl:'Guide vane opening [%]',yl:'Active and reactive power [p.u.]',h:310,fx:x=>'Opening '+pc(x),s:[{d:dp,c:'--c1',n:'P'},{d:dq,c:'--c2',n:'Q'}],pts:o?[{x:g*100,y:P,n:'P',dx:-10,a:'end'},{x:g*100,y:o.Q,n:'Q',dx:-10,a:'end',dy:P-o.Q>-.15&&P-o.Q<.3?22:-9}]:[]});
  rd('w-r2',o?[['Active power P',n1(P,2)],['Reactive power Q',(o.Q<-.005?'Leading ':o.Q>.005?'Lagging ':'')+Math.abs(o.Q).toFixed(2)],['Load angle δ',(o.d/RAD).toFixed(0)+'°'],['Terminal voltage',(o.Vt*100).toFixed(1)+'%'],['EMF (excitation)',o.E.toFixed(2)]]:[['State','Loss of synchronism'],['Required output',P.toFixed(2)],['Remedy','Strengthen excitation']]);
  $('w-lvr').hidden=mode!=='avr';$('w-le').hidden=mode==='avr';document.querySelectorAll('#w-mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));
  $('w-t2').textContent=!o?'Mechanical input exceeds the maximum power and synchronism is lost. Strengthen excitation or reduce the opening.':mode==='avr'?'As the opening increases, the AVR strengthens excitation to hold the terminal voltage. Line reactance consumes more reactive power, so Q also rises gently.':'If the opening increases at constant excitation, the load angle widens. E cosδ gets smaller, so Q falls. Too much opening leads to leading operation and finally loss of synchronism.';
  const st=['Inlet','Runner in','Runner out','Outfall'],pr=[h.p0,h.p1,h.p2,3],kv=[h.k0,h.k1,h.k2,(2*h.qr)**2/19.62],xx=[.35,1.35,2.35,3.35];
  plot($('w-pp'),{x:[0,3.8],y:[-20,120],xt:xx,xf:v=>st[xx.indexOf(v)],yt:[0,50,100],xl:'Casing → runner → draft tube',yl:'Head [m] (pressure relative to atmosphere)',h:310,hover:false,s:[{d:[[0,-10.1],[3.8,-10.1]],c:'--sub',n:'',dash:1,w:1.6},{d:xx.map((x,i)=>[x,pr[i]]),c:'--c1',n:'',w:3.5},{d:xx.map((x,i)=>[x,kv[i]]),c:'--c2',n:'',w:2.4}],
   pts:[{x:xx[1],y:h.p1,n:'p₁ '+n1(h.p1)+' m',dx:10,dy:-10-Math.max(0,h.k1-h.p1)*1.73},{x:xx[2],y:h.p2,n:'p₂ '+n1(h.p2)+' m',dx:-4,dy:26}]});
  const D=f=>range(30,100,40,x=>[x,f(hydro(x/100))]);
  plot($('w-pg'),{x:[30,100],y:[-20,100],xt:[40,60,80,100],yt:[0,25,50,75,100],xl:'Guide vane opening [%]',yl:'Pressure head [m]',h:290,fx:x=>'Opening '+pc(x),s:[{d:D(q=>q.p1),c:'--c1',n:'Inlet p₁'},{d:D(q=>q.p2),c:'--c2',n:'Outlet p₂'},{d:D(q=>q.p1-q.p2),c:'--c3',n:'Difference p₁−p₂',dash:1}],pts:g<.3?[]:[{x:g*100,y:h.p1},{x:g*100,y:h.p2}]});
  const ab=h.p2+10.33;rd('w-r3',[['Inlet pressure p₁',(h.p1*9.81).toFixed(0)+' kPa'],['Outlet pressure p₂',n1(h.p2*9.81,0)+' kPa'],['Pressure difference p₁−p₂',(h.p1-h.p2).toFixed(1)+' m'],['Pressure difference vs head',((h.p1-h.p2)/H*100).toFixed(0)+'%'],['Absolute pressure at outlet',ab.toFixed(1)+' m']]);
  $('w-t3').textContent=g<.3?'Below 30% opening, impact loss on the blades is large and this simple formula is not valid. Do not rely on the pressure values.':ab<3?'The absolute outlet pressure is quite low, and parts of the blades may fall below the vapor pressure. Lowering the draft head adds margin.':'The mean outlet pressure still has margin above the vapor pressure (about 0.24 m). Some spots on the blades, however, have lower pressure than the mean.';
}
function setG(v){$('w-gate').value=v;$('m-gate').value=v;$('m-gate').oninput?.();rel()}
$('w-gate').oninput=()=>setG(+$('w-gate').value);$('m-gate').addEventListener('input',()=>{$('w-gate').value=$('m-gate').value;rel()});
$('w-head').oninput=e=>{HY.H=+e.target.value;rel()};$('w-hs').oninput=e=>{HY.Hs=+e.target.value;rel()};$('w-vr').oninput=$('w-e').oninput=rel;
$('w-mode').onclick=e=>{const m=e.target.dataset.m;if(m){mode=m;rel()}};
addEventListener('resize',rel);document.fonts?.ready.then(rel);
}else module.exports={hydro,gridOp,avrOp,powerOf,HY};
