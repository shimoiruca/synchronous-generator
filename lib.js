// 共通部品: 数式、ページ切り替え、スライダー、グラフ
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),RAD=Math.PI/180;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

// $…$ / $$…$$ をKaTeXで描く(読み込めないときは式をそのまま表示)
function tex(s){
  const r=(t,d)=>{const q=t.replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&');
    try{return katex.renderToString(q,{displayMode:d,throwOnError:false})}catch{return '<code>'+t+'</code>'}};
  return s.replace(/\$\$([\s\S]+?)\$\$/g,(_,t)=>r(t,true)).replace(/\$([^$]+?)\$/g,(_,t)=>r(t,false));
}
document.querySelectorAll('#theory p,#theory li,#theory td,#theory .key,#p-simulator p,#p-simulator .key,#p-governor p,#p-governor .key,#wv-top p,#w-hill p,#w-hill .key,#p-runner p,#p-runner .key,#p-oilunit p,#p-oilunit .key,#oh-top p,#oh-top .key,#p-rotor .key,#p-exciter .key').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tex(e.innerHTML)});
document.querySelectorAll('#theory div,#p-simulator .duo>div,#p-governor .duo>div,#wv-top .duo>div').forEach(e=>[...e.childNodes].forEach(n=>{
  if(n.nodeType===3&&n.data.includes('$$')){const s=document.createElement('div');s.innerHTML=tex(n.data);n.replaceWith(s)}}));

// ページ切り替え(#model など)。表示中のページだけ描画を回す
const pages=['home','model','stator','rotor','exciter','theory','simulator','governor','exam','sequence','oilunit','fault','runner','gate','valve','kaplan','pump','bearing','care','yard','water','study','numbers','voice'],ALIAS={drill:'e-drill',review:'e-rev',mock:'e-mock'},onShow={};let cur='';
function route(){
  const[h,tk]=location.hash.slice(1).split('~'),top=pages.includes(h)||h in ALIAS,e=$(ALIAS[h]||h),q=pages.includes(h)?h:(e?.closest('.page')?.id||'p-home').slice(2),p=pages.includes(q)?q:'home',sec=!top&&e?.closest('.page')&&e;
  if(p!==cur){cur=p;if(p!=='home'&&p!=='voice')store.set('syncgen-last',p);pages.forEach(n=>{$('p-'+n).hidden=n!==p});
    document.querySelectorAll('header.top nav a').forEach(a=>a.hash==='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    scrollTo(0,0);onShow[p]?.();dispatchEvent(new Event('resize'))}
  if(sec){window.deckGo?.(sec);if(!document.documentElement.classList.contains('one'))sec.scrollIntoView()}
  if(tk!=null)window.deckTab?.(p,h,tk);
}
addEventListener('hashchange',route);

// スライダー群 [id,名前,最小,最大,刻み,初期値,表示関数]
function sliders(box,list,fn){
  box.insertAdjacentHTML('beforeend',list.map(([id,n,a,b,s,v])=>`<label for="${id}">${n} <output id="${id}-v"></output><input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`).join(''));
  const val={},up=()=>{list.forEach(([id,,,,,,f])=>{val[id]=+$(id).value;$(id+'-v').textContent=f?f(val[id]):val[id]});fn(val)};
  list.forEach(([id])=>$(id).addEventListener('input',up));up.val=val;return up;
}
const range=(a,b,n,f)=>Array.from({length:n+1},(_,i)=>f(a+(b-a)*i/n));

// 折れ線グラフ。o={x,y,xt,yt,xl,yl,s:[{d,c,n,at,dash}],fill,pts,h,hover,fx}
function plot(svg,o){
  const W=Math.max(280,svg.clientWidth||600),H=window.plotH?.(svg)||o.h||320,L=46,R=14,xx=H<165,T=xx?21:24,sm=H<200,B=xx?20:sm?35:44,xs=o.xf&&W<400?11:13;
  const X=v=>L+(v-o.x[0])/(o.x[1]-o.x[0])*(W-L-R),Y=v=>H-B-(v-o.y[0])/(o.y[1]-o.y[0])*(H-T-B);
  if(sm)o.pts?.forEach(p=>{if(p.dy===26){p.dy=-14;p.dx=10}});
  const P=d=>d.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('');
  const cid=svg.id+'c';svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px';
  svg.innerHTML=`<clipPath id="${cid}"><rect x="${L}" y="${T}" width="${W-L-R}" height="${H-T-B}"/></clipPath>`
   +o.yt.filter((v,i)=>i%2===0||(H-T-B)/o.yt.length>13).map(v=>`<path d="M${L} ${Y(v)}H${W-R}" stroke="var(--${v===0?'sub':'grid'})"/><text class="s" x="${L-7}" y="${Y(v)+4}" font-size="13" text-anchor="end">${o.yf?o.yf(v):v}</text>`).join('')
   +o.xt.map(v=>`<text class="s" x="${X(v)}" y="${H-B+(sm?14:18)}" font-size="${xs}" text-anchor="middle">${o.xf?o.xf(v):v}</text>`).join('')
   +(o.x[0]<0?`<path d="M${X(0)} ${T}V${H-B}" stroke="var(--sub)"/>`:'')
   +`<text class="s" x="${W-R}" y="${xx?T+11:H-(sm?4:5)}" font-size="${xx?12:13}" text-anchor="end">${o.xl}</text><text class="s" x="4" y="${xx?11:13}" font-size="${xx?12:13}">${o.yl}</text><g clip-path="url(#${cid})">`
   +(o.fill||[]).map(f=>`<path d="${P(f.d)}Z" fill="var(${f.c})" opacity=".28"/>`).join('')
   +(o.s||[]).map(s=>`<path d="${P(s.d)}" fill="none" stroke="var(${s.c})" stroke-width="${s.w||2.4}" stroke-linejoin="round" ${s.dash?'stroke-dasharray="6 5"':''}/>`).join('')+'</g>'
   +(o.s||[]).filter(s=>s.at).map(s=>`<text x="${X(s.at[0])}" y="${Y(s.at[1])}" font-size="13.5" text-anchor="${s.at[2]||'start'}">${s.n}</text>`).join('')
   +(o.pts||[]).map(p=>`${p.drop?`<path d="M${X(p.x)} ${Y(p.y)}V${H-B}${p.drop>1?`M${X(p.x)} ${Y(p.y)}H${L}`:''}" stroke="var(--sub)" stroke-dasharray="3 4"/>`:''}<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5.5" fill="var(--red)" stroke="var(--pane)" stroke-width="2"/><text x="${X(p.x)+(p.dx??9)}" y="${clamp(Y(p.y)+(p.dy??-9),T+8,H-B-5)}" font-size="13.5" text-anchor="${p.a||'start'}" font-weight="700" paint-order="stroke" stroke="var(--pane)" stroke-width="4">${p.n||''}</text>`).join('')
   +`<path class="xh" stroke="var(--ink)" opacity=".5"/>`;
  if(o.hover===false)return;
  const host=svg.parentElement;host.style.position='relative';let tip=svg.nextElementSibling;if(!tip?.classList.contains('tip')){tip=document.createElement('div');tip.className='tip';tip.hidden=true;svg.after(tip)}
  svg.onpointermove=e=>{const b=svg.getBoundingClientRect(),px=clamp(e.clientX-b.left,L,W-R),x=o.x[0]+(px-L)/(W-L-R)*(o.x[1]-o.x[0]);
    const rows=o.s.filter(s=>s.n&&!s.nohover).map(s=>{const i=s.d.findIndex((p,k)=>k&&(s.d[k-1][0]-x)*(p[0]-x)<=0);if(i<1)return'';const[a,c]=[s.d[i-1],s.d[i]],y=c[0]===a[0]?c[1]:a[1]+(c[1]-a[1])*(x-a[0])/(c[0]-a[0]);return`<br>${s.n} ${o.yf?(10**y).toFixed(2):y.toFixed(2)}`}).join('');
    svg.querySelector('.xh').setAttribute('d',`M${px} ${T}V${H-B}`);tip.innerHTML=`${o.fx?o.fx(x):x.toFixed(2)}${rows}`;tip.hidden=false;
    tip.style.top=svg.offsetTop+T+'px';const lx=svg.offsetLeft+px;tip.style.left=(px>W/2?lx-tip.offsetWidth-12:lx+12)+'px'};
  svg.onpointerleave=()=>{tip.hidden=true;svg.querySelector('.xh').removeAttribute('d')};
}
// 学習の記録。正解するほど次の復習までの間隔を延ばす(0,1,3,7,14,30日)
// 分野名は日本語のまま保存し、英語表示のときは map で置き換える
const LOG={map:{},ti:{},d:store.get('syncgen-log',null)||{cats:{},items:{},days:{}},save(){store.set('syncgen-log',this.d)},
 add(c,k,ok,ti){c=Object.keys(this.map).find(j=>this.map[j]===c)||c;const D=this.d,t=Date.now(),a=D.cats[c]??=[0,0],i=D.items[k]??={b:0,n:0};a[0]++;a[1]+=ok?1:0;i.c=c;i.ti=ti;i.ok=ok?1:0;i.n++;i.b=ok?Math.min(5,i.b+1):0;i.due=t+[0,1,3,7,14,30][i.b]*864e5-(i.b?288e5:0);const y=new Date(t).toLocaleDateString('sv');D.days[y]=(D.days[y]||0)+1;this.save()}};
// 矢印
const arrow=(x1,y1,x2,y2,c,w=3)=>{const a=Math.atan2(y2-y1,x2-x1),l=Math.hypot(x2-x1,y2-y1);if(l<2)return'';const h=Math.min(12,l*.6),q=(t,k)=>`${x2-k*Math.cos(a+t)} ${y2-k*Math.sin(a+t)}`;
  return`<path d="M${x1} ${y1}L${x2-h*.7*Math.cos(a)} ${y2-h*.7*Math.sin(a)}" stroke="${c}" stroke-width="${w}"/><path d="M${x2} ${y2}L${q(.42,h)}L${q(-.42,h)}Z" fill="${c}"/>`};

// 表示する言語の切り替え。記録と開いているページはそのまま残す
$('lang').onclick=()=>{const l=LANG==='en'?'ja':'en';try{localStorage.setItem('syncgen-lang',l)}catch{}window.name='syncgen-'+l;
  if(/[?&]lang=/.test(location.search))try{history.replaceState(null,'',location.pathname+location.hash)}catch{}
  location.reload()};
// 上のメニューの高さを、固定する操作欄の位置に使う
{const h=document.querySelector('header.top'),f=()=>document.documentElement.style.setProperty('--hh',h.offsetHeight+'px');f();new ResizeObserver(f).observe(h)}
// 3Dの拡大・縮小: ホイール、2本指、ボタン。動かした後は、画面の大きさが変わっても見ている所を保つ
// 3Dの描画は、サイト全体で1つのWebGLの枠を使い回す。ブラウザは同時に持てる枠の数に上限があり、
// 画面ごとに作ると、先に開いた3Dが消えることがある。各画面は2Dのキャンバスを持ち、描いた絵を写し取る
const GLV=T=>{const G=GLV.g||(GLV.g=Object.assign(new T.WebGLRenderer({antialias:true,alpha:true}),{localClippingEnabled:true})),cv=document.createElement('canvas'),cx=cv.getContext('2d');let pr=1,w=2,h=2;
 const o={domElement:cv,outputEncoding:T.sRGBEncoding,toneMapping:T.ACESFilmicToneMapping,toneMappingExposure:1,setPixelRatio(v){pr=v},setSize(a,b){w=Math.max(1,Math.floor(a));h=Math.max(1,Math.floor(b));const W=Math.floor(w*pr),H=Math.floor(h*pr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}},
  render(sc,cam){if(GLV.w!==w||GLV.h!==h||GLV.p!==pr){G.setPixelRatio(pr);G.setSize(w,h,false);GLV.w=w;GLV.h=h;GLV.p=pr}G.outputEncoding=o.outputEncoding;G.toneMapping=o.toneMapping;G.toneMappingExposure=o.toneMappingExposure;if(typeof WTR!=='undefined')WTR.ph.value=performance.now()/1000%3600;sc.userData.rl?.();G.render(sc,cam);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(G.domElement,0,0)}};return o};
const zoom3d=(box,cam,ctl,home)=>{ctl.enableZoom=ctl.enablePan=true;ctl.zoomSpeed=1.1;let d0=10;const o={moved:false,base(d){d0=d;ctl.minDistance=d*.08;ctl.maxDistance=d*3},fit(){const d=cam.position.distanceTo(ctl.target);if(d>ctl.maxDistance)ctl.maxDistance=d}};
  ctl.addEventListener('start',()=>o.moved=true);const b=document.createElement('div');b.className='z3';b.setAttribute('role','group');b.setAttribute('aria-label',LANG==='en'?'3D zoom':'3Dの拡大と縮小');b.innerHTML=(LANG==='en'?['Zoom in','Zoom out','Reset']:['拡大','縮小','標準']).map((n,i)=>`<button type="button" data-z="${[1,-1,0][i]}" aria-label="${n}">${['＋','−',n][i]}</button>`).join('');box.append(b);
  b.onclick=e=>{const z=e.target.dataset.z;if(z===undefined)return;if(z==='0'){o.moved=false;home();return}o.moved=true;ctl.dispatchEvent({type:'start'});const v=cam.position.clone().sub(ctl.target),l=v.length(),n=clamp(l*(z==='1'?.8:1.25),ctl.minDistance,ctl.maxDistance);cam.position.copy(ctl.target).add(v.multiplyScalar(n/l));cam.updateProjectionMatrix();o.draw?.()};return o};
// スマホでのスライダー操作。横に動かしたらスライダーが受け取り、画面をスクロールさせない。
// つまみをぴったり押さえなくても、線の上のどこからでも動かせる。画面の下に固定した欄(#one-b)では、触れた時点で受け取る
{let d=null;const put=(e,x)=>{const r=e.getBoundingClientRect(),lo=+(e.min||0),hi=+(e.max||100),v=e.value;e.value=lo+(hi-lo)*clamp((x-r.left-10)/(r.width-20),0,1);if(e.value!==v)e.dispatchEvent(new Event('input',{bubbles:true}))};
// 縦に払ったときはスクロールなので、触れたときに変わった値を元へ戻す
const back=()=>{const e=d.e,v=d.v,f=()=>{if(e.value!==v){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}};f();setTimeout(f,0)};
const take=x=>{d.on=true;d.e.focus({preventScroll:true});put(d.e,x)};
addEventListener('touchstart',ev=>{d=null;if(ev.touches.length!==1||!ev.target.closest)return;const bar=ev.target.closest('#one-b'),e=ev.target.closest('input[type=range]')||(bar&&ev.target.closest('label')?.querySelector('input[type=range]'));if(!e||e.disabled)return;const t=ev.touches[0];d={e,x:t.clientX,y:t.clientY,on:false,v:e.value};if(bar){if(ev.cancelable)ev.preventDefault();if(ev.target===e)take(t.clientX)}},{passive:false,capture:true});
addEventListener('touchmove',ev=>{if(!d||d.up)return;const t=ev.touches[0],x=Math.abs(t.clientX-d.x),y=Math.abs(t.clientY-d.y);if(!d.on){if(y>8&&y>x&&!d.e.closest('#one-b')){d.up=true;back();return}if(x<5||x<y)return}if(ev.cancelable)ev.preventDefault();if(d.on)put(d.e,t.clientX);else take(t.clientX)},{passive:false,capture:true});
const end=()=>{if(d?.up)back();if(d?.on&&d.e.value!==d.v)d.e.dispatchEvent(new Event('change',{bubbles:true}));if(d?.on)d.e.blur();d=null};addEventListener('touchend',end,true);addEventListener('touchcancel',end,true)}
