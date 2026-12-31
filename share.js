// 「この画面のURLをコピー」: いま開いている項目とタブを直接開くURLを作る(日英で共通)
// 目印は #項目 または #項目~タブ番号(0から。動画は v)。読む側は lib.js の route() と、ここの deckTab
{const L=(a,b)=>LANG==='en'?b:a,BASE='https://shimoiruca.github.io/synchronous-generator/',DK=window.__dk,NM=L('この画面のURLをコピー','Copy the URL of this screen');
// 目印のない組にも、idを付ける
const KEY=new Map();for(const p in DK)DK[p].G.forEach((g,i)=>{const f=DK[p].T.find(t=>t.g===g).p;if(!i&&!f.id){KEY.set(g,p);return}f.id||=p+'-g'+i;KEY.set(g,f.id)});
const tabs=(D,g)=>D.T.filter(t=>t.g===g);
window.deckTab=(p,h,k,n=0)=>{if(p==='model'){if(k)window.oneTab?.(k,1);return}const D=DK[p];if(!D)return;const g=D.G.find(g=>KEY.get(g)===h)||(h===p?D.G[0]:null);if(!g)return;const a=tabs(D,g),t=k==='v'?a.find(t=>t.p===D.mv):a[+k];if(t){window.deckShow(p,t);return}
 // 動画のタブは、字幕を読み終えてからできるので、少し待つ
 if(k==='v'&&n<20){const u=location.hash,c=D.cur;setTimeout(()=>{if(location.hash===u&&(n===0||D.cur===c))window.deckTab(p,h,k,n+1)},300)}};
const hash=()=>{if(cur==='home')return'';if(cur==='model')return'model~'+(document.documentElement.dataset.tab||'info');const D=DK[cur];if(!D){const h=location.hash.slice(1);return cur==='exam'&&['drill','review','mock'].includes(h)?h:cur}
 const t=D.cur,i=t.p===D.mv?'v':tabs(D,t.g).indexOf(t);return KEY.get(t.g)+(i?'~'+i:'')};
const url=()=>{const h=hash();return BASE+(LANG==='en'?'?lang=en':'')+(h?'#'+h:'')};
const pop=document.createElement('div');pop.className='shp';pop.hidden=true;pop.innerHTML='<b role="status"></b><input type="text" readonly>';document.body.append(pop);const inp=pop.querySelector('input');inp.setAttribute('aria-label','URL');let tm=0;
const old=()=>{inp.focus();inp.select();inp.setSelectionRange(0,999);try{return document.execCommand('copy')}catch{return false}};
const copy=async b=>{const u=url();inp.value=u;pop.hidden=false;const r=b.getBoundingClientRect(),w=Math.min(430,innerWidth-20);pop.style.width=w+'px';pop.style.left=clamp(r.right-w,10,innerWidth-w-10)+'px';pop.style.top=Math.min(r.bottom+8,innerHeight-100)+'px';let ok=false;try{await navigator.clipboard.writeText(u);ok=true}catch{ok=old()}
 pop.querySelector('b').textContent=ok?L('コピーしました。この画面が直接開きます。','Copied. The link opens this screen directly.'):L('自動でコピーできませんでした。下のURLを選んでコピーしてください。','Could not copy. Select the URL below and copy it.');if(!ok){inp.focus();inp.select()}clearTimeout(tm);if(ok)tm=setTimeout(()=>pop.hidden=true,8000)};
inp.onfocus=()=>{clearTimeout(tm);inp.select()};addEventListener('pointerdown',e=>{if(!pop.contains(e.target)&&!e.target.closest?.('.shb'))pop.hidden=true});addEventListener('hashchange',()=>pop.hidden=true);addEventListener('keydown',e=>{if(e.key==='Escape')pop.hidden=true});
const btn=()=>{const b=document.createElement('button');b.type='button';b.className='shb';b.title=NM;b.setAttribute('aria-label',NM);b.innerHTML=`<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1.2 1.2M11.500 8.500a3.500 3.500 0 0 0-5 0l-3 3a3.500 3.500 0 0 0 5 5l1.200-1.200"/></svg><span class="shl">${NM}</span><span class="shs">${L('URLをコピー','Copy URL')}</span>`;b.onclick=()=>copy(b);return b};
for(const p in DK)DK[p].R.querySelector('.dk-h').append(btn());
document.querySelector('#one .knobs')?.append(btn());$('e-tab').append(btn());window.__sh={url}}
