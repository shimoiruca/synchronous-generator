// 学習コース(日英で共通)。4つの道すじを順に案内し、見た印を付ける。進行中は、画面上の帯に「次へ」を出す
{const L=(a,b)=>LANG==='en'?b:a,H=document.documentElement;
const S={model:['3Dモデル','3D model','発電所の全体と、水が電気に変わるまでの道すじをつかむ','See the whole plant and how water becomes electricity'],
'cv-top':['水路と土木設備','Waterway','ダムから水車まで、水が通る設備を順に見る','Follow the water from the dam to the turbine'],
runner:['ランナの形','Runner shape','落差によって、水車の形が変わる理由を知る','Why the runner shape changes with head'],
gate:['ガイドベーン','Guide vanes','水の量を調整するしくみを動かす','Operate the mechanism that controls the flow'],
stator:['固定子','Stator','電気が生まれる側の部品を分解する','Take apart the side where electricity is made'],
rotor:['回転子','Rotor','磁石になって回る側の部品を分解する','Take apart the rotating magnet'],
'bl-top':['励磁の電流の流れ','Excitation current','回転子を磁石にする電流が、どこを通るかを追う','Trace the current that magnetizes the rotor'],
't-principle':['原理と構造','Principle','回転速度、極数、周波数の関係を確かめる','Speed, poles and frequency'],
'av-top':['AVRと調速機','AVR and governor','電圧と回転速度を、自動で保つしくみを見る','How voltage and speed are held automatically'],
'y-top':['同期投入','Synchronizing','発電機を系統につなぐ操作を体験する','Connect the generator to the grid yourself'],
sequence:['運転シーケンス','Operating sequence','起動から停止まで、機器が動く順番を見る','The order of events from start to stop'],
fault:['事故の流れ','Fault sequence','事故のとき、何がどの順で機械を守るかを見る','What protects the machine, and in what order'],
't-reaction':['電機子反作用','Armature reaction','進みと遅れで、作用が変わることを確かめる','How lead and lag change the effect'],
'rx-top':['電機子反作用(3D)','Armature reaction in 3D','磁束の向きを、3Dで目で見て覚える','See the flux directions in 3D'],
't-circuit':['等価回路','Equivalent circuit','ベクトル図から、誘導起電力を求める','Find the EMF from the vector diagram'],
't-curve':['短絡比と%Z','Short-circuit ratio','飽和曲線と短絡曲線から、短絡比を読む','Read the ratio from the two curves'],
't-external':['外部特性','External characteristic','電圧変動率の意味をつかむ','What voltage regulation means'],
't-power':['出力と負荷角','Output and load angle','出力の式と、限界の角度を確かめる','The output formula and its limit'],
'lx-top':['負荷角(3D)','Load angle in 3D','負荷角を、回転子の位置のずれとして見る','See the load angle as a rotor displacement'],
't-vcurve':['V曲線','V-curve','励磁を変えたときの電流と力率を読む','Current and power factor as excitation changes'],
't-parallel':['並行運転','Parallel operation','負荷分担と横流を計算する','Load sharing and circulating current'],
'gl-top':['速度調定率','Speed regulation','周波数と出力の直線の関係を動かして確かめる','The straight line between frequency and output'],
'hs-top':['発電方式と落差','Types of plants','有効落差から出力を求める','Find output from net head'],
'fl-top':['流況曲線と発電電力量','Flow duration and energy','川の水量から、1年の電力量を求める','Annual energy from river flow'],
'pt-top':['揚水発電','Pumped storage','揚水の入力と総合効率を計算する','Pumping input and overall efficiency'],
'pw-top':['ペルトン水車','Pelton turbine','衝動水車のしくみと、デフレクタの働きを見る','How an impulse turbine and its deflector work'],
drill:['計算ドリル','Calculation drills','数値を変えて、計算の手順を身につける','Practice the steps with new numbers'],
exam:['同期機の問題','Exam questions','分野ごとに解いて、弱い所を見つける','Solve by topic and find weak points'],
mock:['模擬試験','Mock exam','時間を計って解き、間違えた所を図で確かめる','Solve against the clock and review'],
'sx-top':['突発短絡(3D)','Sudden short circuit','3つのリアクタンスが、順に現れる理由を見る','Why three reactances appear in turn'],
't-stable':['安定度','Stability','等面積法で、限界の角度を求める','The equal-area criterion'],
'dy-top':['動的モデル','Dynamic model','慣性、AVR、PSSが、揺れをどう変えるかを試す','How inertia, AVR and PSS change swings'],
'xl-top':['励磁の制限器','Excitation limiters','可能出力曲線の中で、制限器の位置を見る','Limiters on the capability curve'],
'wv-top':['制御角と波形','Firing angle','サイリスタの制御角と、界磁電圧の関係を見る','Thyristor firing angle and field voltage'],
't-other':['現象と保守','Phenomena','自己励磁、進相運転、乱調を整理する','Self-excitation, leading operation and hunting'],
'fc-top':['系統の周波数','Grid frequency','周波数を保つ、時間ごとの分担を見る','Who holds the frequency, and when'],
'wh-top':['水撃作用','Water hammer','閉鎖時間と圧力の関係を試す','Closing time and pressure'],
'iz-top':['はずみ車効果','Flywheel effect','慣性から、速度の上昇を求める','Speed rise from inertia'],
'ng-top':['中性点接地','Neutral grounding','接地の方式と、地絡電流の違いを見る','Grounding methods and fault current'],
'mc-top':['主回路と保護','Main circuit','保護継電器が受け持つ範囲を見る','Zones covered by each relay'],
'sa-top':['作業の安全','Working safely','停電作業と、水を抜く作業の手順を確かめる','Steps for work on isolated and drained equipment'],
'ck-top':['巡視と点検','Patrol and inspection','日常と定期で見る所を確かめる','What to check daily and periodically'],
'al-top':['警報の対応','Responding to alarms','警報が出たとき、最初にすることを練習する','Practice the first action for an alarm'],
oilunit:['圧油装置','Oil pressure unit','油圧を保つしくみと、異常のしるしを知る','How oil pressure is held, and signs of trouble'],
'bg-top':['軸受と主軸まわり','Bearings and shaft','軸受、封水、ブレーキの場所と役目を見る','Bearings, shaft seal and brakes'],
'vb-top':['振動の切り分け','Vibration diagnosis','周波数から、原因を絞り込む','Narrow down causes from frequency'],
'ol-top':['潤滑油の管理','Lubricating oil','油の汚れと劣化を、分析の値から読む','Read contamination and aging from oil analysis'],
'gd-top':['ガイドベーンのすき間','Guide vane clearances','すき間の測り方と、調整の順番を見る','How to measure and adjust clearances'],
'cz-top':['キャビテーション','Cavitation','傷の進み方、見つけ方、直し方を見る','Growth, detection and repair of damage'],
'di-top':['絶縁の診断','Insulation diagnosis','絶縁抵抗とtanδの値を読む','Read insulation resistance and tan δ'],
'kd-top':['起動前の点検','Pre-start checks','長く止めたあと、起動前に確かめる所を知る','What to check after a long stop'],
'lr-top':['試運転の試験','Commissioning tests','負荷遮断試験の見方を知る','How to read a load rejection test'],
numbers:['制御器具番号','Device numbers','番号を、役目と組にして覚える','Learn numbers with their roles']};
const C=[{k:'a',n:L('初めて学ぶ','First steps'),t:L('数式をほとんど使わず、発電所の全体をつかみます。','Grasp the whole plant with almost no formulas.'),s:['model','cv-top','runner','gate','stator','rotor','bl-top','t-principle','av-top','y-top','sequence','fault']},
{k:'b',n:L('電験三種','Class 3 exam'),t:L('「機械」の同期機と、「電力」の水力発電をまとめて学びます。','Synchronous machines and hydropower for the Class 3 exam.'),s:['t-principle','t-reaction','rx-top','t-circuit','t-curve','t-external','t-power','lx-top','t-vcurve','t-parallel','gl-top','hs-top','runner','pw-top','fl-top','pt-top','drill','exam','mock']},
{k:'c',n:L('電験二種','Class 2 exam'),t:L('安定度、突発短絡、励磁制御など、二次試験の計算と論説に備えます。','Stability, short circuits and excitation control for the secondary exam.'),s:['t-power','lx-top','sx-top','t-stable','iz-top','dy-top','wv-top','xl-top','t-other','gl-top','fc-top','wh-top','ng-top','mc-top','drill','exam','mock']},
{k:'d',n:L('現場の保守','Maintenance'),t:L('安全から始めて、点検、診断、起動前の確認まで進みます。','From safety to inspection, diagnosis and pre-start checks.'),s:['sa-top','ck-top','al-top','oilunit','bg-top','ol-top','vb-top','gd-top','cz-top','di-top','kd-top','lr-top','sequence','fault','numbers']}];
const D=store.get('syncgen-course',{c:'',i:0,d:{}});if(!C.some(c=>c.k===D.c))D.c='';const save=()=>store.set('syncgen-course',D),now=()=>C.find(c=>c.k===D.c),nm=h=>S[h][LANG==='en'?1:0],ds=h=>S[h][LANG==='en'?3:2],cnt=c=>c.s.filter(h=>D.d[h]).length;
document.querySelector('main').insertAdjacentHTML('beforeend',`<section class="page" id="p-course" hidden><div class="band deep"><div class="in"><h1>${L('学習コース','Learning courses')}</h1><p>${L('目的に合う道すじを選ぶと、見る順番を案内します。途中でやめても、続きから始められます。','Choose a path and the site guides you in order. You can stop and continue later.')}</p></div></div><div class="band"><div class="in"><div id="cs-m" class="mk-m"></div><div id="cs-l"></div><p class="note">${L('印は、いま使っているブラウザの中にだけ残ります。','Marks are kept only in this browser.')} <button type="button" id="cs-r">${L('見た印をすべて消す','Clear all marks')}</button></p></div></div></section>`);
pages.push('course');let sel=D.c||'a',last=store.get('syncgen-last','');addEventListener('hashchange',()=>{if(!['home','voice','course'].includes(cur))last=cur});
function page(){$('cs-m').innerHTML=C.map(c=>{const n=cnt(c);return`<button type="button" data-c="${c.k}" aria-pressed="${c.k===sel}"><b>${c.n}</b><span>${n}/${c.s.length}</span><small>${c.t}</small><i class="cs-g"><i style="width:${n/c.s.length*100}%"></i></i></button>`}).join('');
 const c=C.find(c=>c.k===sel),f=c.s.findIndex(h=>!D.d[h]);$('cs-l').innerHTML=`<div class="cs-h"><h2>${c.n}</h2><button type="button" class="main" data-g="${f<0?0:f}">${f<0?L('最初からもう一度','Start again'):f?L(`${f+1}番目から続ける`,`Continue from ${f+1}`):L('このコースを始める','Start this course')}</button></div><ol class="cs-o">${c.s.map((h,i)=>`<li class="${D.d[h]?'ok':''}"><button type="button" data-g="${i}"><em>${D.d[h]?'✓':i+1}</em><span><b>${nm(h)}</b><small>${ds(h)}</small></span></button></li>`).join('')}</ol>`}
$('cs-m').onclick=e=>{const b=e.target.closest('[data-c]');if(b){sel=b.dataset.c;page()}};$('cs-l').onclick=e=>{const b=e.target.closest('[data-g]');if(b){D.c=sel;go(+b.dataset.g)}};
let arm=0;$('cs-r').onclick=e=>{if(!arm){arm=setTimeout(()=>{arm=0;e.target.textContent=L('見た印をすべて消す','Clear all marks')},5000);e.target.textContent=L('もう一度押すと消します','Press again to clear');return}clearTimeout(arm);arm=0;e.target.textContent=L('見た印をすべて消す','Clear all marks');D.d={};D.i=0;save();page();bar()};
onShow.course=()=>{if(last)store.set('syncgen-last',last);page()};
// 進行中の帯
const B=document.createElement('div');B.id='crs';B.hidden=true;document.querySelector('header.top').append(B);
function go(i){const c=now();if(!c)return;D.i=clamp(i,0,c.s.length-1);save();const h='#'+c.s[D.i];if(location.hash===h)route();else location.hash=h;bar()}
function bar(){const c=now();B.hidden=!c||cur==='home'||cur==='course'||cur==='';if(!c)return;const h=c.s[D.i],on=location.hash.slice(1).split('~')[0]===h,e=D.i===c.s.length-1;B.innerHTML=`<a href="#course">${c.n}</a><b>${D.i+1}/${c.s.length}</b><span>${nm(h)}<small>${ds(h)}</small></span>${on?'':`<button type="button" data-b="r">${L('ここへ戻る','Back to this step')}</button>`}<button type="button" data-b="p" ${D.i?'':'disabled'}>${L('前へ','Back')}</button><button type="button" data-b="n" class="main">${e?L('見た(終わり)','Done'):L('見た、次へ','Done, next')}</button><button type="button" data-b="x" aria-label="${L('コースの案内を閉じる','Close the course guide')}">×</button>`}
B.onclick=e=>{const b=e.target.closest('button')?.dataset.b,c=now();if(!b||!c)return;if(b==='r')go(D.i);else if(b==='p')go(D.i-1);else if(b==='n'){D.d[c.s[D.i]]=1;if(D.i<c.s.length-1)go(D.i+1);else{D.c='';D.i=0;sel=c.k;save();location.hash='course'}}else{D.c='';save();bar()}};
addEventListener('hashchange',()=>setTimeout(bar));
// ホームと、上のメニューからの入口
const hb=document.querySelector('#p-home .hm-b');if(hb)hb.insertAdjacentHTML('afterbegin',`<a class="btn" href="#course">${L('学習コースを選ぶ','Choose a course')}</a>`);
const hl=$('hm-last');if(hl)hl.insertAdjacentHTML('beforebegin','<p id="hm-crs" hidden></p>');const oh=onShow.home;onShow.home=()=>{oh?.();const c=now(),p=$('hm-crs');if(!p)return;p.hidden=!c;if(c){p.innerHTML=`<span>${L('コースの続き','Continue the course')}</span> <a href="#${c.s[D.i]}">${c.n} ${D.i+1}/${c.s.length} ${nm(c.s[D.i])}</a>`}};
const mn=[...document.querySelectorAll('header.top .nv-m')].at(-1);if(mn){mn.insertAdjacentHTML('afterbegin',`<a href="#course">${L('学習コース','Learning courses')}<small>${L('目的別の道すじ','Paths by goal')}</small></a>`);mn.querySelector('[href="#exam"]')?.insertAdjacentHTML('afterend',`<a href="#mock">${L('模擬試験','Mock exam')}<small>${L('時間を計って解く','Against the clock')}</small></a>`)}
if(cur==='home')onShow.home();bar();if(location.hash==='#course')route();window.__crs={C,S,D,go,bar}}
