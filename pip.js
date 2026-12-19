// 1ページ目: 3D画面が上へ隠れたら、縮小して画面の端に残す。左右の位置と、閉じたかどうかは端末に残す
{const st=$('stage'),sw=st.parentElement,K='syncgen-pip',P=store.get(K,null)||{l:0,off:0},b=document.createElement('div'),o=document.createElement('button');
b.id='pip-b';b.innerHTML='<b></b><button type="button" data-a="side"></button><button type="button" data-a="back">戻る</button><button type="button" data-a="off" aria-label="小さい3D画面を閉じる">×</button>';st.append(b);
o.id='pip-o';o.type='button';o.hidden=true;o.textContent='3Dを表示';sw.append(o);
const hh=()=>document.querySelector('header.top').offsetHeight,B=b.children;let last='';
const put=on=>{if(st.classList.contains('pip')===on)return;if(on){const h=st.offsetHeight;st.classList.add('pip');sw.style.paddingTop=h+'px'}else{st.classList.remove('pip');sw.style.paddingTop=''}};
function up(){if(cur!=='model'||!st.querySelector('canvas'))return;const v=document.querySelector('#p-model .mv-band'),gone=sw.getBoundingClientRect().top+(st.classList.contains('pip')?parseFloat(sw.style.paddingTop):st.offsetHeight)<hh()+60,end=v&&v.getBoundingClientRect().top<innerHeight*.6,s=gone&&!end;
 put(s&&!P.off);o.hidden=!(s&&P.off);st.classList.toggle('pl',!!P.l);o.classList.toggle('pl',!!P.l);B[1].textContent=P.l?'右へ':'左へ';name()}
const name=()=>{const n=document.querySelector('#lift [aria-pressed=true] span')?.textContent||'3D';if(n!==last)B[0].textContent=last=n};
const save=()=>{store.set(K,P);up()};
window.backTo3d=()=>scrollTo({top:scrollY+sw.getBoundingClientRect().top-hh()-12,behavior:still?'auto':'smooth'});
// 「3Dで見る」ボタン: 小さい画面が出ていればその場で切り替わるので、戻らない
window.see3d=()=>{name();if(!st.classList.contains('pip'))backTo3d()};
b.onclick=e=>{const a=e.target.dataset.a;if(a==='side'){P.l=P.l?0:1;save()}else if(a==='back')backTo3d();else if(a==='off'){P.off=1;save();o.focus({preventScroll:true})}};
o.onclick=()=>{P.off=0;save();B[2].focus({preventScroll:true})};
addEventListener('scroll',up,{passive:true});addEventListener('resize',()=>{put(false);up()});$('lift').addEventListener('click',()=>name());up()}
