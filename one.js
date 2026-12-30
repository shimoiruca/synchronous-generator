// 3Dモデルのページを、スクロールしないで使える1画面にまとめる
{const pg=$('p-model'),H=document.documentElement,el=(h,p)=>{const t=document.createElement('template');t.innerHTML=h.trim();const n=t.content.firstChild;p?.append(n);return n};
const ONE=el('<div id="one"><div id="one-l"></div><div id="one-r"><div id="one-t" role="group" aria-label="見る内容"></div><div id="one-p"></div></div><div id="one-b" class="ctl"></div></div>');pg.prepend(ONE);
const dlg=el('<dialog id="one-d" aria-label="解説"><div class="one-h"><b></b><span><button type="button" class="one-mv">上へ</button><button type="button" class="one-cl">閉じる</button></span></div><div id="one-x"></div></dialog>',pg);
window.see3d=()=>{};
// 左: 階と3D画面、表示の切り替え
const L=$('one-l');pg.querySelectorAll('style').forEach(e=>pg.append(e));L.append($('lift'),$('stage').parentElement);const kn=document.querySelector('#p-model .knobs');L.append(kn);
const vb=el('<button type="button" id="one-v" aria-expanded="false">表示</button>');L.append(vb);vb.onclick=()=>{const o=kn.classList.toggle('open');vb.setAttribute('aria-expanded',o)};
$('m-airb').style.display='none';$('m-air').style.display='none';pg.append($('m-air'));
const lb=i=>$(i).closest('label');$('one-b').append(lb('w-gate'),lb('w-head'),lb('m-slow'));lb('m-gate').style.display='none';
// 右: 内容ごとの面。図の枠は、残った高さに合わせて描く
const cell=(svg,cap,leg)=>{const c=el(`<figure class="o-g"><figcaption>${cap}</figcaption><div class="o-c"></div></figure>`),s=$(svg),g=s.closest('div').nextElementSibling;c.children[1].append(s);if(leg&&g?.classList.contains('leg'))c.firstChild.append(g);return c};
const T=[
 {k:'info',n:'階の説明',ids:[],t:'水のエネルギーが電気になるまで'},
 {k:'swirl',n:'旋回流',ids:['w-swirl'],lv:6,c:()=>[$('w-states')],g:[['w-tri','速度三角形',1],['w-sw','旋回速度',1]],r:'w-r1',s:'w-t1'},
 {k:'vel',n:'速度三角形',ids:['w-vel'],lv:5,c:()=>[$('w-vk')],g:[['w-vin','ランナ入口',1],['w-vout','ランナ出口',1]],r:'w-vq',s:'w-vs'},
 {k:'air',n:'給気管',ids:['w-air'],lv:6,c:()=>[$('w-arc')],g:[['ar-p','水圧脈動'],['ar-q','給気弁の開き']],r:'ar-o2',s:'ar-say'},
 {k:'power',n:'電力',ids:['w-power'],lv:2,c:()=>[$('w-mode'),$('w-lvr').parentElement],g:[['w-pq','有効電力・無効電力',1]],r:'w-r2',s:'w-t2'},
 {k:'press',n:'圧力',ids:['w-press'],lv:5,c:()=>[lb('w-hs').parentElement],g:[['w-pp','流路の圧力',1],['w-pg','開度と圧力',1]],r:'w-r3',s:'w-t3'},
 {k:'hill',n:'目玉カーブ',ids:['w-hill'],lv:5,c:()=>[$('h-pick'),lb('h-h').parentElement],g:[['h-big','目玉カーブ<small>縦:単位流量 Q₁₁ [%] 横:単位回転速度 n₁₁</small>'],['h-sg','σ と臨界値',1]],r:'h-r',s:'h-say'}];
let now='';
for(const t of T){const p=t.p=el(`<div class="o-p" data-k="${t.k}" hidden></div>`,$('one-p'));t.b=el(`<button type="button">${t.n}</button>`,$('one-t'));t.b.onclick=()=>tab(t.k,1);
 const mk=()=>{const m=el(`<button type="button" class="o-m">解説を読む</button>`);m.onclick=()=>open(t);return m},m=mk();
 if(!t.g){const c=el('<div class="o-i"></div>',p);c.append($('info'));p.append(m);continue}
 const C=el('<div class="o-k"></div>');C.append(...t.c());const G=t.g.map(a=>cell(...a)),sg=el('<div class="o-s" role="group" aria-label="図の切り替え"></div>'),big=t.k!=='swirl';
 const W=big?[['操作',C],...G.map((c,i)=>[t.g[i][1].split('<')[0],c])]:G.map((c,i)=>[t.g[i][1],c]);if(!big)C.classList.add('st');
 W.forEach(([n,c],i)=>{const b=el(`<button type="button">${n}</button>`,sg);b.onclick=()=>{W.forEach(([,d],j)=>{d.classList.toggle('on',i===j);sg.children[j].setAttribute('aria-pressed',i===j)});redraw()}});
 const gg=el(`<div class="o-gs n${G.length}"></div>`);gg.append(...G);$(t.s).classList.add('o-y');const yr=el('<div class="o-yr"></div>');yr.append($(t.s),m);p.append(C,sg,gg,$(t.r),yr);if(t.k==='swirl'||t.k==='air')yr.append(el('<a class="o-m o-lk" href="#dp-top">圧力脈動へ</a>'));const m2=mk();m2.textContent='解説';sg.children[big?1:0].click();sg.append(m2)}
// 残りの文章は、解説の窓へ
const X=$('one-x');for(const t of T)for(const i of t.ids)X.append($(i));const pb=$('path').closest('.band');X.append(pb);
pg.querySelectorAll(':scope>.hall,:scope>.band').forEach(e=>e.remove());X.querySelectorAll('figure,#w-see,#ar-see').forEach(e=>e.remove());
// 解説は、図や3Dを隠さない別の窓で開く。広い画面ではつかんで動かせ、狭い画面では下(または上)に半分の高さで出す
let shown=null,up=false;const wide=()=>innerWidth>=900;
function place(){const r=$('one-l').getBoundingClientRect(),W=Math.min(560,Math.max(360,r.width-16)),top=Math.max(64,r.top+8);dlg.classList.toggle('sheet',!wide());dlg.classList.toggle('up',up);
 if(wide())Object.assign(dlg.style,{left:Math.max(8,r.left+8)+'px',top:top+'px',width:W+'px',height:Math.min(innerHeight-top-12,820)+'px'});else dlg.removeAttribute('style');dlg.querySelector('.one-mv').textContent=up?'下へ':'上へ'}
function open(t){shown=t;[...X.children].forEach(e=>e.hidden=t.ids.length?!t.ids.includes(e.id):e!==pb);dlg.querySelector('.one-h b').textContent=t.n+'の解説';if(!dlg.open){dlg.show();place()}X.scrollTop=0}
dlg.querySelector('.one-cl').onclick=()=>dlg.close();dlg.querySelector('.one-mv').onclick=()=>{up=!up;place()};dlg.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))dlg.close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&dlg.open)dlg.close()});
// 3Dの全画面表示。ブラウザの全画面機能が使えない所(スマホや埋め込み)でも、ページいっぱいに広げる
{const en=LANG==='en',fb=el(`<button type="button" id="one-f" aria-pressed="false"></button>`),lab=v=>{fb.textContent=v?(en?'Exit':'閉じる'):(en?'Full screen':'全画面');fb.setAttribute('aria-pressed',v)};lab(false);
 const full=v=>{if(H.classList.contains('fs3')===v)return;H.classList.toggle('fs3',v);lab(v);if(v&&dlg.open)dlg.close();if(v)try{H.requestFullscreen?.().catch?.(()=>{})}catch{}else if(document.fullscreenElement)document.exitFullscreen?.().catch?.(()=>{});dispatchEvent(new Event('resize'))};
 fb.onclick=e=>{e.stopPropagation();full(!H.classList.contains('fs3'))};document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)full(false)});addEventListener('keydown',e=>{if(e.key==='Escape')full(false)});addEventListener('hashchange',()=>{if(location.hash&&location.hash!=='#model')full(false)});
 const o=onShow.model;onShow.model=()=>{o?.();$('stage').querySelector('.z3')?.append(fb)}}addEventListener('resize',()=>{if(dlg.open&&!wide())place()});
{const hd=dlg.querySelector('.one-h');let d=null;hd.addEventListener('pointerdown',e=>{if(!wide()||e.target.closest('button'))return;const r=dlg.getBoundingClientRect();d={x:e.clientX-r.left,y:e.clientY-r.top};hd.setPointerCapture(e.pointerId)});
 hd.addEventListener('pointermove',e=>{if(!d)return;dlg.style.left=Math.min(innerWidth-120,Math.max(0,e.clientX-d.x))+'px';dlg.style.top=Math.min(innerHeight-60,Math.max(0,e.clientY-d.y))+'px'});hd.addEventListener('pointerup',()=>d=null)}
function redraw(){dispatchEvent(new Event('resize'))}
function tab(k,user){const t=T.find(t=>t.k===k);if(!t)return;now=k;if(dlg.open&&shown!==t)open(t);for(const q of T){q.p.hidden=q!==t;q.b.setAttribute('aria-pressed',q===t)}H.dataset.tab=k;
 if(user&&t.lv&&$('lift').children[t.lv].getAttribute('aria-pressed')!=='true')$('lift').children[t.lv].click();if(k==='air'&&user&&!AIR.t)$('w-arc').querySelector('[data-t="2"]').click();redraw();requestAnimationFrame(redraw)}
// 図の高さ: 置いた枠の高さに合わせる
window.plotH=s=>{const p=s.parentElement;return p?.classList.contains('o-c')?Math.max(84,p.clientHeight):0};
// 章へのリンクは、対応する面を開く
const MAP={rel:'swirl','w-swirl':'swirl','w-vel':'vel','w-air':'air','w-power':'power','w-press':'press','w-hill':'hill'};
function mode(){H.classList.toggle('one',cur!=='');const k=MAP[location.hash.slice(1)];if(cur==='model'){if(k){tab(k,1);scrollTo(0,0)}}else H.classList.remove('mn')}
pg.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),k=a&&MAP[a.hash.slice(1)];if(k){e.preventDefault();tab(k,1)}});
const mb=el('<button type="button" id="one-n" class="ixb" aria-expanded="false">ページ一覧</button>');el('<span id="rel" hidden></span>',pg);document.querySelector('header.top nav').before(mb);mb.onclick=()=>mb.setAttribute('aria-expanded',H.classList.toggle('mn'));
document.querySelector('header.top nav').addEventListener('click',()=>{H.classList.remove('mn');mb.setAttribute('aria-expanded',false)});
new ResizeObserver(()=>{if(cur==='model')redraw()}).observe($('one-p'));
addEventListener('hashchange',()=>setTimeout(mode));const om=onShow.model;onShow.model=()=>{mode();om?.()};tab('info');window.oneTab=tab;
window.oneMovie=s=>{const p=el('<div class="o-p" data-k="movie" hidden></div>',$('one-p')),b=el('<button type="button">動画</button>',$('one-t'));p.append(s);b.onclick=()=>tab('movie',1);T.push({k:'movie',n:'動画',p,b,ids:[]})};window.oneNav=mode}
