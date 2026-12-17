// 2ページ目: 電機子反作用を発電機と電動機で比べるアニメーション
{let th=90,spin=!still,last=0;const C=130;
const pt=(r,a)=>[(C+r*Math.cos(a*RAD)).toFixed(1),(C-r*Math.sin(a*RAD)).toFixed(1)];
$('ra-pre').innerHTML=[['同相',0],['遅れ45°',45],['遅れ90°',90],['進み45°',-45],['進み90°',-90]].map(([n,v])=>`<button data-p="${v}">${n}</button>`).join('');
$('ra-tab').innerHTML=[['同相',0],['90°遅れ',1],['90°進み',-1]].map(([n,k])=>`<tr><th>${n}</th>${[-1,1].map(m=>`<td data-c="${k===0?'q':(k*m>0?'+':'-')}" data-k="${k}" data-m="${m}">${k===0?'交差磁化作用':k*m>0?'増磁作用':'減磁作用'}</td>`).join('')}</tr>`).join('');
const geo=()=>({p:+$('ra-psi').value,A:+$('ra-i').value});
// m=-1:発電機、+1:電動機。電機子磁束の向きは 界磁軸±90°−ψ
function mach(m,p,A){const al=th+m*90-p,k=40,f=pt(k,th),a=pt(k*A,al),x=Math.cos(th*RAD)+A*Math.cos(al*RAD),y=Math.sin(th*RAD)+A*Math.sin(al*RAD),R=Math.hypot(x,y),r=pt(k*R,Math.atan2(y,x)/RAD);
  let s=`<circle cx="${C}" cy="${C}" r="108" fill="none" stroke="var(--sub)" stroke-width="26" opacity=".35"/>`;
  for(let i=0;i<60;i++){const q=i*6,B=Math.cos((q-th)*RAD)+A*Math.cos((q-al)*RAD),w=2.6;s+=`<path d="M${pt(72,q-w)}L${pt(72+11.5*Math.abs(B),q-w)}L${pt(72+11.5*Math.abs(B),q+w)}L${pt(72,q+w)}Z" fill="var(${B>0?'--red':'--c1'})" opacity=".75"/>`}
  for(let i=0;i<12;i++){const q=i*30,c=A*Math.sin((q-al)*RAD),[X,Y]=pt(108,q),rr=2+8*Math.abs(c);s+=`<circle cx="${X}" cy="${Y}" r="10" fill="var(--bg)" stroke="var(--cu)" stroke-width="2"/>`+(rr<2.6?'':c>0?`<circle cx="${X}" cy="${Y}" r="${rr*.6}" fill="var(--cu)"/>`:`<path d="M${X-rr*.65} ${+Y-rr*.65}l${rr*1.3} ${rr*1.3}m0 ${-rr*1.3}l${-rr*1.3} ${rr*1.3}" stroke="var(--cu)" stroke-width="2.6"/>`)}
  s+=`<g transform="rotate(${-th} ${C} ${C})"><path d="M${C-62} ${C-30}Q${C-70} ${C} ${C-62} ${C+30}L${C-44} ${C+17}H${C+44}L${C+62} ${C+30}Q${C+70} ${C} ${C+62} ${C-30}L${C+44} ${C-17}H${C-44}Z" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/></g>`;
  const [nx,ny]=pt(55,th),[sx,sy]=pt(55,th+180);s+=`<text x="${nx}" y="${+ny+5}" text-anchor="middle" font-size="14" font-weight="700">N</text><text x="${sx}" y="${+sy+5}" text-anchor="middle" font-size="14" font-weight="700">S</text>`;
  s+=arrow(C,C,+f[0],+f[1],'var(--red)',4)+(A>.05?arrow(C,C,+a[0],+a[1],'var(--c2)',4):'')+arrow(C,C,+r[0],+r[1],'var(--c3)',5);
  return[s,R,m*A*Math.sin(p*RAD),A*Math.cos(p*RAD)]}
function wave(p,A){const X=t=>8+t/720*344,Y=v=>38-v*28,q=((90-th)%360+360)%360;const pa=f=>'M'+range(0,720,120,t=>X(t).toFixed(1)+' '+Y(f(t)).toFixed(1)).join('L'),c=360-q;
  return`<path d="M8 38H352" stroke="var(--line)"/><path d="${pa(t=>Math.sin(t*RAD))}" fill="none" stroke="var(--c1)" stroke-width="2.4"/><path d="${pa(t=>A*Math.sin((t-p)*RAD))}" fill="none" stroke="var(--c2)" stroke-width="2.4"/><path d="M${X(c)} 4V72" stroke="var(--ink)" opacity=".6"/>`}
function draw(){const{p,A}=geo();$('ra-psi-v').textContent=p===0?'同相':(p>0?'遅れ ':'進み ')+Math.abs(p)+'°';$('ra-i-v').textContent=A.toFixed(2);
  for(const[id,m]of[['g',-1],['m',1]]){const[s,R,d,q]=mach(m,p,A);$('ra-'+id).innerHTML=s;$('ra-'+id+'w').innerHTML=wave(p,A);const L=[];if(Math.abs(d)>.03)L.push(d>0?'増磁作用':'減磁作用');if(q>.03)L.push('交差磁化作用');
    $('ra-'+id+'r').innerHTML=`<b>${L.join(' + ')||'反作用なし'}</b>直軸 ${d>=0?'+':'−'}${Math.abs(d*100).toFixed(0)}%・横軸 ${(q*100).toFixed(0)}%・合成磁束 ${(R*100).toFixed(0)}%`}
  $('ra-tab').querySelectorAll('td').forEach(t=>{const k=+t.dataset.k;t.className=A>.03&&(k===0?Math.cos(p*RAD)>.05:k*Math.sin(p*RAD)>.05)?'on':''});
  document.querySelectorAll('#ra-pre button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.p===p))}
function loop(t){if(cur!=='theory'){last=0;return}requestAnimationFrame(loop);const dt=last?Math.min(.05,(t-last)/1000):0;last=t;if(!spin)return;const b=$('ra-box').getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;th=(th+dt*50)%360;draw()}
$('ra-psi').oninput=$('ra-i').oninput=draw;$('ra-pre').onclick=e=>{const b=e.target.closest('button');if(b){$('ra-psi').value=b.dataset.p;draw()}};
const sp=()=>{$('ra-run').textContent=spin?'一時停止':'回転させる'};sp();$('ra-run').onclick=()=>{spin=!spin;sp()};$('ra-up').onclick=()=>{spin=false;th=90;sp();draw()};
const o=onShow.theory;onShow.theory=()=>{o?.();draw();requestAnimationFrame(loop)}}
