// 計算のページ用の、手書きノートと電卓(日英で共通)。問題・計算ドリル・模擬試験で使う
{const L=(a,b)=>LANG==='en'?b:a,H=document.documentElement;
// ---- 関数電卓の計算。式を自分で読み取って計算する ----
// 優先順位: + − < × ÷ < 省略した掛け算 < 前の − < √ sin など < べき乗 < ²と%
const FN={sin:(x,k)=>Math.sin(x*k),cos:(x,k)=>Math.cos(x*k),tan:(x,k)=>Math.abs(Math.cos(x*k))<1e-15?NaN:Math.tan(x*k),asin:(x,k)=>Math.asin(x)/k,acos:(x,k)=>Math.acos(x)/k,atan:(x,k)=>Math.atan(x)/k,log:x=>Math.log10(x),ln:x=>Math.log(x),'√':x=>Math.sqrt(x),sqrt:x=>Math.sqrt(x)};
function calc(src,ans=0,deg=true){
 const s=src.replace(/[０-９．（）＋＊／＝]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/[−－]/g,'-').replace(/\*/g,'×').replace(/\//g,'÷').replace(/,/g,'').replace(/=\s*$/,''),
 T=[],re=/\s*(?:(\d+\.?\d*(?:E[+-]?\d+)?|\.\d+(?:E[+-]?\d+)?)|(asin|acos|atan|sin|cos|tan|log|ln|sqrt|√|Ans|π|pi|e)|([-+×÷^²%()]))/y;
 let p=0;while(p<s.length){if(!s.slice(p).trim())break;re.lastIndex=p;const m=re.exec(s);if(!m)throw 0;p=re.lastIndex;T.push(m[1]!=null?{n:+m[1]}:m[2]?{f:m[2]}:{o:m[3]})}
 let i=0;const k=deg?Math.PI/180:1,is=o=>T[i]?.o===o,start=()=>T[i]&&(T[i].n!=null||T[i].f||T[i].o==='(');
 const sum=()=>{let v=mul();for(;;){if(is('+')){i++;v+=mul()}else if(is('-')){i++;v-=mul()}else return v}},
 mul=()=>{let v=imp();for(;;){if(is('×')){i++;v*=imp()}else if(is('÷')){i++;const d=imp();if(d===0)throw 0;v/=d}else return v}},
 imp=()=>{let v=neg();while(start())v*=pow();return v},
 neg=()=>{if(is('-')){i++;return-neg()}if(is('+')){i++;return neg()}return pow()},
 pow=()=>{const b=post();if(is('^')){i++;const x=is('-')?(i++,-pow()):pow();return Math.pow(b,x)}return b},
 post=()=>{let v=atom();for(;;){if(is('²')){i++;v*=v}else if(is('%')){i++;v/=100}else return v}},
 atom=()=>{const t=T[i++];if(!t)throw 0;if(t.n!=null)return t.n;if(t.o==='('){const v=sum();if(is(')'))i++;else if(i<T.length)throw 0;return v}
  if(t.f==='π'||t.f==='pi')return Math.PI;if(t.f==='e')return Math.E;if(t.f==='Ans')return ans;
  if(t.f){const v=is('(')?atom():is('-')?(i++,-pow()):pow();return FN[t.f](v,k)}throw 0};
 const v=sum();if(i<T.length||!Number.isFinite(v))throw 0;return Math.abs(v)<1e-14&&/sin|cos|tan/.test(s)?0:v}
// 表示は有効10桁。とても大きい値と小さい値は 1.2E8 の形にする
const show=(v,n=10)=>{if(v===0)return'0';const a=Math.abs(v);if(a>=10**n||a<1e-4){const[m,e]=v.toExponential(n-1).split('e');return+m+'E'+ +e}return String(+v.toPrecision(n))};
const comma=t=>{const m=/^(-?)(\d+)(\.\d*)?$/.exec(t);return m?m[1]+m[2].replace(/\B(?=(\d{3})+$)/g,',')+(m[3]||''):t};
// ---- 試験用電卓。ふつうの電卓と同じで、押した順に計算する ----
const S={d:'0',acc:0,op:'',ent:true,fr:true,mem:0,er:false,tp:''};
const OP={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>b===0?NaN:a/b};
const put=v=>{if(!Number.isFinite(v)){S.er=true;S.d=L('エラー','Error')}else S.d=show(v,12)},val=()=>+S.d;
function simple(k){
 if(k==='AC'){Object.assign(S,{d:'0',acc:0,op:'',ent:true,fr:true,er:false,tp:''});return}
 if(S.er)return;
 if(/^\d+$|^\.$/.test(k)){if(S.fr){if(!S.op&&S.ent)S.tp='';S.d='0';S.fr=false}S.ent=true;if(k==='.'){if(!S.d.includes('.'))S.d+='.'}else for(const c of k){if(S.d.replace(/\D/g,'').length>=12)break;S.d=S.d==='0'?c:S.d==='-0'?'-'+c:S.d+c}return}
 if(k==='C'){S.d='0';S.fr=true;S.ent=!S.op;return}
 if(k==='BS'){if(!S.fr){S.d=S.d.slice(0,-1);if(!S.d||S.d==='-')S.d='0'}return}
 if(k==='±'){S.d=S.d[0]==='-'?S.d.slice(1):'-'+S.d;S.ent=true;return}
 if(k==='√'){const v=val();put(Math.sqrt(v));if(!S.op)S.tp='√'+comma(show(v));S.fr=S.ent=true;return}
 if(k==='MR'){S.d=show(S.mem,12);S.fr=S.ent=true;return}if(k==='MC'){S.mem=0;return}
 const eq=()=>{if(S.op){const a=S.acc,b=S.ent?val():a;S.tp=comma(show(a))+' '+S.op+' '+comma(show(b))+' =';put(OP[S.op](a,b));if(!S.er)hist(S.tp,S.d)}S.op='';S.fr=S.ent=true};
 if(k==='=')return eq();
 if(k==='M+'||k==='M−'){eq();if(!S.er)S.mem+=k==='M+'?val():-val();return}
 if(k==='%'){const b=val();if(S.op==='×'||S.op==='÷'){const a=S.acc,o=S.op;S.tp=comma(show(a))+' '+o+' '+comma(S.d)+' % =';put(o==='×'?a*b/100:b===0?NaN:a/b*100);if(!S.er)hist(S.tp,S.d);S.op=''}else put(b/100);S.fr=S.ent=true;return}
 if(OP[k]){if(S.op&&S.ent&&S.op){const v=OP[S.op](S.acc,val());put(v);if(S.er)return}S.acc=val();S.op=k;S.ent=false;S.fr=true;S.tp=comma(show(S.acc))+' '+k}}
// ---- 画面 ----
const cfg=store.get('syncgen-calc',{m:'f',deg:true}),HS=[];let ans=0,last=null,bad=false;
const svg=p=>`<svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const bar=document.createElement('span');bar.id='pd-b';bar.innerHTML=`<button type="button" id="pd-n" aria-pressed="false" aria-controls="nt">${svg('<path d="M4 16l1-4 8.500-8.500 3 3L8 15z M11.500 5.500l3 3"/>')}${L('ノート','Notes')}</button><button type="button" id="pd-c" aria-pressed="false" aria-controls="ca">${svg('<rect x="4" y="2.500" width="12" height="15" rx="1.500"/><path d="M7 6h6M7 10h.01M10 10h.01M13 10h.01M7 14h.01M10 14h.01M13 14h.01"/>')}${L('電卓','Calculator')}</button>`;
$('e-tab').querySelector('.shb')?.before(bar);if(!bar.isConnected)$('e-tab').append(bar);
const F='f',K1=[['sin(','sin'],['cos(','cos'],['tan(','tan'],['π','π'],['BS','⌫',L('1文字消す','Delete')],['asin(','sin⁻¹'],['acos(','cos⁻¹'],['atan(','tan⁻¹'],['e','e'],['AC','AC',L('すべて消す','Clear all')],['√(','√'],['²','x²'],['^','xʸ',L('べき乗','Power')],['log(','log'],['ln(','ln'],['7','7'],['8','8'],['9','9'],['(','('],[')',')'],['4','4'],['5','5'],['6','6'],['×','×'],['÷','÷'],['1','1'],['2','2'],['3','3'],['+','+'],['-','−'],['0','0'],['.','.'],['E','×10ⁿ',L('10の何乗','Times ten to the power')],['Ans','Ans',L('前の答え','Last answer')],['=','=']],
K2=[['MC','MC'],['MR','MR'],['M−','M−'],['M+','M+'],['√','√'],['%','%'],['±','±',L('符号を変える','Change sign')],['BS','⌫',L('1文字消す','Delete')],['7','7'],['8','8'],['9','9'],['÷','÷'],['4','4'],['5','5'],['6','6'],['×','×'],['1','1'],['2','2'],['3','3'],['−','−'],['0','0'],['00','00'],['.','.'],['+','+'],['AC','AC',L('すべて消す','Clear all')],['C','C',L('いまの数だけ消す','Clear entry')],['=','=']];
const keys=(a,c)=>`<div class="${c}">${a.map(([k,t,n])=>`<button type="button" data-k="${k}" ${n?`aria-label="${n}" title="${n}"`:''} class="${/^[\d.]+$/.test(k)?'dg':k==='='?'eq':k==='AC'||k==='BS'||k==='C'?'cl':''}">${t}</button>`).join('')}</div>`;
const root=document.createElement('div');root.id='pad';root.hidden=true;root.innerHTML=`<section class="pw" id="nt" role="region" aria-label="${L('手書きノート','Handwritten notes')}" hidden><div class="pw-h"><b>${L('ノート','Notes')}</b><span id="nt-g"><button type="button" data-g="-1" aria-label="${L('前の紙','Previous sheet')}">‹</button><i id="nt-i"></i><button type="button" data-g="1" aria-label="${L('次の紙','Next sheet')}">›</button></span><button type="button" class="pw-l" data-l aria-label="${L('大きさを変える','Change size')}" title="${L('大きさを変える','Change size')}">⤢</button><button type="button" class="pw-x" aria-label="${L('閉じる','Close')}">×</button></div>
<div class="nt-t" role="toolbar" aria-label="${L('書く道具','Tools')}">${[['pen',L('ペン','Pen')],['line',L('直線','Line')],['del',L('消しゴム','Eraser')],['mv',L('動かす','Move')]].map(([k,n])=>`<button type="button" data-t="${k}">${n}</button>`).join('')}<span class="nt-c">${[['#15232e',L('黒','Black')],['#c92d16',L('赤','Red')],['#1463b0',L('青','Blue')]].map(([c,n],i)=>`<button type="button" data-c="${i}" style="--k:${c}" aria-label="${n}" title="${n}"></button>`).join('')}</span><button type="button" data-a="un">${L('戻す','Undo')}</button><button type="button" data-a="re">${L('やり直す','Redo')}</button><button type="button" data-a="cl">${L('全部消す','Clear')}</button></div>
<div class="nt-p"><canvas id="nt-v" aria-label="${L('ここに書き込みます','Write here')}"></canvas></div><div class="pw-z" aria-hidden="true"></div></section>
<section class="pw" id="ca" role="region" aria-label="${L('電卓','Calculator')}" hidden><div class="pw-h"><b>${L('電卓','Calculator')}</b><button type="button" class="pw-x" aria-label="${L('閉じる','Close')}">×</button></div>
<div class="ca-m" role="group" aria-label="${L('電卓の種類','Calculator type')}"><button type="button" data-m="f">${L('関数電卓','Scientific')}</button><button type="button" data-m="s">${L('試験用','Exam type')}</button><button type="button" id="ca-d"></button></div>
<div class="ca-s"><input type="text" id="ca-e" inputmode="none" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${L('計算する式','Expression')}"><div id="ca-t"></div><output id="ca-o" aria-live="polite">0</output></div>
<button type="button" id="ca-i">${L('この値を答えの欄に入れる','Put this value in the answer box')}</button><p id="ca-q" role="status"></p><div id="ca-k"></div>
<details><summary>${L('計算の記録','History')}</summary><div id="ca-h"></div></details><p id="ca-w"></p></section>`;document.body.append(root);
const E=$('ca-e'),O=$('ca-o'),nt=$('nt'),ca=$('ca');
function hist(t,r){HS.unshift([t,r]);HS.length=Math.min(HS.length,20);$('ca-h').innerHTML=HS.map(([t,r],i)=>`<button type="button" data-i="${i}"><span>${t.replace(/</g,'&lt;')}</span><b>${comma(r)}</b></button>`).join('')}$('ca-h').innerHTML=`<p>${L('計算すると、ここに残ります。押すと値を呼び出せます。','Results appear here. Press one to reuse its value.')}</p>`;
function paint(){const f=cfg.m===F;ca.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===cfg.m));$('ca-d').hidden=!f;$('ca-d').textContent=cfg.deg?L('角度: 度','Angle: deg'):L('角度: rad','Angle: rad');E.hidden=!f;$('ca-t').hidden=f;
 if(f)live();else{$('ca-t').textContent=(S.mem?'M  ':'')+S.tp;O.textContent=S.er?S.d:comma(S.d);O.classList.toggle('er',S.er);O.classList.remove('dim')}}
// 打っている途中でも、式が成り立っていれば答えを薄く出す
function live(){O.classList.remove('er');if(bad){O.textContent=L('式を確かめてください','Check the expression');O.classList.add('er');return}let v=null;try{v=E.value.trim()?calc(E.value,ans,cfg.deg):null}catch{}O.textContent=v==null?(E.value.trim()?'…':'0'):comma(show(v));O.classList.toggle('dim',E.value.trim()!==''&&!E.done)}
function mode(m){cfg.m=m;store.set('syncgen-calc',cfg);$('ca-k').innerHTML=m===F?keys(K1,'k5'):keys(K2,'k4');$('ca-w').innerHTML=m===F?L('電験の試験では、関数電卓は使えません(<a href="https://www.shiken.or.jp/chief/second/overview/" target="_blank" rel="noopener">電気技術者試験センター、第二種の案内</a>)。本番の練習には「試験用」を選んでください。1÷2π は 1÷(2π) として計算します。','Scientific calculators are not allowed in the Denken exam (<a href="https://www.shiken.or.jp/chief/second/overview/" target="_blank" rel="noopener">ECEE, Class 2 guide, Japanese</a>). Use “Exam type” to practice. 1÷2π is read as 1÷(2π).'):L('四則計算と√が中心の、ふつうの電卓です。押した順に計算します(2 + 3 × 4 = は 20)。途中の値は M+ でためて、MR で呼び出します。','A basic calculator with four operations and √. It works in the order you press (2 + 3 × 4 = gives 20). Store values with M+ and recall them with MR.');paint()}
const ins=t=>{let a=E.selectionStart??E.value.length,b=E.selectionEnd??a;if(E.done){E.done=false;const keep=/^[-+×÷^²%]/.test(t);E.value=keep?'Ans':'';a=b=E.value.length}E.value=E.value.slice(0,a)+t+E.value.slice(b);E.focus({preventScroll:true});E.setSelectionRange(a+t.length,a+t.length)};
function key(k){$('ca-q').textContent='';if(cfg.m!==F){simple(k);paint();return}
 const was=bad;bad=false;if(k==='AC'){E.value='';E.done=false;E.focus({preventScroll:true})}
 else if(k==='BS'){E.done=false;let a=E.selectionStart,b=E.selectionEnd;if(a===b){const m=/(a?(?:sin|cos|tan)\(|(?:log|ln|√)\(|Ans|.)$/.exec(E.value.slice(0,a));a-=m?m[0].length:0}E.value=E.value.slice(0,a)+E.value.slice(b);E.focus({preventScroll:true});E.setSelectionRange(a,a)}
 else if(k==='='){if(!E.value.trim())return;try{const v=calc(E.value,ans,cfg.deg);if(!E.done||was)hist(E.value,show(v));ans=v;E.done=true;O.textContent=comma(show(v));O.classList.remove('dim','er');last=show(v);return}catch{bad=true}}
 else ins(k);live()}
const result=()=>{if(cfg.m!==F)return S.er?null:S.d;if(!E.value.trim())return null;try{return show(calc(E.value,E.done?prev():ans,cfg.deg))}catch{return null}};
// 「=」のあとは Ans が変わるので、確定した値を使う
const prev=()=>ans,final=()=>cfg.m===F&&E.done?last:result();
$('ca-k').onclick=e=>{const b=e.target.closest('[data-k]');if(b)key(b.dataset.k)};$('ca-k').onpointerdown=e=>{if(e.pointerType==='mouse')e.preventDefault()};
ca.querySelector('.ca-m').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m)mode(b.dataset.m);else{cfg.deg=!cfg.deg;E.done=false;store.set('syncgen-calc',cfg);paint()}};
E.addEventListener('input',()=>{E.done=bad=false;const a=E.selectionStart,v=E.value.replace(/\*/g,'×').replace(/\//g,'÷');if(v!==E.value){E.value=v;E.setSelectionRange(a,a)}live()});
$('ca-h').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const r=HS[+b.dataset.i][1];if(cfg.m===F){ins(r);live()}else{Object.assign(S,{d:r,fr:true,ent:true,er:false});paint()}};
// 答えの欄: 最後に選んだ欄、なければ空いている最初の欄
let box=null;document.addEventListener('focusin',e=>{if(e.target.matches?.('.num input'))box=e.target});
const seen=e=>e?.isConnected&&e.offsetParent;
$('ca-i').onclick=()=>{const v=final(),q=$('ca-q'),a=[...document.querySelectorAll('#p-exam .num input')].filter(seen),t=seen(box)?box:a.find(e=>!e.value)||a[0];if(v==null){q.textContent=L('先に計算してください。','Calculate something first.');return}if(!t){q.textContent=L('この問題には、数値を入れる欄がありません。','This question has no number box.');return}t.value=v.replace('E','e');t.dispatchEvent(new Event('input',{bubbles:true}));t.dispatchEvent(new Event('change',{bubbles:true}));box=null;const n=t.closest('label')?.firstChild?.textContent.trim()||'';q.textContent=L(`「${n}」に ${comma(v)} を入れました。`,`Entered ${comma(v)} in “${n}”.`)};
ca.addEventListener('keydown',e=>{if(e.key==='Escape'){open(ca,false);e.stopPropagation();return}e.stopPropagation();if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest('a,summary'))return;
 if(e.key==='Enter'||e.key==='='){if(e.key==='Enter'&&e.target!==E&&e.target!==ca&&!e.target.dataset.k)return;e.preventDefault();key('=');return}
 if(cfg.m===F){if(e.target===E&&E.done&&e.key.length===1){e.preventDefault();key({'*':'×','/':'÷'}[e.key]||e.key)}else if(e.target===E&&E.done&&e.key==='Backspace')E.done=false;else if(e.target!==E&&/^[\d.+\-*/()^%]$/.test(e.key)){e.preventDefault();key({'*':'×','/':'÷'}[e.key]||e.key)}return}
 const k=/^[\d.%+]$/.test(e.key)?e.key:{'-':'−','*':'×','/':'÷',Backspace:'BS',Delete:'C',c:'AC'}[e.key];if(k){e.preventDefault();key(k)}});
ca.tabIndex=nt.tabIndex=-1;
// ---- ノート。線を点の並びで持つので、あとから1本ずつ消せる ----
const CL=['#15232e','#c92d16','#1463b0'],V=$('nt-v'),X=V.getContext('2d'),MAX=10;
let D=store.get('syncgen-note',null);if(!D||!Array.isArray(D.s)||!D.s.length)D={s:[[]],i:0};D.i=clamp(D.i|0,0,D.s.length-1);
let tool='pen',col=0,un=[],re=[],ox=0,oy=0,cu=null,dpr=1,pen=false,arm=0;const pts=new Map();
const page=()=>D.s[D.i];let sv=0;const keep=()=>{clearTimeout(sv);sv=setTimeout(()=>{store.set('syncgen-note',D);const ok=JSON.stringify(store.get('syncgen-note',0))?.length===JSON.stringify(D).length;nt.classList.toggle('full',!ok);nt.dataset.w=L('保存できません。閉じると消えます','Not saved. Lost when you close')},400)};
function fit(){const r=V.parentElement.getBoundingClientRect();if(!r.width)return;dpr=Math.min(3,devicePixelRatio||1);const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(V.width!==w||V.height!==h){V.width=w;V.height=h}render()}
function stroke(s){const p=s.p;X.strokeStyle=X.fillStyle=CL[s.c]||CL[0];X.lineWidth=2.2;X.beginPath();if(p.length<4){X.arc(p[0],p[1],1.6,0,7);X.fill();return}X.moveTo(p[0],p[1]);if(p.length===4)X.lineTo(p[2],p[3]);else{for(let i=2;i<p.length-2;i+=2)X.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2);X.lineTo(p.at(-2),p.at(-1))}X.stroke()}
let rq=0;const render=()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;const w=V.width/dpr,h=V.height/dpr;X.setTransform(dpr,0,0,dpr,0,0);X.fillStyle='#fbfbf6';X.fillRect(0,0,w,h);X.strokeStyle='#dbe4e6';X.lineWidth=1;X.beginPath();for(let x=-ox%24;x<w;x+=24){X.moveTo(Math.round(x)+.5,0);X.lineTo(Math.round(x)+.5,h)}for(let y=-oy%24;y<h;y+=24){X.moveTo(0,Math.round(y)+.5);X.lineTo(w,Math.round(y)+.5)}X.stroke();
 if(!page().length&&!cu){X.fillStyle='#7d8f97';X.font='14px sans-serif';X.fillText(L('マウス、ペン、指で書き込めます','Write with a mouse, pen or finger'),16,30)}
 X.translate(-ox,-oy);X.lineCap=X.lineJoin='round';page().forEach(stroke);if(cu)stroke(cu)})};
function ui(){nt.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tool));nt.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c===col));nt.querySelector('[data-a=un]').disabled=!un.length;nt.querySelector('[data-a=re]').disabled=!re.length;const c=nt.querySelector('[data-a=cl]');c.disabled=!page().length;c.textContent=arm?L('もう一度押すと消えます','Press again to clear'):L('全部消す','Clear');$('nt-i').textContent=L(`${D.i+1}枚目 / ${D.s.length}枚`,`Sheet ${D.i+1} of ${D.s.length}`);nt.querySelector('[data-g="-1"]').disabled=!D.i;const nx=nt.querySelector('[data-g="1"]'),end=D.i===D.s.length-1;nx.textContent=end?'＋':'›';nx.setAttribute('aria-label',end?L('新しい紙','New sheet'):L('次の紙','Next sheet'));nx.title=nx.getAttribute('aria-label');nx.disabled=end&&D.s.length>=MAX;V.dataset.t=tool}
const chg=()=>{un.push(page().slice());if(un.length>60)un.shift();re=[];arm=0},set=a=>{D.s[D.i]=a;ui();render();keep()};
const at=e=>{const r=V.getBoundingClientRect();return[Math.round((e.clientX-r.left+ox)*10)/10,Math.round((e.clientY-r.top+oy)*10)/10]};
const sd=(x,y,a,b,c,d)=>{const l=(c-a)**2+(d-b)**2,t=l?clamp(((x-a)*(c-a)+(y-b)*(d-b))/l,0,1):0;return Math.hypot(x-a-t*(c-a),y-b-t*(d-b))};
const hit=(s,x,y)=>{const p=s.p;if(p.length<4)return Math.hypot(p[0]-x,p[1]-y)<9;for(let i=0;i<p.length-2;i+=2)if(sd(x,y,p[i],p[i+1],p[i+2],p[i+3])<8)return true;return false};
let er=null,pan=null;const wipe=(x,y)=>{const a=page().filter(s=>!hit(s,x,y));if(a.length!==page().length){if(!er.did){chg();er.did=true}set(a)}};
const pn=()=>{const a=[...pts.values()];return a.length>1?[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2]:a[0]},shift=(dx,dy)=>{ox=clamp(ox-dx,0,3000);oy=clamp(oy-dy,0,6000);render()};
V.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===2)return;e.preventDefault();nt.focus({preventScroll:true});try{V.setPointerCapture(e.pointerId)}catch{}if(e.pointerType==='pen')pen=true;pts.set(e.pointerId,[e.clientX,e.clientY]);
 if(pts.size>1||tool==='mv'||e.button===1||pen&&e.pointerType==='touch'){cu=null;er=null;pan=pn();render();return}
 const p=at(e);if(tool==='del'||e.buttons&32){er={did:false};wipe(...p)}else{cu={c:col,p:[...p]};render()}});
V.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pan){const n=pn();shift(n[0]-pan[0],n[1]-pan[1]);pan=n;return}
 for(const v of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const p=at(v);if(er){wipe(...p);continue}if(!cu)continue;if(tool==='line'){let[x,y]=p;const[a,b]=cu.p;if(e.shiftKey){const r=Math.hypot(x-a,y-b),t=Math.round(Math.atan2(y-b,x-a)/(Math.PI/12))*Math.PI/12;x=Math.round((a+r*Math.cos(t))*10)/10;y=Math.round((b+r*Math.sin(t))*10)/10}cu.p=[a,b,x,y]}else if(Math.hypot(p[0]-cu.p.at(-2),p[1]-cu.p.at(-1))>1.4)cu.p.push(...p)}if(cu)render()});
const up=e=>{if(!pts.delete(e.pointerId))return;if(pan){pan=pts.size?pn():null;return}er=null;if(cu){const s=cu;cu=null;if(e.type==='pointercancel'){render();return}chg();set([...page(),s])}};
V.addEventListener('pointerup',up);V.addEventListener('pointercancel',up);V.addEventListener('wheel',e=>{e.preventDefault();shift(e.shiftKey?-e.deltaY:-e.deltaX,e.shiftKey?0:-e.deltaY)},{passive:false});
const undo=()=>{if(un.length){re.push(page());set(un.pop())}},redo=()=>{if(re.length){un.push(page());set(re.pop())}};
nt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.t)tool=d.t;else if(d.c){col=+d.c;if(tool!=='line')tool='pen'}else if(d.a==='un')undo();else if(d.a==='re')redo();
 else if(d.a==='cl'){if(arm){clearTimeout(arm);chg();ox=oy=0;set([])}else{arm=setTimeout(()=>{arm=0;ui()},4000)}}
 else if(d.g){const n=D.i+ +d.g;if(n<0||n>=MAX)return;if(n>=D.s.length)D.s.push([]);D.i=n;un=[];re=[];ox=oy=0;keep();render()}else if('l'in d){nt.classList.toggle('big');fit()}else return;ui()});
nt.addEventListener('keydown',e=>{if(e.key==='Escape'){open(nt,false);e.stopPropagation()}else if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)){e.preventDefault();e.stopPropagation();/y/i.test(e.key)||e.shiftKey?redo():undo()}else if(/^\d$/.test(e.key))e.stopPropagation()});
new ResizeObserver(fit).observe(V.parentElement);
// ---- 開く、閉じる、動かす ----
const sp=()=>innerWidth<=900,POS={};
function place(w){if(sp()){w.style.cssText='';return}const r=w.getBoundingClientRect(),p=POS[w.id]||(w===nt?[16,innerHeight-r.height-16]:[innerWidth-r.width-16,innerHeight-r.height-16]);const x=clamp(p[0],0,Math.max(0,innerWidth-r.width)),y=clamp(p[1],0,Math.max(0,innerHeight-r.height));w.style.left=x+'px';w.style.top=y+'px'}
function open(w,on){w.hidden=!on;$(w===nt?'pd-n':'pd-c').setAttribute('aria-pressed',on);if(on){if(sp()){const o=w===nt?ca:nt;if(!o.hidden)open(o,false)}place(w);if(w===nt){fit();ui()}else if(!sp()||cfg.m!==F)(cfg.m===F?E:ca).focus({preventScroll:true})}else if(w.contains(document.activeElement))$(w===nt?'pd-n':'pd-c').focus({preventScroll:true});H.classList.toggle('pdo',!nt.hidden||!ca.hidden);
 // スマホでは画面の下半分に出るので、問題を上の半分へ寄せる
 if(on&&sp())requestAnimationFrame(()=>[...document.querySelectorAll('#p-exam .q')].find(seen)?.scrollIntoView({block:'start'}))}
$('pd-n').onclick=()=>open(nt,nt.hidden);$('pd-c').onclick=()=>open(ca,ca.hidden);root.querySelectorAll('.pw-x').forEach(b=>b.onclick=()=>open(b.closest('.pw'),false));
let zi=1;root.addEventListener('pointerdown',e=>{const w=e.target.closest('.pw');if(!w)return;w.style.zIndex=++zi;const h=e.target.closest('.pw-h'),z=e.target.closest('.pw-z');if(sp()||!(h||z)||e.target.closest('button'))return;e.preventDefault();const r=w.getBoundingClientRect(),a=[e.clientX,e.clientY];
 const mv=v=>{const dx=v.clientX-a[0],dy=v.clientY-a[1];if(h){POS[w.id]=[r.left+dx,r.top+dy];place(w)}else{w.classList.remove('big');w.style.width=clamp(r.width+dx,340,innerWidth-r.left)+'px';w.style.height=clamp(r.height+dy,240,innerHeight-r.top)+'px'}},end=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',end);removeEventListener('pointercancel',end)};addEventListener('pointermove',mv);addEventListener('pointerup',end);addEventListener('pointercancel',end)});
new ResizeObserver(()=>{if(!ca.hidden&&!sp())place(ca)}).observe(ca);
addEventListener('resize',()=>{for(const w of[nt,ca])if(!w.hidden)place(w)});
const see=()=>{const on=cur==='exam'&&location.hash!=='#review';root.hidden=bar.hidden=!on;H.classList.toggle('pdo',on&&(!nt.hidden||!ca.hidden));if(on&&!nt.hidden)fit()};
addEventListener('hashchange',see);mode(cfg.m==='s'?'s':F);ui();see();
window.__pad={calc,simple,S,show,D:()=>D,open,key}}
