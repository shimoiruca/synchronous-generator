// 1ページ目: 立軸フランシス水車発電機の断面モデル。y軸が上、角度aは上から見て反時計回り
const LEVELS=[
 {k:'全',n:'全体',y:2.1,d:23.5,t:'発電所の全体',x:'水は横から渦巻きケーシングに入り、ランナを回して下へ抜けます。ランナ、主軸、回転子は1本につながり、同じ速さで回ります。',
  li:[['縦に並ぶ理由','発電機を水面より高く置け、据付面積も小さくできます。'],['推力','回転部の重さと水の押し下げる力を、推力軸受がまとめて支えます。'],['天井クレーン','分解点検のときに、回転子や上部ブラケットを吊り上げます。']],go:['#theory','理論と特性を学ぶ'],
  p:[['集電環・励磁盤',0,7.6,0],['固定子・回転子',-2.9,5.1,0],['下部軸受',-.6,3.8,.4],['ケーシング入口',2.9,.1,3.2,'in'],['ランナ入口',-.5,.1,1.6,'r1'],['ランナ出口',-.6,-1.05,.9,'r2'],['吸出し管出口',5.6,-4.9,0,'out'],['天井クレーン',2.2,10.9,-2]]},
 {k:'5',n:'発電機室',y:7.6,d:9.5,t:'発電機室:励磁と制御',x:'回転子の界磁巻線へ直流を送る階です。サイリスタ励磁盤の直流を、ブラシと集電環を通して回っている巻線へ渡します。',
  li:[['集電環とブラシ','正極と負極の2本の環に炭素ブラシを当てます。摩耗粉の清掃と片減りの点検が欠かせません。'],['サイリスタ励磁盤','励磁用変圧器の交流を整流し、AVRの指令で電圧を変えます。'],['速度検出歯車','歯の通過を数えて回転速度を調速機へ送ります。']],go:['#simulator','励磁とAVRを動かす'],
  p:[['集電環',0,7.55,.33],['ブラシ保持器',-.6,7.4,0],['速度検出歯車',0,8.25,.3],['サイリスタ励磁盤',3.4,8.1,-1.8],['AVR盤',4.5,8.1,-.2],['上部ブラケット',-2.2,6.35,0]]},
 {k:'4',n:'発電機',y:5.2,d:9.5,t:'発電機:固定子と回転子',x:'内側の磁極が回り、外側の固定子巻線に三相の電圧が生じます。低速機なので磁極が多く、直径の大きい突極形です。',
  li:[['磁極と界磁巻線','24極。50 Hzなら250 min⁻¹で回ります。磁極面の制動巻線が乱調を抑えます。'],['固定子鉄心と巻線','薄いけい素鋼板を積み、溝に電機子巻線を2段に収めてくさびで押さえます。鉄心は締付板とボルトで締め、すき間の通風ダクトに冷却風を通します。'],['空気冷却器','回転子が送り出した風を冷やし、機内へ戻します。'],['推力軸受','回転部の重さと水圧を油膜で支えます。']],go:['#t-principle','起電力の式を見る'],
  p:[['磁極(界磁)',-1.5,5,1.9],['固定子鉄心',-3,5,0],['固定子巻線端部',-2.95,5.95,0],['空気冷却器',3.3,5.2,1.9],['推力軸受',-.5,6.5,.5],['回転子スポーク',-.9,5,.5],['制動巻線',.63,5.3,2.37]]},
 {k:'3',n:'下部軸受',y:3.7,d:8,t:'下部軸受とブレーキ',x:'下部ブラケットに案内軸受を収め、主軸の横振れを抑えます。停止時は低速になってからブレーキをかけます。',
  li:[['案内軸受','軸を囲むセグメントで横方向の力を受けます。'],['ブレーキ','低速で長く回ると推力軸受の油膜が切れるため、回転子を下から押さえて早く止めます。'],['軸継手','発電機軸と水車軸をボルトで結びます。']],go:['#t-other','損失と現象を学ぶ'],
  p:[['下部案内軸受',-.55,3.8,.55],['下部ブラケット',-2.5,3.75,0],['ブレーキ',-1.9,4.08,0],['軸継手',0,2.6,.55]]},
 {k:'2',n:'水車室',y:1.9,d:12.5,tx:1.1,tz:.7,t:'水車室:ガイドベーン操作機構',x:'調速機の油圧でサーボモータが調速リングを回し、すべてのガイドベーンを同時に動かします。開度スライダーで動きを確かめられます。',
  li:[['サーボモータ','2台の油圧シリンダが押し引きの対になって働きます。'],['調速リング','リンクを介して20枚のガイドベーンに動きを配ります。'],['リンクとシャーピン','調速リングの動きを、リンクで各ベーンのレバーへ伝えます。ベーンに異物が挟まると、レバーのシャーピンが折れてそのベーンだけを切り離し、ほかのベーンと機構を守ります。'],['調速機盤・圧油タンク','停電しても閉鎖できるよう、圧油を蓄えています。']],go:['#simulator','調速機を動かす'],
  p:[['調速リング',-1.35,1.2,1.35],['サーボモータ',1.21,1.2,-1.53],['水車軸受',0,1.15,.6],['水車主軸',0,2.1,.3],['調速機盤',.87,2.1,3.75],['圧油タンク',1.9,2.4,3.1],['リンク',.3,1.25,1.48],['シャーピン',.97,1.28,1.38],['はしご',.8,2.5,-2.42]]},
 {k:'1',n:'水車',y:-.15,d:7.6,e:.13,t:'水車:ケーシングとランナ',x:'ケーシングは先へ行くほど細くなり、全周へ同じ速さで水を配ります。水は半径方向に入り、羽根の間で向きを変えて軸方向へ抜けます。',
  li:[['ステーベーン','ケーシングの強度を受け持つ固定の羽根です。'],['ガイドベーン','開度で流量と出力を変えます。'],['ランナ','フランシス水車は反動水車で、水の圧力と速度の両方を羽根が受けます。'],['ラビリンス','ランナと固定部のすき間を段々にして、ランナの外側を回って漏れる水を減らします。'],['適用範囲','中落差から高落差で、およそ40〜500 m。']],go:['#t-power','出力と負荷角へ'],
  p:[['ケーシング',-2.86,.78,0],['ステーベーン',.17,.05,2.1],['ガイドベーン',.15,.25,1.82],['ランナ羽根',-.85,-.25,.95],['上カバー',-1.2,.55,.6],['ケーシング入口',2.9,.1,1.6,'in'],['ランナ入口',-.4,.2,1.6,'r1'],['ランナ出口',-.6,-1,1,'r2'],['ラビリンス',.57,-.22,1.56]]},
 {k:'B',n:'吸出し管',y:-2.75,d:9.6,tx:1.1,t:'吸出し管',x:'断面を広げて流れを遅くし、ランナ出口の速度エネルギーを圧力として回収します。ランナから放水面までの落差も利用できます。',
  li:[['キャビテーション','ランナ出口の圧力が下がりすぎると気泡が生じ、つぶれるときに羽根を傷めます。吸出し高さを抑えて防ぎます。'],['旋回流','開度を動かすと、らせん状の渦(正旋回)、旋回なし、軸対称の渦(逆旋回)に変わります。「旋回流」の速度三角形と見比べてください。'],['ドラフト給気管','ランナのすぐ下から空気を入れ、渦の振れ回りを抑えます。「給気管」で形と弁の動かし方を変えて試せます。']],go:['#rel','開度との関係を見る'],
  p:[['ランナ出口',-.55,-1.1,.95,'r2'],['死水コア',0,-2.3,0,'core'],['給気管',-.9,-1.55,-.1,'air'],['給気弁',-2.1,-1.55,-.25,'valve'],['エルボ',.9,-4.7,-.6],['吸出し管出口',5.9,-4.9,0,'out']]}];

$('path').innerHTML=[
 ['水圧管','高い位置の水が圧力と速度を持って流れ込みます。$P=9.8QH\\eta$ [kW]','M2 12H198M2 46H198M24 29H74l-9-6m9 6l-9 6M110 29h50l-9-6m9 6l-9 6'],
 ['水車','羽根が水の向きを変え、その反力で軸を回します。$T=\\dfrac{P}{\\omega}$','M100 29m-25 0a25 25 0 1 0 50 0a25 25 0 1 0-50 0M100 29q4-16 18-18M100 29q16 4 18 18M100 29q-4 16-18 18M100 29q-16-4-18-18'],
 ['回転子','直流で励磁した磁極が回り、回転磁界をつくります。$N_s=\\dfrac{120f}{p}$','M100 29m-25 0a25 25 0 1 0 50 0a25 25 0 1 0-50 0M94 4h12v12H94zM94 42h12v12H94zM75 23h12v12H75zM113 23h12v12h-12z'],
 ['固定子','巻線に120°ずつずれた三相の電圧が生じます。$E_0=4.44k_wfn\\phi$',['0','120','240'].map(p=>'M'+range(4,196,48,x=>x.toFixed(0)+' '+(29-22*Math.sin(x/96*2*Math.PI-p*RAD)).toFixed(1)).join('L')).join('')]
].map(([n,t,d])=>`<div><svg viewBox="0 0 200 58" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><path d="${d}" fill="none" stroke="var(--cu)" stroke-width="2.5"/></svg><b>${n}</b><p>${tex(t)}</p></div>`).join('');

{let level=0,view=null;
const lift=$('lift'),info=$('info');
lift.innerHTML=LEVELS.map((l,i)=>`<button data-i="${i}"><i>${l.k}</i><span>${l.n}</span></button>`).join('');
function setLevel(i){level=i;$('m-air').hidden=i!==6;$('m-airb').hidden=i===6;[...lift.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));const l=LEVELS[i];
  info.innerHTML=`<h2>${l.t}</h2><p>${l.x}</p><ul>${l.li.map(([a,b])=>`<li><b>${a}</b>${b}</li>`).join('')}</ul><a href="${l.go[0]}">${l.go[1]}</a>`;view?.(i)}
lift.onclick=e=>{const b=e.target.closest('button');if(b)setLevel(+b.dataset.i)};

// 3Dの組み立ては重いので、このページを初めて開いたときに行う(ほかのページの表示を待たせない)
const T=window.THREE;let R=null;
function init3(){if(T)try{R=GLV(T)}catch{}
if(!R){$('nogl').hidden=false;return}
const stage=$('stage'),scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,120);
stage.prepend(R.domElement);R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
scene.add(new T.HemisphereLight(0xe8fbff,0x5d7476,1.05));
const sun=new T.DirectionalLight(0xfff3e2,2.1);sun.position.set(-7,13,9);scene.add(sun);
const rim=new T.DirectionalLight(0x9fe4ee,.8);rim.position.set(9,4,-8);scene.add(rim);
const ctl=new T.OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.minPolarAngle=.35;ctl.maxPolarAngle=1.95;

// 階ごとに材質を分け、選んだ階以外を薄くする
const COL={steel:[0xaebcbd,.62,.36],dark:[0x55666a,.5,.5],shaft:[0xd5dcdb,.75,.24],paint:[0x5d9ea6,.15,.5],iron:[0x7d8a8c,.45,.5],cu:[0xd0783a,.55,.38],conc:[0xb9b6aa,0,.95],draft:[0x0f3a45,.05,.9],cut:[0xdb3a20,.05,.65],cutc:[0xcf7a64,0,.95],blade:[0xd9b25c,.65,.3],vane:[0x8fd0d3,.45,.35],cab:[0xe7ebe6,.1,.5],dk:[0x1c2c30,.2,.5],oil:[0xc9a227,.3,.4]};
const mats=LEVELS.map(()=>({}));
const M=(l,c)=>mats[l][c]||(mats[l][c]=Object.assign(new T.MeshStandardMaterial({color:new T.Color(COL[c][0]).convertSRGBToLinear(),metalness:COL[c][1]*.7,roughness:COL[c][2],side:T.DoubleSide}),{userData:{o:1}}));
const fixed=new T.Group(),cutG=new T.Group(),fullG=new T.Group(),rotor=new T.Group();scene.add(fixed,cutG,fullG,rotor);
const Q=1.5*Math.PI,H=Math.PI/2; // 残す角度270°(a=-90°〜180°)
const mesh=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
const at=(r,a,y=0)=>[r*Math.cos(a),y,-r*Math.sin(a)];
// 固定の回転体。断面には朱色のふたを付ける
function ring(l,c,prof,cc='cut'){
  const pts=prof.map(p=>new T.Vector2(...p)),cl=[...pts,pts[0]];
  mesh(new T.LatheGeometry(cl,72,0,Q),M(l,c),cutG);mesh(new T.LatheGeometry(cl,96),M(l,c),fullG);
  for(const a of[-H,Math.PI]){const m=mesh(new T.ShapeGeometry(new T.Shape(pts)),M(l,cc),cutG);m.rotation.y=a}
}
const box=(r1,r2,y1,y2)=>[[r1,y1],[r2,y1],[r2,y2],[r1,y2]];
const inCut=a=>{a=((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);return a>Math.PI+.01&&a<Q-.01};
// 周方向に並べる。切り欠き部分は全体表示のときだけ出す
function around(n,fn,a0=0){for(let i=0;i<n;i++){const a=a0+i*2*Math.PI/n;if(!inCut(a))fn(a,cutG);fn(a,fullG)}}
const bx=(l,c,w,h,d,g,r,a,y)=>{const o=mesh(new T.BoxGeometry(w,h,d),M(l,c),g,...at(r,a,y));o.rotation.y=a;return o};
const cyl=(l,c,r1,r2,y1,y2,g,x=0,z=0,s=40)=>mesh(new T.CylinderGeometry(r2,r1,y2-y1,s),M(l,c),g,x,(y1+y2)/2,z);
// パラメトリック曲面
function surf(nu,nv,f,m,p){const v=[],ix=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)v.push(...f(i/nu,j/nv));
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;ix.push(a,b,a+1,b,b+1,a+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return mesh(g,m,p)}
// 細かい部品は材質ごとに1つの形にまとめて描く(描画の回数を減らす)
const O3=new T.Object3D();
function bag(){const L=[];return{add(g,x=0,y=0,z=0,ry=0,rx=0,rz=0){O3.position.set(x,y,z);O3.rotation.set(rx,ry,rz,'YXZ');O3.updateMatrix();const q=(g.index?g.toNonIndexed():g.clone());q.applyMatrix4(O3.matrix);if(!q.attributes.normal)q.computeVertexNormals();L.push(q);return this},
 at(g,r,a,y,rx=0,rz=0){return this.add(g,...at(r,a,y),a,rx,rz)},
 make(l,c,p){if(!L.length)return null;let n=0;for(const g of L)n+=g.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;for(const g of L){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));L.length=0;return mesh(G,M(l,c),p)}}}
// 周方向に並べる部品を、断面表示用と全体表示用の2つにまとめる
function aroundBag(n,l,c,fn,a0=0){const bc=bag(),bf=bag();for(let i=0;i<n;i++){const a=a0+i*2*Math.PI/n;if(!inCut(a))fn(bc,a);fn(bf,a)}bc.make(l,c,cutG);bf.make(l,c,fullG)}
const LL=.33,LP=60*RAD,RP=1.53,DP=-.06; // ガイドベーンのレバーの長さと角度、調速リングのピンの半径と角度
const BXG=(w,h,d)=>new T.BoxGeometry(w,h,d),CG=(r,h,s=8)=>new T.CylinderGeometry(r,r,h,s);
const tube=(pts,r,s=8,rs=6)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),s,r,rs);

// ---- 建屋 ----
ring(1,'conc',box(3.75,6.2,6.7,6.95),'cutc');
ring(2,'conc',box(4.25,4.6,3.5,6.7),'cutc');
ring(3,'conc',box(2.9,6.2,3.2,3.5),'cutc');
ring(4,'conc',box(2.65,3,1.4,3.2),'cutc');
ring(4,'conc',box(2.65,6.2,1.15,1.4),'cutc');
// ---- 5: 発電機室 ----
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
// 天井クレーン: 走行レール、ガーダ、トロリ、つり具。手前左は断面表示で外す
{const cr=bag(),cf=bag(),rl=bag(),rf=bag(),yc=10.4;
 for(const z of[-5.3,5.3])for(const[x0,x1]of[[-3.3,0],[0,3.3]]){const g=BXG(x1-x0,.32,.22),c=z>0&&x0<0;(c?cf:cr).add(g,(x0+x1)/2,yc,z);(c?rf:rl).add(BXG(x1-x0,.05,.06),(x0+x1)/2,yc+.185,z)}
 for(const x of[-3,3])for(const z of[-5.3,5.3]){const c=z>0&&x<0;(c?cf:cr).add(BXG(.2,yc-7.11,.2),x,(yc+6.95-.16)/2,z)}
 const X=2.2;for(const dz of[-.35,.35])cr.add(BXG(.28,.5,10.9),X+dz,yc+.45,0);cr.add(BXG(.9,.12,10.9),X,yc+.75,0);for(const z of[-5.3,5.3])cr.add(BXG(1.1,.35,.5),X,yc+.3,z);
 cr.add(BXG(1.1,.45,1.2),X,yc+.95,.6);rl.add(CG(.015,1.8,6),X-.1,yc-.2,.6);rl.add(CG(.015,1.8,6),X+.1,yc-.2,.6);cr.add(BXG(.4,.3,.25),X,yc-1.15,.6);
 {const g=new T.TorusGeometry(.13,.035,8,16,1.5*Math.PI);g.rotateZ(-.4);rl.add(g,X,yc-1.45,.6)}
 cr.make(1,'paint',fixed);cf.make(1,'paint',fullG);rl.make(1,'dark',fixed);rf.make(1,'dark',fullG)}
// 床の外周の手すり
{const R=6.05,y=6.95;for(const[par,a0,a1,n]of[[cutG,-H,Math.PI,36],[fullG,0,2*Math.PI,48]]){const b=bag(),full=par===fullG;
  for(const h of[.55,1.05])b.add(tube(range(a0,a1,n,a=>at(R,a,y+h)),.025,n*2,6));for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;if(full&&i===n)break;b.add(CG(.022,1.05,6),...at(R,a,y+.525))}b.make(1,'oil',par)}}
// ---- 4: 発電機 ----
cyl(2,'shaft',.32,.32,4.1,6.9,rotor);
// 回転子スパイダー: ボス、8本のアーム(腹板・上下のフランジ・補強板)、積層リム
{const lat=(pr,n=96)=>new T.LatheGeometry([...pr,pr[0]].map(p=>new T.Vector2(...p)),n);
 cyl(2,'dark',.62,.62,4.5,5.5,rotor);const sp=bag(),ir=bag(),dk=bag(),st=bag();
 for(const y of[4.45,5.5])sp.add(lat([[.3,y],[.78,y],[.78,y+.05],[.3,y+.05]]));
 for(let i=0;i<8;i++){const a=i*45*RAD;sp.at(BXG(1.2,.9,.06),1.2,a,5);for(const y of[4.53,5.47])sp.at(BXG(1.2,.05,.24),1.2,a,y);
  for(const r of[.9,1.25,1.6])sp.at(BXG(.035,.84,.22),r,a,5);
  {const sh=new T.Shape([[0,0],[.34,0],[0,.3]].map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(sh,{depth:.04,bevelEnabled:false});g.translate(0,0,-.02);for(const sy of[1,-1]){const q=g.clone();if(sy<0)q.scale(1,-1,1);sp.add(q,...at(.62,a,5+sy*.04),a)}}
  st.at(BXG(.07,1.26,.12),1.8,a,5)}
 // リム: 積層の線と、磁極の間の通風穴
 ir.add(lat([[1.8,4.36],[2.12,4.36],[2.12,5.64],[1.8,5.64]]));for(let k=1;k<12;k++)dk.add(lat([[1.797,4.36+k*.107],[1.8,4.36+k*.107],[1.8,4.364+k*.107],[1.797,4.364+k*.107]]));
 for(let i=0;i<24;i++){const a=(i+.5)*15*RAD;for(const y of[4.62,4.88,5.12,5.38])dk.at(BXG(.34,.045,.07),1.96,a,y)}
 // 制動用のブレーキリング(リムの下面)
 st.add(lat([[1.62,4.3],[2.12,4.3],[2.12,4.36],[1.62,4.36]]));
 // 磁極: 鉄心、円弧の磁極頭、段々の界磁巻線、絶縁のつば、制動巻線、極間の接続線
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
// 固定子: 継鉄、歯とスロット、2層のコイル辺とくさび、通風ダクト、締付板とボルト、コイル端部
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
aroundBag(72,2,'cu',(b,a)=>{b.at(BXG(.055,1.32,.062),2.715,a,5);b.at(BXG(.055,1.32,.062),2.785,a,5);
  for(const s of[1,-1]){const y0=5+s*.66,k=s>0?1:.78,Y=d=>y0+s*d*k;
   b.add(tube([at(2.715,a,y0),at(2.73,a+PT*.25,Y(.13)),at(2.84,a+PT*.75,Y(.29)),at(2.925,a+PT,Y(.36))],.022,8,5));
   b.add(tube([at(2.785,a,y0),at(2.8,a-PT*.25,Y(.11)),at(2.885,a-PT*.75,Y(.27)),at(2.935,a-PT,Y(.35))],.022,8,5));
   b.add(BXG(.05,.06,.05),...at(2.93,a+PT,Y(.37)),a+PT)}});
for(const y of[6.07,6.14,6.21])ring(2,'cu',box(2.97,3.05,y-.025,y+.025));ring(2,'cu',box(2.97,3.05,3.92,3.98));
ring(2,'paint',box(3.42,3.5,3.95,6.15));for(const y of[4.4,5,5.6])ring(2,'paint',box(3.2,3.42,y-.03,y+.03));
aroundBag(24,2,'paint',(b,a)=>b.at(BXG(.22,1.14,.03),3.31,a,5),7.5*RAD);
around(6,(a,g)=>{const o=bx(2,'steel',.34,1.35,1.1,g,3.72,a,5);for(let k=0;k<9;k++)bx(2,'dark',.36,1.2,.02,g,3.72,a+(k-4)*.034,5)},30*RAD);
// 推力軸受と上部ブラケット
cyl(2,'shaft',.75,.75,6.3,6.42,rotor);cyl(2,'shaft',.5,.5,6.42,6.62,rotor);
ring(2,'paint',[[.5,5.98],[1.1,5.98],[1.1,6.72],[1.02,6.72],[1.02,6.06],[.5,6.06]]);
around(8,(a,g)=>{const o=bx(2,'cu',.36,.06,.3,g,.62,a,6.26);bx(2,'steel',.12,.16,.12,g,.62,a,6.14)},.2);
around(8,(a,g)=>{bx(2,'paint',2.4,.42,.12,g,2.3,a,6.42);bx(2,'paint',2.4,.05,.3,g,2.3,a,6.62)},0);
// ---- 3: 下部軸受 ----
cyl(3,'shaft',.32,.32,2.75,4.1,rotor);cyl(3,'shaft',.62,.62,2.62,2.76,rotor);cyl(3,'shaft',.62,.62,2.46,2.6,rotor);
for(let i=0;i<12;i++){const a=i*30*RAD,p=at(.5,a);cyl(3,'dark',.045,.045,2.38,2.84,rotor,p[0],p[2],6)}
ring(3,'paint',[[.46,3.5],[.95,3.5],[.95,4],[.87,4],[.87,3.58],[.46,3.58]]);
around(8,(a,g)=>bx(3,'cu',.12,.3,.2,g,.42,a,3.8),.2);around(6,(a,g)=>bx(3,'paint',2.5,.4,.12,g,2.2,a,3.72),0);
around(6,(a,g)=>{const p=at(1.9,a);cyl(3,'dark',.13,.13,3.92,4.12,g,p[0],p[2],14);bx(3,'cut',.3,.08,.26,g,1.9,a,4.18)},0);
// ---- 2: 水車室 ----
cyl(4,'shaft',.32,.32,.3,2.46,rotor);
ring(4,'paint',[[.4,.75],[.78,.75],[.78,1.4],[.4,1.4]]);ring(4,'cu',box(.335,.4,.8,1.35));
ring(4,'steel',box(.8,1.05,.62,.8));
{const a=2.75;mesh(tube([at(2.62,a,1.32),at(1.6,a,1.32),at(1.05,a,1.28),at(.8,a,1.12)],.03,24,8),M(4,'vane'),fixed);mesh(new T.CylinderGeometry(.06,.06,.1,14),M(4,'dark'),fixed,...at(1.9,a,1.32));
 mesh(tube([at(1.0,a+.22,.66),at(1.25,a+.2,.86),at(2.62,a+.12,.92)],.028,24,8),M(4,'dark'),fixed)}
// 点検用のはしご(水車ピット)
{const a=1.25,b=bag(),t=new T.Vector3(-Math.sin(a),0,-Math.cos(a));for(const s of[-.17,.17]){const p=at(2.55,a,2.17);b.add(CG(.018,2.66,6),p[0]+t.x*s,p[1],p[2]+t.z*s)}
 for(let y=1.0;y<3.45;y+=.26){b.add(CG(.012,.34,6),...at(2.55,a,y),0,0,H)}
 for(let y=1.9;y<3.45;y+=.4){const g=new T.TorusGeometry(.3,.012,5,16,Math.PI);g.rotateX(H);b.add(g,...at(2.55,a,y),a+H)}b.make(4,'oil',fixed)}
const oring=new T.Group();scene.add(oring);
{const g=new T.LatheGeometry([[1.5,1],[1.72,1],[1.72,1.14],[1.5,1.14],[1.5,1]].map(p=>new T.Vector2(...p)),80);mesh(g,M(4,'oil'),oring)}
{const b=bag(),d=bag();for(let i=0;i<20;i++){const a=i*2*Math.PI/20+DP;b.add(CG(.06,.05,12),...at(RP,a,1.165));d.add(CG(.026,.13,10),...at(RP,a,1.22))}b.make(4,'oil',oring);d.make(4,'dark',oring)}
const servo=[];for(const s of[1,-1]){const g=new T.Group();fixed.add(g);const a=s>0?-.9:.9;g.userData={a,s};
  const b=mesh(new T.CylinderGeometry(.17,.17,1,20),M(4,'paint'),g);b.rotation.x=H;for(const z of[-.5,.5]){const f=mesh(new T.CylinderGeometry(.21,.21,.07,20),M(4,'dark'),g,0,0,z);f.rotation.x=H}
  const rod=mesh(new T.CylinderGeometry(.06,.06,1,12),M(4,'shaft'),g);rod.rotation.x=H;g.userData.rod=rod;servo.push(g)}
{const o=new T.Group();fixed.add(o);o.position.set(...at(3.6,-1.32,1.4));o.rotation.y=-1.32-H;mesh(new T.BoxGeometry(1,1.3,.55),M(4,'cab'),o,0,.65,0);mesh(new T.BoxGeometry(.5,.28,.02),M(4,'dk'),o,0,1.02,-.29);mesh(new T.CylinderGeometry(.11,.11,.03,20),M(4,'cut'),o,.33,1.02,-.29).rotation.x=H;
 const p=at(3.6,-1.0);cyl(4,'oil',.36,.36,1.75,2.85,fixed,p[0],p[2]);mesh(new T.SphereGeometry(.36,24,12),M(4,'oil'),fixed,p[0],2.85,p[2]);mesh(new T.SphereGeometry(.36,24,12),M(4,'oil'),fixed,p[0],1.75,p[2])}
// ---- 1: 水車 ----
const Rs=a=>.2+.72*Math.sqrt(1-a/(2*Math.PI)),Rc=a=>2.2+Rs(a)*.93;
const casing=(a0,a1,p)=>surf(70,28,(u,v)=>{const a=a0+(a1-a0)*u,t=.42+v*(2*Math.PI-.84),r=Rs(a),R1=Rc(a)-r*Math.cos(t);return at(Math.max(2.14,R1),a,.1+r*Math.sin(t))},M(5,'paint'),p);
casing(0,Math.PI,cutG);casing(Q,2*Math.PI*.995,cutG);casing(0,2*Math.PI*.995,fullG);
for(const a of[Math.PI,Q])surf(1,40,(u,v)=>{const t=.42+v*(2*Math.PI-.84),r=Rs(a)+.05*u,R1=Rc(a)-r*Math.cos(t);return at(Math.max(2.12,R1),a,.1+r*Math.sin(t))},M(5,'cut'),cutG);
surf(24,30,(u,v)=>{const t=v*2*Math.PI,r=Rs(0)*(1+.04*u);return[Rc(0)-r*Math.cos(t),.1+r*Math.sin(t),u*3.4]},M(5,'paint'),fixed);
for(const z of[1.2,2.9]){const o=mesh(new T.TorusGeometry(Rs(0)*1.04,.06,10,40),M(5,'dark'),fixed,Rc(0),.1,z)}
{const P=(a,t,d=0)=>{const r=Rs(a)+d,R1=Rc(a)-r*Math.cos(t);return at(Math.max(2.14,R1),a,.1+r*Math.sin(t))},N=(a,t)=>{const v=new T.Vector3(...at(-Math.cos(t),a,Math.sin(t)));return v.normalize()};
 const sc=bag(),sf=bag();for(let k=1;k<12;k++){const a=k*Math.PI/6,g=tube(range(.42,2*Math.PI-.42,24,t=>P(a,t,.006)),.012,48,5);if(!inCut(a))sc.add(g);sf.add(g)}
 const lg=tube(range(.05,2*Math.PI*.99,60,a=>P(a,Math.PI,.006)),.012,120,5);sf.add(lg);sc.add(tube(range(.05,Math.PI,30,a=>P(a,Math.PI,.006)),.012,60,5));sc.add(tube(range(Q,2*Math.PI*.99,16,a=>P(a,Math.PI,.006)),.012,30,5));
 sc.make(5,'dark',cutG);sf.make(5,'dark',fullG);
 const up=new T.Vector3(0,1,0),put=(g,a,t,d,m,par)=>{const o=mesh(g,m,par,...P(a,t,d));o.quaternion.setFromUnitVectors(up,N(a,t));return o};
 // マンホール(上側)と、流量を測る圧力の取出し口(ウィンターケネディ)
 for(const par of[cutG,fullG]){put(new T.CylinderGeometry(.17,.17,.1,28),M(5,'paint'),.45,1.75,.03,par);put(new T.CylinderGeometry(.2,.2,.035,28),M(5,'steel'),.45,1.75,.09,par);
  for(let k=0;k<10;k++){const o=put(new T.CylinderGeometry(.018,.018,.05,6),M(5,'dark'),.45,1.75,.12,par);const w=new T.Vector3(...at(.17,k*36*RAD,0)).applyQuaternion(o.quaternion);o.position.add(w)}
  for(const t of[Math.PI,.75]){put(new T.CylinderGeometry(.028,.028,.16,10),M(5,'steel'),.95,t,.07,par);put(new T.CylinderGeometry(.045,.045,.05,8),M(5,'dark'),.95,t,.16,par)}}}
ring(5,'steel',box(2.2,2.3,.5,.535));ring(5,'steel',box(2.2,2.3,-.335,-.3));
ring(5,'steel',box(2.0,2.2,.36,.5));ring(5,'steel',box(2.0,2.2,-.3,-.16));
const foil=(L,w)=>{const s=new T.Shape();s.moveTo(-L/2,0);s.quadraticCurveTo(-L/4,w,L/2,0);s.quadraticCurveTo(-L/4,-w,-L/2,0);return s};
{const g=new T.ExtrudeGeometry(foil(.3,.09),{depth:.52,bevelEnabled:false});around(20,(a,p)=>{const o=mesh(g,M(5,'steel'),p,...at(2.1,a,-.16));o.rotation.set(-H,0,a+H+.55)},.08)}
const gv=[];{const g=new T.ExtrudeGeometry(foil(.5,.1),{depth:.5,bevelEnabled:false});around(20,(a,p)=>{const o=new T.Group();p.add(o);o.position.set(...at(1.82,a));o.userData.a=a;
  const b=mesh(g,M(5,'vane'),o,0,-.15,0);b.rotation.x=-H;const st=mesh(new T.CylinderGeometry(.045,.045,.95,10),M(5,'steel'),o,0,.8,0);
  // レバー: 軸の上で角度LPだけ振った向きに、長さLLの腕。先のピンからリンクで調速リングへ
  const lv=new T.Group();o.add(lv);lv.rotation.y=LP;mesh(new T.CylinderGeometry(.075,.075,.1,16),M(4,'steel'),lv,0,1.2,0);mesh(new T.BoxGeometry(LL,.05,.075),M(4,'steel'),lv,LL/2,1.2,0);
  mesh(new T.CylinderGeometry(.032,.032,.13,10),M(4,'dark'),lv,LL,1.22,0);mesh(new T.CylinderGeometry(.024,.024,.13,10),M(4,'cut'),lv,.13,1.22,0);
  const lk=new T.Group();p.add(lk);mesh(new T.BoxGeometry(1,.035,.06),M(4,'steel'),lk);for(const e of[-.5,.5]){const q=mesh(new T.CylinderGeometry(.045,.045,.035,12),M(4,'steel'),lk,e,0,0);q.userData.end=1}
  o.userData.lk=lk;gv.push(o)})}
ring(5,'iron',[[.45,.42],[1.18,.42],[1.18,.47],[1.52,.47],[1.52,.395],[2.0,.37],[2.0,.5],[1.1,.62],[.45,.62]]);ring(5,'iron',[[1.66,-.16],[2.0,-.16],[2.0,-.3],[1.75,-.36],[1.66,-.3]]);
// 上カバーの補強リブと、ガイドベーンの軸受の筒
{const sh=new T.Shape([[.8,.62],[1.1,.62],[1.95,.5],[1.95,.6],[1.2,.8],[.8,.8]].map(p=>new T.Vector2(...p))),rib=new T.ExtrudeGeometry(sh,{depth:.04,bevelEnabled:false});rib.translate(0,0,-.02);
 aroundBag(20,5,'iron',(b,a)=>b.add(rib,0,0,0,a),Math.PI/20);aroundBag(20,5,'steel',(b,a)=>{b.add(CG(.085,.24,16),...at(1.82,a,.62));b.add(CG(.11,.03,16),...at(1.82,a,.75))})}
// ランナ
const crown=v=>[1.58-1.22*Math.pow(v,.8),.36-.86*Math.pow(v,1.5)],band=v=>[1.62-.36*Math.sin(v*H),-.14-.86*v];
mesh(new T.LatheGeometry(range(0,1,24,v=>new T.Vector2(crown(v)[0],crown(v)[1]+.03)),64),M(5,'steel'),rotor);
cyl(5,'steel',.34,.5,.1,.42,rotor);mesh(new T.LatheGeometry([[.36,-.48],[.26,-.75],[.02,-.92]].map(p=>new T.Vector2(...p)),40),M(5,'steel'),rotor);
mesh(new T.LatheGeometry([...range(0,1,18,v=>new T.Vector2(band(v)[0]+.005,band(v)[1])),...range(1,0,18,v=>new T.Vector2(band(v)[0]+.05,band(v)[1]))],64),M(5,'steel'),rotor);
// 羽根: 入口が厚く出口が薄い翼形。クラウンとバンドの付け根は厚くして丸みを付ける
{const th=v=>Math.max(.004,.03*(2.969*Math.sqrt(v)-1.26*v-3.516*v*v+2.843*v**3-1.015*v**4)),fil=u=>1+1.6*Math.exp(-u/.045)+1.6*Math.exp(-(1-u)/.045);
 for(let i=0;i<13;i++){const a0=i*2*Math.PI/13;surf(10,44,(u,q)=>{const sg=2*q-1,v=(1-Math.cos(Math.PI*Math.abs(sg)))/2,c=crown(v),b=band(v),r=c[0]+(b[0]-c[0])*u,y=c[1]+(b[1]-c[1])*u;
  return at(r,a0+.22*Math.sin(v*2.4)-1.0*Math.pow(v,1.7)*(1-.25*u)+Math.sign(sg)*th(v)*fil(u)/r,y)},M(5,'blade'),rotor)}}
// ラビリンス: バンドの外周とクラウンの上面に段々のすき間
mesh(new T.LatheGeometry([[1.56,-.16],[1.655,-.16],[1.655,-.18],[1.625,-.18],[1.625,-.205],[1.655,-.205],[1.655,-.225],[1.625,-.225],[1.625,-.25],[1.655,-.25],[1.655,-.27],[1.56,-.27],[1.56,-.16]].map(p=>new T.Vector2(...p)),96),M(5,'steel'),rotor);
for(const r of[1.24,1.34,1.44])mesh(new T.LatheGeometry([[r,.28],[r+.035,.28],[r+.035,.455],[r,.455],[r,.28]].map(p=>new T.Vector2(...p)),96),M(5,'steel'),rotor);
// ---- B: 吸出し管 ----
ring(6,'draft',[[1.3,-1.02],[1.36,-1.02],[1.66,-2.8],[1.6,-2.8]]);ring(5,'iron',box(1.36,1.75,-1.02,-.36));
{const path=new T.CatmullRomCurve3([[0,-2.8,0],[0,-3.5,0],[.5,-4.4,0],[1.7,-4.95,0],[3.6,-5.05,0],[6.2,-4.95,0]].map(p=>new T.Vector3(...p)));
 const sweep=(p0,p1)=>(u,v)=>{const p=path.getPoint(u),t=path.getTangent(u),n=new T.Vector3(-t.y,t.x,0),f=p0+(p1-p0)*v,wide=1.6+1.1*u*u,high=1.6-.35*u;return[p.x+n.x*high*Math.cos(f),p.y+n.y*high*Math.cos(f),wide*Math.sin(f)]};
 // 断面表示では手前(+z)側を開く。t方向が下向きなので sin(f)>0 が手前
 surf(40,30,sweep(Math.PI,2*Math.PI),M(6,'draft'),cutG);surf(40,50,sweep(0,2*Math.PI),M(6,'draft'),fullG);
 for(const f of[0,Math.PI]){const s=sweep(f,f);surf(40,1,(u,v)=>{const a=s(u,0),p=path.getPoint(u);const k=1+.05*v;return[p.x+(a[0]-p.x)*k,p.y+(a[1]-p.y)*k,.012]},M(6,'cut'),cutG)}
 var draft=path}
// ---- ドラフト給気管 ----
// 管壁の左(a=π-.1)から差し込む。主軸中心の形だけは回転部の下端から出す
COL.air=[0xf0a04a,.4,.4];COL.hole=[0x13262a,.1,.8];
const AY=-1.55,aw=Math.PI-.1,apG=range(0,5,5,()=>{const g=new T.Group();g.visible=false;scene.add(g);return g}),apR=new T.Group(),apX=new T.Group();rotor.add(apR);scene.add(apX);
{const pa=M(6,'air'),hl=M(6,'hole'),D=new T.Vector3(...at(1,aw)),S=new T.Vector3(D.z,0,-D.x);
 const rod=(g,a,b,r=.085,m=pa)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),o=mesh(new T.CylinderGeometry(r,r,A.distanceTo(B),20),m,g);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return o},pt=(r,s=0,y=AY)=>[D.x*r+S.x*s,y,D.z*r+S.z*s],holes=(g,L)=>L.forEach(p=>mesh(new T.CylinderGeometry(.032,.032,.02,12),hl,g,p[0],p[1]-.082,p[2]));
 // 外側: 取入口、逆止弁、給気弁
 rod(apX,pt(1.36),pt(2.75));mesh(new T.SphereGeometry(.085,16,12),pa,apX,...pt(2.75));rod(apX,pt(2.75),pt(2.75,0,-.98));mesh(new T.CylinderGeometry(.2,.12,.2,20),M(6,'dark'),apX,...pt(2.75,0,-.9));mesh(new T.SphereGeometry(.17,20,14),M(6,'paint'),apX,...pt(2.12));rod(apX,pt(2.12),pt(2.12,0,-1.2),.035,M(6,'steel'));mesh(new T.BoxGeometry(.26,.2,.2),M(6,'cut'),apX,...pt(2.12,0,-1.14));rod(apX,pt(1.62),pt(1.7),.14,M(6,'dark'));
 // 竹槍形: 先を斜めに切り、切り口を下流(下)へ向ける
 surf(1,28,(u,v)=>{const f=v*2*Math.PI,l=u?.42-.2*Math.cos(f):1.4;return[D.x*l+S.x*.1*Math.sin(f),AY+.1*Math.cos(f),D.z*l+S.z*.1*Math.sin(f)]},pa,apG[1]);surf(1,28,(u,v)=>{const f=v*2*Math.PI,l=(u?.42-.2*Math.cos(f):1.4)+.004;return[D.x*l+S.x*.078*Math.sin(f),AY+.078*Math.cos(f),D.z*l+S.z*.078*Math.sin(f)]},hl,apG[1]);
 rod(apG[2],pt(1.4),pt(0));rod(apG[2],pt(0,-.6),pt(0,.6),.095);holes(apG[2],range(-.52,.52,6,s=>pt(0,s)));
 rod(apG[3],pt(1.4),pt(-1.4));rod(apG[3],pt(0,-1.4),pt(0,1.4));mesh(new T.SphereGeometry(.15,20,14),pa,apG[3],...pt(0));holes(apG[3],[...range(-1.1,1.1,8,s=>pt(s)),...range(-1.1,1.1,8,s=>pt(0,s))]);
 mesh(new T.CylinderGeometry(.11,.11,.42,24),pa,apR,0,-1.02,0);mesh(new T.CylinderGeometry(.08,.08,.02,20),hl,apR,0,-1.235,0);
 var fins=[20,95,170,300].map(x=>x*RAD);for(const a of fins){const o=bx(6,'air',.34,.85,.07,apG[5],1.24,a,-1.75);bx(6,'hole',.2,.02,.05,apG[5],1.2,a,-2.18)}
 {const g=new T.TorusGeometry(1.62,.06,12,60,Q);g.rotateZ(-H);g.rotateX(-H);mesh(g,pa,apG[5],0,-1.42,0)}}
// 空気の出口 [高さ, 中心からの位置, 角度]
const AO=[[],()=>[AY-.1,.36+.2*Math.random(),aw+.1*(Math.random()-.5)],()=>{const s=Math.random()*1.1-.55;return[AY-.1,Math.abs(s)+.02,aw+(s>0?1:-1)*H]},()=>{const s=Math.random()*2.2-1.1;return[AY-.1,Math.abs(s)+.02,aw+(s>0?0:Math.PI)+(Math.random()<.5?H:0)]},()=>[-1.26,.08*Math.random(),Math.random()*6.3],()=>[-2.2,1.12+.14*Math.random(),fins[Math.floor(Math.random()*4)]]];
window.airPipe=()=>{const t=AIR.t;apG.forEach((g,i)=>g.visible=i===t);apR.visible=t===4;apX.visible=t>0&&t!==4;const P=LEVELS[6].p,A=P.find(p=>p[4]==='air'),V=P.find(p=>p[4]==='valve');[A[1],A[2],A[3]]=t===4?[-.1,-1.1,.05]:t===5?[...at(1.25,fins[2],-1.8)]:[-.95,AY,-.1];V[5]=t===4;hk='';if(!run&&water.visible)swirl(0,$('m-gate').value/100)};
// ---- 水の粒 ----
const N=900,pos=new Float32Array(N*3),wp=range(0,N-1,N-1,()=>({t:Math.random(),a:Math.random()*6.2,h:Math.random(),k:Math.random()}));
const wg=new T.BufferGeometry();wg.setAttribute('position',new T.BufferAttribute(pos,3));
// 流速の色(0〜30 m/s)。凡例と同じ配色
const lin=h=>new T.Color(h).convertSRGBToLinear(),STOPS=[0x3a6fd0,0x35c4d8,0xe6f7c0,0xffc23a].map(lin),LUT=range(0,1,63,x=>{const y=x*3,n=Math.min(2,Math.floor(y));return STOPS[n].clone().lerp(STOPS[n+1],y-n)}),cmap=v=>LUT[clamp(Math.round(v/30*63),0,63)];
const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#fff';x.beginPath();x.arc(16,16,15,0,7);x.fill();return new T.CanvasTexture(c)})();
function cloud(n,size){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3),3));const o=new T.Points(g,new T.PointsMaterial({size,map:dot,alphaTest:.4,vertexColors:true,transparent:true,depthWrite:false,toneMapped:false}));o.frustumCulled=false;scene.add(o);return Object.assign(o,{P:g.attributes.position,C:g.attributes.color,put(i,p,c,f=1){o.P.array.set(p,i*3);o.C.array[i*3]=c.r*f;o.C.array[i*3+1]=c.g*f;o.C.array[i*3+2]=c.b*f},done(){o.P.needsUpdate=o.C.needsUpdate=true}})}
const water=cloud(N,.075),OFF=[0,-99,0];
// 水圧管からランナまで
function flow(dt,g){const h=hydro(g);for(let i=0;i<N;i++){const w=wp[i];w.t+=dt*.16*(.15+g);if(w.t>.64||w.t<0){w.t=Math.random()*.04;w.a=Math.random()*6.2;w.h=Math.random();w.k=Math.random()}
  const t=w.t;let p,v;const e=w.a,f=2*Math.PI*w.k;
  if(t<.12){const s=t/.12,r=Rs(0)*.8*Math.sqrt(w.h);v=h.v0;p=[Rc(0)+r*Math.cos(f),.1+r*Math.sin(f),3.4*(1-s)]}
  else if(t<.5){const s=(t-.12)/.38,a=e*Math.min(1,s*1.25),r=Rs(a)*.75*Math.sqrt(w.h),z=Math.max(0,(s-.72)/.28);const rr=(Rc(a)+r*Math.cos(f))*(1-z)+1.65*z;v=h.v0*1.2+(h.c1-h.v0*1.2)*z;p=at(rr,a+z*.5,(.1+r*Math.sin(f))*(1-z)+(-.1+.42*w.h)*z)}
  else{const q=(t-.5)/.14,c=crown(q),b=band(q),u=.1+.8*w.h;v=h.c1+(h.c2-h.c1)*q;p=at(c[0]+(b[0]-c[0])*u,e+.5+.25*q,c[1]+(b[1]-c[1])*u)}
  water.put(i,p,cmap(v))}water.done()}
// ---- 吸出し管の流れ(点群) ----
// s:流れ方向0〜1(0.35までが円すい部)、q:管半径に対する半径、f:周方向の角度
const DL=range(0,1,80,u=>{const c=draft.getPoint(u),n=draft.getTangent(u);return[c.x,c.y,n.x,n.y]});
function dpos(s,q,f){if(s<.35){const z=Math.max(0,s)/.35;return at((1.2+.35*z)*q,f,-1-1.8*z)}const u=Math.min(1,(s-.35)/.65),d=DL[Math.round(u*80)],h=q*(1.5-.3*u);return[d[0]-d[3]*h*Math.cos(f),d[1]+d[2]*h*Math.cos(f),-(1.5+u)*q*Math.sin(f)]}
const rad=s=>s<.35?1.2+s:1.55+.4*(s-.35),core=(h,s)=>h.rc*Math.min(1,s/.05)*(s<.45?1:Math.max(0,1-(s-.45)/.35));
const TAIL=6,NF=innerWidth<700?600:1000,NR=innerWidth<700?1000:1700,NC=innerWidth<700?700:1300;
const fl=cloud(NF*TAIL,.07),vr=cloud(NR,.085),dc=cloud(NC,.08),NB=innerWidth<700?600:1100,ab=cloud(NB,.075),bp=range(1,NB,NB-1,()=>({s:9,q:0,f:0,h:Math.random(),n:0})),CA=lin(0xffffff),rnd=Math.random;
const fp=range(1,NF,NF-1,()=>({s:rnd(),h:rnd(),f:rnd()*6.3})),vp=range(1,NR,NR-1,()=>({t:rnd(),f:rnd()*6.3,h:rnd(),n:Math.floor(rnd()*3)})),cp=range(1,NC,NC-1,()=>({s:rnd(),h:rnd(),f:rnd()*6.3}));
const CR=lin(0xff7a52),CV=lin(0xc9a6ff),BG=lin(0x12434c);let prec=0,ph3=0;
const wedge=p=>cut&&p[0]<0&&p[2]>0; // 断面表示では手前の点を省き、中心を見えるようにする
function swirl(dt,g){const h=hydro(g),ar=airOf(g),ak=ar.k,real=dt*$('m-slow').value/100,w0=2*Math.PI*250/60;prec+=real*w0*.3;ph3+=dt;
  // 主流:中心の死水コアを避け、外側をらせん状に流れる。尾は直前の軌跡
  for(let i=0;i<NF;i++){const a=fp[i];const go=(s)=>{const rc=core(h,s),q=Math.sqrt(rc*rc+(1-rc*rc)*(.02+.93*a.h)),R=rad(s),va=h.cm2/(1-rc*rc)*1.44/(R*R),cu=h.cu2*(s>.1?ar.sw:1)*(s<.35?1:Math.max(.3,1-(s-.35)*1.3));return[q,va*(s<.35?.195:.087),cu/(Math.max(.18,q)*R),Math.hypot(va,cu)]};
    let o=go(a.s);a.s+=o[1]*real;a.f+=o[2]*real;if(a.s>1){a.s=rnd()*.03;a.h=rnd();a.f=rnd()*6.3;o=go(a.s)}
    const c=cmap(o[3]);for(let k=0;k<TAIL;k++){const t=k*.0032,p=dpos(a.s-o[1]*t,o[0],a.f-o[2]*t),m=1-k/TAIL*.55,j=i*TAIL+k;if(wedge(p)&&a.s<.75)fl.put(j,OFF,c);else{fl.put(j,p,c);const C=fl.C.array;C[j*3]=c.r*m+BG.r*(1-m);C[j*3+1]=c.g*m+BG.g*(1-m);C[j*3+2]=c.b*m+BG.b*(1-m)}}}
  fl.done();
  // 渦心:死水コアの縁でらせん状に巻き、全体が振れ回る。逆旋回では軸対称の柱になる
  vr.visible=water.visible&&h.zone!==2&&seen();if(vr.visible){for(let i=0;i<NR;i++){const a=vp[i];a.f+=dt*(h.zone===3?-2.4:5);let p,m=.65+.35*(1-a.h);if(i>NR*(.12+.88*ak)){vr.put(i,OFF,CR);continue}
    if(h.zone===3){a.t=(a.t+real*1.2)%1;const b=Math.min(.36,.1+Math.abs(h.S)*.8)*(1+.14*Math.sin(ph3*2));p=dpos(a.t*.42,(.03+b*Math.pow(Math.sin(Math.PI*Math.min(1,.1+a.t*.95)),1.1))*Math.sqrt(a.h),a.f)}
    else{a.t=(a.t+real*.9)%1;const z0=h.zone===0,s=.02+a.t*(z0?.4:.6),w=(z0?.05:.1)*Math.sqrt(a.h)*(.5+a.t),q=Math.max(.06,(core(h,Math.min(s,.5))+.07)*(s<.1?1:.25+.75*ak)),th=prec*(z0?1.3:1)+(z0?a.n*2.1+.25*Math.sin(ph3*1.7+a.n):0)-a.t*(z0?6:9.5);p=dpos(s+w*.25*Math.sin(a.f),q+w*Math.cos(a.f),th+w*Math.sin(a.f)/Math.max(.25,q))}
    vr.put(i,p,CR,m)}vr.done()}
  // 死水コア:ほとんど流れず、ゆっくり逆流しながら漂う
  dc.visible=water.visible&&h.rc>0&&seen();if(dc.visible){for(let i=0;i<NC;i++){const a=cp[i];a.s-=real*.06;a.f+=real*w0*.05;if(a.s<.03)a.s=.68;if(a.s>.68)a.s*=.68;const q=core(h,a.s)*.9*Math.sqrt(a.h);if(i>NC*(1-.75*ar.R)){dc.put(i,OFF,CV);continue}dc.put(i,dpos(a.s,q,a.f),CV,.7+.3*a.h)}dc.done()}
  // 空気: 出口から出て、圧力の低い中心へ寄りながら流れ下る。旋回がなければそのまま散る
  ab.visible=water.visible&&seen()&&ar.qa>.02;if(ab.visible){const nb=NB*Math.min(1,.12+ar.qa/2.6),pull=h.zone===2?.6:3.5,sim=(a,d)=>{a.s+=d*h.cm2*.16*(.55+.5*a.h)*(a.q<h.rc?.55:1);const tq=Math.max(.05,h.rc*.85)*Math.sqrt(a.h);a.q+=(tq-a.q)*Math.min(1,d*pull*6);a.f+=d*h.cu2*ar.sw/(Math.max(.25,a.q)*1.4)},born=a=>{const[y,r,f]=AO[AIR.t]();a.s=(-1-y)/1.8*.35;a.q=r/rad(a.s);a.f=f+(AIR.t===4?rotor.rotation.y:0);a.t=AIR.t};
    for(let i=0;i<NB;i++){const a=bp[i];if(i>nb){ab.put(i,OFF,CA);a.s=9;continue}if(a.s>.78||a.t!==AIR.t){born(a);const d=rnd()*.5;for(let k=0;k<12;k++)sim(a,d/12)}else sim(a,real);const p=dpos(a.s,a.q,a.f);ab.put(i,a.s>.9?OFF:p,CA,.75+.25*a.h)}ab.done()}
  fl.visible=water.visible&&seen()}
const seen=()=>level===0||level===6;
// ランナ出口の速度ベクトル(小窓の速度三角形と同じ色)
const vec=new T.Group();scene.add(vec);const mkV=c=>{const m=new T.MeshBasicMaterial({color:lin(c),depthTest:false}),o=new T.Group();o.s=mesh(new T.CylinderGeometry(.022,.022,1,10),m,o);o.h=mesh(new T.ConeGeometry(.065,.17,14),m,o);o.s.renderOrder=o.h.renderOrder=10;vec.add(o);return o},VU=mkV(0x2fd0a6),VW=mkV(0xff9a52),VC=mkV(0x6cc0ff),UP=new T.Vector3(0,1,0);
function setV(o,a,b){const d=b.clone().sub(a),l=d.length();o.visible=l>.06;if(!o.visible)return;o.position.copy(a);o.quaternion.setFromUnitVectors(UP,d.normalize());const b1=Math.max(.01,l-.17);o.s.scale.y=b1;o.s.position.y=b1/2;o.h.position.y=l-.085}
// ランナ入口の速度ベクトル: 「速度三角形」の面を開いているときだけ。値は速度三角形の図(velo.js)と同じ式
const VU1=mkV(0x2fd0a6),VW1=mkV(0xff9a52),VC1=mkV(0x6cc0ff),inV=[VU1,VW1,VC1],VP=[];
const vtx=['u₁','w₁','c₁','u₂','w₂','c₂'].map((t,i)=>{const e=document.createElement('div');e.className='vtag';e.textContent=t;e.style.color=['#2fd0a6','#ff9a52','#6cc0ff'][i%3];e.hidden=true;$('stage').append(e);return e});
const velTab=()=>document.documentElement.dataset.tab==='vel';
function vectors(h){const a=222*RAD,k=.05,o=new T.Vector3(...at(1.02,a,-1.12)),t=new T.Vector3(-Math.sin(a),0,-Math.cos(a)),U=o.clone().addScaledVector(t,21*k),C=o.clone().addScaledVector(t,h.cu2*k);C.y-=h.cm2*k;setV(VU,o,U);setV(VW,U,C);setV(VC,o,C);
 const q=h.qr,cm1=8.9*q,eh=.93-.5*(q-1)**2,cu1=(eh*9.81*HY.H+HY.u2*h.cu2)/HY.u1,k1=.055,o1=new T.Vector3(...at(1.64,a-22*RAD,.12)),ri=new T.Vector3(-Math.cos(a-22*RAD),0,Math.sin(a-22*RAD)),t1=new T.Vector3(-Math.sin(a-22*RAD),0,-Math.cos(a-22*RAD)),U1=o1.clone().addScaledVector(t1,HY.u1*k1),C1=o1.clone().addScaledVector(t1,cu1*k1).addScaledVector(ri,cm1*k1);
 setV(VU1,o1,U1);setV(VW1,U1,C1);setV(VC1,o1,C1);const iv=velTab();inV.forEach(v=>v.visible=v.visible&&iv);
 VP.length=0;VP.push(iv&&[o1,U1],iv&&[U1,C1],iv&&[o1,C1],iv&&[o,U],iv&&[U,C],iv&&[o,C])}
function vlabels(w,h){vtx.forEach((e,i)=>{const p=VP[i];if(!vec.visible||!p){e.hidden=true;return}const f=[.8,.5,.55][i%3],d=[[4,-22],[6,-8],[-26,2]][i%3];v3.copy(p[0]).lerp(p[1],f).project(cam);e.hidden=false;e.style.transform=`translate(${(v3.x+1)*w/2+d[0]}px,${(1-v3.y)*h/2+d[1]}px)`})}
// 圧力・流速の表示値
let par=true,tri=true,hk='';
function value(k,h,g){if(k==='air'||k==='valve'){const a=airOf(g);return k==='air'?`<b>空気 ${a.qa.toFixed(1)}%</b>`:`<b>開き ${(a.val*100).toFixed(0)}%</b>`}const u=(p,v)=>`<b>${g<.3&&k!=='out'?'':p.toFixed(0).replace('-','−')+' kPa / '}${v.toFixed(1)} m/s</b>`;
  return k==='in'?u(h.p0*9.81,h.v0):k==='r1'?u(h.p1*9.81,h.c1):k==='r2'?u(h.p2*9.81,h.c2):k==='out'?u(29.4,h.v3):h.rc?`<b>流速 ほぼ0 / 管径の約${(h.rc*100).toFixed(0)}%</b>`:'<b>なし</b>'}
function readout(){const g=$('m-gate').value/100,h=hydro(g),key=[g,HY.H,HY.Hs,level,par,tri,water.visible,AIR.t,AIR.m,AIR.v,AIR.f,velTab()].join();if(key===hk)return;hk=key;
  LEVELS[level].p.forEach(([n,,,,k,off],i)=>{if(tagEls[i]){const ai=k==='air'||k==='valve';tagEls[i].hidden=ai?!AIR.t||!!off:!!k&&(!par||velTab()&&k!=='core');tagEls[i].innerHTML=n+(k?value(k,h,g):'');tagEls[i].classList.toggle('core',k==='core')}});
  const t=tri&&level>4;vec.visible=t;vectors(h);$('ov-tri').hidden=!t||velTab();$('ov-key').hidden=!(water.visible&&(seen()||level===5));$('ov-sw').hidden=!seen();$('ov-air').hidden=!AIR.t;
  if(t){$('tri3').innerHTML=triSVG(h);$('tri3t').textContent=`開度${(g*100).toFixed(0)}%:${ZONE[h.zone][0]}`}}
// ---- 操作 ----
let run=!still,cut=true,hz=50,dragged=false;const goal={p:new T.Vector3(),t:new T.Vector3(),on:0};
const tog=(id,f)=>$(id).onclick=()=>{const v=$(id).getAttribute('aria-pressed')!=='true';$(id).setAttribute('aria-pressed',v);f(v)};
$('m-run').setAttribute('aria-pressed',run);tog('m-run',v=>run=v);tog('m-cut',v=>{cut=v;sync()});tog('m-water',v=>{water.visible=v;if(!run)swirl(0,$('m-gate').value/100);if(!v)fl.visible=vr.visible=dc.visible=ab.visible=false});tog('m-par',v=>par=v);tog('m-tri',v=>tri=v);
$('m-hz').onclick=()=>{hz=110-hz;$('m-hz').textContent=hz+' Hz';lab()};
const lab=()=>{$('m-slowo').textContent='実速の'+$('m-slow').value+'%';$('m-gateo').textContent=$('m-gate').value+'%';$('m-speed').textContent=`24極・${120*hz/24} min⁻¹`};
$('m-slow').oninput=lab;$('m-gate').oninput=()=>{lab();gate()};lab();
function sync(){cutG.visible=cut;fullG.visible=!cut}sync();
function gate(){const g=$('m-gate').value/100;if(!run&&water.visible)swirl(0,g);for(const o of gv)o.rotation.y=o.userData.a+H+.12+.75*g; // 0%で周方向、開くほど半径方向へ
  oring.rotation.y=-.16*g;for(const o of gv){const{a,lk}=o.userData,ry=o.rotation.y,c=at(1.82,a),A=new T.Vector3(c[0]+LL*Math.cos(ry+LP),1.25,c[2]-LL*Math.sin(ry+LP)),B=new T.Vector3(...at(RP,a+DP-.16*g,1.25)),d=B.clone().sub(A),l=d.length();
   lk.position.copy(A).add(B).multiplyScalar(.5);lk.rotation.y=Math.atan2(-d.z,d.x);lk.children[0].scale.x=l;lk.children[1].position.x=-l/2;lk.children[2].position.x=l/2}for(const s of servo){const{a,s:d,rod}=s.userData,p=at(1.95,a,1.07);s.position.set(p[0],p[1]+.2,p[2]);s.rotation.y=a;const k=.55+.25*(d>0?g:1-g);rod.position.z=d*k}}
gate();
const tags=$('stage');let tagEls=[];
view=i=>{const l=LEVELS[i];for(const[j,m]of mats.entries())for(const k in m){const on=!i||j===i,x=m[k];x.transparent=!on;x.opacity=on?1:.1;x.depthWrite=on;x.needsUpdate=true}
  tagEls.forEach(e=>e.remove());tagEls=l.p.map(([n])=>{const e=document.createElement('div');e.className='tag';e.textContent=n;tags.append(e);return e});hk='';if(!run)swirl(0,$('m-gate').value/100);readout();
  const k=Math.max(1,1.18/cam.aspect);goal.t.set((l.tx??0)*(cam.aspect<.9&&i===6?.1:1),l.y,l.tz??0);goal.p.set(-.5,i===5&&velTab()?.5:l.e??.36,.8).normalize().multiplyScalar(l.d*k).add(goal.t);goal.on=1;Z.moved=false;Z.base(l.d*k);Z.fit();if(still){cam.position.copy(goal.p);ctl.target.copy(goal.t);goal.on=0}};
ctl.addEventListener('start',()=>goal.on=0);
new MutationObserver(()=>{if(level===5)view(5)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-tab']});const Z=zoom3d($('stage'),cam,ctl,()=>view(level));
function size(){const w=stage.clientWidth,h=R.domElement.clientHeight;if(!w||!h){R.setSize(2,2,false);return}R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(Z.moved)R.render(scene,cam);else view(level)}
new ResizeObserver(size).observe(stage);
const v3=new T.Vector3();
function labels(){const w=stage.clientWidth,h=stage.clientHeight,L=[],Rr=[];
  LEVELS[level].p.forEach(([,x,y,z],i)=>{v3.set(x,y,z).project(cam);const o={i,x:(v3.x+1)*w/2,y:(1-v3.y)*h/2};if(!tagEls[i].hidden)(o.x<w/2?L:Rr).push(o)});const ov=$('ov'),flo=getComputedStyle(ov).position==='absolute',lim=k=>flo&&!$(k).hidden?h-$(k).offsetHeight-14:h;
  let s='';for(const[side,a]of[[0,L],[1,Rr]]){a.sort((p,q)=>p.y-q.y);const Hh=lim(side?'ov-key':'ov-tri'),hs=a.map(o=>tagEls[o.i].offsetHeight+7);let y=10,rest=hs.reduce((p,q)=>p+q,0);a.forEach((o,k)=>{o.ty=Math.max(y,Math.min(o.y-12,Hh-rest));rest-=hs[k];y=o.ty+hs[k]});
    for(const o of a){const e=tagEls[o.i],tx=side?w-e.offsetWidth-8:8;e.style.transform=`translate(${tx}px,${o.ty}px)`;e.style.left=e.style.top=0;const ex=side?tx:tx+e.offsetWidth;s+=`<path d="M${ex} ${o.ty+12}L${o.x} ${o.y}" stroke="#f2f8f7" stroke-width="1.3"/><circle cx="${o.x}" cy="${o.y}" r="3.5" fill="#ff7a5f" stroke="#fff"/>`}}
  $('leads').innerHTML=s;vlabels(w,h)}
let last=0;function frame(t){if(cur!=='model'){last=0;return}requestAnimationFrame(frame);const dt=Math.min(.05,last?(t-last)/1000:0);last=t;
  if(run){rotor.rotation.y+=dt*(hz/12)*2*Math.PI*$('m-slow').value/100;if(water.visible){flow(dt,$('m-gate').value/100);if(seen())swirl(dt,$('m-gate').value/100);else fl.visible=vr.visible=dc.visible=ab.visible=false}}
  {const g=$('m-gate').value/100,h=hydro(g);const ak=airOf(g).k;SND.set(run?{flow:water.visible?.25+.6*h.qr:0,hum:.7,speed:hz/50,rope:ak*(h.zone===1?Math.min(1,.4+h.S*.4):h.zone===0?.5:h.zone===3?.35:0)}:{})}
  if(goal.on){const k=1-Math.exp(-dt*4.5);cam.position.lerp(goal.p,k);ctl.target.lerp(goal.t,k);if(cam.position.distanceTo(goal.p)<.01)goal.on=0}
  readout();ctl.update();R.render(scene,cam);labels()}
onShow.model=()=>{size();rel();dispatchEvent(new Event('resize'));requestAnimationFrame(frame)};
cam.position.set(-7,9,13);flow(0,.8);swirl(0,.8);
airPipe();window.__m={rot(x){run=false},cam,ctl,goal,draw(i){setLevel(i);cam.position.copy(goal.p);ctl.target.copy(goal.t);goal.on=0;flow(0,$('m-gate').value/100);swirl(0,$('m-gate').value/100);if(!seen())fl.visible=vr.visible=dc.visible=ab.visible=false;readout();ctl.update();R.render(scene,cam);labels()}};
}
{let h=null;onShow.model=()=>{if(!h){const prev=onShow.model;init3();h=onShow.model!==prev?onShow.model:rel;onShow.model=prev}h()}}
setLevel(0)}
