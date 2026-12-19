// 1ページ目: ドラフト給気管。形、弁の動かし方、空気の取り方を変えて、旋回流と水圧脈動への効き方を比べる
// b:管だけで脈動を減らす割合 sw:旋回を弱める割合 e:空気が渦の中心へ届く度合い c:弁全開・負圧5mでの空気量[流量比%] dr:管による損失[%] in:空気の出口が中心寄りか
const AT=[
 {n:'なし',b:0,sw:0,e:0,c:0,dr:0,in:0},
 {n:'竹槍形',b:.05,sw:.04,e:.6,c:2,dr:.15,in:.7,w:'管壁から斜め切りの管を1本差し込む',g:'作りが簡単で、既設の水車にも付けやすい。切り口を下流へ向けると、流れが空気を引き出す',d:'空気が1か所に集まる。片持ちなので、渦に揺すられて根元が疲れやすい'},
 {n:'T字形',b:.1,sw:.06,e:.85,c:2.2,dr:.3,in:.85,w:'中心まで伸ばした管の先で左右に分け、下面の穴から出す',g:'死水コアの広い範囲へ空気を配れる',d:'先が重く、曲げと振動に強い支えがいる。大流量では抵抗になる'},
 {n:'十字形',b:.2,sw:.15,e:.9,c:2.6,dr:.6,in:.85,w:'管を十字に渡し、両端を管壁で支えて下面の穴から出す',g:'全体へ配れる。管そのものが旋回のじゃまをし、支えも強い',d:'流路をふさぐので、定格付近の損失が最も大きい。流線形の断面にして減らす'},
 {n:'主軸中心',b:0,sw:0,e:1,c:2,dr:.03,in:1,w:'主軸の中を通し、ランナ中心の下から出す',g:'渦の中心へ直接届く。流れの中に管がなく、損失が小さい',d:'軸に穴と回転継手がいる。新設や大きな改修でないと付けにくい'},
 {n:'フィン付き',b:.3,sw:.2,e:.5,c:2,dr:.4,in:0,w:'管壁に立てた板の後ろ側から出す',g:'板が旋回を弱め、空気が渦を抑える。中心に管を出さない',d:'管壁側は中心ほど圧力が下がらず、自然給気の量が減りやすい'}];
const AM=[['閉','弁を閉じ、管だけの影響を見る'],['固定式','開度によらず、いつも同じだけ開く'],['開閉式','決めた開度の範囲だけ開く'],['GV連動','ガイドベーン開度に合わせて、弁の開きを連続して変える']];
const AIR={t:0,m:3,v:.6,f:0};
const valveOf=(g,m=AIR.m)=>m===0?0:m===1?AIR.v:m===2?(g>=.3&&g<=.65?AIR.v:0):AIR.v*clamp(Math.min((g-.12)/.18,(.72-g)/.22),0,1);
function airOf(g,t=AIR.t,m=AIR.m){const h=hydro(g),a=AT[t],k=h.cu2*h.cu2/19.62,val=t?valveOf(g,m):0,wall=h.p2+.3*k,core=h.p2-.6*k,p=core*a.in+wall*(1-a.in);
 const qa=t?(AIR.f?3*val:a.c*val*Math.sqrt(Math.max(0,-p)/5)):0,bg=.7,A0=bg+5.3*Math.exp(-(((h.qr-.52)/.17)**2))+Math.max(0,h.qr-1.06)*12,R=.8*(1-Math.exp(-a.e*qa/.6));
 const A=bg+(A0-bg)*(1-a.b)*(1-R)+Math.max(0,qa-2.2)*.5,d=-.5*qa-.3*Math.max(0,qa-2)**2-a.dr*h.qr*h.qr+.45*(1-Math.min(1,A/A0))*Math.min(1,(A0-bg)/5);
 return{h,val,p,qa,A0,A,R,k:Math.min(1,(1-a.b)*(1-R)),sw:1-a.sw,d:t?d:0}}
if(typeof document!=='undefined'){
const sg=(v,d=1)=>(v<-.049?'−':v>.049?'+':'±')+Math.abs(v).toFixed(d),pc1=v=>v.toFixed(1)+'%';
// 形の絵。上から水が流れ、明るい点が空気の出口
const ic=t=>{const P='stroke="var(--c2)" stroke-width="7" fill="none"',o=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.2" fill="var(--c1)"/>`;return`<svg viewBox="0 0 120 76" aria-hidden="true"><path d="M26 4L16 74M94 4L104 74" stroke="var(--ink)" stroke-width="2.5"/>${['','<path d="M4 30H50l12-7v14z" fill="var(--c2)"/><path d="M4 30H52" '+P+'/>'+o(59,42)+o(62,53),`<path d="M4 30H60M34 30H86" ${P}/>`+[38,50,62,74,82].map(x=>o(x,42)).join(''),`<path d="M8 30H112" ${P}/><path d="M48 21l24 18" ${P}/>`+[32,46,60,74,88].map(x=>o(x,47)).join(''),`<path d="M60 0V26" stroke="var(--c2)" stroke-width="11"/>`+o(60,36)+o(56,47)+o(64,56),`<path d="M24 18l14 4v30l-18 4zM96 18l-14 4v30l18 4z" fill="var(--c2)"/>`+o(38,60)+o(82,60)+o(34,69)+o(86,69)][t]}</svg>`};
const tb=()=>AT.map((a,i)=>`<button data-t="${i}">${a.n}</button>`).join(''),mb=()=>AM.map((a,i)=>`<button data-m="${i}" title="${a[1]}">${a[0]}</button>`).join('');
const ctl=id=>`<div class="ar-g"><b>給気管の形</b><div role="group" aria-label="給気管の形">${tb()}</div></div><div class="ar-g"><b>給気弁の動かし方</b><div role="group" aria-label="給気弁の動かし方">${mb()}</div></div><div class="ar-g"><b>空気の取り方</b><div role="group" aria-label="空気の取り方"><button data-f="0">自然給気</button><button data-f="1">圧縮機</button></div></div><label for="${id}">弁の最大の開き <output></output><input type="range" id="${id}" min="0" max="100" step="5" value="60"></label>`;
$('m-air').innerHTML=ctl('ar-v1')+'<div class="read" id="ar-o" aria-live="polite"></div>';$('w-arc').innerHTML=ctl('ar-v2');
const set=o=>{Object.assign(AIR,o);rel();window.airPipe?.()},ck=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.t!==undefined)set({t:+d.t});else if(d.m!==undefined)set({m:+d.m});else if(d.f!==undefined)set({f:+d.f})};
for(const i of['m-air','w-arc','ar-tb'])$(i).onclick=ck;for(const i of['ar-v1','ar-v2'])$(i).oninput=e=>set({v:e.target.value/100});
$('ar-see').onclick=()=>{$('lift').children[6].click();if(!AIR.t)set({t:2});$('stage').scrollIntoView({behavior:still?'auto':'smooth',block:'center'})};$('m-airb').onclick=()=>{$('lift').children[6].click();if(!AIR.t)set({t:1})};
window.airDraw=g=>{const a=airOf(g),T=AT[AIR.t];
 for(const i of['m-air','w-arc'])$(i).querySelectorAll('button').forEach(b=>{const d=b.dataset;b.setAttribute('aria-pressed',+(d.t??d.m??d.f)===(d.t!==undefined?AIR.t:d.m!==undefined?AIR.m:AIR.f))});
 for(const i of['ar-v1','ar-v2']){$(i).value=AIR.v*100;$(i).parentElement.querySelector('output').textContent=(AIR.v*100).toFixed(0)+'%'}
 const L=[['水圧脈動(対策なし)',pc1(a.A0)],['水圧脈動(いま)',pc1(a.A)],['旋回の強さの残り',(a.sw*100).toFixed(0)+'%'],['給気弁の開き',(a.val*100).toFixed(0)+'%'],['空気の量(水の流量比)',pc1(a.qa)],['効率の変化',sg(a.d)+'ポイント']].map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join('');$('ar-o').innerHTML=$('ar-o2').innerHTML=L;
 const cut=100*(1-a.A/a.A0),lo=a.A0<1.6;
 $('ar-say').textContent=!AIR.t?'給気管がない状態です。形を選ぶと、同じ開度での違いがわかります。':!AIR.f&&a.val>0&&a.p>=0?'出口の圧力が大気圧より高いので、空気が入りません。圧縮機で押し込むか、吸出し高さの条件を見直します。':lo&&a.qa>.05?'この開度では脈動がもともと小さく、空気を入れても効率が下がるだけです。弁を閉じる方が有利です。':lo?'この開度では脈動が小さいので、弁は閉じたままでかまいません。':a.qa>2.2?'空気が多すぎます。ランナ出口の圧力が上がり、効率が大きく下がります。脈動もこれ以上は減りません。':cut>=50?`脈動が約${cut.toFixed(0)}%減りました。旋回の強さは${a.sw===1?'変わっていません':'少し弱まっただけです'}。空気が渦の中心を満たし、振れ回りを抑えた効果です。`:cut>=15?`脈動が約${cut.toFixed(0)}%減りました。空気を増やすか、中心へ届く形にすると、さらに減ります。`:a.qa<.05?'弁が閉じているので、管そのものの効果だけが出ています。旋回流を抑えるには足りません。':'空気が渦の中心へあまり届かず、効果は小さめです。';
 if(!$('ar-p').clientWidth)return;const X=range(10,100,90,x=>x),xt=[20,40,60,80,100],F=f=>X.map(x=>[x,f(airOf(x/100))]);
 plot($('ar-p'),{x:[10,100],y:[0,7],xt,yt:[0,2,4,6],xl:'ガイドベーン開度 [%]',yl:'水圧脈動の幅 [落差比%]',h:280,fx:x=>'開度 '+x.toFixed(0)+'%',s:[{d:F(q=>q.A0),c:'--sub',n:'対策なし',dash:1,at:[61,5]},{d:F(q=>q.A),c:'--c1',n:AIR.t?T.n:'',w:3}],pts:[{x:g*100,y:a.A,n:'',drop:1}]});
 plot($('ar-q'),{x:[10,100],y:[0,100],xt,yt:[0,25,50,75,100],xl:'ガイドベーン開度 [%]',yl:'給気弁の開き [%]',h:220,fx:x=>'開度 '+x.toFixed(0)+'%',s:AM.map((q,i)=>({d:X.map(x=>[x,valveOf(x/100,i)*100]),c:i===AIR.m?'--c1':'--grid',n:i===AIR.m?q[0]:'',w:i===AIR.m?3.2:2})),pts:[{x:g*100,y:valveOf(g)*100,n:'',drop:1}]});
 $('ar-tb').innerHTML=AT.slice(1).map((q,i)=>{const t=i+1,c=airOf(g,t,0),v=airOf(g,t),w=x=>`<span class="ar-b"><i style="width:${Math.min(100,x.A/x.A0*100).toFixed(0)}%"></i></span>${(x.A/x.A0*100).toFixed(0)}%`;return`<tr${t===AIR.t?' class="on"':''}><th><button data-t="${t}">${ic(t)}${q.n}</button></th><td>${q.w}</td><td>${w(c)}</td><td>${w(v)}</td><td>${(v.sw*100).toFixed(0)}%</td><td>${sg(v.d)}</td><td>${q.g}</td><td>${q.d}</td></tr>`}).join('')}}
