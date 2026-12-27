
var TRX={};
function ppiLoad(src,cb){var x=document.createElement('script');x.src=src;x.onload=cb;x.onerror=function(){};document.head.appendChild(x)}
window.addEventListener('load',function(){setTimeout(function(){ppiLoad('ppi-trx.js?v=1',function(){try{if(S.l!==2)render()}catch(e){}})},400)});
/* ===== Answer pictures + 3-language helpers (added) ===== */
function L3(a,b,c){return [a,b,c][S.l]}
(function(){
var W=320,H=150;
var G='var(--green,#2f8a1f)',A='var(--amber,#b86a00)',B='var(--blue,#0b78b0)',R='var(--red,#cf2f35)',K='var(--ink,#0f1b2d)',M='var(--mute,#54677d)',LN='var(--line,#d3deea)';
function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function t(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||11)+'" font-weight="'+(o.w||600)+'" text-anchor="'+(o.a||'middle')+'" fill="'+(o.c||K)+'" font-family="Mukta,Sora,sans-serif">'+e(s)+'</text>'}
function r(x,y,w,h,f,o){o=o||{};return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(o.r==null?6:o.r)+'" fill="'+f+'" stroke="'+(o.s||'none')+'" stroke-width="'+(o.sw||1.5)+'"'+(o.o?' opacity="'+o.o+'"':'')+'/>'}
function c(x,y,rad,f,o){o=o||{};return '<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+f+'" stroke="'+(o.s||'none')+'" stroke-width="'+(o.sw||1.5)+'"/>'}
function l(x1,y1,x2,y2,col,w,d){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+(w||2)+'"'+(d?' stroke-dasharray="'+d+'"':'')+' stroke-linecap="round"/>'}
function p(d,col,w,f){return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+col+'" stroke-width="'+(w||2)+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function arrow(x1,y1,x2,y2,col){var a=Math.atan2(y2-y1,x2-x1),s=6;return l(x1,y1,x2,y2,col,2)+p('M'+x2+' '+y2+'L'+(x2-s*Math.cos(a-.5))+' '+(y2-s*Math.sin(a-.5))+'M'+x2+' '+y2+'L'+(x2-s*Math.cos(a+.5))+' '+(y2-s*Math.sin(a+.5)),col,2)}
function box(x,y,w,h,s,col,tc){return r(x,y,w,h,col||'#fff',{s:col?'none':LN,sw:1.5})+t(x+w/2,y+h/2+4,s,{c:tc||(col?'#fff':K),s:10.5})}

var D={
fish:{n:['Fishbone (Cause → Effect)','फिशबोन (कारण → असर)','Fishbone (Cause → Effect)'],
 f:function(){var o=l(30,75,250,75,K,3)+arrow(230,75,252,75,K)+r(252,58,60,34,R,{r:8})+t(282,79,L3('Problem','समस्या','Problem'),{c:'#fff',s:11});
 var top=['Man','Machine','Method'],bot=['Material','Measure','Environ.'];
 [0,1,2].forEach(function(i){var x=60+i*70;o+=l(x,22,x+30,75,B,2)+t(x,16,top[i],{c:B,s:10.5})+l(x,128,x+30,75,A,2)+t(x,142,bot[i],{c:A,s:10.5})});return o}},
why:{n:['5 Why (jad tak pahunchna)','5 Why (जड़ तक पहुँचना)','5 Why – dig to the root'],
 f:function(){var o='';for(var i=0;i<5;i++){var x=8+i*61;o+=r(x,50,50,36,i==4?G:'#fff',{s:i==4?'none':B,sw:2})+t(x+25,72,i==4?L3('Root','जड़','Root'):'Why '+(i+1),{c:i==4?'#fff':B,s:11});if(i<4)o+=arrow(x+51,68,x+60,68,K)}
 return o+t(160,28,L3('Problem','समस्या','Problem'),{c:R,s:12})+arrow(160,32,160,46,R)+t(160,112,L3('Fix the root cause, not the symptom','जड़ ठीक करो, लक्षण नहीं','Fix the root cause, not the symptom'),{s:11,c:M})}},
pareto:{n:['Pareto (80/20)','पैरेटो (80/20)','Pareto (80/20)'],
 f:function(){var h=[88,52,30,18,10,6],o=l(30,130,300,130,K,2)+l(30,20,30,130,K,2),cum='M';h.forEach(function(v,i){var x=38+i*40;o+=r(x,130-v,30,v,i<2?R:B,{r:2});});
 var cs=[48,66,78,86,92,100];cs.forEach(function(v,i){cum+=(i?'L':'')+(53+i*40)+' '+(130-v*1.0)});return o+p(cum,A,2.5)+t(160,14,L3('Few causes = most defects','कुछ कारण = ज़्यादातर defects','Few causes = most defects'),{s:11,c:M})}},
ctrl:{n:['Control chart (UCL / CL / LCL)','कंट्रोल चार्ट (UCL / CL / LCL)','Control chart (UCL / CL / LCL)'],
 f:function(){var o=l(20,35,300,35,R,1.5,'5 4')+l(20,75,300,75,G,2)+l(20,115,300,115,R,1.5,'5 4')+t(300,30,'UCL',{a:'end',c:R,s:10})+t(300,90,'CL',{a:'end',c:G,s:10})+t(300,130,'LCL',{a:'end',c:R,s:10});
 var y=[78,70,82,74,68,80,72,60,50,38,28],d='M';y.forEach(function(v,i){d+=(i?'L':'')+(30+i*24)+' '+v});o+=p(d,B,2.5);y.forEach(function(v,i){o+=c(30+i*24,v,i>8?4.5:3,i>8?R:B)});return o+t(240,18,L3('Out of control!','कंट्रोल से बाहर!','Out of control!'),{c:R,s:11})}},
hist:{n:['Normal curve (spread of data)','नॉर्मल कर्व (डेटा का फैलाव)','Normal curve (spread of data)'],
 f:function(){var o=r(10,10,0,0,'none'),hs=[6,14,28,48,64,48,28,14,6];hs.forEach(function(v,i){o+=r(40+i*26,125-v,24,v,i>=2&&i<=6?G:'#9bb',{r:2,o:.85})});
 o+=p('M40 124C90 124 100 40 164 38C228 40 238 124 274 124',B,2.5)+l(40,125,284,125,K,2)+l(164,30,164,125,A,1.5,'4 3')+t(164,20,'μ',{c:A,s:12})+l(92,100,92,125,R,1.5,'3 3')+l(236,100,236,125,R,1.5,'3 3')+t(92,96,'LSL',{c:R,s:9.5})+t(236,96,'USL',{c:R,s:9.5});return o}},
cap:{n:['Process capability (Cp / Cpk)','प्रोसेस कैपेबिलिटी (Cp / Cpk)','Process capability (Cp / Cpk)'],
 f:function(){var o=l(60,20,60,125,R,2)+l(260,20,260,125,R,2)+t(60,15,'LSL',{c:R,s:10})+t(260,15,'USL',{c:R,s:10})+p('M70 124C110 124 125 36 160 36C195 36 210 124 250 124',G,3,'rgba(47,138,31,.18)')+l(60,125,260,125,K,2)+t(160,143,'Cpk = min( (USL−μ)/3σ , (μ−LSL)/3σ )',{s:10.5,c:M});return o}},
scatter:{n:['Scatter diagram (relation of 2 things)','स्कैटर डायग्राम (दो चीज़ों का संबंध)','Scatter diagram (relation of 2 things)'],
 f:function(){var o=l(36,125,300,125,K,2)+l(36,15,36,125,K,2),pts=[[60,110],[80,98],[96,104],[120,82],[140,76],[160,70],[182,52],[200,56],[226,38],[248,30],[110,95],[170,62]];pts.forEach(function(q){o+=c(q[0],q[1],4,B)});return o+l(52,114,262,26,R,2.5,'6 4')+t(300,142,'X →',{a:'end',c:M,s:10})+t(40,12,'Y ↑',{a:'start',c:M,s:10})}},
pdca:{n:['PDCA cycle','PDCA साइकिल','PDCA cycle'],
 f:function(){var q=[['P',L3('Plan','प्लान','Plan'),B,10,20],['D',L3('Do','करो','Do'),G,170,20],['C',L3('Check','जाँचो','Check'),A,170,85],['A',L3('Act','सुधारो','Act'),R,10,85]],o='';q.forEach(function(v){o+=r(v[3],v[4],140,52,v[2],{r:10})+t(v[3]+70,v[4]+25,v[0],{c:'#fff',s:20,w:800})+t(v[3]+70,v[4]+42,v[1],{c:'#fff',s:11})});
 return o+arrow(150,46,168,46,K)+arrow(240,74,240,84,K)+arrow(170,111,152,111,K)+arrow(80,84,80,74,K)}},
fmea:{n:['FMEA: RPN = S × O × D','FMEA: RPN = S × O × D','FMEA: RPN = S × O × D'],
 f:function(){var o='',v=[['S',L3('Severity','गंभीरता','Severity'),R],['O',L3('Occurrence','होने की संभावना','Occurrence'),A],['D',L3('Detection','पकड़ना','Detection'),B]];v.forEach(function(a,i){var x=10+i*84;o+=r(x,28,70,60,a[2],{r:10})+t(x+35,58,a[0],{c:'#fff',s:24,w:800})+t(x+35,78,a[1],{c:'#fff',s:9});if(i<2)o+=t(x+77,64,'×',{s:20,c:K})});
 o+=t(272,64,'=',{s:22,c:K})+r(256,28,56,60,'#fff',{s:K,sw:2,r:10})+t(284,55,'RPN',{s:13,w:800})+t(284,75,L3('High = act','ज़्यादा = एक्शन','High = act'),{s:9,c:R});return o+t(160,120,L3('Higher RPN → fix first','RPN ज़्यादा → पहले ठीक करो','Higher RPN → fix first'),{s:11.5,c:M})}},
five_s:{n:['5S workplace','5S वर्कप्लेस','5S workplace'],
 f:function(){var s=['Sort','Set','Shine','Std.','Sustain'],col=[R,A,B,G,'#7a5a43'],o='';s.forEach(function(v,i){var x=8+i*61;o+=r(x,30,54,60,col[i],{r:10})+t(x+27,56,String(i+1)+'S',{c:'#fff',s:20,w:800})+t(x+27,78,v,{c:'#fff',s:10.5})});return o+t(160,120,L3('Clean, organised, disciplined workplace','साफ, व्यवस्थित, अनुशासित वर्कप्लेस','Clean, organised, disciplined workplace'),{s:11,c:M})}},
poka:{n:['Poka-Yoke (mistake-proofing)','पोका-योके (गलती-रोधक)','Poka-Yoke (mistake-proofing)'],
 f:function(){return r(40,50,90,56,'#fff',{s:K,sw:2.5,r:4})+r(150,50,90,56,'#fff',{s:K,sw:2.5,r:4})+r(80,40,22,22,A,{r:2})+t(85,128,L3('Wrong way ✖','गलत तरीका ✖','Wrong way ✖'),{c:R,s:10.5})+p('M255 100L270 75L285 100Z',R,2,'none')+'<path d="M150 50L150 38L175 38L175 50" fill="none" stroke="'+G+'" stroke-width="3"/>'+t(195,128,L3('Only right way fits ✔','सिर्फ सही तरीका फिट ✔','Only right way fits ✔'),{c:G,s:10.5})+r(10,10,0,0,'none')}},
capa:{n:['CAPA / 8D (Fix + Prevent)','CAPA / 8D (ठीक + रोकथाम)','CAPA / 8D (Fix + Prevent)'],
 f:function(){var s=[[L3('Problem','समस्या','Problem'),R],[L3('Contain','रोको','Contain'),A],[L3('Root cause','जड़','Root cause'),B],[L3('Correct','सुधार','Correct'),G],[L3('Prevent','रोकथाम','Prevent'),'#2f46b5']],o='';s.forEach(function(v,i){var x=6+i*62;o+=r(x,50,56,40,v[1],{r:8})+t(x+28,74,v[0],{c:'#fff',s:9.5});if(i<4)o+=arrow(x+57,70,x+62,70,K)});return o+t(160,118,L3('Fix it now AND stop it coming back','अभी ठीक करो और दोबारा न हो','Fix it now AND stop it coming back'),{s:11,c:M})}},
insp:{n:['Inspection: OK / NOT OK','इंस्पेक्शन: OK / NOT OK','Inspection: OK / NOT OK'],
 f:function(){var o=r(20,50,60,40,'#fff',{s:K,sw:2})+t(50,75,L3('Part','पार्ट','Part'),{s:11})+arrow(82,70,118,70,K)+c(150,70,28,'none',{s:B,sw:3})+l(170,90,190,112,B,4)+t(150,74,'🔍',{s:20})+arrow(190,60,236,38,G)+arrow(190,80,236,104,R)+r(238,22,70,30,G,{r:8})+t(273,42,'OK ✔',{c:'#fff',s:12})+r(238,90,70,30,R,{r:8})+t(273,110,'NOT OK ✖',{c:'#fff',s:11});return o}},
meas:{n:['Measurement / Instrument','मेज़रमेंट / इंस्ट्रूमेंट','Measurement / Instrument'],
 f:function(){var o=r(20,60,280,34,'#fff',{s:K,sw:2,r:3}),i;for(i=0;i<=28;i++){o+=l(30+i*9.4,60,30+i*9.4,i%5?72:82,K,1.4)}for(i=0;i<=5;i++)o+=t(30+i*47,108,String(i*10),{s:9,c:M});o+=r(120,40,70,30,'rgba(11,120,176,.25)',{s:B,sw:2,r:3})+l(155,28,155,60,R,2);return o+t(160,134,L3('Reading = main scale + vernier × least count','रीडिंग = मेन स्केल + वर्नियर × लीस्ट काउंट','Reading = main scale + vernier × least count'),{s:10,c:M})}},
gdt:{n:['GD&T feature control frame','GD&T फीचर कंट्रोल फ्रेम','GD&T feature control frame'],
 f:function(){var o=r(20,30,280,44,'#fff',{s:K,sw:2.5,r:2})+l(70,30,70,74,K,2.5)+l(190,30,190,74,K,2.5)+l(240,30,240,74,K,2.5)+c(45,52,13,'none',{s:K,sw:2})+l(37,52,53,52,K,1.5)+l(45,44,45,60,K,1.5)+t(130,58,'⌀ 0.05 M',{s:14})+t(215,58,'A',{s:15})+t(270,58,'B',{s:15});
 return o+t(45,95,L3('Symbol','सिंबल','Symbol'),{s:10,c:M})+t(130,95,L3('Tolerance','टॉलरेंस','Tolerance'),{s:10,c:M})+t(228,95,L3('Datums','डेटम','Datums'),{s:10,c:M})+t(160,128,L3('Tells HOW MUCH a feature may vary and from WHERE','फीचर कितना और कहाँ से बदल सकता है','Tells HOW MUCH a feature may vary and from WHERE'),{s:10.5,c:M})}},
audit:{n:['Audit / QMS checklist','ऑडिट / QMS चेकलिस्ट','Audit / QMS checklist'],
 f:function(){var o=r(100,10,120,130,'#fff',{s:K,sw:2,r:8});[0,1,2,3].forEach(function(i){var y=28+i*28;o+=r(114,y,14,14,'#fff',{s:K,sw:1.8,r:2})+(i<3?p('M116 '+(y+7)+'L121 '+(y+12)+'L127 '+(y+2),G,3):p('M117 '+(y+3)+'L125 '+(y+11)+'M125 '+(y+3)+'L117 '+(y+11),R,3))+l(138,y+7,206,y+7,LN,4)});return o}},
supplier:{n:['Supplier → Plant → Customer','सप्लायर → प्लांट → कस्टमर','Supplier → Plant → Customer'],
 f:function(){var s=[[L3('Supplier','सप्लायर','Supplier'),A],[L3('Incoming','इनकमिंग','Incoming'),B],[L3('Process','प्रोसेस','Process'),G],[L3('Customer','कस्टमर','Customer'),R]],o='';s.forEach(function(v,i){var x=6+i*78;o+=r(x,46,66,44,v[1],{r:10})+t(x+33,72,v[0],{c:'#fff',s:11});if(i<3)o+=arrow(x+67,68,x+78,68,K)});return o+p('M285 96C285 135 40 135 40 98',M,2,'none').replace('/>',' stroke-dasharray="5 4"/>')+t(160,146,L3('Feedback loop','फीडबैक लूप','Feedback loop'),{s:10.5,c:M})}},
lean:{n:['Lean: remove waste, keep flow','लीन: वेस्ट हटाओ, फ्लो बढ़ाओ','Lean: remove waste, keep flow'],
 f:function(){var o='',w=['Wait','Move','Over-prod.','Defect'];w.forEach(function(v,i){o+=r(14+i*76,20,66,28,R,{r:6,o:.85})+t(47+i*76,38,v,{c:'#fff',s:10})});o+=arrow(160,52,160,72,K)+r(40,76,240,34,G,{r:10})+t(160,98,L3('Value-adding flow','वैल्यू देने वाला फ्लो','Value-adding flow'),{c:'#fff',s:12});return o+t(160,134,'OEE = A × P × Q',{s:11,c:M})}},
proc:{n:['Process: Input → Process → Output','प्रोसेस: Input → Process → Output','Process: Input → Process → Output'],
 f:function(){var o=box(10,50,70,44,L3('Input','इनपुट','Input'),0,B)||'';o=r(10,50,70,44,B,{r:10})+t(45,76,L3('Input','इनपुट','Input'),{c:'#fff',s:12})+arrow(82,72,118,72,K)+r(120,40,80,64,G,{r:10})+t(160,76,L3('Process','प्रोसेस','Process'),{c:'#fff',s:12})+arrow(202,72,238,72,K)+r(240,50,70,44,A,{r:10})+t(275,76,L3('Output','आउटपुट','Output'),{c:'#fff',s:12})+p('M275 98C275 128 160 128 160 108',M,2,'none')+t(160,142,L3('Check & improve','चेक करो और सुधारो','Check & improve'),{s:10,c:M});return o}},
gen:{n:['Key idea','मुख्य बात','Key idea'],
 f:function(k){var o=c(160,52,34,'rgba(11,120,176,.12)',{s:B,sw:2.5})+t(160,62,'💡',{s:30})+arrow(124,76,70,106,B)+arrow(160,88,160,108,G)+arrow(196,76,250,106,A);var w=k||['Know','Apply','Check'];[0,1,2].forEach(function(i){var x=[40,160,280][i];o+=r(x-38,108,76,28,[B,G,A][i],{r:8})+t(x,127,String(w[i]||'').slice(0,12),{c:'#fff',s:10.5})});return o}}
};
var MAP=[
[/fishbone|ishikawa|cause[- ]and[- ]effect|cause and effect/i,'fish'],
[/5 ?why|why[- ]why|root cause/i,'why'],
[/pareto|80\/20|vital few/i,'pareto'],
[/cpk|\bcp\b|\bppk\b|capab/i,'cap'],
[/control chart|\bspc\b|x-?bar|special cause|common cause|\bucl\b|\blcl\b|statistical process/i,'ctrl'],
[/histogram|normal distribution|bell curve|standard deviation|sigma|distribution/i,'hist'],
[/scatter|correlation|regression/i,'scatter'],
[/pdca|pdsa|kaizen|continual|continuous improvement|dmaic|improvement cycle/i,'pdca'],
[/fmea|\brpn\b|severity|occurrence|failure mode/i,'fmea'],
[/\b5s\b|seiri|housekeeping|sort,? set/i,'five_s'],
[/poka|mistake[- ]?proof|error[- ]?proof|fool[- ]?proof/i,'poka'],
[/\bcapa\b|corrective|preventive|\b8d\b|containment/i,'capa'],
[/gd&t|gd ?& ?t|datum|flatness|runout|position tolerance|profile of|feature control|perpendicularity|parallelism|cylindricity|straightness|circularity|concentricity|\bmmc\b|\blmc\b/i,'gdt'],
[/msa|gauge r|calibrat|vernier|micrometer|caliper|least count|instrument|repeatab|reproducib|resolution|gauge|measure/i,'meas'],
[/inspect|sampling|\baql\b|acceptance|reject|defect|\blot\b|nonconform|non-conform|rework|scrap/i,'insp'],
[/audit|iso ?9001|iatf|\bqms\b|clause|certif|document|procedure|standard|management review/i,'audit'],
[/supplier|vendor|ppap|apqp|incoming|customer|complaint|warranty/i,'supplier'],
[/lean|waste|muda|\boee\b|takt|value stream|\bjit\b|kanban|\btpm\b|downtime/i,'lean'],
[/process|flow|control plan|\bsop\b|work instruction|routing/i,'proc']
];
function pick(txt){for(var i=0;i<MAP.length;i++)if(MAP[i][0].test(txt))return MAP[i][1];return 'gen'}
function kw(txt){var w=(String(txt).match(/[A-Za-z][A-Za-z&\-]{3,}/g)||[]).filter(function(x){return !/^(what|which|that|this|with|from|when|where|should|would|does|have|their|there|about|into|only|best|most|first|after|before|each|used)$/i.test(x)});var u=[];w.forEach(function(x){if(u.indexOf(x)<0)u.push(x)});return u.slice(0,3)}
window.AIMG=function(txt,lang){
 txt=String(txt||'');var k=pick(txt),d=D[k],lg=(lang==null?S.l:lang);
 var svg='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+e(d.n[lg])+'" style="width:100%;max-width:420px;height:auto;display:block;margin:0 auto">'+d.f(kw(txt))+'</svg>';
 return '<figure class="aimg" style="margin:10px 0 4px;padding:8px 10px 6px;background:#f6fafd;border:1px dashed #d3deea;border-radius:10px;text-align:center">'+svg+'<figcaption style="font-size:13px;color:#54677d;font-weight:600">🖼 '+e(d.n[lg])+'</figcaption></figure>'};
window.AIMG_KEYS=function(){return Object.keys(D)};
})();

function MQL(q,si,qi){var x=TRX.mcq&&TRX.mcq[si*30+qi];if(!x||S.l===2)return q;var y=x[S.l===0?'hg':'hi'];if(!y)return q;return{q:y.q,o:y.o,e:y.e,a:q.a,l:q.l,t:q.q+' '+q.e}}
function IQL(t){var x=TRX.isq&&TRX.isq[t.i];if(!x||S.l===2)return t.q;var y=x[S.l===0?'hg':'hi'];return y?y.q:t.q}

var TLK=['','','','definition','uses','steps','advantages','limitations','interview_q','interview_a'];
function TLX(t,k){if(S.l===2)return t[k];var i=TL.indexOf(t),x=TRX.tl&&TRX.tl[i];var y=x&&x[S.l===0?'hg':'hi'];return y&&y[TLK[k]]?y[TLK[k]]:t[k]}

