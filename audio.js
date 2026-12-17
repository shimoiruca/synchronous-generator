// 効果音。録音は使わず Web Audio で合成する。初期状態は無音
const SND=(()=>{let ac=null,N={},on=false,vol=store.get('syncgen-vol',.5),want={};
const Z={flow:0,hum:0,speed:0,rope:0,pump:0,hp:0,brake:0,oil:0};
function build(){ac=new(window.AudioContext||window.webkitAudioContext)();const m=N.m=ac.createGain(),cp=ac.createDynamicsCompressor();m.gain.value=0;m.connect(cp).connect(ac.destination);
  const buf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;N.buf=buf;
  const g=(v=0,to=m)=>{const x=ac.createGain();x.gain.value=v;x.connect(to);return x},f=(t,q,to,Q=1)=>{const x=ac.createBiquadFilter();x.type=t;x.frequency.value=q;x.Q.value=Q;x.connect(to);return x},ns=to=>{const s=ac.createBufferSource();s.buffer=buf;s.loop=true;s.connect(to);s.start()},os=(t,q,to)=>{const o=ac.createOscillator();o.type=t;o.frequency.value=q;o.connect(to);o.start();return o};
  // 水流(高めの水音+低い響き)。渦の振れ回りで音量が周期的に揺れる
  N.puls=g(1);N.flow=g(0,N.puls);N.ff=f('bandpass',700,N.flow,.5);ns(N.ff);N.low=g(0,N.puls);ns(f('lowpass',150,N.low));N.lfoG=g(0,N.puls.gain);N.lfo=os('sine',1.25,N.lfoG);
  // 発電機の電磁音(電源周波数の2倍)と回転音
  N.hum=g();const hl=f('lowpass',420,N.hum);N.h1=os('triangle',100,hl);const h2=g(.35,hl);N.h2=os('sawtooth',200,h2);N.rot=g();N.r1=os('sine',54,N.rot);
  N.pump=g();const pl=f('lowpass',500,N.pump);os('sawtooth',98,pl);os('square',147,g(.3,pl));N.hp=g();os('sawtooth',176,f('bandpass',700,N.hp,2));
  N.brake=g();ns(f('bandpass',2400,N.brake,7));N.oil=g();ns(f('highpass',3200,N.oil))}
const to=(p,v,t=.12)=>p.setTargetAtTime(v,ac.currentTime,t);
function apply(){if(!on||!ac)return;const s={...Z,...want};to(N.flow.gain,.3*s.flow);to(N.ff.frequency,450+900*s.flow);to(N.low.gain,.9*s.flow);to(N.lfoG.gain,.75*s.rope);to(N.hum.gain,.11*s.hum);to(N.h1.frequency,100*Math.max(.02,s.speed));to(N.h2.frequency,200*Math.max(.02,s.speed));to(N.rot.gain,.16*Math.min(1.4,s.speed));to(N.r1.frequency,54*Math.max(.05,s.speed));to(N.pump.gain,.035*s.pump);to(N.hp.gain,.07*s.hp);to(N.brake.gain,.28*s.brake);to(N.oil.gain,.05*s.oil)}
function burst(fr,type,g,dur,delay=0,Q=1){const t=ac.currentTime+delay,s=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain();s.buffer=N.buf;f.type=type;f.frequency.value=fr;f.Q.value=Q;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f).connect(a).connect(N.m);s.start(t,Math.random()*2,dur)}
function tone(fr,g,dur,delay=0,end=fr,type='sine'){const t=ac.currentTime+delay,o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);o.frequency.exponentialRampToValueAtTime(end,t+dur);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.006);a.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(a).connect(N.m);o.start(t);o.stop(t+dur+.02)}
const H={click(){burst(2600,'bandpass',.22,.03)},relay(){burst(1800,'bandpass',.5,.04);burst(1300,'bandpass',.35,.05,.05)},breaker(){tone(95,1,.3,0,38);burst(900,'bandpass',1.1,.1);burst(2600,'bandpass',.5,.18,.03)},valve(){tone(70,.8,.4,0,42);burst(400,'lowpass',.7,.2)},ok(){tone(660,.22,.16);tone(880,.22,.3,.12)},ng(){tone(230,.22,.3,0,170,'triangle')},alarm(){for(let i=0;i<3;i++)tone(780,.16,.16,i*.24,780,'square')},fault(){burst(1400,'lowpass',1.2,.35);tone(60,.9,.5,0,32)}};
const ui=()=>{const b=$('snd');b.setAttribute('aria-pressed',on);b.textContent=on?'音 入':'音 切';$('snd-vol').hidden=!on};
function toggle(v=!on){on=v;try{if(on){if(!ac)build();ac.resume();to(N.m.gain,vol);apply()}else if(ac)to(N.m.gain,0,.04)}catch{on=false}ui()}
$('snd').onclick=()=>toggle();$('snd-vol').value=vol*100;$('snd-vol').oninput=e=>{vol=e.target.value/100;store.set('syncgen-vol',vol);if(ac&&on)to(N.m.gain,vol)};ui();
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():on&&ac.resume()});
addEventListener('hashchange',()=>{want={};apply()});
document.addEventListener('click',e=>{if(on&&e.target.closest('main button'))H.click()});
let tk=0;return{set(s){want=s;const n=performance.now();if(n-tk>60){tk=n;apply()}},hit(k){if(on&&ac&&!document.hidden)H[k]?.()},get on(){return on},get ac(){return ac},N}})();
