// 各ページの最後に要点の動画を置く。字幕は日本語・英語・なしから選べる
(async()=>{let M;const CC=LANG==='en'?'syncgen-cc-en':'syncgen-cc';try{M=await (await fetch(LANG==='en'?'en/cues.json':'video/cues.json')).json()}catch{return}
const N={model:'3Dモデル',stator:'固定子',rotor:'回転子',exciter:'励磁装置',theory:'理論と特性',simulator:'運転盤',governor:'調速機',sequence:'運転シーケンス',oilunit:'圧油装置',valve:'入口弁',kaplan:'可変翼機',fault:'事故・保護',runner:'ランナ形状',gate:'ガイドベーン操作機構',pump:'揚水発電',bearing:'軸受',exam:'電験問題'},esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const po=matchMedia('(max-width:600px)').matches,sf=po?'-m':'';let lang=store.get(CC,LANG);const V=[];const mm=s=>`${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,'0')}`;
for(const p in M){const d=M[p],s=document.createElement('div');s.className='band mv-band';s.innerHTML=`<div class="in"><h2>動画で要点を復習する</h2><p>${N[p]}のページの要点を、${mm(d.dur)}にまとめました。</p>
<div class="mv"><div><video id="mv-${p}" controls playsinline preload="none" ${po?'class="po" ':''}poster="video/${p}${sf}.jpg" aria-label="${N[p]}の要点の動画"><source src="video/${p}${sf}.mp4" type="video/mp4"></video><div class="qb" role="group" aria-label="字幕の言語"><span>字幕</span><button data-l="ja">日本語</button><button data-l="en">English</button><button data-l="off">なし</button></div></div>
<ol>${d.sc.map(c=>`<li><button data-t="${c.t}"><b>${c.h}</b><span>${mm(c.t)}</span></button><ul>${c.pt.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></li>`).join('')}</ol></div></div>`;
  $('p-'+p).append(s);window.deckMovie?.(p,s);const v=$('mv-'+p);V.push(v);const C=window.VTTCue;
  if(C)for(const[l,n]of[['ja','日本語'],['en','English']]){const t=v.addTextTrack('subtitles',n,l);for(const[a,b,j,e]of d.cues)t.addCue(new C(a,b,l==='ja'?j:e));t.mode='disabled'}
  s.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.l){lang=b.dataset.l;store.set(CC,lang);cc()}else if(b.dataset.t!==undefined){v.currentTime=+b.dataset.t;v.play().catch(()=>{})}};
  v.onplay=()=>{V.forEach(o=>o!==v&&o.pause());if(SND.on)$('snd').click()};
  // プレーヤー側のメニューで切り替えたときも、ボタンの表示を合わせる
  v.textTracks.onchange=()=>{const t=[...v.textTracks].find(t=>t.mode==='showing'),l=t?t.language:'off';if(l!==lang){lang=l;store.set(CC,l);cc()}}}
function cc(){for(const v of V)for(const t of v.textTracks){const m=t.language===lang?'showing':'disabled';if(t.mode!==m)t.mode=m}document.querySelectorAll('.mv-band [data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang))}
cc();addEventListener('hashchange',()=>V.forEach(v=>{if(!v.offsetParent)v.pause()}))})();
