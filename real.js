// 3Dを実物の質感に近づける共通部品。env:金属に映る周りの明るさ、mat:表面のむら(コンクリート、塗装、削った鋼、積層鋼板)、shadow:影
const REAL=(()=>{let tx=null;const need=()=>{if(GLV.g)GLV.g.shadowMap.needsUpdate=true};
const env=T=>{if(tx)return tx;const e=new T.Scene(),C=(h,i)=>new T.Color(h).convertSRGBToLinear().multiplyScalar(i),pn=(c,i,w,h,p)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:C(c,i),side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);e.add(m)};
 e.add(new T.Mesh(new T.SphereGeometry(20,24,12),new T.MeshBasicMaterial({color:C(0x2e3f4b,1),side:T.BackSide})));pn(0xfff4e2,7,9,5,[-6,10,7]);pn(0xdcefff,3.5,5,12,[13,3,6]);pn(0xdcefff,2.4,4,10,[-14,2,2]);pn(0xffffff,1.6,12,3,[0,5,-14]);pn(0x6d6258,1,30,30,[0,-12,0]);const q=new T.PMREMGenerator(GLV.g);tx=q.fromScene(e,.03).texture;q.dispose();return tx};
// 模様は部品ごとの座標から計算するので、画像もUVもいらない。薄く見せる部品では計算を省く
const N=`varying vec3 vRP;float rh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float rn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float rk(float a){return clamp(1.2-fwidth(a)*1.6,0.,1.);}
`;
const K={conc:[`float a=rn(vRP*1.3)*.5+rn(vRP*4.7)*.3+rn(vRP*17.)*.2;float s=rn(vRP*46.);diffuseColor.rgb*=.66+.6*a;diffuseColor.rgb*=1.-.28*smoothstep(.74,.9,s)*rk(vRP.x*46.);float jy=abs(fract(vRP.y/.9)-.5);diffuseColor.rgb*=1.-.22*smoothstep(.488,.497,jy)*rk(vRP.y*8.);`,''],
 paint:[`diffuseColor.rgb*=.9+.2*rn(vRP*2.6)*.6+.08*rn(vRP*21.);`,`roughnessFactor*=.82+.4*rn(vRP*5.);`],
 plate:[`vec2 q=vRP.xz*9.;vec2 c=fract(q)-.5;float o=mod(floor(q.x)+floor(q.y),2.);c=o>.5?vec2(c.x+c.y,c.x-c.y):vec2(c.x-c.y,c.x+c.y);float d=smoothstep(1.,.75,length(c*vec2(1.7,6.)))*rk(q.x)*rk(q.y);diffuseColor.rgb*=.8+.2*rn(vRP*3.)+.38*d;`,`roughnessFactor*=.9+.3*rn(vRP*6.);`],
 cast:[`diffuseColor.rgb*=.8+.24*rn(vRP*6.)+.14*rn(vRP*48.);`,`roughnessFactor*=.85+.35*rn(vRP*9.);`],
 mill:[`float t=vRP.y*260.;diffuseColor.rgb*=.95+.05*rn(vec3(t,1.,1.))*rk(t)+.05*rn(vRP*3.);`,`roughnessFactor*=.9+.2*rn(vRP*7.);`],
 tape:[`float t=(vRP.y+vRP.z+vRP.x*.3)*22.;diffuseColor.rgb*=.86+.2*rn(vRP*5.);diffuseColor.rgb*=1.-.3*smoothstep(.36,.5,abs(fract(t)-.5))*rk(t);`,`roughnessFactor*=.9+.25*rn(vRP*9.);`],
 lam:[`float t=vRP.y*46.;diffuseColor.rgb*=.8+.2*rn(vRP*4.);diffuseColor.rgb*=1.-.4*smoothstep(.34,.5,abs(fract(t)-.5))*rk(t);`,`roughnessFactor*=.9+.3*rn(vRP*8.);`]};
K.metal=[`diffuseColor.rgb*=.9+.12*rn(vRP*4.)+.06*rn(vRP*38.);`,`roughnessFactor*=.85+.32*rn(vRP*6.);`];K.conc2=[K.conc[0].split('float jy')[0],''];
// 地形: 草地(頂点の色に細かいむら)、岩の断面(ななめの地層と割れ目)、砂利
K.grass=[`float ga=rn(vRP*2.1)*.45+rn(vRP*9.)*.35+rn(vRP*37.)*.2;diffuseColor.rgb*=.6+.8*ga;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,1.04,.78),smoothstep(.55,.8,rn(vRP*3.3+7.)));`,''];
K.rock=[`vec3 rq=vRP+.5*vec3(rn(vRP*.9),rn(vRP*.9+5.),0.);float ry=rq.y+rq.x*.28;float rb=rn(vec3(ry*3.2,rq.x*.35,vRP.z*.5));float rg=rn(vRP*7.)*.6+rn(vRP*26.)*.4;float rc=1.-smoothstep(.0,.05,abs(fract(ry*1.7)-.5)*(.6+rn(vRP*4.)));float rv=1.-smoothstep(.0,.035,abs(rn(vRP*2.3)-.5));diffuseColor.rgb*=(.55+.55*rb)*(.72+.56*rg);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.24,.15)*(.5+rg),smoothstep(.55,.75,rb)*.45);diffuseColor.rgb*=1.-.45*rc*rk(ry*1.7)-.14*rv;`,''];
K.peb=[`float pa=rn(vRP*22.),pb=rn(vRP*51.),pc=rn(vRP*3.);diffuseColor.rgb*=.5+.7*pa*pb+.5*pc;`,''];
for(const x of'yz')K['lam'+x]=K.lam.map(s=>s.replace('vRP.y*46.','vRP.'+x+'*20.').replace('1.-.4*','1.-.55*'));
K.cut=[`diffuseColor.rgb*=.86+.2*rn(vRP*5.);float hq=(vRP.x+vRP.y)*13.;diffuseColor.rgb*=1.-.3*smoothstep(.36,.47,abs(fract(hq)-.5))*rk(hq);`,`roughnessFactor*=.9+.2*rn(vRP*9.);`];
const mat=(m,k)=>{const[c,r]=K[k];m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRP=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+N).replace('#include <color_fragment>','#include <color_fragment>\nif(opacity>.5){'+c+'}').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(opacity>.5){'+r+'}')};m.customProgramCacheKey=()=>'real-'+k;return m};
// 影は動くたびに計算せず、needを呼んだときだけ作り直す(軽くするため)
const shadow=(T,l,w,c,far=60)=>{const G=GLV.g.shadowMap;G.enabled=true;G.type=T.PCFSoftShadowMap;G.autoUpdate=false;l.castShadow=true;const n=innerWidth<700?1024:2048;l.shadow.mapSize.set(n,n);const q=l.shadow.camera;Object.assign(q,{left:-w,right:w,top:w,bottom:-w,near:1,far});q.updateProjectionMatrix();l.shadow.bias=-.0005;l.shadow.normalBias=.035;l.target.position.set(...c);l.target.updateMatrixWorld();need()};
// 色と金属らしさから、塗装・金属・コンクリートのどれかの質感にする。明るすぎる色は少し落とす
const auto=T=>(c,m=.3,r=.45,x={})=>{const q=new T.Color(c).convertSRGBToLinear(),o=new T.MeshStandardMaterial({color:q,metalness:m,roughness:r,side:T.DoubleSide,...x});if(x.transparent||x.map)return o;const h={};new T.Color(c).getHSL(h);
 const metal=m>=.5,co=!metal&&m<=.06&&r>=.8&&h.s<.3&&h.l>.3;o.metalness=metal?.9:m>=.3?.35:m;o.color.setHSL(h.h,h.s*(metal?.95:.84),h.l*(metal?.92:h.l>.75?.8:.88)).convertSRGBToLinear();return mat(o,metal?'metal':co?'conc2':'paint')};
// 影のデータは大きいので、しばらく描いていない場面の分は捨てる(次に描くときに作り直す)
const used=[],sweep=t=>{for(const u of used)if(u.t&&t-u.t>1500){u.t=0;const m=u.k.shadow;m.map?.dispose();m.map=null}};
// 場面まるごとの切り替え。描くたびにlib.jsから呼ばれ、数コマごとに影を作り直す。影の範囲は、見えている部品に合わせる
const scene=(T,s,hemi,key,rim)=>{s.environment=env(T);hemi.intensity=.32;key.intensity=1.6;rim.color.set(0xdfeeff);rim.intensity=.45;s.add(key.target);const D=key.position.clone().normalize(),sm=innerWidth<700,B=new T.Box3(),S=new T.Sphere(),C=new T.Vector3(),Z=new T.Vector3();let n=0,k=0,w0=0,c0=new T.Vector3(),last=0,ok=false;const U={k:key,t:0};used.push(U);
 const scan=()=>{B.makeEmpty();s.traverseVisible(o=>{if(!o.isMesh||!o.material.isMeshStandardMaterial)return;const t=o.material.transparent;o.castShadow=!t;o.receiveShadow=true;if(t){o.material.envMapIntensity=o.material.userData.wtOn?1.2:.15;return}if(o.isInstancedMesh||!o.geometry.attributes.position)return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();S.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);if(S.radius<14&&S.radius>0)B.expandByPoint(Z.copy(S.center).addScalar(S.radius)).expandByPoint(Z.copy(S.center).addScalar(-S.radius))});
  if(B.isEmpty())return;B.getCenter(C);const w=Math.min(16,Math.max(1,B.getSize(Z).length()/2));if(ok&&Math.abs(w-w0)<w0*.12&&C.distanceTo(c0)<w0*.12)return;w0=w;c0.copy(C);key.position.copy(C).addScaledVector(D,w*3);shadow(T,key,w,C.toArray(),w*6);key.shadow.normalBias=.004*w+.004;ok=true};
 s.userData.rl=f=>{if(f===1){n=k=0;return}const t=performance.now(),idle=t-last>300;last=U.t=t;if(idle){n=k=0;sweep(t)}if(n++%(sm?12:3))return;if(k++%8===0){s.updateMatrixWorld();scan()}need()}};
// 厚みのある羽根。f(u,v)が中心の面の点と法線と最大の厚さ[点,法線,厚さ]を返す。u:根元0〜先端1、v:入口0〜出口1。入口は丸く、出口は薄い
const foil=(T,f,nu=14,nv=22)=>{const P=[],I=[],th=v=>5*(.2969*Math.sqrt(v)-.126*v-.3516*v*v+.2843*v**3-.1015*v**4),pt=(u,s,v)=>{const[p,n,t]=f(u,v),h=s*(th(v)*t+.0035);return[p[0]+n[0]*h,p[1]+n[1]*h,p[2]+n[2]*h]},Q=(a,b,c,d)=>I.push(a,b,c,b,d,c),m=2*nv;
 for(let i=0;i<=nu;i++)for(let j=0;j<=m;j++){const g=j/nv-1,v=(1-Math.cos(Math.PI*Math.abs(g)))/2;P.push(...pt(i/nu,g<0?-1:1,v))}for(let i=0;i<nu;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;Q(a,b,a+1,b+1)}
 // 出口の縁と、根元・先端のふた
 let o=P.length/3;for(let i=0;i<=nu;i++)P.push(...pt(i/nu,-1,1),...pt(i/nu,1,1));for(let i=0;i<nu;i++)Q(o+i*2,o+i*2+1,o+i*2+2,o+i*2+3);for(const u of[0,1]){o=P.length/3;for(let j=0;j<=nv;j++){const v=(1-Math.cos(Math.PI*j/nv))/2;P.push(...pt(u,-1,v),...pt(u,1,v))}for(let j=0;j<nv;j++)Q(o+j*2,o+j*2+1,o+j*2+2,o+j*2+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g};
// 実物に近い材料の表 [色, 金属らしさ, 粗さ, 模様]
const P={shaft:[0xcdd2d4,.96,.2,'mill'],steel:[0xaab2b5,.9,.34,'mill'],zinc:[0xb9c0c2,.9,.38,'cast'],cast:[0x7d8789,.6,.48,'cast'],plate:[0x8f999c,.8,.42,'cast'],paint:[0x4c6a70,.3,.42,'paint'],gray:[0x727d7f,.3,.45,'paint'],base:[0x565d60,.55,.55,'cast'],lam:[0x747d82,.7,.44,'lamy'],lamz:[0x747d82,.7,.44,'lamz'],lamd:[0x5d666b,.7,.46,'lamy'],lamdz:[0x5d666b,.7,.46,'lamz'],cu:[0xcf8052,.9,.32,'cast'],cu2:[0xa65c33,.9,.38,'cast'],bronze:[0xb8894f,.92,.24,'mill'],fin:[0xa3683f,.85,.42,'cast'],glass:[0x97884f,0,.5,'paint'],glassg:[0x74875e,0,.55,'paint'],mica:[0xb08f58,0,.62,'tape'],amber:[0xc08a35,0,.35,'paint'],semi:[0x2b2e32,.1,.72,'tape'],insu:[0x863a26,.03,.5,'tape'],porc:[0x6e3b27,0,.16,'paint'],cut:[0xb8452f,.12,.58,'cut'],cuty:[0xd6a83e,.12,.55,'cut'],phu:[0xb8472b,.03,.5,'tape'],phv:[0xc99a2d,.03,.5,'tape'],phw:[0x3b7cad,.03,.5,'tape']};
return{env,mat,shadow,need,P,auto,scene,foil}})();
