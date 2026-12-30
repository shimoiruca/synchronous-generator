{const S0={cw:0,oil:0,hp:0,br:1,by:0,va:0,lk:1,sl:1,eq:0,gl:1,g:0,n:0,fb:0,ie:0,av:0,v:0,dv:0,df:0,ph:120,cb:0,p:0,q:0};
const st=(n,x,c,dev,d,to)=>({n,c,x,dev,d,to});
const UPB=[['Stopped','Check that the unit is ready to start. If any condition is missing, it cannot proceed.',
 st('Confirm standstill','Confirm that the inlet valve and guide vanes are closed, breakers 52 and 41 are open and the brakes are applied.','All equipment in stop position',['va','gv','br','cb'],3,{}),
 st('Check the start conditions','Check that protective relays are reset, oil tank pressure and level, bearing oil level, head tank level, and that the intake gate is fully open.','All start conditions met',['oil'],3,{})],
['Preparation','Make the bearings and oil pressure ready before admitting water.',
 st('Start cooling water','Run the cooling water pump and send water to the bearing oil coolers and air coolers.','Cooling water flow detected',['cw'],2.5,{cw:1}),
 st('Secure pressure oil','Run the oil pressure pump. It supplies the force that moves the valves and guide vanes.','Oil pressure at set value',['oil'],2.5,{oil:1}),
 st('Send high-pressure oil to the thrust bearing','The high-pressure pump lifts the rotating parts slightly and prevents metal contact as they begin to turn.','High-pressure oil established',['hp'],2.5,{hp:1}),
 st('Release the brakes','Lower the brake shoes. Turning with them applied causes overheating and damage.','All brakes released',['br'],2.2,{br:0})],
['Inlet valve','Equalize the pressure with the bypass valve first, then open the main valve.',
 st('Open the bypass valve','Open the small bypass valve before the main valve. Moving the main valve now would bring large one-sided water force.','Bypass valve fully open',['by'],2.2,{by:1}),
 st('Fill the casing and equalize pressure','Fill with water while releasing air through the air valve. Wait until the pressure is equal on both sides of the main valve.','Differential pressure near 0',['by','cas'],4,{eq:[1,0,1,1]}),
 st('Retract the seal and unlock','Pull back the seal pressed on the valve body and withdraw the locking pin.','Seal and lock released',['va'],2.4,{sl:[0,0,.5],lk:[0,.5,1]}),
 st('Open the main valve','The oil servomotor turns the valve body 90°. The guide vanes are closed, so water does not flow yet.','Main valve fully open',['va'],4,{va:1}),
 st('Close the bypass valve','Lock the main valve open and close the bypass valve, whose job is done.','Main valve locked, bypass closed',['by','va'],2.4,{lk:[1,0,.4],by:[0,.3,1]})],
['Start','Open the guide vanes and run up to rated speed.',
 st('Unlock the guide vanes','Release the mechanism that held them closed at standstill so the governor can move them.','Guide vanes unlocked',['gv'],2,{gl:0}),
 st('Open to the starting position','Open wider than the no-load position to accelerate quickly. Water strikes the runner and it begins to turn.','Rotation detected',['gv','rot'],3.5,{g:[.22,0,.6],n:[.3,.2,1]}),
 st('Raise speed and stop the high-pressure oil','At about 80% speed, rotation alone maintains the bearing oil film. Stop the high-pressure oil pump.','Speed about 80%',['rot','hp'],3.5,{n:[.85,0,1],hp:[0,.8,1]}),
 st('Settle at rated speed','The governor closes to the no-load opening and holds rated speed.','Speed 95% or more',['gv','rot'],3.5,{g:[.065,0,.8],n:1})],
['Excitation','Send DC to the turning rotor and build up voltage.',
 st('Close field breaker 41','Connect the field circuit. Exciting at low speed causes overexcitation, so close near rated speed.','41 closed',['ex'],2,{fb:[1,.2,.3]}),
 st('Apply initial excitation','A self-excited unit takes its power from the generator voltage, which is absent at first. The station DC supply provides field current.','Terminal voltage about 30%',['ie'],3,{ie:[1,0,.1],v:[.3,.1,1]}),
 st('Switch to thyristor excitation','Once the voltage is enough for the thyristors, self-excitation takes over and the initial supply disconnects.','Initial excitation disconnected',['ie','ex'],3,{v:[.85,0,1],ie:[0,.5,.6]}),
 st('Hold rated voltage with the AVR','The AVR adjusts firing angle α and holds the terminal voltage at its setting.','Terminal voltage stable',['ex'],2.5,{v:[1.03,0,1],av:[1,0,.1],dv:3,df:[.15,0,1]})],
['Synchronizing','Match voltage, frequency and phase in turn, then connect to the grid.',
 st('Match the voltage','Use voltage setting 90R to match the grid. A difference causes reactive circulating current at closing.','Voltage difference within limits',['syn','ex'],2.6,{dv:0,v:1}),
 st('Match the frequency','Use governor setting 65P to fine-tune the speed. The speed of the needle shows the frequency difference.','Frequency difference within limits',['syn','gv'],2.6,{df:[.04,0,1],ph:60}),
 st('Wait for the phase to match','Wait until the needle slowly approaches the top. Give the closing command slightly early to allow for breaker time.','Phase difference near 0',['syn'],3,{ph:[0,0,1,1],df:[.02,0,1]}),
 st('Close breaker 52','Close at the instant of match. From now on the grid frequency sets the speed.','52 closed',['cb','syn'],2.2,{cb:[1,0,.1],df:[0,.1,.4]})],
['Loading','Raise active power with the guide vanes and reactive power with excitation.',
 st('Take the initial load','Take a little output at once. At zero output the unit may draw power from the grid (reverse power).','Active power about 5%',['gv','pq'],2.5,{g:.12,p:.06}),
 st('Pass through the vortex range','At 40 to 70% opening, the draft tube vortex tends to cause pressure pulsation. Pass through without staying.','Pulsation range passed',['gv','pq'],3.5,{g:.72,p:.72}),
 st('Reach the target output','Use 65P to reach the target active power.','Target output reached',['gv','pq'],2.5,{g:.8,p:.81}),
 st('Adjust reactive power','Strengthen excitation with 90R to send the needed lagging reactive power. Normal operation begins.','Power factor in target range',['ex','pq'],2.5,{q:.17})]];
const ON={...S0,cw:1,oil:1,br:0,va:1,sl:0,eq:1,gl:0,g:.8,n:1,fb:1,av:1,v:1,ph:0,cb:1,p:.81,q:.17};
const DNB=[['Loading','Reduce the current through the breaker to almost 0.',
 st('Lower active power','Close down the guide vanes. Pass the vortex range early.','Active power near 0',['gv','pq'],4,{g:.09,p:.03}),
 st('Bring reactive power to 0','Weaken excitation and minimize the current near unity power factor.','Reactive power near 0',['ex','pq'],2.5,{q:0})],
['Disconnect','Separate from the grid.',
 st('Open breaker 52','Current is almost 0 at opening, so speed and voltage barely change.','52 opened',['cb'],2.2,{cb:[0,0,.1],p:[0,0,.1]}),
 st('Hold rated speed at no load','The governor settles at the no-load opening. You can resynchronize from here.','Speed stable',['gv','rot'],2.5,{g:.065})],
['De-excite','Remove the field current and the voltage.',
 st('Reduce the field by inversion','Move firing angle α beyond 90° and return the field energy to the AC side.','Terminal voltage near 0',['ex'],3,{v:0,av:[0,.8,.9]}),
 st('Open field breaker 41','Disconnect the field circuit while the discharge resistor consumes the remaining current.','41 opened',['ex'],2,{fb:[0,.2,.3]})],
['Turbine stop','Stop the water and let the unit slow down.',
 st('Fully close the guide vanes','Stop the flow. The rotating parts keep turning by inertia.','Guide vanes fully closed',['gv','rot'],3,{g:[0,0,.7],n:[.85,.3,1],ph:[60,0,1]}),
 st('Lock the guide vanes','Fix them closed to prevent accidental opening.','Lock detected',['gv'],1.8,{gl:1,n:.78}),
 st('Start the high-pressure oil pump','The bearing oil film thins as speed falls, so high-pressure oil is sent again.','High-pressure oil established',['hp','rot'],2.4,{hp:[1,0,.4],n:.6})],
['Inlet valve','Stop even the slight leakage through the guide vanes.',
 st('Close the main valve','Unlock it and close the valve body by weight or oil pressure. In still water little force is needed.','Main valve fully closed',['va','rot'],4,{lk:[0,0,.12],va:[0,.12,1],n:.38}),
 st('Seat the seal and lock','Press the seal on the valve body to stop leakage and insert the locking pin.','Seal seated and locked',['va','rot'],2.4,{sl:[1,0,.5],lk:[1,.5,1],eq:[.15,.4,1],n:.28})],
['Braking','Long running at low speed damages the bearing, so stop quickly.',
 st('Apply the brakes','Press them on after the speed falls to about 20 to 30%. Applied at high speed, they are damaged by frictional heat.','Speed about 5% or less',['br','rot'],3.5,{br:[1,0,.2],n:[.04,.1,1]}),
 st('Confirm that rotation has stopped','Confirm complete standstill with the speed detector.','Speed 0%',['rot'],2,{n:0})],
['Stopped','Stop the auxiliaries in turn and prepare for the next start.',
 st('Stop the high-pressure oil pump','With rotation stopped, the bearing no longer needs high-pressure oil.','High-pressure oil pump stopped',['hp'],2,{hp:0}),
 st('Stop cooling water and the oil pressure pump','Stop the cooling water after the equipment cools. Leave pressure in the oil tank for the next start and for emergencies.','Shutdown complete',['cw','oil'],2.8,{cw:[0,0,.5],oil:[0,.5,1],eq:0})]];
const flat=b=>b.flatMap((p,i)=>p.slice(2).map((s,j)=>({...s,ph:i,k:j})));
const SQ={up:['Start (standstill → load)',flat(UPB),S0,UPB],down:['Stop (load → disconnect → standstill)',flat(DNB),ON,DNB]};
const UP=SQ.up[1];
let seen='',m0={},k='up',P=player(UP,S0),f=0,rot=0,last=0,spd=1;
const W='#4fb3c9',INK='#d8e8e8';
const BOX={cw:[14,34,92,112],oil:[111,34,92,112],hp:[208,34,92,112],br:[352,206,166,34],by:[112,322,108,46],va:[114,372,104,112],gv:[356,388,158,60],rot:[344,122,182,84],ex:[560,246,158,124],syn:[640,18,150,134],cb:[660,158,74,62],ie:[738,300,96,62],cas:[284,374,302,84],pq:[822,104,146,150]};
function plant(S){const t=(x,y,s,a='middle',c='')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="14" ${c}>${s}</text>`,ln=(d,c=INK,w=3,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`,fl=S.g*S.eq;
  const act=SQ[k][1][P.i].dev,pulse=.55+.45*Math.sin(f*6);let s='';
  const pump=(x,n,v,c)=>`<circle cx="${x}" cy="76" r="27" fill="#114b54" stroke="${v>.5?'#58c98a':INK}" stroke-width="3"/><g transform="rotate(${v>.02?f*300*v:0} ${x} 76)">${[0,120,240].map(a=>`<path d="M${x} 76q14 -8 10 -22q-14 2 -10 22" fill="${v>.5?'#58c98a':'#7f9a9c'}" transform="rotate(${a} ${x} 76)"/>`).join('')}</g>${t(x,122,n)}${t(x,139,v>.5?'Operation':'Stopped','middle','class="d"')}`;
  s+=pump(60,'Water pump',S.cw)+pump(157,'Oil pump',S.oil)+pump(254,'HP oil pump',S.hp);
  s+=ln('M281 76H392',S.hp>.5?'#ffc08f':'#3b6a70',4,S.hp>.5?`stroke-dasharray="8 6" stroke-dashoffset="${-f*40}"`:'');
  s+=`<rect x="0" y="396" width="166" height="40" fill="${W}" opacity=".85"/><rect x="166" y="396" width="160" height="40" fill="${W}" opacity="${.12+.73*S.eq}"/>`+ln('M0 392H330M0 440H330',INK,5);
  for(const x of[326,544])s+=`<circle cx="${x}" cy="416" r="36" fill="${W}" fill-opacity="${.12+.73*S.eq}" stroke="${INK}" stroke-width="5"/>`;
  s+=`<rect x="356" y="396" width="158" height="38" fill="${W}" opacity="${.12+.73*S.eq}"/>`;
  s+=`<path d="M396 440L376 540H494L474 440Z" fill="${W}" opacity=".35"/>`+ln('M396 440L376 540M474 440L494 540',INK,5);
  if(fl>.01){const o=Math.min(.95,.35+fl),da=`stroke-dasharray="14 18" stroke-dashoffset="${-f*(60+260*fl)}" opacity="${o}"`;s+=ln('M0 416H130M200 416H362','#fff',4,da)+ln('M548 416H508','#fff',4,da)+[404,435,466].map(x=>ln(`M${435+(x-435)*.8} 446L${435+(x-435)*1.4} 536`,'#fff',4,da)).join('')}
  s+=ln('M122 392V344H210V392',S.by>.05?W:'#3b6a70',8)+(S.by>.05&&S.eq<.99?ln('M122 392V344H210V392','#fff',3,`stroke-dasharray="7 9" stroke-dashoffset="${-f*60}"`):'')+`<circle cx="166" cy="344" r="13" fill="#08111c" stroke="${INK}" stroke-width="2.5"/><path d="M157 344h18" stroke="${S.by>.5?'#58c98a':'#ff7a5f'}" stroke-width="5" transform="rotate(${90*(1-S.by)} 166 344)"/>`;
  s+=`<circle cx="166" cy="416" r="30" fill="none" stroke="${INK}" stroke-width="3"/><ellipse cx="166" cy="416" rx="24" ry="6.5" fill="${S.va>.97?'#58c98a':S.va<.03?'#ff7a5f':'#ffc08f'}" transform="rotate(${90*(1-S.va)} 166 416)"/>`+t(166,478,`Inlet valve ${(S.va*100).toFixed(0)}%`)+t(224,350,'Bypass valve','start');
  s+=`<rect x="426" y="60" width="18" height="340" fill="#cfd8d8"/>`+(S.n>.004?[0,180].map(o=>{const a=((rot+o)%360)*RAD;return Math.sin(a)>.1?`<path d="M${435-Math.cos(a)*8} 218V380" stroke="#5c7a7e" stroke-width="${1+2*Math.sin(a)}"/>`:''}).join(''):'');
  const bl=Array.from({length:7},(_,i)=>{const a=((rot+i*360/7)%360)*RAD,c=-Math.cos(a);return Math.sin(a)>0?`<path d="M${435+c*44} 398Q${435+c*50} 420 ${435+c*30} 440" fill="none" stroke="#6e5518" stroke-width="3"/>`:''}).join('');
  s+=`<path d="M388 396H482L470 442H400Z" fill="#d9b25c" stroke="${INK}" stroke-width="2"/>${bl}`;
  const ga=80-72*Math.min(1,S.g/.8);for(const[x,m]of[[372,1],[498,-1]])s+=`<rect x="${x-11}" y="411" width="22" height="9" rx="4" fill="#ffd9cd" transform="rotate(${m*ga} ${x} 415)"/>`;s+=t(526,478,`Guide vanes ${(S.g*100).toFixed(0)}%`,'start')+t(435,384,'','middle')+t(510,530,'Draft tube','start','class="d"');
  s+=`<rect x="306" y="124" width="32" height="80" fill="#7d9496"/><rect x="532" y="124" width="32" height="80" fill="#7d9496"/><rect x="312" y="112" width="20" height="104" rx="6" fill="#e79a68"/><rect x="538" y="112" width="20" height="104" rx="6" fill="#e79a68"/><rect x="346" y="130" width="178" height="68" fill="#2b6d76" stroke="${INK}" stroke-width="2"/>`;
  for(let i=0;i<12;i++){const a=((rot+i*30)%360)*RAD;if(Math.sin(a)<=.04)continue;const x=435-Math.cos(a)*84,w=26*Math.sin(a);s+=`<rect x="${x-w/2}" y="134" width="${w}" height="60" fill="${S.v>.05||S.fb>.5?(i%2?'#4aa3e0':'#ff7a5f'):'#8fa3a5'}" stroke="#08111c"/>`}
  s+=t(296,170,'Stator','end','class="d"')+`<rect x="396" y="64" width="78" height="16" fill="#cfd8d8"/><rect x="390" y="${82-2*S.hp}" width="90" height="15" fill="${S.hp>.5?'#ffc08f':'#7d9496'}" transform="translate(0 ${2*S.hp})"/>`+t(486,84,'Thrust bearing','start');
  for(const x of[366,488])s+=`<rect x="${x}" y="${216-12*S.br}" width="22" height="9" fill="${S.br>.5?'#ff7a5f':'#8fa3a5'}"/><rect x="${x+6}" y="${224-12*S.br}" width="10" height="${10+12*S.br}" fill="#8fa3a5"/>`;s+=t(340,232,'Brakes','end')+t(340,249,S.br>.5?'Applied':'Released','end','class="d"');
  const lv=S.v>.05,cb=S.cb>.5,cu=c=>c?'#ffa56e':'#4f6f74';s+=ln('M564 176H676',cu(lv),5)+ln('M716 176H846',cu(true),5)+ln(cb?'M676 176H716':'M676 176L710 154',cu(lv),5)+`<circle cx="676" cy="176" r="5" fill="${INK}"/><circle cx="716" cy="176" r="5" fill="${INK}"/>`+t(696,208,'52 '+(cb?'On':'Off'))+`<circle cx="768" cy="176" r="18" fill="#08111c" stroke="#ffa56e" stroke-width="3"/><circle cx="790" cy="176" r="18" fill="none" stroke="#ffa56e" stroke-width="3"/>`+ln('M848 110V242','#f2f8f7',8)+t(862,124,'Grid','start');
  if(S.p>.01)s+=ln('M570 176H842','#fff',3,`stroke-dasharray="10 16" stroke-dashoffset="${-f*(30+190*S.p)}"`);
  s+=t(862,176,`P ${(S.p*100).toFixed(0)}%`,'start','class="v"')+t(862,200,`Q lagging ${(S.q*100).toFixed(0)}%`,'start','class="v"');
  s+=`<circle cx="715" cy="76" r="46" fill="#0b1724" stroke="${INK}" stroke-width="3"/><path d="M715 30V42" stroke="#58c98a" stroke-width="5"/>`+(S.v>.9?`<path d="M715 84V44" stroke="${Math.abs(S.ph)<4?'#58c98a':'#ff7a5f'}" stroke-width="4" stroke-linecap="round" transform="rotate(${S.ph+(P.i===8&&k==='up'?0:0)} 715 76)"/>`:'')+t(715,142,'Synchroscope');
  const ex=S.fb>.5;s+=ln('M612 176V258',cu(lv),3)+`<circle cx="612" cy="268" r="11" fill="#08111c" stroke="${cu(lv)}" stroke-width="3"/><circle cx="612" cy="282" r="11" fill="none" stroke="${cu(lv)}" stroke-width="3"/>`+ln('M612 293V314',cu(lv),3)+`<rect x="574" y="314" width="76" height="46" rx="4" fill="#114b54" stroke="${INK}"/><path d="M590 326v22l20-11zM612 325v24" fill="${ex?'#ff7a5f':'#8fa3a5'}" stroke="${ex?'#ff7a5f':'#8fa3a5'}" stroke-width="3"/>`+t(656,330,'Thyristor','start')+t(656,347,'Exciter','start')+ln('M574 337H582M574 337H572V302'+(ex?'V276':'L560 280')+'M572 276V50H446',ex?'#ff7a5f':'#4f6f74',3)+t(656,284,`41 ${ex?'On':'Off'}`,'start')+`<rect x="422" y="42" width="26" height="14" fill="#e79a68"/>`+t(414,54,'Slip rings','end','class="d"');
  const ie=S.ie>.5;s+=`<rect x="744" y="318" width="84" height="38" rx="4" fill="#114b54" stroke="${ie?'#ffc08f':INK}" stroke-width="${ie?3:1.5}"/>`+t(786,334,'Initial exc.')+t(786,350,ie?'Closed':'Off','middle','class="d"')+ln('M744 354H650',ie?'#ffc08f':'#3b6a70',3,ie?`stroke-dasharray="8 6" stroke-dashoffset="${f*50}"`:'');
  s+=`<rect x="${197+10*(1-S.lk)}" y="412" width="14" height="8" fill="${S.lk>.5?'#ffc08f':'#8fa3a5'}"/><circle cx="166" cy="416" r="34" fill="none" stroke="${S.sl>.5?'#ffc08f':'#3b6a70'}" stroke-width="3" stroke-dasharray="5 4"/>`;
  if(S.v>.9&&!cb)s+=t(802,58,`Voltage diff. ${S.dv.toFixed(1)}%`,'start','class="v"')+t(802,80,`Frequency diff. ${S.df.toFixed(2)} Hz`,'start','class="v"');
  const busy=P.on&&P.t<SQ[k][1][P.i].d;for(const d of act){const b=BOX[d],o=still||!busy?.16:.06+.3*pulse;s+=`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="9" fill="#ff6a4a" fill-opacity="${o.toFixed(2)}" stroke="#ff8f78" stroke-width="4" stroke-opacity="${still||!busy?1:(.35+.65*pulse).toFixed(2)}"/>`}
  const ph=SQ[k][3][SQ[k][1][P.i].ph][0];s+=`<rect x="640" y="462" width="330" height="76" rx="8" fill="${busy?'#d1341b':'#114b54'}"/><text x="656" y="492" font-size="20" font-weight="700" style="fill:#fff">${ph}</text><text x="656" y="521" font-size="16" style="fill:#fff">${SQ[k][1][P.i].n}</text><text x="956" y="492" text-anchor="end" font-size="14" style="fill:#fff">${busy?'In progress':P.t>=SQ[k][1][P.i].d?'Done':'Pause'}</text>`;
  return s}
const M=[['n','Speed',1.1],['v','Terminal voltage',1.1],['p','Active power',1],['q','Reactive power (lagging)',1],['g','Guide vane opening',1],['eq','Casing pressure',1]];
$('q-met').innerHTML=M.map(([i,n])=>`<div><span>${n}</span><b id="qv-${i}"></b><i><u id="qb-${i}"></u></i></div>`).join('');
let tr=null;function trend(){const steps=SQ[k][1],p=player(steps,SQ[k][2]),T=steps.reduce((a,s)=>a+s.d,0),c={n:[],v:[],p:[],g:[]};let t=0;steps.forEach((s,i)=>{for(let j=0;j<=12;j++){p.go(i,j/12);for(const q in c)c[q].push([t+s.d*j/12,p.S[q]*100])}t+=s.d});tr={c,T}}
function chart(){if(!$('q-tr').clientWidth)return;const L=SQ[k][1],B=SQ[k][3],at=i=>L.slice(0,i).reduce((a,s)=>a+s.d,0),x=at(P.i)+Math.min(P.t,L[P.i].d),b=B.map((_,i)=>at(L.findIndex(s=>s.ph===i))),e=[...b,tr.T],mid=b.map((v,i)=>(v+e[i+1])/2),c=L[P.i].ph;
  plot($('q-tr'),{x:[0,tr.T],y:[0,118],xt:mid,xf:v=>$('q-tr').clientWidth<560?mid.indexOf(v)+1:B[mid.indexOf(v)][0],yt:[0,50,100],xl:'Stage (time is compressed)',yl:'Ratio to rating [%]',h:innerWidth<901?150:Math.round(clamp(innerHeight*.2,150,200)),hover:false,fill:[{d:[[e[c],0],[e[c+1],0],[e[c+1],118],[e[c],118]],c:'--red'}],s:[...b.slice(1).map(v=>({d:[[v,0],[v,118]],c:'--line',n:'',w:1.5})),{d:tr.c.n,c:'--c1',n:''},{d:tr.c.v,c:'--c2',n:'',dash:1},{d:tr.c.g,c:'--c3',n:'',w:2},{d:tr.c.p,c:'--c4',n:'',w:3.5},{d:[[x,0],[x,118]],c:'--red',n:'',w:2.5}]})}
const DV=[['cw','Water pump','Operation','Stopped'],['oil','Oil pump','Operation','Stopped'],['hp','HP oil pump','Operation','Stopped'],['br','Brakes','Applied','Released'],['by','Bypass valve','Open','Closed'],['va','Main (inlet) valve','Fully open','Fully closed'],['sl','Main valve seal','Seated','Released'],['lk','Main valve lock','Locked','Released'],['gl','Guide vane lock','Locked','Released'],['g','Guide vanes','Open','Fully closed'],['fb','Field breaker 41','On','Off'],['ie','Initial exc.','On','Off'],['av','AVR','Auto','Off'],['cb','Breaker 52','On','Off']];
$('q-dev').innerHTML=DV.map(([i,n])=>`<div id="d-${i}"><i></i><span>${n}</span><em></em></div>`).join('');
function devs(S,x,busy){for(const[i,,a,b]of DV){const e=$('d-'+i),mv=busy&&x.to[i]!==undefined,v=S[i];e.className=mv?'mv':v>.5||i==='g'&&v>.01?'on':'';e.lastChild.textContent=i==='g'&&v>.01?(v*100).toFixed(0)+'%':v>.02&&v<.98?(v*100).toFixed(0)+'%':v>.5?a:b}}
let shown='';function draw(){const S=P.S,L=SQ[k][1],B=SQ[k][3],x=L[P.i],end=P.t>=x.d,busy=P.on&&!end,fin=end&&!P.on;
  if(seen!==k+P.i){seen=k+P.i;const h=$('q-plant').parentElement,b=x.dev.map(d=>BOX[d][0]+BOX[d][2]/2);if(b.length&&h.scrollWidth>h.clientWidth+4)h.scrollTo({left:b.reduce((p,q)=>p+q,0)/b.length/980*h.scrollWidth-h.clientWidth/2,behavior:still?'auto':'smooth'})}
  if(!SYS.on){if(SYS.flat)$('q-plant').innerHTML=plant(S)}else if(still)SYS.tick(0,S);for(const[i,,m]of M){$('qv-'+i).textContent=(S[i]*100).toFixed(0)+'%';$('qb-'+i).style.width=clamp(S[i]/m*100,0,100)+'%'}devs(S,x,busy);
  const nPh=i=>B[i].length-2,key=[k,P.i,busy,fin].join();
  [...$('q-ph').children].forEach((b,i)=>{const u=b.querySelector('u'),c=i<x.ph||fin&&P.i===L.length-1?1:i>x.ph?0:(x.k+clamp(P.t/x.d,0,1))/nPh(i);u.style.width=c*100+'%'});
  if(key!==shown){shown=key;const last=fin&&P.i===L.length-1;
    [...$('q-ph').children].forEach((b,i)=>{const d=i<x.ph||last,n=i===x.ph&&!last;b.className=d?'done':n?'now'+(P.on?' go':''):'';b.querySelector('small').textContent=d?'Done':n?`Step ${x.k+1} / ${nPh(i)}`:`${nPh(i)} steps`;if(n){const g=$('q-ph');if(g.scrollWidth>g.clientWidth)g.scrollTo({left:b.offsetLeft-g.offsetLeft-g.clientWidth/2+60,behavior:still?'auto':'smooth'})}});
    const p=B[x.ph],o=L.findIndex(s=>s.ph===x.ph);$('q-steps').innerHTML=`<h3>Steps: ${p[0]}</h3><p>${p[1]}</p>`+p.slice(2).map((s,i)=>{const d=i<x.k||i===x.k&&fin;return`<button data-i="${o+i}" class="${d?'done':i===x.k?'now'+(P.on?' go':''):''}">${s.n}<em>${d?'Done':i===x.k?(P.on?'In progress':'Here'):''}</em></button>`}).join('');
    $('q-say').innerHTML=`<h3>${x.n}</h3><p>${x.x}</p><p class="note"><b>Condition to proceed</b>: ${x.c}</p>`;$('q-play').textContent=P.on?'Pause':last?'Play again':'Play';$('q-prev').disabled=P.i===0;$('q-next').disabled=P.i===L.length-1}
  chart();window.__sqd?.()}
function setK(n){k=n;P=player(SQ[n][1],SQ[n][2]);P.go(0);trend();shown='';$('q-ph').innerHTML=SQ[n][3].map((p,i)=>`<button data-p="${i}"><span><b>${p[0]}</b><small></small></span><i><u></u></i></button>`).join('');$('q-sel').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===n))}
$('q-sel').innerHTML=Object.keys(SQ).map(n=>`<button data-k="${n}">${SQ[n][0]}</button>`).join('');
const jump=(i,on)=>{P.go(i,still&&!on?1:0);P.on=on;draw()};
$('q-sel').onclick=e=>{const n=e.target.dataset.k;if(n){setK(n);P.on=!still;draw()}};$('q-steps').onclick=e=>{const b=e.target.closest('button');if(b)jump(+b.dataset.i,!still)};$('q-ph').onclick=e=>{const b=e.target.closest('button');if(b)jump(SQ[k][1].findIndex(s=>s.ph===+b.dataset.p),!still)};
$('q-prev').onclick=()=>jump(P.i-1,!still);$('q-next').onclick=()=>jump(P.i+1,!still);
$('q-play').onclick=()=>{const l=SQ[k][1].length-1;if(P.on)P.on=false;else{if(P.i===l&&P.t>=SQ[k][1][l].d)P.go(0);P.on=true}draw()};
$('q-spd').onclick=()=>{spd=spd===1?2:spd===2?.5:1;$('q-spd').textContent='Speed '+spd+'×'};
setK('up');
const vis=()=>cur==='sequence';
function loop(t){if(!vis()){last=0;return}requestAnimationFrame(loop);const dt=last?Math.min(.05,(t-last)/1000):0;last=t;const was=P.on;P.tick(dt*spd);if(!still){f+=dt;rot+=dt*P.S.n*200}else if(was)rot+=dt*P.S.n*60;if(SYS.on&&!still)SYS.tick(dt,P.S);if(was||!still)draw();
  const q=P.S,live=!still||P.on;SND.set(live?{flow:q.g*q.eq+(q.by>.05&&q.eq<.99?.25:0),hum:q.v*.8,speed:q.n,pump:(q.cw+q.oil)/2,hp:q.hp,brake:q.br>.5&&q.n>.01?1:0,oil:P.on&&q.va>.02&&q.va<.98?1:0}:{});const c=q.cb>.5,x=q.fb>.5;if(m0.i===k&&P.on){if(m0.c!==c)SND.hit('breaker');if(m0.x!==x)SND.hit('relay');if(m0.va<.99&&q.va>=.99||m0.va>.01&&q.va<=.01)SND.hit('valve')}m0={i:k,c,x,va:q.va}}
let first=true;onShow.sequence=()=>{if(first&&!still)P.on=true;first=false;draw();requestAnimationFrame(loop)};
addEventListener('resize',()=>{if(vis())draw()});
window.__q={get st(){return{k,i:P.i,t:P.t,on:P.on,x:SQ[k][1][P.i],B:SQ[k][3],L:SQ[k][1]}},film:(i,t)=>{P.go(i,t);P.on=t<1;draw()},S:()=>P.S,redraw:draw,setK,go:(i,t)=>{P.on=false;P.go(i,t);draw()},SQ}}
