// 励磁・GOVのページ: ガバナフリー運転と負荷制限運転
// 1台の水車発電機が大きな系統につながっている模式。出力は開度に比例すると簡単にしている
// 調速機が求める開度 g = 負荷設定(65P) + 周波数のずれ/調定率、指令 = min(g, 負荷制限(77))
{let P65=.7,L=1,R=.05,ft=50,f=50,y=.7,T=[],acc=0,jump=0,sq=[],sqm='',ph=0,k=null;
$('gl-in').innerHTML=tex(`<p>調速機は、<b>負荷設定(65P)</b>と周波数のずれから「求める開度」を計算します。<b>負荷制限(77)</b>はその上限です。2つのうち<b>低いほう</b>がガイドベーンへの指令になります(低値選択)。3Dモデルで、この選び方と切り替えの手順を見られます。系統全体の分担は<a href="#fc-top">「系統の周波数制御」</a>で見られます。</p>
<div class="v3"><div><div class="exm" role="group" aria-label="運転の切り替え" id="gl-m"><button data-m="gf">ガバナフリー運転にする</button><button data-m="ll">負荷制限運転にする</button></div><div id="gl-st" class="exs"><svg id="gl-ln" aria-hidden="true"></svg><p id="gl-no" hidden style="padding:20px;color:#fff">このブラウザでは3D表示(WebGL)を使えません。説明とグラフは見られます。</p></div><div id="gl-vw" class="exv" role="group" aria-label="視点"></div></div>
<div><div class="exm" role="group" aria-label="系統の周波数" id="gl-f"><button data-f="49.8">49.8 Hz</button><button data-f="50">50.0 Hz</button><button data-f="50.2">50.2 Hz</button><button data-f="51">51.0 Hz</button></div>
<p id="gl-w" class="say" role="status"></p>
<div class="ctl"><label>負荷設定(65P) <output></output><input type="range" id="gl-p" min="0" max="100" value="70" step="1"></label><label>負荷制限(77) <output></output><input type="range" id="gl-l" min="0" max="100" value="100" step="1"></label></div>
<div class="exm" role="group" aria-label="速度調定率" id="gl-r"><button data-r="0.03">調定率 3%</button><button data-r="0.05">調定率 5%</button></div>
<div id="gl-gb"><svg id="gl-g" role="img" aria-label="開度の動き"></svg></div><div class="leg"><span><i style="border-color:var(--red)"></i>負荷制限</span><span><i style="border-color:var(--c2)"></i>求める開度</span><span><i style="border-color:var(--c1)"></i>実際の開度</span></div></div></div><div id="gl-v" class="read"></div>
<div id="gl-k"><h2>3Dモデルの見方</h2><p>左から右へ、信号と力が伝わります。水車に近づくほど、小さな信号が大きな力に変わります。</p><table><tbody><tr><th>遠心振り子</th><td>周波数が上がると発電機が速く回り、おもりが開いて、上のカラーが下がる。周波数が下がると、その逆になる</td></tr><tr><th>負荷設定(65P)</th><td>レバーの右端を上げ下げするねじ。上げると、同じ周波数でも求める開度が増える</td></tr><tr><th>レバーの中央</th><td>2つの動きを足し合わせた高さが、<b>求める開度</b>(黄色の皿)になる</td></tr><tr><th>負荷制限(77)</th><td>上から下りてくる赤い止め板。これより上へは、指令が上がれない</td></tr><tr><th>指令(青緑の皿)</th><td>黄色の皿にばねで押し上げられる。止め板に当たると、ばねだけが縮んで、皿は止まる。この「低いほうで決まる」動きが<b>低値選択</b></td></tr><tr><th>配圧弁とサーボモータ</th><td>指令と実際の開度の差だけ弁がずれて圧油を送り、大きな力で調速リングを回す。差がなくなると弁が中央に戻り、止まる</td></tr><tr><th>ガイドベーンとランナ</th><td>開くほど水が増え、発電機の出力が増える</td></tr></tbody></table>
<h3>2つの運転で、ちがう所</h3><p><b>ガバナフリー運転</b>では、止め板が上限まで上がっています。周波数でレバーが動くと、ばねは縮まず、指令がそのままついて動きます。</p><p><b>負荷制限運転</b>では、止め板が指令の皿を押さえ、負荷設定が上限なので、ばねが縮んでいます。周波数が少し下がっても、ばねがさらに縮もうとするだけで、開度は変わりません。周波数が大きく上がって黄色の皿が下がると、ばねが伸びきり、そこから指令も一緒に下がります。</p>
<p class="note">いまの調速機の多くは、この計算を電子回路やソフトウェアで行います。3Dは、計算の中身を機械の動きに置き換えた模式です。振り子の動きの大きさは、調定率(てこの比)を含めて描いています。</p></div>
<div id="gl-c"><div><svg id="gl-h" style="width:100%;display:block" role="img" aria-label="周波数と出力の関係"></svg></div><p>斜めの線は調定率の線で、周波数が下がるほど出力が増えます。負荷制限の値で縦に切られ、そこより右へは行けません。赤い点がいまの運転点です。</p>
<p>$$\\text{求める開度}=\\text{負荷設定}+\\dfrac{\\dfrac{f_0-f}{f_0}}{R}$$</p><p>$$\\text{指令}=\\min(\\text{求める開度},\\ \\text{負荷制限})$$</p></div>
<div id="gl-d"><h2>2つの運転</h2><table><thead><tr><th></th><th>ガバナフリー運転</th><th>負荷制限運転(定出力運転)</th></tr></thead><tbody><tr><th>負荷制限(77)</th><td>上限(100%)にしておく</td><td>いまの開度まで下げて押さえる</td></tr><tr><th>出力の調整</th><td>負荷設定(65P)の上げ下げ</td><td>負荷制限の上げ下げ(負荷設定は上限へ上げておく)</td></tr><tr><th>周波数が下がったとき</th><td>調定率に応じて出力が増える</td><td>開度が制限で止まり、出力は増えない</td></tr><tr><th>周波数が上がったとき</th><td>出力が減る</td><td>小さな上昇には応じない。大きく上がると、求める開度が制限より下がって閉じる</td></tr><tr><th>使う場面</th><td>系統の周波数の安定に協力する、ふだんの運転</td><td>水位や放流の制約、機器の調子、試験などで出力を一定にしたいとき</td></tr></tbody></table>
<p>周波数が大きく上がったときに閉じる働きは、負荷制限運転でも残ります。負荷を失って回転が上がるときに、開度が制限のままにならないようにするためです。</p><h2>切り替えの手順</h2><p><b>負荷制限運転にするとき</b>は、負荷制限をいまの開度まで下げてから、負荷設定を上限へ上げます。<b>ガバナフリー運転へ戻すとき</b>は、先に負荷設定を下げて求める開度をいまの開度にそろえ、それから負荷制限を上限へ上げます。求める開度が高いまま負荷制限を上げると、ガイドベーンが一気に開き、出力が急に増えます。</p></div>
<div id="gl-e"><h2>参考資料</h2><p class="note">系統の周波数は外から与え、出力は開度に比例すると簡単にしています。数値は例です。<br><a href="https://patents.google.com/patent/JP4839992B2/ja">ガバナフリー運転と定出力運転の切り替え(JP4839992B2)</a>、<a href="https://patents.google.com/patent/JP5797513B2/ja">負荷設定器65P・速度設定器65F・負荷制限器77と低値選択(JP5797513B2)</a>、<a href="https://patents.google.com/patent/JPS60222902A/ja">負荷制限運転と周波数の上昇(JPS60222902A)</a>、<a href="https://patents.google.com/patent/JP5868100B2/ja">負荷制限モードと周波数への応答(JP5868100B2)</a></p></div>`);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),txt=(e,v)=>{if(e._v!==v)e.textContent=e._v=v},out=(id,v)=>txt($(id).previousElementSibling,v);
const dev=()=>(50-f)/50/R,req=()=>cl(P65+dev(),0,1),cmd=()=>Math.min(req(),L);
// 動きのグラフ: 枠は1度だけ描き、線と文字の位置だけを書き換える(作り直すと点滅するため)
let gw=0;const GH=170,GL=38,GX=t=>GL+(t+20)/20*(gw-GL-10),GY=v=>18+(1.05-v)/1.05*(GH-18-34),GS=[['--red','負荷制限',3,'6 5',1.6],['--c2','求める開度',2,'6 5',1.9],['--c1','実際の開度',1,'',2.8]];
function frame(){const s=$('gl-g'),w=s.clientWidth;if(!w||w===gw)return;gw=w;s.setAttribute('viewBox',`0 0 ${w} ${GH}`);
 s.innerHTML=[0,50,100].map(v=>`<path d="M${GL} ${GY(v/100)}H${w-10}" stroke="var(--${v?'grid':'sub'})"/><text class="s" x="${GL-6}" y="${GY(v/100)+4}" font-size="12" text-anchor="end">${v}</text>`).join('')+[-20,-10,0].map(t=>`<text class="s" x="${GX(t)}" y="${GH-19}" font-size="12" text-anchor="${t?'middle':'end'}">${t}</text>`).join('')+`<text class="s" x="2" y="11" font-size="12">開度 [%]</text><text class="s" x="${w-10}" y="${GH-4}" font-size="12" text-anchor="end">時間 [秒](0がいま)</text>`+GS.map(([c,,,d,sw])=>`<path data-l fill="none" stroke="var(${c})" stroke-width="${sw}" stroke-linejoin="round" ${d?`stroke-dasharray="${d}"`:''}/>`).join('');trend()}
function trend(){if(!gw)return;const s=$('gl-g'),l=s.querySelectorAll('[data-l]');GS.forEach(([,,c],i)=>l[i].setAttribute('d','M'+T.map(p=>GX(p[0]).toFixed(1)+' '+GY(p[c]).toFixed(1)).join('L')))}
let hk='';function droop(force){if(!$('gl-h').clientWidth)return;const key=[P65,L,R,y,f].map(v=>v.toFixed(3)).join();if(!force&&key===hk)return;hk=key;const F=[],D=[];for(let q=48.8;q<=51.2001;q+=.02){const g=cl(P65+(50-q)/50/R,0,1);D.push([g*100,q]);F.push([Math.min(g,L)*100,q])}
 plot($('gl-h'),{x:[0,100],y:[48.8,51.2],xt:[0,25,50,75,100],yt:[48.8,49.2,49.6,50,50.4,50.8,51.2],yf:v=>v.toFixed(1),xl:'出力(開度) [%]',yl:'周波数 [Hz]',h:240,hover:false,s:[{d:D,c:'--sub',n:'',w:1,dash:1},{d:F,c:'--c1',n:'調定率の線',w:2.6,at:[Math.min(F[F.length-1][0]+3,70),51.05]},{d:[[0,50],[100,50]],c:'--grid',n:'',w:1},...(L<.999?[{d:[[L*100,48.8],[L*100,51.2]],c:'--red',n:'負荷制限',w:1.2,dash:1,at:[L*100-2,48.95,'end']}]:[])],pts:[{x:y*100,y:f,n:`${(y*100).toFixed(0)}%・${f.toFixed(2)} Hz`,a:y>.6?'end':'start',dx:y>.6?-9:9}]})}
// 説明文は、状態が変わったときだけ書き換える
const lim=()=>L<.999&&req()>L+.002;
function say(){const p=v=>(v*100).toFixed(0);let t;
 if(sq.length){const i=sqm==='ll'?(sq.length>1?0:1):(sq.length>1?2:3);t=['<b>手順1</b>:負荷制限(赤い止め板)を、いまの開度まで下げています。','<b>手順2</b>:負荷設定を上限へ上げています。止め板があるので、開度は変わりません。','<b>手順1</b>:負荷設定を下げ、求める開度をいまの開度にそろえています。','<b>手順2</b>:負荷制限を上限へ上げています。ばねが縮んでいないので、開度は動きません。'][i]}
 else if(jump)t='<strong style="color:var(--red)">求める開度が高いまま負荷制限を上げたので、ガイドベーンが一気に開き、出力が急に増えました。</strong>先に負荷設定を下げてから、負荷制限を上げます。';
 else if(lim())t=`<b>負荷制限運転</b>:開度が負荷制限(${p(L)}%)で止まっています。`+(ft<50?'周波数が下がっても、ばねが縮むだけで出力は増えません。':ft>50?'周波数が上がっても、求める開度がまだ制限より上なので、出力は変わりません。':'周波数が少し変わっても、出力は変わりません。');
 else if(L<.999&&ft>50)t='周波数が上がり、求める開度が負荷制限より下がりました。負荷制限運転でも、調速機が閉じて出力を減らします。';
 else if(L>=.999)t='<b>ガバナフリー運転</b>:'+(ft!==50?`周波数が${ft.toFixed(1)} Hzなので、調定率${p(R)}%に従って開度が${ft<50?'増えます':'減ります'}。`:'周波数が変わると、調定率に従って出力が変わります。上のボタンで周波数を変えてください。');
 else t='負荷制限は求める開度より上にあり、いまは速度制御が開度を決めています(ガバナフリーと同じ動き)。';
 const e=$('gl-w');if(e._h!==t)e.innerHTML=e._h=t}
const press=(b,v)=>{v=String(v);if(b.getAttribute('aria-pressed')!==v)b.setAttribute('aria-pressed',v)};
function ui(){out('gl-p',(P65*100).toFixed(0)+'%');out('gl-l',(L*100).toFixed(0)+'%');const a=$('gl-p'),b=$('gl-l');if(document.activeElement!==a||sq.length)a.value=Math.round(P65*100);if(document.activeElement!==b||sq.length)b.value=Math.round(L*100);
 for(const e of $('gl-f').children)press(e,+e.dataset.f===ft);for(const e of $('gl-r').children)press(e,+e.dataset.r===R);const md=sq.length?sqm:L>=.999?'gf':lim()?'ll':'';for(const e of $('gl-m').children)press(e,e.dataset.m===md);
 const v=$('gl-v');if(!v.children.length)v.innerHTML=['求める開度','負荷制限','実際の開度(出力)','周波数'].map(n=>`<div>${n}<b></b></div>`).join('');[(req()*100).toFixed(0)+'%',(L*100).toFixed(0)+'%',(y*100).toFixed(0)+'%',f.toFixed(2)+' Hz'].forEach((q,i)=>txt(v.children[i].lastElementChild,q));say()}
const show=()=>{ui();frame();trend();droop()};
// 切り替えの手順を、順に1つずつ動かす。t()は目標、行き着いたら次へ
const to=(v,t,d)=>Math.abs(t-v)<=d?t:v+Math.sign(t-v)*d,SQ={ll:()=>[['L',Math.min(cmd(),Math.round(y*100)/100)],['P',1]],gf:()=>[['P',cl(cmd()-dev(),0,1)],['L',1]]};
function seqs(dt){if(!sq.length)return;const[w,t]=sq[0],d=dt*.35;if(w==='L')L=to(L,t,d);else P65=to(P65,t,d);if((w==='L'?L:P65)===t)sq.shift()}
function step(dt){f+=(ft-f)*Math.min(1,dt/1.2);if(Math.abs(ft-f)<.002)f=ft;seqs(dt);const d=cmd()-y;y+=cl(d*Math.min(1,dt/.9),-.12*dt,.12*dt);if(Math.abs(cmd()-y)<.0008)y=cmd();if(jump&&Math.abs(cmd()-y)<.003)jump=0;
 acc+=dt;if(acc>=.1){for(const p of T)p[0]-=acc;while(T.length&&T[0][0]<-20.05)T.shift();T.push([0,y,req(),L]);acc=0}}
function settle(){while(sq.length)seqs(9);f=ft;y=cmd();jump=0;T=[];for(let i=-200;i<=0;i++)T.push([i/10,y,req(),L])}
const changed=()=>{if(still){settle();k?.snap()}show()};
$('gl-p').oninput=e=>{jump=0;sq=[];P65=e.target.value/100;changed()};
$('gl-l').oninput=e=>{sq=[];const nl=e.target.value/100,j=nl>L&&Math.min(req(),nl)-y>.05;jump=j?1:jump&&nl>=L?1:0;L=nl;const q=jump;changed();if(q){jump=1;say()}};
$('gl-f').onclick=e=>{const v=e.target.dataset.f;if(v===undefined)return;jump=0;ft=+v;changed()};
$('gl-r').onclick=e=>{const v=e.target.dataset.r;if(v===undefined)return;jump=0;R=+v;changed()};
$('gl-m').onclick=e=>{const m=e.target.dataset.m;if(!m)return;jump=0;sqm=m;sq=m==='gf'?(L>=.999?[]:SQ.gf()):(lim()&&P65>=.999?[]:SQ.ll());changed()};
// ---- 3Dモデル: 振り子とレバー → 低値選択 → 配圧弁とサーボモータ → ガイドベーンと水車発電機 ----
function make(){const S=.9,CX=-2.35,AX=-3.55,BX=-1.15,D0=1.15,TX=2.7,TY=-1.15,yc=()=>S*req(),yf=()=>D0+S*cmd(),ys=()=>D0+S*L+.09;
 const V=[['全体',[-.1,-.05,0],10.6,[-.1,.3,1],1.55],['低値選択',[-2.1,1.1,0],5.6,[.12,.2,1],1.05],['周波数の検出',[-2.6,-.6,0],6,[-.2,.2,1],1.1],['ガイドベーン',[2.3,-.75,.1],6.2,[-.15,.95,1],1.2]];
 const LB=[['遠心振り子',()=>[AX,-1.75,.2],[0,2],()=>f.toFixed(2)+' Hz'],['負荷設定(65P)',()=>[BX,-.95,.1],[0,1,2],()=>(P65*100).toFixed(0)+'%'],['レバー',()=>[(AX+CX)/2,(3*yc()-S*P65*2+yc())/2/1,0],[2]],['求める開度',()=>[CX+.42,yc()+.1,0],[0,1,2],()=>(req()*100).toFixed(0)+'%'],['ばね',()=>[CX-.17,(yc()+yf())/2+.05,.1],[1],()=>req()-cmd()>.01?'縮んでいる':'縮んでいない'],['指令',()=>[CX+.42,yf(),0],[0,1],()=>(cmd()*100).toFixed(0)+'%'],['負荷制限(77)',()=>[CX-.45,ys()+.06,0],[0,1],()=>(L*100).toFixed(0)+'%'],['配圧弁',()=>[-.15,.15,.2],[0],()=>Math.abs(cmd()-y)>.004?(cmd()>y?'開く側':'閉じる側'):'中央'],['サーボモータ',()=>[.55,TY+.2,1.3],[0,3]],['調速リング',()=>[TX+.9,TY+.3,.95],[3]],['ガイドベーン',()=>[TX+.98*Math.sin(.6),TY+.05,.98*Math.cos(.6)],[0,3],()=>(y*100).toFixed(0)+'%'],['ランナ',()=>[TX,TY+.05,.45],[3]],['発電機',()=>[TX+.6,1.15,.75],[0],()=>'出力 '+(y*100).toFixed(0)+'%']];
 k=K3('gl','simulator',V,LB);if(!k)return;const{T:H3,mt,tr,mesh,bx,cy,lat,re,grp,H,lin,bar}=k,st=mt(0xcfd8d8,.65,.28),dk=mt(0x49595f,.5,.45),bd=mt(0x5f8f99,.35,.45),ye=mt(0xf0b93a,.3,.4),gr=mt(0x2fb59a,.3,.4),rd=mt(0xdf4a2c,.2,.45),cu=mt(0xd98a4e,.5,.35),wh=mt(0xe8eeee,.3,.4),gl=tr(0xbfe0e2,.25),cut=mt(0xdb3a20,.05,.7);
 bx(3.7,.12,1.3,dk,k.scene,-2.3,-2.75,0);
 // 振り子: 下の軸受は動かず、おもりが開くと上のカラーが下がる
 const fb=grp(k.scene,AX,0,0),P0=-2.45,LA=1;cy(.05,2.2,st,fb,0,-1.6,0);cy(.2,.24,bd,fb,0,-2.58,0);const col=cy(.15,.12,ye,fb,0,0,0),arms=[0,1,2,3].map(()=>mesh(new H3.BoxGeometry(1,.045,.07),st,fb)),bl=[0,1].map(()=>mesh(new H3.SphereGeometry(.2,24,16),cu,fb)),link=cy(.03,1,st,k.scene,AX,0,0);cy(.13,.08,ye,fb,0,P0,0);
 // レバーと負荷設定のねじ
 const lev=bx(1,.09,.12,wh,k.scene,0,0,0),pin=[AX,CX,BX].map(x=>cy(.075,.2,dk,k.scene,x,0,0,'z',18)),scr=cy(.055,1,st,k.scene,BX,0,0);cy(.26,.5,bd,k.scene,BX,-2.4,0);cy(.16,.14,dk,k.scene,BX,-2.08,0);const nut=cy(.13,.16,ye,k.scene,BX,0,0,'y',6);
 // 低値選択: 黄の皿 → ばね → 青緑の皿、上から赤い止め板
 const gx=.5;for(const s of[-1,1])cy(.035,3.35,st,k.scene,CX+s*gx,1.2,-.22);bx(1.5,.14,.6,dk,k.scene,CX,2.85,-.05);cy(.22,.4,bd,k.scene,CX,3.1,0);
 const rod=cy(.045,1,ye,k.scene,CX,0,0),pc=cy(.42,.07,ye,k.scene,CX,0,0),pf=cy(.42,.07,gr,k.scene,CX,0,0),stp=grp(k.scene,CX,0,0);bx(1.15,.09,.62,rd,stp,0,0,-.05);const sc2=cy(.06,1,rd,k.scene,CX,0,0);
 const sp=mesh(new H3.TubeGeometry(new H3.CatmullRomCurve3(range(0,84,84,i=>new H3.Vector3(.2*Math.cos(i/12*6.283),i/84,.2*Math.sin(i/12*6.283)))),200,.03,8),st,k.scene,CX,0,0);
 // 指令の腕と検出器、配圧弁(断面)とばね位置
 const arm=bx(1.2,.07,.09,gr,k.scene,CX+1,0,0),sen=bx(.16,2.0,.2,bd,k.scene,CX+1.68,1.6,0),wire=(p,m,r=.025)=>mesh(new H3.TubeGeometry(new H3.CatmullRomCurve3(p.map(q=>new H3.Vector3(...q))),40,r,8),m,k.scene);
 const VX=-.15;lat(re(.16,.24,-.55,.55),bd,grp(k.scene,VX,0,0),cut,50,260);const spool=grp(k.scene,VX,0,0);cy(.05,1.05,st,spool,0,0,0);for(const q of[-.22,.22])cy(.155,.13,st,spool,0,q,0);bx(.36,.2,.36,dk,k.scene,VX,.68,0);
 const cp=[[CX+1.68,.65,0],[CX+1.68,.4,.05],[VX-.4,.75,.05],[VX,.78,0]];wire(cp,gr);
 // サーボモータ: 筒を透かしてピストンを見せる。棒はリングの耳につながる
 const SX=.55,SZ=1.3,SY=TY+.22,cyl=cy(.22,1.1,gl,k.scene,SX,SY,SZ,'x');cyl.renderOrder=3;for(const s of[-1,1])cy(.25,.07,bd,k.scene,SX+s*.55,SY,SZ,'x');const pst=cy(.2,.1,rd,k.scene,0,SY,SZ,'x'),prd=bx(1,.1,.1,st,k.scene,0,0,0);
 const pA=[[VX+.2,.22,.05],[VX+.55,.1,.6],[SX-.45,SY+.5,SZ],[SX-.45,SY+.2,SZ]],pB=[[VX+.2,-.22,.05],[VX+.75,-.3,.6],[SX+.45,SY+.5,SZ],[SX+.45,SY+.2,SZ]];const oA=mt(0xf0b93a,.3,.4),oB=mt(0x7d9096,.3,.5);wire(pA,oA,.045);wire(pB,oB,.045);
 // 水車: ケーシング(透明)、調速リング、ガイドベーン16枚、ランナ、吸出し管
 const tb=grp(k.scene,TX,TY,0),NV=16;const cs=mesh(new H3.TorusGeometry(1.62,.34,16,60),tr(0x7fb0b8,.2),tb);cs.rotation.x=H;lat(re(.78,1.26,-.24,-.18),bd,tb);const ring=grp(tb,0,.3,0);lat(re(1.0,1.14,-.04,.04),ye,ring);const lug=bx(.14,.09,.34,ye,ring,0,0,1.24);
 const vs=new H3.Shape();vs.moveTo(-.2,0);vs.quadraticCurveTo(-.1,.045,.2,0);vs.quadraticCurveTo(-.1,-.045,-.2,0);const vg=new H3.ExtrudeGeometry(vs,{depth:.34,bevelEnabled:false,curveSegments:8});vg.rotateX(-H);vg.translate(0,-.17,0);
 const vn=range(0,NV-1,NV-1,i=>{const g=grp(tb),a=i/NV*2*Math.PI;g.rotation.y=a;const q=grp(g,0,0,.98);mesh(vg,wh,q);cy(.028,.6,st,q,0,.12,0);const l=mesh(new H3.BoxGeometry(1,.035,.05),st,tb);return{g,q,a,l}});
 const rot=grp(k.scene,TX,0,0);cy(.1,2.7,st,rot,0,.35,0);lat([[.1,-.95],[.42,-.95],[.62,-1.05],[.62,-1.12],[.3,-1.12],[.1,-1.3]],cu,rot);lat([[.6,-1.42],[.68,-1.42],[.66,-1.3],[.62,-1.3]],cu,rot);for(let i=0;i<11;i++){const a=i/11*2*Math.PI,g=new H3.BufferGeometry(),p=[],ix=[];for(let u=0;u<=6;u++)for(const w of[0,1]){const r=.6-.12*w*(1-u/6)-.04*u/6-w*.18*u/6,t=a-.75*u/6;p.push(r*Math.sin(t),-1.08-.34*u/6-(w?.02:0)+(w?.06:0),r*Math.cos(t))}for(let u=0;u<6;u++){const j=u*2;ix.push(j,j+1,j+2,j+1,j+3,j+2)}g.setAttribute('position',new H3.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();mesh(g,cu,rot)}
 lat([[.7,-.27],[.74,-.27],[.95,-1.35],[.91,-1.35]],gl,tb);
 // 発電機: 固定子は手前を切り欠き、磁極を見せる
 lat(re(.92,1.18,.55,1.45),dk,grp(k.scene,TX,0,0),cut,50,260);lat(re(.86,.92,.5,1.5),cu,grp(k.scene,TX,0,0),cut,50,260);lat(re(.1,.55,.7,1.3),bd,rot);for(let i=0;i<8;i++){const g=grp(rot);g.rotation.y=i*Math.PI/4;bx(.3,.66,.24,i%2?rd:mt(0x3f86c9,.2,.5),g,0,1,.68)}
 const lp=[[TX+1.15,1.2,0],[TX+1.6,1.45,0],[TX+1.75,2.0,0],[TX+1.75,2.9,0]];wire(lp,cu,.05);
 // 粒: 水、出力、信号、油
 const NA=520,P=k.pts(NA,.075),wc=lin(0x56aef5),pw=lin(0xffd34d),gc=lin(0x7dffd9),oc=lin(0xffc94a),crv=p=>new H3.CatmullRomCurve3(p.map(q=>new H3.Vector3(...q))),CP=crv(cp),LP=crv(lp),OA=crv(pA),OB=crv(pB);let wt=0,pt=0,st2=0,ot=0,rp=0;
 const lay=()=>{const c=yc(),b=2*S*P65,a=2*c-b,h=cl(a+1.45,.12,1.9),th=Math.acos(h/2/LA),r=LA*Math.sin(th),top=P0+h;
  col.position.y=top;link.position.y=(a+top)/2;link.scale.y=Math.max(.01,a-top);[[0,0,1],[0,0,-1]].forEach((_,i)=>{const s=i?-1:1,m=P0+h/2;bar(arms[i*2],[0,P0,0],[s*r,m,0]);bar(arms[i*2+1],[s*r,m,0],[0,top,0]);bl[i].position.set(s*r,m,0)});
  bar(lev,[AX-.1,a+(a-b)/(BX-AX)*.1,0],[BX+.1,b-(a-b)/(BX-AX)*.1,0]);[a,c,b].forEach((v,i)=>pin[i].position.y=v);nut.position.y=b-.12;scr.position.y=(b-2.1)/2;scr.scale.y=b+2.1;
  const F=yf(),z=ys();pc.position.y=c+.12;rod.position.y=c+.06;rod.scale.y=.12;pf.position.y=F;stp.position.y=z;sc2.position.y=(z+2.85)/2;sc2.scale.y=Math.max(.01,2.85-z);sp.position.y=c+.155;sp.scale.y=Math.max(.05,F-.035-c-.155);arm.position.y=F;
  spool.position.y=cl((cmd()-y)*2.2,-.13,.13);const ps=.2*y,lx=TX+1.38*Math.sin(-.16+.32*y),lz=1.38*Math.cos(-.16+.32*y);pst.position.x=SX-.36+.72*y;bar(prd,[pst.position.x,SY,SZ],[lx,TY+.3,lz]);ring.rotation.y=-.16+.32*y;
  const op=.06+.72*y;for(const v of vn){v.q.rotation.y=op;const e=v.a+ring.rotation.y*.35;bar(v.l,[1.07*Math.sin(e),.36,1.07*Math.cos(e)],[.98*Math.sin(v.a),.38,.98*Math.cos(v.a)])}};
 k.start(dt=>{lay();rp+=dt*2.2*(1+(f-50)/50*4);if(!still||dt)rot.rotation.y=rp;wt+=dt*(.1+.45*y);pt+=dt*.6;st2+=dt*.5;const op=.06+.72*y,mv=cl((cmd()-y)*14,-1,1);ot+=dt*mv*.8;
  let j=0;const nw=Math.round(300*Math.min(1,.08+y));for(let i=0;i<nw;i++){const u=(i*.6180339+wt)%1,a0=i*i*.731,yy=((i*37)%29/29-.5);let r,q,t=a0;if(u<.5){const v=u/.5;r=1.6-v*1.0;t=a0+v*(1.3-op*.8);q=TY+yy*.26}else{const v=(u-.5)/.5;r=.6-.18*Math.min(1,v*3)+.22*v*((i*53%17)/17);t=a0+1.3-op*.8+v*.4;q=TY+yy*.26*(1-v)-v*1.45}P.put(j++,TX+r*Math.sin(t),q,r*Math.cos(t),wc)}
  const put=(c,n,o,q)=>{for(let i=0;i<n;i++){const u=((i/n+o)%1+1)%1,p=c.getPoint(u);P.put(j++,p.x,p.y+.0,p.z+.07,q)}};put(LP,Math.round(34*y),pt*.6,pw);put(CP,10,st2,gc);if(Math.abs(mv)>.02){put(OA,14,ot,oc);put(OB,14,-ot,oc)}
  for(;j<NA;j++)P.put(j,0,-99,0,wc);P.up()});
 window.__glk=k}
settle();ui();
const vis=()=>$('gl-st').clientWidth>50&&$('gl-st').clientHeight>50;let made=false;const go=()=>{if(!made&&cur==='simulator'&&vis()){made=true;make();k?.run()}};new ResizeObserver(go).observe($('gl-st'));new ResizeObserver(()=>frame()).observe($('gl-g'));const o0=onShow.simulator;onShow.simulator=()=>{o0?.();go();k?.run()};addEventListener('resize',()=>droop(true));
let last=0,fr=0;const loop=ts=>{requestAnimationFrame(loop);const dt=Math.min(.1,(ts-last)/1000||0);last=ts;if(cur!=='simulator'||still||!($('gl-g').clientWidth||$('gl-h').clientWidth||vis()))return;step(dt);fr+=dt;if(fr>.05){fr=0;show()}};requestAnimationFrame(loop);
window.__gl={set(o){sq=[];if(o.p!==undefined)P65=o.p;if(o.l!==undefined)L=o.l;if(o.f!==undefined)ft=o.f;if(o.r!==undefined)R=o.r;if(o.run){for(let i=0;i<o.run*10;i++)step(.1)}else settle();show();if(o.v!==undefined&&k){k.view=-1;k.set(o.v)}k?.snap()},get:()=>({P65,L,y,f,g:req(),c:cmd(),sq:sq.length})}}
