const DEVNO=`1|Master controller / switch|Gives one command to start or stop the main equipment. In hydropower, the one-touch start-stop switch|1
2|Time-delay starting or closing relay|Gives time before an action. Its opposite is 62|1
3|Control switch|Operates equipment by hand. Also used for reset switches|1
4|Master control circuit contactor / relay|Operates when start conditions are met and enables automatic operation|1
5|Stopping switch / relay|Stops equipment. The normal stop command|1
6|Starting circuit breaker / contactor|Connects a machine to its starting circuit|0
7|Adjusting switch|Raises or lowers the output or voltage setting|1
8|Control power switch|Switches the control circuit power|1
9|Field reversing switch / contactor|Reverses the field current|0
10|Sequence switch / program controller|Sets the order of starting or stopping|0
11|Test switch / relay|Tests equipment operation|0
12|Overspeed switch / relay|Operates when speed rises too far after load rejection. An emergency stop condition|1
13|Synchronous-speed switch / relay|Operates near synchronous speed. A condition for starting excitation|1
14|Underspeed switch / relay|Operates at low speed. A condition for applying the brakes|1
15|Speed adjusting device|Adjusts the speed of a rotating machine. Prime mover governing is 65|0
16|Pilot wire monitoring relay|Detects a pilot wire fault|0
17|Pilot wire relay|Used for protection over pilot wires|0
18|Accelerating / decelerating contactor or relay|Advances the stages of acceleration or deceleration|0
19|Starting-to-running transition contactor / relay|Switches equipment from starting to running|0
20|Auxiliary valve|Main valves of auxiliaries, such as solenoid valves for cooling water and pressure oil|1
21|Main machine valve|Main valve of the main machine. The turbine inlet valve|1
22|Earth leakage breaker / contactor / relay|Opens a circuit on earth leakage|0
23|Temperature control device / relay|Keeps temperature within a range|0
24|Tap changer|Changes transformer taps|0
25|Synchronism-check device|Detects agreement of voltage, frequency and phase. A condition for paralleling|1
26|Static equipment temperature switch / relay|Temperature of static equipment such as transformers. Rotating machines are 49|1
27|AC undervoltage relay|Operates on low AC voltage. Overvoltage is 59|1
28|Alarm device|Gives alarms. Bells and buzzers|1
29|Fire extinguishing device|Extinguishes fire in generators and transformers|1
30|Status / fault indicator|Shows operating status and faults|1
31|Field changing breaker / switch|Changes the field circuit or excitation level. Sometimes used for initial excitation|1
32|DC reverse current relay|Operates when DC flows in reverse|0
33|Position switch / detector|Detects position: guide vane opening, oil level (33Q), water level (33W)|1
34|Motor-operated sequence controller|Advances the start or stop sequence by motor|0
35|Brush operating / slip ring short-circuiting device|Lifts brushes or short-circuits slip rings|0
36|Polarity relay|Operates according to polarity|0
37|Undercurrent relay|Operates when current is too low|0
38|Bearing temperature switch / relay|Operates on bearing overheating. Temperature rises when cooling water is short|1
39|Mechanical abnormality monitor / switch|Detects mechanical trouble such as shaft vibration|1
40|Field current / loss-of-field relay|Detects loss of field|1
41|Field circuit breaker / switch|Applies or removes excitation|1
42|Running circuit breaker / contactor|Connects a machine to its running circuit|0
43|Control circuit transfer switch / contactor|Switches automatic/manual, remote/local and so on|1
44|Distance relay|Operates on the impedance to the fault. Line protection|1
45|DC overvoltage relay|Operates on DC overvoltage|0
46|Negative-sequence / phase-balance current relay|Prevents rotor overheating by negative-sequence current|1
47|Open-phase / phase-sequence voltage relay|Operates on an open phase or wrong phase sequence|0
48|Incomplete sequence relay|Operates when starting or stopping does not finish within a set time|1
49|Rotating machine temperature switch / overload relay|Operates on overheating of the stator winding and so on. Static equipment is 26|1
50|Short-circuit / ground-fault selective relay|Selects and opens the faulted circuit|0
51|AC overcurrent / ground overcurrent relay|Operates on AC overcurrent. DC is 76|1
52|AC circuit breaker / contactor|Switches and interrupts AC circuits. Used to parallel the generator|1
53|Exciter relay|Operates when excitation is established, for example|0
54|High-speed circuit breaker|Interrupts DC circuits at high speed|0
55|Automatic power factor regulator / relay|Keeps the power factor within a range|1
56|Slip detector / out-of-step relay|Detects loss of synchronism|1
57|Automatic current regulator / current relay|Keeps current within a range|0
59|AC overvoltage relay|Operates on AC overvoltage. Undervoltage is 27|1
60|Voltage balance regulator / relay|Operates on the voltage difference between two circuits|0
61|Current balance regulator / relay|Operates on the current difference between two circuits|0
62|Time-delay stopping or opening relay|Gives time before stopping or opening. Its opposite is 2|1
63|Pressure switch / relay|Operates on low oil pressure in the pressure tank, for example|1
64|Ground overvoltage relay|Operates on zero-sequence voltage during a ground fault|1
65|Governing device|Adjusts prime mover speed. GOV|1
66|Notching relay|Switches a contact on and off periodically|0
67|AC power directional / ground directional relay|Operates on the direction of power or ground-fault current. Detects reverse power|1
68|Contamination detector|Detects water mixed into oil, for example|1
69|Flow switch / relay|Operates on loss of cooling water, for example|1
70|Rheostat|Varies resistance. Field rheostat|0
71|Rectifier device failure detector|Detects failure of thyristors in the exciter and so on|1
72|DC circuit breaker / contactor|Switches and interrupts DC circuits. AC is 52|1
73|Short-circuiting breaker / contactor|Short-circuits a resistor, for example|0
74|Regulating valve|Adjusts fluid flow|0
75|Braking device|Brakes that stop the machine|1
76|DC overcurrent relay|Operates on DC overcurrent. AC is 51|0
77|Load adjusting device|Adjusts the load. Also used for load limiting|1
78|Carrier phase comparison relay|Compares the phase of currents at both ends of the protected section|0
79|AC reclosing relay|Controls reclosing of AC circuits. DC is 82|0
80|DC undervoltage relay|Operates on low DC voltage. Monitors control power|1
81|Governor drive|Drives the governor|0
82|DC reclosing relay|Controls reclosing of DC circuits|0
83|Selector switch / contactor / relay|Selects a source or device|0
84|Voltage relay|Operates at a set voltage|1
85|Signal relay|Operates on transmitted or received signals|0
86|Lockout relay|Operates on a serious fault and prevents restarting until reset by hand|1
87|Differential relay|Detects internal faults from the difference between current in and out|1
88|Auxiliary breaker / contactor|Runs auxiliaries. Pump contactors|1
89|Disconnector / load switch|Isolates a circuit. Operate 89 only after 52 is open|1
90|Automatic voltage regulator (AVR)|Keeps voltage within a range|1
91|Automatic power regulator / power relay|Keeps power within a range|0
92|Door / damper|Entrance doors and air dampers|0
94|Trip-free contactor / relay|Gives tripping priority even during closing|0
95|Automatic frequency regulator / frequency relay|Maintains frequency or operates at a set frequency|1
96|Internal fault detector for static equipment|Detects internal transformer faults. Buchholz relay and others|1
97|Runner|Runner blades of a Kaplan turbine and others|1
98|Coupling device|Couples two devices to transmit power|0
99|Automatic recorder|Oscillographs and fault recorders|0`.split('\n').map(l=>{const[a,b,c,d]=l.split('|');return{n:+a,t:b,x:c,h:d==='1'}});
{const NEAR=[[26,49,38,23],[27,59,80,45,84,64],[51,76,37,46,50],[41,31,40,53,9,70],[52,72,54,88,42,6,73],[65,77,15,81,90,95,91],[2,62,48],[12,13,14,15,39],[20,21,74,69,63],[87,44,67,56,46,40],[86,5,4,1,3],[25,56,47,36],[79,82],[71,96,68,39],[60,61,55,57],[10,34,19,18],[28,29,30,99],[89,52,42],[16,17,85,78],[75,98,97,35],[43,83,11,8,7],[33,39,63,69,68]];
for(const d of DEVNO)LOG.ti['n:'+d.n]=d.n+':'+d.t;
const rec=store.get('syncgen-dev',{}),by=new Map(DEVNO.map(d=>[d.n,d]));let mode='n',scope='h',q=null,done=false,streak=0,prev=0;
const pool=()=>scope==='a'?DEVNO:scope==='h'?DEVNO.filter(d=>d.h):DEVNO.filter(d=>rec[d.n]===0),sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function next(){let p=pool();if(!p.length){q=null;return draw()}const fresh=p.filter(d=>rec[d.n]!==1&&d.n!==prev);if(fresh.length&&Math.random()<.75)p=fresh;else if(p.length>1)p=p.filter(d=>d.n!==prev);
  const d=p[Math.floor(Math.random()*p.length)],near=sh([...new Set(NEAR.filter(g=>g.includes(d.n)).flat())].filter(n=>n!==d.n)),rest=sh(DEVNO.map(z=>z.n).filter(n=>n!==d.n&&!near.includes(n)));prev=d.n;
  q={d,m:mode==='x'?(Math.random()<.5?'n':'t'):mode,o:sh([d.n,...[...near.slice(0,3),...rest].slice(0,3)])};done=false;draw()}
function stat(){const ok=DEVNO.filter(d=>rec[d.n]===1).length,ng=DEVNO.filter(d=>rec[d.n]===0).length;$('n-st').textContent=`Numbers correct: ${ok} / ${DEVNO.length} · weak: ${ng} · streak: ${streak}`;$('n-bar').style.width=ok/DEVNO.length*100+'%';
  for(const[id,v]of[['n-mode',mode],['n-sc',scope]])$(id).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
  $('n-all').innerHTML=DEVNO.map(d=>`<tr><th>${d.n}</th><td><b>${d.t}</b>${d.x}</td><td style="color:var(${rec[d.n]===1?'--ok':'--red'});font-weight:700">${rec[d.n]===1?'○':rec[d.n]===0?'×':''}</td></tr>`).join('')}
function draw(){stat();if(!q){$('n-q').innerHTML='<p style="font-size:18px"><b>There are no weak numbers.</b></p><p>Switch the range to "Common in hydropower" or "All".</p>';return}
  const{d,m,o}=q;$('n-q').innerHTML=`<div class="plate${m==='n'?'':' tx'}">${m==='n'?d.n:d.t}</div><p class="ask">${m==='n'?'What device is this number?':'Which number is this device?'}</p><div class="opts">${o.map((n,i)=>`<button data-n="${n}"><kbd>${i+1}</kbd> ${m==='n'?by.get(n).t:n}</button>`).join('')}</div><div id="n-a" role="status"></div>`}
function answer(n){if(done||!q)return;done=true;const ok=n===q.d.n;rec[q.d.n]=ok?1:0;LOG.add('Device numbers','n:'+q.d.n,ok,q.d.n+':'+q.d.t);store.set('syncgen-dev',rec);streak=ok?streak+1:0;SND.hit(ok?'ok':'ng');
  $('n-q').querySelectorAll('[data-n]').forEach(b=>{const k=+b.dataset.n;b.className=k===q.d.n?'r':k===n?'w':'';if(q.m==='n')b.append(`(${k})`);else b.append(`:${by.get(k).t}`)});
  $('n-a').innerHTML=`<p class="res" style="color:var(${ok?'--ok':'--red'})">${ok?'Correct. ':'Incorrect.'}</p><p><b>${q.d.n}:${q.d.t}</b><br> ${q.d.x}.</p><button class="main" id="n-nx">Next question</button>`;stat();$('n-nx').focus({preventScroll:true})}
$('n-q').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='n-nx')next();else if(b.dataset.n)answer(+b.dataset.n)};
$('n-mode').onclick=e=>{const v=e.target.dataset.v;if(v){mode=v;next()}};$('n-sc').onclick=e=>{const v=e.target.dataset.v;if(v){scope=v;next()}};
addEventListener('keydown',e=>{if(cur!=='numbers'||!$('n-q').offsetParent||e.target.matches('input,select')||!q||done)return;const i=+e.key-1;if(i>=0&&i<4)answer(q.o[i])});
const view=()=>{const h=['#drill','#review','#mock'].includes(location.hash)?location.hash:'#exam';for(const[k,v]of[['#exam','e-exam'],['#drill','e-drill'],['#review','e-rev'],['#mock','e-mock']]){const e=$(v);if(e)e.hidden=k!==h}if(h==='#mock')window.__mk?.show();if(h==='#review')__d.review();$('e-tab').querySelectorAll('a').forEach(a=>a.hash===h?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
onShow.exam=view;addEventListener('hashchange',()=>{if(cur==='exam')view()});next();window.__n={DEVNO,next,only(n){const d=by.get(n),near=NEAR.filter(g=>g.includes(n)).flat().filter(z=>z!==n);q={d,m:'n',o:sh([n,...sh([...new Set([...near,27,52,65,87,12].filter(z=>z!==n))]).slice(0,3)])};done=false;draw()},q:()=>q,answer}}
