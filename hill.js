// 1ページ目: 等効率曲線(目玉カーブ)とキャビテーションの発生領域。形は傾向を示す概念図
{const TY={f:{n:'フランシス水車',H:100,hs:2,e:93,c:[1,.88],a:[.3,.46],t:.45,s:q=>.03+.045*q*q,x:'羽根が固定なので、目玉が小さめです。設計点から流量が離れると、効率が下がります。'},
 p:{n:'プロペラ水車(羽根固定)',H:20,hs:-3,e:92,c:[1,.9],a:[.3,.21],t:.5,s:q=>.3+.35*q*q,x:'流量が少し変わるだけで効率が急に落ちるため、目玉が流量方向に薄くなります。'},
 k:{n:'カプラン水車(羽根可変)',H:20,hs:-3,e:93,c:[1,.78],a:[.36,.95],t:.45,s:q=>.3+.35*q*q,x:'羽根の角度を流量に合わせるので、目玉が流量方向に大きく広がります。部分負荷でも高い効率を保てます。'}};
const LV=[92,90,88,85,80,70],X0=.72,X1=1.28,Q0=.2,Q1=1.2;let ty='f';
const eta=(T,n,q)=>T.e-18*(((n-T.c[0])/T.a[0])**2+((q-T.c[1]-T.t*(n-1))/T.a[1])**2);
const ring=(T,L)=>{const r=Math.sqrt((T.e-L)/18);return range(0,2*Math.PI,72,a=>{const n=T.c[0]+T.a[0]*r*Math.cos(a);return[n,T.c[1]+T.t*(n-1)+T.a[1]*r*Math.sin(a)]})};
// 発生領域 [名前, 多角形, 名札の位置, 起こる条件, 判定]
const ZF=[['入口・負圧面',[[.72,.2],[.84,.2],[.9,1.2],[.72,1.2]],[.735,.72],'設計より高い落差。流れが羽根の背側ではがれる',(n,q)=>n<.84+.06*(q-.2)],['入口・圧力面',[[1.16,.2],[1.28,.2],[1.28,1.2],[1.22,1.2]],[1.15,.62],'設計より低い落差。流れが羽根の腹側ではがれる',(n,q)=>n>1.16+.06*(q-.2)],
 ['出口・進行気泡',[[.72,1.02],[1.28,1.1],[1.28,1.2],[.72,1.2]],[.93,1.15],'大流量。羽根出口の流速が上がり、圧力が下がる',(n,q)=>q>1.02+.143*(n-.72)],['羽根間の渦',[[.72,.2],[1.28,.2],[1.28,.36],[.72,.36]],[.94,.27],'小流量。羽根の間で流れがはがれて渦になる',(n,q)=>q<.36],['吸出し管のらせん渦',[[.72,.4],[1.28,.4],[1.28,.74],[.72,.74]],[.9,.45],'部分負荷。旋回の中心で圧力が下がる',(n,q)=>q>=.4&&q<.74]];
const ZK=[['羽根の負圧面',[[.72,.95],[1.28,1.05],[1.28,1.2],[.72,1.2]],[.92,1.14],'大流量・大きな羽根角。背側の圧力が広く下がる',(n,q)=>q>.95+.18*(n-.72)],['入口・負圧面',[[.72,.2],[.82,.2],[.86,1.2],[.72,1.2]],[.73,.6],'設計より高い落差。入口で流れがはがれる',(n,q)=>n<.82+.04*(q-.2)],['翼端のすき間',[[.82,.2],[1.28,.2],[1.28,.4],[.82,.4]],[.93,.28],'羽根の先端とディスチャージリングのすき間の漏れ流れ。広い範囲で起こりうる',()=>true]];
const CL=['--c1','--c4','--red','--c2','--c3'];
function chart(sv,T,o){const w=Math.max(230,sv.clientWidth),h=window.plotH?.(sv)||o.h,L=o.big?46:34,B=o.big?(h<165?20:h<260?36:46):30,X=v=>L+(v-X0)/(X1-X0)*(w-L-10),Y=v=>h-B-(v-Q0)/(Q1-Q0)*(h-B-14),P=d=>'M'+d.map(p=>X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L')+'Z';sv.setAttribute('viewBox',`0 0 ${w} ${h}`);sv.style.height=h+'px';
 const Z=o.big?(ty==='f'?ZF:ZK):[],B2=h<260;
 sv.innerHTML=`<clipPath id="${sv.id}c"><rect x="${L}" y="14" width="${w-L-10}" height="${h-B-14}"/></clipPath><g clip-path="url(#${sv.id}c)">${[...LV].reverse().map((l,i)=>`<path d="${P(ring(T,l))}" fill="var(--c1)" fill-opacity=".09" stroke="var(--c1)" stroke-width="${l===90?2.6:1.4}"/>`).join('')}${Z.map((z,i)=>`<path d="${P(z[1])}" fill="var(${CL[i]})" fill-opacity="${z[4](o.n,o.q)&&z[0]!=='翼端のすき間'?.34:.13}" stroke="var(${CL[i]})" stroke-dasharray="5 4"/>`).join('')}</g>`
 +[.2,.4,.6,.8,1,1.2].filter((v,i)=>i%2||h>230).map(v=>`<text class="s" x="${L-6}" y="${Y(v)+4}" font-size="13" text-anchor="end">${(v*100).toFixed(0)}</text>`).join('')+[.8,1,1.2].map(v=>`<text class="s" x="${X(v)}" y="${h-B+(h<260?14:17)}" font-size="13" text-anchor="middle">${v}</text>`).join('')+`<path d="M${L} 14V${h-B}H${w-10}" fill="none" stroke="var(--sub)"/>`
 +(o.big&&h>=165?`<text class="s" x="${w-10}" y="${h<165?26:h-5}" font-size="${h<165?12:13}" text-anchor="end" paint-order="stroke" stroke="var(--pane)" stroke-width="4">単位回転速度 n₁₁(← 高落差 低落差 →)</text>`:'')
 +(o.big?[90,85,80].map(l=>{const r=ring(T,l)[ty==='f'?6:4];return r[1]<1.18&&r[0]<1.26?`<text x="${X(r[0])}" y="${Y(r[1])}" font-size="13" text-anchor="middle" paint-order="stroke" stroke="var(--pane)" stroke-width="4">${l}%</text>`:''}).join(''):'')
 +Z.map((z,i)=>B2&&!z[4](o.n,o.q)?'':`<text x="${Math.min(X(z[2][0]),w-12-[...z[0]].reduce((a,c)=>a+(c>'\u2fff'?13.6:7.5),0))}" y="${Y(z[2][1])}" font-size="13.5" font-weight="700" paint-order="stroke" stroke="var(--pane)" stroke-width="4">${z[0]}</text>`).join('')
 +`<circle cx="${X(T.c[0])}" cy="${Y(T.c[1])}" r="3.5" fill="var(--c1)"/><circle cx="${X(clamp(o.n,X0,X1))}" cy="${Y(o.q)}" r="${o.big?8:6}" fill="var(--red)" stroke="var(--pane)" stroke-width="2.5"/>`}
function draw(){const h=+$('h-h').value/100,q=+$('h-q').value/100,hs=+$('h-s').value,T=TY[ty],n=1/Math.sqrt(h),H=T.H*h,sg=(10.33-.24-hs)/H,sc=T.s(q),Z=(ty==='f'?ZF:ZK),on=Z.filter(z=>z[0]!=='翼端のすき間'&&z[4](n,q));
 $('h-h-v').textContent=(h*100).toFixed(0)+'%('+H.toFixed(0)+' m)';$('h-q-v').textContent=(q*100).toFixed(0)+'%';$('h-s-v').textContent=(hs<0?'−':'')+Math.abs(hs).toFixed(1)+' m';
 $('h-pick').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===ty));$('h-x').innerHTML=`<b>${T.n}</b>:${T.x}`;
 if(PD.open)pop(n,q);
 if(cur!=='model'||!$('h-big').clientWidth)return;
 for(const k in TY){chart($('h-'+k),TY[k],{h:190,n,q});$('he-'+k).textContent=eta(TY[k],n,q)>40?eta(TY[k],n,q).toFixed(0)+'%':'大きく低下'}
 chart($('h-big'),T,{h:400,n,q,big:1});const top=ty==='f'?.16:1.2;
 plot($('h-sg'),{x:[20,120],y:[0,top],xt:[20,40,60,80,100,120],yt:ty==='f'?[0,.05,.1,.15]:[0,.4,.8,1.2],xl:'流量 [%]',yl:'キャビテーション係数 σ',h:230,fx:x=>'流量 '+x.toFixed(0)+'%',fill:[{d:[...range(20,120,40,x=>[x,T.s(x/100)]),[120,0],[20,0]],c:'--red'}],s:[{d:range(20,120,40,x=>[x,T.s(x/100)]),c:'--red',n:'臨界 σc'},{d:[[20,Math.min(top,sg)],[120,Math.min(top,sg)]],c:'--c1',n:'発電所 σ',w:3}],pts:[{x:q*100,y:clamp(sg,0,top),n:sg>sc?'余裕あり':'発生',dy:-10,dx:q>.9?-8:8,a:q>.9?'end':'start'}]});
 $('h-r').innerHTML=[['発電所の σ',sg.toFixed(3)],['臨界 σc',sc.toFixed(3)],['判定',sg>sc*1.15?'発生しにくい':sg>sc?'余裕が小さい':'発生しやすい'],['効率(概念)',eta(T,n,q).toFixed(0)+'%']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');
 $('h-say').textContent=on.length?'いまの運転点:'+on.map(z=>`${z[0]}(${z[3]})`).join('、'):'いまの運転点は、特有の発生領域から外れています。';if(PD.open)PD.querySelector('#h-r2').innerHTML=$('h-r').innerHTML}
$('h-pick').onclick=e=>{const b=e.target.closest('button');if(b){ty=b.dataset.k;$('h-s').value=TY[ty].hs;draw()}};['h-h','h-q','h-s'].forEach(i=>$(i).oninput=draw);addEventListener('resize',draw);document.fonts?.ready.then(draw);
document.querySelectorAll('#h-more td,#h-more th').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tex(e.innerHTML)});
// 目玉カーブだけを大きく見る。図をタップ(クリック)すると、ゆがまない縦横比で開く
const mk=h=>{const t=document.createElement('template');t.innerHTML=h;return t.content.firstElementChild},PD=mk('<dialog id="h-pd" aria-label="目玉カーブを大きく表示"><div class="one-h"><b></b><button type="button">閉じる</button></div><div class="h-pw"><svg id="h-pop" role="img" aria-label="等効率曲線とキャビテーションの発生領域"></svg></div><p class="h-pn">縦:流量 [%] 横:単位回転速度 n₁₁ 赤い点:いまの運転点</p><div class="h-pc"><div class="exm" role="group" aria-label="水車の種類" id="h-pk2"><button data-k="f">フランシス</button><button data-k="p">プロペラ</button><button data-k="k">カプラン</button></div><div class="ctl"><label>有効落差 <output id="h-h2-v"></output><input type="range" id="h-h2" min="65" max="140"></label><label>流量 <output id="h-q2-v"></output><input type="range" id="h-q2" min="25" max="118"></label><label>吸出し高さ Hs <output id="h-s2-v"></output><input type="range" id="h-s2" min="-8" max="6" step=".5"></label></div><div class="read" id="h-r2"></div></div></dialog>');$('p-model').append(PD);
// 拡大した窓の中でも、落差・流量・吸出し高さと水車の種類を変えられる(元の操作と連動)
['h','q','s'].forEach(x=>PD.querySelector('#h-'+x+'2').oninput=e=>{$('h-'+x).value=e.target.value;draw()});PD.querySelector('#h-pk2').onclick=e=>{const b=e.target.closest('button');if(b){ty=b.dataset.k;$('h-s').value=TY[ty].hs;draw()}};
addEventListener('keydown',e=>{if(e.key==='Escape'&&PD.open)PD.close()});
function pop(n,q){const T=TY[ty],sv=$('h-pop'),w=sv.parentElement.clientWidth;PD.querySelector('b').textContent='目玉カーブ('+T.n+')';sv.style.width=w+'px';chart(sv,T,{h:Math.round(Math.max(240,w<600?Math.min(w*1.05,innerHeight*.9-330):Math.min(w*.62,innerHeight*.9-260))),n,q,big:1});
 for(const x of['h','q','s']){PD.querySelector('#h-'+x+'2').value=$('h-'+x).value;PD.querySelector('#h-'+x+'2-v').textContent=$('h-'+x+'-v').textContent}PD.querySelector('#h-pk2').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===ty));PD.querySelector('#h-r2').innerHTML=$('h-r').innerHTML}
// 解説の窓が開いていれば、その右に並べて、両方を同時に見られるようにする
const place=()=>{const d=$('one-d'),r=d?.open&&innerWidth>=900?d.getBoundingClientRect():null;if(r){const l=r.right+10;Object.assign(PD.style,{left:l+'px',top:Math.max(8,r.top)+'px',transform:'none',width:Math.max(380,innerWidth-l-10)+'px'})}else PD.removeAttribute('style')};
const open=()=>{if(PD.open)return;PD.show();place();draw()};PD.querySelector('button').onclick=()=>PD.close();
{const sv=$('h-big');sv.setAttribute('tabindex','0');sv.style.cursor='zoom-in';sv.setAttribute('aria-label','等効率曲線とキャビテーションの発生領域(押すと大きく表示)');sv.onclick=open;sv.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};
 const b=mk('<button type="button" class="h-zb" aria-label="目玉カーブを大きく表示">⤢ 拡大</button>');b.onclick=open;const put=()=>{const p=sv.parentElement;if(p&&b.parentElement!==p){p.style.position=p.style.position||'relative';p.append(b)}};put();new MutationObserver(put).observe(document.body,{childList:true,subtree:true})}
window.__h={ty:k=>{ty=k;$('h-s').value=TY[k].hs;draw()},open}}
