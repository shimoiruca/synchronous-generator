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
document.querySelectorAll('#theory p,#theory li,#theory td,#theory .key,#p-simulator p,#p-simulator .key,#w-hill p,#w-hill .key,#p-runner p,#p-runner .key,#p-oilunit p,#p-oilunit .key,#oh-top p,#oh-top .key,#p-rotor .key,#p-exciter .key').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tex(e.innerHTML)});
document.querySelectorAll('#theory div,#p-simulator .duo>div').forEach(e=>[...e.childNodes].forEach(n=>{
  if(n.nodeType===3&&n.data.includes('$$')){const s=document.createElement('div');s.innerHTML=tex(n.data);n.replaceWith(s)}}));

// ページ切り替え(#model など)。表示中のページだけ描画を回す
const pages=['home','model','stator','rotor','exciter','theory','simulator','exam','sequence','oilunit','fault','runner','gate','valve','kaplan'],ALIAS={numbers:'e-no',drill:'e-drill',review:'e-rev'},onShow={};let cur='';
function route(){
  const h=location.hash.slice(1),top=pages.includes(h)||h in ALIAS,e=$(ALIAS[h]||h),q=pages.includes(h)?h:(e?.closest('.page')?.id||'p-home').slice(2),p=pages.includes(q)?q:'home',sec=!top&&e?.closest('.page')&&e;
  if(p!==cur){cur=p;if(p!=='home')store.set('syncgen-last',p);pages.forEach(n=>{$('p-'+n).hidden=n!==p});
    document.querySelectorAll('header.top nav a').forEach(a=>a.hash==='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    scrollTo(0,0);onShow[p]?.();dispatchEvent(new Event('resize'))}
  if(sec)sec.scrollIntoView();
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
  const W=Math.max(280,svg.clientWidth||600),H=o.h||320,L=46,R=14,T=24,B=44;
  const X=v=>L+(v-o.x[0])/(o.x[1]-o.x[0])*(W-L-R),Y=v=>H-B-(v-o.y[0])/(o.y[1]-o.y[0])*(H-T-B);
  const P=d=>d.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('');
  const cid=svg.id+'c';svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px';
  svg.innerHTML=`<clipPath id="${cid}"><rect x="${L}" y="${T}" width="${W-L-R}" height="${H-T-B}"/></clipPath>`
   +o.yt.map(v=>`<path d="M${L} ${Y(v)}H${W-R}" stroke="var(--${v===0?'sub':'grid'})"/><text class="s" x="${L-7}" y="${Y(v)+4}" font-size="13" text-anchor="end">${o.yf?o.yf(v):v}</text>`).join('')
   +o.xt.map(v=>`<text class="s" x="${X(v)}" y="${H-B+18}" font-size="13" text-anchor="middle">${o.xf?o.xf(v):v}</text>`).join('')
   +(o.x[0]<0?`<path d="M${X(0)} ${T}V${H-B}" stroke="var(--sub)"/>`:'')
   +`<text class="s" x="${W-R}" y="${H-5}" font-size="13" text-anchor="end">${o.xl}</text><text class="s" x="4" y="13" font-size="13">${o.yl}</text><g clip-path="url(#${cid})">`
   +(o.fill||[]).map(f=>`<path d="${P(f.d)}Z" fill="var(${f.c})" opacity=".28"/>`).join('')
   +(o.s||[]).map(s=>`<path d="${P(s.d)}" fill="none" stroke="var(${s.c})" stroke-width="${s.w||2.4}" stroke-linejoin="round" ${s.dash?'stroke-dasharray="6 5"':''}/>`).join('')+'</g>'
   +(o.s||[]).filter(s=>s.at).map(s=>`<text x="${X(s.at[0])}" y="${Y(s.at[1])}" font-size="13.5" text-anchor="${s.at[2]||'start'}">${s.n}</text>`).join('')
   +(o.pts||[]).map(p=>`${p.drop?`<path d="M${X(p.x)} ${Y(p.y)}V${H-B}${p.drop>1?`M${X(p.x)} ${Y(p.y)}H${L}`:''}" stroke="var(--sub)" stroke-dasharray="3 4"/>`:''}<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5.5" fill="var(--red)" stroke="var(--pane)" stroke-width="2"/><text x="${X(p.x)+(p.dx??9)}" y="${Y(p.y)+(p.dy??-9)}" font-size="13.5" text-anchor="${p.a||'start'}" font-weight="700">${p.n||''}</text>`).join('')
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
