// 4ページ目: 制御器具番号(JEM 1090)の一問一答。[番号, 名称, 覚え方・水力での使いどころ, 水力でよく見る=1]
const DEVNO=`1|主幹制御器・スイッチ|主要機器の始動・停止をまとめて指令する。水力では1台の始動・停止スイッチ|1
2|始動・閉路限時継電器|動作までに時間の余裕を与える。反対の役目は62|1
3|操作スイッチ|機器を手で操作する。復帰スイッチにも使う|1
4|主制御回路用制御器・継電器|始動条件がそろうと動作し、自動運転の回路を活かす|1
5|停止スイッチ・継電器|機器を停止させる。通常停止の指令|1
6|始動遮断器・接触器|機械を始動回路につなぐ|0
7|調整スイッチ|出力や電圧の設定値を増減する|1
8|制御電源スイッチ|制御回路の電源を入り切りする|1
9|界磁転極スイッチ・接触器|界磁電流の向きを反対にする|0
10|順序スイッチ・プログラム制御器|機器の始動や停止の順序を決める|0
11|試験スイッチ・継電器|機器の動作を試験する|0
12|過速度スイッチ・継電器|負荷遮断で速度が上がりすぎたときに動作する。急停止の条件|1
13|同期速度スイッチ・継電器|同期速度付近で動作する。励磁を始める条件に使う|1
14|低速度スイッチ・継電器|低速で動作する。ブレーキをかける条件に使う|1
15|速度調整装置|回転機の速度を調整する。原動機の調速は65|0
16|表示線監視継電器|表示線の故障を検出する|0
17|表示線継電器|表示線を使った保護に用いる|0
18|加速・減速接触器・継電器|加速や減速の段階を進める|0
19|始動・運転切替接触器・継電器|機器を始動から運転に切り替える|0
20|補機弁|補機の主要な弁。冷却水や圧油の電磁弁|1
21|主機弁|主機の主要な弁。水車の入口弁|1
22|漏電遮断器・接触器・継電器|漏電したときに回路を切る|0
23|温度調整装置・継電器|温度を一定の範囲に保つ|0
24|タップ切替装置|変圧器のタップを切り替える|0
25|同期検出装置|電圧・周波数・位相の一致を検出する。並列の条件|1
26|静止器温度スイッチ・継電器|変圧器など静止器の温度。回転機は49|1
27|交流不足電圧継電器|交流の電圧低下で動作する。過電圧は59|1
28|警報装置|警報を出す。ベルやブザー|1
29|消火装置|発電機や変圧器の消火を行う|1
30|機器の状態・故障表示装置|動作状態や故障を表示する|1
31|界磁変更遮断器・スイッチ|界磁回路や励磁の大きさを変える。初期励磁に使う例がある|1
32|直流逆流継電器|直流が逆に流れたときに動作する|0
33|位置検出スイッチ・装置|位置を検出する。ガイドベーンの開度、油面(33Q)、水位(33W)|1
34|電動順序制御器|始動や停止の順序を電動で進める|0
35|ブラシ操作・スリップリング短絡装置|ブラシの昇降やスリップリングの短絡を行う|0
36|極性継電器|極性によって動作する|0
37|不足電流継電器|電流が不足したときに動作する|0
38|軸受温度スイッチ・継電器|軸受の過熱で動作する。冷却水の不足で上がる|1
39|機械的異常監視装置・検出スイッチ|軸振動など、機械の異常を検出する|1
40|界磁電流・界磁喪失継電器|界磁を失ったことを検出する|1
41|界磁遮断器・スイッチ|機械に励磁を与え、または取り除く|1
42|運転遮断器・接触器|機械を運転回路につなぐ|0
43|制御回路切替スイッチ・接触器|自動と手動、遠方と直接などを切り替える|1
44|距離継電器|故障点までのインピーダンスで動作する。送電線の保護|1
45|直流過電圧継電器|直流の過電圧で動作する|0
46|逆相・相不平衡電流継電器|逆相電流による回転子の過熱を防ぐ|1
47|欠相・逆相電圧継電器|欠相や相順の誤りで動作する|0
48|渋滞検出継電器|始動や停止が決めた時間内に進まないときに動作する|1
49|回転機温度スイッチ・過負荷継電器|固定子巻線などの過熱で動作する。静止器は26|1
50|短絡選択・地絡選択継電器|短絡や地絡の回線を選んで切る|0
51|交流過電流・地絡過電流継電器|交流の過電流で動作する。直流は76|1
52|交流遮断器・接触器|交流回路を開閉・遮断する。発電機の並列に使う|1
53|励磁継電器・励弧継電器|励磁が確立したときなどに動作する|0
54|高速度遮断器|直流回路を高速で遮断する|0
55|自動力率調整器・力率継電器|力率を一定の範囲に保つ|1
56|すべり検出器・脱調継電器|同期外れを検出する|1
57|自動電流調整器・電流継電器|電流を一定の範囲に保つ|0
59|交流過電圧継電器|交流の過電圧で動作する。不足電圧は27|1
60|自動電圧平衡調整器・電圧平衡継電器|二つの回路の電圧差で動作する|0
61|自動電流平衡調整器・電流平衡継電器|二つの回路の電流差で動作する|0
62|停止・開路限時継電器|停止や開路の前に時間の余裕を与える。反対の役目は2|1
63|圧力スイッチ・継電器|圧油タンクの油圧低下などで動作する|1
64|地絡過電圧継電器|地絡時の零相電圧で動作する|1
65|調速装置|原動機の速度を調整する。GOV|1
66|断続継電器|接点を周期的に入り切りする|0
67|交流電力方向・地絡方向継電器|電力や地絡電流の向きで動作する。逆電力の検出|1
68|混入検出器|油への水の混入などを検出する|1
69|流量スイッチ・継電器|冷却水の断水などで動作する|1
70|加減抵抗器|抵抗を加減する。界磁抵抗器|0
71|整流素子故障検出装置|励磁装置のサイリスタなどの故障を検出する|1
72|直流遮断器・接触器|直流回路を開閉・遮断する。交流は52|1
73|短絡用遮断器・接触器|抵抗などを短絡する|0
74|調整弁|流体の流量を調整する|0
75|制動装置|機械を止めるブレーキ|1
76|直流過電流継電器|直流の過電流で動作する。交流は51|0
77|負荷調整装置|負荷を調整する。負荷制限にも使う|1
78|搬送保護位相比較継電器|被保護区間の両端の電流の位相を比べる|0
79|交流再閉路継電器|交流回路の再閉路を制御する。直流は82|0
80|直流不足電圧継電器|直流の電圧低下で動作する。制御電源の監視|1
81|調速機駆動装置|調速機を駆動する|0
82|直流再閉路継電器|直流回路の再閉路を制御する|0
83|選択スイッチ・接触器・継電器|電源や装置を選ぶ|0
84|電圧継電器|決めた電圧で動作する|1
85|信号継電器|送受信の信号で動作する|0
86|ロックアウト継電器|重故障で動作し、手動で復帰するまで再始動を防ぐ|1
87|差動継電器|出入りの電流の差で内部故障を検出する|1
88|補機用遮断器・接触器|補機を運転する。ポンプの電磁接触器|1
89|断路器・負荷開閉器|回路を切り離す。89は52が開いてから操作する|1
90|自動電圧調整器(AVR)|電圧を一定の範囲に保つ|1
91|自動電力調整器・電力継電器|電力を一定の範囲に保つ|0
92|扉・ダンパ|出入口の扉や風のダンパ|0
94|引外し自由接触器・継電器|閉路の操作中でも引外しを優先させる|0
95|自動周波数調整器・周波数継電器|周波数を保つ、または決めた周波数で動作する|1
96|静止器内部故障検出装置|変圧器の内部故障を検出する。ブッフホルツ継電器など|1
97|ランナ|カプラン水車などのランナ羽根|1
98|連結装置|二つの装置を連結して動力を伝える|0
99|自動記録装置|オシログラフや故障記録装置|0`.split('\n').map(l=>{const[a,b,c,d]=l.split('|');return{n:+a,t:b,x:c,h:d==='1'}});
{const NEAR=[[26,49,38,23],[27,59,80,45,84,64],[51,76,37,46,50],[41,31,40,53,9,70],[52,72,54,88,42,6,73],[65,77,15,81,90,95,91],[2,62,48],[12,13,14,15,39],[20,21,74,69,63],[87,44,67,56,46,40],[86,5,4,1,3],[25,56,47,36],[79,82],[71,96,68,39],[60,61,55,57],[10,34,19,18],[28,29,30,99],[89,52,42],[16,17,85,78],[75,98,97,35],[43,83,11,8,7],[33,39,63,69,68]];
for(const d of DEVNO)LOG.ti['n:'+d.n]=d.n+':'+d.t;
const rec=store.get('syncgen-dev',{}),by=new Map(DEVNO.map(d=>[d.n,d]));let mode='n',scope='h',q=null,done=false,streak=0,prev=0;
const pool=()=>scope==='a'?DEVNO:scope==='h'?DEVNO.filter(d=>d.h):DEVNO.filter(d=>rec[d.n]===0),sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function next(){let p=pool();if(!p.length){q=null;return draw()}const fresh=p.filter(d=>rec[d.n]!==1&&d.n!==prev);if(fresh.length&&Math.random()<.75)p=fresh;else if(p.length>1)p=p.filter(d=>d.n!==prev);
  const d=p[Math.floor(Math.random()*p.length)],near=sh([...new Set(NEAR.filter(g=>g.includes(d.n)).flat())].filter(n=>n!==d.n)),rest=sh(DEVNO.map(z=>z.n).filter(n=>n!==d.n&&!near.includes(n)));prev=d.n;
  q={d,m:mode==='x'?(Math.random()<.5?'n':'t'):mode,o:sh([d.n,...[...near.slice(0,3),...rest].slice(0,3)])};done=false;draw()}
function stat(){const ok=DEVNO.filter(d=>rec[d.n]===1).length,ng=DEVNO.filter(d=>rec[d.n]===0).length;$('n-st').textContent=`正解した番号 ${ok} / ${DEVNO.length}・苦手 ${ng}・連続正解 ${streak}`;$('n-bar').style.width=ok/DEVNO.length*100+'%';
  for(const[id,v]of[['n-mode',mode],['n-sc',scope]])$(id).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
  $('n-all').innerHTML=DEVNO.map(d=>`<tr><th>${d.n}</th><td><b>${d.t}</b>${d.x}</td><td style="color:var(${rec[d.n]===1?'--ok':'--red'});font-weight:700">${rec[d.n]===1?'○':rec[d.n]===0?'×':''}</td></tr>`).join('')}
function draw(){stat();if(!q){$('n-q').innerHTML='<p style="font-size:18px"><b>苦手な番号はありません。</b></p><p>範囲を「水力でよく使う」か「全部」に切り替えてください。</p>';return}
  const{d,m,o}=q;$('n-q').innerHTML=`<div class="plate${m==='n'?'':' tx'}">${m==='n'?d.n:d.t}</div><p class="ask">${m==='n'?'この番号の器具は何ですか。':'この器具の番号はどれですか。'}</p><div class="opts">${o.map((n,i)=>`<button data-n="${n}"><kbd>${i+1}</kbd> ${m==='n'?by.get(n).t:n}</button>`).join('')}</div><div id="n-a" role="status"></div>`}
function answer(n){if(done||!q)return;done=true;const ok=n===q.d.n;rec[q.d.n]=ok?1:0;LOG.add('制御器具番号','n:'+q.d.n,ok,q.d.n+':'+q.d.t);store.set('syncgen-dev',rec);streak=ok?streak+1:0;SND.hit(ok?'ok':'ng');
  $('n-q').querySelectorAll('[data-n]').forEach(b=>{const k=+b.dataset.n;b.className=k===q.d.n?'r':k===n?'w':'';if(q.m==='n')b.append(`(${k})`);else b.append(`:${by.get(k).t}`)});
  $('n-a').innerHTML=`<p class="res" style="color:var(${ok?'--ok':'--red'})">${ok?'正解です。':'不正解です。'}</p><p><b>${q.d.n}:${q.d.t}</b><br>${q.d.x}。</p><button class="main" id="n-nx">次の問題</button>`;stat();$('n-nx').focus({preventScroll:true})}
$('n-q').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='n-nx')next();else if(b.dataset.n)answer(+b.dataset.n)};
$('n-mode').onclick=e=>{const v=e.target.dataset.v;if(v){mode=v;next()}};$('n-sc').onclick=e=>{const v=e.target.dataset.v;if(v){scope=v;next()}};
addEventListener('keydown',e=>{if(cur!=='numbers'||!$('n-q').offsetParent||e.target.matches('input,select')||!q||done)return;const i=+e.key-1;if(i>=0&&i<4)answer(q.o[i])});
const view=()=>{const h=['#drill','#review','#mock'].includes(location.hash)?location.hash:'#exam';for(const[k,v]of[['#exam','e-exam'],['#drill','e-drill'],['#review','e-rev'],['#mock','e-mock']]){const e=$(v);if(e)e.hidden=k!==h}if(h==='#mock')window.__mk?.show();if(h==='#review')__d.review();$('e-tab').querySelectorAll('a').forEach(a=>a.hash===h?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
onShow.exam=view;addEventListener('hashchange',()=>{if(cur==='exam')view()});next();window.__n={DEVNO,next,only(n){const d=by.get(n),near=NEAR.filter(g=>g.includes(n)).flat().filter(z=>z!==n);q={d,m:'n',o:sh([n,...sh([...new Set([...near,27,52,65,87,12].filter(z=>z!==n))]).slice(0,3)])};done=false;draw()},q:()=>q,answer}}
