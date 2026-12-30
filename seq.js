// 5ページ目: 起動・停止シーケンス
{const S0={cw:0,oil:0,hp:0,br:1,by:0,va:0,lk:1,sl:1,eq:0,gl:1,g:0,n:0,fb:0,ie:0,av:0,v:0,dv:0,df:0,ph:120,cb:0,p:0,q:0};
const st=(n,x,c,dev,d,to)=>({n,c,x,dev,d,to});
// [段階名, 説明, 手順…]
const UPB=[['停止','始動してよい状態かを確かめます。条件が一つでも欠けると、先へ進めません。',
 st('停止状態を確認する','入口弁とガイドベーンが全閉、遮断器52と41が開、ブレーキが作動していることを確かめます。','全機器が停止位置にある',['va','gv','br','cb'],3,{}),
 st('始動条件を確認する','保護継電器の復帰、圧油タンクの圧力と油面、軸受の油面、水槽の水位、取水口ゲートの全開を確かめます。','始動条件がすべて成立',['oil'],3,{})],
['準備','水を入れる前に、軸受と油圧を使える状態にします。',
 st('冷却水を流す','冷却水ポンプを動かし、軸受の油冷却器と空気冷却器へ水を送ります。','冷却水の流量を検出',['cw'],2.5,{cw:1}),
 st('圧油を確保する','圧油ポンプを動かします。弁とガイドベーンを動かす力の源です。','圧油の圧力が規定値',['oil'],2.5,{oil:1}),
 st('推力軸受に高圧油を送る','高圧油ポンプで回転部をわずかに浮かせ、回り始めの金属接触を防ぎます。','高圧油の圧力を確立',['hp'],2.5,{hp:1}),
 st('ブレーキを外す','ブレーキ片を下げます。外れないまま回すと、過熱して傷みます。','全ブレーキの解除を検出',['br'],2.2,{br:0})],
['入口弁','先にバイパス弁で水圧をそろえてから、主弁を開きます。',
 st('バイパス弁を開く','主弁より先に、細いバイパス弁を開きます。ここで主弁を動かすと、片側だけの水圧で大きな力がかかります。','バイパス弁の全開を検出',['by'],2.2,{by:1}),
 st('ケーシングを満水にして均圧する','空気弁から空気を逃がしながら水を満たします。主弁の前後の水圧がそろうまで待ちます。','前後の差圧がほぼ0',['by','cas'],4,{eq:[1,0,1,1]}),
 st('シールを離し、ロックを外す','弁体に押し付けていたシールを引き、固定ピンを抜きます。','シール解除・ロック解除を検出',['va'],2.4,{sl:[0,0,.5],lk:[0,.5,1]}),
 st('主弁を開く','圧油のサーボモータで弁体を90°回します。ガイドベーンが閉じているので、水はまだ流れません。','主弁の全開を検出',['va'],4,{va:1}),
 st('バイパス弁を閉じる','主弁を全開で固定し、役目を終えたバイパス弁を閉じます。','主弁ロック・バイパス弁全閉',['by','va'],2.4,{lk:[1,0,.4],by:[0,.3,1]})],
['起動','ガイドベーンを開き、定格速度まで回します。',
 st('ガイドベーンのロックを外す','停止中に閉位置で固定していた機構を外し、調速機で動かせるようにします。','ガイドベーンのロック解除',['gv'],2,{gl:0}),
 st('起動開度まで開く','早く加速するため、無負荷開度より大きい起動開度まで開きます。水がランナに当たり、回り始めます。','回転の開始を検出',['gv','rot'],3.5,{g:[.22,0,.6],n:[.3,.2,1]}),
 st('速度を上げ、高圧油を止める','約80%まで上がると、回転だけで軸受の油膜を保てます。高圧油ポンプを止めます。','回転速度 約80%',['rot','hp'],3.5,{n:[.85,0,1],hp:[0,.8,1]}),
 st('定格速度に整える','調速機が無負荷開度まで絞り、定格速度を保ちます。','回転速度 95%以上',['gv','rot'],3.5,{g:[.065,0,.8],n:1})],
['励磁','回っている回転子に直流を流し、電圧をつくります。',
 st('界磁遮断器41を入れる','界磁回路をつなぎます。速度が低いうちに励磁すると過励磁になるため、定格速度付近で入れます。','41の投入を検出',['ex'],2,{fb:[1,.2,.3]}),
 st('初期励磁をかける','自励式は発電機の電圧が電源なので、最初は電圧がありません。所内の直流電源から界磁電流を流します。','端子電圧 約30%',['ie'],3,{ie:[1,0,.1],v:[.3,.1,1]}),
 st('サイリスタ励磁に切り替える','サイリスタが動ける電圧になると自励に移り、初期励磁を切り離します。','初期励磁の切離しを検出',['ie','ex'],3,{v:[.85,0,1],ie:[0,.5,.6]}),
 st('AVRで定格電圧に保つ','AVRが制御角αを調整し、端子電圧を設定値に保ちます。','端子電圧が安定',['ex'],2.5,{v:[1.03,0,1],av:[1,0,.1],dv:3,df:[.15,0,1]})],
['並列','電圧、周波数、位相の順にそろえて、系統につなぎます。',
 st('電圧を合わせる','電圧設定90Rで、発電機の電圧を系統の電圧に合わせます。差があると、投入時に無効横流が流れます。','電圧差が許容値以内',['syn','ex'],2.6,{dv:0,v:1}),
 st('周波数を合わせる','調速機の設定65Pで回転速度を微調整します。針の回る速さが周波数の差です。','周波数差が許容値以内',['syn','gv'],2.6,{df:[.04,0,1],ph:60}),
 st('位相の一致を待つ','針がゆっくり真上に来るのを待ちます。遮断器の動作時間を見込み、少し手前で投入指令を出します。','位相差がほぼ0',['syn'],3,{ph:[0,0,1,1],df:[.02,0,1]}),
 st('遮断器52を入れる','同期がそろった瞬間に投入します。以後の回転速度は、系統の周波数で決まります。','52の投入を検出',['cb','syn'],2.2,{cb:[1,0,.1],df:[0,.1,.4]})],
['負荷','ガイドベーンで有効電力を、励磁で無効電力を増やします。',
 st('初負荷をとる','すぐに少し出力を持たせます。出力0のままだと、系統から電力を受けて回る逆電力になるおそれがあります。','有効電力 約5%',['gv','pq'],2.5,{g:.12,p:.06}),
 st('渦の出やすい領域を通過する','開度40〜70%は、吸出し管のらせん渦で水圧脈動が出やすい範囲です。とどまらずに通り過ぎます。','脈動域を通過',['gv','pq'],3.5,{g:.72,p:.72}),
 st('目標の出力に合わせる','65Pで目標の有効電力に合わせます。','目標出力に到達',['gv','pq'],2.5,{g:.8,p:.81}),
 st('無効電力を調整する','90Rで励磁を強め、必要な遅れ無効電力を送ります。これで通常の運転に入ります。','力率が目標範囲',['ex','pq'],2.5,{q:.17})]];
const ON={...S0,cw:1,oil:1,br:0,va:1,sl:0,eq:1,gl:0,g:.8,n:1,fb:1,av:1,v:1,ph:0,cb:1,p:.81,q:.17};
const DNB=[['負荷','遮断器を流れる電流を、ほぼ0まで減らします。',
 st('有効電力を下げる','ガイドベーンを絞ります。渦の出やすい領域は、早めに通り過ぎます。','有効電力がほぼ0',['gv','pq'],4,{g:.09,p:.03}),
 st('無効電力を0にする','励磁を弱め、力率1の付近で電流を最小にします。','無効電力がほぼ0',['ex','pq'],2.5,{q:0})],
['解列','系統から切り離します。',
 st('遮断器52を開く','電流がほぼ0のときに開くので、速度も電圧もほとんど変わりません。','52の開放を検出',['cb'],2.2,{cb:[0,0,.1],p:[0,0,.1]}),
 st('無負荷で定格速度を保つ','調速機が無負荷開度に整えます。再び並列する場合は、ここから戻れます。','回転速度が安定',['gv','rot'],2.5,{g:.065})],
['励磁停止','界磁の電流を消し、電圧をなくします。',
 st('逆変換で減磁する','制御角αを90°より大きくし、界磁のエネルギーを交流側へ戻します。','端子電圧がほぼ0',['ex'],3,{v:0,av:[0,.8,.9]}),
 st('界磁遮断器41を開く','残った電流を放電抵抗で消費させながら、界磁回路を切り離します。','41の開放を検出',['ex'],2,{fb:[0,.2,.3]})],
['水車停止','水を止め、惰性で減速させます。',
 st('ガイドベーンを全閉する','水の流れを止めます。回転部は慣性で回り続けます。','ガイドベーンの全閉を検出',['gv','rot'],3,{g:[0,0,.7],n:[.85,.3,1],ph:[60,0,1]}),
 st('ガイドベーンをロックする','閉じた位置で固定し、誤って開くのを防ぎます。','ロックを検出',['gv'],1.8,{gl:1,n:.78}),
 st('高圧油ポンプを動かす','速度が下がると軸受の油膜が薄くなるため、再び高圧油を送ります。','高圧油の圧力を確立',['hp','rot'],2.4,{hp:[1,0,.4],n:.6})],
['入口弁','ガイドベーンのわずかな漏水も止めます。',
 st('主弁を閉じる','ロックを外し、おもりか圧油で弁体を閉じます。静水中なので、力は小さくて済みます。','主弁の全閉を検出',['va','rot'],4,{lk:[0,0,.12],va:[0,.12,1],n:.38}),
 st('シールを密着させ、ロックする','シールを弁体に押し付けて漏水を止め、固定ピンを入れます。','シール密着・ロックを検出',['va','rot'],2.4,{sl:[1,0,.5],lk:[1,.5,1],eq:[.15,.4,1],n:.28})],
['制動','低速で長く回ると軸受が傷むので、早く止めます。',
 st('ブレーキをかける','約20〜30%まで下がってから押し当てます。高速でかけると、摩擦熱で傷みます。','回転速度 約5%以下',['br','rot'],3.5,{br:[1,0,.2],n:[.04,.1,1]}),
 st('回転の停止を確認する','速度検出器で完全な停止を確かめます。','回転速度 0%',['rot'],2,{n:0})],
['停止','補機を順に止め、次の始動に備えます。',
 st('高圧油ポンプを止める','回転が止まったので、軸受への高圧油は不要になります。','高圧油ポンプの停止',['hp'],2,{hp:0}),
 st('冷却水と圧油ポンプを止める','機器が冷えるのを待って冷却水を止めます。圧油タンクには、次の始動と非常用の圧力を残します。','停止完了',['cw','oil'],2.8,{cw:[0,0,.5],oil:[0,.5,1],eq:0})]];
const flat=b=>b.flatMap((p,i)=>p.slice(2).map((s,j)=>({...s,ph:i,k:j})));
const SQ={up:['起動(停止 → 負荷)',flat(UPB),S0,UPB],down:['停止(負荷 → 解列 → 停止)',flat(DNB),ON,DNB]};
const UP=SQ.up[1];
let seen='',m0={},k='up',P=player(UP,S0),f=0,rot=0,last=0,spd=1;
const W='#4fb3c9',INK='#d8e8e8';
const BOX={cw:[14,34,92,112],oil:[111,34,92,112],hp:[208,34,92,112],br:[352,206,166,34],by:[112,322,108,46],va:[114,372,104,112],gv:[356,388,158,60],rot:[344,122,182,84],ex:[560,246,158,124],syn:[640,18,150,134],cb:[660,158,74,62],ie:[738,300,96,62],cas:[284,374,302,84],pq:[822,104,146,150]};
function plant(S){const t=(x,y,s,a='middle',c='')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="14" ${c}>${s}</text>`,ln=(d,c=INK,w=3,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`,fl=S.g*S.eq;
  const act=SQ[k][1][P.i].dev,pulse=.55+.45*Math.sin(f*6);let s='';
  const pump=(x,n,v,c)=>`<circle cx="${x}" cy="76" r="27" fill="#114b54" stroke="${v>.5?'#58c98a':INK}" stroke-width="3"/><g transform="rotate(${v>.02?f*300*v:0} ${x} 76)">${[0,120,240].map(a=>`<path d="M${x} 76q14 -8 10 -22q-14 2 -10 22" fill="${v>.5?'#58c98a':'#7f9a9c'}" transform="rotate(${a} ${x} 76)"/>`).join('')}</g>${t(x,122,n)}${t(x,139,v>.5?'運転':'停止','middle','class="d"')}`;
  s+=pump(60,'冷却水ポンプ',S.cw)+pump(157,'圧油ポンプ',S.oil)+pump(254,'高圧油ポンプ',S.hp);
  s+=ln('M281 76H392',S.hp>.5?'#ffc08f':'#3b6a70',4,S.hp>.5?`stroke-dasharray="8 6" stroke-dashoffset="${-f*40}"`:'');
  // 水路
  s+=`<rect x="0" y="396" width="166" height="40" fill="${W}" opacity=".85"/><rect x="166" y="396" width="160" height="40" fill="${W}" opacity="${.12+.73*S.eq}"/>`+ln('M0 392H330M0 440H330',INK,5);
  for(const x of[326,544])s+=`<circle cx="${x}" cy="416" r="36" fill="${W}" fill-opacity="${.12+.73*S.eq}" stroke="${INK}" stroke-width="5"/>`;
  s+=`<rect x="356" y="396" width="158" height="38" fill="${W}" opacity="${.12+.73*S.eq}"/>`;
  s+=`<path d="M396 440L376 540H494L474 440Z" fill="${W}" opacity=".35"/>`+ln('M396 440L376 540M474 440L494 540',INK,5);
  if(fl>.01){const o=Math.min(.95,.35+fl),da=`stroke-dasharray="14 18" stroke-dashoffset="${-f*(60+260*fl)}" opacity="${o}"`;s+=ln('M0 416H130M200 416H362','#fff',4,da)+ln('M548 416H508','#fff',4,da)+[404,435,466].map(x=>ln(`M${435+(x-435)*.8} 446L${435+(x-435)*1.4} 536`,'#fff',4,da)).join('')}
  // バイパス・入口弁
  s+=ln('M122 392V344H210V392',S.by>.05?W:'#3b6a70',8)+(S.by>.05&&S.eq<.99?ln('M122 392V344H210V392','#fff',3,`stroke-dasharray="7 9" stroke-dashoffset="${-f*60}"`):'')+`<circle cx="166" cy="344" r="13" fill="#08111c" stroke="${INK}" stroke-width="2.5"/><path d="M157 344h18" stroke="${S.by>.5?'#58c98a':'#ff7a5f'}" stroke-width="5" transform="rotate(${90*(1-S.by)} 166 344)"/>`;
  s+=`<circle cx="166" cy="416" r="30" fill="none" stroke="${INK}" stroke-width="3"/><ellipse cx="166" cy="416" rx="24" ry="6.5" fill="${S.va>.97?'#58c98a':S.va<.03?'#ff7a5f':'#ffc08f'}" transform="rotate(${90*(1-S.va)} 166 416)"/>`+t(166,478,`入口弁 ${(S.va*100).toFixed(0)}%`)+t(224,350,'バイパス弁','start');
  // 主軸・ランナ・ガイドベーン
  s+=`<rect x="426" y="60" width="18" height="340" fill="#cfd8d8"/>`+(S.n>.004?[0,180].map(o=>{const a=((rot+o)%360)*RAD;return Math.sin(a)>.1?`<path d="M${435-Math.cos(a)*8} 218V380" stroke="#5c7a7e" stroke-width="${1+2*Math.sin(a)}"/>`:''}).join(''):'');
  const bl=Array.from({length:7},(_,i)=>{const a=((rot+i*360/7)%360)*RAD,c=-Math.cos(a);return Math.sin(a)>0?`<path d="M${435+c*44} 398Q${435+c*50} 420 ${435+c*30} 440" fill="none" stroke="#6e5518" stroke-width="3"/>`:''}).join('');
  s+=`<path d="M388 396H482L470 442H400Z" fill="#d9b25c" stroke="${INK}" stroke-width="2"/>${bl}`;
  const ga=80-72*Math.min(1,S.g/.8);for(const[x,m]of[[372,1],[498,-1]])s+=`<rect x="${x-11}" y="411" width="22" height="9" rx="4" fill="#ffd9cd" transform="rotate(${m*ga} ${x} 415)"/>`;s+=t(526,478,`ガイドベーン ${(S.g*100).toFixed(0)}%`,'start')+t(435,384,'','middle')+t(510,530,'吸出し管','start','class="d"');
  // 発電機
  s+=`<rect x="306" y="124" width="32" height="80" fill="#7d9496"/><rect x="532" y="124" width="32" height="80" fill="#7d9496"/><rect x="312" y="112" width="20" height="104" rx="6" fill="#e79a68"/><rect x="538" y="112" width="20" height="104" rx="6" fill="#e79a68"/><rect x="346" y="130" width="178" height="68" fill="#2b6d76" stroke="${INK}" stroke-width="2"/>`;
  for(let i=0;i<12;i++){const a=((rot+i*30)%360)*RAD;if(Math.sin(a)<=.04)continue;const x=435-Math.cos(a)*84,w=26*Math.sin(a);s+=`<rect x="${x-w/2}" y="134" width="${w}" height="60" fill="${S.v>.05||S.fb>.5?(i%2?'#4aa3e0':'#ff7a5f'):'#8fa3a5'}" stroke="#08111c"/>`}
  s+=t(296,170,'固定子','end','class="d"')+`<rect x="396" y="64" width="78" height="16" fill="#cfd8d8"/><rect x="390" y="${82-2*S.hp}" width="90" height="15" fill="${S.hp>.5?'#ffc08f':'#7d9496'}" transform="translate(0 ${2*S.hp})"/>`+t(486,84,'推力軸受','start');
  // ブレーキ
  for(const x of[366,488])s+=`<rect x="${x}" y="${216-12*S.br}" width="22" height="9" fill="${S.br>.5?'#ff7a5f':'#8fa3a5'}"/><rect x="${x+6}" y="${224-12*S.br}" width="10" height="${10+12*S.br}" fill="#8fa3a5"/>`;s+=t(340,232,'ブレーキ','end')+t(340,249,S.br>.5?'作動':'解除','end','class="d"');
  // 主回路
  const lv=S.v>.05,cb=S.cb>.5,cu=c=>c?'#ffa56e':'#4f6f74';s+=ln('M564 176H676',cu(lv),5)+ln('M716 176H846',cu(true),5)+ln(cb?'M676 176H716':'M676 176L710 154',cu(lv),5)+`<circle cx="676" cy="176" r="5" fill="${INK}"/><circle cx="716" cy="176" r="5" fill="${INK}"/>`+t(696,208,'52 '+(cb?'入':'切'))+`<circle cx="768" cy="176" r="18" fill="#08111c" stroke="#ffa56e" stroke-width="3"/><circle cx="790" cy="176" r="18" fill="none" stroke="#ffa56e" stroke-width="3"/>`+ln('M848 110V242','#f2f8f7',8)+t(862,124,'系統','start');
  if(S.p>.01)s+=ln('M570 176H842','#fff',3,`stroke-dasharray="10 16" stroke-dashoffset="${-f*(30+190*S.p)}"`);
  s+=t(862,176,`P ${(S.p*100).toFixed(0)}%`,'start','class="v"')+t(862,200,`Q 遅れ ${(S.q*100).toFixed(0)}%`,'start','class="v"');
  // 同期検定
  s+=`<circle cx="715" cy="76" r="46" fill="#0b1724" stroke="${INK}" stroke-width="3"/><path d="M715 30V42" stroke="#58c98a" stroke-width="5"/>`+(S.v>.9?`<path d="M715 84V44" stroke="${Math.abs(S.ph)<4?'#58c98a':'#ff7a5f'}" stroke-width="4" stroke-linecap="round" transform="rotate(${S.ph+(P.i===8&&k==='up'?0:0)} 715 76)"/>`:'')+t(715,142,'同期検定器');
  // 励磁
  const ex=S.fb>.5;s+=ln('M612 176V258',cu(lv),3)+`<circle cx="612" cy="268" r="11" fill="#08111c" stroke="${cu(lv)}" stroke-width="3"/><circle cx="612" cy="282" r="11" fill="none" stroke="${cu(lv)}" stroke-width="3"/>`+ln('M612 293V314',cu(lv),3)+`<rect x="574" y="314" width="76" height="46" rx="4" fill="#114b54" stroke="${INK}"/><path d="M590 326v22l20-11zM612 325v24" fill="${ex?'#ff7a5f':'#8fa3a5'}" stroke="${ex?'#ff7a5f':'#8fa3a5'}" stroke-width="3"/>`+t(656,330,'サイリスタ','start')+t(656,347,'励磁装置','start')+ln('M574 337H582M574 337H572V302'+(ex?'V276':'L560 280')+'M572 276V50H446',ex?'#ff7a5f':'#4f6f74',3)+t(656,284,`41 ${ex?'入':'切'}`,'start')+`<rect x="422" y="42" width="26" height="14" fill="#e79a68"/>`+t(414,54,'集電環','end','class="d"');
  // 初期励磁(所内直流電源)、主弁のロックとシール、同期の差
  const ie=S.ie>.5;s+=`<rect x="744" y="318" width="84" height="38" rx="4" fill="#114b54" stroke="${ie?'#ffc08f':INK}" stroke-width="${ie?3:1.5}"/>`+t(786,334,'初期励磁')+t(786,350,ie?'投入':'切','middle','class="d"')+ln('M744 354H650',ie?'#ffc08f':'#3b6a70',3,ie?`stroke-dasharray="8 6" stroke-dashoffset="${f*50}"`:'');
  s+=`<rect x="${197+10*(1-S.lk)}" y="412" width="14" height="8" fill="${S.lk>.5?'#ffc08f':'#8fa3a5'}"/><circle cx="166" cy="416" r="34" fill="none" stroke="${S.sl>.5?'#ffc08f':'#3b6a70'}" stroke-width="3" stroke-dasharray="5 4"/>`;
  if(S.v>.9&&!cb)s+=t(802,58,`電圧差 ${S.dv.toFixed(1)}%`,'start','class="v"')+t(802,80,`周波数差 ${S.df.toFixed(2)} Hz`,'start','class="v"');
  const busy=P.on&&P.t<SQ[k][1][P.i].d;for(const d of act){const b=BOX[d],o=still||!busy?.16:.06+.3*pulse;s+=`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="9" fill="#ff6a4a" fill-opacity="${o.toFixed(2)}" stroke="#ff8f78" stroke-width="4" stroke-opacity="${still||!busy?1:(.35+.65*pulse).toFixed(2)}"/>`}
  const ph=SQ[k][3][SQ[k][1][P.i].ph][0];s+=`<rect x="640" y="462" width="330" height="76" rx="8" fill="${busy?'#d1341b':'#114b54'}"/><text x="656" y="492" font-size="20" font-weight="700" style="fill:#fff">${ph}</text><text x="656" y="521" font-size="16" style="fill:#fff">${SQ[k][1][P.i].n}</text><text x="956" y="492" text-anchor="end" font-size="14" style="fill:#fff">${busy?'動作中':P.t>=SQ[k][1][P.i].d?'完了':'一時停止'}</text>`;
  return s}
const M=[['n','回転速度',1.1],['v','端子電圧',1.1],['p','有効電力',1],['q','無効電力(遅れ)',1],['g','ガイドベーン開度',1],['eq','ケーシング水圧',1]];
$('q-met').innerHTML=M.map(([i,n])=>`<div><span>${n}</span><b id="qv-${i}"></b><i><u id="qb-${i}"></u></i></div>`).join('');
let tr=null;function trend(){const steps=SQ[k][1],p=player(steps,SQ[k][2]),T=steps.reduce((a,s)=>a+s.d,0),c={n:[],v:[],p:[],g:[]};let t=0;steps.forEach((s,i)=>{for(let j=0;j<=12;j++){p.go(i,j/12);for(const q in c)c[q].push([t+s.d*j/12,p.S[q]*100])}t+=s.d});tr={c,T}}
function chart(){if(!$('q-tr').clientWidth)return;const L=SQ[k][1],B=SQ[k][3],at=i=>L.slice(0,i).reduce((a,s)=>a+s.d,0),x=at(P.i)+Math.min(P.t,L[P.i].d),b=B.map((_,i)=>at(L.findIndex(s=>s.ph===i))),e=[...b,tr.T],mid=b.map((v,i)=>(v+e[i+1])/2),c=L[P.i].ph;
  plot($('q-tr'),{x:[0,tr.T],y:[0,118],xt:mid,xf:v=>$('q-tr').clientWidth<560?mid.indexOf(v)+1:B[mid.indexOf(v)][0],yt:[0,50,100],xl:'段階(時間は圧縮しています)',yl:'定格に対する割合 [%]',h:innerWidth<901?150:Math.round(clamp(innerHeight*.2,150,200)),hover:false,fill:[{d:[[e[c],0],[e[c+1],0],[e[c+1],118],[e[c],118]],c:'--red'}],s:[...b.slice(1).map(v=>({d:[[v,0],[v,118]],c:'--line',n:'',w:1.5})),{d:tr.c.n,c:'--c1',n:''},{d:tr.c.v,c:'--c2',n:'',dash:1},{d:tr.c.g,c:'--c3',n:'',w:2},{d:tr.c.p,c:'--c4',n:'',w:3.5},{d:[[x,0],[x,118]],c:'--red',n:'',w:2.5}]})}
const DV=[['cw','冷却水ポンプ','運転','停止'],['oil','圧油ポンプ','運転','停止'],['hp','高圧油ポンプ','運転','停止'],['br','ブレーキ','作動','解除'],['by','バイパス弁','開','閉'],['va','主弁(入口弁)','全開','全閉'],['sl','主弁シール','密着','解除'],['lk','主弁ロック','ロック','解除'],['gl','ガイドベーンロック','ロック','解除'],['g','ガイドベーン','開','全閉'],['fb','界磁遮断器 41','入','切'],['ie','初期励磁','入','切'],['av','AVR','自動','除外'],['cb','遮断器 52','入','切']];
$('q-dev').innerHTML=DV.map(([i,n])=>`<div id="d-${i}"><i></i><span>${n}</span><em></em></div>`).join('');
function devs(S,x,busy){for(const[i,,a,b]of DV){const e=$('d-'+i),mv=busy&&x.to[i]!==undefined,v=S[i];e.className=mv?'mv':v>.5||i==='g'&&v>.01?'on':'';e.lastChild.textContent=i==='g'&&v>.01?(v*100).toFixed(0)+'%':v>.02&&v<.98?(v*100).toFixed(0)+'%':v>.5?a:b}}
let shown='';function draw(){const S=P.S,L=SQ[k][1],B=SQ[k][3],x=L[P.i],end=P.t>=x.d,busy=P.on&&!end,fin=end&&!P.on;
  if(seen!==k+P.i){seen=k+P.i;const h=$('q-plant').parentElement,b=x.dev.map(d=>BOX[d][0]+BOX[d][2]/2);if(b.length&&h.scrollWidth>h.clientWidth+4)h.scrollTo({left:b.reduce((p,q)=>p+q,0)/b.length/980*h.scrollWidth-h.clientWidth/2,behavior:still?'auto':'smooth'})}
  if(!SYS.on){if(SYS.flat)$('q-plant').innerHTML=plant(S)}else if(still)SYS.tick(0,S);for(const[i,,m]of M){$('qv-'+i).textContent=(S[i]*100).toFixed(0)+'%';$('qb-'+i).style.width=clamp(S[i]/m*100,0,100)+'%'}devs(S,x,busy);
  const nPh=i=>B[i].length-2,key=[k,P.i,busy,fin].join();
  [...$('q-ph').children].forEach((b,i)=>{const u=b.querySelector('u'),c=i<x.ph||fin&&P.i===L.length-1?1:i>x.ph?0:(x.k+clamp(P.t/x.d,0,1))/nPh(i);u.style.width=c*100+'%'});
  if(key!==shown){shown=key;const last=fin&&P.i===L.length-1;
    [...$('q-ph').children].forEach((b,i)=>{const d=i<x.ph||last,n=i===x.ph&&!last;b.className=d?'done':n?'now'+(P.on?' go':''):'';b.querySelector('small').textContent=d?'完了':n?`${x.k+1} / ${nPh(i)} 手順`:`${nPh(i)}手順`;if(n){const g=$('q-ph');if(g.scrollWidth>g.clientWidth)g.scrollTo({left:b.offsetLeft-g.offsetLeft-g.clientWidth/2+60,behavior:still?'auto':'smooth'})}});
    const p=B[x.ph],o=L.findIndex(s=>s.ph===x.ph);$('q-steps').innerHTML=`<h3>${p[0]}の手順</h3><p>${p[1]}</p>`+p.slice(2).map((s,i)=>{const d=i<x.k||i===x.k&&fin;return`<button data-i="${o+i}" class="${d?'done':i===x.k?'now'+(P.on?' go':''):''}">${s.n}<em>${d?'完了':i===x.k?(P.on?'動作中':'ここ'):''}</em></button>`}).join('');
    $('q-say').innerHTML=`<h3>${x.n}</h3><p>${x.x}</p><p class="note"><b>次へ進む条件</b>:${x.c}</p>`;$('q-play').textContent=P.on?'一時停止':last?'もう一度再生':'再生';$('q-prev').disabled=P.i===0;$('q-next').disabled=P.i===L.length-1}
  chart();window.__sqd?.()}
function setK(n){k=n;P=player(SQ[n][1],SQ[n][2]);P.go(0);trend();shown='';$('q-ph').innerHTML=SQ[n][3].map((p,i)=>`<button data-p="${i}"><span><b>${p[0]}</b><small></small></span><i><u></u></i></button>`).join('');$('q-sel').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===n))}
$('q-sel').innerHTML=Object.keys(SQ).map(n=>`<button data-k="${n}">${SQ[n][0]}</button>`).join('');
const jump=(i,on)=>{P.go(i,still&&!on?1:0);P.on=on;draw()};
$('q-sel').onclick=e=>{const n=e.target.dataset.k;if(n){setK(n);P.on=!still;draw()}};$('q-steps').onclick=e=>{const b=e.target.closest('button');if(b)jump(+b.dataset.i,!still)};$('q-ph').onclick=e=>{const b=e.target.closest('button');if(b)jump(SQ[k][1].findIndex(s=>s.ph===+b.dataset.p),!still)};
$('q-prev').onclick=()=>jump(P.i-1,!still);$('q-next').onclick=()=>jump(P.i+1,!still);
$('q-play').onclick=()=>{const l=SQ[k][1].length-1;if(P.on)P.on=false;else{if(P.i===l&&P.t>=SQ[k][1][l].d)P.go(0);P.on=true}draw()};
$('q-spd').onclick=()=>{spd=spd===1?2:spd===2?.5:1;$('q-spd').textContent='速さ '+spd+'倍'};
setK('up');
const vis=()=>cur==='sequence';
function loop(t){if(!vis()){last=0;return}requestAnimationFrame(loop);const dt=last?Math.min(.05,(t-last)/1000):0;last=t;const was=P.on;P.tick(dt*spd);if(!still){f+=dt;rot+=dt*P.S.n*200}else if(was)rot+=dt*P.S.n*60;if(SYS.on&&!still)SYS.tick(dt,P.S);if(was||!still)draw();
  const q=P.S,live=!still||P.on;SND.set(live?{flow:q.g*q.eq+(q.by>.05&&q.eq<.99?.25:0),hum:q.v*.8,speed:q.n,pump:(q.cw+q.oil)/2,hp:q.hp,brake:q.br>.5&&q.n>.01?1:0,oil:P.on&&q.va>.02&&q.va<.98?1:0}:{});const c=q.cb>.5,x=q.fb>.5;if(m0.i===k&&P.on){if(m0.c!==c)SND.hit('breaker');if(m0.x!==x)SND.hit('relay');if(m0.va<.99&&q.va>=.99||m0.va>.01&&q.va<=.01)SND.hit('valve')}m0={i:k,c,x,va:q.va}}
let first=true;onShow.sequence=()=>{if(first&&!still)P.on=true;first=false;draw();requestAnimationFrame(loop)};
addEventListener('resize',()=>{if(vis())draw()});
window.__q={get st(){return{k,i:P.i,t:P.t,on:P.on,x:SQ[k][1][P.i],B:SQ[k][3],L:SQ[k][1]}},film:(i,t)=>{P.go(i,t);P.on=t<1;draw()},S:()=>P.S,redraw:draw,setK,go:(i,t)=>{P.on=false;P.go(i,t);draw()},SQ}}
