// 1画面の表示: 各ページの3D画面、操作、図、説明を組み直し、見出しで切り替える(3Dモデルのページは one.js)
{const H=document.documentElement;H.classList.add('one');
const el=(h,p)=>{const t=document.createElement('template');t.innerHTML=h.trim();const n=t.content.firstChild;p?.append(n);return n},flat=a=>(Array.isArray(a)?a.flat(9):[a]).filter(Boolean);
const DK={};
// 図を描く枠を、残った高さに合わせて伸び縮みさせる
const fit0=window.plotH;window.plotH=s=>{const r=fit0?.(s);if(r)return r;const p=s.parentElement,c=s.closest('.dk-k');if(!c)return 0;if(!p.classList.contains('o-c')){p.classList.add('o-c');for(let e=p.parentElement;e&&e!==c;e=e.parentElement)e.classList.add('dk-x')}return Math.max(110,p.clientHeight)};
const redraw=()=>dispatchEvent(new Event('resize'));
// g:組の名前 id:章のid L:左に置く3D m:3Dの上のボタン t:[見出し,列,…]
function build(p,G){const pg=$('p-'+p),h1=pg.querySelector('h1'),R=el(`<div class="dk" data-p="${p}"><div class="dk-h"><div class="dk-g" role="group" aria-label="内容の組"></div></div><div class="dk-m"><div class="dk-l"></div><div class="dk-r"><div class="dk-t" role="group" aria-label="見る内容"></div><div class="dk-p"></div></div></div></div>`);
 const Q=s=>R.querySelector(s),D=DK[p]={R,G,T:[],cur:null,left:new Map()};
 for(const g of G){if(g.L&&!D.left.has(g.L)){const b=el('<div class="dk-s"></div>',Q('.dk-l')),st=$(g.L),w=st.parentElement,rest=[...w.children].filter(e=>e!==st),f=el('<div class="dk-f"></div>');if(g.m)b.append($(g.m));b.append(st);f.append(...rest);b.append(f);D.left.set(g.L,b)}
  g.b=el(`<button type="button">${g.g||''}</button>`,Q('.dk-g'));g.b.onclick=()=>show(D,g.f);
  for(const[n,...C]of g.t){const t={n,g,p:el(`<div class="dk-c n${C.length}" hidden></div>`,Q('.dk-p')),b:el(`<button type="button">${n}</button>`,Q('.dk-t'))};g.f??=t;D.T.push(t);t.b.onclick=()=>show(D,t);
   for(const c of C){const k=el('<div class="dk-k"></div>',t.p);k.append(...flat(c))}}
  if(g.id){$(g.id)?.removeAttribute('id');g.f.p.id=g.id}}
 Q('.dk-h').prepend(h1);h1.dataset.code=({model:'G1 OVERVIEW',stator:'STATOR',rotor:'ROTOR',exciter:'EXCITER',theory:'THEORY',simulator:'CONTROL',sequence:'SEQUENCE',oilunit:'OIL UNIT',fault:'PROTECTION',runner:'RUNNER',gate:'GUIDE VANE',valve:'INLET VALVE',kaplan:'KAPLAN'}[p]||p.toUpperCase());Q('.dk-g').hidden=G.length<2;pg.querySelectorAll('style').forEach(e=>pg.append(e));pg.querySelectorAll(':scope>.band,:scope>.toc').forEach(e=>{if(!e.classList.contains('mv-band'))e.remove()});pg.prepend(R);show(D,G[0].f)}
function show(D,t){const was=D.cur;D.cur=t;t.g.f=t;t.p.closest('.dk')?.setAttribute('data-gi',[...new Set(D.T.map(q=>q.g))].indexOf(t.g));for(const q of D.T)q.p.hidden=true;t.p.hidden=false;for(const q of D.T){q.b.hidden=q.g!==t.g&&!!q.g;q.b.setAttribute('aria-pressed',q===t)}
 if(t.g){D.G.forEach(g=>g.b.setAttribute('aria-pressed',g===t.g));D.R.classList.toggle('full',!t.g.L);for(const[k,b]of D.left)b.hidden=k!==t.g.L}
 D.R.querySelector('.dk-t').hidden=D.T.filter(q=>!q.b.hidden).length<2;t.p.scrollTop=0;if(was){redraw();requestAnimationFrame(redraw);t.b.scrollIntoView({block:'nearest',inline:'center'})}}
window.deckGo=e=>{if(!e)return;const p=e.closest('.page')?.id.slice(2),D=DK[p];if(!D)return;const t=D.T.find(t=>t.p===e||t.p.contains(e))||(()=>{for(const[k,b]of D.left)if(b.contains(e))return D.T.find(t=>t.g.L===k)})();if(!t)return;show(D,t);if(t.p!==e&&t.p.contains(e))requestAnimationFrame(()=>e.scrollIntoView({block:'nearest'}))};
window.deckMovie=(p,s)=>{if(p==='model'){window.oneMovie?.(s);return}const D=DK[p];if(!D)return;s.querySelector('h2').remove();for(const g of D.G){const t={n:'動画',g,p:D.mv??=el('<div class="dk-c n1 dk-v" hidden></div>',D.R.querySelector('.dk-p')),b:el('<button type="button">動画</button>',D.R.querySelector('.dk-t'))};if(!D.mv.firstChild)D.mv.append(s);t.b.onclick=()=>{g.f=t;show(D,t)};D.T.push(t)}
 show(D,D.cur)};
// ---- 各ページの割り付け ----
const P=p=>{const g=$('p-'+p),b=[...g.querySelectorAll(':scope>.band')];return{b,i:n=>b[n].querySelector(':scope>.in')||b[n],k:n=>[...(b[n].querySelector(':scope>.in')||b[n]).children],d:(n,j=0)=>[...(b[n].matches('.duo')?b[n]:b[n].querySelectorAll('.duo')[j]).children]}};
const side=(id,...x)=>{const v=$(id).closest('.v3'),s=v.children[1];s.className='dk-side';const ps=[...v.parentElement.children].find(e=>e.tagName==='P');if(ps)ps.className='dk-i';return[ps,s,x]};
const is=q=>e=>e.matches(q),no=q=>e=>!e.matches(q);
{const a=P('stator'),d1=a.d(1),d2=a.d(2);build('stator',[{g:'つくりと分解',L:'sn-st',m:'sn-md',t:[['部品と分解',side('sn-st')],['電気の通り道',d1[0]],['組み立て',d1[1]],['点検',d2[0]],['電験の問い',d2.slice(1)]]},
 {g:'巻き方と電気の通り道',id:'wd-top',L:'wd-st',m:'wd-md',t:[['道すじ',side('wd-st',$('wd-r'))],['展開図',$('wd-a')],['比較表',$('wd-b')],['コイルとバー',$('wd-c')],['短節巻と波形',$('wd-d')],['回る磁界',$('wd-e')],['接続',$('wd-q')]]}])}
{const a=P('rotor'),d1=a.d(1),d2=a.d(2);build('rotor',[{g:'つくりと分解',L:'rt-st',m:'rt-md',t:[['部品と分解',side('rt-st')],['遠心力',d1[0]],['極数と速度',d1[1]],['制動巻線',d2[0]],['点検',d2.slice(1)]]},
 {g:'巻線と電気の通り道',id:'rw-top',L:'rw-st',m:'rw-md',t:[['道すじ',side('rw-st',$('rw-r'))],['展開図',$('rw-a')],['磁束の通り道',$('rw-b')],['つなぎ方',$('rw-c')],['制動巻線の電流',$('rw-d')],['円筒形との違い',$('rw-e')],['故障と電圧',$('rw-q')]]}])}
{const a=P('exciter'),d2=a.d(2),d4=a.d(4),k4=a.k(4),d5=a.d(5),bl=$('bl-3d'),k3=a.k(3);$('bl-st').closest('.v3').before(k3[1]);build('exciter',[{g:'装置のつくり',L:'xc-st',m:'xc-md',t:[['部品と分解',side('xc-st')],['電流の道',a.k(1)],['方式の違い',d2[0]],['界磁を切る',d2[1]],['点検',d5[0]],['器具番号',d5.slice(1)]]},
 {g:'電流の流れとブラシレス',id:'bl-top',L:'bl-st',m:'bl-md',t:[['電流が通る順',side('bl-st',[...bl.children].filter(is('.ctl,.read')))],['しくみ',k4.slice(0,3)],['操作の遅れ',d4[0]],['点検と保護',d4[1],k4.filter(is('.note'))].reduce((r,x,i)=>{if(i===2)r[1]=[r[1],x];else r.push(x);return r},[])]}])}
{const tb=$('theory'),S=[...tb.querySelectorAll(':scope>.th')],t=[];let pi=0;for(const s of S){if(s.id==='t-parallel')pi=t.length;const n=s.dataset.t,c=[...s.children],h=c.filter(is('h2')),o=c.filter(no('h2'));const push=(nm,...x)=>{const i=t.length;t.push([nm,...x]);return i};
  const id=s.id,mk=document.createElement('span');mk.id=id;s.removeAttribute('id');mk.className='dk-a';
  if(id==='t-reaction'){push(n,[mk,h,o[0]]);const r=[...o[1].children],i=r.findIndex(is('table'));push('発電機と電動機',[o[1]]);push('比べた表',r.slice(i))}
  else if(id==='t-curve'){push(n,[mk,h,o[0]],o[1]);push('短絡比の意味',[o[2],o[3]],o[4])}
  else if(id==='t-angle'){push(n,[mk,h,o[0]],o[1]);push('角の使い分け',o[2])}
  else if(id==='t-principle'){push(n,[mk,h,o[0],o[2]],o[1])}
  else if(id==='t-vcurve'||id==='t-short'){const f=[...o[1].children].filter(is('figure')),N=id==='t-short'?['三相の波形','短絡の種類']:['可能出力曲線','運転点'];push(n,[mk,h,o[0]],f[0]);push(N[0],f[1]);push(N[1],f[2]);f.slice(1).forEach(x=>x.classList.add('dk-w'))}
  else if(id==='t-stable'){t.splice(pi+1,0,[n,[mk,h,o[0]],o.slice(1)])}
  else if(id==='t-forms')push(n,[mk,h,o]);
  else push(n,[mk,h,o[0]],o.slice(1))}
 const GN=[['基礎',5],['短絡比と出力',6],['運転',5],['短絡と現象',4],['公式集',9]],G=[];for(const[g,n]of GN){const x=t.splice(0,n);if(x.length)G.push({g,t:x})}if($('iz-st'))G.splice(3,0,{g:'はずみ車効果',id:'iz-top',L:'iz-st',m:'iz-md',t:[['3Dと操作',side('iz-st',$('iz-r'))],['はずみ車効果とは',$('iz-pa')],['負荷遮断',$('iz-pb')],['過渡安定度',$('iz-pc')],['系統の周波数',$('iz-pd')],['電験の問い',$('iz-pe')]]});build('theory',G)}
{const a=P('simulator'),k0=a.k(0),k1=a.k(1),d1=a.d(1),d1b=a.d(1,1),k3=a.k(3),g0=a.d(3),g1=a.d(3,1),d4=a.d(4),d5=a.d(5),k4=a.k(4),desk=k0.find(is('.desk')),[pl,ops]=desk.children;
 build('simulator',[{g:'運転盤',t:[['運転盤',[pl,$('s-msg'),ops],[$('strips'),k0.filter(is('h2,.sc'))]]]},{g:'励磁回路',t:[['回路と波形',[k1[0],k1[1],d1[0],$('b-read').previousElementSibling,$('b-read')],d1[1]],['説明と比較',d1b[0],d1b[1]]]},{g:'同期投入',id:'y-top',t:[['同期投入',a.k(2)]]},
 {g:'調速機の圧油',id:'go-top',L:'go-st',m:'go-m',t:[['操作',side('go-st')],['動きのグラフ',g0],['機器の役割',g1[0]],['急停止の要点',[g1[1],k3.filter(is('.note'))]]]},{g:'閉鎖時間',id:'z-top',t:[['閉鎖時間',d4[0],[k4[0],k4[1],d4[1]]]]},{g:'AVRとGOV',t:[['制御の流れ',d5[0],d5[1]],['計算モデル',d5[2]]]}])}
{const a=P('sequence'),k=a.k(0),sq=$('q-steps').parentElement,r=$('q-steps').nextElementSibling,ks=[...r.children],h=k.filter(is('h2')),g=n=>{const i=k.indexOf(h[n]),j=h[n+1]?k.indexOf(h[n+1]):k.length;return k.slice(i,j)};
 build('sequence',[{t:[['運転と系統図',[$('q-sel'),$('q-steps')],[$('q-ph'),$('q-vw'),$('q-pl'),$('q-sys'),$('q-om'),$('q-wm'),$('q-play').parentElement],[$('q-say'),$('q-dev'),$('q-met')]],['各量の動き',g(1)],['止め方の違い',g(2)],['系統図の見方',$('q-on'),$('q-wn')]]}]);$('q-on').classList.add('dk-on');$('q-wn').classList.add('dk-on')}
{const a=P('oilunit'),b=$('pu-sv'),n=b.querySelectorAll('.duo'),s=[...b.querySelector('.duo').children],k1=a.k(1),d2=a.d(2);build('oilunit',[{g:'圧油装置',L:'pu-st',m:'pu-m',t:[['操作と動き',side('pu-st',$('pu-r'),$('pu-lb'),$('pu-cb'))],['機器の役割',d2[0]],['空気の量',d2.slice(1)]]},{g:'アンローダの電磁弁',id:'pu-sv',L:'pu-st',t:[['信号と力',[k1[0],k1[1],s[0]]],['弁の中の部品',s[1]],['励磁で無負荷',s[2]],['油圧だけの形',s[3]]]}])}
{const a=P('fault'),d1=a.d(1),w=$('wh-3d'),k1=a.k(1),an=e=>{e.classList.add('a-an');return e},aa=$('a-ans'),h=[...aa.children];
 build('fault',[{g:'事故の流れ',t:[['事故を選ぶ',$('a-li'),$('a-top'),[an($('a-say')),an($('a-ev'))]],['理由と各量の動き',an($('a-why')),h.slice(1).map(an)]]},{g:'非常停止の水撃作用',id:'wh-top',L:'wh-st',t:[['操作と結果',side('wh-st',[...w.children].filter(is('.ctl,.read')))],['圧力の変化',d1[0]],['四つの比較',d1[1]],['対策',k1.slice(k1.findIndex(is('.duo'))+1)]]},{g:'制圧機の仕組み',id:'pr-top',L:'pr-st',t:[['操作と動き',side('pr-st',$('pr-r'))],['圧力と流量の変化',$('pr-g')],['部品の役割',$('pr-t')],['動かないときの備え',$('pr-f')]]},{g:'対応表',t:[['対応表',a.k(3)]]}]);aa.className='dk-a';$('p-fault').append(aa)}
{const a=P('runner'),d1=a.d(1),k2=a.k(2),d2=a.d(2);build('runner',[{g:'比速度と形',L:'fr-st',t:[['操作と結果',side('fr-st',$('fr-r'),$('fr-w'))],['断面の違い',d1[0]],['形が変わる理由',d1[1]],['落差の上限',d2[0]],['部分負荷',d2[1]],['比較表',k2.filter(no('.duo'))]]},{g:'バランスホール',id:'bh-top',L:'bh-st',m:'bh-md',t:[['3Dと操作',side('bh-st',$('bh-r'))],['力が生まれる理由',$('bh-pa')],['穴の働き',$('bh-pb')],['摩耗とつまり',$('bh-pc')],['バランス管',$('bh-pe')],['計算してみる',$('bh-pd')]]}]);{const s=$('fr-n').closest('.dk-side'),g=document.querySelector('.dk[data-p=runner] .dk-t');for(const e of[$('fr-pre'),$('fr-n').closest('.ctl')])e.classList.add('dk-a');g.after($('fb'))}}
{const a=P('gate'),v=$('vf-top'),tr=[...v.querySelector('.tri').children],dv=[...v.querySelector('.duo').children],d2=a.d(2),d3=a.d(3);build('gate',[{g:'操作機構',L:'gw-st',t:[['操作と動き',side('gw-st',$('gw-r'))],['行程と開き',d2[0]],['水の力',d2[1]],['部品の役割',d3[0]],['すき間の点検',d3.slice(1)]]},{g:'ステーベーンとの流れ',id:'vf-top',L:'vf-st',t:[['操作と流れ',side('vf-st',$('vf-r'))],['回る速さ',tr[0]],['開度と流量',tr[1]],['軸の位置',tr[2]],['羽根の違い',dv[0]],['三つの関係',dv.slice(1)]]}])}
{const a=P('valve'),k=a.k(0),i=k.findIndex(is('h2')),d=a.d(2);build('valve',[{L:'v3-st',m:'v-type',t:[['操作と手順',side('v3-st')],['断面と操作機構',k.slice(i)],['形の選び方',a.k(1)],['操作方式',d[0]],['付属する機器',d.slice(1)]]}])}
{const a=P('kaplan'),o=$('oh-top'),q=[...o.querySelector('.duo').children],k2=a.k(2),d2=a.d(2),d3=a.d(3);build('kaplan',[{g:'羽根の操作機構',L:'k-st',t:[['操作と動き',side('k-st')],['協調カム',[k2.filter(no('.duo,.read')),d2[0],$('k-r')]],['効率の違い',d2[1]],['圧油の通り道',d3[0]],['保守',d3.slice(1)]]},{g:'圧油の導入装置',id:'oh-top',L:'oh-st',t:[['操作と動き',side('oh-st',$('oh-r'))],['部品と役割',q[0]],['漏れ',q[1]],['よくある疑問',q[2]],['異常の手がかり',q.slice(3)]]}])}
{const h=$('p-home'),i=h.querySelector('.hm .in'),l=h.querySelector('.hm-t'),b=el('<div class="hm-s" role="group" aria-label="案内"><button type="button">はじめての方は、この順に</button><button type="button">全部のページ</button></div>',l),A=[h.querySelector('.hm-o'),el('<div class="hm-a"></div>')];A[1].append(h.querySelector('.hm-g'),h.querySelector('.hm-h'));const q=el('<div class="hm-q"></div>',l);q.append(...A);
 const sw=n=>A.forEach((e,j)=>{e.hidden=j!==n;b.children[j].setAttribute('aria-pressed',j===n)});[...b.children].forEach((e,j)=>e.onclick=()=>sw(j));sw(0);const f=document.querySelector('footer p');if(f){f.className='hm-n';l.append(f)}h.querySelectorAll(':scope>.band').forEach(e=>e.remove())}$('p-exam').classList.add('dke')}

// スマホ(幅600px以下): ページ全体を縦に流し、3Dは上に固定する。読み進めると3Dを小さくする
{const mq=matchMedia('(max-width:600px)'),se=()=>document.scrollingElement;let raf=0;
 const top=()=>se().scrollTop||document.body.scrollTop||0;
 const upd=()=>{raf=0;const on=mq.matches,s=on&&top()>30;document.querySelectorAll('.dk').forEach(d=>d.classList.toggle('sm',s))};
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd)},{capture:true,passive:true});
 // 見出しや組を切り替えたら、読み始めの位置へ戻す
 document.addEventListener('click',e=>{if(!mq.matches)return;if(e.target.closest('#one-t button')){requestAnimationFrame(()=>se().scrollTo({top:0}));return}const b=e.target.closest('.dk-t button,.dk-g button');if(!b)return;const d=b.closest('.dk'),r=d?.querySelector('.dk-r');if(!r)return;requestAnimationFrame(()=>{const y=r.getBoundingClientRect().top+top()-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||60)-(d.classList.contains('full')?0:d.querySelector('.dk-l').offsetHeight);if(top()>y+2||b.closest('.dk-g'))(se()).scrollTo({top:Math.max(0,b.closest('.dk-g')?0:y)})})});
 mq.addEventListener?.('change',upd);addEventListener('hashchange',()=>{se().scrollTo({top:0});upd()})}
