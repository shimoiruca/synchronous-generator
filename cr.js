// 事故・保護のページ: 水力発電所の主回路(単線結線図)と保護の範囲。揚水発電所の機器も重ねて見られる
{const E=[
['g','発電機','G',60,250,'同期発電機。電機子巻線はY結線で、中性点を接地装置を通して大地につなぐ。','87G(発電機の内部の短絡)、64G(固定子の地絡)、40(界磁喪失)、32(逆電力)など'],
['ngr','中性点の接地装置','NGR',60,370,'発電機の中性点を、接地変圧器と抵抗を通して接地する。地絡の電流を小さく抑えつつ、地絡を検出できるようにする。','64G(地絡過電圧で検出)'],
['ct1','変流器(発電機側)','CT',140,250,'電流を小さくして、保護継電器と計器へ送る。発電機の差動保護の片側になる。',''],
['rv','相反転断路器','89R',215,250,'揚水発電所だけにある。2相を入れ替えて、相の順を逆にする。発電と揚水で回る向きが逆になるため。','',1],
['gcb','発電機遮断器','52G',290,250,'発電機と主変圧器の間の遮断器。揚水発電所では、モードの切り替えや起動のたびに開け閉めする。','',1],
['vt','計器用変圧器','VT',350,170,'電圧を小さくして、自動電圧調整器、同期検定、保護継電器へ送る。',''],
['ext','励磁用変圧器','励磁Tr',380,370,'発電機の出力の一部を取り出し、サイリスタ励磁装置へ送る。',''],
['aux','所内変圧器','所内Tr',450,370,'発電所の中のポンプ、照明、制御装置へ電気を送る。',''],
['sfc','起動装置(サイリスタ始動)','SFC',520,420,'揚水発電所だけにある。周波数を0から上げながら電気を送り、発電電動機を揚水の向きに加速する。起動用の断路器で切り替えてつなぐ。','',1],
['ct2','変流器(変圧器の低圧側)','CT',520,250,'変圧器の差動保護の片側になる。',''],
['mtr','主変圧器','主Tr',600,250,'発電機の電圧(十数kV)を、送電の電圧(数十〜数百kV)に上げる。','87T(変圧器の内部の短絡)、96(ブッフホルツ継電器)、油温'],
['ct3','変流器(変圧器の高圧側)','CT',680,250,'変圧器の差動保護のもう片側になる。',''],
['cb','遮断器','52',745,250,'事故のとき、大きな電流を切って、発電所を系統から切り離す。同期投入のときに閉じる。',''],
['ds','断路器','89',805,250,'電流の流れていないときに開け閉めして、点検する機器を確実に切り離す。電流は切れない。',''],
['ln','送電線','',870,250,'変電所へつながる。','送電線の保護(距離継電器など)']];
let pump=0,zone=1,sel='g';
$('mc-in').innerHTML=`<p>発電機から送電線までの主な機器を、1本の線で表した<b>単線結線図</b>です。機器を押すと、役割と、受け持つ保護が出ます。</p><div id="mc-md" class="exm" role="group" aria-label="発電所の種類"><button data-p="0">一般の水力発電所</button><button data-p="1">揚水発電所</button></div>
<div class="v3"><div><div id="mc-st" class="exs" style="background:var(--pane);height:auto;min-height:0"><svg id="mc-sv" role="img" aria-label="主回路の単線結線図"></svg></div><div class="exv"><button id="mc-z" aria-pressed="true">保護の範囲を重ねる</button></div></div><div><div id="mc-say" class="exd"></div></div></div><div id="mc-r" class="read"></div>
<div id="mc-pa"><h2>機器の役割</h2><div class="scroll"><table><thead><tr><th>機器</th><th>役割</th></tr></thead><tbody>${E.map(e=>`<tr><th>${e[1]}${e[7]?'(揚水)':''}</th><td>${e[5]}</td></tr>`).join('')}</tbody></table></div></div>
<div id="mc-pb"><h2>保護の範囲</h2><p>差動保護は、範囲の両端の変流器の電流を比べ、入る電流と出る電流が合わないとき、範囲の中の事故と判断します。範囲どうしを少し重ね、すき間を作らないようにします。</p><table><tbody><tr><th>発電機の差動(87G)</th><td>中性点側と出口側の変流器の間。発電機の巻線の短絡を見る</td></tr><tr><th>変圧器の差動(87T)</th><td>主変圧器の低圧側と高圧側の変流器の間。変圧比と結線のずれを補正して比べる</td></tr><tr><th>後備の保護</th><td>過電流(51)や距離継電器が、差動保護が働かなかったときの後ろ盾になる</td></tr></tbody></table><p>事故ごとの動きは、このページの「事故の流れ」で見られます。</p></div>
<div id="mc-pc"><h2>揚水発電所の回路</h2><p>揚水発電所では、発電と揚水で回る向きが逆になるので、主回路に機器が加わります。</p><table><tbody><tr><th>相反転断路器(89R)</th><td>2相を入れ替えて相の順を逆にし、電動機として逆向きに回す</td></tr><tr><th>発電機遮断器(52G)</th><td>起動や切り替えのたびに開け閉めするので、開閉の回数に強いものを使う</td></tr><tr><th>起動装置(SFC)と起動用断路器</th><td>周波数を上げながら電動機を加速する。1組で何台かを順に起動する発電所もある</td></tr></tbody></table><p class="note">機器の並びと記号は、代表的な例です。発電所ごとに、遮断器の位置や所内電源の取り方が違います。器具番号は、<a href="#numbers">制御器具番号</a>で確かめられます。</p></div>`;
function draw(){const g=$('mc-sv'),W=920,H=470;g.setAttribute('viewBox',`0 0 ${W} ${H}`);g.style.cssText='width:100%;display:block';const V=E.filter(e=>pump||!e[7]),c='var(--ink)';let s='';
 // 母線
 s+=`<path d="M85 250H${W-30}" stroke="${c}" stroke-width="3" fill="none"/><path d="M60 280V340" stroke="${c}" stroke-width="2"/><path d="M350 250V195M380 250V340M450 250V340" stroke="${c}" stroke-width="2"/>`+(pump?`<path d="M470 250V300H520V395" stroke="${c}" stroke-width="2" fill="none"/><text x="482" y="294" font-size="11" class="s">起動用断路器</text>`:'');
 if(zone)s+=`<rect x="30" y="205" width="125" height="90" rx="10" fill="#2f8fd8" opacity=".12" stroke="#2f8fd8" stroke-dasharray="6 4"/><text x="36" y="200" font-size="12" fill="#2f8fd8">87G 発電機の差動</text><rect x="505" y="205" width="190" height="90" rx="10" fill="#e2492f" opacity=".1" stroke="#e2492f" stroke-dasharray="6 4"/><text x="545" y="200" font-size="12" fill="#e2492f">87T 変圧器の差動</text><rect x="690" y="215" width="210" height="70" rx="10" fill="#3fbf6f" opacity=".1" stroke="#3fbf6f" stroke-dasharray="6 4"/><text x="760" y="310" font-size="12" fill="#3fbf6f">送電線の保護</text>`;
 for(const e of V){const[id,n,sy,x,y]=e,on=id===sel,k=on?'#f2a23b':c;let sh='';
  if(id==='g')sh=`<circle cx="${x}" cy="${y}" r="26" fill="var(--pane)" stroke="${k}" stroke-width="3"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="18" font-weight="700" style="fill:${k}">G</text>`;
  else if(id==='mtr'||id==='ext'||id==='aux'||id==='vt')sh=id==='mtr'?`<circle cx="${x-12}" cy="${y}" r="20" fill="none" stroke="${k}" stroke-width="3"/><circle cx="${x+12}" cy="${y}" r="20" fill="none" stroke="${k}" stroke-width="3"/>`:`<circle cx="${x}" cy="${y-9}" r="12" fill="var(--pane)" stroke="${k}" stroke-width="2.5"/><circle cx="${x}" cy="${y+9}" r="12" fill="var(--pane)" stroke="${k}" stroke-width="2.5"/>`;
  else if(id==='ngr')sh=`<rect x="${x-10}" y="${y-28}" width="20" height="40" fill="var(--pane)" stroke="${k}" stroke-width="2.5"/><path d="M${x-14} ${y+22}H${x+14}M${x-9} ${y+28}H${x+9}M${x-4} ${y+34}H${x+4}" stroke="${k}" stroke-width="2"/>`;
  else if(id.startsWith('ct'))sh=`<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="${k}" stroke-width="2.5"/>`;
  else if(id==='cb'||id==='gcb')sh=`<rect x="${x-13}" y="${y-13}" width="26" height="26" fill="var(--pane)" stroke="${k}" stroke-width="3"/>`;
  else if(id==='ds'||id==='rv')sh=`<path d="M${x-16} ${y}L${x+12} ${y-14}" stroke="${k}" stroke-width="3"/><circle cx="${x-16}" cy="${y}" r="3" style="fill:${k}"/><circle cx="${x+16}" cy="${y}" r="3" style="fill:${k}"/>`+(id==='rv'?`<path d="M${x-8} ${y+16}l8 6l8 -6" fill="none" stroke="${k}" stroke-width="2"/>`:'');
  else if(id==='sfc')sh=`<rect x="${x-26}" y="${y-22}" width="52" height="40" rx="4" fill="var(--pane)" stroke="${k}" stroke-width="2.5"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="12" font-weight="700" style="fill:${k}">~/~</text>`;
  else if(id==='ln')sh=`<path d="M${x-14} ${y-20}L${x+10} ${y}L${x-14} ${y+20}" fill="none" stroke="${k}" stroke-width="2.5"/>`;
  const ty=id==='vt'?y-34:['ext','aux','ngr','sfc'].includes(id)?y+(id==='sfc'?34:id==='ngr'?52:36):y-34;
  s+=`<g class="mc-e" data-id="${id}" tabindex="0" role="button" aria-label="${n}" style="cursor:pointer">${sh}<rect x="${x-34}" y="${y-36}" width="68" height="72" fill="transparent"/><text x="${x}" y="${ty}" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:${k}">${sy||n}</text></g>`}
 g.innerHTML=s;const e=E.find(q=>q[0]===sel)||E[0];$('mc-say').innerHTML=`<b>${e[1]}${e[7]?'(揚水発電所)':''}</b>${e[5]}${e[6]?`<br>保護: ${e[6]}`:''}`;
 [...$('mc-md').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===pump));$('mc-z').setAttribute('aria-pressed',!!zone);
 $('mc-r').innerHTML=[['機器の数',V.length],['差動保護の範囲',zone?'表示':'なし']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('')}
$('mc-sv').onclick=e=>{const t=e.target.closest('.mc-e');if(t){sel=t.dataset.id;draw()}};$('mc-sv').onkeydown=e=>{if(e.key==='Enter'){const t=e.target.closest('.mc-e');if(t){sel=t.dataset.id;draw()}}};
$('mc-md').onclick=e=>{const p=e.target.dataset.p;if(p!==undefined){pump=+p;if(!pump&&E.find(q=>q[0]===sel)[7])sel='g';draw()}};$('mc-z').onclick=()=>{zone=zone?0:1;draw()};
draw()}
