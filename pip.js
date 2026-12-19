// 1ページ目: 3D画面が上へ隠れたら、縮小して画面の端に残す。大きさと、閉じたかどうかは端末に残す
{const st=$('stage'),sw=st.parentElement,K='syncgen-pip',P=store.get(K,null)||{off:0},b=document.createElement('div'),o=document.createElement('button');
b.id='pip-b';b.innerHTML='<button type="button" id="pip-g" aria-label="小窓の大きさを変える。ドラッグか矢印キー、ダブルクリックで元の大きさ" title="ドラッグで大きさを変える"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 11V4h7M4 4l12 12M16 9v7H9"/></svg></button><b></b><button type="button" data-a="off" aria-label="小さい3D画面を閉じる">×</button>';st.append(b);
o.id='pip-o';o.type='button';o.hidden=true;o.textContent='3Dを表示';sw.append(o);
const hh=()=>document.querySelector('header.top').offsetHeight,B=b.children;let last='';
const put=on=>{if(st.classList.contains('pip')===on)return;if(on){const h=st.offsetHeight;st.classList.add('pip');sw.style.paddingTop=h+'px'}else{st.classList.remove('pip');sw.style.paddingTop=''}};
function up(){if(cur!=='model'||!st.querySelector('canvas'))return;const v=document.querySelector('#p-model .mv-band'),gone=sw.getBoundingClientRect().top+(st.classList.contains('pip')?parseFloat(sw.style.paddingTop):st.offsetHeight)<hh()+60,end=v&&v.getBoundingClientRect().top<innerHeight*.6,s=gone&&!end;
 put(s&&!P.off);o.hidden=!(s&&P.off);name()}
const name=()=>{const n=document.querySelector('#lift [aria-pressed=true] span')?.textContent||'3D';if(n!==last)B[1].textContent=last=n};
const save=()=>{store.set(K,P);up()};
window.backTo3d=()=>scrollTo({top:scrollY+sw.getBoundingClientRect().top-hh()-12,behavior:still?'auto':'smooth'});
// 「3Dで見る」ボタン: 小さい画面が出ていればその場で切り替わるので、戻らない
window.see3d=()=>{name();if(!st.classList.contains('pip'))backTo3d()};
b.onclick=e=>{if(e.target.dataset.a==='off'){P.off=1;save();o.focus({preventScroll:true})}};
o.onclick=()=>{P.off=0;save();B[2].focus({preventScroll:true})};
// 大きさ: 右下を固定したまま、左上の角を動かす
const lim=(w,h)=>[clamp(w,170,Math.max(170,innerWidth-(innerWidth>700?28:16))),clamp(h,150,Math.max(150,innerHeight-hh()-(innerHeight>480?96:20)))];
const fit=()=>{if(P.w){const[w,h]=lim(P.w,P.h);st.style.setProperty('--pw',w+'px');st.style.setProperty('--ph',h+'px')}else{st.style.removeProperty('--pw');st.style.removeProperty('--ph')}};
const g=$('pip-g');let d=null;const set=(w,h)=>{[P.w,P.h]=lim(w,h);fit()},end=()=>{if(d){d=null;store.set(K,P)}};
g.onpointerdown=e=>{if(e.button)return;d=[e.clientX,e.clientY,st.offsetWidth,st.offsetHeight];g.setPointerCapture(e.pointerId)};g.onpointermove=e=>{if(d)set(d[2]+d[0]-e.clientX,d[3]+d[1]-e.clientY)};g.onpointerup=g.onpointercancel=end;
g.ondblclick=()=>{delete P.w;delete P.h;fit();store.set(K,P)};
g.onkeydown=e=>{const v={ArrowLeft:[24,0],ArrowRight:[-24,0],ArrowUp:[0,24],ArrowDown:[0,-24]}[e.key];if(v){e.preventDefault();set(st.offsetWidth+v[0],st.offsetHeight+v[1]);store.set(K,P)}};fit();
addEventListener('scroll',up,{passive:true});addEventListener('resize',()=>{put(false);fit();up()});$('lift').addEventListener('click',()=>name());up()}
