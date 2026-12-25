// 励磁・GOVのページ: ガバナフリー運転と負荷制限運転、バランスメータ
// 1台の水車発電機が大きな系統につながっている模式。出力は開度に比例すると簡単にしている
// 調速機が求める開度 g = 負荷設定(65P) + 周波数のずれ/調定率、指令 = min(g, 負荷制限(77))、バランスメータ = g - 実際の開度
{let P65=.7,L=1,R=.05,ft=50,f=50,y=.7,T=[],acc=0,jump=0,note='';
$('gl-in').innerHTML=tex(`<p>運転中の調速機は、<b>負荷設定(65P)</b>と周波数のずれから「求める開度」を計算します。<b>負荷制限(77)</b>はその上限で、2つのうち<b>低いほう</b>がガイドベーンへの指令になります(低値選択)。負荷制限を上限にして周波数に応じて出力が変わる運転を<b>ガバナフリー運転</b>、負荷制限で開度を押さえて出力を一定にする運転を<b>負荷制限運転</b>といいます。求める開度と実際の開度の差を指す計器が<b>バランスメータ</b>です。</p>
<div id="gl-a"><div class="ctl"><label>負荷設定(65P) <output></output><input type="range" id="gl-p" min="0" max="100" value="70" step="1"></label><label>負荷制限(77) <output></output><input type="range" id="gl-l" min="0" max="100" value="100" step="1"></label></div>
<div style="display:flex;flex-wrap:wrap;gap:0 14px"><div class="exm" role="group" aria-label="運転の切り替え" id="gl-m"><button data-m="gf">ガバナフリー運転にする</button><button data-m="ll">負荷制限運転にする</button></div>
<div class="exm" role="group" aria-label="系統の周波数" id="gl-f"><button data-f="49.8">49.8 Hz</button><button data-f="50">50.0 Hz</button><button data-f="50.2">50.2 Hz</button><button data-f="51">51.0 Hz</button></div>
<div class="exm" role="group" aria-label="速度調定率" id="gl-r"><button data-r="0.03">調定率 3%</button><button data-r="0.05">調定率 5%</button></div></div>
<div style="display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center"><svg id="gl-b" viewBox="0 0 260 168" style="width:210px;flex:none;display:block" role="img" aria-label="バランスメータ"></svg><div style="flex:1 1 260px;min-width:0"><div id="gl-v" class="read"></div><p id="gl-w" class="say" role="status"></p></div></div>
<div><svg id="gl-g" style="width:100%;display:block" role="img" aria-label="開度の動き"></svg></div></div>
<div id="gl-c"><div><svg id="gl-h" style="width:100%;display:block" role="img" aria-label="周波数と出力の関係"></svg></div><p>斜めの線は調定率の線で、周波数が下がるほど出力が増えます。負荷制限の値で縦に切られ、そこより右へは行けません。赤い点がいまの運転点です。</p>
<p>$$\\text{求める開度}=\\text{負荷設定}+\\dfrac{\\dfrac{f_0-f}{f_0}}{R}$$</p><p>$$\\text{指令}=\\min(\\text{求める開度},\\ \\text{負荷制限})$$</p></div>
<div id="gl-d"><h2>2つの運転</h2><table><thead><tr><th></th><th>ガバナフリー運転</th><th>負荷制限運転(定出力運転)</th></tr></thead><tbody><tr><th>負荷制限(77)</th><td>上限(100%)にしておく</td><td>いまの開度まで下げて押さえる</td></tr><tr><th>出力の調整</th><td>負荷設定(65P)の上げ下げ</td><td>負荷制限の上げ下げ(負荷設定は上限へ上げておく)</td></tr><tr><th>周波数が下がったとき</th><td>調定率に応じて出力が増える</td><td>開度が制限で止まり、出力は増えない</td></tr><tr><th>周波数が上がったとき</th><td>出力が減る</td><td>小さな上昇には応じない。大きく上がると、求める開度が制限より下がって閉じる</td></tr><tr><th>使う場面</th><td>系統の周波数の安定に協力する、ふだんの運転</td><td>水位や放流の制約、機器の調子、試験などで出力を一定にしたいとき</td></tr></tbody></table>
<p>周波数が大きく上がったときに閉じる働きは、負荷制限運転でも残ります。負荷を失って回転が上がるときに、開度が制限のままにならないようにするためです。</p></div>
<div id="gl-k"><h2>バランスメータの見方</h2><ul><li><b>針が0</b>:求める開度と実際の開度が釣り合っています。ガバナフリー運転で落ち着いているときは0です。</li><li><b>針が動いて戻る</b>:負荷設定を変えたときや周波数が変わったときに、ガイドベーンが追いつくまでの間だけ振れます。負荷を手で上げるときは、針が大きく振れないように少しずつ上げます。</li><li><b>針が開の側に振れたまま</b>:負荷制限で開度を押さえていて、調速機はもっと開けたがっている状態です。振れの大きさは、制限を外したときに開く量です。</li></ul>
<p><b>負荷制限運転からガバナフリー運転へ戻すとき</b>は、先に負荷設定(65P)を下げて針を0に戻し、それから負荷制限を上限へ上げます。針が振れたまま負荷制限を上げると、ガイドベーンが一気に開き、出力が急に増えます。逆に負荷制限運転にするときは、負荷制限をいまの開度まで下げてから、負荷設定を上げます。</p></div>
<div id="gl-e"><h2>参考資料</h2><p class="note">バランスメータが何と何の差を示すかや名前は、調速機の製作者や年代で異なります。ここでは「求める開度と実際の開度の差」として示しています。系統の周波数は外から与え、出力は開度に比例すると簡単にしています。数値は例です。<br><a href="https://patents.google.com/patent/JP4839992B2/ja">ガバナフリー運転と定出力運転の切り替え(JP4839992B2)</a>、<a href="https://patents.google.com/patent/JP5797513B2/ja">負荷設定器65P・速度設定器65F・負荷制限器77と低値選択(JP5797513B2)</a>、<a href="https://patents.google.com/patent/JPS60222902A/ja">負荷制限運転と周波数の上昇(JPS60222902A)</a>、<a href="https://patents.google.com/patent/JP5868100B2/ja">負荷制限モードと周波数への応答(JP5868100B2)</a>、<a href="https://www.hitachihyoron.com/jp/pdf/1958/01/1958_01_01.pdf">調速機の盤の負荷制限・開度の指示計と平衡計(日立評論 1958)</a>、<a href="https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q1235039117">負荷を上げるときのバランスメータの監視(体験談)</a></p></div>`);
const out=(id,v)=>$(id).previousElementSibling.textContent=v,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const req=()=>cl(P65+(50-f)/50/R,0,1),cmd=()=>Math.min(req(),L);
function meter(b){const M=40,v=cl(b*100,-M,M),A=t=>Math.PI*(1-(t+M)/(2*M)),cx=130,cy=116,r=96,pt=(ang,rr)=>[cx+rr*Math.cos(ang),cy-rr*Math.sin(ang)];
 let s=`<path d="M${pt(Math.PI,r)}A${r} ${r} 0 0 1 ${pt(0,r)}" fill="none" stroke="var(--grid)" stroke-width="10"/><path d="M${pt(A(-1.5),r)}A${r} ${r} 0 0 1 ${pt(A(1.5),r)}" fill="none" stroke="var(--c3)" stroke-width="10"/>`;
 [-40,-20,0,20,40].forEach(t=>{const q=A(t),[x1,y1]=pt(q,r-12),[x2,y2]=pt(q,r+7),[tx,ty]=pt(q,r-27);s+=`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--sub)" stroke-width="1.5"/><text x="${tx}" y="${ty+4}" text-anchor="middle" font-size="11" class="s">${t>0?'+':''}${t}</text>`});
 const[nx,ny]=pt(A(v),r-6);s+=`<path d="M${cx} ${cy}L${nx} ${ny}" stroke="${Math.abs(b)>.01?'var(--c2)':'var(--c3)'}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="var(--sub)"/><text x="24" y="136" font-size="12" class="s">閉</text><text x="236" y="136" text-anchor="end" font-size="12" class="s">開</text><text x="${cx}" y="160" text-anchor="middle" font-size="13">バランスメータ <tspan font-weight="700">${(b*100>=0?'+':'')+(b*100).toFixed(1)}%</tspan></text>`;$('gl-b').innerHTML=s}
function charts(){const g=req(),X=[-60,0];
 if($('gl-g').clientWidth)plot($('gl-g'),{x:X,y:[0,100],xt:[-60,-45,-30,-15,0],yt:[0,25,50,75,100],xl:'時間 [秒](0がいま)',yl:'開度 [%]',h:200,s:[{d:T.map(p=>[p[0],p[2]*100]),c:'--c2',n:'求める開度',w:1.6,dash:1,at:[-58,Math.min(96,(T[0]?.[2]??g)*100+5)]},{d:T.map(p=>[p[0],p[3]*100]),c:'--red',n:L<.999?'負荷制限':'',w:1.4,dash:1,at:[-30,Math.min(97,L*100+5)]},{d:T.map(p=>[p[0],p[1]*100]),c:'--c1',n:'実際の開度',w:2.6,at:[-2,cl(y*100-8,6,94),'end']}],pts:[]});
 if($('gl-h').clientWidth){const F=[],D=[];for(let fq=48.8;fq<=51.2001;fq+=.02){const gg=cl(P65+(50-fq)/50/R,0,1);D.push([gg*100,fq]);F.push([Math.min(gg,L)*100,fq])}
  plot($('gl-h'),{x:[0,100],y:[48.8,51.2],xt:[0,25,50,75,100],yt:[48.8,49.2,49.6,50,50.4,50.8,51.2],yf:v=>v.toFixed(1),xl:'出力(開度) [%]',yl:'周波数 [Hz]',h:240,s:[{d:D,c:'--sub',n:'',w:1,dash:1},{d:F,c:'--c1',n:'調定率の線',w:2.6,at:[Math.min(F[F.length-1][0]+3,70),51.05]},{d:[[0,50],[100,50]],c:'--grid',n:'',w:1},...(L<.999?[{d:[[L*100,48.8],[L*100,51.2]],c:'--red',n:'負荷制限',w:1.2,dash:1,at:[L*100-2,48.95,'end']}]:[])],pts:[{x:y*100,y:f,n:`${(y*100).toFixed(0)}%・${f.toFixed(2)} Hz`,a:y>.6?'end':'start',dx:y>.6?-9:9}]})}}
function say(){const g=req(),c=cmd(),b=g-y,lim=L<.999&&g>L+.002,mv=Math.abs(c-y)>.004;
 let t;if(jump)t='<strong style="color:var(--red)">針が開の側に振れたまま負荷制限を上げたので、ガイドベーンが一気に開き、出力が急に増えました。</strong>先に負荷設定を下げて針を0に戻してから、負荷制限を上げます。';
 else if(lim)t=`<b>負荷制限運転</b>:開度が負荷制限(${(L*100).toFixed(0)}%)で止まっています。針が開の側に${(b*100).toFixed(1)}%振れているのは、制限を外すとそれだけ開くという意味です。`+(f<49.99?'周波数が下がっても、出力は増えません。':'');
 else if(L<.999&&f>50.01)t=`周波数が上がって、求める開度が負荷制限より下がったので、負荷制限運転中でも調速機が閉じています。`;
 else if(mv)t='ガイドベーンが求める開度へ動いている間、針が振れます。';
 else if(L>=.999)t=`<b>ガバナフリー運転</b>:針は0で釣り合っています。`+(Math.abs(f-50)>.01?`周波数が${f.toFixed(1)} Hzなので、調定率${(R*100).toFixed(0)}%に従って開度が${((50-f)/50/R*100).toFixed(0)}%${f<50?'増えて':'減って'}います。`:'周波数が変わると、調定率に従って出力が変わります。');
 else t='負荷制限は求める開度より上にあり、いまは速度制御が開度を決めています(ガバナフリーと同じ動き)。';
 if(note&&!jump)t=note+' '+t;$('gl-w').innerHTML=t}
function ui(){out('gl-p',(P65*100).toFixed(0)+'%');out('gl-l',(L*100).toFixed(0)+'%');$('gl-p').value=Math.round(P65*100);$('gl-l').value=Math.round(L*100);
 [...$('gl-f').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.f===ft));[...$('gl-r').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r===R));const md=L>=.999?'gf':req()>L+.002?'ll':'';[...$('gl-m').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===md))}
function show(){const g=req();meter(g-y);charts();say();$('gl-v').innerHTML=[['求める開度',(g*100).toFixed(1)+'%'],['負荷制限',(L*100).toFixed(0)+'%'],['実際の開度(出力)',(y*100).toFixed(1)+'%'],['周波数',f.toFixed(2)+' Hz']].map(([p,q])=>`<div>${p}<b>${q}</b></div>`).join('')}
function step(dt){f+=(ft-f)*Math.min(1,dt/1.5);const c=cmd(),d=c-y;y+=cl(d*Math.min(1,dt/1.2),-.04*dt,.04*dt);if(jump&&Math.abs(cmd()-y)<.003)jump=0;
 acc+=dt;if(acc>=.25){acc=0;T=T.map(p=>[p[0]-.25,p[1],p[2],p[3]]).filter(p=>p[0]>=-60);T.push([0,y,req(),L])}}
function settle(){f=ft;y=cmd();T=[];for(let i=-60;i<=0;i+=.25)T.push([i,y,req(),L])}
const changed=()=>{note='';if(still){settle()}ui();show()};
$('gl-p').oninput=e=>{jump=0;P65=e.target.value/100;changed()};
$('gl-l').oninput=e=>{const nl=e.target.value/100;jump=nl>L&&Math.min(req(),nl)-y>.05?1:jump&&nl>=L?1:0;L=nl;changed();if(jump)say()};
$('gl-f').onclick=e=>{const v=e.target.dataset.f;if(v===undefined)return;ft=+v;changed()};
$('gl-r').onclick=e=>{const v=e.target.dataset.r;if(v===undefined)return;R=+v;changed()};
$('gl-m').onclick=e=>{const m=e.target.dataset.m;if(!m)return;jump=0;
 if(m==='gf'){const g=req();P65=cl(P65-(g-y),0,1);L=1;changed();note='負荷設定を下げて針を0に戻してから、負荷制限を上限へ上げました。'}
 else{L=Math.round(y*100)/100;P65=1;changed();note='負荷制限をいまの開度まで下げてから、負荷設定を上限へ上げました。'}
 say()};
settle();ui();show();addEventListener('resize',()=>charts());
let last=0,fr=0;const loop=ts=>{const dt=Math.min(.1,(ts-last)/1000||0);last=ts;if(cur==='simulator'&&$('gl-b').getBoundingClientRect().width&&!still){step(dt);fr+=dt;if(fr>.1){fr=0;show()}}requestAnimationFrame(loop)};requestAnimationFrame(loop);
window.__gl={set(o){if(o.p!==undefined)P65=o.p;if(o.l!==undefined)L=o.l;if(o.f!==undefined)ft=o.f;if(o.r!==undefined)R=o.r;if(o.run){for(let i=0;i<o.run*10;i++)step(.1)}else settle();ui();show()},jump(){jump=1;say()}}}
