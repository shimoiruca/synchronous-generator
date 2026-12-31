// 可変翼水車の羽根の操作機構(日英で共通): 操作ロッド、クロスヘッド、アイエンド、リンク、レバー、羽根の軸
// 羽根の中心線の高さが y=0。リンクは長さの変わらない2枚の板で、ロッドの上下とレバーの角度は、すべり子クランクの式で結ぶ
// KOPG: レバーの長さR、上のピンの横の距離X、リンクの長さL、レバーの位置Z、角度の範囲A〜B、部品の太さの倍率q から、動きの式を作る
const KOPG=(R,X,L,Z,A,B,q=1)=>{const yc=a=>R*Math.sin(a)+Math.sqrt(L*L-(X-R*Math.cos(a))**2),y0=yc(A),y1=yc(B),Y0=(y0+y1)/2,S=y1-y0;
 return{R,X,L,Z,A,B,Y0,S,q,yc,th(b){const t=y0+(y1-y0)*b;let p=A-.2,u=B+.2;for(let i=0;i<26;i++){const m=(p+u)/2;yc(m)<t?p=m:u=m}return(p+u)/2}}},KOPK=KOPG(.4,.4,.52,.46,-.24,.36);
function KOP(k,o){const{T,mesh,rm}=k,{R,X,L,Z,Y0,S,th,q:F}=o.K||KOPK,PI=Math.PI,n=o.n||5,C=o.C||{},rod=C.rod||rm('shaft'),ch=C.ch||rm('base'),link=C.link||rm('zinc'),pin=C.pin2||rm('steel'),br=C.bush||rm('bronze'),trn=C.shaft||rm('shaft'),zn=rm('zinc'),
 G=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g},
 cyl=(r,l,m,p,x,y,z,ax='y',r2=r,s=36)=>{const q=mesh(new T.CylinderGeometry(r2,r,l,s),m,p,x,y,z);if(ax==='z')q.rotation.x=PI/2;if(ax==='x')q.rotation.z=PI/2;return q},
 // 2つの円を包む形(原点と右のd)。hは穴の半径
 hull=(a,b,d,h1,h2)=>{const f=Math.acos((a-b)/d),P=[];for(let i=0;i<=40;i++){const t=f+(2*PI-2*f)*i/40;P.push(new T.Vector2(a*Math.cos(t),a*Math.sin(t)))}for(let i=0;i<=24;i++){const t=-f+2*f*i/24;P.push(new T.Vector2(d+b*Math.cos(t),b*Math.sin(t)))}const s=new T.Shape(P);for(const[x,h]of[[0,h1],[d,h2]])if(h){const q=new T.Path();q.absarc(x,0,h,0,2*PI,true);s.holes.push(q)}return s},
 ring=(a,b)=>{const s=new T.Shape();s.absarc(0,0,b,0,2*PI,false);const q=new T.Path();q.absarc(0,0,a,0,2*PI,true);s.holes.push(q);return s},
 ext=(s,d,m,p,z=0,e=.01)=>mesh(new T.ExtrudeGeometry(s,{depth:d-2*e,bevelEnabled:true,bevelThickness:e,bevelSize:e*.8,bevelOffset:-e*.8,bevelSegments:2,curveSegments:32}),m,p,0,0,z-d/2+e);
 // クロスヘッド: 中央の胴と、羽根の数だけの腕。腕の先のアイエンドにリンクのピンを通す
 const H=G(o.rot),hb=G(H),top=o.top||.535;
 mesh(new T.LatheGeometry([[.165,-.11],[.25,-.11],[.275,-.085],[.275,.085],[.25,.11],[.165,.11]].map(q=>new T.Vector2(q[0]*F,q[1]*F)),56),ch,hb);
 const nut=G(H);cyl(.2*F,.075*F,zn,nut,0,-.15*F,0,'y',.2*F,6);cyl(.145*F,.05*F,rod,nut,0,-.2*F,0);
 // 操作ロッド: 上端はピストン、下端はクロスヘッド。段を付け、下からナットで締める
 const rd=G(H);cyl(.165*F,.25*F,rod,rd,0,-.02*F,0);cyl(.19*F,top-.11*F,rod,rd,0,.11*F+(top-.11*F)/2,0);cyl(.205*F,.03,rod,rd,0,.125*F,0);
 const arms=[],AN=Math.atan2(X,Z),RL=Math.hypot(X,Z);
 for(let i=0;i<n;i++){const f=(i*360/n+(o.off??36))*RAD,ca=G(hb);ca.rotation.y=f;if(o.mir)ca.scale.x=-1;
  {const a=G(ca);a.rotation.y=AN;const w=RL-.31*F;const s=new T.Shape([[-.085*F,0],[.085*F,0],[.058*F,w],[-.058*F,w]].map(q=>new T.Vector2(...q))),e=mesh(new T.ExtrudeGeometry(s,{depth:.13*F,bevelEnabled:true,bevelThickness:.012,bevelSize:.01,bevelSegments:2}),ch,a,0,.065*F,.25*F);e.rotation.x=PI/2;
   for(const q of[-1,1])cyl(.02*F,.02,zn,a,q*.045*F,.083*F,.33*F,'y',.02*F,6)}
  ext(ring(.05*F,.1*F),.13*F,ch,G(ca,X,0,0),Z);ext(ring(.05*F,.064*F),.15*F,br,G(ca,X,0,0),Z,.004);
  const arm=G(o.rot);arm.rotation.y=f;if(o.mir)arm.scale.x=-1;const bl=G(arm),tr=G(bl),lv=G(bl),l1=G(arm),l2=G(arm),pt=G(arm),pb=G(arm);
  // 羽根の軸(トラニオン)と、内側・外側の軸受
  if(!o.spin){cyl(.13,.62,trn,tr,0,0,.57,'z');cyl(.175,.24,trn,tr,0,0,.98,'z');cyl(.3,.1,trn,tr,0,0,1.13,'z');
  }const bu=G(arm);if(!o.spin){ext(ring(.177,.215),.17,br,bu,.97,.006);if(o.core!==0){ext(ring(.132,.165),.09,br,bu,.31,.006)}mesh(new T.TorusGeometry(.31,.022,8,40),br,bu,0,0,1.075)}
  // レバー: 羽根の軸にキーで固定
  ext(hull(.21*F,.1*F,R,.13*F,.05*F),.13*F,link,lv,Z);ext(ring(.131*F,.18*F),.18*F,link,lv,Z);ext(ring(.05*F,.064*F),.15*F,br,G(lv,R),Z,.004);mesh(new T.BoxGeometry(.05*F,.045*F,.2*F),rm('bronze'),lv,0,.145*F,Z);
  // リンク: 内側と外側の2枚の板。ピンで上はアイエンド、下はレバーにつなぐ
  for(const[g,z]of[[l1,Z-.112*F],[l2,Z+.112*F]]){const q=G(g);q.rotation.z=PI/2;ext(hull(.088*F,.088*F,L,.05*F,.05*F),.045*F,link,q,z,.008*F)}
  for(const g of[pt,pb]){cyl(.049*F,.29*F,pin,g,0,0,Z,'z');for(const s of[-1,1]){cyl(.066*F,.018*F,pin,g,0,0,Z+s*.146*F,'z');cyl(.016*F,.012*F,pin,g,0,0,Z+s*.16*F,'z',.016*F,6)}}
  arms.push({arm,bl,tr,lv,l1,l2,pt,pb,bu,ca})}
 // 中央の軸受台(ハブと一体)
 const core=G(o.rot);if(o.core!==0)mesh(new T.LatheGeometry([[0,.17],[.27,.17],[.3,.14],[.3,-.2],[.24,-.3],[.2,-1.2],[0,-1.2]].map(q=>new T.Vector2(...q)),48),C.hub||rm('cast'),core);
 return{H,hb,rd,nut,arms,core,hull,ring,ext,cyl,
  // b: 羽根の開度0〜1、e: 分解0〜1
  up(b,e=0){const a=th(b),y=Y0+(b-.5)*S;H.position.y=y;const c=R*Math.cos(a),d=R*Math.sin(a),f=Math.atan2(c-X,y-d);
   for(const q of arms){q.bl.rotation.z=a;for(const[g,s]of[[q.l1,-1],[q.l2,1]]){g.position.set(c+e*.35,d,s*e*.3+e*.25);g.rotation.z=f}q.pb.position.set(c+e*.35,d,e*.75);q.pt.position.set(X+e*.35,y,e*.75);q.lv.position.z=e*.18;q.tr.position.z=e*.9}
   return a}}}
