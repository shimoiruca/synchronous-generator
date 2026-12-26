// 2ページ目: 操作できる図
{const figs=[];
const deg=v=>v.toFixed(0)+'°',f2=v=>v.toFixed(2);
function fig(id,cap,ctl,draw,leg){const el=$(id);
  el.innerHTML=`<figcaption>${cap}</figcaption><div><svg id="${id}-s" role="img" aria-label="${cap}"></svg></div>${leg?`<div class="leg">${leg.map(([c,n])=>`<span><i style="border-color:var(${c})"></i>${n}</span>`).join('')}</div>`:''}<div class="ctl" style="margin-top:10px"></div><div class="read"></div>`;
  const svg=$(id+'-s'),rd=el.querySelector('.read');let up;
  const go=()=>{if(!svg.clientWidth)return;const r=draw(svg,up.val);rd.innerHTML=(r||[]).map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join('')};
  up=sliders(el.querySelector('.ctl'),ctl,()=>up&&go());figs.push(up)}
const all=()=>{if(cur==='theory')figs.forEach(f=>f())};addEventListener('resize',all);onShow.theory=all;document.fonts?.ready.then(all);

// 目次
$('toc').innerHTML=[...document.querySelectorAll('#theory .th')].map(s=>`<button data-t="${s.id}">${s.dataset.t}</button>`).join('');
$('toc').onclick=e=>{const t=e.target.dataset.t;if(t)window.deckGo($(t))};

// 極数と回転速度
fig('f-pole','極数を変えると、同じ周波数でも回転速度が変わる',[['po-p','極数 p',2,48,2,12],['po-f','周波数 f [Hz]',50,60,10,50]],(s,v)=>{
  const p=v['po-p'],n=120*v['po-f']/p,r=62,k=Math.min(26,2*Math.PI*r/p*.55);s.setAttribute('viewBox','0 0 420 260');
  s.innerHTML=`<circle cx="210" cy="130" r="112" fill="none" stroke="var(--sub)" stroke-width="22" opacity=".45"/><circle cx="210" cy="130" r="${r}" fill="var(--sub)"/>`
   +Array.from({length:p},(_,i)=>{const a=i*360/p;return`<g transform="rotate(${a} 210 130)"><rect x="${210-k/2}" y="36" width="${k}" height="34" fill="var(${i%2?'--c1':'--red'})"/>${p<=16?`<text x="210" y="58" text-anchor="middle" font-size="13" style="fill:var(--bg)">${i%2?'S':'N'}</text>`:''}</g>`}).join('')
   +`<text x="210" y="127" text-anchor="middle" font-size="22" font-weight="700" style="fill:var(--bg)">${p}極</text><text x="210" y="148" text-anchor="middle" font-size="13" style="fill:var(--bg)">${p<=4?'円筒形が主':'突極形'}</text><text x="345" y="24" font-size="13">固定子</text>`;
  return[['同期速度',n.toFixed(n%1?1:0)+' min⁻¹'],['機械角1回転あたりの電気角',360*p/2+'°']]});

// 等価回路図
$('eqc').innerHTML=`<g fill="none" stroke="var(--ink)" stroke-width="2"><circle cx="52" cy="100" r="24"/><path d="M40 100q6-13 12 0t12 0M52 76V34H108M176 34h26M276 34H360M52 124V166H360"/>
<path d="M108 34c0-18 17-18 17 0c0-18 17-18 17 0c0-18 17-18 17 0c0-18 17-18 17 0"/><path d="M202 34l6-9 12 18 12-18 12 18 12-18 12 18 8-9"/></g>
<circle cx="364" cy="34" r="5" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><circle cx="364" cy="166" r="5" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>${arrow(292,20,334,20,'var(--c2)',2.5)}${arrow(364,152,364,48,'var(--c1)',2.5)}${arrow(92,130,92,70,'var(--red)',2.5)}
<text x="313" y="12" text-anchor="middle" font-size="14">I</text><text x="376" y="105" font-size="15">V</text><text x="102" y="105" font-size="15">E₀</text><text x="142" y="62" text-anchor="middle" font-size="14">jxₛ</text><text x="239" y="62" text-anchor="middle" font-size="14">rₐ</text>`;
// ベクトル図
fig('f-phasor','ベクトル図:電流と力率を動かして E₀ と δ の変化を見る',[['ph-i','電流 I',0,1.2,.05,1,f2],['ph-f','力率角 φ(正は遅れ)',-60,60,1,30,v=>deg(v)+' / cosφ '+Math.cos(v*RAD).toFixed(2)],['ph-x','同期リアクタンス xs',.3,1.8,.05,1,f2],['ph-r','電機子抵抗 ra',0,.15,.01,.02,f2]],(s,v)=>{
  const I=v['ph-i'],p=v['ph-f']*RAD,x=v['ph-x'],r=v['ph-r'],ix=I*Math.cos(p),iy=-I*Math.sin(p),a=[1+r*ix,r*iy],e=[a[0]-x*iy,a[1]+x*ix];
  const W=560,H=330,m=Math.max(1.35,e[0]+.35),hi=Math.max(e[1],-iy*-1,.2)+.2,lo=Math.min(0,iy,e[1])-.22,k=Math.min((W-40)/Math.max(m+.1,1.3),(H-20)/(hi-lo)),X=q=>30+q*k,Y=q=>H-10-(q-lo)*k,E=Math.hypot(...e),d=Math.atan2(e[1],e[0]);
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  s.innerHTML=arrow(X(0),Y(0),X(a[0]),Y(a[1]),'var(--sub)',2)+arrow(X(a[0]),Y(a[1]),X(e[0]),Y(e[1]),'var(--c3)',3)+arrow(X(0),Y(0),X(1),Y(0),'var(--c1)',4)+arrow(X(0),Y(0),X(ix),Y(iy),'var(--c2)',4)+arrow(X(0),Y(0),X(e[0]),Y(e[1]),'var(--red)',4)
   +`<path d="M${X(.3)} ${Y(0)}A${.3*k} ${.3*k} 0 0 ${d>0?0:1} ${X(.3*Math.cos(d))} ${Y(.3*Math.sin(d))}" fill="none" stroke="var(--ink)"/>${Math.abs(d)>.08?`<text x="${X(.35*Math.cos(d/2))}" y="${Y(.35*Math.sin(d/2))+5}" font-size="15">δ</text>`:''}
   <text x="${X(1)-4}" y="${Y(0)+(iy>0?20:-9)}" font-size="15" text-anchor="end">V</text>${I?`<text x="${X(ix)+9}" y="${Y(iy)+(iy>0?-6:16)}" font-size="15">I</text><text x="${X((a[0]+e[0])/2)+9}" y="${Y((a[1]+e[1])/2)+5}" font-size="15">jxₛI</text>`:''}<text x="${X(e[0])-6}" y="${Y(e[1])-10}" font-size="15" text-anchor="middle" font-weight="700">E₀</text>`;
  return[['E₀',E.toFixed(3)],['負荷角 δ',(d/RAD).toFixed(1)+'°'],['電圧変動率(飽和無視)',((E-1)*100).toFixed(1)+'%'],['P + jQ',`${ix.toFixed(2)} ${iy>0?'−':'+'} j${Math.abs(iy).toFixed(2)}`]]});

// 無負荷飽和曲線・短絡曲線
const c=1-1/1.12,iff=V=>V/1.12+c*V**7;
fig('f-occ','無負荷飽和曲線と三相短絡曲線',[['oc-k','短絡比 Ks',.5,1.5,.05,.8,f2]],(s,v)=>{const K=v['oc-k'],i2=1/K;
  plot(s,{x:[0,2.2],y:[0,1.6],xt:[0,.5,1,1.5,2],yt:[0,.5,1,1.5],xl:'界磁電流(If1 = 1)',yl:'端子電圧・電機子電流 [p.u.]',h:350,fx:x=>'If '+f2(x),
   s:[{d:[[0,0],[1.42,1.59]],c:'--sub',n:'ギャップ線',dash:1,w:1.6},{d:range(0,1.33,60,V=>[iff(V),V]),c:'--c1',n:'無負荷飽和曲線'},{d:[[0,0],[2.2,2.2*K]],c:'--c2',n:'三相短絡曲線'}],
   pts:[{x:1,y:1,n:'If1:定格電圧',drop:1,dx:-9,dy:-10,a:'end'},{x:1,y:K,n:'Is = '+f2(K)+' In',dx:10,dy:K>1?-8:18},{x:i2,y:1,n:'If2:定格電流',drop:1,dx:10,dy:K>.95?-26:18}]});
  return[['短絡比 Ks',f2(K)],['%Zs',(100/K).toFixed(1)+'%'],['Zs [p.u.]',f2(1/K)],['機械の性質',K>=.8?'鉄機械寄り':'銅機械寄り']]},[['--c1','無負荷飽和曲線'],['--c2','三相短絡曲線'],['--sub','ギャップ線(飽和がない場合)']]);

// 外部特性
fig('f-ext','負荷の力率で変わる外部特性曲線',[['ex-x','同期リアクタンス xs',.4,1.6,.05,1,f2]],(s,v)=>{const x=v['ex-x'],L=[['遅れ 0.8',.8,.6,'--c2'],['力率 1',1,0,'--c1'],['進み 0.8',.8,-.6,'--c3']],out=[];
  const S=L.map(([n,co,si,cl])=>{const E=Math.hypot(co,si+x);out.push([n+' の ε',((E-1)*100).toFixed(0)+'%']);const d=range(0,1.3,260,I=>[I,E*E<(x*I*co)**2?-1:-x*I*si+Math.sqrt(E*E-(x*I*co)**2)]).filter(p=>p[1]>0);return{n,c:cl,d}});
  plot(s,{x:[0,1.3],y:[0,2.6],xt:[0,.25,.5,.75,1,1.25],yt:[0,.5,1,1.5,2,2.5],xl:'電機子電流 [p.u.]',yl:'端子電圧 [p.u.]',s:S,pts:[{x:1,y:1,n:'定格点',drop:1,dy:-14}],fx:a=>'I '+f2(a)});return out},[['--c2','遅れ力率0.8'],['--c1','力率1'],['--c3','進み力率0.8']]);

// P-δ
fig('f-pd','電力・負荷角曲線:突極性の影響を見る',[['pd-e','起電力 E₀',.2,2,.05,1.5,f2],['pd-d','直軸 xd',.5,2,.05,1,f2],['pd-q','横軸 xq',.3,2,.05,.6,f2],['pd-p','機械入力 Pm',0,1.5,.05,.8,f2]],(s,v)=>{const E=v['pd-e'],xd=v['pd-d'],xq=Math.min(v['pd-q'],xd),Pm=v['pd-p'],a=E/xd,b=.5*(1/xq-1/xd),P=d=>a*Math.sin(d)+b*Math.sin(2*d);
  const pts=range(0,180,180,d=>[d,P(d*RAD)]),mx=pts.reduce((m,p)=>p[1]>m[1]?p:m),top=Math.max(2,Math.ceil(mx[1]*2.2)/2),op=pts.find(p=>p[1]>=Pm);
  plot(s,{x:[0,180],y:[-.5,top],xt:[0,45,90,135,180],yt:range(0,Math.floor(top),Math.floor(top),i=>i),xl:'負荷角 δ [°]',yl:'出力 [p.u.]',h:340,fx:x=>'δ '+deg(x),
   s:[{d:range(0,180,90,d=>[d,a*Math.sin(d*RAD)]),c:'--c1',n:'励磁による項',dash:1},{d:range(0,180,90,d=>[d,b*Math.sin(2*d*RAD)]),c:'--c3',n:'反作用の項',dash:1},{d:pts,c:'--red',n:'合計',w:3},{d:[[0,Pm],[180,Pm]],c:'--sub',n:'機械入力',w:1.5}],
   pts:[{x:mx[0],y:mx[1],n:'最大 '+f2(mx[1])},...(op?[{x:op[0],y:Pm,n:'運転点',drop:1,dx:10,dy:18}]:[])]});
  return[['最大出力の角度',mx[0]+'°'],['運転点 δ',op?op[0]+'°':'脱調'],['同期化力',op?f2(a*Math.cos(op[0]*RAD)+2*b*Math.cos(2*op[0]*RAD)):'—'],['Pmax / Pm',Pm?f2(mx[1]/Pm):'—']]},[['--red','合計'],['--c1','励磁による項'],['--c3','反作用(突極性)の項'],['--sub','機械入力']]);

// 内部相差角・系統側の相差角・力率角を同じ図で見分ける(円筒形 xs=1.0、母線電圧1.0)
fig('f-ang','同じ運転点で、3つの角を見分ける',[['an-p','有効電力 P',0,1.2,.05,.8,f2],['an-e','起電力 E₀(励磁)',.8,2.4,.05,1.7,f2],['an-x','変圧器・送電線のリアクタンス xe',0,.8,.05,.35,f2]],(s,v)=>{const P=v['an-p'],E=v['an-e'],xe=v['an-x'],x=1+xe,W=600,H=400,q=P*x/E;s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  if(q>=1){s.innerHTML=`<text x="${W/2}" y="${H/2-10}" text-anchor="middle" font-size="20" font-weight="700">この励磁では、この電力を送れません</text><text x="${W/2}" y="${H/2+20}" text-anchor="middle" font-size="16">相差角が90°を超え、同期を保てなくなります(脱調)</text>`;return[['相差角 δ₀','90°超']]}
  const D=Math.asin(q),e=[E*Math.cos(D),E*Math.sin(D)],I=[e[1]/x,-(e[0]-1)/x],t=[1-xe*I[1],xe*I[0]],im=Math.hypot(...I),aT=Math.atan2(t[1],t[0]),aI=Math.atan2(I[1],I[0]),di=D-aT,ph=aT-aI,ty=Math.max(e[1],t[1],I[1],.5)+.16,lo=Math.min(0,I[1])-.16,k=Math.min((W-90)/Math.max(e[0],1,t[0],.9),(H-30)/(ty-lo)),X=a=>44+a*k,Y=a=>H-14-(a-lo)*k,O=[X(0),Y(0)];
  const arc=(r,a,b,c,n,w)=>{if(Math.abs(b-a)<.03)return'';const m=(a+b)/2;return`<path d="M${O[0]+r*Math.cos(a)} ${O[1]-r*Math.sin(a)}A${r} ${r} 0 0 ${b>a?0:1} ${O[0]+r*Math.cos(b)} ${O[1]-r*Math.sin(b)}" fill="none" stroke="var(${c})" stroke-width="5"/><text x="${O[0]+(r+14)*Math.cos(m)}" y="${O[1]-(r+14)*Math.sin(m)+6}" font-size="17" font-weight="700" paint-order="stroke" stroke="var(--pane)" stroke-width="5">${n}</text>`},g=(a,n,dx,dy,an='start')=>`<text x="${X(a[0])+dx}" y="${Y(a[1])+dy}" font-size="15" text-anchor="${an}" paint-order="stroke" stroke="var(--pane)" stroke-width="4">${n}</text>`,R=k*.42;
  s.innerHTML=(xe?arrow(X(1),Y(0),X(t[0]),Y(t[1]),'var(--sub)',2):'')+arrow(X(t[0]),Y(t[1]),X(e[0]),Y(e[1]),'var(--sub)',2)+arrow(...O,X(1),Y(0),'var(--c4)',4)+(xe?arrow(...O,X(t[0]),Y(t[1]),'var(--c1)',4):'')+arrow(...O,X(e[0]),Y(e[1]),'var(--red)',4)+arrow(...O,X(I[0]),Y(I[1]),'var(--c2)',4)
   +arc(R*1.6,aT,D,'--red','δ')+(xe?arc(R*2.15,0,D,'--c4','δ₀'):'')+arc(R*.85,aI,aT,'--c2','φ')+g(e,'E₀(回転子の磁極)',-8,-12,e[0]>1.5?'end':'middle')+(xe?g(t,'V(発電機の端子)',10,-4,t[0]*k>W-210?'end':'start'):'')+g([1,0],xe?'無限大母線':'V = 母線',4,20)+g(I,'I',10,6);
  return[['負荷角 δ(内部相差角)',(di/RAD).toFixed(1)+'°'],['系統まで含む相差角 δ₀',(D/RAD).toFixed(1)+'°'],['力率角 φ',Math.abs(ph/RAD).toFixed(1)+'° '+(im<.02?'':ph>.005?'遅れ':ph<-.005?'進み':'同相')],['力率',Math.cos(ph).toFixed(2)],['端子から出る Q',(Math.hypot(...t)*im*Math.sin(ph)).toFixed(2)]]},[['--red','E₀ と δ'],['--c1','端子電圧 V'],['--c4','母線と δ₀'],['--c2','電流 I と φ']]);

// 短絡比と機械の体格
fig('f-body','短絡比で、機械の体格とばねの硬さが変わる',[['bo-k','短絡比 Ks',.5,1.5,.05,1,f2],['bo-p','かける負荷(有効電力)',0,1.2,.05,.8,f2]],(s,v)=>{const K=v['bo-k'],P=v['bo-p'],W=640,H=330,xs=1/K,E=Math.hypot(1+xs*.4359,xs*.9),d=Math.asin(clamp(P*xs/E,0,1)),ov=P*xs/E>=1,u=.86+.22*(K-.5),R=112*u,gp=4+12*K,ri=R*.8,ro=ri-gp,co=16+16*K,cx=160,cy=160;s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const mg=(n,r1,r2,c)=>Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45+n} ${cx} ${cy})"><rect x="${cx-11}" y="${cy-r1}" width="22" height="${r1-r2}" fill="var(${i%2?'--c1':'--red'})"/><rect x="${cx-11-co*.36}" y="${cy-r1+9}" width="${co*.36}" height="${(r1-r2)*.62}" fill="var(--c2)"/><rect x="${cx+11}" y="${cy-r1+9}" width="${co*.36}" height="${(r1-r2)*.62}" fill="var(--c2)"/></g>`).join('');
  const bx=470,by=158,L=96,za=d,sp=(x1,y1,x2,y2)=>{const n=13,dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,a=3+K*2;return'M'+range(0,n,n,i=>`${x1+dx*i/n+(i%2?1:-1)*(i&&i<n?a:0)*dy/l} ${y1+dy*i/n-(i%2?1:-1)*(i&&i<n?a:0)*dx/l}`).join('L')};
  s.innerHTML=`<circle cx="${cx}" cy="${cy}" r="${(R+ri)/2}" fill="none" stroke="var(--sub)" stroke-width="${R-ri}" opacity=".55"/><circle cx="${cx}" cy="${cy}" r="${ro-42*u}" fill="var(--sub)"/>${mg(0,ro,ro-44*u)}<circle cx="${cx}" cy="${cy}" r="${ri-gp/2}" fill="none" stroke="var(--ok)" stroke-width="${gp}" opacity=".5"/>
   <text x="${cx}" y="22" text-anchor="middle" font-size="16" font-weight="700">機械の体格(断面のイメージ)</text><text x="${cx}" y="306" text-anchor="middle" font-size="14">緑 = 空隙、だいだい = 界磁巻線の銅</text>
   <text x="${bx}" y="22" text-anchor="middle" font-size="16" font-weight="700">磁気のばね(回転子と固定子)</text><circle cx="${bx}" cy="${by}" r="${L+14}" fill="none" stroke="var(--line)" stroke-width="2"/><path d="M${bx} ${by}V${by-L}" stroke="var(--c1)" stroke-width="10" stroke-linecap="round"/><path d="M${bx} ${by}L${bx+L*Math.sin(za)} ${by-L*Math.cos(za)}" stroke="var(--red)" stroke-width="10" stroke-linecap="round"/>${d>.03?`<path d="${sp(bx,by-L*.82,bx+L*.82*Math.sin(za),by-L*.82*Math.cos(za))}" fill="none" stroke="var(--ink)" stroke-width="${(1.2+2.6*K).toFixed(1)}" stroke-linejoin="round"/>`:''}<circle cx="${bx}" cy="${by}" r="9" fill="var(--ink)"/><text x="${bx}" y="292" text-anchor="middle" font-size="17" font-weight="700">${ov?'ばねが伸び切った(脱調)':'ずれ δ = '+(d/RAD).toFixed(0)+'°'}</text><text x="${bx}" y="314" text-anchor="middle" font-size="14">太いばね = 短絡比が大きい</text>`;
  const ew=1-(1/K-.2)*.28;return[['短絡したまま流れ続ける電流','定格の'+K.toFixed(2)+'倍'],['同じ負荷でのずれ δ',ov?'脱調':(d/RAD).toFixed(0)+'°'],['ばねの硬さ(同期化力)',ov?'0':(E/xs*Math.cos(d)).toFixed(2)+' p.u./rad'],['定格・力率0.9の負荷を切ったときの電圧上昇','+'+((E-1)*100).toFixed(0)+'%(飽和無視)'],['重さの傾向',K<.75?'軽い':K<1.1?'中くらい':'重い']]});

// V曲線
fig('f-v','V曲線:出力一定で励磁を変える',[['v-x','同期リアクタンス xs',.6,1.6,.05,1,f2]],(s,v)=>{const x=v['v-x'],cols=['--c1','--c2','--c3'];
  const S=[0,.5,1].map((P,k)=>{const e0=Math.max(P*x,.001),d=range(e0,2.8,120,E=>{const sn=Math.min(1,P*x/E),Q=(E*Math.sqrt(1-sn*sn)-1)/x;return[E,Math.hypot(P,Q)]});return{d,c:cols[k],n:'P = '+P}});
  plot(s,{x:[0,2.8],y:[0,1.6],xt:[0,.5,1,1.5,2,2.5],yt:[0,.5,1,1.5],xl:'励磁(E₀)[p.u.]',yl:'電機子電流 [p.u.]',h:300,fx:a=>'E₀ '+f2(a),
   s:[...S,{d:range(.001,1.6,40,P=>[P*x,Math.hypot(P,1/x)]),c:'--sub',dash:1,w:1.6},{d:range(0,1.5,40,P=>[Math.hypot(1,P*x),P]),c:'--sub',dash:1,w:1.2}],pts:[{x:Math.hypot(1,x),y:1,n:'力率1',dy:22,dx:4}]});
  return[['P=1で力率1になる励磁',f2(Math.hypot(1,x))],['無負荷で電流0の励磁','1.00']]},[['--c1','P = 0'],['--c2','P = 0.5'],['--c3','P = 1'],['--sub','左:安定限界、中央:力率1の線']]);

// 可能出力曲線
fig('f-cap','可能出力曲線:どの制限で決まるか',[['ca-f','定格力率(遅れ)',.8,.95,.01,.9,f2],['ca-x','同期リアクタンス xs',.8,1.8,.05,1.2,f2]],(s,v)=>{const pf=v['ca-f'],x=v['ca-x'],q=Math.sqrt(1-pf*pf),c0=-1/x,R=Math.hypot(pf,q-c0),a0=Math.acos(pf);
  const field=range(0,Math.atan2(pf,q-c0),40,t=>[c0+R*Math.cos(t),R*Math.sin(t)]);const lim=Math.max(-.75,c0*.8),aL=Math.asin(pf);
  const arm=range(q,-Math.sqrt(1-pf*pf),30,Q=>[Q,Math.min(pf,Math.sqrt(1-Q*Q))]);
  const under=range(0,1,20,t=>[-Math.sqrt(1-pf*pf)+(lim+Math.sqrt(1-pf*pf))*t**.7,pf*(1-t)]);
  plot(s,{x:[-1.1,1.1],y:[0,1.15],xt:[-1,-.5,0,.5,1],yt:[0,.5,1],xl:'無効電力 Q [p.u.](左:進み / 右:遅れ)',yl:'有効電力 P [p.u.]',h:300,hover:false,
   fill:[{d:[...field,...arm,...under],c:'--c1'}],s:[{d:range(0,180,90,t=>[Math.cos(t*RAD),Math.sin(t*RAD)]),c:'--sub',dash:1,w:1.4,n:'電機子電流',at:[-.62,.88,'end']},{d:field,c:'--c2',w:3.5,n:'界磁',at:[field[14][0]+.04,field[14][1]]},{d:arm,c:'--c1',w:3.5,n:'原動機',at:[-.12,pf-.09]},{d:under,c:'--c3',w:3.5,n:'進み側',at:[under[13][0]-.05,under[13][1],'end']},{d:[[c0,0],[q,pf]],c:'--c2',w:1.2,dash:1}],pts:[{x:q,y:pf,n:'定格点',dy:-10}]});
  return[['遅れ側の限界 Q',f2(field[0][0])],['界磁の定格 E₀',f2(R*x)]]},[['--c2','界磁巻線の温度'],['--c1','原動機の出力'],['--c3','鉄心端部の過熱・安定度(概念)'],['--sub','電機子電流の限界(半径1)']]);

// 運転点を動かし、どの限界に先に当たるかを見る(定格力率0.9、xs=1.2)
fig('f-op','運転点を動かすと、先に当たる限界が変わる',[['op-p','有効電力 P',0,1.1,.01,.7,f2],['op-q','無効電力 Q(正は遅れ)',-1,1,.01,.2,f2]],(s,v)=>{const P=v['op-p'],Q=v['op-q'],pf=.9,x=1.2,q=Math.sqrt(1-pf*pf),c0=-1/x,R=Math.hypot(pf,q-c0),lim=Math.max(-.75,c0*.8),qb=p=>{const t=clamp(1-p/pf,0,1);return-q+(lim+q)*t**.7};
  const E=Math.hypot(1+x*Q,x*P),dl=Math.atan2(x*P,1+x*Q)/RAD,I=Math.hypot(P,Q),U=[['電機子巻線',I],['界磁巻線',E/(R*x)],['原動機の出力',P/pf],['鉄心端部・安定度',Q<0?Q/qb(Math.min(P,pf)):0]],m=U.reduce((a,b)=>b[1]>a[1]?b:a);
  const field=range(0,Math.atan2(pf,q-c0),40,t=>[c0+R*Math.cos(t),R*Math.sin(t)]),arm=range(q,-q,30,z=>[z,Math.min(pf,Math.sqrt(1-z*z))]),un=range(pf,0,20,p=>[qb(p),p]);
  plot(s,{x:[-1.1,1.1],y:[0,1.15],xt:[-1,-.5,0,.5,1],yt:[0,.5,1],xl:'無効電力 Q [p.u.](左:進み / 右:遅れ)',yl:'有効電力 P [p.u.]',h:320,hover:false,fill:[{d:[...field,...arm,...un],c:'--c1'}],s:[{d:range(0,180,60,t=>[c0+E/x*Math.cos(t*RAD),E/x*Math.sin(t*RAD)]),c:'--sub',w:1.6,dash:1},{d:[[-1.1,P],[1.1,P]],c:'--sub',w:1.6,dash:1},{d:field,c:'--c2',w:3.5},{d:arm,c:'--c1',w:3.5},{d:un,c:'--c3',w:3.5},{d:[[0,0],[Q,P]],c:'--red',w:2},{d:[[c0,0],[Q,P]],c:'--c2',w:1.6,dash:1}],pts:[{x:Q,y:P,n:m[1]>1.001?m[0]+'で超過':'運転できる',a:Q>.2?'end':'start',dx:Q>.2?-10:10}]});
  return[...U.map(([n,z])=>[n+'の使用率',(z*100).toFixed(0)+'%']),['負荷角 δ',1+x*Q<=0?'90°超':dl.toFixed(0)+'°'],['力率',I?(P/I).toFixed(2)+(Q<0?' 進み':' 遅れ'):'—']]},[['--c2','界磁(破線の長さが励磁)'],['--c1','電機子・原動機'],['--c3','鉄心端部・安定度(概念)'],['--red','皮相電力'],['--sub','励磁が一定の道(円弧)と、出力が一定の道(横線)']]);
{const N={'.9,.44':'2つの巻線を限度いっぱいまで使う点です。界磁・電機子・原動機の使用率が、そろって100%近くになります。','.7,.2':'どの限界にも余裕があります。無効電力の求めが増えても、右へ動けます。','.6,-.3':'励磁を弱め、系統の余った無効電力を吸っています。界磁は楽になりますが、負荷角が大きくなり、安定の余裕が減ります。','0,.7':'有効電力がほぼ0で、無効電力だけを出しています。出力がなくても、界磁の使用率は高くなります。','0,-.5':'無効電力だけを吸っています。負荷角はほぼ0ですが、励磁が弱いので、低励磁制限に注意します。','.5,.75':'皮相電力は定格より小さいのに、界磁巻線が限度を超えます。力率が悪いと、MVAに余裕があっても運転できないことがあります。'};
$('op-b').onclick=e=>{const d=e.target.dataset.q;if(!d)return;const v=d.split(',');['op-p','op-q'].forEach((i,j)=>{$(i).value=v[j];$(i).dispatchEvent(new Event('input',{bubbles:true}))});$('op-w').textContent=N[d];[...$('op-b').children].forEach(b=>b.setAttribute('aria-pressed',b===e.target))};for(const i of['op-p','op-q'])$(i).addEventListener('input',e=>{if(e.isTrusted){$('op-w').textContent='';[...$('op-b').children].forEach(b=>b.setAttribute('aria-pressed',false))}})}

// 並行運転の負荷分担
fig('f-droop','速度調定率と負荷分担:2台とも定格100 MW、初期値50 MWずつ',[['dr-a','A機の調定率 [%]',2,8,.5,3],['dr-b','B機の調定率 [%]',2,8,.5,5],['dr-l','負荷の増加 [MW]',-80,80,5,40]],(s,v)=>{const a=v['dr-a'],b=v['dr-b'],L=v['dr-l'],k=100/(a/2)+100/(b/2),df=-L/k,pa=50-df*100/(a/2),pb=50-df*100/(b/2),f=50+df;
  plot(s,{x:[0,110],y:[47,53],xt:[0,25,50,75,100],yt:[47,48,49,50,51,52,53],xl:'出力 [MW]',yl:'周波数 [Hz]',h:310,fx:x=>x.toFixed(0)+' MW',
   s:[{d:[0,110].map(p=>[p,50-(p-50)*a/200]),c:'--c1',n:'A機'},{d:[0,110].map(p=>[p,50-(p-50)*b/200]),c:'--c2',n:'B機'},{d:[[0,f],[110,f]],c:'--sub',n:'',dash:1,w:1.4}],
   pts:[{x:pa,y:f,n:'A',dy:-10,dx:4},{x:pb,y:f,n:'B',dy:a===b?22:-10,dx:a===b?-12:4}]});
  return[['A機の出力',pa.toFixed(1)+' MW'],['B機の出力',pb.toFixed(1)+' MW'],['周波数',f.toFixed(2)+' Hz']]},[['--c1','A機'],['--c2','B機']]);

// 突発短絡
fig('f-sc','突発短絡電流(無負荷・定格電圧から短絡)',[['sc-a','短絡の位相',0,90,5,0,v=>deg(v)+(v===0?'(電圧零)':v===90?'(電圧最大)':'')],['sc-2','初期過渡 xd″',.12,.3,.01,.2,f2],['sc-1','過渡 xd′',.22,.5,.01,.3,f2]],(s,v)=>{const x2=v['sc-2'],x1=Math.max(v['sc-1'],x2+.02),xd=1,al=v['sc-a']*RAD,ac=t=>(1/x2-1/x1)*Math.exp(-t/.035)+(1/x1-1/xd)*Math.exp(-t/1.2)+1/xd,dc=t=>Math.SQRT2/x2*Math.cos(al)*Math.exp(-t/.12),i=t=>-Math.SQRT2*ac(t)*Math.cos(100*Math.PI*t+al)+dc(t);
  const w=range(0,.4,800,t=>[t,i(t)]),pk=w.reduce((m,p)=>Math.abs(p[1])>Math.abs(m[1])?p:m);
  plot(s,{x:[0,.4],y:[-13,21],xt:[0,.1,.2,.3,.4],yt:[-10,0,10,20],xl:'時間 [s]',yl:'電流の瞬時値 [p.u.]',h:340,fx:t=>(t*1000).toFixed(0)+' ms',
   s:[{d:w,c:'--c1',n:'短絡電流',w:1.8},{d:range(0,.4,100,t=>[t,dc(t)]),c:'--c2',n:'直流分'},{d:range(0,.4,100,t=>[t,dc(t)+Math.SQRT2*ac(t)]),c:'--sub',dash:1,w:1.3},{d:range(0,.4,100,t=>[t,dc(t)-Math.SQRT2*ac(t)]),c:'--sub',dash:1,w:1.3}],pts:[{x:pk[0],y:pk[1],n:'最大波高 '+pk[1].toFixed(1)}]});
  return[['初期の交流実効値',f2(1/x2)],['過渡の交流実効値',f2(1/x1)],['持続短絡電流',f2(1/xd)]]},[['--c1','短絡電流'],['--c2','直流分'],['--sub','包絡線']]);

// 三相それぞれの電流
fig('f-sc3','三相を並べると、直流分の入り方が相ごとに違う',[['s3-a','a相の短絡の位相',0,180,5,0,deg],['s3-t','直流分の時定数 Ta [s]',.03,.3,.01,.12,f2]],(s,v)=>{const al=v['s3-a']*RAD,Ta=v['s3-t'],ac=t=>(1/.2-1/.3)*Math.exp(-t/.035)+(1/.3-1)*Math.exp(-t/1.2)+1,q=k=>t=>Math.SQRT2*(-ac(t)*Math.cos(100*Math.PI*t+al-k*120*RAD)+5*Math.cos(al-k*120*RAD)*Math.exp(-t/Ta));
  plot(s,{x:[0,.2],y:[-15,15],xt:[0,.05,.1,.15,.2],yt:[-15,-10,-5,0,5,10,15],xl:'時間 [s]',yl:'電流 [p.u.]',h:320,fx:t=>(t*1000).toFixed(0)+' ms',s:['a','b','c'].map((n,k)=>({d:range(0,.2,500,t=>[t,q(k)(t)]),c:['--c1','--c2','--c3'][k],n:n+'相',w:2}))});
  return['a','b','c'].map((n,k)=>[n+'相の直流分の初期値',(5*Math.SQRT2*Math.cos(al-k*120*RAD)).toFixed(1)])},[['--c1','a相'],['--c2','b相'],['--c3','c相']]);
// 片対数で3つの成分に分ける。遮断時の電流
fig('f-scl','片対数で描くと、3つの成分に分けられる',[['sl-t','遮断するまでの時間 [s]',.02,1.5,.01,.1,f2],['sl-2','短絡初期過渡時定数 Td″ [s]',.02,.08,.005,.035,v=>v.toFixed(3)],['sl-1','短絡過渡時定数 Td′ [s]',.4,2,.1,1.2,v=>v.toFixed(1)]],(s,v)=>{const a=1/.2-1/.3,b=1/.3-1,T2=v['sl-2'],T1=v['sl-1'],t=v['sl-t'],lg=Math.log10,A=q=>a*Math.exp(-q/T2),B=q=>b*Math.exp(-q/T1),I=A(t)+B(t)+1,dc=5*Math.SQRT2*Math.exp(-t/.12);
  plot(s,{x:[0,1.5],y:[-1.3,1],xt:[0,.25,.5,.75,1,1.25,1.5],yt:[-1,lg(.3),0,lg(3),1],yf:q=>+(10**q).toFixed(1),xl:'時間 [s]',yl:'交流分の実効値 [p.u.](対数目盛)',h:340,fx:q=>q.toFixed(2)+' s',
   s:[{d:range(0,1.5,200,q=>[q,lg(A(q)+B(q)+1)]),c:'--red',n:'全体',w:3},{d:range(0,1.5,200,q=>[q,lg(A(q))]),c:'--c3',n:'初期過渡分'},{d:range(0,1.5,60,q=>[q,lg(B(q))]),c:'--c1',n:'過渡分'},{d:[[0,0],[1.5,0]],c:'--c2',n:'定常分'}],pts:[{x:t,y:lg(I),n:I.toFixed(2)+' p.u.',drop:1}]});
  return[['遮断時の交流分',I.toFixed(2)],['遮断時の直流分(最大の相)',dc.toFixed(2)],['直流分を含む実効値',Math.hypot(I,dc).toFixed(2)]]},[['--red','全体'],['--c3','初期過渡分(直線の傾きが −1/Td″)'],['--c1','過渡分(−1/Td′)'],['--c2','定常分']]);

// 等面積法
fig('f-eac','等面積法:遮断角 δc を動かす',[['ea-c','遮断角 δc',20,160,1,60,deg],['ea-p','機械入力 Pm',.3,1.6,.05,1,f2]],(s,v)=>{const P1=2,P3=1.6,Pm=Math.min(v['ea-p'],1.55),d0=Math.asin(Pm/P1),du=Math.PI-Math.asin(Pm/P3),cr=Math.acos((Pm*(du-d0)+P3*Math.cos(du))/P3),dc=Math.max(v['ea-c']*RAD,d0),D=1/RAD;
  const A1=Pm*(dc-d0),A=(p,q)=>P3*(Math.cos(p)-Math.cos(q))-Pm*(q-p);let dm=dc;while(dm<du&&A(dc,dm)<A1)dm+=.002;const ok=dc<=cr;
  const base=[[d0*D,Pm],[dc*D,Pm],[dc*D,0],[d0*D,0]],dec=dc<du?[...range(dc,dm,60,d=>[d*D,P3*Math.sin(d)]),[dm*D,Pm],[dc*D,Pm]]:[];
  plot(s,{x:[0,180],y:[0,2.2],xt:[0,45,90,135,180],yt:[0,.5,1,1.5,2],xl:'相差角 δ [°]',yl:'電力 [p.u.]',h:340,fx:x=>'δ '+deg(x),fill:[{d:base,c:'--red'},...(dec.length?[{d:dec,c:'--c1'}]:[])],
   s:[{d:range(0,180,90,d=>[d,P1*Math.sin(d*RAD)]),c:'--c3',n:'故障前'},{d:range(0,180,90,d=>[d,P3*Math.sin(d*RAD)]),c:'--c1',n:'遮断後'},{d:[[0,Pm],[180,Pm]],c:'--sub',n:'機械入力',w:1.5}],
   pts:[{x:d0*D,y:Pm,n:'δ0',dx:-20},{x:dc*D,y:P3*Math.sin(dc),n:'δc'},{x:dm*D,y:P3*Math.sin(dm),n:ok?'最大 δm':'δu',dy:18,dx:6}]});
  return[['判定',ok?'安定':'脱調'],['臨界遮断角',(cr*D).toFixed(1)+'°'],['加速面積',A1.toFixed(2)],[ok?'最大相差角':'得られる減速面積',ok?(dm*D).toFixed(0)+'°':Math.max(0,A(dc,du)).toFixed(2)]]},[['--c3','故障前'],['--c1','遮断後'],['--red','加速面積']]);

$('forms').innerHTML=[['同期速度','N_s=\\dfrac{120f}{p}\\ [\\mathrm{min^{-1}}]','回転子(と回転磁界)が回る速さです。周波数 $f$ に比例し、極数 $p$ が多いほど遅くなります。$p$ は極の総数(N極とS極の数の合計)です。50 Hz・24極なら250 min⁻¹です。'],
['無負荷誘導起電力(1相)','E_0=4.44k_wfn\\phi','1相の巻線に生じる電圧の実効値です。周波数 $f$、直列の巻数 $n$、1極の磁束 $\\phi$ に比例します。4.44は $\\dfrac{2\\pi}{\\sqrt2}$ で、正弦波の最大値を実効値に直す数です。$k_w=k_dk_p$ は巻き方による目減りの割合です。'],
['分布巻係数・短節巻係数','k_d=\\dfrac{\\sin\\dfrac{\\pi}{2m}}{q\\sin\\dfrac{\\pi}{2mq}},\\quad k_p=\\sin\\dfrac{\\beta\\pi}{2}','$k_d$ は、1相のコイルを $q$ 個の溝に分けたとき、各溝の電圧の位相が少しずつずれて、足し合わせが単純な和より小さくなる割合です($m$ は相数)。$k_p$ は、コイルの幅を極の間隔より短く($\\beta\\lt 1$)したときの目減りです。どちらも1より少し小さくなる代わりに、高調波を大きく減らします。'],
['同期インピーダンス(1相)','Z_s=\\dfrac{V_n}{\\sqrt3I_s}','無負荷で定格電圧 $V_n$(線間)を出す界磁電流のまま、端子を三相短絡したときの電流 $I_s$ から求めます。発電機の内部の、1相あたりのインピーダンスです。$\\sqrt3$ で割るのは、線間電圧を相電圧に直すためです。'],
['単位法への換算','Z_{pu}=Z_s\\dfrac{S_n}{V_n^2}=\\dfrac1{K_s}','$Z_s$ を基準インピーダンス $\\dfrac{V_n^2}{S_n}$ で割り、容量の違う機械どうしを比べられるようにします。単位法の同期インピーダンスは、短絡比 $K_s$ の逆数です。$K_s$ が大きい(インピーダンスが小さい)ほど、電圧変動が小さく安定度が高い反面、機械が大きく重くなります。'],
['電圧変動率','\\varepsilon=\\dfrac{V_0-V_n}{V_n}\\times100','定格負荷から負荷を切り離したとき、端子電圧がどれだけ上がるかの割合です。$V_0$ は界磁電流を変えずに無負荷にしたときの電圧、$V_n$ は定格電圧です。'],
['三相出力(線間電圧)','P=\\dfrac{VE_0}{x_s}\\sin\\delta','系統へ送る有効電力です。$V$ は端子電圧、$E_0$ は誘導起電力(どちらも線間)、$x_s$ は同期リアクタンス、$\\delta$ は2つの電圧の位相差(負荷角)です。$\\delta=90^\\circ$ で最大になり、それを超えると同期を保てません。'],
['無効電力(線間電圧)','Q=\\dfrac{VE_0\\cos\\delta-V^2}{x_s}','系統へ送る無効電力です。励磁を強めて $E_0\\cos\\delta>V$ になると正(遅れの無効電力を送り、電圧を支える)、弱めると負(系統から無効電力を受け取る)になります。'],
['同期化力','\\dfrac{dP}{d\\delta}=\\dfrac{VE_0}{x_s}\\cos\\delta','負荷角が少しずれたとき、出力がどれだけ変わるか、つまり元の角度へ引き戻そうとする力の強さです。$\\delta$ が小さいほど大きく、$90^\\circ$ で0になります。'],
['トルク','T=\\dfrac{60P}{2\\pi N_s}','出力 $P$ [W] を角速度 $\\omega=\\dfrac{2\\pi N_s}{60}$ [rad/s] で割ったものです。同じ出力なら、回転が遅い機械ほど大きなトルクが必要で、機械も大きくなります。'],
['水車の出力','P=9.8QH\\eta\\ [\\mathrm{kW}]','流量 $Q$ [m³/s] の水が、有効落差 $H$ [m] を下るときに毎秒失う位置エネルギー $\\rho gQH$ に、効率 $\\eta$ を掛けたものです。水の密度1000 kg/m³と $g=9.8$ をまとめて、kW単位で9.8になります。'],
['速度変動率','\\delta_N=\\dfrac{N_{max}-N_n}{N_n}\\times100','全負荷を急に遮断したとき、回転速度が定格 $N_n$ から最大 $N_{max}$ までどれだけ上がるかの割合です。調速機の閉じる速さと、回転部の慣性で決まります。'],
['単位慣性定数','H=\\dfrac{\\dfrac12J\\omega^2}{S_n}\\ [\\mathrm s]','定格回転のときに回転部が持つ運動エネルギーを、定格容量で割ったものです。そのエネルギーだけで定格出力を何秒出せるかを表し、大きいほど回転速度が変わりにくくなります。$J$ は慣性モーメントです。'],
['臨界遮断角(故障中の出力0)','\\cos\\delta_c=\\dfrac{P_m(\\delta_u-\\delta_0)+P_3\\cos\\delta_u}{P_3}','等面積法から求めます。この角度 $\\delta_c$ までに故障を取り除けば、脱調しません。$P_m$ は機械入力、$\\delta_0$ は故障前の負荷角、$P_3$ は故障除去後の最大電力、$\\delta_u$ は故障除去後の不安定な釣り合いの角度($180^\\circ$ から安定な角度を引いた値)です。'],
['三相全波サイリスタ整流','E_d=1.35V_2\\cos\\alpha','サイリスタ励磁装置が出す直流電圧の平均です。$V_2$ は交流側の線間電圧、$\\alpha$ は点弧角です。1.35は $\\dfrac{3\\sqrt2}{\\pi}$ です。$\\alpha$ を遅らせると電圧が下がり、$90^\\circ$ を超えると負になって界磁を速く弱められます(逆励磁)。']].map(([n,t,m])=>`<div><span>${n}</span>${tex('$$'+t+'$$')}<p class="fm">${tex(m)}</p></div>`).join('');
}
