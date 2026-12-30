const LEVELS=[
 {k:'All',n:'Overall',y:2.1,d:25.5,tx:1.2,t:'The whole plant',x:'Water enters the spiral casing from the side, turns the runner and leaves downward. The runner, shaft and rotor are one unit and turn at the same speed.',
  li:[['Why it is vertical','The generator sits well above the water and the floor area stays small.'],['Thrust','The thrust bearing carries both the weight of the rotating parts and the downward push of the water.'],['Overhead crane','Lifts the rotor and upper bracket out during overhauls.'],['Inlet valve and penstock','Water from the penstock passes through the inlet valve and the expansion joint into the casing. The inlet valve shuts off the water during standstill and inspection.'],['Size of a person','A person 1.7 m tall stands in the generator room and on the turbine floor.']],go:['#theory','Learn theory and characteristics'],
  p:[['Slip rings, exciter cubicle',0,7.6,0],['Stator and rotor',-2.9,5.1,0],['Lower bearing',-.6,3.8,.4],['Casing inlet',2.9,.1,3.2,'in'],['Runner inlet',-.5,.1,1.6,'r1'],['Runner outlet',-.6,-1.05,.9,'r2'],['Draft tube outlet',5.6,-4.9,0,'out'],['Overhead crane',2.2,10.9,-2],['Inlet valve',2.0,1.2,4.2],['Penstock',3.06,1.15,6.4],['Tailrace',8.6,-3.15,0]]},
 {k:'5',n:'Generator floor',y:7.6,d:9.5,t:'Generator floor: excitation and control',x:'This floor sends DC to the rotor\'s field winding. DC from the thyristor cubicle passes through brushes and slip rings to the turning winding.',
  li:[['Slip rings and brushes','Carbon brushes press on two rings, positive and negative. Regular cleaning of dust and checks for uneven wear are essential.'],['Thyristor excitation cubicle','Rectifies the AC of the excitation transformer and changes the voltage on command from the AVR.'],['Speed sensing gear','Counts passing teeth and sends the speed to the governor.'],['Excitation transformer','Steps the generator voltage down to the voltage used by the excitation cubicle.']],go:['#simulator','Operate the excitation and AVR'],
  p:[['Slip rings',0,7.55,.33],['Brush holder',-.6,7.4,0],['Speed sensing gear',0,8.25,.3],['Thyristor excitation cubicle',3.4,8.1,-1.8],['AVR cubicle',4.5,8.1,-.2],['Upper bracket',-2.2,6.35,0],['Brushes',-0.37,7.75,0.12],['Excitation transformer',2.88,8.20,-4.03],['Person (1.7 m)',3.64,8.70,-1.99]]},
 {k:'4',n:'Generator',y:5.2,d:9.5,t:'Generator: stator and rotor',x:'The inner poles turn and three-phase voltage appears in the outer stator winding. Being a slow machine, it has many poles and a large-diameter salient-pole rotor.',
  li:[['Poles and field winding','24 poles. At 50 Hz it turns at 250 min⁻¹. The damper winding on the pole faces suppresses hunting.'],['Stator core and winding','Thin silicon steel sheets are stacked, and the armature winding sits in the slots in two layers held by wedges. The core is clamped by plates and bolts, and cooling air passes through the ventilation ducts between packets.'],['Air coolers','Cools the air pushed out by the rotor and returns it to the machine. Turn on "Water flow" in the cutaway view to see the air circulate (yellow: warmed air, blue: cooled air).'],['Thrust bearing','Carries the weight of the rotating parts and the water thrust on an oil film over sector-shaped pads. Each pad tilts slightly on its pivot and forms a wedge-shaped oil film.'],['Main circuit terminals','Three phase leads come out of the stator winding ends and run to the main transformer through isolated-phase bus ducts. The opposite ends connect to the neutral grounding equipment.']],go:['#t-principle','See the EMF equation'],
  p:[['Poles (field)',-1.5,5,1.9],['Stator core',-3,5,0],['Stator winding ends',-2.95,5.95,0],['Air coolers',3.3,5.2,1.9],['Thrust bearing',-.5,6.5,.5],['Rotor spokes',-.9,5,.5],['Damper winding',.63,5.3,2.37],['Thrust pad',-.62,6.24,.03],['Oil cooler',.02,6.17,.93],['Isolated-phase bus',2.03,6.50,5.11],['Neutral grounding equipment',-5.24,4.90,-0.80],['Cooling water pipes',-0.86,3.78,3.97]]},
 {k:'3',n:'Lower bearing',y:3.7,d:8,t:'Lower bearing and brakes',x:'The lower bracket holds a guide bearing that limits sideways shaft movement. At shutdown the brakes are applied only after the speed is low.',
  li:[['Guide bearing','Segments around the shaft take the radial force. Adjusting bolts at the back set the clearance to the shaft.'],['Brakes','Running long at low speed breaks the oil film of the thrust bearing, so compressed air pushes the linings up against the brake ring of the rotor to stop it sooner. During dismantling, oil pressure turns them into jacks that lift the rotor.'],['Shaft coupling','Coupling bolts join the flanges of the generator shaft and the turbine shaft.']],go:['#t-other','Learn about losses and phenomena'],
  p:[['Lower guide bearing',-.55,3.8,.55],['Lower bracket',-2.5,3.75,0],['Brakes',-1.9,4.08,0],['Shaft coupling',0,2.6,.55],['adjusting bolt',-0.67,3.80,-0.44],['Air pipe',-1.62,3.98,.02]]},
 {k:'2',n:'Turbine pit',y:1.9,d:12.5,tx:1.1,tz:.7,t:'Turbine pit: guide vane mechanism',x:'Governor oil pressure makes the servomotors turn the regulating ring and move all guide vanes at once. Check the motion with the opening slider.',
  li:[['Servomotor','Two hydraulic cylinders work as a push-pull pair.'],['Regulating ring','Links distribute the motion to 20 guide vanes.'],['Links and shear pins','Links carry the operating ring\'s movement to each vane\'s lever. If debris jams a vane, the shear pin in its lever breaks and frees that vane alone, protecting the other vanes and the mechanism.'],['Governor cubicle and oil pressure tank','Stores pressure oil so the unit can close even on loss of power. The pumps on the sump tank feed oil to the tank, and piping runs around the edge of the pit to the two servomotors.'],['Turbine bearing and shaft seal','The bearing holds the shaft against radial runout with segments inside an oil tub. In the seal box below it, clean water is fed between the carbon rings to stop casing water from rising along the shaft.']],go:['#simulator','Operate the governor'],
  p:[['Regulating ring',-1.35,1.2,1.35],['Servomotor',1.36,1.25,-1.79],['Turbine bearing',0,1.2,.58],['Main shaft seal',0,.76,.44],['Turbine shaft',0,2.1,.3],['Governor cubicle',.87,2.1,3.75],['Oil pressure tank',1.9,2.4,3.1],['Link',.3,1.25,1.48],['Shear pin',.97,1.28,1.38],['Ladder',.8,2.5,-2.42],['Ring lug and pin',-1.98,1.20,0.77],['Sump tank and oil pumps',1.98,2.50,4.10],['Person (1.7 m)',-0.33,3.15,3.74]]},
 {k:'1',n:'Turbine',y:-.15,d:7.6,e:.13,t:'Turbine: casing and runner',x:'The casing narrows along its length and feeds water at equal speed all around. Water enters radially, turns between the blades and leaves axially.',
  li:[['Stay vanes','Fixed vanes that give the casing its strength.'],['Guide vanes','Their opening changes flow and output.'],['Runner','A Francis turbine is a reaction turbine; its blades receive both the pressure and the velocity of the water.'],['Labyrinth seal','Stepped clearances between the runner and stationary parts reduce the water leaking around the outside of the runner.'],['Range of use','Medium to high head, about 40 to 500 m.']],go:['#t-power','Go to power and load angle'],
  p:[['Casing',-2.86,.78,0],['Stay vanes',.17,.05,2.1],['Guide vanes',.15,.25,1.82],['Runner blades',-.85,-.25,.95],['Head cover',-1.2,.55,.6],['Casing inlet',2.9,.1,1.6,'in'],['Runner inlet',-.4,.2,1.6,'r1'],['Runner outlet',-.6,-1,1,'r2'],['Labyrinth seal',.57,-.22,1.56]]},
 {k:'B',n:'Draft tube',y:-2.9,d:11.5,tx:2.6,t:'Draft tube',x:'Its widening section slows the flow and recovers the outlet velocity as pressure. The drop from the runner to the tailwater can also be used.',
  li:[['Cavitation','If the pressure at the runner outlet falls too far, bubbles form and damage the blades when they collapse. Limiting the draft head prevents this.'],['Swirling flow','As the opening changes, you see a helical vortex (forward swirl), no swirl, then an axisymmetric vortex (reverse swirl). Compare with the velocity triangle under "Swirling flow".'],['Draft tube air pipe','Air let in just below the runner calms the whirling of the vortex. Under "Air pipe" you can change the shape and valve operation.'],['Tailrace and gate','The draft tube outlet is always below the tailwater level. To inspect the inside, the gate is lowered to keep the tailwater out, and then the water is drained.']],go:['#rel','See how it relates to the opening'],
  p:[['Runner outlet',-.55,-1.1,.95,'r2'],['Dead-water core',0,-2.3,0,'core'],['Air pipe',-.9,-1.55,-.1,'air'],['Air valve',-2.1,-1.55,-.25,'valve'],['Elbow',.9,-4.7,-.6],['Draft tube outlet',5.9,-4.9,0,'out'],['Manhole',0.50,-2.10,1.71],['Stiffening ribs',0.83,-1.50,1.44],['Draft tube gate',6.7,-1.0,-1.2],['Tailwater surface',8.6,-3.15,.8]]}];

$('path').innerHTML=[
 ['Penstock','Water from a height arrives with pressure and velocity. $P=9.8QH\\eta$ [kW]','M2 12H198M2 46H198M24 29H74l-9-6m9 6l-9 6M110 29h50l-9-6m9 6l-9 6'],
 ['Turbine','The blades turn the water, and the reaction turns the shaft. $T=\\dfrac{P}{\\omega}$','M100 29m-25 0a25 25 0 1 0 50 0a25 25 0 1 0-50 0M100 29q4-16 18-18M100 29q16 4 18 18M100 29q-4 16-18 18M100 29q-16-4-18-18'],
 ['Rotor','The DC-excited poles turn and make a rotating field. $N_s=\\dfrac{120f}{p}$','M100 29m-25 0a25 25 0 1 0 50 0a25 25 0 1 0-50 0M94 4h12v12H94zM94 42h12v12H94zM75 23h12v12H75zM113 23h12v12h-12z'],
 ['Stator','Three-phase voltages 120° apart appear in the winding. $E_0=4.44k_wfn\\phi$',['0','120','240'].map(p=>'M'+range(4,196,48,x=>x.toFixed(0)+' '+(29-22*Math.sin(x/96*2*Math.PI-p*RAD)).toFixed(1)).join('L')).join('')]
].map(([n,t,d])=>`<div><svg viewBox="0 0 200 58" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="${d}" fill="none" stroke="var(--cu)" stroke-width="2.5"/></svg><b>${n}</b><p>${tex(t)}</p></div>`).join('');

{let level=0,view=null;
const lift=$('lift'),info=$('info');
lift.innerHTML=LEVELS.map((l,i)=>`<button data-i="${i}"><i>${l.k}</i><span>${l.n}</span></button>`).join('');
function setLevel(i){level=i;$('m-air').hidden=i!==6;$('m-airb').hidden=i===6;[...lift.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));const l=LEVELS[i];
  info.innerHTML=`<h2>${l.t}</h2><p>${l.x}</p><ul>${l.li.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join('')}</ul><a href="${l.go[0]}">${l.go[1]}</a>`;view?.(i)}
lift.onclick=e=>{const b=e.target.closest('button');if(b)setLevel(+b.dataset.i)};

const T=window.THREE;let R=null;
function init3(){if(T)try{R=GLV(T)}catch{}
if(!R){$('nogl').hidden=false;return}
const stage=$('stage'),scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,120);
stage.prepend(R.domElement);R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
scene.environment=REAL.env(T);scene.add(new T.HemisphereLight(0xe8fbff,0x5d7476,.3));
const sun=new T.DirectionalLight(0xfff3e2,1.75);sun.position.set(-12,24,17);scene.add(sun,sun.target);REAL.shadow(T,sun,12.5,[1.5,2,0]);
const rim=new T.DirectionalLight(0xdfeeff,.5);rim.position.set(-9,2,11);scene.add(rim);
const ctl=new T.OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.minPolarAngle=.35;ctl.maxPolarAngle=1.95;

const COL={steel:[0xaab2b5,.9,.36,'mill'],dark:[0x353e43,.6,.5,'cast'],shaft:[0xcdd2d4,.96,.2,'mill'],paint:[0x4c6a70,.3,.42,'paint'],iron:[0x747d82,.65,.48,'lam'],cast:[0x7d8789,.55,.5,'cast'],cu:[0xb96a3a,.9,.36,'cast'],ins:[0x863a26,.05,.5,'paint'],conc:[0x73746e,0,.95,'conc'],draft:[0x2c434c,.05,.92,'conc'],cut:[0xb23c28,.1,.6,'paint'],cutc:[0x9a5a4a,0,.95,'conc'],blade:[0xd3cbbb,.95,.24,'paint'],gvane:[0xbcc6c6,.95,.28,'paint'],vane:[0x6fb4c6,.4,.4,'paint'],skin:[0xc99a7a,0,.6,'paint'],wear:[0x2f4668,0,.8,'paint'],plate:[0x7d878a,.75,.45,'plate'],cab:[0xaeb6b1,.12,.42,'paint'],dk:[0x161d21,.2,.5,'paint'],oil:[0xd2a52a,.25,.42,'paint'],tank:[0x9db2ae,.35,.4,'paint']};
const mats=LEVELS.map(()=>({}));
const M=(l,c)=>mats[l][c]||(mats[l][c]=Object.assign(REAL.mat(new T.MeshStandardMaterial({color:new T.Color(COL[c][0]).convertSRGBToLinear(),metalness:COL[c][1],roughness:COL[c][2],side:T.DoubleSide}),COL[c][3]),{userData:{o:1,l,e:c==='conc'||c==='cutc'||c==='draft'?.55:1}}));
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
const O3=new T.Object3D();
function bag(){const L=[];return{add(g,x=0,y=0,z=0,ry=0,rx=0,rz=0){O3.position.set(x,y,z);O3.rotation.set(rx,ry,rz,'YXZ');O3.updateMatrix();const q=(g.index?g.toNonIndexed():g.clone());q.applyMatrix4(O3.matrix);if(!q.attributes.normal)q.computeVertexNormals();L.push(q);return this},
 at(g,r,a,y,rx=0,rz=0){return this.add(g,...at(r,a,y),a,rx,rz)},
 make(l,c,p){if(!L.length)return null;let n=0;for(const g of L)n+=g.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;for(const g of L){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));L.length=0;return mesh(G,M(l,c),p)}}}
function aroundBag(n,l,c,fn,a0=0){const bc=bag(),bf=bag();for(let i=0;i<n;i++){const a=a0+i*2*Math.PI/n;if(!inCut(a))fn(bc,a);fn(bf,a)}bc.make(l,c,cutG);bf.make(l,c,fullG)}
const LL=.33,LP=60*RAD,RP=1.53,DP=-.06; // ガイドベーンのレバーの長さと角度、調速リングのピンの半径と角度
const BXG=(w,h,d)=>new T.BoxGeometry(w,h,d),CG=(r,h,s=8)=>new T.CylinderGeometry(r,r,h,s);
const tube=(pts,r,s=8,rs=6)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),s,r,rs);
const sector=(r1,r2,w,h)=>{const sh=new T.Shape();sh.absarc(0,0,r2,-w/2,w/2,false);sh.absarc(0,0,r1,w/2,-w/2,true);const g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,curveSegments:8});g.rotateX(-H);return g};
function hoop(l,c,r,y,t){const g1=new T.TorusGeometry(r,t,6,72,Q);g1.rotateX(-H);mesh(g1,M(l,c),cutG,0,y,0).rotation.y=-H;const g2=new T.TorusGeometry(r,t,6,96);g2.rotateX(-H);mesh(g2,M(l,c),fullG,0,y,0)}
function caps(l,c,prof){for(const a of[-H,Math.PI])mesh(new T.ShapeGeometry(new T.Shape(prof.map(q=>new T.Vector2(...q)))),M(l,c),cutG).rotation.y=a}
const only=[];
function person(l,x,y,z,ry){const g=new T.Group();fixed.add(g);g.position.set(x,y,z);g.rotation.y=ry;const m=(geo,c,px,py,pz)=>mesh(geo,M(l,c),g,px,py,pz);
 for(const sd of[-.09,.09]){m(CG(.065,.82,10),'dk',sd,.41,0);m(CG(.045,.58,8),'wear',sd*2.5,1.1,0)}
 m(new T.CylinderGeometry(.15,.17,.62,14),'wear',0,1.13,0);m(new T.SphereGeometry(.105,14,10),'skin',0,1.55,0);m(new T.SphereGeometry(.125,14,8,0,6.2832,0,H),'oil',0,1.59,0);return g}

ring(1,'conc',box(3.75,6.2,6.7,6.95),'cutc');
ring(2,'conc',box(4.25,4.6,3.5,6.7),'cutc');
ring(3,'conc',box(2.9,6.2,3.2,3.5),'cutc');
ring(4,'conc',box(2.65,3,1.4,3.2),'cutc');
ring(4,'conc',box(2.65,6.2,1.15,1.4),'cutc');
cyl(1,'shaft',.17,.17,6.9,8.15,rotor);
for(const y of[7.35,7.75]){cyl(1,'cu',.34,.34,y-.1,y+.1,rotor);cyl(1,'dk',.3,.3,y-.2,y-.1,rotor)}
cyl(1,'dark',.36,.36,8.15,8.28,rotor);for(let i=0;i<24;i++){const a=i*15*RAD,o=mesh(new T.BoxGeometry(.08,.13,.05),M(1,'steel'),rotor,...at(.39,a,8.215));o.rotation.y=a}
cyl(1,'dk',.2,.2,7.15,7.95,rotor,0,0,24);{const b=bag();for(const[y,a]of[[7.35,0],[7.75,Math.PI]])b.add(BXG(.03,y-6.9,.05),...at(.215,a,(y+6.9)/2),a);b.make(1,'cu',rotor)}
for(const a of[.5,2.2,3.75,5.3])cyl(1,'steel',.04,.04,6.95,7.95,fixed,...[at(.75,a)[0],at(.75,a)[2]],10);
{const st=bag(),hd=bag(),br=bag(),cu=bag();for(const y of[7.35,7.75]){const t=new T.TorusGeometry(.75,.022,6,48);t.rotateX(H);st.add(t,0,y+.09,0);
  for(let k=0;k<6;k++){const a=.3+k*Math.PI/3;st.at(BXG(.3,.035,.04),.6,a,y+.09);hd.at(BXG(.13,.13,.1),.47,a,y);br.at(BXG(.1,.08,.07),.385,a,y);cu.add(tube([at(.5,a,y+.07),at(.56,a,y+.17),at(.66,a,y+.1)],.008,6,4))}}
 st.make(1,'steel',fixed);hd.make(1,'dk',fixed);br.make(1,'dark',fixed);cu.make(1,'cu',fixed)}
for(const a of[.9,2.6])bx(1,'cab',.3,.12,.1,fixed,.58,a,8.215);
[[.38,'cab',.95],[.63,'cab',.95],[.1,'cab',.8]].forEach(([a,c,w],i)=>{const o=new T.Group();fixed.add(o);o.position.set(...at(4.95,a,6.95));o.rotation.y=a+H;
  mesh(new T.BoxGeometry(w,1.75,.6),M(1,c),o,0,.875,0);const d=-.31;mesh(new T.BoxGeometry(w*.7,.35,.02),M(1,'dk'),o,0,1.4,d);
  for(let k=0;k<3;k++)mesh(new T.BoxGeometry(.1,.07,.03),M(1,k?'steel':'cut'),o,-w*.25+k*w*.25,1.08,d);for(let k=0;k<4;k++)mesh(new T.BoxGeometry(w*.7,.03,.02),M(1,'dark'),o,0,.25+k*.1,d)});
{const c=new T.CatmullRomCurve3([[4.1,7,-1.7],[2.6,6.99,-1.3],[1.2,7.02,-.7],[.66,7.35,-.36]].map(p=>new T.Vector3(...p)));mesh(new T.TubeGeometry(c,30,.045,8),M(1,'cu'),fixed);mesh(tube([[4.1,7,-1.45],[2.6,6.99,-1.05],[1.2,7.06,-.5],[.7,7.84,-.28]],.045,30,8),M(1,'cu'),fixed)}
{const a=.95,o=new T.Group();fixed.add(o);o.position.set(...at(4.95,a,6.95));o.rotation.y=a+H;mesh(new T.BoxGeometry(1.05,1.15,.7),M(1,'paint'),o,0,.575,0);for(let k=0;k<7;k++)mesh(new T.BoxGeometry(.03,.9,.86),M(1,'dark'),o,-.42+k*.14,.55,0);
 for(const x of[-.3,0,.3]){mesh(new T.CylinderGeometry(.05,.07,.3,10),M(1,'cab'),o,x,1.3,-.12);mesh(new T.CylinderGeometry(.035,.035,.22,8),M(1,'cab'),o,x,1.26,.18)}}
person(1,...at(4.15,.5,6.95),.5+H);
ring(1,'plate',box(.95,3.75,6.78,6.86));
{const cr=bag(),cf=bag(),rl=bag(),rf=bag(),yc=10.4;
 for(const z of[-5.3,5.3])for(const[x0,x1]of[[-3.3,0],[0,3.3]]){const g=BXG(x1-x0,.32,.22),c=z>0&&x0<0;(c?cf:cr).add(g,(x0+x1)/2,yc,z);(c?rf:rl).add(BXG(x1-x0,.05,.06),(x0+x1)/2,yc+.185,z)}
 for(const x of[-3,3])for(const z of[-5.3,5.3]){const c=z>0&&x<0;(c?cf:cr).add(BXG(.2,yc-7.11,.2),x,(yc+6.95-.16)/2,z)}
 const X=2.2;for(const dz of[-.35,.35])cr.add(BXG(.28,.5,10.9),X+dz,yc+.45,0);cr.add(BXG(.9,.12,10.9),X,yc+.75,0);for(const z of[-5.3,5.3])cr.add(BXG(1.1,.35,.5),X,yc+.3,z);
 cr.add(BXG(1.1,.45,1.2),X,yc+.95,.6);rl.add(CG(.015,1.8,6),X-.1,yc-.2,.6);rl.add(CG(.015,1.8,6),X+.1,yc-.2,.6);cr.add(BXG(.4,.3,.25),X,yc-1.15,.6);
 {const g=new T.TorusGeometry(.13,.035,8,16,1.5*Math.PI);g.rotateZ(-.4);rl.add(g,X,yc-1.45,.6)}
 cr.make(1,'paint',fixed);cf.make(1,'paint',fullG);rl.make(1,'dark',fixed);rf.make(1,'dark',fullG)}
{const R=6.05,y=6.95;for(const[par,a0,a1,n]of[[cutG,-H,Math.PI,36],[fullG,0,2*Math.PI,48]]){const b=bag(),full=par===fullG;
  for(const h of[.55,1.05])b.add(tube(range(a0,a1,n,a=>at(R,a,y+h)),.025,n*2,6));for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;if(full&&i===n)break;b.add(CG(.022,1.05,6),...at(R,a,y+.525))}b.make(1,'oil',par)}}
cyl(2,'shaft',.32,.32,4.1,6.9,rotor);
{const lat=(pr,n=96)=>new T.LatheGeometry([...pr,pr[0]].map(p=>new T.Vector2(...p)),n);
 cyl(2,'dark',.62,.62,4.5,5.5,rotor);const sp=bag(),ir=bag(),dk=bag(),st=bag();
 for(const y of[4.45,5.5])sp.add(lat([[.3,y],[.78,y],[.78,y+.05],[.3,y+.05]]));
 for(let i=0;i<8;i++){const a=i*45*RAD;sp.at(BXG(1.2,.9,.06),1.2,a,5);for(const y of[4.53,5.47])sp.at(BXG(1.2,.05,.24),1.2,a,y);
  for(const r of[.9,1.25,1.6])sp.at(BXG(.035,.84,.22),r,a,5);
  {const sh=new T.Shape([[0,0],[.34,0],[0,.3]].map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(sh,{depth:.04,bevelEnabled:false});g.translate(0,0,-.02);for(const sy of[1,-1]){const q=g.clone();if(sy<0)q.scale(1,-1,1);sp.add(q,...at(.62,a,5+sy*.04),a)}}
  st.at(BXG(.07,1.26,.12),1.8,a,5)}
 ir.add(lat([[1.8,4.36],[2.12,4.36],[2.12,5.64],[1.8,5.64]]));for(let k=1;k<12;k++)dk.add(lat([[1.797,4.36+k*.107],[1.8,4.36+k*.107],[1.8,4.364+k*.107],[1.797,4.364+k*.107]]));
 for(let i=0;i<24;i++){const a=(i+.5)*15*RAD;for(const y of[4.62,4.88,5.12,5.38])dk.at(BXG(.34,.045,.07),1.96,a,y)}
 st.add(lat([[1.62,4.3],[2.12,4.3],[2.12,4.36],[1.62,4.36]]));
 const shoe=(()=>{const z=.25,pts=[[2.35,-z*.62],[2.38,-z],...range(-1,1,12,t=>[2.465-.035*t*t,z*t]),[2.38,z],[2.35,z*.62]];const g=new T.ExtrudeGeometry(new T.Shape(pts.map(p=>new T.Vector2(...p))),{depth:1.2,bevelEnabled:false,curveSegments:2});g.rotateX(-H);g.translate(0,-.6,0);return g})();
 const rr=(w,h,r)=>{const s=new T.Shape(),x=w/2,y=h/2;s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);return s};
 const ringSh=(w,h,iw,ih,r)=>{const s=rr(w,h,r);s.holes.push(rr(iw,ih,.03));return s},coil=(w,h,d,x0)=>{const g=new T.ExtrudeGeometry(ringSh(w,h,.24,1.24,.07),{depth:d,bevelEnabled:false,curveSegments:3});g.rotateY(H);g.translate(x0,0,0);return g};
 const cu=bag(),fe=bag(),bar=CG(.016,1.32,6);
 for(let i=0;i<24;i++){const a=i*15*RAD;fe.at(BXG(.24,1.2,.22),2.235,a,5);fe.add(shoe,0,5,0,a);for(const y of[4.385,5.615])st.at(BXG(.34,.03,.5),2.29,a,y);
  for(let k=0;k<6;k++)cu.add(coil(.42-.012*(k%2),1.42,.027,2.14+k*.031),0,5,0,a);for(const x of[2.125,2.33])dk.add(coil(.46,1.46,.012,x),0,5,0,a);
  for(const k of[-.18,-.09,0,.09,.18])cu.add(bar,...at(2.445,a+k/2.45,5));for(const y of[4.34,5.66])cu.at(BXG(.04,.03,.46),2.445,a,y);
  cu.at(BXG(.03,.03,.32),2.445,a+7.5*RAD,5.66);cu.at(BXG(.03,.03,.32),2.445,a+7.5*RAD,4.34);
  cu.at(BXG(.035,.035,.5),2.24,a+7.5*RAD,5.74);dk.at(BXG(.12,.9,.05),2.3,a+7.5*RAD,5)}
 sp.make(2,'paint',rotor);ir.make(2,'iron',rotor);dk.make(2,'dark',rotor);st.make(2,'steel',rotor);cu.make(2,'cu',rotor);fe.make(2,'iron',rotor)}
for(let i=0;i<12;i++){const a=i*30*RAD;const o=bx(2,'steel',.34,.14,.03,rotor,1.95,a,5.74);o.rotation.y=a+.5}
ring(2,'iron',box(2.82,3.2,4.4,5.6));
{const lc=(pr)=>[new T.LatheGeometry([...pr,pr[0]].map(p=>new T.Vector2(...p)),72,0,Q),new T.LatheGeometry([...pr,pr[0]].map(p=>new T.Vector2(...p)),96)];
 const dc=bag(),df=bag(),sc=bag(),sf=bag();for(let k=1;k<10;k++){const y=4.4+k*.12;const[c,f]=lc(box(2.655,3.205,y-.01,y+.01));dc.add(c);df.add(f)}
 for(const y of[4.36,5.6]){const[c,f]=lc(box(2.84,3.17,y,y+.04));sc.add(c);sf.add(f)}
 dc.make(2,'dark',cutG);df.make(2,'dark',fullG);sc.make(2,'steel',cutG);sf.make(2,'steel',fullG)}
const SL=5*RAD,PT=12.5*RAD;
aroundBag(72,2,'iron',(b,a)=>b.at(BXG(.16,1.2,.15),2.74,a+SL/2,5));
aroundBag(72,2,'dark',(b,a)=>b.at(BXG(.02,1.2,.075),2.672,a,5));
aroundBag(72,2,'steel',(b,a)=>{for(const y of[4.37,5.63])b.at(BXG(.16,.02,.05),2.74,a+SL/2,y)});
aroundBag(36,2,'steel',(b,a)=>{for(const y of[4.3,5.7])b.add(CG(.035,.05,6),...at(3.1,a,y));b.add(CG(.016,1.44,6),...at(3.1,a,5))},2.5*RAD);
aroundBag(72,2,'ins',(b,a)=>{b.at(BXG(.055,1.32,.062),2.715,a,5);b.at(BXG(.055,1.32,.062),2.785,a,5);
  for(const s of[1,-1]){const y0=5+s*.66,k=s>0?1:.78,Y=d=>y0+s*d*k;
   b.add(tube([at(2.715,a,y0),at(2.73,a+PT*.25,Y(.13)),at(2.84,a+PT*.75,Y(.29)),at(2.925,a+PT,Y(.36))],.022,8,5));
   b.add(tube([at(2.785,a,y0),at(2.8,a-PT*.25,Y(.11)),at(2.885,a-PT*.75,Y(.27)),at(2.935,a-PT,Y(.35))],.022,8,5));
   b.add(BXG(.05,.06,.05),...at(2.93,a+PT,Y(.37)),a+PT)}});
for(const y of[6.07,6.14,6.21])ring(2,'cu',box(2.97,3.05,y-.025,y+.025));ring(2,'cu',box(2.97,3.05,3.92,3.98));
ring(2,'paint',box(3.42,3.5,3.95,6.15));for(const y of[4.4,5,5.6])ring(2,'paint',box(3.2,3.42,y-.03,y+.03));
aroundBag(24,2,'paint',(b,a)=>b.at(BXG(.22,1.14,.03),3.31,a,5),7.5*RAD);
around(6,(a,g)=>{const o=bx(2,'steel',.34,1.35,1.1,g,3.72,a,5);for(let k=0;k<9;k++)bx(2,'dark',.36,1.2,.02,g,3.72,a+(k-4)*.034,5)},30*RAD);
aroundBag(6,2,'paint',(b,a)=>{for(const y of[4.28,5.72])b.at(BXG(.4,.1,1.16),3.72,a,y)},30*RAD);
aroundBag(6,2,'dk',(b,a)=>b.at(BXG(.02,1.0,.9),3.515,a,5),30*RAD);
aroundBag(6,2,'vane',(b,a)=>b.add(CG(.04,.5,8),...at(4.0,a-.07,4.0)),30*RAD);aroundBag(6,2,'dark',(b,a)=>b.add(CG(.04,.66,8),...at(4.0,a+.07,3.92)),30*RAD);
hoop(2,'vane',4.06,3.78,.04);hoop(2,'dark',4.06,3.62,.04);
{const al=bag(),cu=bag(),ins=bag();for(const a of[5.0,5.09,5.18]){cu.add(tube([at(3.0,a,6.14),at(3.2,a,6.3),at(3.62,a,6.32)],.035,10,6));al.add(CG(.13,1.9,16),...at(4.55,a,6.32),a,0,H);al.add(CG(.13,2.82,16),...at(5.5,a,4.91));al.add(new T.SphereGeometry(.13,12,8),...at(5.5,a,6.32));ins.add(CG(.165,.05,16),...at(3.62,a,6.32),a,0,H)}
 for(const a of[2.9,2.99,3.08])cu.add(tube([at(3.0,a,3.96),at(3.3,a,3.9),at(4.0,a,3.9),at(4.95,2.99,3.95)],.03,14,6));
 al.make(2,'shaft',fixed);cu.make(2,'cu',fixed);ins.make(2,'cab',fixed);
 const o=new T.Group();fixed.add(o);o.position.set(...at(5.3,2.99,3.5));o.rotation.y=2.99+H;mesh(new T.BoxGeometry(.95,1.35,.65),M(2,'cab'),o,0,.675,0);mesh(new T.BoxGeometry(.6,.3,.02),M(2,'dk'),o,0,1.0,-.335);for(let k=0;k<4;k++)mesh(new T.BoxGeometry(.6,.03,.02),M(2,'dark'),o,0,.25+k*.1,-.335)}
cyl(2,'shaft',.75,.75,6.3,6.42,rotor);cyl(2,'shaft',.5,.5,6.42,6.62,rotor);cyl(2,'steel',.8,.8,6.284,6.3,rotor);
ring(2,'paint',[[.5,5.98],[1.1,5.98],[1.1,6.72],[1.02,6.72],[1.02,6.06],[.5,6.06]]);ring(2,'paint',box(.56,1.16,6.72,6.76));
aroundBag(8,2,'cu',(b,a)=>b.add(sector(.44,.8,.62,.07),0,6.19,0,a),.2);aroundBag(8,2,'shaft',(b,a)=>b.add(sector(.44,.8,.62,.022),0,6.26,0,a),.2);
aroundBag(8,2,'steel',(b,a)=>{b.add(new T.SphereGeometry(.05,10,8),...at(.62,a,6.165));b.add(CG(.035,.1,8),...at(.62,a,6.105));b.add(CG(.06,.03,6),...at(.62,a,6.078))},.2);
for(const y of[6.11,6.17,6.23])hoop(2,'cu',.93,y,.022);caps(2,'oil',box(.82,1.02,6.065,6.3));
around(8,(a,g)=>{bx(2,'paint',2.4,.42,.12,g,2.3,a,6.42);bx(2,'paint',2.4,.05,.3,g,2.3,a,6.62)},0);
aroundBag(8,2,'paint',(b,a)=>b.at(BXG(2.4,.05,.3),2.3,a,6.22));aroundBag(8,2,'steel',(b,a)=>{b.at(BXG(.3,.06,.42),3.38,a,6.18);for(const sd of[-.045,.045])b.add(CG(.03,.12,6),...at(3.38,a+sd,6.24))});
cyl(3,'shaft',.32,.32,2.75,4.1,rotor);cyl(3,'shaft',.62,.62,2.62,2.76,rotor);cyl(3,'shaft',.62,.62,2.46,2.6,rotor);
{const b=bag(),n=bag();for(let i=0;i<12;i++){const a=i*30*RAD;b.add(CG(.045,.46,8),...at(.5,a,2.61));for(const y of[2.87,2.35])n.add(CG(.075,.06,6),...at(.5,a,y))}b.make(3,'dark',rotor);n.make(3,'steel',rotor)}
ring(3,'paint',[[.46,3.5],[.95,3.5],[.95,4],[.87,4],[.87,3.58],[.46,3.58]]);ring(3,'paint',box(.37,.95,4,4.03));cyl(3,'shaft',.335,.335,3.6,3.98,rotor);
aroundBag(8,3,'cu',(b,a)=>b.add(sector(.34,.45,.66,.3),0,3.65,0,a),.2);
aroundBag(8,3,'steel',(b,a)=>{b.add(CG(.03,.5,8),...at(.7,a,3.8),a,0,H);b.add(CG(.055,.04,6),...at(.97,a,3.8),a,0,H);b.add(CG(.055,.04,6),...at(.48,a,3.8),a,0,H)},.2);
for(const y of[3.63,3.7])hoop(3,'cu',.76,y,.02);caps(3,'oil',box(.47,.87,3.585,3.8));
around(6,(a,g)=>bx(3,'paint',2.5,.4,.12,g,2.2,a,3.72),0);aroundBag(6,3,'paint',(b,a)=>{for(const y of[3.535,3.905])b.at(BXG(2.5,.04,.34),2.2,a,y)});
aroundBag(6,3,'steel',(b,a)=>{b.at(BXG(.4,.03,.5),3.25,a,3.512);for(const sd of[-.06,.06])b.add(CG(.03,.1,6),...at(3.3,a+sd,3.56))});
aroundBag(6,3,'dark',(b,a)=>{b.add(CG(.14,.2,16),...at(1.9,a,4.03));b.add(CG(.17,.03,16),...at(1.9,a,3.942))});aroundBag(6,3,'shaft',(b,a)=>b.add(CG(.085,.1,12),...at(1.9,a,4.17)));
aroundBag(6,3,'steel',(b,a)=>b.at(BXG(.3,.035,.3),1.9,a,4.225));aroundBag(6,3,'cut',(b,a)=>b.at(BXG(.28,.04,.28),1.9,a,4.262));
hoop(3,'vane',1.62,3.98,.018);aroundBag(6,3,'vane',(b,a)=>b.add(CG(.015,.16,6),...at(1.7,a,3.98),a,0,H));
cyl(4,'shaft',.32,.32,.3,2.46,rotor);
ring(4,'paint',[[.37,.96],[.78,.96],[.78,1.4],[.37,1.4],[.37,1.36],[.72,1.36],[.72,1.0],[.37,1.0]]);cyl(4,'shaft',.335,.335,.64,1.34,rotor);
aroundBag(8,4,'cu',(b,a)=>b.add(sector(.34,.45,.66,.28),0,1.04,0,a),.2);
aroundBag(8,4,'steel',(b,a)=>{b.add(CG(.028,.36,8),...at(.62,a,1.2),a,0,H);b.add(CG(.05,.04,6),...at(.8,a,1.2),a,0,H)},.2);
hoop(4,'cu',.62,1.07,.018);caps(4,'oil',box(.46,.72,1.005,1.22));
ring(4,'paint',[[.52,.62],[.6,.62],[.6,.93],[.37,.93],[.37,.89],[.52,.89]]);ring(4,'dk',box(.34,.5,.64,.7));ring(4,'steel',box(.36,.5,.71,.78));ring(4,'dk',box(.34,.5,.79,.85));
ring(4,'steel',[[.6,.62],[1.05,.62],[1.05,.74],[1.01,.74],[1.01,.66],[.6,.66]]);
{const a=2.75;mesh(tube([at(2.62,a,1.32),at(1.6,a,1.32),at(1.0,a,1.24),at(.86,a,.92),at(.6,a,.745)],.03,28,8),M(4,'vane'),fixed);mesh(new T.CylinderGeometry(.06,.06,.1,14),M(4,'dark'),fixed,...at(1.9,a,1.32));
 mesh(tube([at(1.0,a+.22,.66),at(1.25,a+.2,.86),at(2.62,a+.12,.92)],.028,24,8),M(4,'dark'),fixed)}
{const a=1.25,b=bag(),t=new T.Vector3(-Math.sin(a),0,-Math.cos(a));for(const s of[-.17,.17]){const p=at(2.55,a,2.17);b.add(CG(.018,2.66,6),p[0]+t.x*s,p[1],p[2]+t.z*s)}
 for(let y=1.0;y<3.45;y+=.26){b.add(CG(.012,.34,6),...at(2.55,a,y),0,0,H)}
 for(let y=1.9;y<3.45;y+=.4){const g=new T.TorusGeometry(.3,.012,5,16,Math.PI);g.rotateX(H);b.add(g,...at(2.55,a,y),a+H)}b.make(4,'oil',fixed)}
const oring=new T.Group();scene.add(oring);
{const g=new T.LatheGeometry([[1.5,1],[1.72,1],[1.72,1.14],[1.5,1.14],[1.5,1]].map(p=>new T.Vector2(...p)),80);mesh(g,M(4,'oil'),oring)}
{const b=bag(),d=bag();for(let i=0;i<20;i++){const a=i*2*Math.PI/20+DP;b.add(CG(.06,.05,12),...at(RP,a,1.165));d.add(CG(.026,.13,10),...at(RP,a,1.22))}b.make(4,'oil',oring);d.make(4,'dark',oring)}
const SV={th:[.5,.5+Math.PI],off:[.75,-.75],rl:2.12,rb:2.45,y:1.07},servo=[];
SV.th.forEach((th,i)=>{const lug=bag();lug.at(BXG(.5,.09,.16),1.95,th,SV.y);lug.make(4,'oil',oring);const pn=bag();pn.add(CG(.05,.22,10),...at(SV.rl,th,SV.y));pn.make(4,'dark',oring);
 const ab=th+SV.off[i],B=at(SV.rb,ab,SV.y),g=new T.Group();fixed.add(g);g.position.set(...B);const cy=(r,l,c,x,sg=16)=>{const o=mesh(new T.CylinderGeometry(r,r,l,sg),M(4,c),g,x,0,0);o.rotation.z=H;return o};
 cy(.17,1.1,'paint',.55);for(const x of[.03,1.07])cy(.21,.06,'dark',x);cy(.09,.1,'dark',1.15);const rod=cy(.06,1.1,'shaft',0,12),eye=mesh(new T.BoxGeometry(.16,.12,.15),M(4,'steel'),g);
 for(const x of[.16,.94])mesh(new T.CylinderGeometry(.03,.03,.16,8),M(4,'oil'),g,x,.22,0);
 mesh(new T.CylinderGeometry(.06,.06,.44,10),M(4,'dark'),fixed,B[0],SV.y+.03,B[2]);mesh(new T.BoxGeometry(.5,.07,.3),M(4,'paint'),fixed,...at(SV.rb+.14,ab,SV.y+.24)).rotation.y=ab;
 g.userData={th,rod,eye};servo.push(g)});
mesh(tube(range(-3.39,1.25,60,a=>at(2.6,a,1.34)),.025,120,6),M(4,'oil'),fixed);mesh(tube(range(-3.39,1.25,60,a=>at(2.6,a,1.27)),.025,120,6),M(4,'dark'),fixed);
mesh(tube([at(2.6,-1.32,1.34),at(3.0,-1.32,1.5),at(3.34,-1.32,1.6)],.025,10,6),M(4,'oil'),fixed);mesh(tube([at(2.6,-1.27,1.27),at(3.0,-1.27,1.46),at(3.34,-1.27,1.54)],.025,10,6),M(4,'dark'),fixed);
{const o=new T.Group();fixed.add(o);o.position.set(...at(3.6,-1.32,1.4));o.rotation.y=-1.32-H;o.scale.setScalar(1.4);mesh(new T.BoxGeometry(1,1.3,.55),M(4,'cab'),o,0,.65,0);mesh(new T.BoxGeometry(.5,.28,.02),M(4,'dk'),o,0,1.02,-.29);mesh(new T.CylinderGeometry(.11,.11,.03,20),M(4,'cut'),o,.33,1.02,-.29).rotation.x=H;
 for(const x of[-.12,.1])mesh(new T.CylinderGeometry(.075,.075,.03,18),M(4,'cab'),o,x,1.02,-.305).rotation.x=H;{const t=mesh(new T.TorusGeometry(.12,.02,6,20),M(4,'dark'),o,-.2,.55,-.33)}mesh(new T.BoxGeometry(.05,.3,.05),M(4,'steel'),o,.25,.6,-.31);
 {const q=at(3.6,-1.0),b=bag(),v=bag();v.add(CG(.022,.8,6),...at(3.2,-1.0,2.32));for(const y of[1.95,2.69])b.add(CG(.02,.1,6),...at(3.22,-1.0,y),-1.0,0,H);b.add(CG(.05,.22,8),q[0],3.3,q[2]);b.add(CG(.09,.04,12),q[0],3.42,q[2]);for(let k=0;k<3;k++)b.add(CG(.035,.42,6),...at(.3,k*2.094,1.6).map((e,n)=>e+(n===0?q[0]:n===2?q[2]:0)));v.make(4,'vane',fixed);b.make(4,'steel',fixed);
  const o2=new T.Group();fixed.add(o2);o2.position.set(...at(4.55,-1.12,1.4));o2.rotation.y=-1.12+H;mesh(new T.BoxGeometry(1.3,.5,.75),M(4,'paint'),o2,0,.25,0);for(const x of[-.35,.35]){mesh(new T.CylinderGeometry(.14,.14,.42,16),M(4,'dark'),o2,x,.71,0);mesh(new T.CylinderGeometry(.09,.09,.1,12),M(4,'steel'),o2,x,.97,0)}}
 person(4,...at(3.75,-1.66,1.4),-1.66+H+2.6);
 const p=at(3.6,-1.0);cyl(4,'tank',.36,.36,1.75,2.85,fixed,p[0],p[2]);mesh(new T.SphereGeometry(.36,24,12),M(4,'tank'),fixed,p[0],2.85,p[2]);mesh(new T.SphereGeometry(.36,24,12),M(4,'tank'),fixed,p[0],1.75,p[2])}
const Rs=a=>.2+.72*Math.sqrt(1-a/(2*Math.PI)),Rc=a=>2.2+Rs(a)*.93;
const casing=(a0,a1,p)=>surf(70,28,(u,v)=>{const a=a0+(a1-a0)*u,t=.42+v*(2*Math.PI-.84),r=Rs(a),R1=Rc(a)-r*Math.cos(t);return at(Math.max(2.14,R1),a,.1+r*Math.sin(t))},M(5,'paint'),p);
casing(0,Math.PI,cutG);casing(Q,2*Math.PI*.995,cutG);casing(0,2*Math.PI*.995,fullG);
for(const a of[Math.PI,Q])surf(1,40,(u,v)=>{const t=.42+v*(2*Math.PI-.84),r=Rs(a)+.05*u,R1=Rc(a)-r*Math.cos(t);return at(Math.max(2.12,R1),a,.1+r*Math.sin(t))},M(5,'cut'),cutG);
const PX=Rc(0),PY=.1;
{const pipeS=(r0,r1,z0,z1,c,nz=6)=>{const f=(t0,t1)=>(u,v)=>{const t=t0+(t1-t0)*v,r=r0+(r1-r0)*u;return[PX-r*Math.cos(t),PY+r*Math.sin(t),z0+(z1-z0)*u]};surf(nz,24,f(H,3*H),M(5,c),cutG);surf(nz,44,f(0,2*Math.PI),M(5,c),fullG);
  for(const t of[H,3*H])surf(nz,1,(u,v)=>{const r=r0+(r1-r0)*u+.05*v;return[PX-r*Math.cos(t),PY+r*Math.sin(t),z0+(z1-z0)*u]},M(5,'cut'),cutG)},
  pring=(z,r,t,c)=>{const g1=new T.TorusGeometry(r,t,8,24,Math.PI);g1.rotateZ(-H);mesh(g1,M(5,c),cutG,PX,PY,z);mesh(new T.TorusGeometry(r,t,8,44),M(5,c),fullG,PX,PY,z)};
 pipeS(Rs(0),Rs(0)*1.04,0,3.4,'paint',20);for(const z of[1.2,2.9])pring(z,Rs(0)*1.04,.06,'dark');
 pipeS(.99,.99,3.4,3.85,'steel',2);for(const z of[3.43,3.82])pring(z,1.0,.045,'dark');{const b=bag();for(let k=0;k<9;k++){const t=H+k*Math.PI/8;b.add(CG(.02,.5,6),PX-1.02*Math.cos(t),PY+1.02*Math.sin(t),3.625,0,H)}b.make(5,'steel',fixed)}
 pipeS(1.0,1.0,3.85,4.55,'iron',2);for(const z of[3.88,4.52])pring(z,1.0,.05,'dark');
 {const d=mesh(new T.SphereGeometry(.9,32,14),M(5,'steel'),fixed,PX,PY,4.2);d.scale.set(1,.11,1);const sh=mesh(CG(.1,2.75,14),M(5,'shaft'),fixed,PX,PY,4.2);sh.rotation.z=H;for(const sd of[-1,1]){const bo=mesh(CG(.2,.28,16),M(5,'cast'),fixed,PX+sd*1.12,PY,4.2);bo.rotation.z=H}
  const X=PX-1.36;mesh(BXG(.09,.16,1.3),M(5,'steel'),fixed,X,PY,4.75);mesh(BXG(.34,.5,.42),M(5,'dark'),fixed,X,PY-.06,5.45);mesh(CG(.14,1.0,16),M(5,'paint'),fixed,X,-1.0,4.95);mesh(CG(.055,.75,10),M(5,'shaft'),fixed,X,-.2,4.95);mesh(BXG(.5,.12,.5),M(5,'conc'),fixed,X,-1.56,4.95)}
 mesh(tube([[PX+.9,PY,4.95],[PX+1.36,PY,4.86],[PX+1.46,PY,4.05],[PX+1.36,PY,3.24],[PX+.9,PY,3.15]],.09,30,10),M(5,'paint'),fixed);{const v=mesh(CG(.17,.34,14),M(5,'cast'),fixed,PX+1.46,PY,4.05);v.rotation.x=H;mesh(CG(.025,.3,6),M(5,'steel'),fixed,PX+1.46,PY+.28,4.05);mesh(new T.TorusGeometry(.13,.02,6,20),M(5,'cut'),fixed,PX+1.46,PY+.43,4.05).rotation.x=H}
 pipeS(.97,.97,4.55,7.9,'paint',4);for(const z of[5.3,6.2,7.0])pring(z,.99,.045,'dark');mesh(BXG(2.5,1.4,.7),M(5,'conc'),fixed,PX,PY-1.0,7.5)}
{const P=(a,t,d=0)=>{const r=Rs(a)+d,R1=Rc(a)-r*Math.cos(t);return at(Math.max(2.14,R1),a,.1+r*Math.sin(t))},N=(a,t)=>{const v=new T.Vector3(...at(-Math.cos(t),a,Math.sin(t)));return v.normalize()};
 const sc=bag(),sf=bag();for(let k=1;k<12;k++){const a=k*Math.PI/6,g=tube(range(.42,2*Math.PI-.42,24,t=>P(a,t,.006)),.012,48,5);if(!inCut(a))sc.add(g);sf.add(g)}
 const lg=tube(range(.05,2*Math.PI*.99,60,a=>P(a,Math.PI,.006)),.012,120,5);sf.add(lg);sc.add(tube(range(.05,Math.PI,30,a=>P(a,Math.PI,.006)),.012,60,5));sc.add(tube(range(Q,2*Math.PI*.99,16,a=>P(a,Math.PI,.006)),.012,30,5));
 sc.make(5,'dark',cutG);sf.make(5,'dark',fullG);
 const up=new T.Vector3(0,1,0),put=(g,m,a,t,d,par)=>{const o=mesh(g,m,par,...P(a,t,d));o.quaternion.setFromUnitVectors(up,N(a,t));return o};
 for(const par of[cutG,fullG]){put(new T.CylinderGeometry(.17,.17,.1,28),M(5,'paint'),.45,1.75,.03,par);put(new T.CylinderGeometry(.2,.2,.035,28),M(5,'steel'),.45,1.75,.09,par);
  for(let k=0;k<10;k++){const o=put(new T.CylinderGeometry(.018,.018,.05,6),M(5,'dark'),.45,1.75,.12,par);const w=new T.Vector3(...at(.17,k*36*RAD,0)).applyQuaternion(o.quaternion);o.position.add(w)}
  for(const t of[Math.PI,.75]){put(new T.CylinderGeometry(.028,.028,.16,10),M(5,'steel'),.95,t,.07,par);put(new T.CylinderGeometry(.045,.045,.05,8),M(5,'dark'),.95,t,.16,par)}}}
ring(5,'steel',box(2.2,2.3,.5,.535));ring(5,'steel',box(2.2,2.3,-.335,-.3));
ring(5,'steel',box(2.0,2.2,.36,.5));ring(5,'steel',box(2.0,2.2,-.3,-.16));
const foil=(L,w)=>{const s=new T.Shape();s.moveTo(-L/2,0);s.quadraticCurveTo(-L/4,w,L/2,0);s.quadraticCurveTo(-L/4,-w,-L/2,0);return s};
{const g=new T.ExtrudeGeometry(foil(.3,.09),{depth:.52,bevelEnabled:false});around(20,(a,p)=>{const o=mesh(g,M(5,'steel'),p,...at(2.1,a,-.16));o.rotation.set(-H,0,a+H+.55)},.08)}
const gv=[];{const g=new T.ExtrudeGeometry(foil(.5,.1),{depth:.5,bevelEnabled:false});around(20,(a,p)=>{const o=new T.Group();p.add(o);o.position.set(...at(1.82,a));o.userData.a=a;
  const b=mesh(g,M(5,'gvane'),o,0,-.15,0);b.rotation.x=-H;const st=mesh(new T.CylinderGeometry(.045,.045,.95,10),M(5,'steel'),o,0,.8,0);
  const lv=new T.Group();o.add(lv);lv.rotation.y=LP;mesh(new T.CylinderGeometry(.075,.075,.1,16),M(4,'steel'),lv,0,1.2,0);mesh(new T.BoxGeometry(LL,.05,.075),M(4,'steel'),lv,LL/2,1.2,0);
  mesh(new T.CylinderGeometry(.032,.032,.13,10),M(4,'dark'),lv,LL,1.22,0);mesh(new T.CylinderGeometry(.024,.024,.13,10),M(4,'cut'),lv,.13,1.22,0);
  const lk=new T.Group();p.add(lk);mesh(new T.BoxGeometry(1,.035,.06),M(4,'steel'),lk);for(const e of[-.5,.5]){const q=mesh(new T.CylinderGeometry(.045,.045,.035,12),M(4,'steel'),lk,e,0,0);q.userData.end=1}
  o.userData.lk=lk;gv.push(o)})}
ring(5,'cast',[[.45,.42],[1.18,.42],[1.18,.47],[1.52,.47],[1.52,.395],[2.0,.37],[2.0,.5],[1.1,.62],[.45,.62]]);ring(5,'cast',[[1.66,-.16],[2.0,-.16],[2.0,-.3],[1.75,-.36],[1.66,-.3]]);
{const sh=new T.Shape([[.8,.62],[1.1,.62],[1.95,.5],[1.95,.6],[1.2,.8],[.8,.8]].map(p=>new T.Vector2(...p))),rib=new T.ExtrudeGeometry(sh,{depth:.04,bevelEnabled:false});rib.translate(0,0,-.02);
 aroundBag(20,5,'cast',(b,a)=>b.add(rib,0,0,0,a),Math.PI/20);aroundBag(20,5,'steel',(b,a)=>{b.add(CG(.085,.24,16),...at(1.82,a,.62));b.add(CG(.11,.03,16),...at(1.82,a,.75))})}
const crown=v=>[1.58-1.22*Math.pow(v,.8),.36-.86*Math.pow(v,1.5)],band=v=>[1.62-.36*Math.sin(v*H),-.14-.86*v];
mesh(new T.LatheGeometry(range(0,1,24,v=>new T.Vector2(crown(v)[0],crown(v)[1]+.03)),64),M(5,'steel'),rotor);
cyl(5,'steel',.34,.5,.1,.42,rotor);mesh(new T.LatheGeometry([[.36,-.48],[.26,-.75],[.02,-.92]].map(p=>new T.Vector2(...p)),40),M(5,'steel'),rotor);
mesh(new T.LatheGeometry([...range(0,1,18,v=>new T.Vector2(band(v)[0]+.005,band(v)[1])),...range(1,0,18,v=>new T.Vector2(band(v)[0]+.05,band(v)[1]))],64),M(5,'steel'),rotor);
{const th=v=>Math.max(.004,.03*(2.969*Math.sqrt(v)-1.26*v-3.516*v*v+2.843*v**3-1.015*v**4)),fil=u=>1+1.6*Math.exp(-u/.045)+1.6*Math.exp(-(1-u)/.045);
 for(let i=0;i<13;i++){const a0=i*2*Math.PI/13;surf(10,44,(u,q)=>{const sg=2*q-1,v=(1-Math.cos(Math.PI*Math.abs(sg)))/2,c=crown(v),b=band(v),r=c[0]+(b[0]-c[0])*u,y=c[1]+(b[1]-c[1])*u;
  return at(r,a0+.22*Math.sin(v*2.4)-1.0*Math.pow(v,1.7)*(1-.25*u)+Math.sign(sg)*th(v)*fil(u)/r,y)},M(5,'blade'),rotor)}}
mesh(new T.LatheGeometry([[1.56,-.16],[1.655,-.16],[1.655,-.18],[1.625,-.18],[1.625,-.205],[1.655,-.205],[1.655,-.225],[1.625,-.225],[1.625,-.25],[1.655,-.25],[1.655,-.27],[1.56,-.27],[1.56,-.16]].map(p=>new T.Vector2(...p)),96),M(5,'steel'),rotor);
for(const r of[1.24,1.34,1.44])mesh(new T.LatheGeometry([[r,.28],[r+.035,.28],[r+.035,.455],[r,.455],[r,.28]].map(p=>new T.Vector2(...p)),96),M(5,'steel'),rotor);
ring(6,'draft',[[1.3,-1.02],[1.36,-1.02],[1.66,-2.8],[1.6,-2.8]]);ring(5,'cast',box(1.36,1.75,-1.02,-.36));
{const ro=y=>1.36+.3*(-1.02-y)/1.78;for(const y of[-1.45,-1.95,-2.45])hoop(6,'dark',ro(y)+.035,y,.035);aroundBag(12,6,'dark',(b,a)=>b.at(BXG(.1,1.7,.03),ro(-1.91)+.055,a,-1.91,0,.167));
 const a=5.0,y=-2.1,st=bag(),dk=bag(),C=new T.Vector3(...at(ro(y)+.2,a,y)),tg=new T.Vector3(-Math.sin(a),0,-Math.cos(a));dk.add(CG(.24,.22,20),...at(ro(y)+.08,a,y),a,0,H);st.add(CG(.29,.04,20),...C.toArray(),a,0,H);
 for(let k=0;k<8;k++){const q=C.clone().addScaledVector(tg,.25*Math.sin(k*.7854));q.y+=.25*Math.cos(k*.7854);st.add(CG(.022,.07,6),q.x+.02*Math.cos(a),q.y,q.z-.02*Math.sin(a),a,0,H)}dk.make(6,'dark',fixed);st.make(6,'steel',fixed)}
{const path=new T.CatmullRomCurve3([[0,-2.8,0],[0,-3.5,0],[.5,-4.4,0],[1.7,-4.95,0],[3.6,-5.05,0],[6.2,-4.95,0]].map(p=>new T.Vector3(...p)));
 const sweep=(p0,p1)=>(u,v)=>{const p=path.getPoint(u),t=path.getTangent(u),n=new T.Vector3(-t.y,t.x,0),f=p0+(p1-p0)*v,wide=1.6+1.1*u*u,high=1.6-.35*u;return[p.x+n.x*high*Math.cos(f),p.y+n.y*high*Math.cos(f),wide*Math.sin(f)]};
 surf(40,30,sweep(Math.PI,2*Math.PI),M(6,'draft'),cutG);surf(40,50,sweep(0,2*Math.PI),M(6,'draft'),fullG);
 for(const f of[0,Math.PI]){const s=sweep(f,f);surf(40,1,(u,v)=>{const a=s(u,0),p=path.getPoint(u);const k=1+.05*v;return[p.x+(a[0]-p.x)*k,p.y+(a[1]-p.y)*k,.012]},M(6,'cut'),cutG)}
 var draft=path}
{const X=6.2,cb=bag(),nf=bag(),st=bag(),dk=bag();cb.add(BXG(4.7,.3,6.2),X+2.35,-6.37,0);cb.add(BXG(4.7,4.3,.3),X+2.35,-4.37,-2.95);nf.add(BXG(4.7,4.3,.3),X+2.35,-4.37,2.95);cb.add(BXG(.3,.8,6.2),X+.15,-3.3,0);
 for(const z of[-2.85,2.85])st.add(BXG(.2,6.9,.2),X+.5,-2.8,z);st.add(BXG(.12,2.6,5.5),X+.5,-1.0,0);for(const y of[-1.95,-1.0,-.05])dk.add(BXG(.2,.1,5.5),X+.5,y,0);
 st.add(BXG(.4,.3,6.1),X+.5,.65,0);dk.add(CG(.18,1.3,14),X+.5,.95,0,0,H);for(const z of[-.5,.5])dk.add(CG(.012,.35,5),X+.5,.47,z);
 cb.make(6,'conc',fixed);nf.make(6,'conc',fullG);st.make(6,'steel',fixed);dk.make(6,'dark',fixed);
 const wm=new T.MeshStandardMaterial({color:new T.Color(0x1f8fd6).convertSRGBToLinear(),transparent:true,opacity:.62,roughness:.7,metalness:0,depthWrite:false,side:T.DoubleSide}),w=mesh(BXG(4.4,.03,5.6),WTR.mat(wm,{s:2.2}),scene,X+2.5,-3.15,0);only.push({o:w,l:6})}
COL.air=[0xe08f3a,.4,.4,'paint'];COL.hole=[0x13262a,.1,.8,'paint'];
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
function flow(dt,g){const h=hydro(g);for(let i=0;i<N;i++){const w=wp[i];w.t+=dt*.16*(.15+g);if(w.t>.64||w.t<-.16){w.t=-.15+Math.random()*.04;w.a=Math.random()*6.2;w.h=Math.random();w.k=Math.random()}
  const t=w.t;let p,v;const e=w.a,f=2*Math.PI*w.k;
  if(t<0){const r=.8*Math.sqrt(w.h),z=3.4-t/.15*4.4,k=Math.abs(z-4.2)<.75?1+.12*(1-Math.abs(z-4.2)/.75):1;v=h.v0;p=[Rc(0)+r*Math.cos(f),.1+r*k*Math.sin(f)+(Math.abs(z-4.2)<.75?Math.sign(Math.sin(f))*.07*(1-Math.abs(z-4.2)/.75):0),z]}
  else if(t<.12){const s=t/.12,r=Rs(0)*.8*Math.sqrt(w.h);v=h.v0;p=[Rc(0)+r*Math.cos(f),.1+r*Math.sin(f),3.4*(1-s)]}
  else if(t<.5){const s=(t-.12)/.38,a=e*Math.min(1,s*1.25),r=Rs(a)*.75*Math.sqrt(w.h),z=Math.max(0,(s-.72)/.28);const rr=(Rc(a)+r*Math.cos(f))*(1-z)+1.65*z;v=h.v0*1.2+(h.c1-h.v0*1.2)*z;p=at(rr,a+z*.5,(.1+r*Math.sin(f))*(1-z)+(-.1+.42*w.h)*z)}
  else{const q=(t-.5)/.14,c=crown(q),b=band(q),u=.1+.8*w.h;v=h.c1+(h.c2-h.c1)*q;p=at(c[0]+(b[0]-c[0])*u,e+.5+.25*q,c[1]+(b[1]-c[1])*u)}
  water.put(i,p,cmap(v))}water.done()}
const NW=420,wd=cloud(NW,.13),wq=range(0,NW-1,NW-1,()=>({t:Math.random(),s:Math.random()<.5?1:-1,a:Math.random(),h:Math.random()})),WH=new T.Color(1,.9,.3),WC=new T.Color(.3,.72,1),WT=new T.Color();
const WP=[[1.3,0],[2.2,.03],[2.66,.06],[3.3,.08],[3.55,.08],[3.92,.1],[4.14,.3],[4.14,.9],[3.6,1.1],[2.6,1.1],[1.5,1.0],[1.15,.5],[1.3,0]]; // [半径, 鉄心の中央からの高さ]
function wind(dt){wd.visible=water.visible&&level===2&&cut;if(!wd.visible)return;for(let i=0;i<NW;i++){const w=wq[i];w.t+=Math.min(dt,.1)*.1*(.7+.6*w.h);if(w.t>=1){w.t%=1;w.a=Math.random();w.h=Math.random();w.s=Math.random()<.5?1:-1}
  const x=w.t*(WP.length-1),k=Math.min(WP.length-2,Math.floor(x)),f=x-k,r=WP[k][0]+(WP[k+1][0]-WP[k][0])*f,d=WP[k][1]+(WP[k+1][1]-WP[k][1])*f,sp=k<5?.5*w.h*Math.min(1,(r-1.3)/1.2):k<6?.5*w.h*(1-f):.06*w.h,a=w.a<.5?Math.PI+.03+w.a*.3:Q-.03-(w.a-.5)*.3;
  wd.put(i,at(r,a,5+w.s*(d+sp)),k>=6?WC:WT.copy(WC).lerp(WH,Math.max(0,Math.min(1,(r-2.3)/.9))))}wd.done()}
const DL=range(0,1,80,u=>{const c=draft.getPoint(u),n=draft.getTangent(u);return[c.x,c.y,n.x,n.y]});
function dpos(s,q,f){if(s<.35){const z=Math.max(0,s)/.35;return at((1.2+.35*z)*q,f,-1-1.8*z)}const u=Math.min(1,(s-.35)/.65),d=DL[Math.round(u*80)],h=q*(1.5-.3*u);return[d[0]-d[3]*h*Math.cos(f),d[1]+d[2]*h*Math.cos(f),-(1.5+u)*q*Math.sin(f)]}
const rad=s=>s<.35?1.2+s:1.55+.4*(s-.35),core=(h,s)=>h.rc*Math.min(1,s/.05)*(s<.45?1:Math.max(0,1-(s-.45)/.35));
const TAIL=6,NF=innerWidth<700?600:1000,NR=innerWidth<700?1000:1700,NC=innerWidth<700?700:1300;
const fl=cloud(NF*TAIL,.07),vr=cloud(NR,.085),dc=cloud(NC,.08),NB=innerWidth<700?600:1100,ab=cloud(NB,.075),bp=range(1,NB,NB-1,()=>({s:9,q:0,f:0,h:Math.random(),n:0})),CA=lin(0xffffff),rnd=Math.random;WTR.trail(T,fl,{size:.07,stride:TAIL,len:.8,w:.34});
const fp=range(1,NF,NF-1,()=>({s:rnd(),h:rnd(),f:rnd()*6.3})),vp=range(1,NR,NR-1,()=>({t:rnd(),f:rnd()*6.3,h:rnd(),n:Math.floor(rnd()*3)})),cp=range(1,NC,NC-1,()=>({s:rnd(),h:rnd(),f:rnd()*6.3}));
const CR=lin(0xff7a52),CV=lin(0xc9a6ff),BG=lin(0x1c333b);let prec=0,ph3=0;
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
WTR.trail(T,water,{size:.075,w:.34,len:.9});
// リアルな水: 水圧管・ケーシング・吸出し管を満たす水。断面表示では手前を切り取る
const wCP=[new T.Plane(new T.Vector3(1,0,0),0),new T.Plane(new T.Vector3(0,0,-1),0)],WBI=[],WBO=[],f2=2*Math.PI;
WBI.push(WTR.body(T,(u,v)=>[PX-.87*Math.cos(v*f2),PY+.87*Math.sin(v*f2),7.9-7.9*u],20,32,7.9,scene,{op:.34}));
WBI.push(WTR.body(T,(u,v)=>{const a=u*f2*.99,t=v*f2,r=Rs(a)*.955;return at(Math.max(2.16,Rc(a)-r*Math.cos(t)),a,.1+r*Math.sin(t))},90,32,15,scene,{op:.34}));
for(const a of[Math.PI,Q]){const e=WTR.body(T,(u,v)=>{const t=v*f2,r=Rs(a)*.955*u;return at(Math.max(2.16,Rc(a)-r*Math.cos(t)),a,.1+r*Math.sin(t))},6,32,.6,scene,{op:.3,sp:0});e.userData.cap=1;WBI.push(e)}
WBO.push(WTR.body(T,(u,v)=>dpos(u,.985,v*f2),70,40,9,scene,{op:.2}));
const wbody=g=>{const tr=water.children[0];if(tr)tr.material.uniforms.op.value=level===6?.18:.9;const A=water.visible&&(level===0||level===5),B=water.visible&&(level===0||level===6),p=cut?wCP:null;for(const e of WBI){e.visible=A&&(!e.userData.cap||cut);if(!e.userData.cap){e.material.clippingPlanes=p;e.material.clipIntersection=true;e.userData.sp=run?.3+2.4*g:0}}for(const e of WBO){e.visible=B;e.material.clippingPlanes=p;e.material.clipIntersection=true;e.userData.sp=run?.2+1.6*g:0}};
const seen=()=>level===0||level===6;
const vec=new T.Group();scene.add(vec);const mkV=c=>{const m=new T.MeshBasicMaterial({color:lin(c),depthTest:false}),o=new T.Group();o.s=mesh(new T.CylinderGeometry(.022,.022,1,10),m,o);o.h=mesh(new T.ConeGeometry(.065,.17,14),m,o);o.s.renderOrder=o.h.renderOrder=10;vec.add(o);return o},VU=mkV(0x2fd0a6),VW=mkV(0xff9a52),VC=mkV(0x6cc0ff),UP=new T.Vector3(0,1,0);
function setV(o,a,b){const d=b.clone().sub(a),l=d.length();o.visible=l>.06;if(!o.visible)return;o.position.copy(a);o.quaternion.setFromUnitVectors(UP,d.normalize());const b1=Math.max(.01,l-.17);o.s.scale.y=b1;o.s.position.y=b1/2;o.h.position.y=l-.085}
const VU1=mkV(0x2fd0a6),VW1=mkV(0xff9a52),VC1=mkV(0x6cc0ff),inV=[VU1,VW1,VC1],VP=[];
const vtx=['u₁','w₁','c₁','u₂','w₂','c₂'].map((t,i)=>{const e=document.createElement('div');e.className='vtag';e.textContent=t;e.style.color=['#2fd0a6','#ff9a52','#6cc0ff'][i%3];e.hidden=true;$('stage').append(e);return e});
const velTab=()=>document.documentElement.dataset.tab==='vel';
function vectors(h){const a=222*RAD,k=.05,o=new T.Vector3(...at(1.02,a,-1.12)),t=new T.Vector3(-Math.sin(a),0,-Math.cos(a)),U=o.clone().addScaledVector(t,21*k),C=o.clone().addScaledVector(t,h.cu2*k);C.y-=h.cm2*k;setV(VU,o,U);setV(VW,U,C);setV(VC,o,C);
 const q=h.qr,cm1=8.9*q,eh=.93-.5*(q-1)**2,cu1=(eh*9.81*HY.H+HY.u2*h.cu2)/HY.u1,k1=.055,o1=new T.Vector3(...at(1.64,a-22*RAD,.12)),ri=new T.Vector3(-Math.cos(a-22*RAD),0,Math.sin(a-22*RAD)),t1=new T.Vector3(-Math.sin(a-22*RAD),0,-Math.cos(a-22*RAD)),U1=o1.clone().addScaledVector(t1,HY.u1*k1),C1=o1.clone().addScaledVector(t1,cu1*k1).addScaledVector(ri,cm1*k1);
 setV(VU1,o1,U1);setV(VW1,U1,C1);setV(VC1,o1,C1);const iv=velTab();inV.forEach(v=>v.visible=v.visible&&iv);
 VP.length=0;VP.push(iv&&[o1,U1],iv&&[U1,C1],iv&&[o1,C1],iv&&[o,U],iv&&[U,C],iv&&[o,C])}
function vlabels(w,h){vtx.forEach((e,i)=>{const p=VP[i];if(!vec.visible||!p){e.hidden=true;return}const f=[.8,.5,.55][i%3],d=[[4,-22],[6,-8],[-26,2]][i%3];v3.copy(p[0]).lerp(p[1],f).project(cam);e.hidden=false;e.style.transform=`translate(${(v3.x+1)*w/2+d[0]}px,${(1-v3.y)*h/2+d[1]}px)`})}
let par=true,tri=true,hk='';
function value(k,h,g){if(k==='air'||k==='valve'){const a=airOf(g);return k==='air'?`<b>Air ${a.qa.toFixed(1)}%</b>`:`<b>Open ${(a.val*100).toFixed(0)}%</b>`}const u=(p,v)=>`<b>${g<.3&&k!=='out'?'':p.toFixed(0).replace('-','−')+' kPa / '}${v.toFixed(1)} m/s</b>`;
  return k==='in'?u(h.p0*9.81,h.v0):k==='r1'?u(h.p1*9.81,h.c1):k==='r2'?u(h.p2*9.81,h.c2):k==='out'?u(29.4,h.v3):h.rc?`<b>Velocity almost 0 / about ${(h.rc*100).toFixed(0)}% of the pipe diameter</b>`:' <b>None</b>'}
function readout(){const g=$('m-gate').value/100,h=hydro(g),key=[g,HY.H,HY.Hs,level,par,tri,water.visible,AIR.t,AIR.m,AIR.v,AIR.f,velTab()].join();if(key===hk)return;hk=key;
  LEVELS[level].p.forEach(([n,,,,k,off],i)=>{if(tagEls[i]){const ai=k==='air'||k==='valve';tagEls[i].hidden=ai?!AIR.t||!!off:!!k&&(!par||velTab()&&k!=='core');tagEls[i].innerHTML=n+(k?value(k,h,g):'');tagEls[i].classList.toggle('core',k==='core')}});
  const t=tri&&level>4;vec.visible=t;vectors(h);$('ov-tri').hidden=!t||velTab();$('ov-key').hidden=!(water.visible&&(seen()||level===5));$('ov-sw').hidden=!seen();$('ov-air').hidden=!AIR.t;
  if(t){$('tri3').innerHTML=triSVG(h);$('tri3t').textContent=`Opening ${(g*100).toFixed(0)}%: ${ZONE[h.zone][0]}`}}
let run=!still,cut=true,hz=50,dragged=false;const goal={p:new T.Vector3(),t:new T.Vector3(),on:0};
const tog=(id,f)=>$(id).onclick=()=>{const v=$(id).getAttribute('aria-pressed')!=='true';$(id).setAttribute('aria-pressed',v);f(v)};
$('m-run').setAttribute('aria-pressed',run);tog('m-run',v=>run=v);tog('m-cut',v=>{cut=v;sync()});tog('m-water',v=>{water.visible=v;if(!run)swirl(0,$('m-gate').value/100);if(!v)fl.visible=vr.visible=dc.visible=ab.visible=false});tog('m-par',v=>par=v);tog('m-tri',v=>tri=v);
$('m-hz').onclick=()=>{hz=110-hz;$('m-hz').textContent=hz+' Hz';lab()};
const lab=()=>{$('m-slowo').textContent='of real speed: '+$('m-slow').value+'%';$('m-gateo').textContent=$('m-gate').value+'%';$('m-speed').textContent=`24 poles, ${120*hz/24} min⁻¹`};
$('m-slow').oninput=lab;$('m-gate').oninput=()=>{lab();gate()};lab();
function sync(){cutG.visible=cut;fullG.visible=!cut;REAL.need()}sync();
function gate(){const g=$('m-gate').value/100;if(!run&&water.visible)swirl(0,g);for(const o of gv)o.rotation.y=o.userData.a+H+.12+.30*g; // 0%で周方向、開くほど半径方向へ。85%で約22°(ランナ入口の水の角度 α₁ 17°に近い)
  oring.rotation.y=-.064*g;for(const o of gv){const{a,lk}=o.userData,ry=o.rotation.y,c=at(1.82,a),A=new T.Vector3(c[0]+LL*Math.cos(ry+LP),1.25,c[2]-LL*Math.sin(ry+LP)),B=new T.Vector3(...at(RP,a+DP-.064*g,1.25)),d=B.clone().sub(A),l=d.length();
   lk.position.copy(A).add(B).multiplyScalar(.5);lk.rotation.y=Math.atan2(-d.z,d.x);lk.children[0].scale.x=l;lk.children[1].position.x=-l/2;lk.children[2].position.x=l/2}for(const sv of servo){const{th,rod,eye}=sv.userData,P=at(SV.rl,th-.064*g,SV.y),dx=P[0]-sv.position.x,dz=P[2]-sv.position.z,l=Math.hypot(dx,dz);sv.rotation.y=Math.atan2(-dz,dx);rod.position.x=l-.55;eye.position.x=l}REAL.need()}
gate();
// 影: 選んでいない階は薄く見せるので、影も落とさない
const sh=[];scene.traverse(o=>{if(o.isMesh&&o.material.userData?.o){o.receiveShadow=true;sh.push(o)}});const shad=i=>{for(const o of sh)o.castShadow=!i||o.material.userData.l===i;REAL.need()};
const tags=$('stage');let tagEls=[];
view=i=>{const l=LEVELS[i];for(const[j,m]of mats.entries())for(const k in m){const on=!i||j===i,x=m[k];x.transparent=!on;x.opacity=on?1:.055;x.envMapIntensity=on?x.userData.e:.15;x.depthWrite=on;x.needsUpdate=true}
  for(const q of only)q.o.visible=!i||q.l===i;wind(0);shad(i);
  tagEls.forEach(e=>e.remove());tagEls=l.p.map(([n])=>{const e=document.createElement('div');e.className='tag';e.textContent=n;tags.append(e);return e});hk='';if(!run)swirl(0,$('m-gate').value/100);readout();
  const k=Math.max(!i&&document.documentElement.classList.contains("fs3")?1.34:1,1.18/cam.aspect);goal.t.set(l.tx??0,l.y,l.tz??0);goal.p.set(-.5,i===5&&velTab()?.5:l.e??.36,.8).normalize().multiplyScalar(l.d*k).add(goal.t);goal.on=1;Z.moved=false;Z.base(l.d*k);Z.fit();if(still){cam.position.copy(goal.p);ctl.target.copy(goal.t);goal.on=0}};
ctl.addEventListener('start',()=>goal.on=0);
new MutationObserver(()=>{if(level===5)view(5)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-tab']});const Z=zoom3d($('stage'),cam,ctl,()=>view(level));WTR.btn($('stage'));
function size(){const w=stage.clientWidth,h=R.domElement.clientHeight;if(!w||!h){R.setSize(2,2,false);return}R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(Z.moved)R.render(scene,cam);else view(level)}
new ResizeObserver(size).observe(stage);
const v3=new T.Vector3();
function labels(){const w=stage.clientWidth,h=stage.clientHeight,L=[],Rr=[];
  LEVELS[level].p.forEach(([,x,y,z],i)=>{v3.set(x,y,z).project(cam);const o={i,x:(v3.x+1)*w/2,y:(1-v3.y)*h/2};if(!tagEls[i].hidden)(o.x<w/2?L:Rr).push(o)});const ov=$('ov'),flo=getComputedStyle(ov).position==='absolute',lim=k=>flo&&!$(k).hidden?h-$(k).offsetHeight-14:h;
  let s='';for(const[side,a]of[[0,L],[1,Rr]]){a.sort((p,q)=>p.y-q.y);const Hh=lim(side?'ov-key':'ov-tri'),hs=a.map(o=>tagEls[o.i].offsetHeight+7);let y=10,rest=hs.reduce((p,q)=>p+q,0);a.forEach((o,k)=>{o.ty=Math.max(y,Math.min(o.y-12,Hh-rest));rest-=hs[k];y=o.ty+hs[k]});
    for(const o of a){const e=tagEls[o.i],tx=side?w-e.offsetWidth-8:8;e.style.transform=`translate(${tx}px,${o.ty}px)`;e.style.left=e.style.top=0;const ex=side?tx:tx+e.offsetWidth;s+=`<path d="M${ex} ${o.ty+12}L${o.x} ${o.y}" stroke="#f2f8f7" stroke-width="1.3"/><circle cx="${o.x}" cy="${o.y}" r="3.5" fill="#ff7a5f" stroke="#fff"/>`}}
  $('leads').innerHTML=s;vlabels(w,h)}
let last=0;function frame(t){if(cur!=='model'){last=0;return}requestAnimationFrame(frame);const dt=Math.min(.05,last?(t-last)/1000:0);last=t;
  if(run){rotor.rotation.y+=dt*(hz/12)*2*Math.PI*$('m-slow').value/100;wind(dt);if(water.visible){flow(dt,$('m-gate').value/100);if(seen())swirl(dt,$('m-gate').value/100);else fl.visible=vr.visible=dc.visible=ab.visible=false}}
  {const g=$('m-gate').value/100,h=hydro(g);const ak=airOf(g).k;SND.set(run?{flow:water.visible?.25+.6*h.qr:0,hum:.7,speed:hz/50,rope:ak*(h.zone===1?Math.min(1,.4+h.S*.4):h.zone===0?.5:h.zone===3?.35:0)}:{})}
  if(goal.on){const k=1-Math.exp(-dt*4.5);cam.position.lerp(goal.p,k);ctl.target.lerp(goal.t,k);if(cam.position.distanceTo(goal.p)<.01)goal.on=0}
  wbody($('m-gate').value/100);readout();ctl.update();R.render(scene,cam);labels()}
onShow.model=()=>{REAL.need();size();rel();dispatchEvent(new Event('resize'));requestAnimationFrame(frame)};
cam.position.set(-7,9,13);flow(0,.8);swirl(0,.8);
airPipe();window.__m={rot(x){run=false},wd,cam,ctl,goal,draw(i){setLevel(i);cam.position.copy(goal.p);ctl.target.copy(goal.t);goal.on=0;flow(0,$('m-gate').value/100);wind(0);swirl(0,$('m-gate').value/100);if(!seen())fl.visible=vr.visible=dc.visible=ab.visible=false;readout();ctl.update();R.render(scene,cam);labels()},shot(p,t){cam.position.set(...p);ctl.target.set(...t);ctl.update();R.render(scene,cam);labels()}};
}
{let h=null;onShow.model=()=>{if(!h){const prev=onShow.model;init3();h=onShow.model!==prev?onShow.model:rel;onShow.model=prev}h()}}
setLevel(0)}
