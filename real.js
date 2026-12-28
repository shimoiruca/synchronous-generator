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
 lam:[`float t=vRP.y*46.;diffuseColor.rgb*=.8+.2*rn(vRP*4.);diffuseColor.rgb*=1.-.4*smoothstep(.34,.5,abs(fract(t)-.5))*rk(t);`,`roughnessFactor*=.9+.3*rn(vRP*8.);`]};
const mat=(m,k)=>{const[c,r]=K[k];m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRP=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+N).replace('#include <color_fragment>','#include <color_fragment>\nif(opacity>.5){'+c+'}').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(opacity>.5){'+r+'}')};m.customProgramCacheKey=()=>'real-'+k;return m};
// 影は動くたびに計算せず、needを呼んだときだけ作り直す(軽くするため)
const shadow=(T,l,w,c,far=60)=>{const G=GLV.g.shadowMap;G.enabled=true;G.type=T.PCFSoftShadowMap;G.autoUpdate=false;l.castShadow=true;const n=innerWidth<700?1024:2048;l.shadow.mapSize.set(n,n);const q=l.shadow.camera;Object.assign(q,{left:-w,right:w,top:w,bottom:-w,near:1,far});q.updateProjectionMatrix();l.shadow.bias=-.0005;l.shadow.normalBias=.035;l.target.position.set(...c);l.target.updateMatrixWorld();need()};
return{env,mat,shadow,need}})();
