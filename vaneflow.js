// ステーベーンとガイドベーンまわりの流れ(粘性なしの2次元流れ)。s=ln z に写すと円形に並ぶ羽根が直線の列になるので、
// 周期つきの湧き出し・渦パネルで解き、後縁でなめらかに離れる条件(クッタの条件)から循環を決める
const VF=(()=>{const RP=2.2,CH=.8,NG=20,X0=Math.log(1.74),X1=Math.log(3.8),SO=3.32,SI=2.68,TAU=2*Math.PI;
const th=(t,x)=>5*t*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1036*x**4);
// 後縁→(右側)→前縁→(左側)→後縁 の順に並べる。x:0=前縁
const prof=(t,n,cam)=>{const p=[];for(let i=0;i<=n;i++){const b=i/n*TAU,x=(1+Math.cos(b))/2,y=(b<=Math.PI?-1:1)*th(t,x);p.push([x,y+cam*4*x*(1-x)])}p[0][1]=p[n][1]=0;return p};
function bodies(o){const N=o.half?10:20,B=[],n=o.n||56,f0=0;
 if(o.stay){const c=Math.log((SO*SI)**.5),L0=Math.log(SO/SI)/Math.sin(o.as),a=o.as+(o.ds||0),pts=prof(.085,n,0).map(([x,y])=>{const u=(x-.5)*L0,v=y*L0;return[c-u*Math.sin(a)+v*Math.cos(a),u*Math.cos(a)+v*Math.sin(a)]});const ye=(o.ck||0)*TAU/20;B.push({k:'s',p:pts.map(([x,y])=>[x,y+ye])})}
 if(o.guide!==false)for(let j=0;j<(o.half?2:1);j++){const f=f0+j*TAU/20,d=f+Math.PI/2+o.al,cx=RP*Math.cos(f),cy=RP*Math.sin(f);let pa=null;const xy=prof(.165,n,.012).map(([x,y])=>{const u=(x-.5)*CH,v=-y*CH;return[cx+u*Math.cos(d)-v*Math.sin(d),cy+u*Math.sin(d)+v*Math.cos(d)]}).reverse();B.push({k:'g',j,xy,c:[cx,cy],p:xy.map(([x,y])=>{let a=Math.atan2(y,x);if(pa!==null){while(a-pa>Math.PI)a-=TAU;while(a-pa<-Math.PI)a+=TAU}pa=a;return[Math.log(Math.hypot(x,y)),a]})})}
 for(const b of B){let A=0;for(let i=0;i<b.p.length-1;i++)A+=b.p[i][0]*b.p[i+1][1]-b.p[i+1][0]*b.p[i][1];if(A<0){b.p.reverse();b.xy?.reverse()}}return{N,B}}
// ln[sinh(h(s-s1))/sinh(h(s-s2))]
function LL(h,x,y,a){let x1=h*(x-a[0]),y1=h*(y-a[1]),x2=h*(x-a[2]),y2=h*(y-a[3]),ad=0,ph=0;const f=(x,y)=>{if(x>18)return[x-.6931471805599453,y];if(x<-18)return[-x-.6931471805599453,Math.PI-y];const c=Math.cos(y),s=Math.sin(y),u=Math.sinh(x)*c,v=Math.cosh(x)*s;return[.5*Math.log(u*u+v*v),Math.atan2(v,u)]};const p=f(x1,y1),q=f(x2,y2);let g=p[1]-q[1];g-=TAU*Math.round(g/TAU);return[p[0]-q[0],g]}
function solve(o){const{N,B}=bodies(o),h=N/2,P=[];B.forEach((b,bi)=>{b.i0=P.length;for(let i=0;i<b.p.length-1;i++){const[a,c]=b.p[i],[e,f]=b.p[i+1],l=Math.hypot(e-a,f-c);P.push({s:[a,c,e,f],x:(a+e)/2,y:(c+f)/2,l,c:(e-a)/l,d:(f-c)/l,b:bi})}b.i1=P.length});
 const n=P.length,m=B.length,M=n+m+1,A=Array.from({length:M},()=>new Float64Array(M+1)),T=Array.from({length:n},()=>new Float64Array(M)),Vin=1/Math.tan(o.ac);
 // 未知数: 湧き出しq(n), 羽根ごとの渦g(m), 平均の旋回V。流量は r*cr=-1 に規格化
 for(let i=0;i<n;i++){const p=P[i],nx=p.d,ny=-p.c;for(let j=0;j<n;j++){const q=P[j];let L;if(i===j)L=[0,Math.PI];else L=LL(h,p.x,p.y,q.s);const a=L[0]/TAU,b=L[1]/TAU,u=q.c*a+q.d*b,v=q.d*a-q.c*b; // w=e^{-iθ}(a+ib)=u-iv
   A[i][j]=u*nx+v*ny;T[i][j]=u*p.c+v*p.d;const ug=-v,vg=u;A[i][n+q.b]+=ug*nx+vg*ny;T[i][n+q.b]+=ug*p.c+vg*p.d}
  A[i][M-1]=ny;T[i][M-1]=p.d;A[i][M]=nx}
 const Tr=i=>-P[i].c;B.forEach((b,k)=>{const i=b.i0,j=b.i1-1,r=A[n+k];for(let c=0;c<M;c++)r[c]=T[i][c]+T[j][c];r[M]=-(Tr(i)+Tr(j))});
 const r=A[M-1];B.forEach((b,k)=>{let L=0;for(let i=b.i0;i<b.i1;i++)L+=P[i].l;r[n+k]=L*N/(2*TAU);b.L=L});r[M-1]=1;r[M]=Vin;
 for(let c=0;c<M;c++){let pv=c;for(let i=c+1;i<M;i++)if(Math.abs(A[i][c])>Math.abs(A[pv][c]))pv=i;const t=A[c];A[c]=A[pv];A[pv]=t;const R=A[c],iv=1/R[c];for(let i=c+1;i<M;i++){const Q=A[i],f=Q[c]*iv;if(f)for(let j=c+1;j<=M;j++)Q[j]-=f*R[j]}}
 const X=new Float64Array(M);for(let i=M-1;i>=0;i--){let s=A[i][M];for(let j=i+1;j<M;j++)s-=A[i][j]*X[j];X[i]=s/A[i][i]}
 const V=X[M-1];let vo=V,vg=V;B.forEach((b,k)=>{const d=X[n+k]*b.L*N/(2*TAU);vo-=d;b.G=2*d;});const kap=vo;let mid=Vin;B.forEach(b=>{if(b.k==='s')mid-=b.G});
 const vt=P.map((p,i)=>{let s=Tr(i);for(let j=0;j<M;j++)s+=T[i][j]*X[j];return s});
 return{N,B,P,X,n,V,kap,mid,vin:Vin,vt,o}}
// 格子点の流速(1区画ぶん)。rを表、θを表にして掛け算だけで sinh を作る
function grid(S,nx,ny){const{N,P,X,n,V,B}=S,h=N/2,per=TAU/N,u=new Float32Array(nx*ny),v=new Float32Array(nx*ny),nodes=[];B.forEach((b,k)=>b.p.forEach((p,i)=>nodes.push([p[0],p[1],i<b.p.length-1?b.i0+i:-1,k])));
 const dx=(X1-X0)/(nx-1),dy=per/ny,nn=nodes.length,lr=new Float32Array(nx*ny),ar=new Float32Array(nx*ny),lp=new Float32Array(nx*ny),ap=new Float32Array(nx*ny),sh=new Float64Array(nx),ch=new Float64Array(nx),cs=new Float64Array(ny),sn=new Float64Array(ny);
 for(let i=0;i<nx*ny;i++){u[i]=-1;v[i]=V}let prev=-1;
 for(let a=0;a<nn;a++){const[x,y,pi]=nodes[a];for(let i=0;i<nx;i++){const t=h*(X0+i*dx-x);sh[i]=Math.sinh(t);ch[i]=Math.cosh(t)}for(let j=0;j<ny;j++){const t=h*(j*dy-y);cs[j]=Math.cos(t);sn[j]=Math.sin(t)}
  let cf=0,c1=0,c2=0,c3=0,c4=0;if(prev>=0){const p=P[prev],q=X[prev]/TAU,g=X[n+p.b]/TAU;c1=p.c*q-p.d*g;c2=p.d*q+p.c*g;c3=p.d*q+p.c*g;c4=-p.c*q+p.d*g;cf=1}
  for(let i=0,k=0;i<nx;i++){const s=sh[i],c=ch[i];for(let j=0;j<ny;j++,k++){const re=s*cs[j],im=c*sn[j],l=.5*Math.log(re*re+im*im+1e-18);let t=Math.atan2(im,re);if(cf){const a1=lp[k]-l;let b1=ap[k]-t;if(b1>Math.PI)b1-=TAU;else if(b1<-Math.PI)b1+=TAU;u[k]+=c1*a1+c2*b1;v[k]+=c3*a1+c4*b1}lp[k]=l;ap[k]=t}}prev=pi}
 return{u,v,nx,ny,dx,dy,per}}
// 羽根の表面の流速から、水によるモーメント(閉じる向きを正、rho*(m)^2 で規格化、単位幅)と減速の度合いを出す
function surf(S){const r={};S.B.forEach(b=>{const a=[];let mo=0,fx=0,fy=0;for(let i=b.i0;i<b.i1;i++){const p=S.P[i],R=Math.exp(p.x);a.push({x:R*Math.cos(p.y),y:R*Math.sin(p.y),r:R,v:S.vt[i]/R})}
  if(b.k==='g'){const q=b.p.map(([x,y])=>[Math.exp(x)*Math.cos(y),Math.exp(x)*Math.sin(y)]);a.forEach((e,i)=>{const[x1,y1]=q[i],[x2,y2]=q[i+1],pr=-.5*e.v*e.v,Fx=-pr*(y2-y1),Fy=pr*(x2-x1);mo+=(e.x-b.c[0])*Fy-(e.y-b.c[1])*Fx;fx+=Fx;fy+=Fy})}
  const st=a.findIndex((e,i)=>i>3&&i<a.length-4&&a[i-1].v*e.v<=0),sg=L=>{let m=0,im=0;L.forEach((e,i)=>{const w=Math.abs(e.v);if(w>m){m=w;im=i}});const te=Math.abs(L[L.length-2].v),D=m/te;let sp=-1;for(let i=im;i<L.length;i++)if(Math.abs(L[i].v)<m*.55){sp=i;break}return{D,sp,L,m}};b.sides=st>0?[sg(a.slice(0,st).reverse()),sg(a.slice(st))]:[];b.D=Math.max(...b.sides.map(s=>s.D),0);b.st=a[Math.max(0,st)];b.a=a;b.mo=-mo;if(b.k==='g'){const d=Math.PI/2+b.j*TAU/20+S.o.al;b.lf=Math.cos(d)*fy-Math.sin(d)*fx}});return S}
return{solve,grid,surf,bodies,X0,X1,RP,CH,SO,SI,NG}})();
if(typeof module!=='undefined')module.exports=VF;
