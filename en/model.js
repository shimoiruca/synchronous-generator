const LEVELS=[
 {k:'All',n:'Overall',y:2.1,d:23.5,t:'The whole plant',x:'Water enters the spiral casing from the side, turns the runner and leaves downward. The runner, shaft and rotor are one unit and turn at the same speed.',
  li:[['Why it is vertical','The generator sits well above the water and the floor area stays small.'],['Thrust','The thrust bearing carries both the weight of the rotating parts and the downward push of the water.']],go:['#theory','Learn theory and characteristics'],
  p:[['Slip rings, exciter cubicle',0,7.6,0],['Stator and rotor',-2.9,5.1,0],['Lower bearing',-.6,3.8,.4],['Casing inlet',2.9,.1,3.2,'in'],['Runner inlet',-.5,.1,1.6,'r1'],['Runner outlet',-.6,-1.05,.9,'r2'],['Draft tube outlet',5.6,-4.9,0,'out']]},
 {k:'5',n:'Generator floor',y:7.6,d:9.5,t:'Generator floor: excitation and control',x:'This floor sends DC to the rotor\'s field winding. DC from the thyristor cubicle passes through brushes and slip rings to the turning winding.',
  li:[['Slip rings and brushes','Carbon brushes press on two rings, positive and negative. Regular cleaning of dust and checks for uneven wear are essential.'],['Thyristor excitation cubicle','Rectifies the AC of the excitation transformer and changes the voltage on command from the AVR.'],['Speed sensing gear','Counts passing teeth and sends the speed to the governor.']],go:['#simulator','Operate the excitation and AVR'],
  p:[['Slip rings',0,7.55,.33],['Brush holder',-.6,7.4,0],['Speed sensing gear',0,8.25,.3],['Thyristor excitation cubicle',3.4,8.1,-1.8],['AVR cubicle',4.5,8.1,-.2],['Upper bracket',-2.2,6.35,0]]},
 {k:'4',n:'Generator',y:5.2,d:9.5,t:'Generator: stator and rotor',x:'The inner poles turn and three-phase voltage appears in the outer stator winding. Being a slow machine, it has many poles and a large-diameter salient-pole rotor.',
  li:[['Poles and field winding','24 poles. At 50 Hz it turns at 250 min⁻¹. The damper winding on the pole faces suppresses hunting.'],['Stator core and winding','Thin silicon steel sheets are stacked, and the armature winding sits in the slots.'],['Air coolers','Cools the air sent out by the rotor and returns it to the machine.'],['Thrust bearing','Supports the weight of the rotating parts and the water thrust on an oil film.']],go:['#t-principle','See the EMF equation'],
  p:[['Poles (field)',-1.5,5,1.9],['Stator core',-3,5,0],['Stator winding ends',-2.95,5.95,0],['Air coolers',3.3,5.2,1.9],['Thrust bearing',-.5,6.5,.5],['Rotor spokes',-.9,5,.5]]},
 {k:'3',n:'Lower bearing',y:3.7,d:8,t:'Lower bearing and brakes',x:'The lower bracket holds a guide bearing that limits sideways shaft movement. At shutdown the brakes are applied only after the speed is low.',
  li:[['Guide bearing','Segments around the shaft take the sideways force.'],['Brakes','Long running at low speed breaks the thrust bearing oil film, so the brakes press the rotor from below and stop it quickly.'],['Shaft coupling','Bolts together the generator shaft and turbine shaft.']],go:['#t-other','Learn about losses and phenomena'],
  p:[['Lower guide bearing',-.55,3.8,.55],['Lower bracket',-2.5,3.75,0],['Brakes',-1.9,4.08,0],['Shaft coupling',0,2.6,.55]]},
 {k:'2',n:'Turbine pit',y:1.9,d:12.5,tx:1.1,tz:.7,t:'Turbine pit: guide vane mechanism',x:'Governor oil pressure makes the servomotors turn the regulating ring and move all guide vanes at once. Check the motion with the opening slider.',
  li:[['Servomotor','Two hydraulic cylinders work as a push-pull pair.'],['Regulating ring','Links distribute the motion to 20 guide vanes.'],['Governor cubicle and oil pressure tank','Pressure oil is stored so the vanes can close even in a power failure.']],go:['#simulator','Operate the governor'],
  p:[['Regulating ring',-1.35,1.2,1.35],['Servomotor',1.21,1.2,-1.53],['Turbine bearing',0,1.15,.6],['Turbine shaft',0,2.1,.3],['Governor cubicle',.87,2.1,3.75],['Oil pressure tank',1.9,2.4,3.1]]},
 {k:'1',n:'Turbine',y:-.15,d:7.6,e:.13,t:'Turbine: casing and runner',x:'The casing narrows along its length and feeds water at equal speed all around. Water enters radially, turns between the blades and leaves axially.',
  li:[['Stay vanes','Fixed vanes that give the casing its strength.'],['Guide vanes','Their opening changes flow and output.'],['Runner','A Francis turbine is a reaction turbine; its blades receive both the pressure and the velocity of the water.'],['Range of use','Medium to high head, about 40 to 500 m.']],go:['#t-power','Go to power and load angle'],
  p:[['Casing',-2.86,.78,0],['Stay vanes',.17,.05,2.1],['Guide vanes',.15,.25,1.82],['Runner blades',-.85,-.25,.95],['Head cover',-1.2,.55,.6],['Casing inlet',2.9,.1,1.6,'in'],['Runner inlet',-.4,.2,1.6,'r1'],['Runner outlet',-.6,-1,1,'r2']]},
 {k:'B',n:'Draft tube',y:-2.75,d:9.6,tx:1.1,t:'Draft tube',x:'Its widening section slows the flow and recovers the outlet velocity as pressure. The drop from the runner to the tailwater can also be used.',
  li:[['Cavitation','If the pressure at the runner outlet falls too far, bubbles form and damage the blades when they collapse. Limiting the draft head prevents this.'],['Swirling flow','As you move the opening, the flow changes from a helical vortex (forward swirl) to no swirl and then to an axisymmetric vortex (reverse swirl). Compare it with the velocity triangle at the lower left.'],['Draft tube air pipe','Admits air just below the runner to suppress vortex precession. Use the buttons below to try different shapes and valve actions.']],go:['#rel','See the relation to opening in the charts below'],
  p:[['Runner outlet',-.55,-1.1,.95,'r2'],['Dead-water core',0,-2.3,0,'core'],['Air pipe',-.9,-1.55,-.1,'air'],['Air valve',-2.1,-1.55,-.25,'valve'],['Elbow',.9,-4.7,-.6],['Draft tube outlet',5.9,-4.9,0,'out']]}];

$('path').innerHTML=[
 ['Penstock','Water from a height arrives with pressure and velocity. $P=9.8QH\\eta$ [kW]','M2 12H198M2 46H198M24 29H74l-9-6m9 6l-9 6M110 29h50l-9-6m9 6l-9 6'],
 ['Turbine','The blades turn the water, and the reaction turns the shaft. $T=P/\\omega$','M100 29m-25 0a25 25 0 1 0 50 0a25 25 0 1 0-50 0M100 29q4-16 18-18M100 29q16 4 18 18M100 29q-4 16-18 18M100 29q-16-4-18-18'],
 ['Rotor','The DC-excited poles turn and make a rotating field. $N_s=120f/p$','M100 29m-25 0a25 25 0 1 0 50 0a25 25 0 1 0-50 0M94 4h12v12H94zM94 42h12v12H94zM75 23h12v12H75zM113 23h12v12h-12z'],
 ['Stator','Three-phase voltages 120° apart appear in the winding. $E_0=4.44k_wfn\\phi$',['0','120','240'].map(p=>'M'+range(4,196,48,x=>x.toFixed(0)+' '+(29-22*Math.sin(x/96*2*Math.PI-p*RAD)).toFixed(1)).join('L')).join('')]
].map(([n,t,d])=>`<div><svg viewBox="0 0 200 58" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="${d}" fill="none" stroke="var(--cu)" stroke-width="2.5"/></svg><b>${n}</b><p>${tex(t)}</p></div>`).join('');

{let level=0,view=null;
const lift=$('lift'),info=$('info');
lift.innerHTML=LEVELS.map((l,i)=>`<button data-i="${i}"><i>${l.k}</i><span>${l.n}</span></button>`).join('');
function setLevel(i){level=i;$('m-air').hidden=i!==6;$('m-airb').hidden=i===6;[...lift.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));const l=LEVELS[i];
  info.innerHTML=`<h2>${l.t}</h2><p>${l.x}</p><ul>${l.li.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join('')}</ul><a href="${l.go[0]}">${l.go[1]}</a>`;view?.(i)}
lift.onclick=e=>{const b=e.target.closest('button');if(b)setLevel(+b.dataset.i)};

const T=window.THREE;let R=null;
if(T)try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch{}
if(!R){$('nogl').hidden=false}
else{
const stage=$('stage'),scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,120);
stage.prepend(R.domElement);R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
scene.add(new T.HemisphereLight(0xe8fbff,0x5d7476,1.05));
const sun=new T.DirectionalLight(0xfff3e2,2.1);sun.position.set(-7,13,9);scene.add(sun);
const rim=new T.DirectionalLight(0x9fe4ee,.8);rim.position.set(9,4,-8);scene.add(rim);
const ctl=new T.OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.enablePan=false;ctl.enableZoom=false;ctl.minPolarAngle=.35;ctl.maxPolarAngle=1.95;

const COL={steel:[0xaebcbd,.62,.36],dark:[0x55666a,.5,.5],shaft:[0xd5dcdb,.75,.24],paint:[0x5d9ea6,.15,.5],iron:[0x7d8a8c,.45,.5],cu:[0xd0783a,.55,.38],conc:[0xb9b6aa,0,.95],draft:[0x0f3a45,.05,.9],cut:[0xdb3a20,.05,.65],cutc:[0xcf7a64,0,.95],blade:[0xd9b25c,.65,.3],vane:[0x8fd0d3,.45,.35],cab:[0xe7ebe6,.1,.5],dk:[0x1c2c30,.2,.5],oil:[0xc9a227,.3,.4]};
const mats=LEVELS.map(()=>({}));
const M=(l,c)=>mats[l][c]||(mats[l][c]=Object.assign(new T.MeshStandardMaterial({color:new T.Color(COL[c][0]).convertSRGBToLinear(),metalness:COL[c][1]*.7,roughness:COL[c][2],side:T.DoubleSide}),{userData:{o:1}}));
const fixed=new T.Group(),cutG=new T.Group(),fullG=new T.Group(),rotor=new T.Group();scene.add(fixed,cutG,fullG,rotor);
const Q=1.5*Math.PI,H=Math.PI/2; // 残す角度270°(a=-90°〜180°)
const mesh=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
const at=(r,a,y=0)=>[r*Math.cos(a),y,-r*Math.sin(a)];
function ring(l,c,prof,cc='cut'){
  const pts=prof.map(p=>new T.Vector2(...p)),cl=[...pts,pts[0]];
  mesh(new T.LatheGeometry(cl,72,0,Q),M(l,c),cutG);mesh(new T.LatheGeometry(cl,96),M(l,c),fullG);
  for(const a of[-H,Math.PI]){const m=mesh(new T.ShapeGeometry(new T.Shape(pts)),M(l,cc),cutG);m.rotation.y=a}
}
const box=(r1,r2,y1,y2)=>[[r1,y1],[r2,y1],[r2,y2],[r1,y2]];
const inCut=a=>{a=((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);return a>Math.PI+.01&&a<Q-.01};
function around(n,fn,a0=0){for(let i=0;i<n;i++){const a=a0+i*2*Math.PI/n;if(!inCut(a))fn(a,cutG);fn(a,fullG)}}
const bx=(l,c,w,h,d,g,r,a,y)=>{const o=mesh(new T.BoxGeometry(w,h,d),M(l,c),g,...at(r,a,y));o.rotation.y=a;return o};
const cyl=(l,c,r1,r2,y1,y2,g,x=0,z=0,s=40)=>mesh(new T.CylinderGeometry(r2,r1,y2-y1,s),M(l,c),g,x,(y1+y2)/2,z);
function surf(nu,nv,f,m,p){const v=[],ix=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)v.push(...f(i/nu,j/nv));
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;ix.push(a,b,a+1,b,b+1,a+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return mesh(g,m,p)}

ring(1,'conc',box(3.75,6.2,6.7,6.95),'cutc');
ring(2,'conc',box(4.25,4.6,3.5,6.7),'cutc');
ring(3,'conc',box(2.9,6.2,3.2,3.5),'cutc');
ring(4,'conc',box(2.65,3,1.4,3.2),'cutc');
ring(4,'conc',box(2.65,6.2,1.15,1.4),'cutc');
cyl(1,'shaft',.17,.17,6.9,8.15,rotor);
for(const y of[7.35,7.75]){cyl(1,'cu',.34,.34,y-.1,y+.1,rotor);cyl(1,'dk',.3,.3,y-.2,y-.1,rotor)}
cyl(1,'dark',.36,.36,8.15,8.28,rotor);for(let i=0;i<24;i++){const a=i*15*RAD,o=mesh(new T.BoxGeometry(.08,.13,.05),M(1,'steel'),rotor,...at(.39,a,8.215));o.rotation.y=a}
for(const a of[.5,2.2]){cyl(1,'steel',.04,.04,6.95,7.95,fixed,...[at(.75,a)[0],at(.75,a)[2]],10);for(const y of[7.35,7.75]){bx(1,'dk',.34,.13,.13,fixed,.55,a,y)}}
for(const a of[.9,2.6])bx(1,'cab',.3,.12,.1,fixed,.58,a,8.215);
[[.38,'cab',.95],[.63,'cab',.95],[.1,'cab',.8]].forEach(([a,c,w],i)=>{const o=new T.Group();fixed.add(o);o.position.set(...at(4.95,a,6.95));o.rotation.y=a+H;
  mesh(new T.BoxGeometry(w,1.75,.6),M(1,c),o,0,.875,0);const d=-.31;mesh(new T.BoxGeometry(w*.7,.35,.02),M(1,'dk'),o,0,1.4,d);
  for(let k=0;k<3;k++)mesh(new T.BoxGeometry(.1,.07,.03),M(1,k?'steel':'cut'),o,-w*.25+k*w*.25,1.08,d);for(let k=0;k<4;k++)mesh(new T.BoxGeometry(w*.7,.03,.02),M(1,'dark'),o,0,.25+k*.1,d)});
{const c=new T.CatmullRomCurve3([[4.1,7,-1.7],[2.6,6.99,-1.3],[1.2,7.02,-.7],[.66,7.35,-.36]].map(p=>new T.Vector3(...p)));mesh(new T.TubeGeometry(c,30,.045,8),M(1,'cu'),fixed)}
ring(1,'paint',box(.95,3.75,6.78,6.86));
cyl(2,'shaft',.32,.32,4.1,6.9,rotor);
cyl(2,'dark',.62,.62,4.45,5.55,rotor);cyl(2,'iron',2.1,2.1,4.35,4.45,rotor);
{const g=new T.LatheGeometry([[1.8,4.35],[2.12,4.35],[2.12,5.65],[1.8,5.65],[1.8,4.35]].map(p=>new T.Vector2(...p)),96);mesh(g,M(2,'iron'),rotor)}
for(let i=0;i<8;i++){const a=i*45*RAD;for(const y of[4.65,5.35])bx(2,'paint',1.3,.16,.2,rotor,1.22,a,y);bx(2,'paint',1.2,.7,.06,rotor,1.2,a,5)}
for(let i=0;i<24;i++){const a=i*15*RAD;bx(2,'iron',.3,1.2,.24,rotor,2.25,a,5);bx(2,'cu',.2,1.36,.4,rotor,2.25,a,5);bx(2,'steel',.09,1.26,.47,rotor,2.42,a,5);
  for(const k of[-.16,0,.16]){const o=mesh(new T.CylinderGeometry(.017,.017,1.36,6),M(2,'cu'),rotor,...at(2.465,a+k/2.46,5))}
  for(const y of[4.42,5.58])bx(2,'dark',.36,.05,.46,rotor,2.22,a,y)}
for(const y of[4.33,5.67])mesh(new T.TorusGeometry(2.46,.022,6,96),M(2,'cu'),rotor,0,y,0).rotation.x=H;
for(let i=0;i<12;i++){const a=i*30*RAD;const o=bx(2,'steel',.34,.14,.03,rotor,1.95,a,5.74);o.rotation.y=a+.5}
ring(2,'iron',box(2.66,3.2,4.4,5.6));
for(let k=0;k<5;k++)ring(2,'dark',box(2.655,3.215,4.6+k*.2,4.62+k*.2));
around(72,(a,g)=>{bx(2,'cu',.2,1.5,.07,g,2.76,a,5);for(const[y,s]of[[5.86,1],[4.14,-1]]){const o=mesh(new T.CylinderGeometry(.035,.035,.42,6),M(2,'cu'),g,...at(2.9,a+.05,y));o.rotation.set(0,a,0);o.rotateX(s*.75);o.rotateZ(-s*.35)}});
for(const y of[6.02,3.98])ring(2,'cu',box(2.95,3.06,y-.05,y+.05));
ring(2,'paint',box(3.42,3.5,3.95,6.15));for(const y of[4.4,5,5.6])ring(2,'paint',box(3.2,3.42,y-.03,y+.03));
around(6,(a,g)=>{const o=bx(2,'steel',.34,1.35,1.1,g,3.72,a,5);for(let k=0;k<9;k++)bx(2,'dark',.36,1.2,.02,g,3.72,a+(k-4)*.034,5)},30*RAD);
cyl(2,'shaft',.75,.75,6.3,6.42,rotor);cyl(2,'shaft',.5,.5,6.42,6.62,rotor);
ring(2,'paint',[[.5,5.98],[1.1,5.98],[1.1,6.72],[1.02,6.72],[1.02,6.06],[.5,6.06]]);
around(8,(a,g)=>{const o=bx(2,'cu',.36,.06,.3,g,.62,a,6.26);bx(2,'steel',.12,.16,.12,g,.62,a,6.14)},.2);
around(8,(a,g)=>{bx(2,'paint',2.4,.42,.12,g,2.3,a,6.42);bx(2,'paint',2.4,.05,.3,g,2.3,a,6.62)},0);
cyl(3,'shaft',.32,.32,2.75,4.1,rotor);cyl(3,'shaft',.62,.62,2.62,2.76,rotor);cyl(3,'shaft',.62,.62,2.46,2.6,rotor);
for(let i=0;i<12;i++){const a=i*30*RAD,p=at(.5,a);cyl(3,'dark',.045,.045,2.38,2.84,rotor,p[0],p[2],6)}
ring(3,'paint',[[.46,3.5],[.95,3.5],[.95,4],[.87,4],[.87,3.58],[.46,3.58]]);
around(8,(a,g)=>bx(3,'cu',.12,.3,.2,g,.42,a,3.8),.2);around(6,(a,g)=>bx(3,'paint',2.5,.4,.12,g,2.2,a,3.72),0);
around(6,(a,g)=>{const p=at(1.9,a);cyl(3,'dark',.13,.13,3.92,4.12,g,p[0],p[2],14);bx(3,'cut',.3,.08,.26,g,1.9,a,4.18)},0);
cyl(4,'shaft',.32,.32,.3,2.46,rotor);
ring(4,'paint',[[.4,.75],[.78,.75],[.78,1.4],[.4,1.4]]);ring(4,'cu',box(.335,.4,.8,1.35));
ring(4,'steel',box(.8,1.05,.62,.8));
const oring=new T.Group();scene.add(oring);
{const g=new T.LatheGeometry([[1.5,1],[1.72,1],[1.72,1.14],[1.5,1.14],[1.5,1]].map(p=>new T.Vector2(...p)),80);mesh(g,M(4,'oil'),oring)}
const servo=[];for(const s of[1,-1]){const g=new T.Group();fixed.add(g);const a=s>0?-.9:.9;g.userData={a,s};
  const b=mesh(new T.CylinderGeometry(.17,.17,1,20),M(4,'paint'),g);b.rotation.x=H;for(const z of[-.5,.5]){const f=mesh(new T.CylinderGeometry(.21,.21,.07,20),M(4,'dark'),g,0,0,z);f.rotation.x=H}
  const rod=mesh(new T.CylinderGeometry(.06,.06,1,12),M(4,'shaft'),g);rod.rotation.x=H;g.userData.rod=rod;servo.push(g)}
{const o=new T.Group();fixed.add(o);o.position.set(...at(3.6,-1.32,1.4));o.rotation.y=-1.32-H;mesh(new T.BoxGeometry(1,1.3,.55),M(4,'cab'),o,0,.65,0);mesh(new T.BoxGeometry(.5,.28,.02),M(4,'dk'),o,0,1.02,-.29);mesh(new T.CylinderGeometry(.11,.11,.03,20),M(4,'cut'),o,.33,1.02,-.29).rotation.x=H;
 const p=at(3.6,-1.0);cyl(4,'oil',.36,.36,1.75,2.85,fixed,p[0],p[2]);mesh(new T.SphereGeometry(.36,24,12),M(4,'oil'),fixed,p[0],2.85,p[2]);mesh(new T.SphereGeometry(.36,24,12),M(4,'oil'),fixed,p[0],1.75,p[2])}
const Rs=a=>.2+.72*Math.sqrt(1-a/(2*Math.PI)),Rc=a=>2.2+Rs(a)*.93;
const casing=(a0,a1,p)=>surf(70,28,(u,v)=>{const a=a0+(a1-a0)*u,t=.42+v*(2*Math.PI-.84),r=Rs(a),R1=Rc(a)-r*Math.cos(t);return at(Math.max(2.14,R1),a,.1+r*Math.sin(t))},M(5,'paint'),p);
casing(0,Math.PI,cutG);casing(Q,2*Math.PI*.995,cutG);casing(0,2*Math.PI*.995,fullG);
for(const a of[Math.PI,Q])surf(1,40,(u,v)=>{const t=.42+v*(2*Math.PI-.84),r=Rs(a)+.05*u,R1=Rc(a)-r*Math.cos(t);return at(Math.max(2.12,R1),a,.1+r*Math.sin(t))},M(5,'cut'),cutG);
surf(24,30,(u,v)=>{const t=v*2*Math.PI,r=Rs(0)*(1+.04*u);return[Rc(0)-r*Math.cos(t),.1+r*Math.sin(t),u*3.4]},M(5,'paint'),fixed);
for(const z of[1.2,2.9]){const o=mesh(new T.TorusGeometry(Rs(0)*1.04,.06,10,40),M(5,'dark'),fixed,Rc(0),.1,z)}
ring(5,'steel',box(2.0,2.2,.36,.5));ring(5,'steel',box(2.0,2.2,-.3,-.16));
const foil=(L,w)=>{const s=new T.Shape();s.moveTo(-L/2,0);s.quadraticCurveTo(-L/4,w,L/2,0);s.quadraticCurveTo(-L/4,-w,-L/2,0);return s};
{const g=new T.ExtrudeGeometry(foil(.3,.09),{depth:.52,bevelEnabled:false});around(20,(a,p)=>{const o=mesh(g,M(5,'steel'),p,...at(2.1,a,-.16));o.rotation.set(-H,0,a+H+.55)},.08)}
const gv=[];{const g=new T.ExtrudeGeometry(foil(.5,.1),{depth:.5,bevelEnabled:false});around(20,(a,p)=>{const o=new T.Group();p.add(o);o.position.set(...at(1.82,a));o.userData.a=a;
  const b=mesh(g,M(5,'vane'),o,0,-.15,0);b.rotation.x=-H;const st=mesh(new T.CylinderGeometry(.045,.045,.65,10),M(5,'steel'),o,0,.67,0);
  const lv=mesh(new T.BoxGeometry(.26,.06,.08),M(4,'steel'),o,-.11,.97,0);gv.push(o)})}
ring(5,'iron',[[.45,.42],[2.0,.37],[2.0,.5],[1.1,.62],[.45,.62]]);ring(5,'iron',[[1.66,-.16],[2.0,-.16],[2.0,-.3],[1.75,-.36],[1.66,-.3]]);
const crown=v=>[1.58-1.22*Math.pow(v,.8),.36-.86*Math.pow(v,1.5)],band=v=>[1.62-.36*Math.sin(v*H),-.14-.86*v];
mesh(new T.LatheGeometry(range(0,1,24,v=>new T.Vector2(crown(v)[0],crown(v)[1]+.03)),64),M(5,'steel'),rotor);
cyl(5,'steel',.34,.5,.1,.42,rotor);mesh(new T.LatheGeometry([[.36,-.48],[.26,-.75],[.02,-.92]].map(p=>new T.Vector2(...p)),40),M(5,'steel'),rotor);
mesh(new T.LatheGeometry([...range(0,1,18,v=>new T.Vector2(band(v)[0]+.005,band(v)[1])),...range(1,0,18,v=>new T.Vector2(band(v)[0]+.05,band(v)[1]))],64),M(5,'steel'),rotor);
for(let i=0;i<13;i++){const a0=i*2*Math.PI/13;surf(8,18,(u,v)=>{const c=crown(v),b=band(v),r=c[0]+(b[0]-c[0])*u,y=c[1]+(b[1]-c[1])*u;return at(r,a0+.22*Math.sin(v*2.4)-1.0*Math.pow(v,1.7)*(1-.25*u),y)},M(5,'blade'),rotor)}
ring(6,'draft',[[1.3,-1.02],[1.36,-1.02],[1.66,-2.8],[1.6,-2.8]]);ring(5,'iron',box(1.36,1.75,-1.02,-.36));
{const path=new T.CatmullRomCurve3([[0,-2.8,0],[0,-3.5,0],[.5,-4.4,0],[1.7,-4.95,0],[3.6,-5.05,0],[6.2,-4.95,0]].map(p=>new T.Vector3(...p)));
 const sweep=(p0,p1)=>(u,v)=>{const p=path.getPoint(u),t=path.getTangent(u),n=new T.Vector3(-t.y,t.x,0),f=p0+(p1-p0)*v,wide=1.6+1.1*u*u,high=1.6-.35*u;return[p.x+n.x*high*Math.cos(f),p.y+n.y*high*Math.cos(f),wide*Math.sin(f)]};
 surf(40,30,sweep(Math.PI,2*Math.PI),M(6,'draft'),cutG);surf(40,50,sweep(0,2*Math.PI),M(6,'draft'),fullG);
 for(const f of[0,Math.PI]){const s=sweep(f,f);surf(40,1,(u,v)=>{const a=s(u,0),p=path.getPoint(u);const k=1+.05*v;return[p.x+(a[0]-p.x)*k,p.y+(a[1]-p.y)*k,.012]},M(6,'cut'),cutG)}
 var draft=path}
COL.air=[0xf0a04a,.4,.4];COL.hole=[0x13262a,.1,.8];
const AY=-1.55,aw=Math.PI-.1,apG=range(0,5,5,()=>{const g=new T.Group();g.visible=false;scene.add(g);return g}),apR=new T.Group(),apX=new T.Group();rotor.add(apR);scene.add(apX);
{const pa=M(6,'air'),hl=M(6,'hole'),D=new T.Vector3(...at(1,aw)),S=new T.Vector3(D.z,0,-D.x);
 const rod=(g,a,b,r=.085,m=pa)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),o=mesh(new T.CylinderGeometry(r,r,A.distanceTo(B),20),m,g);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return o},pt=(r,s=0,y=AY)=>[D.x*r+S.x*s,y,D.z*r+S.z*s],holes=(g,L)=>L.forEach(p=>mesh(new T.CylinderGeometry(.032,.032,.02,12),hl,g,p[0],p[1]-.082,p[2]));
 rod(apX,pt(1.36),pt(2.75));mesh(new T.SphereGeometry(.085,16,12),pa,apX,...pt(2.75));rod(apX,pt(2.75),pt(2.75,0,-.98));mesh(new T.CylinderGeometry(.2,.12,.2,20),M(6,'dark'),apX,...pt(2.75,0,-.9));mesh(new T.SphereGeometry(.17,20,14),M(6,'paint'),apX,...pt(2.12));rod(apX,pt(2.12),pt(2.12,0,-1.2),.035,M(6,'steel'));mesh(new T.BoxGeometry(.26,.2,.2),M(6,'cut'),apX,...pt(2.12,0,-1.14));rod(apX,pt(1.62),pt(1.7),.14,M(6,'dark'));
 surf(1,28,(u,v)=>{const f=v*2*Math.PI,l=u?.42-.2*Math.cos(f):1.4;return[D.x*l+S.x*.1*Math.sin(f),AY+.1*Math.cos(f),D.z*l+S.z*.1*Math.sin(f)]},pa,apG[1]);surf(1,28,(u,v)=>{const f=v*2*Math.PI,l=(u?.42-.2*Math.cos(f):1.4)+.004;return[D.x*l+S.x*.078*Math.sin(f),AY+.078*Math.cos(f),D.z*l+S.z*.078*Math.sin(f)]},hl,apG[1]);
 rod(apG[2],pt(1.4),pt(0));rod(apG[2],pt(0,-.6),pt(0,.6),.095);holes(apG[2],range(-.52,.52,6,s=>pt(0,s)));
 rod(apG[3],pt(1.4),pt(-1.4));rod(apG[3],pt(0,-1.4),pt(0,1.4));mesh(new T.SphereGeometry(.15,20,14),pa,apG[3],...pt(0));holes(apG[3],[...range(-1.1,1.1,8,s=>pt(s)),...range(-1.1,1.1,8,s=>pt(0,s))]);
 mesh(new T.CylinderGeometry(.11,.11,.42,24),pa,apR,0,-1.02,0);mesh(new T.CylinderGeometry(.08,.08,.02,20),hl,apR,0,-1.235,0);
 var fins=[20,95,170,300].map(x=>x*RAD);for(const a of fins){const o=bx(6,'air',.34,.85,.07,apG[5],1.24,a,-1.75);bx(6,'hole',.2,.02,.05,apG[5],1.2,a,-2.18)}
 {const g=new T.TorusGeometry(1.62,.06,12,60,Q);g.rotateZ(-H);g.rotateX(-H);mesh(g,pa,apG[5],0,-1.42,0)}}
const AO=[[],()=>[AY-.1,.36+.2*Math.random(),aw+.1*(Math.random()-.5)],()=>{const s=Math.random()*1.1-.55;return[AY-.1,Math.abs(s)+.02,aw+(s>0?1:-1)*H]},()=>{const s=Math.random()*2.2-1.1;return[AY-.1,Math.abs(s)+.02,aw+(s>0?0:Math.PI)+(Math.random()<.5?H:0)]},()=>[-1.26,.08*Math.random(),Math.random()*6.3],()=>[-2.2,1.12+.14*Math.random(),fins[Math.floor(Math.random()*4)]]];
window.airPipe=()=>{const t=AIR.t;apG.forEach((g,i)=>g.visible=i===t);apR.visible=t===4;apX.visible=t>0&&t!==4;const P=LEVELS[6].p,A=P.find(p=>p[4]==='air'),V=P.find(p=>p[4]==='valve');[A[1],A[2],A[3]]=t===4?[-.1,-1.1,.05]:t===5?[...at(1.25,fins[2],-1.8)]:[-.95,AY,-.1];V[5]=t===4;hk='';if(!run&&water.visible)swirl(0,$('m-gate').value/100)};
const N=900,pos=new Float32Array(N*3),wp=range(0,N-1,N-1,()=>({t:Math.random(),a:Math.random()*6.2,h:Math.random(),k:Math.random()}));
const wg=new T.BufferGeometry();wg.setAttribute('position',new T.BufferAttribute(pos,3));
const lin=h=>new T.Color(h).convertSRGBToLinear(),STOPS=[0x3a6fd0,0x35c4d8,0xe6f7c0,0xffc23a].map(lin),LUT=range(0,1,63,x=>{const y=x*3,n=Math.min(2,Math.floor(y));return STOPS[n].clone().lerp(STOPS[n+1],y-n)}),cmap=v=>LUT[clamp(Math.round(v/30*63),0,63)];
const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#fff';x.beginPath();x.arc(16,16,15,0,7);x.fill();return new T.CanvasTexture(c)})();
function cloud(n,size){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3),3));const o=new T.Points(g,new T.PointsMaterial({size,map:dot,alphaTest:.4,vertexColors:true,transparent:true,depthWrite:false,toneMapped:false}));o.frustumCulled=false;scene.add(o);return Object.assign(o,{P:g.attributes.position,C:g.attributes.color,put(i,p,c,f=1){o.P.array.set(p,i*3);o.C.array[i*3]=c.r*f;o.C.array[i*3+1]=c.g*f;o.C.array[i*3+2]=c.b*f},done(){o.P.needsUpdate=o.C.needsUpdate=true}})}
const water=cloud(N,.075),OFF=[0,-99,0];
function flow(dt,g){const h=hydro(g);for(let i=0;i<N;i++){const w=wp[i];w.t+=dt*.16*(.15+g);if(w.t>.64||w.t<0){w.t=Math.random()*.04;w.a=Math.random()*6.2;w.h=Math.random();w.k=Math.random()}
  const t=w.t;let p,v;const e=w.a,f=2*Math.PI*w.k;
  if(t<.12){const s=t/.12,r=Rs(0)*.8*Math.sqrt(w.h);v=h.v0;p=[Rc(0)+r*Math.cos(f),.1+r*Math.sin(f),3.4*(1-s)]}
  else if(t<.5){const s=(t-.12)/.38,a=e*Math.min(1,s*1.25),r=Rs(a)*.75*Math.sqrt(w.h),z=Math.max(0,(s-.72)/.28);const rr=(Rc(a)+r*Math.cos(f))*(1-z)+1.65*z;v=h.v0*1.2+(h.c1-h.v0*1.2)*z;p=at(rr,a+z*.5,(.1+r*Math.sin(f))*(1-z)+(-.1+.42*w.h)*z)}
  else{const q=(t-.5)/.14,c=crown(q),b=band(q),u=.1+.8*w.h;v=h.c1+(h.c2-h.c1)*q;p=at(c[0]+(b[0]-c[0])*u,e+.5+.25*q,c[1]+(b[1]-c[1])*u)}
  water.put(i,p,cmap(v))}water.done()}
const DL=range(0,1,80,u=>{const c=draft.getPoint(u),n=draft.getTangent(u);return[c.x,c.y,n.x,n.y]});
function dpos(s,q,f){if(s<.35){const z=Math.max(0,s)/.35;return at((1.2+.35*z)*q,f,-1-1.8*z)}const u=Math.min(1,(s-.35)/.65),d=DL[Math.round(u*80)],h=q*(1.5-.3*u);return[d[0]-d[3]*h*Math.cos(f),d[1]+d[2]*h*Math.cos(f),-(1.5+u)*q*Math.sin(f)]}
const rad=s=>s<.35?1.2+s:1.55+.4*(s-.35),core=(h,s)=>h.rc*Math.min(1,s/.05)*(s<.45?1:Math.max(0,1-(s-.45)/.35));
const TAIL=6,NF=innerWidth<700?600:1000,NR=innerWidth<700?1000:1700,NC=innerWidth<700?700:1300;
const fl=cloud(NF*TAIL,.07),vr=cloud(NR,.085),dc=cloud(NC,.08),NB=innerWidth<700?600:1100,ab=cloud(NB,.075),bp=range(1,NB,NB-1,()=>({s:9,q:0,f:0,h:Math.random(),n:0})),CA=lin(0xffffff),rnd=Math.random;
const fp=range(1,NF,NF-1,()=>({s:rnd(),h:rnd(),f:rnd()*6.3})),vp=range(1,NR,NR-1,()=>({t:rnd(),f:rnd()*6.3,h:rnd(),n:Math.floor(rnd()*3)})),cp=range(1,NC,NC-1,()=>({s:rnd(),h:rnd(),f:rnd()*6.3}));
const CR=lin(0xff7a52),CV=lin(0xc9a6ff),BG=lin(0x12434c);let prec=0,ph3=0;
const wedge=p=>cut&&p[0]<0&&p[2]>0; // 断面表示では手前の点を省き、中心を見えるようにする
function swirl(dt,g){const h=hydro(g),ar=airOf(g),ak=ar.k,real=dt*$('m-slow').value/100,w0=2*Math.PI*250/60;prec+=real*w0*.3;ph3+=dt;
  for(let i=0;i<NF;i++){const a=fp[i];const go=(s)=>{const rc=core(h,s),q=Math.sqrt(rc*rc+(1-rc*rc)*(.02+.93*a.h)),R=rad(s),va=h.cm2/(1-rc*rc)*1.44/(R*R),cu=h.cu2*(s>.1?ar.sw:1)*(s<.35?1:Math.max(.3,1-(s-.35)*1.3));return[q,va*(s<.35?.195:.087),cu/(Math.max(.18,q)*R),Math.hypot(va,cu)]};
    let o=go(a.s);a.s+=o[1]*real;a.f+=o[2]*real;if(a.s>1){a.s=rnd()*.03;a.h=rnd();a.f=rnd()*6.3;o=go(a.s)}
    const c=cmap(o[3]);for(let k=0;k<TAIL;k++){const t=k*.0032,p=dpos(a.s-o[1]*t,o[0],a.f-o[2]*t),m=1-k/TAIL*.55,j=i*TAIL+k;if(wedge(p)&&a.s<.75)fl.put(j,OFF,c);else{fl.put(j,p,c);const C=fl.C.array;C[j*3]=c.r*m+BG.r*(1-m);C[j*3+1]=c.g*m+BG.g*(1-m);C[j*3+2]=c.b*m+BG.b*(1-m)}}}
  fl.done();
  vr.visible=water.visible&&h.zone!==2&&seen();if(vr.visible){for(let i=0;i<NR;i++){const a=vp[i];a.f+=dt*(h.zone===3?-2.4:5);let p,m=.65+.35*(1-a.h);if(i>NR*(.12+.88*ak)){vr.put(i,OFF,CR);continue}
    if(h.zone===3){a.t=(a.t+real*1.2)%1;const b=Math.min(.36,.1+Math.abs(h.S)*.8)*(1+.14*Math.sin(ph3*2));p=dpos(a.t*.42,(.03+b*Math.pow(Math.sin(Math.PI*Math.min(1,.1+a.t*.95)),1.1))*Math.sqrt(a.h),a.f)}
    else{a.t=(a.t+real*.9)%1;const z0=h.zone===0,s=.02+a.t*(z0?.4:.6),w=(z0?.05:.1)*Math.sqrt(a.h)*(.5+a.t),q=Math.max(.06,(core(h,Math.min(s,.5))+.07)*(s<.1?1:.25+.75*ak)),th=prec*(z0?1.3:1)+(z0?a.n*2.1+.25*Math.sin(ph3*1.7+a.n):0)-a.t*(z0?6:9.5);p=dpos(s+w*.25*Math.sin(a.f),q+w*Math.cos(a.f),th+w*Math.sin(a.f)/Math.max(.25,q))}
    vr.put(i,p,CR,m)}vr.done()}
  dc.visible=water.visible&&h.rc>0&&seen();if(dc.visible){for(let i=0;i<NC;i++){const a=cp[i];a.s-=real*.06;a.f+=real*w0*.05;if(a.s<.03)a.s=.68;if(a.s>.68)a.s*=.68;const q=core(h,a.s)*.9*Math.sqrt(a.h);if(i>NC*(1-.75*ar.R)){dc.put(i,OFF,CV);continue}dc.put(i,dpos(a.s,q,a.f),CV,.7+.3*a.h)}dc.done()}
  ab.visible=water.visible&&seen()&&ar.qa>.02;if(ab.visible){const nb=NB*Math.min(1,.12+ar.qa/2.6),pull=h.zone===2?.6:3.5,sim=(a,d)=>{a.s+=d*h.cm2*.16*(.55+.5*a.h)*(a.q<h.rc?.55:1);const tq=Math.max(.05,h.rc*.85)*Math.sqrt(a.h);a.q+=(tq-a.q)*Math.min(1,d*pull*6);a.f+=d*h.cu2*ar.sw/(Math.max(.25,a.q)*1.4)},born=a=>{const[y,r,f]=AO[AIR.t]();a.s=(-1-y)/1.8*.35;a.q=r/rad(a.s);a.f=f+(AIR.t===4?rotor.rotation.y:0);a.t=AIR.t};
    for(let i=0;i<NB;i++){const a=bp[i];if(i>nb){ab.put(i,OFF,CA);a.s=9;continue}if(a.s>.78||a.t!==AIR.t){born(a);const d=rnd()*.5;for(let k=0;k<12;k++)sim(a,d/12)}else sim(a,real);const p=dpos(a.s,a.q,a.f);ab.put(i,a.s>.9?OFF:p,CA,.75+.25*a.h)}ab.done()}
  fl.visible=water.visible&&seen()}
const seen=()=>level===0||level===6;
const vec=new T.Group();scene.add(vec);const mkV=c=>{const m=new T.MeshBasicMaterial({color:lin(c)}),o=new T.Group();o.s=mesh(new T.CylinderGeometry(.022,.022,1,10),m,o);o.h=mesh(new T.ConeGeometry(.065,.17,14),m,o);vec.add(o);return o},VU=mkV(0x2fd0a6),VW=mkV(0xff9a52),VC=mkV(0x6cc0ff),UP=new T.Vector3(0,1,0);
function setV(o,a,b){const d=b.clone().sub(a),l=d.length();o.visible=l>.06;if(!o.visible)return;o.position.copy(a);o.quaternion.setFromUnitVectors(UP,d.normalize());const b1=Math.max(.01,l-.17);o.s.scale.y=b1;o.s.position.y=b1/2;o.h.position.y=l-.085}
function vectors(h){const a=222*RAD,k=.05,o=new T.Vector3(...at(1.02,a,-1.12)),t=new T.Vector3(-Math.sin(a),0,-Math.cos(a)),U=o.clone().addScaledVector(t,21*k),C=o.clone().addScaledVector(t,h.cu2*k);C.y-=h.cm2*k;setV(VU,o,U);setV(VW,U,C);setV(VC,o,C)}
let par=true,tri=true,hk='';
function value(k,h,g){if(k==='air'||k==='valve'){const a=airOf(g);return k==='air'?`<b>Air ${a.qa.toFixed(1)}%</b>`:`<b>Open ${(a.val*100).toFixed(0)}%</b>`}const u=(p,v)=>`<b>${g<.3&&k!=='out'?'':p.toFixed(0).replace('-','−')+' kPa / '}${v.toFixed(1)} m/s</b>`;
  return k==='in'?u(h.p0*9.81,h.v0):k==='r1'?u(h.p1*9.81,h.c1):k==='r2'?u(h.p2*9.81,h.c2):k==='out'?u(29.4,h.v3):h.rc?`<b>Velocity almost 0 / about ${(h.rc*100).toFixed(0)}% of the pipe diameter</b>`:'<b>None</b>'}
function readout(){const g=$('m-gate').value/100,h=hydro(g),key=[g,HY.H,HY.Hs,level,par,tri,water.visible,AIR.t,AIR.m,AIR.v,AIR.f].join();if(key===hk)return;hk=key;
  LEVELS[level].p.forEach(([n,,,,k,off],i)=>{if(tagEls[i]){const ai=k==='air'||k==='valve';tagEls[i].hidden=ai?!AIR.t||!!off:!!k&&!par;tagEls[i].innerHTML=n+(k?value(k,h,g):'');tagEls[i].classList.toggle('core',k==='core')}});
  const t=tri&&level>4;vec.visible=t;vectors(h);$('ov-tri').hidden=!t;$('ov-key').hidden=!(water.visible&&(seen()||level===5));$('ov-sw').hidden=!seen();$('ov-air').hidden=!AIR.t;
  if(t){$('tri3').innerHTML=triSVG(h);$('tri3t').textContent=`Opening ${(g*100).toFixed(0)}%: ${ZONE[h.zone][0]}`}}
let run=!still,cut=true,hz=50,dragged=false;const goal={p:new T.Vector3(),t:new T.Vector3(),on:0};
const tog=(id,f)=>$(id).onclick=()=>{const v=$(id).getAttribute('aria-pressed')!=='true';$(id).setAttribute('aria-pressed',v);f(v)};
$('m-run').setAttribute('aria-pressed',run);tog('m-run',v=>run=v);tog('m-cut',v=>{cut=v;sync()});tog('m-water',v=>{water.visible=v;if(!run)swirl(0,$('m-gate').value/100);if(!v)fl.visible=vr.visible=dc.visible=ab.visible=false});tog('m-par',v=>par=v);tog('m-tri',v=>tri=v);
$('m-hz').onclick=()=>{hz=110-hz;$('m-hz').textContent=hz+' Hz';lab()};
const lab=()=>{$('m-slowo').textContent='of real speed: '+$('m-slow').value+'%';$('m-gateo').textContent=$('m-gate').value+'%';$('m-speed').textContent=`24 poles, ${120*hz/24} min⁻¹`};
$('m-slow').oninput=lab;$('m-gate').oninput=()=>{lab();gate()};lab();
function sync(){cutG.visible=cut;fullG.visible=!cut}sync();
function gate(){const g=$('m-gate').value/100;if(!run&&water.visible)swirl(0,g);for(const o of gv)o.rotation.y=o.userData.a+H+.12+.75*g; // 0%で周方向、開くほど半径方向へ
  oring.rotation.y=-.16*g;for(const s of servo){const{a,s:d,rod}=s.userData,p=at(1.95,a,1.07);s.position.set(p[0],p[1]+.2,p[2]);s.rotation.y=a;const k=.55+.25*(d>0?g:1-g);rod.position.z=d*k}}
gate();
const tags=$('stage');let tagEls=[];
view=i=>{const l=LEVELS[i];for(const[j,m]of mats.entries())for(const k in m){const on=!i||j===i,x=m[k];x.transparent=!on;x.opacity=on?1:.1;x.depthWrite=on;x.needsUpdate=true}
  tagEls.forEach(e=>e.remove());tagEls=l.p.map(([n])=>{const e=document.createElement('div');e.className='tag';e.textContent=n;tags.append(e);return e});hk='';if(!run)swirl(0,$('m-gate').value/100);readout();
  const k=Math.max(1,1.18/cam.aspect);goal.t.set((l.tx??0)*(cam.aspect<.9&&i===6?.1:1),l.y,l.tz??0);goal.p.set(-.5,l.e??.36,.8).normalize().multiplyScalar(l.d*k).add(goal.t);goal.on=1;if(still){cam.position.copy(goal.p);ctl.target.copy(goal.t);goal.on=0}};
ctl.addEventListener('start',()=>goal.on=0);
let mini=false;function size(){const w=stage.clientWidth,h=R.domElement.clientHeight;if(!w||!h)return;const k0=Math.max(1,1.18/cam.aspect),m=stage.classList.contains('pip');R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
  if(m||mini){const k=Math.max(1,1.18/cam.aspect)/k0;cam.position.sub(ctl.target).multiplyScalar(k).add(ctl.target);goal.p.sub(goal.t).multiplyScalar(k).add(goal.t);R.render(scene,cam)}else view(level);mini=m}
new ResizeObserver(size).observe(stage);
const v3=new T.Vector3();
function labels(){const w=stage.clientWidth,h=stage.clientHeight,L=[],Rr=[];
  LEVELS[level].p.forEach(([,x,y,z],i)=>{v3.set(x,y,z).project(cam);const o={i,x:(v3.x+1)*w/2,y:(1-v3.y)*h/2};if(!tagEls[i].hidden)(o.x<w/2?L:Rr).push(o)});const ov=$('ov'),flo=getComputedStyle(ov).position==='absolute',lim=k=>flo&&!$(k).hidden?h-$(k).offsetHeight-14:h;
  let s='';for(const[side,a]of[[0,L],[1,Rr]]){a.sort((p,q)=>p.y-q.y);const Hh=lim(side?'ov-key':'ov-tri'),hs=a.map(o=>tagEls[o.i].offsetHeight+7);let y=10,rest=hs.reduce((p,q)=>p+q,0);a.forEach((o,k)=>{o.ty=Math.max(y,Math.min(o.y-12,Hh-rest));rest-=hs[k];y=o.ty+hs[k]});
    for(const o of a){const e=tagEls[o.i],tx=side?w-e.offsetWidth-8:8;e.style.transform=`translate(${tx}px,${o.ty}px)`;e.style.left=e.style.top=0;const ex=side?tx:tx+e.offsetWidth;s+=`<path d="M${ex} ${o.ty+12}L${o.x} ${o.y}" stroke="#f2f8f7" stroke-width="1.3"/><circle cx="${o.x}" cy="${o.y}" r="3.5" fill="#ff7a5f" stroke="#fff"/>`}}
  $('leads').innerHTML=s}
let last=0;function frame(t){if(cur!=='model'){last=0;return}requestAnimationFrame(frame);const dt=Math.min(.05,last?(t-last)/1000:0);last=t;
  if(run){rotor.rotation.y+=dt*(hz/12)*2*Math.PI*$('m-slow').value/100;if(water.visible){flow(dt,$('m-gate').value/100);if(seen())swirl(dt,$('m-gate').value/100);else fl.visible=vr.visible=dc.visible=ab.visible=false}}
  {const g=$('m-gate').value/100,h=hydro(g);const ak=airOf(g).k;SND.set(run?{flow:water.visible?.25+.6*h.qr:0,hum:.7,speed:hz/50,rope:ak*(h.zone===1?Math.min(1,.4+h.S*.4):h.zone===0?.5:h.zone===3?.35:0)}:{})}
  if(goal.on){const k=1-Math.exp(-dt*4.5);cam.position.lerp(goal.p,k);ctl.target.lerp(goal.t,k);if(cam.position.distanceTo(goal.p)<.01)goal.on=0}
  readout();ctl.update();R.render(scene,cam);labels()}
onShow.model=()=>{size();rel();dispatchEvent(new Event('resize'));requestAnimationFrame(frame)};
cam.position.set(-7,9,13);flow(0,.8);swirl(0,.8);
airPipe();window.__m={rot(x){run=false},cam,ctl,goal,draw(i){setLevel(i);cam.position.copy(goal.p);ctl.target.copy(goal.t);goal.on=0;flow(0,$('m-gate').value/100);swirl(0,$('m-gate').value/100);if(!seen())fl.visible=vr.visible=dc.visible=ab.visible=false;readout();ctl.update();R.render(scene,cam);labels()}};
}
onShow.model??=rel;
setLevel(0)}
