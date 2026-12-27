// ホーム: 前回見たページと、復習の時期が来た問題の案内
{const N={model:'3Dモデル',stator:'固定子',rotor:'回転子',exciter:'励磁装置',theory:'理論と特性',simulator:'運転盤',governor:'調速機',sequence:'運転',oilunit:'圧油装置',fault:'事故・保護',runner:'ランナ',gate:'案内羽根',valve:'入口弁',kaplan:'可変翼',pump:'揚水発電',bearing:'軸受',exam:'電験問題',care:'保守と診断',yard:'主回路と屋外設備',water:'水路と土木設備',study:'解析とモデル',numbers:'制御器具番号'};
onShow.home=()=>{const l=store.get('syncgen-last',''),ok=Object.hasOwn(N,l),a=document.querySelector('#hm-last a');$('hm-last').hidden=!ok;if(ok){a.href='#'+l;a.textContent=N[l]}
 const n=Object.values(LOG.d.items).filter(i=>i.due<=Date.now()).length;$('hm-rev').hidden=!n;$('hm-rev').firstChild.textContent=`復習の時期が来た問題 ${n}問`}}
