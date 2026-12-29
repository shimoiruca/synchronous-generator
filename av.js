// 運転盤のページ「しくみを知る」: 2つの自動制御を3Dで見る。計算は運転盤と同じ simStep を使い、変化のあと数十秒を先に解いてから再生する
// 場面0〜2は単独運転、場面3は系統並列。点線の「制御なし」は、AVRを手動・GOVのゲインを0にした結果。場面0では、装置を1つずつ止めて求める
{const TM=[30,5,30,10],RATE=[2,.4,2,1],LEAD=[2,.5,2,1];
const solve=(s,man)=>{const m=s.md,g=m===3,e=s.ev,x=e.dir*s.d,U1={...U,mode:g?'grid':'iso',fs:50,p65:g?70:60,v90:100,lp:60,lq:20,kp:s.ap,ki:s.ai,kps:s.gp,kis:s.gi,kds:.6,sig:s.gs,tc:8,tw:1.2,lim:105,pss:false,auto:true},S=steady({...U1,kp:60,ki:30,kps:2.5,kis:.45});
 if(m===0){U1.lp+=x;U1.lq+=x}if(m===1)U1.lq+=x;if(m===2)U1.lp+=x;if(g){if(e.k)U1.v90+=e.dir*3;else U1.p65+=e.dir*10}
 if(man&&!g){if(m===1||man==='a')U1.auto=false;if(m===2||man==='g')U1.kps=U1.kis=U1.kds=0}
 const T=TM[m],n=Math.round(T/.001),st=n/200,r=[],rec=t=>r.push({t,f:S.w*50,w:S.w,V:S.Vt*100,P:S.P*100,Q:S.Q*100,g:S.g*100,q:S.q,I:S.If,...BD.snap(S,U1)});for(let i=0;i<=n;i++){simStep(S,U1,.001);if(!S.cb)break;if(i%st===0)rec(i*.001)}
 // 変化する前の値は、変化なしで解いた最初の1点
 return r};
const base=s=>{const k=[s.md,s.ap,s.ai,s.gp,s.gi,s.gs].join();if(s._bk!==k){s._bk=k;const h=s.ev,d=s.d;s.ev={dir:0,k:0};s._b=solve({...s},false)[0];s.ev=h}return s._b};
const calc=s=>{const k=[s.md,s.d,s.ev.dir,s.ev.k,s.man,s.ap,s.ai,s.gp,s.gi,s.gs].join();if(k!==s._k){s._k=k;s.b0=base(s);s.tr=solve(s,s.man);s.cmp=s.md<3&&!s.man?solve(s,true):null;if(s.md===0){const v=solve(s,'a');s.cmp=solve(s,'g').map((q,i)=>({...q,V:v[i]?.V??q.V}))}const y=s.md===1?q=>q.V-s.b0.V:q=>q.f-s.b0.f,e=y(s.tr[s.tr.length-1]);let wi=0;s.tr.forEach((q,i)=>{if(Math.abs(y(q))>Math.abs(y(s.tr[wi]))+1e-6)wi=i});const big=Math.abs(y(s.tr[wi]))||1;let se=s.tr.length-1;while(se>wi&&Math.abs(y(s.tr[se])-e)<Math.max(.06*big,s.md===1?.1:.02))se--;const lt=s.tr.slice(Math.floor(s.tr.length*.72)).map(y);s.off=!s.man&&s.tr[s.tr.length-1].t<TM[s.md]-.5;s.osc=s.md!==1&&!s.off&&Math.max(...lt)-Math.min(...lt)>.2;s.tw=s.tr[wi].t;s.ts=s.tr[se].t;s.dw=y(s.tr[wi]);s.de=e}};
const at=s=>{calc(s);if(s.u<0||!s.go&&s.u<=-LEAD[s.md])return s.b0;const r=s.tr,T=TM[s.md],i=s.u/T*200,a=Math.min(r.length-1,Math.floor(i)),b=Math.min(r.length-1,a+1),w=Math.min(1,i-a),o={};for(const k in r[a])o[k]=r[a][k]+(r[b][k]-r[a][k])*w;return o};
const start=(s,dir,k=0)=>{s.ev={dir,k};s.u=-LEAD[s.md]*.6;s.go=true;s.did=true};
const chip=(i,k)=>`<span class="av-f" aria-hidden="true">${['測る','比べる','決める','動かす'].map((n,j)=>`<i${i===j||i===4?' class="on"':''}>${n}</i>`).join('')}</span>`;
const nice=(a,b)=>{const st=[.2,.5,1,2,5,10,20].find(q=>(b-a)/q<=6)||50,lo=Math.floor(a/st)*st,hi=Math.ceil(b/st)*st;return{y:[lo,hi],yt:range(lo,hi,Math.round((hi-lo)/st),v=>+v.toFixed(2))}};
const say=(s,o)=>{const up=s.ev.dir>0,u=s.u,m=s.md;
 if(!s.did||u<0)return[-1,m===3?'<b>系統につながって、落ち着いて運転しています。</b>周波数は、つながっている全部の発電機で決まるので、1台ではほとんど動かせません。65P(出力)か90R(電圧)のボタンを押してください。':'<b>落ち着いて運転しています。</b>水車が出す力と負荷がつり合い、電圧も設定どおりです。上のボタンで負荷を変えると、2つの装置が動き出します。'];
 if(m===3){const k=s.ev.k;return[u<1?3:4,k?`<b>90Rを${up?'上げました':'下げました'}。動いたのは無効電力 Q です。</b>AVRが界磁電流を${up?'増やし':'減らし'}、端子電圧が設定の分だけ${up?'上がります':'下がります'}。系統の電圧との差が${up?'広がる':'縮まる'}ので、送り出す無効電力が${up?'増えます':'減ります'}。有効電力 P は、ほぼ元のままです。`:`<b>65Pを${up?'上げました':'下げました'}。動いたのは有効電力 P です。</b>GOVが案内羽根を${up?'開き':'閉じ'}、水の量が${up?'増えます':'減ります'}。回転速度は系統に合わせて保たれるので、速くも遅くもならず、水の力の変化がそのまま電力の変化になります。`]}
 if(s.man)return[-1,m===1?`<b>AVRを止めているので、だれも直しません。</b>界磁電流を一定にしたままなので、電圧は${up?'下がった':'上がった'}まま戻りません。`:`<b>GOVを止めているので、だれも直しません。</b>案内羽根が動かないので、回転速度は${up?'落ち':'上がり'}続けます。`+(s.tr[s.tr.length-1].t<TM[m]-.5&&u>s.tr[s.tr.length-1].t?'速度が下がりすぎたので、遮断器が開いて負荷を切り離しました。':'')];
 if(m===1){if(u<=Math.max(.06,s.tw))return[1,`<b>電圧が${up?'下がりました':'上がりました'}。</b>無効電力の負荷が${up?'増え':'減り'}、固定子の電流が磁束を弱める働きが${up?'強く':'弱く'}なったためです。AVRは、測った電圧と設定(90R)の差に気づきます。`];if(u<s.ts)return[3,`<b>AVRが界磁電流を${up?'増やしています':'減らしています'}。</b>サイリスタの制御角αを${up?'小さく':'大きく'}して、界磁にかける電圧を${up?'上げます':'下げます'}。回転子の磁石が${up?'強く':'弱く'}なり、電圧が戻ります。`];return[4,`<b>電圧が設定に戻りました。</b>界磁電流は、変化の前より${up?'多い':'少ない'}ところで落ち着きます。負荷が変わっても電圧が同じなのは、AVRが磁石の強さを変えているからです。`]}
 if(u<=(s.osc||s.off?Math.min(5,s.tw):s.tw))return[u<.5?1:2,`<b>回転速度が${up?'落ちています':'上がっています'}。</b>負荷が急に${up?'重く':'軽く'}なり、水車の力とつり合わなくなりました。GOVは案内羽根を${up?'開き':'閉じ'}始めますが、水はすぐには${up?'増えない':'減らない'}ので、しばらくは${up?'落ち':'上がり'}続けます。${m?'':'電圧のほうは、AVRがもう直しています。'}`];
 if(s.off&&u>=s.tr[s.tr.length-1].t)return[-1,'<b>行き過ぎがひどくなり、遮断器が開いて負荷を切り離しました。</b>ゲインを強くしすぎたためです。水の動きが遅れる間に羽根を動かしすぎると、こうなります。ゲインを下げて、もう一度試してください。'];
 if(s.osc&&u>5)return[3,'<b>行ったり来たりをくり返して、なかなか落ち着きません。</b>ゲインが合っていないためです。強すぎると、水の動きが遅れる間に羽根を動かしすぎ、弱すぎると、直すのが遅れます。つまみを標準(比例2.5、積分0.45)の近くへ戻してください。'];
 if(u<s.ts)return[3,`<b>回転速度が戻っています。</b>水の量が${up?'増え':'減り'}、水車の力が負荷より少し${up?'大きく':'小さく'}なりました。GOVは、行き過ぎないように羽根の開きを加減しています。`];
 return[4,s.gs>0?`<b>落ち着きました。</b>ただし、${s.b0.f.toFixed(1)} Hzより${Math.abs(s.de).toFixed(2)} Hz ${up?'低い':'高い'}ところです。これは故障ではなく、<b>速度調定率</b>によってわざと残した差です。何台もの発電機で負荷を分け合うために使います。`:'<b>落ち着きました。</b>速度調定率を0にしたので、元の速度にぴったり戻りました。1台だけの運転ならよいのですが、2台以上をつなぐと、負荷の分け方が決まらなくなります。']};
const AV=M3({id:'av',page:'simulator',p:'<b>このページでわかること:</b>AVRとGOVのしくみを見て(1)、運転盤で動かし(2)、系統につなぎ(3)、力率と無効電力(4)、電力(5)を整えます。<br>発電機には、人の代わりに見張り、手を動かす装置が2つ付いています。<b>AVR</b>は電圧を、<b>GOV(調速機)</b>は回転速度を見張ります。負荷を変えるボタンを押して、2つの装置が何を見て、何を動かすのかを確かめてください。',
md:['2つの役目','AVR:電圧を守る','GOV:速度を守る','系統につながると'],b:['負荷を増やす','負荷を減らす','自動制御を切る','もう一度見る','ゆっくり見る'],
c:[['d','負荷を変える大きさ',5,20,1,12,v=>v+'%'],['ap','AVRの比例ゲイン(差への反応の強さ)',5,200,5,60],['ai','AVRの積分ゲイン(残った差を消す強さ)',0,100,5,30],['gp','GOVの比例ゲイン(差への反応の強さ)',.5,8,.1,2.5,v=>v.toFixed(1)],['gi','GOVの積分ゲイン(残った差を消す強さ)',.05,2,.05,.45,v=>v.toFixed(2)],['gs','速度調定率 σ(わざと残す差)',0,8,.5,4,v=>v+'%']],g:'変化のあとの動き',
act(s,i){if(s.md===3){if(i<4)start(s,i%2?-1:1,i>1?1:0);else if(s.did)start(s,s.ev.dir,s.ev.k)}else if(i<2)start(s,i?-1:1);else if(i===2){s.man=!s.man;start(s,s.ev.dir)}else if(i===3)start(s,s.ev.dir);else s.slow=!s.slow},
on(s){s.did=false;s.go=false;s.man=false;s.ev={dir:1,k:0};s.u=-LEAD[s.md]},
inp(s){if(s.did){s.u=0;s.go=true}},
tick(s,dt){if(!s.go)return;s.u+=dt*RATE[s.md]*(s.slow?.35:1);if(s.u>=TM[s.md]){s.u=TM[s.md];s.go=false}},
ui(s){s.ev??={dir:1,k:0};s.u??=-LEAD[0];const o=at(s),m=s.md,[c,w]=say(s,o),sg=v=>Math.abs(v)<.05?'0':(v>0?'+':'−')+Math.abs(v).toFixed(1)+'%',dv=o.V-s.b0.V,T=TM[m],col=(k,n,cl,f)=>[{d:[[-LEAD[m],f(s.b0)],[0,f(s.b0)],...s.tr.map(q=>[q.t,f(q)])],c:cl,n,w:2.8}],cm=(f,cl)=>s.cmp?[{d:[[0,f(s.b0)],...s.cmp.map(q=>[q.t,f(q)])],c:cl,n:'',w:1.8,dash:1}]:[];
 const F=m===0?[[q=>q.w*100,'--c1','青 回転速度'],[q=>q.V,'--c2','橙 電圧']]:m===1?[[q=>q.V,'--c2','電圧']]:m===2?[[q=>q.f,'--c1','周波数']]:[[q=>q.P,'--c1','青 有効電力 P'],[q=>q.Q,'--c2','橙 無効電力 Q']];
 let plot;if(s.did){let a=1e9,b=-1e9;for(const[f]of F){for(const q of[s.b0,...s.tr]){a=Math.min(a,f(q));b=Math.max(b,f(q))}if(s.cmp)for(const q of s.cmp){a=Math.min(a,f(q));b=Math.max(b,f(q))}}const pd=Math.max(.3,(b-a)*.12),N=nice(m===3?0:a-pd*.3,b+pd*1.6),top=N.y[1]-(N.y[1]-N.y[0])*.05;
 plot={x:[-LEAD[m],T],...N,xt:m===1?[0,1,2,3,4,5]:range(0,T,T/(m===3?2:5),v=>v),xl:'負荷や設定を変えてからの時間 [秒]',yl:m===2?'周波数 [Hz]':'定格を100とした値 [%]',s:F.flatMap(([f,cl,n],i)=>[...cm(f,cl),{...col(0,n,cl,f)[0],at:[T*(i?.98:.02),top,i?'end':'start']}]),pts:F.map(([f])=>({x:Math.max(-LEAD[m],s.u),y:f(o),n:''}))}}
 return{key:[s._k,s.did,Math.round(s.u/T*120)].join(),plot,hide:m===0?['ap','ai','gp','gi','gs']:m===1?['gp','gi','gs']:m===2?['ap','ai']:['d','ap','ai','gp','gi','gs'],
 b:m===3?['65Pを上げる','65Pを下げる','90Rを上げる','90Rを下げる','もう一度見る']:['負荷を増やす','負荷を減らす',m===0?null:s.man?'自動制御に戻す':'自動制御を切る','もう一度見る',s.slow?'ふつうの速さ':'ゆっくり見る'],
 w:(m<3?chip(c):'')+w+(s.did&&s.cmp?(m?' <small>点線は、自動制御がないときの動きです。</small>':' <small>点線は、それぞれの装置を止めたときの動きです。</small>'):''),
 r:m===1?[['電圧',o.V.toFixed(1)+'%'],['設定との差',sg(dv)],['制御角 α',o.al.toFixed(0)+'°'],['界磁電流(変化の前を100)',(o.I/s.b0.I*100).toFixed(0)]]:m===2?[['周波数',o.f.toFixed(2)+' Hz'],['いちばん大きいずれ',s.did?Math.abs(s.dw).toFixed(2)+' Hz':'—'],['案内羽根の開き',o.g.toFixed(0)+'%'],['負荷',o.P.toFixed(0)+'%']]:m===3?[['有効電力 P',o.P.toFixed(0)+'%'],['無効電力 Q',o.Q.toFixed(0)+'%'],['周波数',o.f.toFixed(2)+' Hz'],['電圧',o.V.toFixed(1)+'%']]:[['回転速度',(o.w*100).toFixed(1)+'%'],['案内羽根の開き',o.g.toFixed(0)+'%'],['電圧',o.V.toFixed(1)+'%'],['界磁電流(変化の前を100)',(o.I/s.b0.I*100).toFixed(0)]]}},
V:[['全体',[0,.1,0],8.6,[.14,.2,1],1.32],['AVRの側',[1.2,1,.2],5.6,[.3,.2,1],1.05],['GOVの側',[-1,-.6,.2],5.6,[-.3,.25,1],1.05]],mv:[0,1,2,0],
LB:s=>{const O=()=>s._o||s.b0||{f:50,V:100,g:60,I:1},cmd=(d,a,b)=>Math.abs(d)<a?'いまの状態を保つ':d>0?b[0]:b[1];return[['AVR',()=>[2.05,-.7,1.22],[0,1],()=>s.man&&s.md!==2?'停止中':cmd(s._da||0,.08,['磁石を強めろ','磁石を弱めろ'])],['GOV(調速機)',()=>[-2.05,-.7,1.22],[0,2],()=>s.man&&s.md!==1?'停止中':cmd(s._dg||0,.8,['もっと開け','もっと閉じろ'])],['発電機',()=>[-1.2,1.15,.86],[0,1],()=>'電圧 '+O().V.toFixed(1)+'%'],['界磁巻線(回転子)',()=>[.25,1.05,.85],[1],()=>'電流 '+(O().I/(s.b0?.I||1)*100).toFixed(0)+'%'],['サイリスタ',()=>[1.4,2.4,.42],[0,1],()=>s.md===1?'α '+(O().al||0).toFixed(0)+'°':'',true],['電圧の検出(PT)',()=>[1.62,.95,.0],[1]],['速度の検出',()=>[-.44,-.25,.16],[0,2],()=>O().f.toFixed(2)+' Hz'],['サーボモータ',()=>[-1.5,-.72,.85],[2],()=>'油の力で動かす'],['案内羽根',()=>[.52,-1.2,.44],[0,2],()=>'開き '+O().g.toFixed(0)+'%'],['負荷',()=>[2.2,1.25,-.2],[0,1],()=>s.md===3?'電力系統':s.did&&s.u>=0?(s.ev.dir>0?'増えた':'減った'):'',true],['水圧管',()=>[-2.3,-1.25,-.85],[2]]]},
make(k,s){s.ev??={dir:1,k:0};s.u??=-LEAD[0];const{T,mt,cy,bx,grp,mesh,lat,lin,tr,H,scene:g}=k,K=M3.kit(k),steel=mt(0xaebcc2,.6,.35),dark=mt(0x3b4a52,.4,.5),cu=mt(0xc98a4a,.4,.4),tq=0x2fd6c3,am=0xffb02e;
 // 発電機
 const X=AV3(k,K),{Ro,fc,CA,CG,win}=X;
 // 信号の線と粒。青緑=検出、橙=指令
 const L=[[[1.6,.9,0],[1.5,.55,.9],[1.75,.42,1]],[[2.3,.36,1],[2.62,.7,1],[2.62,2.2,.5],[1.86,2.34,.3]],[[-.54,-.25,.16],[-1.0,-.22,.9],[-1.64,-.15,1]],[[-2.05,-.93,1],[-2.05,-.9,.8],[-1.85,-.78,.72]]],C=L.map((p,i)=>(K.tube(p,.014,mt(i%2?am:tq,.1,.5,{emissive:lin(i%2?am:tq),emissiveIntensity:.35}),g,40),K.crv(p)));
 const pt=k.pts(28,.13),wt=k.pts(260,.06),ct=[lin(tq),lin(am)],cw=lin(0x6ec8ff),W=range(0,1,259,()=>({u:Math.random(),a:Math.random(),b:Math.random()}));let ck=0,ro=0,lg=null;
 return dt=>{const o=at(s);s._o=o;ck+=dt;const b=s.b0;const nx=s.go&&s.u>=0?at({...s,u:s.u+(s.md===1?.03:.4),go:true}):o;s._dg=s.md===1||s.man&&s.md!==1?0:(nx.g-o.g);s._da=s.man&&s.md!==2?0:(b.al-o.al)*0+(nx.I-o.I)*20;
 // 速さの変化は小さいので、見てわかるように8倍に広げる
 ro-=dt*1.6*Math.max(.25,1+8*(o.w-1));Ro.rotation.y=ro;const a=clamp(o.g/100,0,1);X.pose(a);X.gate(dt,!(s.man&&s.md!==2)||o.I>0);
 const e=clamp((o.I/b.I-.6)*.9,0,1.4);fc.emissive.copy(lin(0xff6a20));fc.emissiveIntensity=e*.7;CA.n.rotation.z=clamp(-(o.V-b.V)*.18,-1.1,1.1);CG.n.rotation.z=clamp(-(o.f-b.f)*.5,-1.1,1.1);const off=[s.man&&s.md!==2,s.man&&s.md!==1];[CA,CG].forEach((c,i)=>{c.l.material.color.set(off[i]?0x6b7377:0x46e08a);c.l.material.emissiveIntensity=off[i]?0:1});
 const on=s.did&&s.u>=0,lit=[1,1,s.md===3?1:s.ev.dir>0?(on?1:0):(on?0:1)],vv=clamp((o.V-70)/30,.1,1.2);win.forEach((m,i)=>m.emissiveIntensity=lit[i]*1.1*vv*vv);
 let j=0;C.forEach((c,i)=>{const x=off[i>1?1:0]&&i%2;for(let q=0;q<7;q++){const p=c.getPoint((ck*.35+q/7)%1);pt.put(j++,p.x,p.y,x?-60:p.z,ct[i%2])}});pt.up();
 W.forEach((p,i)=>{p.u+=dt*(.05+.2*o.q);if(p.u>1)p.u-=1;const[x,y,z]=X.path(p.u,p.a,p.b);wt.put(i,x,y,z,cw)});wt.up()}},
html:''});
// AVRとGOVの説明のブロック図。3Dと同じ計算を、同じ時刻で見る
const ORD={avr:['ge','pt','s1','p','i','s2','al','th','fd','ge'],gov:['s3','in','se','s1','p','i','d','s2','sv','wt','s3','sg']},SEE={avr:.12,gov:1.2};
const LS={avr:{ge:['負荷が変わり、電圧がずれます。','界磁電流が変わったので、電圧が設定へ戻っていきます。これで1周です。']},gov:{s3:['負荷が変わり、水車の力とつり合わなくなります。','水車の力が変わり、差がなくなっていきます。これで1周です。']}};
for(const[kd,md]of[['avr',1],['gov',2]]){const q=x=>$('bd-'+kd+x);let st=-1,sel=null,au=0;const on=()=>AV.md===md,go=()=>{if(!on())$('av-md').children[md].click()};
 const FG=BT.flow(kd),D=BD.make(q(''),kd,b=>{st=-1;sel=sel===b?null:b;draw()}),put=(e,h)=>{if(e._h!==h)e.innerHTML=e._h=h},ctl=q('-b');
 ctl.innerHTML=['負荷を増やす','負荷を減らす','順番に見る','前へ','次へ','自動制御を切る','ゆっくり見る'].map((n,i)=>`<button type="button" data-i="${i}">${n}</button>`).join('');
 const hold=()=>{AV.go=false;AV.did=true;AV.u=SEE[kd]};
 ctl.onclick=e=>{const i=+e.target.dataset.i;if(Number.isNaN(i))return;go();if(i<2){st=-1;sel=null;AV.man=AV.man||false;start(AV,i?-1:1)}else if(i===2){if(st<0){AV.man=false;st=0;au=Date.now();hold()}else{st=-1;start(AV,AV.ev.dir)}sel=null}else if(i<5){au=0;st=clamp(st+(i===3?-1:1),0,ORD[kd].length-1);hold()}else if(i===5){st=-1;sel=null;AV.man=!AV.man;start(AV,AV.ev.dir)}else AV.slow=!AV.slow;draw()};
 const val=(o,k)=>q('').querySelector(`[data-k=${k}] [data-v]`).textContent;
 function draw(){if(!q('').clientWidth)return;const l=on(),s=l?AV:{md,d:12,ap:60,ai:30,gp:2.5,gi:.45,gs:4,ev:{dir:1,k:0},u:-1,man:false},dl=TM[md]/200,o=at(s),n=l&&s.u>=0?at({...s,u:s.u+dl,go:true}):o,k=st>=0?ORD[kd][st]:sel,L=D.set(o,n,dl,{off:s.man,sel:k});FG(s,TM[md]);
  [...ctl.children].forEach((b,i)=>{b.hidden=(i===3||i===4)&&st<0;b.disabled=i===3&&st===0||i===4&&st===ORD[kd].length-1});const t=(i,x)=>{if(ctl.children[i].textContent!==x)ctl.children[i].textContent=x};t(2,st<0?'順番に見る':'順番に見るのをやめる');t(5,s.man?'自動制御に戻す':'自動制御を切る');t(6,l&&s.slow?'ふつうの速さ':'ゆっくり見る');
  const tm=l&&s.did&&s.u>=0?`変化から ${s.u.toFixed(md===1?2:1)} 秒。`:'',x=k?LS[kd][k]:null,v=k?val(o,k):'';
  put(q('-n'),st>=0?`<b>${st+1}(全${ORD[kd].length}):${BD.name(kd,k)}</b><br>${x?x[st?1:0]:''}${BD.D[kd][k]}${v?` <span class="bdn">このときの値 ${v}</span>`:''}`:sel?`<b>${BD.name(kd,k)}</b><br>${BD.D[kd][k]}`:s.man?`${tm}<b>自動制御を切っています。</b>灰色のブロックは働いていません。ずれを測っても、直す側へ伝わりません。`:tm+(L.length?`いま働いている所:<b>${L.join('、')}</b>`:tm?'<b>落ち着きました。</b>どのブロックの値も、もう動いていません。':'<b>落ち着いて運転しています。</b>「負荷を増やす」を押すと、働いたブロックから順に光ります。ブロックを押すと、説明が出ます。'))}
 setInterval(()=>{if(cur==='simulator'){if(!window.__av&&on())AV.go&&(AV.u=Math.min(TM[md],AV.u+.1*RATE[md]));if(au&&st>=0&&on()&&q('').clientWidth&&Date.now()-au>4000){au=Date.now();st=(st+1)%ORD[kd].length;hold()}draw()}},100);addEventListener('resize',draw);window['__b'+kd]={draw,to(i){go();st=i;au=0;hold();draw()}}}}
