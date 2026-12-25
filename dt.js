// 圧油装置のページ: 差圧伝送計のしくみ。圧油タンクの油面を、上下の圧力の差から測る
// 静電容量形の模式。油の密度870 kg/m³、測定範囲は高圧側の取出し口から1.6 m、出力は4〜20 mA
{const RHO=870,G=9.81,SPAN=RHO*G*1.6,C0=100;let h=.9,P=2.4,mode=0;
$('dt-in').innerHTML=tex(`<p>圧油タンクの油面は、タンクの下(油)と上(空気)の圧力の差で測ります。差はタンクの圧力によらず、<b>油の深さ</b>だけで決まります。測るのが<b>差圧伝送計</b>で、受けた差圧を4〜20 mAの電流に変えて送ります。3Dの動きは<a href="#oilunit">「圧油装置」</a>の「差圧伝送計の動き」で見られます。</p>
<div id="dt-a"><div class="ctl"><label>油面(高圧側の取出し口から) <output></output><input type="range" id="dt-h" min="0" max="1.6" step=".05" value=".9"></label><label>タンクの圧力(空気) <output></output><input type="range" id="dt-p" min="2.1" max="2.6" step=".01" value="2.4"></label></div>
<div class="exm" role="group" aria-label="状態" id="dt-m"><button data-m="0">ふだんの測定</button><button data-m="1">低圧側の導圧管に油がたまる</button><button data-m="2">均圧弁を開く(零点の確認)</button></div>
<div><svg id="dt-g" viewBox="0 0 760 370" style="width:100%;max-width:820px;display:block;margin:auto" role="img" aria-label="圧油タンクと差圧伝送計の断面"></svg></div><div id="dt-r" class="read"></div><p id="dt-w" class="say" role="status"></p></div>
<div id="dt-b"><h2>中の構造: 圧力を2枚の極板のすき間の変化にする</h2><table><tbody>
<tr><th>隔離ダイアフラム</th><td>高圧側と低圧側の入口にある、薄い金属の波形の膜。タンクの油や空気に直接触れ、圧力だけを中へ伝える</td></tr>
<tr><th>封入液</th><td>隔離ダイアフラムの奥を満たすシリコーン油。ほとんど縮まないので、外の圧力をそのまま中央へ伝える</td></tr>
<tr><th>センシングダイアフラム</th><td>中央で左右を仕切る膜。両側の圧力の差だけで、低い側へ数十μmたわむ</td></tr>
<tr><th>固定極板</th><td>センシングダイアフラムの両側に向き合う電極。たわむと、片側のすき間が狭く、反対側が広くなり、2つの静電容量 $C_H$、$C_L$ が逆向きに変わる</td></tr>
<tr><th>電子回路</th><td>2つの容量の差を測り、温度や静圧の影響を補正して、4〜20 mAの電流にする</td></tr></tbody></table>
<div class="key">$$\\Delta P=P_H-P_L=\\rho g h\\qquad h=\\dfrac{\\Delta P}{\\rho g}$$</div>
<p>$P_H$ は下の取出し口の圧力、$P_L$ は上の空気の圧力、$\\rho$ は油の密度、$h$ は取出し口からの油面の高さです。空気の圧力は両方に同じだけかかるので、引き算で消えます。</p>
<div class="key">$$\\dfrac{C_L-C_H}{C_L+C_H}=\\dfrac{x}{d}\\propto\\Delta P$$</div>
<p>$d$ は極板とダイアフラムのすき間、$x$ はたわみです。差と和の比をとると、封入液の誘電率が温度で変わっても打ち消され、たわみ(差圧)にまっすぐ比例します。</p>
<p>差圧が大きすぎるときは、隔離ダイアフラムが本体の面に当たって止まり、センシングダイアフラムを守ります。静電容量のかわりに、シリコンの半導体ひずみゲージや、シリコンの共振の振動数の変化で測る形もあります。</p></div>
<div id="dt-c"><h2>信号の使い方</h2><div class="key">$$I=4+16\\times\\dfrac{\\Delta P}{\\Delta P_{\\text{span}}}\\ [\\mathrm{mA}]$$</div>
<p>測る範囲の下限を4 mA、上限を20 mAにします。0 mAではなく4 mAから始めるので、電線が切れて0 mAになったことと、油面が下限にあることを区別できます。電源と信号を同じ2本の電線で送れます(2線式)。</p>
<table><tbody><tr><th>油面の指示</th><td>制御盤と遠方の制御所へ送り、油面の高さとして表示する</td></tr><tr><th>油面低の警報</th><td>油が少ないと、非常時にガイドベーンを閉じきる量が足りなくなる。警報を出し、さらに下がると停止へつなぐ</td></tr><tr><th>油面高の警報</th><td>油面が高いのは、空気が減った(油に溶けた、漏れた)しるし。圧力の変化がきつくなるので、空気を補給する</td></tr></tbody></table>
<p>フロート式の油面スイッチとは別の方法で測るので、両方を置くと、片方の故障に気づけます。</p></div>
<div id="dt-d"><h2>点検と、読みがずれる原因</h2><h3>零点の確認(三方弁の操作)</h3><ol><li>高圧側の元弁を閉じる</li><li>均圧弁を開き、高圧側と低圧側を同じ圧力にする</li><li>出力が4 mA(差圧0)かを確かめる。ずれていれば零点を合わせる</li><li>均圧弁を閉じてから、高圧側の元弁をゆっくり開く</li></ol><p>元弁を両方開いたまま均圧弁を開くと、タンクの油が上の空気側へ流れ込みます。順番を守ります。</p>
<h3>読みがずれる原因</h3><table><tbody><tr><th>低圧側の導圧管に油がたまる</th><td>空気側の管は空(ドライレグ)が前提。油がたまると、その深さの分だけ低圧側の圧力が増え、油面が<b>低く</b>表示される。ドレン弁で抜く</td></tr><tr><th>高圧側の管に空気がたまる</th><td>油の柱が途中で切れて、圧力の伝わり方がずれる。空気抜きをする</td></tr><tr><th>油の温度</th><td>油は温まると軽くなる(1℃でおよそ0.07%)。同じ油面でも差圧が小さくなり、少し低く表示される</td></tr><tr><th>大きな静圧</th><td>タンクは2 MPaを超え、測る差圧は十数kPaと、桁がまったく違う。静圧に耐え、静圧で零点がずれにくい機種を選ぶ</td></tr></tbody></table></div>
<div id="dt-e"><h2>参考資料</h2><p class="note">油の密度、測る範囲、たわみと容量の値は模式です。<br><a href="https://ww.nuceng.ca/canteach-rev2/library/20053318.pdf">閉じたタンクの差圧式液面計、三方弁、ドライレグ・ウェットレグ(CANTEACH)</a>、<a href="https://ask.instrumentationtools.com/t/closed-tank-differential-pressure-level-measurement-dry-leg-method/4325">ドライレグ方式(Instrumentation Tools)</a>、<a href="https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6295875">隔離ダイアフラム・封入液・センシングダイアフラム(US6295875)</a>、<a href="https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7591184">封入液と静電容量の関係(US7591184)</a>、<a href="https://yokogawa.com/us/library/resources/media-publications/how-to-avoid-temperature-effects-in-differential-pressure-level-measurements">差圧式液面計と温度の影響(横河電機)</a></p></div>`);
const out=(id,v)=>$(id).previousElementSibling.textContent=v,f1=v=>v.toFixed(1);
function draw(){h=+$('dt-h').value;P=+$('dt-p').value;out('dt-h',h.toFixed(2)+' m');out('dt-p',P.toFixed(2)+' MPa');[...$('dt-m').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===mode));
 const hL=mode===1?.45:0,eq=mode===2,pa=P*1e6,PH=eq?pa:pa+RHO*G*h,PL=pa+RHO*G*hL,dP=PH-PL,r=dP/SPAN,x=Math.max(-.33,Math.min(.33,r*.3)),CL=C0/(1-x),CH=C0/(1+x),I=Math.max(3.8,Math.min(20.8,4+16*r)),hm=dP/RHO/G,lo=hm<.5,hi=hm>1.4;
 const Y=v=>310-v*162,sy=Y(h),dx=x*60,wv=(X,s)=>`M${X} 200q${s*6} 7.5 0 15t0 15t0 15t0 15t0 15t0 15t0 15t0 15`,valve=(X,Yv,open,c)=>`<path d="M${X-9} ${Yv-7}L${X+9} ${Yv+7}V${Yv-7}L${X-9} ${Yv+7}Z" fill="${open?'#e9f2f2':'#3d4a50'}" stroke="${c}" stroke-width="1.5"/>`,ol='#c9a227',air='#9fd3e0';
 let s=`<text x="100" y="22" text-anchor="middle" font-size="13" class="s">圧油タンク</text><rect x="30" y="30" width="140" height="300" rx="20" fill="#1c3340" stroke="#5d7880" stroke-width="2"/><rect x="32" y="${sy}" width="136" height="${328-sy}" rx="${sy>300?6:2}" fill="${ol}" opacity=".85"/><rect x="32" y="32" width="136" height="${Math.max(0,sy-32)}" rx="18" fill="${air}" opacity=".22"/>
 <text x="100" y="${Math.min(sy-10,100)}" text-anchor="middle" font-size="13">空気 ${P.toFixed(2)} MPa</text><text x="100" y="${Math.max(sy+20,250)}" text-anchor="middle" font-size="13" fill="#2a1d00" font-weight="700">油</text>
 <path d="M24 ${sy}H176" stroke="#ffd76a" stroke-width="2" stroke-dasharray="5 4"/><path d="M180 310V${sy}" stroke="var(--ink)" stroke-width="1.2" marker-end="url(#dta)" marker-start="url(#dta)"/><text x="186" y="${(310+sy)/2+4}" font-size="13" font-weight="700">h ${h.toFixed(2)} m</text>
 <defs><marker id="dta" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="var(--ink)"/></marker></defs>
 <path d="M170 310H232V230H262" stroke="${ol}" stroke-width="7" fill="none"/><path d="M170 50H598V230H520" stroke="${air}" stroke-width="7" fill="none" opacity=".9"/>
 ${hL?`<path d="M598 230V${230-hL*162}" stroke="${ol}" stroke-width="7"/><text x="590" y="${230-hL*162+14}" text-anchor="end" font-size="12.5" fill="#ffb35c">たまった油 ${hL} m</text>`:''}
 <path d="M232 290V330H598V290" stroke="${eq?air:'#5d7880'}" stroke-width="4" fill="none" stroke-dasharray="${eq?'0':'6 5'}"/>${valve(205,310,!eq,'#c9a227')}${valve(415,330,eq,'#5d7880')}${valve(598,150,true,air)}
 <text x="415" y="352" text-anchor="middle" font-size="12" class="s">均圧弁(${eq?'開':'閉'})</text><text x="205" y="334" text-anchor="middle" font-size="12" class="s">元弁</text><text x="606" y="146" font-size="12" class="s">元弁</text>
 <text x="256" y="182" text-anchor="end" font-size="13" font-weight="700" fill="${ol}">高圧側 H</text><text x="526" y="182" font-size="13" font-weight="700" fill="${air}">低圧側 L</text>
 <rect x="262" y="190" width="40" height="140" rx="4" fill="#3f5158"/><rect x="480" y="190" width="40" height="140" rx="4" fill="#3f5158"/><rect x="302" y="200" width="178" height="120" rx="10" fill="#2b3b41" stroke="#71878d"/>
 <path d="${wv(300,1)}" stroke="#cfd8d8" stroke-width="2.5" fill="none"/><path d="${wv(482,-1)}" stroke="#cfd8d8" stroke-width="2.5" fill="none"/>
 <rect x="302" y="252" width="50" height="16" fill="#e8d78a" opacity=".55"/><rect x="430" y="252" width="50" height="16" fill="#e8d78a" opacity=".55"/><rect x="352" y="210" width="78" height="100" rx="8" fill="#e8d78a" opacity=".45"/>
 <path d="M370 214Q356 260 370 306" stroke="#6cc0ff" stroke-width="4" fill="none"/><path d="M412 214Q426 260 412 306" stroke="#6cc0ff" stroke-width="4" fill="none"/>
 <path d="M391 212Q${391+dx*2} 260 391 308" stroke="#ff7a52" stroke-width="3.5" fill="none"/>
 <text x="391" y="186" text-anchor="middle" font-size="12.5">センシングダイアフラム</text><text x="282" y="345" text-anchor="middle" font-size="11.5" class="s">隔離ダイアフラム</text><text x="500" y="345" text-anchor="middle" font-size="11.5" class="s">隔離ダイアフラム</text><text x="391" y="298" text-anchor="middle" font-size="11" fill="#2a1d00">封入液</text>
 <text x="360" y="230" text-anchor="end" font-size="12" fill="#6cc0ff">C<tspan font-size="9" dy="3">H</tspan></text><text x="424" y="230" font-size="12" fill="#6cc0ff">C<tspan font-size="9" dy="3">L</tspan></text>
 <rect x="330" y="72" width="122" height="78" rx="8" fill="#16262e" stroke="#71878d"/><path d="M391 150V200" stroke="#9aa3aa" stroke-width="2"/><text x="391" y="92" text-anchor="middle" font-size="12" class="s">電子回路</text><text x="391" y="114" text-anchor="middle" font-size="13">C<tspan font-size="9" dy="3">H</tspan><tspan dy="-3"> ${CH.toFixed(1)} / C</tspan><tspan font-size="9" dy="3">L</tspan><tspan dy="-3"> ${CL.toFixed(1)} pF</tspan></text><text x="391" y="138" text-anchor="middle" font-size="16" font-weight="700" fill="#5fff9a">${I.toFixed(1)} mA</text>
 <path d="M452 100H640" stroke="#9aa3aa" stroke-width="2"/><path d="M452 108H640" stroke="#9aa3aa" stroke-width="2"/><text x="546" y="94" text-anchor="middle" font-size="11.5" class="s">2線(電源と信号)</text>
 <rect x="640" y="60" width="110" height="200" rx="8" fill="#16262e" stroke="#71878d"/><text x="695" y="80" text-anchor="middle" font-size="12" class="s">制御盤の表示</text><rect x="668" y="92" width="22" height="130" fill="#0b151b" stroke="#5d7880"/><rect x="668" y="${222-Math.max(0,Math.min(1,hm/1.6))*130}" width="22" height="${Math.max(0,Math.min(1,hm/1.6))*130}" fill="${ol}"/>
 <path d="M664 ${222-.5/1.6*130}h30M664 ${222-1.4/1.6*130}h30" stroke="var(--red)" stroke-dasharray="3 3"/><text x="698" y="${222-hm/1.6*130+4}" font-size="12">${hm.toFixed(2)} m</text>
 <circle cx="660" cy="244" r="7" fill="${lo?'var(--red)':'#33454b'}"/><text x="672" y="248" font-size="11.5">油面低</text><circle cx="712" cy="244" r="7" fill="${hi?'#e2a23b':'#33454b'}"/><text x="722" y="248" font-size="11.5">高</text>`;
 $('dt-g').innerHTML=s;
 $('dt-r').innerHTML=[['高圧側 P_H',(PH/1e6).toFixed(4)+' MPa'],['低圧側 P_L',(PL/1e6).toFixed(4)+' MPa'],['差圧 ΔP',(dP/1000).toFixed(2)+' kPa'],['たわみ(模式)',(x*100).toFixed(1)+' μm'],['出力',I.toFixed(2)+' mA'],['表示される油面',hm.toFixed(2)+' m']].map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('');
 $('dt-w').innerHTML=eq?'<b>均圧弁を開いた</b>:高圧側の元弁を閉じ、両側を同じ圧力にしたので、差圧は0です。出力が4 mAなら零点は合っています。確認が終わったら、均圧弁を閉じてから元弁を開きます。':mode===1?`<b>低圧側に油がたまった</b>:空気側の管に${hL} mの油がたまり、その重さの分だけ低圧側の圧力が増えました。差圧が減って、油面が実際より${hL} m低く表示されています${lo?'。実際には油が足りているのに、油面低の警報が出ています':''}。ドレン弁で油を抜きます。`:`<b>ふだんの測定</b>:タンクの圧力を変えても、上下の両方に同じだけかかるので、差圧は変わりません。差圧は油の深さだけで決まり、$\\Delta P=\\rho gh=$${(dP/1000).toFixed(2)} kPaです。`+(lo?' 油面が低く、警報が出ています。':hi?' 油面が高い(空気が減った)ので、空気の補給が必要です。':'');
 $('dt-w').innerHTML=tex($('dt-w').innerHTML)}
$('dt-h').oninput=$('dt-p').oninput=draw;$('dt-m').onclick=e=>{const m=e.target.dataset.m;if(m!==undefined){mode=+m;draw()}};draw();
window.__dt={set(o){if('h'in o)$('dt-h').value=o.h;if('p'in o)$('dt-p').value=o.p;if('m'in o)mode=o.m;draw()}}}
