// 分解図の共通部品(固定子・回転子・励磁装置のページ)。部品ごとに外れる向きを持ち、分解の順に少しずつ動かす
// models: [{n:名前, u:[使う視点], p:[{n,t:説明,e:[x,y,z]外れる向き or 関数(g,u), a:()=>[x,y,z]名札の位置, c:[材質名], s:狭い画面で隠す}]}]
function EX(id,page,VW,M,build){const $$=s=>$(id+'-'+s);M.forEach(m=>m.p.forEach(p=>{p.e=p.e||[0,0,0];p.o=[0,0,0]}));const V0=VW.map(v=>[v[1][1],v[2]]);
// 分解した分だけ、引いて全体を写す
const fit=(t,go=true)=>{M.forEach(m=>m.u.forEach((v,j)=>{const z=j?m.z2||[1,0]:m.z||[1.4,0],w=m===M[mi]?t:0;VW[v][1][1]=V0[v][0]+z[1]*w;VW[v][2]=V0[v][1]*(1+(z[0]-1)*w)}));if(go&&k)k.aim()};let k=null,mi=0,sel=-1,T=0,goalT=0,play=false,solo=false,quiz=null,score=[0,0],P=M[0].p,C=null,tm=0;
const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},loc=(i,n,T)=>ease(T*(1+(n-1)*.34)-i*.34),amt=(m,i)=>loc(i,M[m].p.length,m===mi?T:0);
// 部品iまで外した状態になるスライダーの値
const upto=i=>clamp((1+i*.34)/(1+(P.length-1)*.34),0,1);
$$('md').innerHTML=M.map((m,i)=>`<button data-m="${i}">${m.n}</button>`).join('');$$('md').hidden=M.length<2;
function list(){P=M[mi].p;$$('li').innerHTML=P.map((p,i)=>`<li><button data-i="${i}">${p.n}</button></li>`).join('')}
function ui(){[...$$('md').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===mi));$$('li').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',!quiz&&i===sel));
 const p=P[sel];$$('say').innerHTML=quiz?`<b>光っている部品の名前は?</b>${quiz.msg||'下から選んでください。'}`:p?`<b>${p.n}</b>${p.y?`<small>${p.y}</small>`:''}${p.t}`:`<b>${M[mi].h}</b>${M[mi].t}`;
 $$('q').hidden=!quiz;if(quiz)$$('q').innerHTML=quiz.o.map(i=>`<button data-a="${i}" ${quiz.done?'disabled':''} class="${quiz.done?(i===quiz.i?'ok':i===quiz.ch?'ng':''):''}">${P[i].n}</button>`).join('')+(quiz.done?'<button class="main" data-a="n">次の問題</button>':'');
 $$('qz').textContent=quiz?'名前当てを終える':'名前当てに挑戦';$$('play').textContent=play?'一時停止':goalT>.5?'組み立てる':'分解する';$$('so').setAttribute('aria-pressed',solo);$$('so').disabled=sel<0||!!quiz;$$('t-v').textContent=Math.round(T*100)+'%'}
function pick(i,go=true){sel=sel===i&&!go?-1:i;if(sel<0)solo=false;else if(go&&T<upto(i)-.01){goalT=upto(i);play=true;fit(goalT)}ui();if(still){T=goalT;play=false;sync();k?.snap();ui()}}
function sync(){$$('t').value=T*100;$$('t-v').textContent=Math.round(T*100)+'%'}
function model(i,v=true){mi=i;sel=-1;solo=false;quiz=null;T=0;goalT=0;play=false;list();fit(0,false);if(k){M.forEach((m,j)=>m.g.visible=j===mi);k.view=M[mi].u[0];if(v){k.aim();k.snap()}btn()}sync();ui()}
const btn=()=>[...$$('vw').children].forEach((b,i)=>b.hidden=!M[mi].u.includes(i));
$$('md').onclick=e=>{const m=e.target.dataset.m;if(m!==undefined)model(+m)};$$('li').onclick=e=>{const i=e.target.dataset.i;if(i!==undefined){quiz=null;pick(+i)}};
$$('play').onclick=()=>{if(play)play=false;else{goalT=goalT>.5&&T>.02?0:1;play=true;fit(goalT);if(still){T=goalT;play=false;sync();k?.snap()}}ui()};
$$('t').oninput=()=>{play=false;T=goalT=$$('t').value/100;ui();if(still)k?.snap()};$$('t').onchange=()=>fit(T);$$('so').onclick=()=>{solo=!solo;ui();if(still)k?.snap()};
$$('rs').onclick=()=>{model(mi)};
function ask(){const n=P.length;let i;do i=Math.random()*n|0;while(quiz&&i===quiz.i&&n>1);const o=new Set([i]);while(o.size<Math.min(4,n))o.add(Math.random()*n|0);quiz={i,o:[...o].sort(()=>Math.random()-.5)};sel=i;solo=false;if(T<.95){goalT=1;play=true;fit(1);if(still){T=1;play=false;sync()}}ui();if(still)k?.snap()}
$$('qz').onclick=()=>{if(quiz){quiz=null;sel=-1;ui();if(still)k?.snap()}else{score=[0,0];ask()}};
$$('q').onclick=e=>{const a=e.target.dataset.a;if(a===undefined)return;if(a==='n')return ask();if(quiz.done)return;quiz.ch=+a;quiz.done=1;score[1]++;const ok=+a===quiz.i;if(ok)score[0]++;if(typeof SND!=='undefined')SND.hit?.(ok?'ok':'ng');quiz.msg=`${ok?'正解です。':`正しくは「${P[quiz.i].n}」です。`}${P[quiz.i].t}(${score[1]}問中${score[0]}問正解)`;ui();if(still)k?.snap()};
function make(){const LB=[];M.forEach((m,mj)=>m.p.forEach((p,i)=>{const vs=p.v||m.u;LB.push([p.n,()=>{const a=p.a(amt(mj,i));return a},vs,()=>quiz?null:sel>=0&&solo&&sel!==i?null:'',p.s])}));
 k=K3(id,page,VW,LB);if(!k)return;C=build(k,M);M.forEach((m,j)=>m.g.visible=j===mi);btn();
 // 3Dの部品を押して選ぶ
 const ray=new k.T.Raycaster(),v=new k.T.Vector2(),cv=k.R.domElement;let d0=null;cv.addEventListener('pointerdown',e=>d0=[e.clientX,e.clientY]);cv.addEventListener('pointerup',e=>{if(!d0||Math.hypot(e.clientX-d0[0],e.clientY-d0[1])>6||quiz)return;const b=cv.getBoundingClientRect();v.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(v,k.cam);const h=ray.intersectObject(M[mi].g,true).find(h=>{for(let o=h.object;o;o=o.parent){if(!o.visible)return false}return h.object.userData.np!==1});if(!h)return pick(-1,false);let o=h.object;while(o&&o.userData.pi===undefined)o=o.parent;if(o)pick(o.userData.pi,false)});
 let lk='';k.start(dt=>{const sk=T+'|'+mi+(solo?sel:'');if(sk!==lk){lk=sk;k.need()}if(dt&&play){const s=dt/Math.max(4,P.length*.75);T=goalT>T?Math.min(goalT,T+s):Math.max(goalT,T-s);if(T===goalT)play=false;sync();if(!play)ui()}
  M.forEach((m,j)=>{if(j!==mi)return;m.am=m.p.map((_,i)=>amt(j,i));m.p.forEach((p,i)=>{const u=m.am[i];p.e2?p.e2(u):p.g.position.set(p.o[0]+p.e[0]*u,p.o[1]+p.e[1]*u,p.o[2]+p.e[2]*u);p.g.visible=!(solo&&sel>=0&&sel!==i)});m.tick?.(dt,T)});
  k.hot(C,sel>=0?P[sel].c:[])});k.view=M[mi].u[0];k.aim();k.snap()}
// 部品の入れ物を作る。p.oは組み立てた位置
const part=(k,m,i,x=0,y=0,z=0)=>{const g=k.grp(m.g,x,y,z);g.userData.pi=i;m.p[i].g=g;m.p[i].o=[x,y,z];m.p[i].e=m.p[i].e||[0,0,0];return g};
list();ui();let made=false;onShow[page]=()=>{if(!made){made=true;make()}k?.run()};
(window.__ex=window.__ex||{})[page]={get k(){return k},go(m,t,s=-1,v,so=false){if(m!==mi)model(m,false);quiz=null;T=goalT=t;play=false;sel=s;solo=so;k.lock=true;k.view=v??M[mi].u[0];sync();ui();fit(t);k.snap()},to(t){fit(t);goalT=t;play=true;ui()},t(x){T=goalT=x;play=false;sync()},sel(i){sel=i;ui()},fit(x){fit(x);k.snap()},st:()=>({mi,T,sel,quiz})};return{part}}
// ページの骨組み(3D・部品表・操作)
function EXHTML(id,h,lead,list='部品(外す順)'){return `<div class="band"><div class="in"><h1>${h}</h1><p>${lead}</p><div id="${id}-md" class="exm" role="group" aria-label="見る範囲"></div><div class="v3"><div><div id="${id}-st" class="exs"><svg id="${id}-ln" aria-hidden="true"></svg><p id="${id}-no" hidden style="padding:20px;color:#fff">このブラウザでは3D表示(WebGL)を使えません。部品の説明は読めます。</p></div><div id="${id}-vw" class="exv" role="group" aria-label="視点"></div></div><div><div id="${id}-say" class="exd" role="status"></div><div id="${id}-q" class="exq" hidden></div><div class="qb"><button class="main" id="${id}-play">分解する</button><button id="${id}-so">この部品だけ見る</button><button id="${id}-rs">最初に戻す</button></div><div class="ctl" style="grid-template-columns:1fr;margin-top:10px"><label for="${id}-t">分解の度合い <output id="${id}-t-v"></output><input type="range" id="${id}-t" min="0" max="100" value="0"></label></div><h3 style="margin:12px 0 6px">${list}</h3><ol id="${id}-li" class="exl"></ol><div class="qb" style="margin-top:12px"><button id="${id}-qz">名前当てに挑戦</button></div></div></div></div></div>`}
