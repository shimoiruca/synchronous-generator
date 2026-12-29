// 固定子の冷却の3D(日英で共通)。S:計算と運転の状態(cl.js)。0〜70°を切り開く
function CL3(k,S){const{T,mt,tr,mesh,bx,cy,lat,re,grp,pts,lin,rm}=k,A0=70,AL=290,d=DT(k,A0,AL),{D,PI,cap,P,vis,ring,BG,CG,CZ,inst,cl,TB,arc,ext,fl,bolts,seg,zn}=d,W=k.scene;
 const sh=rm('shaft'),stl=rm('steel'),paint=rm('paint'),cast=rm('cast'),fin=rm('fin'),core=rm('lam'),coil=rm('insu'),con=mt(0xaeaca4,0,.95),ccon=mt(0x9a5a4a,0,.9),cT=(p,m)=>lat(p,m,W,ccon,A0,AL);
 // ── 回転子: 軸、腕、通風すきまのある継鉄、磁極16、上下のファン ──
 const RT=grp();cy(.28,3.6,sh,RT,0,0,0,'y',48);lat([[.28,-1.1],[.6,-1.1],[.6,-1.02],[.45,-.9],[.45,.9],[.6,1.02],[.6,1.1],[.28,1.1]],paint,RT);inst(BG(.07,1.7,1.0),paint,ring(8).map(a=>[P(a,1.05,0),a]),RT);for(const y of[-.88,.88])inst(BG(.24,.05,1.0),paint,ring(8).map(a=>[P(a,1.05,y),a]),RT);
 for(let p=0;p<6;p++){const y=-1+p*.34;lat(re(1.55,1.9,y,y+.3),rm('lamd'),RT)}for(const s of[-1,1]){lat(re(1.55,1.9,s*1.03-.025,s*1.03+.025),stl,RT);bolts(1.72,s*1.06,32,.03,.5,1,RT);inst(BG(.015,.2,.26),stl,ring(32).map(a=>[P(a,1.72,s*1.16),a+28*s]),RT)}
 for(const[g,m]of d.pole(.5,1.9,.37,2.27))inst(g,rm(m),ring(16).map(a=>[P(a,1.9,0),a]),RT);
 // ── 固定子: 通風ダクトのある鉄心、溝のコイル、コイルエンド、押え板 ──
 for(let p=0;p<7;p++){const y=-1+p*.3;lat(re(2.36,3.0,y,y+.24),core,W,cap,A0,AL);if(p<6)inst(BG(.02,.06,.6),stl,ring(48,.5).filter(a=>vis(a)).map(a=>[P(a,2.68,y+.27),a]))}
 const NS=72,sl=ring(NS).filter(a=>vis(a,1));inst(BG(.09,2.3,.03),mt(0xb9a06a,.05,.6),sl.map(a=>[P(a,2.352,0),a]));
 const lp=s=>new T.TubeGeometry(new T.CatmullRomCurve3([P(0,2.42,s*1.0),P(.6,2.43,s*1.12),P(8,2.55,s*1.33),P(16,2.68,s*1.16),P(16.6,2.69,s*1.02)].map(q=>new T.Vector3(...q))),16,.042,7);for(const s of[-1,1])inst(lp(s),coil,sl.filter(a=>vis(a+17,1)).map(a=>[[0,0,0],a]));
 for(const s of[-1,1]){cl(re(2.72,3.08,s*1.06-.03,s*1.06+.03),stl);inst(BG(.04,.04,.4),stl,ring(NS,.5).filter(a=>vis(a)).map(a=>[P(a,2.6,s*1.03),a]));bolts(2.95,s*1.11,36,.03,.5,0)}
 // 切り口に見えるコイル2段と、その間の測温抵抗体
 {const g=grp(W);g.rotation.y=68.8*D;for(const r of[2.41,2.61]){bx(.075,2.24,.13,coil,g,0,0,r);for(const y of[-1.121,1.121])inst(BG(.016,.004,.035),rm('cu'),[-1,1].flatMap(x=>[-1,0,1].map(z=>[[x*.014,y,r+z*.038]])),g)}}
 const rt=mt(0x56bccb,.2,.35);rt.emissive=lin(0x56bccb);rt.emissiveIntensity=.6;{const g=grp(W);g.rotation.y=68.8*D;bx(.1,.5,.055,rt,g,-.01,.18,2.51);TB([[-.03,.42,2.5],[-.05,.9,2.5],[-.06,1.3,2.52],[-.06,1.5,2.9],[-.05,1.45,3.3]],.012,mt(0xd8e2e0,.1,.5),g,24,6)}for(const a of[130,220,310])bx(.05,.5,.02,rt,W,...P(a,2.35,.18)).rotation.y=a*D;
 // ── 固定子枠: 冷却器の所に窓があく。内側に棚板 ──
 const CA=ring(8,.5);for(const y of[[-1.45,-1.12],[1.12,1.45]])cl(re(3.35,3.42,...y),paint);for(let i=1;i<8;i++){const a=22.5+i*45+7.6,b=i<7?a+29.8:360;lat(re(3.35,3.42,-1.12,1.12),paint,W,i<7?paint:cap,a,b-a)}for(const y of[-1.4,-.55,.55,1.4])cl(re(3.0,3.35,y-.02,y+.02),paint);inst(BG(.05,2.8,.32),paint,ring(8).filter(a=>vis(a,5)).map(a=>[P(a,3.18,0),a]));
 // 上のふた、下の床、まわりのコンクリート
 cl(re(.62,4.34,1.76,1.82),paint);inst(BG(.06,.16,3.5),paint,ring(8).filter(a=>vis(a,5)).map(a=>[P(a,2.5,1.9),a]));cT(re(.7,4.34,-2.0,-1.8),con);cT(re(4.34,4.62,-2.0,1.86),con);bolts(4.2,1.85,40,.03,.5,0);
 for(const s of[-1,1])cl([[2.2,s*1.72],[2.26,s*1.72],[2.26,s*1.5],[2.2,s*1.5]],stl); // 風を導く板
 // ── 空気冷却器: 上下の水室、ひれ付きの管、側板、配管 ──
 const CM=[],pb=mt(0x2f6fb0,.25,.42),pr=mt(0xb8452e,.25,.42),off=a=>S.nc<8&&(a===1||a===5);
 CA.forEach((a,i)=>{const g=grp();g.rotation.y=a*D;const m=tr(0x7fc4e8,.42);CM.push(m);
  for(const s of[-1,1]){bx(.94,.2,.42,paint,g,0,s*1.02,3.68);bx(1.0,.035,.48,stl,g,0,s*.905,3.68);inst(CG(.02,.05),zn,range(0,6,6,j=>[[-.45+j*.15,s*.945,3.9]]),g);bx(.04,1.78,.4,stl,g,s*.46,0,3.68)}
  inst(CG(.024,1.8,12),rm('cu'),range(0,17,17,j=>[[-.38+(j%9)*.095+(j>8?.045:0),0,j>8?3.56:3.66]]),g);inst(BG(.88,.006,.24),fin,range(0,43,43,j=>[[0,-.87+j*.0405,3.61]]),g);inst(CG(.032,1.8,14),m,range(0,8,8,j=>[[-.36+j*.09,0,3.79]]),g);
  for(const[s,pm]of[[-1,pb],[1,pr]]){seg([[.3,s*1.1,3.75],[.3,s*1.38,3.75],[.3,s*1.38,4.08]],.055,pm,g);fl([.3,s*1.16,3.75],[.3,s*2,3.75],.055,g);cy(.085,.13,cast,g,.3,s*1.3,3.75,'y',18);cy(.012,.2,sh,g,.3,s*1.3,3.88,'z');mesh(new T.TorusGeometry(.07,.012,8,24),mt(0xd2a52a,.2,.4),g,.3,s*1.3,3.98)}});
 arc(4.12,-1.38,0,359.9,.075,pb);arc(4.12,1.38,0,359.9,.075,pr);
 // 冷風と熱風の温度計
 for(const[r,y]of[[3.22,.62],[4.0,.62]]){const p=P(33,r,y);cy(.05,.07,mt(0xeef2ee,0,.5),W,...p);cy(.012,.3,stl,W,p[0],p[1]-.17,p[2])}
 // ── 粒: 風と冷却水 ──
 const NP=560,pp=pts(NP,.085),hot=lin(0xff8a3d),cold=lin(0x7fdcea),wb=lin(0x2f8fd8),wr=lin(0xe2492f),cc=new T.Color(),VI=[0,0,1,0,0,1,7,0];let t=0,ang=0;
 const PATH=s=>{const yd=s*.42;return[[.7,s*1.55],[.75,s*1.2],[1.45,s*.17],[1.9,s*.17],[2.33,yd-.03*0],[3.0,yd],[3.45,yd],[3.9,yd],[4.0,s*1.3],[3.1,s*1.62],[.7,s*1.62],[.7,s*1.55]]},PL=[PATH(1),PATH(-1)].map(p=>{const Q=[0];for(let i=1;i<p.length;i++)Q.push(Q[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{p,L:Q}}),along=(Q,f)=>{const x=f*Q.L.at(-1);let i=1;while(i<Q.L.length-1&&Q.L[i]<x)i++;const u=(x-Q.L[i-1])/(Q.L[i]-Q.L[i-1]);return[Q.p[i-1][0]+(Q.p[i][0]-Q.p[i-1][0])*u,Q.p[i-1][1]+(Q.p[i][1]-Q.p[i-1][1])*u,i]};
 k.start(dt=>{const{Pw,fw,nc,dirt,tw}=S;t+=dt;ang+=dt*.6*(Pw>0?1:.2);RT.rotation.y=ang;const R=S.calc(),q=Math.min(1,Math.max(0,(R.Tw-70)/50));for(const[m,g]of[[core,.1],[coil,.3]]){m.emissive.copy(wr);m.emissiveIntensity=q*g}
  CM.forEach((m,i)=>m.color.copy(lin(off(i)?0x3a3f44:dirt?0x9a7f4a:0x7fc4e8)));let j=0;const sp=.12*(.4+Pw*.6);
  for(let i=0;i<400;i++){const ci=VI[i%8];if(off(ci))continue;const f=((i*.6180339)%1+t*sp)%1,[r,y,s]=along(PL[i%2],f),a=CA[ci]*D+((i*.37)%1-.5)*(ci?.26:.62);cc.copy(s>=5&&s<=6?hot:cold);if(s===4)cc.lerp(hot,.4);if(s===7)cc.lerp(hot,.45);pp.put(j++,r*Math.sin(a),y,r*Math.cos(a),cc)}
  for(let i=0;i<150&&fw>0;i++){const ci=i%3?i%8:0;if(off(ci))continue;const f=((i*.29)%1+t*.35*fw)%1,a=CA[ci]*D,x=-.36+(i*5%9)*.09,y=-.9+f*1.8,ca=Math.cos(a),sa=Math.sin(a);cc.copy(wb).lerp(wr,f*Math.min(1,(R.Wo-tw)/12));pp.put(j++,3.8*sa+x*ca,y,3.8*ca-x*sa,cc)}
  for(;j<NP;j++)pp.put(j,0,-99,0,cold);pp.up();if(Math.round(t*10)%5===0)S.ui()})}
// ── 発電機の動的モデル: 回転子を正面から見る(軸はz)。磁極0が角度の目印 ──
function DY3(k){const{T,mt,mesh,bx,cy,lat,re,grp,lin,rm,H}=k,d=DT(k),{D,PI,P,ring,BG,CG,CZ,inst,bolts,zn}=d,Rt=grp(),stl=rm('steel'),paint=rm('paint'),lam=rm('lam'),ld=rm('lamd'),insu=rm('insu'),X=(p,m,q)=>{const o=lat(p,m,q);o.rotation.x=H;return o};
 // 固定子: 鉄心と歯、溝のコイル、コイルエンド、枠
 const sg=grp();sg.rotation.x=H;lat(re(2.12,2.4,-.42,.42),lam,sg);inst(BG(.1,.84,.14),lam,ring(60,.5).map(a=>[P(a,2.06,0),a]),sg);inst(BG(.08,.94,.12),insu,ring(60).map(a=>[P(a,2.07,0),a]),sg);lat(re(2.22,2.44,.43,.47),stl,sg);bolts(2.33,.48,30,.024,.5,1,sg);inst(new T.TubeGeometry(new T.CatmullRomCurve3([P(0,2.08,.42),P(1,2.09,.48),P(9,2.16,.56),P(17,2.22,.5),P(18,2.22,.42)].map(q=>new T.Vector3(...q))),14,.028,6),insu,ring(60).map(a=>[[0,0,0],a]),sg);lat(re(2.5,2.55,-.55,.55),paint,sg);for(const y of[-.5,.5])lat(re(2.4,2.5,y-.02,y+.02),paint,sg);
 // 回転子: 軸、腕、継鉄、磁極8(正面にN極・S極の色)
 const r=grp(Rt);r.rotation.x=H;cy(.24,1.0,rm('shaft'),r,0,0,0,'y',44);lat([[.24,-.4],[.42,-.4],[.42,.4],[.24,.4]],paint,r);bolts(.34,.42,10,.025,0,1,r);inst(BG(.09,.6,.74),paint,ring(8).map(a=>[P(a,.76,0),a]),r);inst(BG(.26,.05,.74),paint,ring(8).map(a=>[P(a,.76,.31),a]),r);lat(re(1.08,1.4,-.38,.38),ld,r);lat(re(1.08,1.4,.38,.42),stl,r);bolts(1.24,.44,32,.026,.5,1,r);
 const pg=d.pole(.6,.76,.5,1.9);for(const[g,m]of pg)inst(g,rm(m),ring(8).map(a=>[P(a,1.4,0),a]),r);
 const cs=[mt(0xb8452e,.1,.5),mt(0x3f78b4,.1,.5),mt(0xffc23a,.15,.4,{emissive:lin(0xff9a20),emissiveIntensity:.5})];for(let i=0;i<8;i++){const g=grp(Rt);g.rotation.z=-i*PI/4;bx(.42,.3,.03,i?cs[i%2]:cs[2],g,0,1.6,.4)}
 inst(BG(.1,.07,.05),rm('cu'),ring(8,.5).map(a=>[P(a,1.52,.36),a]),r);
 // 制御の箱(前面の表示、つまみ、端子)
 const box=y=>{const g=grp(k.scene,2.95,y,0),cab=mt(0xcfd6d3,.12,.42),bk=mt(0x22313a,.2,.6);bx(.75,.5,.4,cab,g);bx(.69,.44,.02,bk,g,0,0,.205);bx(.34,.17,.012,mt(0x0d2a22,0,.3),g,-.12,.08,.22);inst(BG(.022,.05,.01),mt(0x7dffd9,0,.4,{emissive:lin(0x7dffd9),emissiveIntensity:.8}),range(0,6,6,i=>[[-.24+i*.04,.06+.02*Math.sin(i*1.4),.23]]),g);inst(CZ(.035,.05,20),cab,[-.24,-.1,.04].map(x=>[[x,-.11,.235]]),g);for(const s of[-1,1])bx(.03,.3,.06,stl,g,s*.33,0,.24);inst(BG(.03,.05,.05),mt(0x4a8a5a,.1,.6),range(0,9,9,i=>[[-.27+i*.06,-.27,.12]]),g);const l=mesh(new T.SphereGeometry(.045,14,10),mt(0x36c98a,0,.4,{emissive:lin(0x36ff9a),emissiveIntensity:1}),g,.2,.08,.23);return[g,l]};
 return{Rt,box}}
// ── ガイドベーンとステーベーンの流れ: 上下のリング、ランナ、羽根(vf3d.js) ──
// ガイドベーンはステンレス、ステーベーンは塗装。動く部品(レバーと調速リング)だけ黄色にして見分ける
function GV3(k,HB){const{T,mt,mesh,lat,re,grp,rm,cy}=k,d=DT(k),{D,PI,cap,P,ring,BG,CG,inst,ext,bolts,zn}=d,W=k.scene,sst=mt(0xd6cdbd,.92,.27),paint=mt(0x3f7486,.35,.42),cast=rm('cast'),stl=rm('steel'),sh=rm('shaft'),brz=rm('bronze'),ye=mt(0xe0a52c,.2,.42);
 // 下のリング(床になる面はみがいた鋼)
 lat(re(1.75,3.05,-HB-.18,-HB),stl,W);lat(re(3.05,4.15,-HB-.22,-HB),paint,W);lat(re(4.15,4.4,-HB-.3,-HB-.2),cast,W);bolts(4.28,-HB-.18,40,.04);
 // 上のリング: 手前を大きく切り開き、奥だけを残す
 const S0=118,SL=196,vis=a=>a>S0+3&&a<S0+SL-3;lat([[1.75,HB],[3.05,HB],[3.05,HB+.2],[2.0,HB+.2],[2.0,HB+.3],[1.75,HB+.3]],cast,W,cap,S0,SL);lat(re(3.05,4.15,HB,HB+.24),paint,W,cap,S0,SL);inst(CG(.04,.1),zn,ring(40,.5).filter(vis).flatMap(a=>[[P(a,4.0,HB+.28)],[P(a,2.92,HB+.24)]]),W);
 const R=grp(W);{const q=grp(R);q.scale.x=-1;d.runner(2.8,.0,13,q,sst)}cy(.3,2.0,sh,R,0,1.45,0,'y',48);lat([[.3,.42],[.62,.42],[.62,.56],[.42,.62],[.3,.75]],sh,R);inst(CG(.045,.08),zn,ring(12).map(a=>[P(a,.52,.6)]),R);
 lat([[.3,.55],[.62,.55],[.62,.6],[.3,.6]],stl,R).visible=false;
 // 流れの計算と同じ断面の羽根を、1枚の形から並べる
 const vanes=(G,S,ex)=>{for(const b of S.B){const s=b.k==='s',xy=s?b.p.map(([a,t])=>[Math.exp(a)*Math.cos(t),Math.exp(a)*Math.sin(t)]):b.xy;if(!xy)continue;const at=range(0,S.N-1,S.N-1,i=>[[0,0,0],i*360/S.N]);inst(ex(xy),s?paint:sst,at,G);if(s)continue;
   const[cx,cy0]=b.c,al=(S.o?.al||0)-.5,ro=(q,y)=>at.map(([,a])=>{const c=Math.cos(a*D),e=Math.sin(a*D);return[[q[0]*c-q[1]*e,y,-(q[0]*e+q[1]*c)],a]});inst(CG(.055,.86,20),sh,ro(b.c,HB+.43),G);inst(CG(.1,.1,24),brz,ro(b.c,HB+.05),G);inst(CG(.055,.1,20),sh,ro(b.c,-HB-.05),G);
   const L=.42,ex_=[cx+L*Math.cos(al),cy0+L*Math.sin(al)],arm=ext([[-.09,-.1],[.06,-.1],[L,-.045],[L+.05,0],[L,.045],[.06,.1],[-.09,.1],[-.13,0]],.07).rotateX(-PI/2).rotateY(al);inst(arm,ye,ro(b.c,HB+.72).map(([p,a])=>[p,a]),G);inst(CG(.075,.06),zn,ro(b.c,HB+.8),G);inst(CG(.035,.16,14),sh,ro(ex_,HB+.76),G);const r=Math.hypot(...ex_);lat(re(r-.09,r+.09,HB+.8,HB+.86),ye,G)}};
 return{R,vanes}}
