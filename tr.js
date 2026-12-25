// 事故・保護のページ: 主変圧器を3Dで。ブッフホルツ継電器の働き、冷却方式、中のつくり、油中ガス分析
// 形と寸法は模式。ガスの名前と原因の対応は、代表的な目安
{let md=0,s=0,cl=1,t=0,k=null;
const SS=[['正常','油はコンサベータ(油を補う上のタンク)と本体の間を満たしていて、継電器の2つの浮きはどちらも浮いています。'],['ガスがゆっくりたまる','巻線の小さな放電や局部の過熱で油が分解し、出たガスが泡になって上がります。泡は本体の天井を伝って配管へ入り、継電器の上部にたまります。油面が下がって上の浮きが下がり、<b>警報</b>を出します。'],['油が急に流れる','巻線の短絡などの大きな事故で、ガスが一度に出て、油がコンサベータへ急に押し出されます。その流れで継電器の下の板(じゃま板)が倒れ、すぐに<b>遮断器を引きはずし</b>ます。'],['油が減る','漏れで油が減ると、コンサベータの油面が下がり、やがて継電器の中の油もなくなります。まず上の浮きが警報を出し、さらに下がると下の浮きが引きはずしをします。']];
const CO=[['ONAN','油入自冷式','油は温度の差で自然に回ります。温まった油が巻線の間を上がり、放熱器の中を下りながら空気へ熱を逃がして、下から本体へ戻ります。'],['ONAF','油入風冷式','放熱器に送風機で風を当て、空気側の熱の逃げ方を強めます。油の回り方は自然のままです。油温が上がると、送風機を段階的に回します。'],['OFAF','送油風冷式','ポンプで油を冷却器へ押し出し、速く回します。送風機と組み合わせて、同じ大きさで多くの熱を逃がせます。ポンプが止まると冷えなくなるので、ポンプの停止を監視します。'],['OFWF','送油水冷式','ポンプで送った油を、水冷却器で冷やします。地下発電所のように、空気で冷やしにくい所に向きます。冷却器の中で水が油へ漏れないよう、油の圧力を水より高く保ちます。']];
$('tr-in').innerHTML=tex(`<p>発電機の電圧を送電の電圧に上げる<b>主変圧器</b>は、油の中に巻線と鉄心を入れ、油で絶縁と冷却をしています。中で起きた事故は、電気の保護(比率差動)のほかに、<b>油とガスの変化</b>でも見つけます。3Dで、継電器の働き、冷却の回り方、中のつくりを見られます。電気の保護は<a href="#mc-top">「主回路と保護」</a>で見られます。</p>
<div class="v3"><div><div id="tr-st" class="exs"><svg id="tr-ln" aria-hidden="true"></svg><p id="tr-no" hidden style="padding:20px;color:#fff">このブラウザでは3D表示(WebGL)を使えません。説明と表は見られます。</p></div><div id="tr-vw" class="exv" role="group" aria-label="視点"></div></div>
<div><div id="tr-md" class="exm" role="group" aria-label="見るもの"><button data-m="0">ブッフホルツ継電器</button><button data-m="1">冷却方式</button><button data-m="2">中のつくり</button></div><div id="tr-s" class="exm" role="group" aria-label="状態"></div><p id="tr-w" class="say" role="status"></p></div></div><div id="tr-r" class="read"></div>
<div id="tr-f"><h2>ブッフホルツ継電器</h2><p>本体とコンサベータを結ぶ配管の途中に置きます。配管は継電器へ向かって少し上り勾配にして、本体の中で出たガスが必ず継電器へ集まるようにします。</p><table><tbody><tr><th>上の浮き(警報)</th><td>ふだんは油に浮いている。ガスがたまって油面が下がると、浮きが下がって接点が閉じ、警報を出す。ゆっくり進む小さな異常を見つける</td></tr><tr><th>下のじゃま板(引きはずし)</th><td>油が勢いよく流れると押し倒され、接点が閉じて遮断器を引きはずす。大きな事故をすぐに切り離す</td></tr><tr><th>ガス採取弁</th><td>たまったガスを採る。色と燃え方で、どこが傷んでいるかの見当をつける</td></tr><tr><th>試験ボタン</th><td>外から浮きを動かして、接点と回路が働くかを確かめる</td></tr></tbody></table><p>警報が出たら、たまったガスを採って色や燃え方を調べ、油中ガス分析で原因をしぼります。引きはずしが出たら、中の点検が終わるまで再送電しません。</p></div>
<div id="tr-b"><h2>冷却方式</h2><table><thead><tr><th>記号</th><th>方式</th><th>しくみ</th></tr></thead><tbody>${CO.map(c=>`<tr><th>${c[0]}</th><td>${c[1]}</td><td>${c[2]}</td></tr>`).join('')}</tbody></table><p>記号の1文字目は中の冷媒(O=油)、2文字目はその回し方(N=自然、F=ポンプ)、3文字目は外の冷媒(A=空気、W=水)、4文字目はその回し方です。油温計と巻線温度計は、温度に応じて送風機を回し、警報・引きはずしも出します。</p></div>
<div id="tr-c"><h2>油中ガス分析</h2><p>定期的に油を採って、溶けているガスの種類と量を調べます。ブッフホルツ継電器が働く前の、小さな異常の始まりを見つけられます。</p><table><thead><tr><th>主に増えるガス</th><th>考えられる原因</th></tr></thead><tbody><tr><th>水素(H₂)</th><td>部分放電(油の中の小さな放電)</td></tr><tr><th>アセチレン(C₂H₂)</th><td>アーク放電(温度の非常に高い放電)。少しでも出たら要注意</td></tr><tr><th>エチレン(C₂H₄)・メタン(CH₄)</th><td>油の過熱(接続部のゆるみ、鉄心の局部の発熱)</td></tr><tr><th>一酸化炭素(CO)・二酸化炭素(CO₂)</th><td>紙(固体の絶縁)の過熱や劣化</td></tr></tbody></table><p>量そのものより、<b>増え方</b>と、ガスどうしの比を見て判断します。</p></div>
<div id="tr-e"><h2>参考資料</h2><p class="note">3Dの形と寸法、ガスの対応は代表的な目安です。<br><a href="https://en.wikipedia.org/wiki/Buchholz_relay">ブッフホルツ継電器(Wikipedia)</a>、<a href="https://www.se.com/ae/en/faqs/FA335909">ブッフホルツ継電器の警報と引きはずし(Schneider Electric)</a>、<a href="https://electrical-engineering-portal.com/troubleshooting-buchholz-relay">ブッフホルツ継電器が働く原因と対応(EEP)</a>、<a href="https://hrcak.srce.hr/file/501125">運転中の油中ガス分析の警報の考え方</a></p></div>`);
const ST=()=>{const g=md===0?SS.map(x=>x[0]):md===1?CO.map(c=>c[0]+' '+c[1]):[];$('tr-s').innerHTML=g.map((n,i)=>`<button data-i="${i}">${n}</button>`).join('');$('tr-s').hidden=!g.length;ui()};
const gas=()=>md===0&&(s===1||s===3)?Math.min(1,t/4):0,surge=()=>md===0&&s===2&&t>.6,low=()=>md===0&&s===3&&t>5,alarm=()=>gas()>.6,trip=()=>surge()||low();
function ui(){[...$('tr-md').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===md));[...$('tr-s').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===(md===0?s:cl)));
 const c=CO[cl];$('tr-w').innerHTML=md===0?`<b>${SS[s][0]}</b>:${SS[s][1]}`:md===1?`<b>${c[0]}(${c[1]})</b>:${c[2]}`:'外箱を透かして、中のつくりを見ています。3本の脚の鉄心に、内側の低圧巻線と外側の高圧巻線を重ねて巻きます。巻線で温まった油は上へ上がり、冷えた油が下から入ってきます。';
 $('tr-r').innerHTML=md===0?[['警報(ガスの集まり)',alarm()?'出ている':'なし'],['引きはずし(油の流れ)',trip()?'働いた':'なし']].map(([p,q])=>`<div>${p}<b>${q}</b></div>`).join(''):md===1?[['中の冷媒の回し方',cl<2?'自然(温度の差)':'ポンプ'],['外の冷媒',cl<3?'空気':'水'],['送風機',cl===1||cl===2?'運転':'なし'],['油ポンプ',cl>=2?'運転':'なし']].map(([p,q])=>`<div>${p}<b>${q}</b></div>`).join(''):'<div>表示<b>外箱を透かす</b></div>'}
$('tr-md').onclick=e=>{const m=e.target.dataset.m;if(m===undefined)return;md=+m;t=still?6:0;ST();if(k){k.lock=true;k.set([1,2,3][md])}};
$('tr-s').onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;if(md===0)s=+i;else cl=+i;t=still?6:0;ui();if(still&&k){pose(0);k.snap()}};
let pose=()=>{};
function make(){const V=[['全体',[.4,2.2,0],11.5,[-.75,.45,1],1.2],['ブッフホルツ継電器',[1,3.62,-.98],2.2,[.25,.3,-1],1.1],['冷却器',[2.3,1.6,0],6.8,[1,.35,.7],1.15],['中のつくり',[0,1.6,0],7.6,[-.4,.3,1],1.15]];
 const LB=[['高圧ブッシング',()=>[0,4.7,-.2],[0]],['低圧ブッシング',()=>[1,3.8,.6],[0]],['コンサベータ',()=>[-.8,4.95,-1.05],[0,1]],['ブッフホルツ継電器',()=>[1,3.72,-.98],[0,1],()=>md===0?trip()?'引きはずし':alarm()?'警報':'正常':''],['上の浮き(警報)',()=>[.95,3.62+UF.position.y,-.98],[1]],['下のじゃま板(引きはずし)',()=>[1.1,3.64,-.98],[1]],['ガス',()=>[.95,3.8,-.98],[1],()=>gas()>.05?'':null],
  ['吸湿呼吸器',()=>[-2.2,2.1,-1.05],[0]],['放熱器',()=>[2.75,1.5,.75],[0,2],()=>md!==1||cl<3?'':null],['送風機',()=>[3.5,2.0,0],[0,2],()=>md===1&&(cl===1||cl===2)?'運転':null],['油ポンプ',()=>[2.4,.2,1.1],[0,2],()=>md===1&&cl>=2?'運転':null],['水冷却器',()=>[2.6,1.2,.8],[0,2],()=>md===1&&cl===3?'':null],['放圧装置',()=>[-1.3,3.35,.3],[0]],['鉄心',()=>[0,2.75,0],[3]],['低圧巻線(内側)',()=>[-1.2,1.5,.5],[3]],['高圧巻線(外側)',()=>[1.2,1.2,.8],[3]],['油温計',()=>[-2.05,2.2,.6],[0,3]]];
 k=K3('tr','fault',V,LB);if(!k)return;const{T,mt,tr,mesh,bx,cy,grp,H,lin}=k;
 const M={tk:mt(0x7f9496,.4,.5),sh:mt(0x6f8486,.4,.5),tank:mt(0x7f9496,.4,.5),cov:mt(0x6f8486,.4,.5),por:mt(0x8c4a2e,.1,.35),cap:mt(0xc8d0d0,.8,.25),bus:mt(0xb8c2c4,.7,.3),core:mt(0x5b6a70,.5,.45),lv:mt(0xc8743a,.55,.4),hv:mt(0xa86a3a,.35,.5),ins:mt(0xd8c890,.05,.7),rad:mt(0x8fa3a5,.35,.5),fan:mt(0x3a4a50,.3,.5),pump:mt(0x3f6f9e,.3,.45),wat:mt(0x3d8fd6,.2,.4),sil:mt(0x6a7fd8,.1,.5),red:mt(0xd94a2a,.2,.4),win:tr(0xcfe8ee,.25),glass:tr(0xa8c8d0,.18)};
 // 外箱(中のつくりでは透かす)
 const shell=grp();const tk=bx(4,3,2.2,M.tk,shell,0,1.5,0);bx(4.2,.12,2.4,M.sh,shell,0,3.06,0);for(const x of[-1.5,-.5,.5,1.5])for(const z of[-1.13,1.13])bx(.12,2.6,.06,M.sh,shell,x,1.5,z);bx(4.2,.12,2.4,M.sh,shell,0,.06,0);
 const ghost=[M.tk,M.sh];let ukey='';
 // 鉄心と巻線
 const inner=grp();for(const x of[-1.2,0,1.2]){bx(.46,2.3,.46,M.core,inner,x,1.55,0);const lv=mesh(new T.CylinderGeometry(.5,.5,1.8,32,1,true),M.lv,inner,x,1.55,0);mesh(new T.CylinderGeometry(.56,.56,1.8,32,1,true),M.ins,inner,x,1.55,0);const hv=mesh(new T.CylinderGeometry(.7,.7,1.9,36,1,true),M.hv,inner,x,1.55,0);for(const y of[.6,2.5])mesh(new T.RingGeometry(.3,.7,36),M.hv,inner,x,y,0).rotation.x=-H}
 for(const y of[.28,2.85])bx(3.0,.4,.46,M.core,inner,0,y,0);
 // ブッシング
 const bush=(x,y,z,h,r,n)=>{cy(r,h,M.por,k.scene,x,y+h/2,z);for(let i=0;i<n;i++)cy(r+.1,.04,M.por,k.scene,x,y+.15+i*(h-.3)/(n-1),z);cy(r*.6,.14,M.cap,k.scene,x,y+h+.07,z)};
 for(const x of[-1.2,0,1.2])bush(x,3.12,-.2,1.5,.13,9);for(const x of[-1,0,1]){bush(x,3.12,.6,.55,.16,3);const d=cy(.24,1.6,M.bus,k.scene,x,3.9,1.4,'z')}bush(1.75,3.12,.6,.45,.1,3);
 // コンサベータ、配管、継電器、吸湿呼吸器
 cy(.42,2.4,M.tank,k.scene,-.4,4.55,-1.05,'x');for(const x of[-1.4,.6])bx(.12,1.05,.12,M.cov,k.scene,x,3.6,-1.05);for(const x of[-1.6,.8]){const e=mesh(new T.SphereGeometry(.42,24,12,0,Math.PI*2,0,H),M.tank,k.scene,x,4.55,-1.05);e.rotation.z=x<0?H:-H;e.scale.y=.35}
 const pipe=(pts,r,m)=>{const c=new T.CurvePath();for(let i=1;i<pts.length;i++)c.add(new T.LineCurve3(new T.Vector3(...pts[i-1]),new T.Vector3(...pts[i])));return mesh(new T.TubeGeometry(c,pts.length*6,r,10),m,k.scene)};
 const PIPE=[[1.4,3.1,-.98],[1.4,3.58,-.98],[.55,3.66,-.98],[.45,3.66,-.98],[.45,4.2,-1.0]];pipe(PIPE,.07,M.cov);
 const RL=grp(k.scene,1.0,3.62,-.98);bx(.44,.32,.3,M.glass,RL,0,0,0);for(const x of[-.24,.24])cy(.12,.04,M.cov,RL,x,0,0,'x');bx(.2,.05,.2,M.cov,RL,0,.19,0);cy(.03,.12,M.red,RL,.06,.27,0);
 const GS=bx(.42,.01,.28,mt(0xf2fbff,.05,.3,{transparent:true,opacity:.75}),RL,0,.15,0),UF=mesh(new T.SphereGeometry(.05,16,12),M.cap,RL,-.05,.08,0),FL=grp(RL,.1,.13,0);bx(.02,.22,.18,M.red,FL,0,-.11,0);
 pipe([[-1.6,4.55,-1.05],[-2.2,4.55,-1.05],[-2.2,2.45,-1.05]],.04,M.cov);cy(.12,.5,M.sil,k.scene,-2.2,2.15,-1.05);
 // 放圧装置と油温計
 cy(.16,.14,M.cov,k.scene,-1.3,3.19,.3);mesh(new T.SphereGeometry(.15,18,10,0,Math.PI*2,0,H),M.red,k.scene,-1.3,3.26,.3);{const g=cy(.16,.05,M.cap,k.scene,-2.03,2.2,.6,'x');}
 // 放熱器と送風機、油ポンプ(ONAN/ONAF/OFAF)
 const rad=grp();for(let i=0;i<6;i++)bx(1.0,2.2,.05,M.rad,rad,2.75,1.5,-.75+i*.3);for(const y of[2.7,.35]){cy(.09,1.85,M.rad,rad,2.35,y,0,'z');cy(.08,.32,M.rad,rad,2.13,y,0,'x')}
 const fans=grp(),BL=[];for(const y of[1,2]){const f=grp(fans,3.45,y,0);cy(.42,.12,M.fan,f,0,0,0,'x');const b=grp(f);for(let i=0;i<5;i++){const q=bx(.03,.36,.1,M.cap,b,.07,0,0);q.position.y=0;q.geometry.translate(0,.18,0);q.rotation.x=i*2*Math.PI/5}BL.push(b)}
 const pmp=grp(k.scene,2.4,.2,1.05);bx(.32,.26,.3,M.pump,pmp,0,0,0);cy(.11,.32,M.pump,pmp,.25,0,0,'x');
 // 水冷却器(OFWF)
 const wc=grp();cy(.34,1.4,M.tank,wc,2.6,1.2,.1,'z');wc.add(pipe([[2.0,2.7,-.4],[2.6,2.7,-.4],[2.6,1.54,-.4]],.07,M.cov));wc.add(pipe([[2.6,.86,.6],[2.6,.35,.6],[2.0,.35,.6]],.07,M.cov));wc.add(pipe([[2.6,1.2,.85],[3.6,1.2,.85]],.06,M.wat));wc.add(pipe([[2.6,1.2,-.65],[3.6,1.2,-.65]],.06,M.wat));
 // 粒: 油の流れ、ガスの泡、水
 const N=520,P=k.pts(N,.13),hot=lin(0xff7a3a),cold=lin(0x3aa0ff),wh=lin(0xffffff),am=lin(0xffc23a),wb=lin(0x6fc3ff);
 const seg=pts=>{const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(...pts[i].map((v,j)=>v-pts[i-1][j])));return{pts,L,T:L.at(-1),at(u){const e=((u%1)+1)%1*this.T;let i=1;while(i<pts.length-1&&L[i]<e)i++;const f=(e-L[i-1])/(L[i]-L[i-1]||1),a=pts[i-1],b=pts[i];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]}}};
 const LOOP=[-.75,-.45,-.15,.15,.45,.75].map(z=>seg([[1.2,.6,z*.6],[1.2,2.7,z*.6],[1.8,2.85,z*.6],[2.35,2.7,z],[2.75,2.55,z],[2.75,.5,z],[2.35,.35,z],[1.8,.35,z*.6],[1.2,.6,z*.6]]));
 const LOOPW=[-.3,0,.3].map(z=>seg([[1.2,.6,z],[1.2,2.7,z],[2.0,2.75,-.4],[2.6,2.7,-.4],[2.6,1.2,z],[2.6,.35,.6],[2.0,.35,.6],[1.2,.6,z]]));
 const INS=[-1.2,0,1.2].flatMap(x=>[-.35,.35].map(z=>seg([[x+.6,.5,z],[x+.6,2.7,z],[x,2.95,z],[x-.6,2.7,z],[x-.6,.5,z],[x,.4,z],[x+.6,.5,z]])));
 const GASP=seg([[.62,1.7,.2],[.62,2.95,.2],[1.4,2.98,-.9],[1.4,3.58,-.98],[1.0,3.64,-.98]]),SUR=seg([[1.4,3.0,-.98],[1.4,3.58,-.98],[.55,3.66,-.98],[.45,3.66,-.98],[.45,4.2,-1]]),WAT=[seg([[3.6,1.2,.85],[2.6,1.2,.85],[2.6,1.2,-.65],[3.6,1.2,-.65]])];
 let ph=0;
 pose=dt=>{t+=dt;ph+=dt;const g=gas();shell.children.forEach(o=>{o.visible=true});{const op=md===2?.16:.38;for(const m of ghost)if(m.opacity!==op){m.transparent=true;m.opacity=op;m.depthWrite=false;m.needsUpdate=true}}inner.visible=true;
  rad.visible=cl<3||md!==1;fans.visible=md===1&&(cl===1||cl===2);pmp.visible=md===1&&cl>=2;wc.visible=md===1&&cl===3;if(md!==1){rad.visible=true;fans.visible=false;pmp.visible=false;wc.visible=false}
  GS.scale.y=Math.max(.01,g*9);GS.position.y=.16-g*.045;UF.position.y=.08-(alarm()?.07:g*.06);FL.rotation.z=trip()?-1.1:0;
  for(const b of BL)b.rotation.x+=fans.visible?dt*18:0;
  let j=0;const put=(p,c)=>P.put(j++,p[0],p[1],p[2],c);
  if(md===1){const ls=cl===3?LOOPW:LOOP,sp=cl>=2?.32:.09,n=cl===3?60:40;ls.forEach((l,li)=>{for(let i=0;i<n;i++){const u=i/n+ph*sp*(1+li*.03),p=l.at(u),f=Math.max(0,Math.min(1,(p[1]-.4)/2.4));put(p,cold.clone().lerp(hot,(p[0]<1.9?f:f*.6+.0)*(p[0]>2.5?.45:1)))}});if(cl===3)for(let i=0;i<40;i++)put(WAT[0].at(i/40+ph*.25),wb)}
  if(md===2)INS.forEach(l=>{for(let i=0;i<34;i++){const u=i/34+ph*.06,p=l.at(u),f=Math.max(0,Math.min(1,(p[1]-.4)/2.5));put(p,cold.clone().lerp(hot,f))}});
  if(md===0){if(s===1||s===3&&t<5)for(let i=0;i<22;i++){const u=(i/22+ph*.12)%1;if(u<Math.min(1,t/2))put(GASP.at(u*.999),wh)}if(s===2&&t>.3)for(let i=0;i<60;i++)put(SUR.at(i/60+ph*1.3),am);if(s===3)for(let i=0;i<6;i++){const y=.1-((ph*.8+i/6)%1)*.6;put([-1.9,y,1.12],am)}}
  for(;j<N;j++)P.put(j,0,-99,0,wh);P.up();const uk=[md,s,cl,alarm(),trip()].join();if(uk!==ukey){ukey=uk;ui()}};
 k.start(pose);window.__tr={k,set(m,i,tt){md=m;if(m===0)s=i;else cl=i;ST();t=tt??6;k.lock=true;k.set([1,2,3][m]);pose(0);k.snap()}}}
ST();let made=false;const go=()=>{if(!made&&cur==='fault'&&$('tr-st').clientWidth>50&&$('tr-st').clientHeight>50){made=true;make();k?.run()}};new ResizeObserver(go).observe($('tr-st'));const of=onShow.fault;onShow.fault=()=>{of?.();go();k?.run()}}
