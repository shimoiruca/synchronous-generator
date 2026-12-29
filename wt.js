// 「リアルな水」: 標準の粒の表示はそのまま残し、ボタンで切り替える(日英で共通)
// trail:粒を、通った跡に沿う筋と、しぶきのもやに変える。mat:水の面に波、反射、泡を付ける。body:管の中を満たす水
const WTR=(()=>{const L=[],sm=innerWidth<700,ph={value:0},en=LANG==='en',ap=()=>{for(const f of L)f(W.on)};
 const W={on:!still&&!!store.get('wtr',false),ph,L,set(v){W.on=v;store.set('wtr',v);ap();for(const b of document.querySelectorAll('.wtb'))lab(b);dispatchEvent(new Event('wt'))},reg(f){L.push(f);f(W.on)}};
 const lab=b=>{b.textContent=en?(W.on?'Water: real':'Water: simple'):(W.on?'水:リアル':'水:標準');b.setAttribute('aria-pressed',W.on)};
 W.btn=box=>{const z=box&&box.querySelector('.z3');if(!z||z.querySelector('.wtb'))return;const b=document.createElement('button');b.type='button';b.className='wtb';b.title=en?'Switch between light particles and realistic water':'軽い粒の表示と、リアルな水を切り替えます';b.onclick=e=>{e.stopPropagation();W.set(!W.on)};lab(b);z.append(b)};
 // ── 粒 → 流れの筋。粒の計算は変えず、通った位置を覚えて細い帯にする ──
 let puff=null;const soft=T=>{if(puff)return puff;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return puff=new T.CanvasTexture(c)};
 W.trail=(T,pt,o={})=>{let made=null;const size=o.size||pt.material.size,st=(o.stride||1),nP=Math.floor(pt.geometry.attributes.position.count/st),sk=sm&&nP>250?2:1,n=Math.floor(nP/sk),M=sm?5:7,jump=o.jump||Math.max(.5,size*11);
  const make=()=>{const H=new Float32Array(n*M*3),pos=new Float32Array(n*M*6),dir=new Float32Array(n*M*6),col=new Float32Array(n*M*6),inf=new Float32Array(n*M*4),ix=[];
   for(let i=0;i<n;i++)for(let m=0;m<M;m++){const a=(i*M+m)*2,f=m/(M-1);inf.set([1,f,-1,f],a*2);if(m<M-1)ix.push(a,a+1,a+2,a+2,a+1,a+3)}
   const g=new T.BufferGeometry(),A=(k,v,s)=>{const b=new T.BufferAttribute(v,s);if(k!=='inf')b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);return b},ps=A('position',pos,3),ds=A('dir',dir,3),cs=A('col',col,3);A('inf',inf,2);g.setIndex(ix);
   const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,uniforms:{w:{value:size*(o.w||.3)},op:{value:o.op||.9}},
    vertexShader:`attribute vec3 dir;attribute vec3 col;attribute vec2 inf;uniform float w;varying vec3 vC;varying vec2 vI;void main(){vC=col;vI=inf;vec4 m=modelViewMatrix*vec4(position,1.);vec3 d=(modelViewMatrix*vec4(dir,0.)).xyz+vec3(1e-6,0.,0.);vec3 s=normalize(cross(normalize(d),normalize(m.xyz)+vec3(0.,1e-5,0.)));m.xyz+=s*inf.x*w*(1.-.75*inf.y);gl_Position=projectionMatrix*m;}`,
    fragmentShader:`uniform float op;varying vec3 vC;varying vec2 vI;void main(){float e=1.-vI.x*vI.x;float a=op*e*(1.-vI.y)*(1.-.35*vI.y);gl_FragColor=vec4(mix(vC,vec3(1.),.45*pow(e,4.)*(1.-vI.y)),a);\n#include <encodings_fragment>\n}`});
   const o1=new T.Mesh(g,mat);o1.frustumCulled=false;o1.renderOrder=3;pt.add(o1);
   // しぶきと泡のもや: 白い粒と、opts.mistで選んだ割合の粒
   const pg=new T.BufferGeometry(),pp=new Float32Array(n*3),pa=new T.BufferAttribute(pp,3);pa.setUsage(T.DynamicDrawUsage);pg.setAttribute('position',pa);const pu=new T.Points(pg,new T.PointsMaterial({size:size*(o.ms||5),map:soft(T),transparent:true,opacity:o.mo||.2,depthWrite:false,color:0xf2fbff,toneMapped:false}));pu.frustumCulled=false;pu.renderOrder=4;pt.add(pu);
   let last=0,acc=0,tau=.03,peak=0,fr=0,first=true;const P=pt.geometry.attributes.position,C=pt.geometry.attributes.color;const pc=C?null:pt.material.color;
   o1.onBeforeRender=()=>{const now=performance.now(),dt=(now-last)/1000;if(dt<.004)return;last=now;if(dt>1.5)first=true;const s=P.array,ca=C&&C.array;acc+=Math.min(dt,.1);const sh=acc>=tau;if(sh)acc=0;let sum=0,c=0;
    for(let i=0;i<n;i++){const q=i*st*sk*3,x=s[q],y=s[q+1],z=s[q+2],h=i*M*3,dx=x-H[h],dy=y-H[h+1],dz=z-H[h+2],d=Math.hypot(dx,dy,dz);
     if(first||d>jump){for(let m=0;m<M;m++){H[h+m*3]=x;H[h+m*3+1]=y;H[h+m*3+2]=z}}
     else{if(sh)H.copyWithin(h+3,h,h+(M-1)*3);H[h]=x;H[h+1]=y;H[h+2]=z;if(y>-50){sum+=d;c++}}
     const r=ca?ca[q]:pc.r,g1=ca?ca[q+1]:pc.g,b=ca?ca[q+2]:pc.b;
     for(let m=0;m<M;m++){const k=h+m*3,a=Math.max(0,m-1)*3+h,e=Math.min(M-1,m+1)*3+h,j=(i*M+m)*6,X=H[a]-H[e],Y=H[a+1]-H[e+1],Z=H[a+2]-H[e+2];for(const t of[j,j+3]){pos[t]=H[k];pos[t+1]=H[k+1];pos[t+2]=H[k+2];dir[t]=X;dir[t+1]=Y;dir[t+2]=Z;col[t]=r;col[t+1]=g1;col[t+2]=b}}
     const wh=(o.white!==false&&r>.55&&g1>.72&&b>.8)||(o.mist&&(i*.618)%1<o.mist);pp[i*3]=x;pp[i*3+1]=wh?y:-999;pp[i*3+2]=z}
    first=false;if(c&&dt<.2){const v=sum/c/dt;if(v<60&&fr++>4){peak=Math.max(peak*.9995,v);tau=clamp((o.len||size*9)/Math.max(.05,peak)/(M-1),.012,.16)}}ps.needsUpdate=ds.needsUpdate=cs.needsUpdate=pa.needsUpdate=true};
   return[o1,pu]};
  W.reg(v=>{pt.material.visible=!v||!!o.keep;if(v&&!made)made=make();if(made)for(const m of made)m.visible=v})};
 // ── 水の質感。面の向きで、上の面には波と反射、横の面には光のゆらぎを付ける ──
 const N=`varying vec3 vWp;varying vec3 vWn;uniform float wPh;uniform float wS;
float wh1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float wn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(wh1(i),wh1(i+vec3(1,0,0)),f.x),mix(wh1(i+vec3(0,1,0)),wh1(i+vec3(1,1,0)),f.x),f.y),mix(mix(wh1(i+vec3(0,0,1)),wh1(i+vec3(1,0,1)),f.x),mix(wh1(i+vec3(0,1,1)),wh1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float wrip(vec2 p){return wn(vec3(p*1.+vec2(wPh*.55,0.),wPh*.35))*.55+wn(vec3(p*2.3+vec2(wPh*.9,wPh*.3),wPh*.6))*.3+wn(vec3(p*5.1-vec2(wPh*.7,0.),wPh))*.15;}
`;
 const V=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;varying vec3 vWn;').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normalize(mat3(modelMatrix)*objectNormal);')};
 W.mat=(m,o={})=>{m.userData.wt=1;const S={value:o.s||2},d={r:m.roughness,op:m.opacity,c:m.onBeforeCompile,e:m.envMapIntensity};
  const f=s=>{s.uniforms.wPh=ph;s.uniforms.wS=S;V(s);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+N)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
vec3 wNn=normalize(cross(dFdx(vWp),dFdy(vWp)));if(wNn.y<0.)wNn=-wNn;float wUp=smoothstep(.55,.9,wNn.y);vec2 wq=vWp.xz*wS;float w0=wrip(wq),wfd=clamp(1.15-fwidth(wq.x)*3.2,0.,1.);
{float e=.06;vec2 wg=vec2(wrip(wq+vec2(e,0.))-w0,wrip(wq+vec2(0.,e))-w0)/e;vec3 rn=normalize(vec3(-wg.x*.2*wfd,1.,-wg.y*.2*wfd));vec3 vn=normalize((viewMatrix*vec4(rn,0.)).xyz);if(wUp>.01)normal=normalize(mix(normal,vn,wUp));}
float wcs=pow(1.-abs(wn(vec3(vWp.xy*wS*.8+vec2(wPh*.25,wPh*.1),vWp.z*wS*.8+wPh*.2))*2.-1.),7.);
vec3 wV=normalize(vViewPosition);float wF=pow(1.-clamp(abs(dot(normal,wV)),0.,1.),4.);
diffuseColor.rgb=mix(mix(vec3(.012,.10,.17),vec3(.03,.24,.34),smoothstep(.25,.75,w0)),vec3(.025,.19,.29),1.-wUp);
diffuseColor.rgb+=vec3(.25,.42,.45)*wcs*(1.-wUp)*.2;float wfo=smoothstep(.72,.84,w0)*wUp*wfd;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.92,.95),wfo*.5);
diffuseColor.a=mix(opacity*mix(.8,1.15,wUp),.95,wF)+wfo*.15;${o.jet?'float wj=smoothstep(.35,.75,wn(vWp*vec3(9.,9.,9.)+vec3(wPh*9.,wPh*4.,0.)));diffuseColor.rgb=mix(vec3(.25,.55,.66),vec3(.9,.97,1.),wj);diffuseColor.a=opacity*(.7+.6*wj);':''}`)};
  W.reg(v=>{m.onBeforeCompile=v?f:d.c;m.customProgramCacheKey=v?()=>'wt-mat'+(o.jet?1:0):()=>'wt-off';m.roughness=v?.07:d.r;m.envMapIntensity=v?1.25:.15;m.userData.wtOn=v;m.needsUpdate=true});return m};
 // 管の中を満たす水。f(u,v)が面の点、len:流れ方向の長さ。uvのuの向きに筋が流れる
 W.body=(T,f,nu,nv,len,par,o={})=>{const p=[],uv=[],ix=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){p.push(...f(i/nu,j/nv));uv.push(i/nu*len,j/nv)}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;ix.push(a,b,a+1,b,b+1,a+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
  const U={value:0},m=new T.MeshStandardMaterial({color:0x1d86b8,transparent:true,opacity:o.op||.3,roughness:.08,metalness:0,side:o.side??T.DoubleSide,depthWrite:false});m.userData.wt=1;m.userData.wtOn=true;m.envMapIntensity=1.1;m.defines={...m.defines,USE_UV:''};
  m.onBeforeCompile=s=>{s.uniforms.wPh=ph;s.uniforms.wS={value:1};s.uniforms.wU=U;V(s);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float wU;\n'+N).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
float wx=vUv.x-wU,wa=vUv.y*6.2832;vec3 wc=vec3(cos(wa),sin(wa),0.);float wl=wn(vec3(wc.xy*7.,wx*1.3))*.6+wn(vec3(wc.xy*17.+3.,wx*2.6))*.4;float wst=smoothstep(.5,.78,wl);
normal=normalize(normal+vec3((wl-.5)*.5,(wl-.5)*.35,0.));float wF=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.6);
diffuseColor.rgb=mix(vec3(.015,.15,.24),vec3(.35,.68,.78),wst*.55+wF*.25);diffuseColor.a=opacity*(.62+.75*wst)+wF*.38;`)};m.customProgramCacheKey=()=>'wt-body';
  const e=new T.Mesh(g,m);e.renderOrder=2;let t0=0;e.userData.sp=o.sp??1;e.onBeforeRender=()=>{const t=performance.now()/1000,d=Math.min(.05,t-t0);if(d>.004){t0=t;U.value+=d*e.userData.sp}};par.add(e);W.reg(v=>m.visible=v);return e};
 return W})();
