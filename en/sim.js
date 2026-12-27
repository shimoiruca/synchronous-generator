const W0=100*Math.PI;
const M={xd:1,xq:.65,x1:.3,Td:5,H:3.5,xe:.3,KE:5.4,At:1.1,loss:.07};
const U={mode:'grid',p65:80,v90:102,lp:60,lq:20,fs:50,kp:60,ki:30,kps:2.5,kis:.45,kds:.6,sig:4,tc:8,tw:1.2,lim:105,pss:false,auto:true};
function newState(){return{t:0,w:0,d:0,g:0,q:0,eq:0,vm:0,xi:0,vr:0,alpha:120,ui:0,de:0,wl:0,cb:false,fb:false,ex:false,on:false,sync:false,fault:0,trip:0,iset:1,pset:0,cut:'',
  E:0,Vt:0,P:0,Q:0,If:0,efd:0,h:1,ev:[]}}
const satu=e=>e>.8?.45*(e-.8)**2:0;
function simStep(S,U,dt){
  const ws=U.fs/50,vi=S.fault>0?0:1,E=S.eq*S.w;let Id=0,Iq=0,Vq=E,Vd=0;
  if(S.cb&&U.mode==='grid'){Id=(E-vi*Math.cos(S.d))/(M.x1+M.xe);Iq=vi*Math.sin(S.d)/(M.xq+M.xe);Vq=E-M.x1*Id;Vd=M.xq*Iq}
  else if(S.cb){const G=U.lp/100,B=U.lq/100,k=M.xq*G/(1+M.xq*B);Vq=E/(1+M.x1*B+M.x1*G*k);Vd=k*Vq;Id=G*Vd+B*Vq;Iq=G*Vq-B*Vd}
  S.Vt=Math.hypot(Vd,Vq);S.P=Vd*Id+Vq*Iq;S.Q=Vq*Id-Vd*Iq;S.I=Math.hypot(Id,Iq);S.If=S.eq+(M.xd-M.x1)*Id+satu(S.eq);
  S.vm+=(S.Vt-S.vm)*dt/.02;S.wl+=(S.w-S.wl)*dt/3;
  if(S.fb){
    if(!S.ex){S.efd=.6;S.alpha=NaN;if(S.vm>.3){S.ex=true;S.vr=S.vm;S.xi=.9}}        // 初期励磁(所内直流電源)
    else{S.vr+=clamp(U.v90/100-S.vr,-.15*dt,.15*dt);
      let u;if(U.auto){const ps=U.pss?clamp(12*(S.w-S.wl),-.06,.06):0,e=S.vr+ps-S.vm;u=U.kp*e+S.xi;const top=M.KE*Math.max(S.Vt,.02);if(!((u>top&&e>0)||(u<-.86*top&&e<0)))S.xi+=U.ki*e*dt;S.iset=S.If}
      else{const e=S.iset-S.If;u=S.iset+10*e;S.xi=u}
      const c=clamp(u/(M.KE*Math.max(S.Vt,.02)),-.866,.966);S.alpha=Math.acos(c)/RAD;S.efd=M.KE*S.Vt*c;if(S.If<=0&&S.efd<0)S.efd=0}
  }else{S.efd=-1.5*S.If;S.alpha=NaN;S.ex=false}                                        // 界磁放電抵抗で減衰
  S.eq=Math.max(0,S.eq+(S.efd-S.If)*dt/M.Td);
  const tgt=S.cb?U.p65/100*(U.mode==='grid'?1:1):.065;S.pset+=clamp((S.on?tgt:0)-S.pset,-.12*dt,.12*dt);if(!S.cb)S.pset=S.on?.065:0;
  let cmd=0;if(S.on){const sg=S.sync?0:U.sig/100,wr=S.sync?ws+.0018:1,lim=S.cb?U.lim/100:.22;
    const raw=wr-S.w,der=(raw-S.de)/.1;S.de+=der*dt;const uP=U.kps*(raw-sg*(S.u||0))+U.kds*der;
    const e=raw-sg*(S.u||0);const un=uP+S.ui;if(!((S.pset+un>lim&&e>0)||(S.pset+un<0&&e<0)))S.ui+=U.kis*(S.cb&&U.mode==='grid'?6:1)*e*dt;S.u=clamp(un,-S.pset,lim-S.pset);cmd=S.pset+S.u}else{S.u=0;S.ui=0}
  S.cmd=cmd;S.g=clamp(S.g+clamp((cmd-S.g)/.15,-1/U.tc,.12)*dt,0,1.05);
  if(S.g<.01){S.q+=(S.g-S.q)*Math.min(1,dt/.05);S.h=1}else{const n=40,hh=dt/n;let q=S.q;for(let i=0,k=S.g<.1?8:1,s=dt/k;i<k;i++)q+=(1-(q/S.g)**2)*s/U.tw;S.q=clamp(q,0,S.g*1.7);S.h=(S.q/S.g)**2}
  const Tm=M.At*S.h*S.q*Math.max(0,1.9-.9*S.w),Te=S.cb?S.P/Math.max(S.w,.1):0;
  const brk=!S.on&&S.w>0?(S.w<.3?.12:.02):0;S.Pm=Tm*S.w;
  S.w=Math.max(0,S.w+(Tm-M.loss*S.w**1.5-Te-brk-(S.cb?(U.mode==='grid'?20*(S.w-ws):1*(S.w-1)):0))*dt/(2*M.H));
  if(S.cb&&U.mode==='iso')S.d=0;else S.d+=W0*(S.w-ws)*dt;
  if(S.d>Math.PI){if(S.cb)trip(S,'Loss of synchronism detected; breaker 52 opened. After a long fault the decelerating area is too small and the machine falls out of step.');S.d-=2*Math.PI}if(S.d<-Math.PI){if(S.cb)trip(S,'Loss of synchronism detected; breaker 52 opened.');S.d+=2*Math.PI}
  if(S.sync&&Math.abs(S.d)<.06&&Math.abs(S.w-ws)<.004&&Math.abs(S.Vt-1)<.05){S.sync=false;S.cb=true;S.ui=0;S.u=0;S.pset=.065;simSay(S,'The phase matched and the unit was synchronized. Output rises to the set value.')}
  if(S.w>1.45&&S.on){S.on=false;S.fb=false;trip(S,'Emergency stop on overspeed (145%). A shorter guide vane closing time reduces the speed rise.')}
  if(S.cb&&U.mode==='iso'&&S.w<.8)trip(S,'Frequency fell below 80% and breaker 52 opened. The load exceeds the turbine output.');
  if(S.fault>0)S.fault-=dt;S.t+=dt;
}
function trip(S,m){S.cb=false;S.ui=0;S.u=0;simSay(S,m)}
function simSay(S,m){S.msg=m}
function steady(U){const S=newState();Object.assign(S,{w:U.fs/50,g:.8,q:.8,eq:1.15,vm:1,cb:true,fb:true,ex:true,on:true,vr:U.v90/100,xi:1.8,pset:U.mode==='grid'?U.p65/100:U.p65/100,d:U.mode==='grid'?.6:0,wl:1});for(let i=0;i<60000;i++)simStep(S,U,.001);S.t=0;S.msg='';return S}

if(typeof document!=='undefined'){
let S=steady(U),run=true,fast=1,link=true,wrun=!still,wph=40;
const msg=m=>{$('s-msg').textContent=m};
const D0={...U};
const bind=(box,l)=>sliders($(box),l.map(([k,...r])=>['u-'+k,...r]),v=>l.forEach(([k])=>U[k]=v['u-'+k]));
const b1=bind('s-set',[['p65','Output setting (65P)',0,100,1,80,v=>v+'%'],['v90','Voltage setting (90R)',90,110,.5,102,v=>v.toFixed(1)+'%'],['lp','Isolated load, active',0,100,5,60,v=>v+'%'],['lq','Isolated load, lagging reactive',-20,60,5,20,v=>v+'%']]);
const b2=bind('s-avr',[['kp','Proportional gain Kp',5,200,5,60],['ki','Integral gain Ki',0,100,5,30]]);
const b3=bind('s-gov',[['sig','Droop σ',1,8,.5,4,v=>v+'%'],['kps','Proportional gain Kp',.5,10,.1,2.5],['kis','Integral gain Ki',.05,3,.05,.45],['kds','Derivative gain Kd',0,3,.1,.6],['tc','Closing time',3,20,.5,8,v=>v+' s'],['tw','Penstock time constant Tw',.3,3,.1,1.2,v=>v+' s']]);
const bs=[b1,b2,b3];bs.forEach(f=>f());
const put=(k,v)=>{$('u-'+k).value=v;bs.forEach(f=>f())};
const iso=()=>['lp','lq'].forEach(k=>$('u-'+k).closest('label').hidden=U.mode!=='iso');iso();
$('s-start').onclick=()=>{if(S.on)return msg('Already running.');S.on=true;msg('Started. The guide vanes open to the starting position. Close field breaker 41 when the speed passes 95%.')};
$('s-stop').onclick=()=>{if(S.cb&&S.P>.1){msg('Stopping without lowering the output caused a load rejection. Normally, reduce output to near 0 before disconnecting.')}else msg('Stop command given. The brakes apply at low speed.');S.cb=false;S.on=false;S.sync=false;S.fb=false;S.ui=0};
$('s-41').onclick=()=>{if(S.fb){S.fb=false;if(S.cb){S.cb=false;msg('Excitation was lost, so breaker 52 also opened. Without excitation in parallel, the machine absorbs reactive power from the grid and falls out of step.')}else msg('The field breaker opened. Field current decays in the discharge resistor.')}
  else if(S.w<.9)msg('41 cannot close because the speed is below 90%.');else{S.fb=true;msg('Initial excitation started. It switches to thyristor excitation when the voltage reaches 30%.')}};
$('s-sync').onclick=()=>{if(S.cb)return msg('Already synchronized.');if(S.Vt<.85)return msg('Generator voltage is too low to synchronize. Start the unit, close 41 and wait for the voltage to build up.');
  if(U.mode==='iso'){S.cb=true;S.pset=.065;S.ui=0;return msg('Connected to the isolated load. Watch the frequency dip as the load comes on suddenly.')}put('v90',100);S.sync=true;msg('Frequency is slightly above the grid while waiting for the phase to match. The breaker closes automatically once voltage, frequency and phase agree.')};
$('s-52').onclick=()=>{if(!S.cb)return msg('Breaker 52 is open.');const p=S.P;S.cb=false;S.ui=0;S.u=0;msg(`Load rejected at ${(p*100).toFixed(0)}% output. Speed and water pressure rise, and the AVR limits the voltage rise.`)};
const GK=['kp','ki','sig','kps','kis','kds','tc','tw'];
const reset=keep=>{for(const k in D0)if($('u-'+k)&&!(keep===true&&GK.includes(k)))$('u-'+k).value=D0[k];bs.forEach(f=>f());U.fs=50;if(keep!==true){U.auto=true;U.pss=false;$('s-auto').setAttribute('aria-pressed',true);$('s-pss').setAttribute('aria-pressed',false)}if(U.mode==='iso')put('p65',60);S=steady(U);fill()};
$('s-reset').onclick=()=>{reset();msg('Reset to the initial state.')};
$('s-mode').onchange=e=>{U.mode=e.target.value;iso();reset();msg(U.mode==='iso'?'Stand-alone operation. The load sets the output, and moving 65P changes the frequency.':'Connected to the infinite bus. The grid largely fixes frequency and voltage.')};
$('s-pause').onclick=()=>{run=!run;$('s-pause').textContent=run?'Pause':'Resume'};
$('s-fast').onclick=()=>{fast=fast===1?4:fast===4?.25:1;$('s-fast').textContent='Speed '+(fast<1?'1/4':fast)+'×'};
$('s-auto').onclick=()=>{U.auto=!U.auto;$('s-auto').setAttribute('aria-pressed',U.auto);$('s-auto').textContent=U.auto?'AVR automatic':'AVR manual';msg(U.auto?'AVR automatic: keeps the terminal voltage constant.':'Manual: holds the present field current.')};
$('s-pss').onclick=()=>{U.pss=!U.pss;$('s-pss').setAttribute('aria-pressed',U.pss);msg(U.pss?'PSS on. It adjusts excitation with speed changes and settles swings sooner.':'PSS off.')};
const SC=[['Load rejection','Opens 52. Watch the speed rise, pressure rise and AVR field reduction',()=>{need('grid');$('s-52').click()}],
 ['Grid 3-phase fault, 0.1 s','Watch the ceiling voltage against the voltage dip, and the power swing',()=>{need('grid');S.fault=.1;msg('A three-phase fault was applied to the line for 0.1 s. No power can be sent during the fault, so the rotor accelerates.')}],
 ['3-phase fault, 0.5 s','A long fault causes loss of synchronism. Compare with 0.1 s',()=>{need('grid');S.fault=.5;msg('A three-phase fault was applied for 0.5 s.')}],
 ['Voltage setting +4%','The voltage difference from the grid widens and reactive supply increases',()=>{need('grid');put('v90',Math.min(110,U.v90+4));msg('90R was raised by 4%. Excitation strengthens and more lagging reactive power is supplied.')}],
 ['Grid frequency to 49.8 Hz','With 4% droop, output rises by about 10% (governor-free operation)',()=>{need('grid');U.fs=49.8;msg('Grid frequency fell by 0.2 Hz. Output moves up by ΔP = (0.2/50)/σ.')}],
 ['Isolated load +20%','Watch the turbine\'s inverse response and the frequency dip and recovery',()=>{need('iso');put('lp',Math.min(100,U.lp+20));msg('The isolated load rose by 20%. Water pressure drops as the vanes open, which delays recovery.')}]];
function need(m){if(U.mode!==m){$('s-mode').value=m;U.mode=m;iso();reset(true)}else if(!S.cb)reset(true)}
window.__s={get S(){return S},U,put,msg,reset,stop0(){U.mode='grid';$('s-mode').value='grid';iso();reset();S=newState();fill();put('p65',10);put('v90',100);if(!run)$('s-pause').onclick()}};
$('scen').innerHTML=SC.map(([a,b],i)=>`<button data-i="${i}"><b>${a}</b>${b}</button>`).join('');
$('scen').onclick=e=>{const b=e.target.closest('button');if(b){SC[b.dataset.i][2]();$('plant').scrollIntoView({behavior:still?'auto':'smooth',block:'center'})}};
msg('Running in parallel at 80% output. Press a disturbance button, or move the output and voltage settings.');

const bxs=(x,y,w,h,t,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#114b54" stroke="#7fb2b7"/><text x="${x+w/2}" y="${y+(s?20:h/2+5)}" text-anchor="middle" font-size="15">${t}</text>${s?`<text class="v" x="${x+w/2}" y="${y+42}" text-anchor="middle" font-size="16" id="${s}"></text>`:''}`;
const ln=(d,c='#7fb2b7',w=2,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`,
 sig=(d)=>ln(d,'#ffb199',1.8,'stroke-dasharray="5 4" marker-end="url(#ah)"');
$('plant').innerHTML=`<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#ffb199"/></marker></defs>
${ln('M16 262H120M16 298H120','#5fb4c4',3)}<path d="M18 264H118V296H18Z" fill="#3fa9c4" opacity=".45"/><text class="d" x="22" y="250" font-size="14">Penstock</text><text class="v" x="22" y="322" font-size="15" id="pl-h"></text>
<path d="M120 238L190 254V306L120 322Z" fill="#3a8794" stroke="#bfe0e2"/><text x="155" y="286" text-anchor="middle" font-size="16">Turbine</text><g id="pl-gv" stroke="#ffd9cd" stroke-width="5" stroke-linecap="round"></g>
${ln('M190 280H330','#d5dcdb',7)}<text class="v" x="252" y="262" text-anchor="middle" font-size="16" id="pl-n"></text><text class="d" x="262" y="308" text-anchor="middle" font-size="14" id="pl-f"></text>
<circle cx="378" cy="280" r="48" fill="#114b54" stroke="#bfe0e2" stroke-width="3"/><g id="pl-rot"><circle cx="378" cy="280" r="28" fill="#2b6d76"/>${[0,90,180,270].map(a=>`<rect x="371" y="240" width="14" height="16" fill="${a%180?'#4aa3e0':'#ff7a5f'}" transform="rotate(${a} 378 280)"/>`).join('')}</g><text x="378" y="286" text-anchor="middle" font-size="18" font-weight="700">G</text>
${ln('M426 280H596M636 280H790','#e79a68',4)}<path id="pl-52" stroke="#e79a68" stroke-width="4" d=""/><circle cx="596" cy="280" r="5" fill="#e79a68"/><circle cx="636" cy="280" r="5" fill="#e79a68"/><text x="616" y="318" text-anchor="middle" font-size="15">52</text><text class="d" x="616" y="336" text-anchor="middle" font-size="13">Breaker</text>
<circle cx="700" cy="280" r="19" fill="none" stroke="#e79a68" stroke-width="3"/><circle cx="724" cy="280" r="19" fill="none" stroke="#e79a68" stroke-width="3"/><text class="d" x="712" y="322" text-anchor="middle" font-size="14">Main transformer</text>
${ln('M790 200V360','#f2f8f7',8)}<text x="806" y="222" font-size="15" id="pl-net"></text><text class="v" x="806" y="252" font-size="17" id="pl-fs"></text><text class="v" x="806" y="290" font-size="17" id="pl-p"></text><text class="v" x="806" y="316" font-size="17" id="pl-q"></text><text class="v" x="806" y="342" font-size="15" id="pl-flt" style="fill:#ff9c87"></text>
<text class="v" x="482" y="266" font-size="16" id="pl-v"></text>
${ln('M552 280V330','#e79a68',3)}<circle cx="552" cy="344" r="15" fill="none" stroke="#e79a68" stroke-width="3"/><circle cx="552" cy="364" r="15" fill="none" stroke="#e79a68" stroke-width="3"/><text class="d" x="574" y="372" font-size="13">Excitation transformer</text>${ln('M552 379V420H502','#e79a68',3)}
${bxs(404,392,98,58,'','')}<path d="M418 408h22l0 0M418 421l22-11v22zM440 410v22" fill="#ffb199" stroke="#ffb199"/><text class="v" x="472" y="416" text-anchor="middle" font-size="15" id="pl-a"></text><text class="d" x="472" y="436" text-anchor="middle" font-size="13" id="pl-ed"></text><text class="d" x="453" y="468" text-anchor="middle" font-size="14">Thyristor bridge</text>
${ln('M404 420H378V362M378 342V328','#ff7a5f',3)}<path id="pl-41" stroke="#ff7a5f" stroke-width="3" d=""/><text x="352" y="357" text-anchor="middle" font-size="15">41</text><text class="d" x="334" y="357" text-anchor="end" font-size="13">Field circuit breaker</text><text class="v" x="366" y="426" text-anchor="end" font-size="15" id="pl-if"></text><text class="d" x="366" y="406" text-anchor="end" font-size="14">Field current</text>
${bxs(404,96,98,58,'AVR','pl-vr')}${sig('M472 274V158')}<text class="d" x="480" y="196" font-size="13">Voltage sensing (PT)</text>${sig('M502 125H664V484H453V475')}<text class="d" x="674" y="180" font-size="14">Firing command</text>
${bxs(104,96,104,58,'GOV','pl-gc')}${sig('M318 276V125H212')}<text class="d" x="326" y="196" font-size="14">Speed sensing</text>${sig('M155 154V234')}<text class="d" x="146" y="190" text-anchor="end" font-size="14">Servomotor</text><text class="v" x="146" y="212" text-anchor="end" font-size="15" id="pl-g"></text>
${sig('M30 125H100')}<text class="d" x="16" y="92" font-size="13">Output setting</text><text class="d" x="16" y="112" font-size="14">65P</text><text class="v" x="50" y="112" font-size="15" id="pl-65"></text>${sig('M453 50V92')}<text class="d" x="442" y="60" text-anchor="end" font-size="13">Voltage setting</text><text class="d" x="462" y="60" font-size="14">90R</text><text class="v" x="496" y="60" font-size="15" id="pl-90"></text>
<g transform="translate(868 104)"><circle r="56" fill="#0b1724" stroke="#bfe0e2" stroke-width="3"/><path d="M0 -56V-44" stroke="#58c98a" stroke-width="5"/><path id="pl-syn" d="M0 10V-40" stroke="#ff7a5f" stroke-width="4" stroke-linecap="round"/><text x="-26" y="34" text-anchor="middle" font-size="13">S</text><text x="26" y="34" text-anchor="middle" font-size="13">F</text><text class="d" y="78" text-anchor="middle" font-size="14" id="pl-ang"></text></g>
<text x="16" y="36" font-size="18" font-weight="700" id="pl-st"></text>`;
let rot=0;
function draw(dt){const t=(i,v)=>$('pl-'+i).textContent=v,pc=v=>(v*100).toFixed(1)+'%';
  if(run)rot+=dt*S.w*90;$('pl-rot').setAttribute('transform',`rotate(${rot%360} 378 280)`);
  t('n',(S.w*250).toFixed(1)+' min⁻¹');t('f',(S.w*50).toFixed(2)+' Hz');t('v','Vt '+pc(S.Vt));t('p','P '+pc(S.P));t('q','Q '+(S.Q<-.0005?'Leading ':'Lagging ')+pc(Math.abs(S.Q)));t('h','Press. '+pc(S.h));t('g','Opening '+pc(S.g));t('gc',S.on?'Cmd '+(S.cmd*100).toFixed(0)+'%':'Stop');
  t('65',U.p65+'%');t('90',U.v90.toFixed(1)+'%');t('vr',S.fb?(S.ex?(U.auto?'Auto':'Manual'):'Initial excitation'):'—');t('a',Number.isNaN(S.alpha)?'α —':'α '+S.alpha.toFixed(0)+'°');t('ed',(S.efd*100).toFixed(0)+' V');t('if',S.If.toFixed(2)+' p.u.');
  t('net',U.mode==='grid'?'Infinite bus':'Isolated load');t('fs',U.mode==='grid'?U.fs.toFixed(1)+' Hz':`${U.lp}% + j${U.lq}%`);t('flt',S.fault>0?'3-phase fault':'');
  $('pl-52').setAttribute('d',S.cb?'M596 280H636':'M596 280L630 258');$('pl-41').setAttribute('d',S.fb?'M378 362V342':'M378 362L362 344');
  const a=70-62*S.g;$('pl-gv').innerHTML=[252,280,308].map(y=>`<path d="M111 ${y}m${-9*Math.cos(a*RAD)} ${-9*Math.sin(a*RAD)}l${18*Math.cos(a*RAD)} ${18*Math.sin(a*RAD)}"/>`).join('');
  const sy=U.mode==='grid';$('pl-syn').setAttribute('transform',`rotate(${sy?S.d/RAD:0})`);t('ang',!sy?'Synchroscope —':S.cb?'Phase angle '+(S.d/RAD).toFixed(0)+'°':'Phase difference '+(S.d/RAD).toFixed(0)+'°');
  t('st',!S.on?(S.w>.02?'Stopping (slowing down)':'Stop'):S.sync?'Synchronizing':S.cb?(sy?'Parallel operation':'Stand-alone operation'):S.fb?'No-load operation':S.w>.95?'Rated speed, no excitation':'Starting');
  $('s-41').textContent='Field breaker 41 '+(S.fb?'Off':'On');$('s-52').disabled=!S.cb;$('s-sync').textContent=U.mode==='grid'?'Auto synchronize':'Close 52 (to load)';
  if(S.msg){msg(S.msg);S.msg=''}}

const hist=[],ST=[['Frequency [Hz]',[['f','--c1',s=>s.w*50]],48,52,.5],['Terminal voltage, field current [p.u.]',[['Vt','--c1',s=>s.Vt],['If','--c2',s=>s.If]],0,2.5,.1],['Active and reactive power [p.u.]',[['P','--c1',s=>s.P],['Q','--c2',s=>s.Q]],-.5,1.5,.1],['Opening, water pressure [p.u.]',[['Opening','--c1',s=>s.g],['Press.','--c2',s=>s.h]],0,1.5,.1]];
$('strips').innerHTML=ST.map(([n,l],i)=>`<div><h3>${n}${l.map(([k,c],j)=>`<span><i style="display:inline-block;width:18px;border-top:3px ${j?'dashed':'solid'} var(${c});vertical-align:middle"></i> ${k} <b id="r${i}${j}"></b></span>`).join('')}</h3><canvas id="cv${i}"></canvas></div>`).join('');
const WIN=40;
function fill(){hist.length=0;const r=ST.map(([,l])=>l.map(k=>k[2](S)));for(let t=-WIN;t<=0;t+=1)hist.push([t,r])}fill(); // 定常状態の記録で埋めておく
function strips(){const cs=getComputedStyle(document.body),pr=Math.min(2,devicePixelRatio||1);const probe=strips.p||(strips.p=document.body.appendChild(Object.assign(document.createElement('i'),{hidden:true})));
  const col=c=>{probe.style.color=`var(${c})`;return getComputedStyle(probe).color};const sub=col('--sub'),gr=col('--grid'),t1=S.t,t0=t1-WIN;
  ST.forEach(([,l,lo,hi],i)=>{const c=$('cv'+i),w=c.clientWidth,h=150;if(c.width!==Math.round(w*pr)){c.width=w*pr;c.height=h*pr}const x=c.getContext('2d');x.setTransform(pr,0,0,pr,0,0);x.clearRect(0,0,w,h);
    let a=lo,b=hi;for(const r of hist)for(let j=0;j<l.length;j++){const v=r[1][i][j];if(r[0]>t0){a=Math.min(a,v);b=Math.max(b,v)}}const R=b-a;b+=R*.03;const L=44,Y=v=>h-18-(v-a)/(b-a)*(h-28),X=t=>L+(t-t0)/WIN*(w-L-4);
    const st=[.5,1,2,5,10,20].find(s=>(b-a)/s<=5);x.font='13px sans-serif';x.lineWidth=1;for(let v=Math.ceil(a/st)*st;v<=b;v+=st){x.strokeStyle=gr;x.beginPath();x.moveTo(L,Y(v));x.lineTo(w,Y(v));x.stroke();x.fillStyle=sub;x.textAlign='right';x.fillText(+v.toFixed(1),L-6,Y(v)+4)}
    x.textAlign='center';for(const s of[-30,-20,-10])x.fillText(s+' s',X(t1+s),h-3);
    l.forEach(([,cc],j)=>{x.strokeStyle=col(cc);x.lineWidth=2;x.setLineDash(j?[6,3]:[]);x.beginPath();let f=1;for(const r of hist){if(r[0]<t0)continue;f?x.moveTo(X(r[0]),Y(r[1][i][j])):x.lineTo(X(r[0]),Y(r[1][i][j]));f=0}x.stroke();x.setLineDash([])})
    l.forEach(([,,g],j)=>$(`r${i}${j}`).textContent=g(S).toFixed(2))})}
const PH=['a','b','c'],TH=[1,3,5,4,6,2];
$('bridge').innerHTML=`<g stroke="var(--ink)" stroke-width="2" fill="none"><path d="M190 40H470M190 310H470M470 40V110M470 240V310"/><path d="M470 110c22 0 22 22 0 22c22 0 22 22 0 22c22 0 22 22 0 22c22 0 22 22 0 22c22 0 22 22 0 22v20"/></g><text x="434" y="180" text-anchor="end" font-size="15">Field</text><text x="434" y="200" text-anchor="end" font-size="15">winding</text>
${PH.map((p,i)=>{const x=190+i*85,y=130+i*45;return`<path d="M40 ${y}H${x}M${x} 40V310" stroke="var(--line)" stroke-width="2" id="bw${i}"/><circle cx="34" cy="${y}" r="6" fill="var(--${['c1','c2','c3'][i]})"/><text x="16" y="${y+5}" font-size="16">${p}</text><circle cx="${x}" cy="${y}" r="4" fill="var(--ink)"/>`+[0,1].map(k=>{const ty=k?274:84,n=TH[i+3*k];return`<g id="th${n}"><path d="M${x-13} ${ty+11}h26l-13-22z" stroke-width="2"/><path d="M${x-14} ${ty-12}h28M${x+4} ${ty-12}l14-8" stroke-width="3"/></g><text x="${x+20}" y="${ty+8}" font-size="15">T${n}</text>`}).join('')}).join('')}<path id="bi" fill="none" stroke="var(--red)" stroke-width="4" opacity=".85"/>`;
const VL=(i,th)=>Math.SQRT2/Math.sqrt(3)*Math.sin((th-120*i)*RAD);
function pair(th,al){const k=Math.floor((((th-30-al)%360)+360)%360/60);return[[0,2],[0,2],[1,0],[1,0],[2,1],[2,1]].map((_,j)=>[[0,1],[0,2],[1,2],[1,0],[2,0],[2,1]][j])[k]}
function thy(dt){const sv=$('wave'),al=link?(Number.isNaN(S.alpha)?90:S.alpha):+$('b-alpha').value;if(link)$('b-alpha').value=al;$('b-alphao').textContent=al.toFixed(0)+'°';
  if(wrun&&dt)wph=(wph+dt*45)%360;const ph=wph,[u,l]=pair(ph,al),v2=400*(link?S.Vt:1);
  for(let n=1;n<=6;n++){const on=n===TH[u]||n===TH[l+3],g=$('th'+n);g.setAttribute('fill',on?'var(--red)':'var(--pane)');g.setAttribute('stroke',on?'var(--red)':'var(--ink)')}
  const X=i=>190+i*85,Y=i=>130+i*45;$('bi').setAttribute('d',`M40 ${Y(u)}H${X(u)}V40H470V110M470 240V310H${X(l)}V${Y(l)}H40`);
  const W=sv.clientWidth||500,H=350,LL=12,x=t=>LL+(t/360)*(W-LL-12),y1=v=>94-v*72,y2=v=>255-v*58;sv.setAttribute('viewBox',`0 0 ${W} ${H}`);sv.style.height=H+'px';
  const p=(f,y)=>'M'+range(0,360,360,t=>x(t).toFixed(1)+' '+y(f(t)).toFixed(1)).join('L'),vd=t=>{const[a,b]=pair(t,al);return VL(a,t)-VL(b,t)},av=1.35*Math.cos(al*RAD);
  sv.innerHTML=`<text x="${LL}" y="13" font-size="14">Phase voltage</text><path d="M${LL} 94H${W-12}" stroke="var(--line)"/>${PH.map((n,i)=>`<path d="${p(t=>VL(i,t),y1)}" fill="none" stroke="var(--c${i+1})" stroke-width="2"/><text x="${x([90,210,330][i])}" y="${y1(.816)-6}" font-size="14" text-anchor="middle">${n}</text>`).join('')}
  <text x="${LL}" y="172" font-size="14">DC voltage ed (red) and mean Ed (dotted)</text><path d="M${LL} 255H${W-12}" stroke="var(--line)"/><path d="${p(vd,y2)}L${x(360)} 255L${x(0)} 255Z" fill="var(--red)" opacity=".14"/><path d="${p(vd,y2)}" fill="none" stroke="var(--red)" stroke-width="2.4"/><path d="M${LL} ${y2(av)}H${W-12}" stroke="var(--ink)" stroke-dasharray="6 4" stroke-width="2"/><path d="M${x(ph)} 18V338" stroke="var(--ink)" opacity=".6"/><text class="s" x="${W-12}" y="347" text-anchor="end" font-size="13">Electrical angle 0–360°</text>`;
  $('b-read').innerHTML=[['Conducting thyristors',`T${TH[u]} and T${TH[l+3]}`],['AC voltage V₂',v2.toFixed(0)+' V'],['Mean DC voltage Ed',(v2*av).toFixed(0)+' V'],['Action',al<90?'Rectifying':al>90?'Inverter (reducing the field)':'Mean voltage 0']].map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join('')}
$('b-alpha').oninput=()=>{link=false;$('b-link').setAttribute('aria-pressed',false)};$('b-link').onclick=()=>{link=!link;$('b-link').setAttribute('aria-pressed',link)};
$('b-run').setAttribute('aria-pressed',wrun);$('b-run').onclick=()=>{wrun=!wrun;$('b-run').setAttribute('aria-pressed',wrun)};
const B=(x,w,t,y=70)=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="4" fill="var(--pane)" stroke="var(--ink)" stroke-width="1.6"/><text x="${x+w/2}" y="${y+28}" text-anchor="middle" font-size="14">${t}</text>`,A=(...a)=>arrow(...a,'var(--ink)',1.8),Su=(x,l='−')=>`<circle cx="${x}" cy="93" r="11" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.6"/><text x="${x+7}" y="120" font-size="16">${l}</text><text x="${x-24}" y="86" font-size="14">+</text>`;
const wire=d=>`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`;
$('bd-avr').innerHTML=`<text x="2" y="82" font-size="14">90R</text>${A(2,93,44,93)}${Su(56)}${A(67,93,92,93)}${B(92,92,'PI')}${A(184,93,206,93)}${B(206,92,'Set α')}${A(298,93,320,93)}${B(320,98,'Thyristor')}${A(418,93,440,93)}${B(440,80,'Generator')}${A(520,93,558,93)}<text x="528" y="84" font-size="14">Vt</text>${wire('M540 93V165H278')}${B(186,92,'Sensing PT',142)}${wire('M186 165H56')}${A(56,165,56,105)}<text x="66" y="42" font-size="14">PSS(Δω)</text>${A(56,30,56,81)}`;
$('bd-gov').innerHTML=`<text x="2" y="82" font-size="14">N₀</text>${A(2,93,44,93)}${Su(56)}${A(67,93,90,93)}${B(90,84,'PID')}${A(174,93,206,93)}<circle cx="218" cy="93" r="11" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.6"/>${A(218,30,218,81)}<text x="228" y="42" font-size="14">65P</text>${A(229,93,252,93)}${B(252,96,'Servomotor')}${A(348,93,368,93)}${B(368,76,'Turbine')}${A(444,93,464,93)}${B(464,62,'Inertia')}${A(526,93,558,93)}<text x="534" y="84" font-size="14">N</text>${wire('M542 93V178H50')}${A(50,178,50,104)}${wire('M190 93V149H174')}${B(112,62,'σ',126)}${wire('M112 149H64')}${A(64,149,62,103)}`;

const was={cb:S.cb,fb:S.fb,ft:false};let last=0,acc=0,fr=0;
function loop(t){if(cur!=='simulator'){last=0;return}requestAnimationFrame(loop);const dt=Math.min(.05,last?(t-last)/1000:0);last=t;
  if(run){acc+=dt*fast;while(acc>.001){simStep(S,U,.001);acc-=.001;if(S.t-(hist.at(-1)?.[0]??-1)>.04)hist.push([S.t,ST.map(([,l])=>l.map(k=>k[2](S)))])}while(hist.length&&hist[0][0]<S.t-WIN-1)hist.shift()}
  if(run){SND.set({flow:Math.min(1.1,S.q),hum:S.Vt*.9*(.6+.4*Math.abs(S.P)),speed:S.w,rope:S.g>.3&&S.g<.7&&S.q>.2?.5:0,oil:Math.abs(S.cmd-S.g)>.02?1:0})}else SND.set({});
  if(was.cb!==S.cb){SND.hit('breaker');was.cb=S.cb}if(was.fb!==S.fb){SND.hit('relay');was.fb=S.fb}if(S.fault>0&&!was.ft)SND.hit('fault');was.ft=S.fault>0;if(S.msg&&/Loss of synchronism|Emergency stop|fell below/.test(S.msg))SND.hit('alarm');
  draw(dt*fast);window.__pn?.();if(fr++%3===0)strips();if(fr%2===0)thy(dt*2)}
onShow.simulator=()=>{requestAnimationFrame(loop)};
}else module.exports={step:simStep,steady,newState,U,M};
