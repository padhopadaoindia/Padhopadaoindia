/* Padhopadao India: Core Competencies hub (method-wise topic pages), inspired by industry training sites. */
(function(){
var H=['Core Competencies: method ke hisaab se seekho','कोर कॉम्पिटेंसी: मेथड के हिसाब से सीखो','Core Competencies: learn method by method'],
SB=['Har bade quality method ka alag guide: matlab, steps, example aur practice.','हर बड़े क्वालिटी मेथड का अलग गाइड: मतलब, स्टेप्स, उदाहरण और प्रैक्टिस।','A dedicated guide for each major quality method: meaning, steps, examples and practice.'],
G=['Guide padho','गाइड पढ़ो','Read guide'],LB=['Library me dekho','लाइब्रेरी में देखो','See in Library'],
RQ=['Kaunsa topic chahiye? Batao, hum banayenge','कौन सा टॉपिक चाहिए? बताओ, हम बनाएँगे','Which topic do you need? Tell us and we will cover it'],RB=['Topic request karo','टॉपिक रिक्वेस्ट करो','Request a topic'],
ALL=['Saare guides dekho','सारे गाइड देखो','See all guides'];
var T=[
 ['ISO 9001:2026','🆕','learn/iso-9001-2026.html',['Kya badla: clause-wise changes aur transition','क्या बदला: क्लॉज़-वाइज़ बदलाव और ट्रांज़िशन','What changed: clause-wise changes and transition']],
 ['Sheet Metal Gyan','🏭','tools/sheet-metal.html',['Process, machine aur cost','प्रोसेस, मशीन और कॉस्ट','Process, machine and cost']],
 ['Engineering Master','🎮','engineering-master.html',['Quiz game, factory, certificate','क्विज़ गेम, फ़ैक्टरी, सर्टिफ़िकेट','Quiz game, factory, certificate']],
 ['SAP QM aur PO','🧾','tools/sap-qm.html',['T-code, process, quiz','T-code, प्रोसेस, क्विज़','T-codes, process, quiz']],
 ['GD&T Symbol Game','🎯','tools/gdt-game.html',['14 symbols, 3 game modes','14 सिंबल, 3 गेम मोड','14 symbols, 3 game modes']],
 ['Material Finder','🔎','tools/material-finder.html',['Fe410C, EN8, SS304 ka matlab','Fe410C, EN8, SS304 का मतलब','What Fe410C, EN8, SS304 mean']],
 ['Pipe Bending Calc','🔧','tools/pipe-bending.html',['Pipe cut length, springback, torque','पाइप कट लेंथ, स्प्रिंगबैक, टॉर्क','Pipe cut length, springback, torque']],
 ['Bending Calculator','📐','tools/bending.html',['Cut length, bend allowance, press ton','कट लेंथ, बेंड अलाउंस, प्रेस टन','Cut length, bend allowance, press ton']],
 ['COPQ Format','💰','tools/copq.html',['Cost of Poor Quality: format + calculator','खराब क्वालिटी की लागत: फॉर्मेट + कैलकुलेटर','Cost of Poor Quality: format + calculator']],
 ['FMEA','🛡️','learn/fmea.html',['Risk pehle pakdo: DFMEA, PFMEA, RPN aur AP','रिस्क पहले पकड़ो: DFMEA, PFMEA, RPN और AP','Catch risks early: DFMEA, PFMEA, RPN and AP']],
 ['8D','🧩','learn/8d.html',['Problem solving: D0 se D8 tak','प्रॉब्लम सॉल्विंग: D0 से D8 तक','Problem solving: D0 to D8']],
 ['APQP','🗺️','learn/apqp.html',['Naya product launch: 5 phases aur outputs','नया प्रोडक्ट लॉन्च: 5 फ़ेज़ और आउटपुट','New product launch: 5 phases and outputs']],
 ['PPAP','📦','learn/ppap.html',['Customer approval: 18 elements, 5 levels','कस्टमर अप्रूवल: 18 एलिमेंट, 5 लेवल','Customer approval: 18 elements, 5 levels']],
 ['SPC','📈','learn/spc.html',['Control chart, UCL/LCL aur patterns','कंट्रोल चार्ट, UCL/LCL और पैटर्न','Control charts, UCL/LCL and patterns']],
 ['Cp / Cpk','🎯','learn/cpk.html',['Process capability: formula aur example','प्रोसेस कैपेबिलिटी: फ़ॉर्मूला और उदाहरण','Process capability: formula and example']],
 ['GD&T','📐','learn/gdt.html',['Symbols, datum aur bonus tolerance','सिम्बल, डेटम और बोनस टॉलरेंस','Symbols, datums and bonus tolerance']],
 ['Gauge R&R','⚖️','learn/grr.html',['MSA: %GRR, ndc aur acceptance','MSA: %GRR, ndc और एक्सेप्टेंस','MSA: %GRR, ndc and acceptance']],
 ['Control Plan','📋','learn/control-plan.html',['Process control ka plan: types aur example','प्रोसेस कंट्रोल का प्लान: टाइप और उदाहरण','The process control plan: types and example']],
 ['7 QC Tools','🧰','learn/7-qc-tools.html',['Check sheet se control chart tak','चेक शीट से कंट्रोल चार्ट तक','From check sheet to control chart']],
 ['AQL Sampling','🔍','learn/aql.html',['Inspection ka table aur example','इंस्पेक्शन का टेबल और उदाहरण','The inspection table and an example']],
 ['IATF 16949','🚗','',['Automotive QMS: requirements aur core tools','ऑटोमोटिव QMS: रिक्वायरमेंट और कोर टूल्स','Automotive QMS: requirements and core tools']],
 ['Six Sigma','🔬','',['DMAIC, sigma level aur DPMO','DMAIC, सिग्मा लेवल और DPMO','DMAIC, sigma level and DPMO']],
 ['5 Why','❓','',['Root cause tak 5 baar "kyun" poochho','रूट कॉज़ तक 5 बार "क्यों" पूछो','Ask "why" five times to reach the root cause']],
 ['Lean','♻️','',['Waste hatao, flow badhao','वेस्ट हटाओ, फ़्लो बढ़ाओ','Remove waste, improve flow']],
 ['Kaizen','🌱','',['Chhote roz ke sudhar','छोटे रोज़ के सुधार','Small daily improvements']]
];
function L(){try{return typeof S.l==='number'?S.l:0}catch(e){return 0}}
function css(){if(document.getElementById('cc-css'))return;var s=document.createElement('style');s.id='cc-css';s.textContent=
'.cc-core{background:#fff;border:1px solid #dfe5da;border-radius:20px;padding:16px;margin:0 0 16px;box-shadow:0 8px 24px -16px rgba(12,24,41,.3)}.cc-core h2{margin:0;font:800 21px Baloo 2,Mukta,system-ui,sans-serif;color:#0c1829;line-height:1.15}.cc-core h2:after{content:"";display:block;width:44px;height:3px;border-radius:3px;margin-top:6px;background:linear-gradient(90deg,#f4b500,#2f8a1f)}.cc-core>p{margin:8px 0 12px;color:#5b6779;font-size:14px;line-height:1.45}'+
'.cc-g{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}@media(min-width:700px){.cc-g{grid-template-columns:repeat(4,1fr)}}'+
'.cc-t{display:flex;flex-direction:column;gap:4px;text-align:left;text-decoration:none;color:#0c1829;background:linear-gradient(#fff,#f6f9f4);border:1px solid #dfe5da;border-radius:16px;padding:12px;min-height:122px;cursor:pointer;font-family:inherit;transition:transform .15s,box-shadow .15s}.cc-t:active{transform:scale(.98)}@media(hover:hover){.cc-t:hover{transform:translateY(-2px);box-shadow:0 10px 20px -12px rgba(12,24,41,.4);border-color:#f4b500}}'+
'.cc-t i{font-style:normal;font-size:26px;line-height:1}.cc-t b{font:800 16px Baloo 2,Mukta,system-ui,sans-serif}.cc-t span{font-size:12.5px;color:#5b6779;line-height:1.35}.cc-t u{margin-top:auto;text-decoration:none;font:800 12.5px Mukta,system-ui,sans-serif;color:#2f8a1f}'+
'.cc-rq{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:12px;padding:12px 14px;background:linear-gradient(135deg,#fff7e0,#e6f3e1);border:1px solid #ecd9a0;border-radius:14px;font:700 14px Mukta,system-ui,sans-serif;color:#0c1829}.cc-rq span{flex:1 1 200px}.cc-rq button,.cc-rq a{background:#0c1829;color:#fff;border:0;border-radius:999px;padding:9px 16px;min-height:40px;font:800 13.5px Mukta,system-ui,sans-serif;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}';
document.head.appendChild(s)}
function mount(){var p5=document.getElementById('p5');if(!p5)return;var g=p5.querySelector('#qsGrid');if(!g)return;var l=L(),old=p5.querySelector('.cc-core');if(old&&old.getAttribute('data-l')==l)return;if(old)old.remove();css();
 var c=document.createElement('section');c.className='cc-core no-print';c.setAttribute('data-l',l);
 c.innerHTML='<h2>'+H[l]+'</h2><p>'+SB[l]+'</p><div class="cc-g">'+T.map(function(t,k){var tag=t[2]?'a':'button',at=t[2]?' href="'+t[2]+'"':' type="button" data-k="'+k+'"';return '<'+tag+' class="cc-t"'+at+'><i aria-hidden="true">'+t[1]+'</i><b>'+t[0]+'</b><span>'+t[3][l]+'</span><u>'+(t[2]?G[l]:LB[l])+' &rarr;</u></'+tag+'>'}).join('')+'</div><div class="cc-rq"><span>'+RQ[l]+'</span><a href="learn/">'+ALL[l]+'</a><button type="button" data-rq="1">'+RB[l]+'</button></div>';
 c.addEventListener('click',function(e){var r=e.target.closest('[data-rq]');if(r){var tb=document.querySelector('#tabs button[data-t="8"]');if(tb)tb.click();try{scrollTo(0,0)}catch(x){}return}
  var b=e.target.closest('[data-k]');if(!b||!window.ppiAsk)return;var t=T[+b.getAttribute('data-k')],res=window.ppiAsk.find(t[0]).filter(function(d){return d.t!=='page'});if(res[0])window.ppiAsk.open(res[0])});
 g.insertAdjacentElement('afterend',c)}
var q=0;function tick(){clearTimeout(q);q=setTimeout(mount,90)}
function init(){tick();new MutationObserver(tick).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
