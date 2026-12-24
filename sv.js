// 軸受のページ: 軸電流と軸受の絶縁。軸に生じる電圧と、軸受を通る電流の輪、絶縁と接地ブラシで止めるしくみ
// 電圧と電流の値は、考え方を見せるための模式
{let ins=1,brush=1,bad=0,t=0,k=null;
$('sv-in').innerHTML=tex(`<p>発電機の磁気がわずかに片寄っていると、主軸の両端の間に小さな電圧(<b>軸電圧</b>)が生じます。軸の上と下の軸受がどちらも大地につながっていると、<b>軸→上の軸受→ブラケット→基礎→下の軸受→軸</b>という電流の輪ができ、油膜を破って放電します。</p>
<div id="sv-a"><div class="exm" role="group" aria-label="対策" id="sv-b"><button data-k="ins">上の軸受台を絶縁する</button><button data-k="brush">接地ブラシを付ける</button><button data-k="bad">絶縁が傷む(短絡)</button></div><div><svg id="sv-g" viewBox="0 0 640 420" style="width:100%;max-width:640px;display:block" role="img" aria-label="軸電流の通り道"></svg></div><div id="sv-r" class="read"></div><p id="sv-w" class="say" role="status"></p></div>
<div id="sv-c"><h2>軸電圧の原因</h2><table><tbody><tr><th>磁気の片寄り</th><td>固定子鉄心の継ぎ目(分割した鉄心の合わせ目)、空隙の不ぞろい、回転子の偏心などで、軸を取り巻く磁束が残る。軸の上下の間に交流の電圧が生じる(数V〜十数Vの例が多い)</td></tr><tr><th>励磁装置</th><td>サイリスタ励磁の電圧の脈動が、界磁巻線と軸の間の静電容量を通って軸に現れる</td></tr><tr><th>静電気</th><td>水や蒸気、ベルトとの摩擦でたまる。電流は小さいが、逃がし道がないと高い電圧になる</td></tr></tbody></table><h2>軸受に起きる傷</h2><p>油膜は薄い絶縁物のはたらきをします。電圧がその耐える値を超えると放電が起き、パッドや軸の面に小さな<b>くぼみ(ピッティング)</b>が並び、ひどいと縞模様(フルーティング)になります。油も焼けて劣化し、軸受の温度が上がる原因になります。</p></div>
<div id="sv-d"><h2>対策と点検</h2><ol><li><b>軸受台の絶縁</b>:電流の輪を1か所で切る。立て軸の水車発電機では、上の軸受(上部ブラケット側)やスラスト軸受の台に絶縁板を入れ、油管や計器の配管も絶縁つぎ手でつなぐ。</li><li><b>接地ブラシ</b>:もう一方の端で軸を大地につなぎ、軸の電位を0に保つ。ブラシが浮くと、電荷がたまって別の所で放電する。</li><li><b>絶縁の点検</b>:停止中に、絶縁板の両側の抵抗を測る。運転中は、軸電圧と接地ブラシの電流を監視する。絶縁が傷むと、輪が閉じて軸受に電流が流れる。</li></ol><p class="note">温度計や油管のボルトが、絶縁板をまたいで短絡させる失敗がよくあります。絶縁板の両側をつなぐものがないかを、組み立てのたびに確かめます。</p></div>
<div id="sv-e"><h2>参考資料</h2><p class="note">図と電圧・電流の値は模式です。<br><a href="https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5134378">軸受台とシールの絶縁の不良を見つける方法(US5134378)</a>、<a href="https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4519669">軸電圧と軸電流の監視(US4519669)</a>、<a href="https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5233499">軸の接地と油膜の放電(US5233499)</a>、<a href="https://www.mdpi.com/1996-1073/18/14/3597">接地ブラシの不良と軸電圧の監視(Energies 2025)</a>、<a href="https://restservice.epri.com/publicdownload/000000000001020275/0/Product">軸電圧と接地電流による固定子鉄心の監視(EPRI)</a></p></div>`);
const S=()=>{const loop=!(ins&&!bad),ib=loop?(brush?.6:1):0,vb=brush?.3:(ins&&!bad?6:.8),ok=!loop;return{loop,ib,vb,ok}};
function draw(){const g=$('sv-g');if(!g)return;const s=S(),on=s.loop,ph=(t*90)%40,c=on?'var(--red)':'var(--c3)';
 const flow=(d,col,w)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-dasharray="10 30" stroke-dashoffset="${-ph}"/>`;
 g.innerHTML=`<rect x="0" y="0" width="640" height="420" fill="none"/>
 <rect x="296" y="30" width="48" height="350" rx="6" fill="#9aa3aa" opacity=".9"/><text x="320" y="22" text-anchor="middle" font-size="14">主軸</text>
 <rect x="230" y="150" width="180" height="90" rx="8" fill="#8a4a40" opacity=".8"/><text x="320" y="200" text-anchor="middle" font-size="14" fill="#fff">回転子</text>
 <path d="M140 90H500M140 90V400M500 90V400" stroke="#6f7a80" stroke-width="10" fill="none"/><text x="505" y="85" font-size="13" class="s">上部ブラケット</text>
 <rect x="268" y="74" width="28" height="34" fill="#b87333"/><rect x="344" y="74" width="28" height="34" fill="#b87333"/><text x="250" y="70" text-anchor="end" font-size="13">上の軸受</text>
 ${ins?`<rect x="262" y="66" width="116" height="8" fill="${bad?'var(--red)':'#f2c94c'}"/><text x="384" y="62" font-size="13" fill="${bad?'var(--red)':'#e2a23b'}">${bad?'絶縁が傷んだ':'絶縁板'}</text>`:''}
 <rect x="268" y="300" width="28" height="34" fill="#b87333"/><rect x="344" y="300" width="28" height="34" fill="#b87333"/><text x="250" y="322" text-anchor="end" font-size="13">下の軸受</text>
 <path d="M60 400H580" stroke="#6f7a80" stroke-width="8"/><text x="60" y="395" font-size="13" class="s">基礎(大地)</text><path d="M296 334V400M344 334V400" stroke="#6f7a80" stroke-width="6"/>
 ${brush?`<rect x="344" y="350" width="40" height="14" fill="#22262a"/><path d="M384 357H430V400" stroke="#56bccb" stroke-width="3" fill="none"/><text x="436" y="372" font-size="13" fill="#56bccb">接地ブラシ</text>`:''}
 <text x="352" y="140" font-size="13" fill="#e2a23b">軸電圧 ~</text>
 ${on?flow('M320 120V96H140V400H296V334H320',c,5)+`<circle cx="290" cy="105" r="${6+3*Math.sin(t*20)}" fill="#ffe08a" opacity=".9"/><circle cx="352" cy="300" r="${5+3*Math.cos(t*17)}" fill="#ffe08a" opacity=".9"/>`:''}
 ${brush&&!on?flow('M320 300V357H430V400',"var(--c3)",3):''}`;
 $('sv-r').innerHTML=[['電流の輪',s.loop?'閉じている':'切れている'],['軸受を通る電流',s.loop?'流れる(放電)':'ほぼ0'],['接地ブラシ',brush?'付いている':'なし']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');
 $('sv-w').innerHTML=s.loop?(bad?'<strong>絶縁が傷み、輪が閉じました。</strong>上下の軸受に電流が流れ、油膜を破って放電します(黄色の火花)。':'<strong>輪が閉じていて、軸受に電流が流れます。</strong>油膜で放電し、軸受の面にくぼみが並びます。'):brush?'上の軸受台の絶縁で輪を切り、接地ブラシで軸を大地の電位に保っています。軸受に電流は流れません。':'輪は切れていますが、軸の電位が浮いています。静電気などがたまると、別の所で放電するおそれがあります。接地ブラシを付けます。';
 [...$('sv-b').children].forEach(b=>b.setAttribute('aria-pressed',{ins,brush,bad}[b.dataset.k]?'true':'false'))}
$('sv-b').onclick=e=>{const q=e.target.dataset.k;if(!q)return;if(q==='ins')ins=ins?0:1;if(q==='brush')brush=brush?0:1;if(q==='bad')bad=bad?0:1;draw()};
let last=0;const loop=ts=>{if(cur==='bearing'&&$('sv-g').getBoundingClientRect().width&&!still){t+=Math.min(.05,(ts-last)/1000);draw()}last=ts;requestAnimationFrame(loop)};draw();requestAnimationFrame(loop);window.__sv={set(o){Object.assign({},o);if('ins'in o)ins=o.ins;if('brush'in o)brush=o.brush;if('bad'in o)bad=o.bad;draw()}}}
