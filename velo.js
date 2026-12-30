// 1ページ目: ランナ入口と出口の速度三角形を、開度ごとに描く。値は runner.js の代表水車(hydro)から
{const U1=HY.u1,U2=HY.u2,K=10.5,pc=v=>v.toFixed(0)+'%',n1=v=>(v<0?'−':'')+Math.abs(v).toFixed(1);
const inl=g=>{const h=hydro(g),q=h.qr,cm1=8.9*q,eh=.93-.5*(q-1)**2,cu1=(eh*9.81*HY.H+U2*h.cu2)/U1;return{h,cm1,cu1,a1:Math.atan2(cm1,cu1)/RAD,b1:Math.atan2(cm1,U1-cu1)/RAD}};
const G3=[40,70,100],B1=inl(HY.gn).b1,B2=Math.atan2(HY.cm,U2)/RAD;
const lab=(x,y,t,c='var(--ink)',a='start',b=0)=>`<text x="${x}" y="${y}" font-size="15" ${b?'font-weight="700"':''} text-anchor="${a}" style="fill:${c}" paint-order="stroke" stroke="var(--pane)" stroke-width="4">${t}</text>`;
function vin(g){const ox=40,oy=44,X=v=>ox+v*K,Y=v=>oy+v*K,o=inl(g);let s=`<path d="M20 ${oy}H${X(36)}M${ox} 20V${Y(13)}" stroke="var(--line)"/>`;
 // 設計点で羽根の入口に沿う向き(u1の先から)
 const bl=B1*RAD;s+=`<path d="M${X(U1)} ${oy}L${X(U1)-Math.cos(bl)*122} ${oy+Math.sin(bl)*122}" stroke="var(--sub)" stroke-dasharray="5 5"/>`+lab(X(U1)-Math.cos(bl)*122-4,oy+Math.sin(bl)*122+16,'羽根の入口の向き','var(--sub)','middle');
 for(const q of G3){if(Math.abs(q/100-g)<.03)continue;const p=inl(q/100);s+=`<path d="M${ox} ${oy}L${X(p.cu1)} ${Y(p.cm1)}" stroke="var(--sub)" stroke-width="1.6" opacity=".8"/>`+`<text class="s" x="${X(p.cu1)}" y="${Y(p.cm1)+16}" font-size="12.5" text-anchor="middle">${q}%</text>`}
 s+=arrow(ox,oy,X(U1),oy,'var(--c3)',4)+arrow(X(U1),oy,X(o.cu1),Y(o.cm1),'var(--c2)',3)+arrow(ox,oy,X(o.cu1),Y(o.cm1),'var(--c1)',5);
 s+=lab(X(U1)+6,oy-6,'u₁')+lab((X(U1)+X(o.cu1))/2+8,(oy+Y(o.cm1))/2,'w₁')+lab((ox+X(o.cu1))/2-6,(oy+Y(o.cm1))/2+18,'c₁','var(--ink)','end',1);
 const r=46,e=o.a1*RAD;s+=`<path d="M${ox+r} ${oy}A${r} ${r} 0 0 1 ${ox+r*Math.cos(e)} ${oy+r*Math.sin(e)}" fill="none" stroke="var(--red)" stroke-width="2"/>`+lab(ox+r+4,oy-8,`α₁ ${o.a1.toFixed(0)}°`,'var(--red)');
 s+=`<text class="s" x="${X(36)}" y="14" font-size="13" text-anchor="end">ランナの回転方向 →</text><text class="s" x="${ox+6}" y="${Y(13)-2}" font-size="13">↓ 中心へ向かう向き</text>`;$('w-vin').setAttribute('viewBox',`0 0 ${X(36)+10} ${Y(13)+6}`);$('w-vin').innerHTML=s;return o}
function vout(g){const ox=60+15*K,oy=48,X=v=>ox+v*K,Y=v=>oy+v*K,h=hydro(g);let s=`<path d="M20 ${oy}H${X(24)}M${ox} 20V${Y(14)}" stroke="var(--line)"/>`;
 // c2の先が動く線: cm2を変えると (u2-cm2/tanβ2, cm2)
 const t=Math.tan(B2*RAD),P=m=>[X(U2-m/t),Y(m)];s+=`<path d="M${P(0)}L${P(14)}" stroke="var(--sub)" stroke-width="2" stroke-dasharray="6 5"/>`+lab(P(10)[0]-10,P(10)[1],'羽根の出口角 β₂ の向き','var(--sub)','end');
 for(const q of G3){if(Math.abs(q/100-g)<.03)continue;const p=hydro(q/100);s+=`<path d="M${ox} ${oy}L${X(p.cu2)} ${Y(p.cm2)}" stroke="var(--sub)" stroke-width="1.6" opacity=".8"/><circle cx="${X(p.cu2)}" cy="${Y(p.cm2)}" r="3" fill="var(--sub)"/><text class="s" x="${X(p.cu2)+(p.cu2>0?6:-6)}" y="${Y(p.cm2)+14}" font-size="12.5" text-anchor="${p.cu2>0?'start':'end'}">${q}%</text>`}
 s+=arrow(ox,oy,X(U2),oy,'var(--c3)',4)+arrow(X(U2),oy,X(h.cu2),Y(h.cm2),'var(--c2)',3)+arrow(ox,oy,X(h.cu2),Y(h.cm2),'var(--c1)',5)+(Math.abs(h.cu2)>.4?arrow(ox,oy-16,X(h.cu2),oy-16,'var(--red)',4)+lab(X(h.cu2)+(h.cu2>0?6:-6),oy-11,'cᵤ₂ '+n1(h.cu2),'var(--red)',h.cu2>0?'start':'end',1):'');
 s+=lab(X(U2)+6,oy-6,'u₂')+lab((X(U2)+X(h.cu2))/2+10,(oy+Y(h.cm2))/2,'w₂')+lab(X(h.cu2)+(h.cu2>0?-8:8),Y(h.cm2)+18,'c₂','var(--ink)',h.cu2>0?'end':'start',1);
 s+=`<text class="s" x="${X(24)}" y="14" font-size="13" text-anchor="end">ランナの回転方向 →</text><text class="s" x="${ox+6}" y="${Y(14)-2}" font-size="13">↓ 軸の向き(下流)</text><text class="s" x="22" y="14" font-size="13">← 逆旋回</text>`;
 $('w-vout').setAttribute('viewBox',`0 0 ${X(24)+10} ${Y(14)+6}`);$('w-vout').innerHTML=s;return h}
const say=(o,h,g)=>{const d=o.b1-B1;return`開度${pc(g*100)}:ガイドベーンを出た水は、回転の向きから${o.a1.toFixed(0)}°の角度でランナに入ります。`+(Math.abs(d)<3?'相対速度 w₁ は羽根の入口の向きとほぼ合い、なめらかに入ります。':d>0?`流量が少ないので w₁ が羽根の向きより${d.toFixed(0)}°立ち、羽根の背の側で流れがはがれやすくなります。`:`流量が多いので w₁ が羽根の向きより${(-d).toFixed(0)}°寝て、羽根の背の側に当たり、腹の側で流れがはがれやすくなります。`)+(h.zone===2?'出口では旋回がほぼなく、水は軸の向きに抜けます。':h.cu2>0?`出口では u₂ を打ち消しきれず、${n1(h.cu2)} m/s の正旋回が残ります。`:`出口では u₂ を打ち消しすぎ、${n1(-h.cu2)} m/s の逆旋回になります。`)};
window.veloDraw=g=>{if(!$('w-vin').isConnected)return;const o=vin(g),h=vout(g);$('w-vs').textContent=say(o,h,g);$('w-vq').innerHTML=[['周速 u₁ / u₂',`${U1} / ${U2} m/s`],['絶対速度 c₁',n1(Math.hypot(o.cu1,o.cm1))+' m/s'],['入口の水の角度 α₁',o.a1.toFixed(0)+'°'],['w₁と羽根の向きのずれ',(o.b1-B1>=0?'+':'−')+Math.abs(o.b1-B1).toFixed(0)+'°'],['流量(設計点=1)',h.qr.toFixed(2)],['絶対速度 c₂',n1(h.c2)+' m/s'],['旋回 cᵤ₂',n1(h.cu2)+' m/s']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');[...$('w-vk').children].forEach(b=>b.setAttribute('aria-pressed',Math.abs(b.dataset.g-g*100)<1))};
document.querySelectorAll('#w-vel td,#w-vel th,#w-vel p').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tex(e.innerHTML)});
$('w-vk').onclick=e=>{const v=e.target.dataset.g;if(v){$('w-gate').value=v;$('w-gate').dispatchEvent(new Event('input',{bubbles:true}))}};
window.__vel={chk:()=>[40,70,85,100].map(q=>{const o=inl(q/100),h=hydro(q/100);return[q,o.a1.toFixed(1),(o.b1-B1).toFixed(1),h.cu2.toFixed(2),(U1*o.cu1-U2*h.cu2-o.h.eh*9.81*HY.H*0).toFixed(0)].join()})}}
