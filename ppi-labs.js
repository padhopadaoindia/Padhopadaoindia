/* Padhopadao India: interactive Quality Labs on the home page (Cpk, GD&T bonus tolerance, SPC control chart). */
(function(){
var tab='cpk',PA=[42,27,15,9,5,2],FM={s:8,o:5,d:6},P={mu:15.8,sg:1.2},B={size:10.1,off:0.08},C={seed:7,mode:'ok'},done={};
var T={
 h:['Interactive Quality Labs','इंटरैक्टिव क्वालिटी लैब्स','Interactive Quality Labs'],
 sub:['Slider chalao aur result live badalte dekho. Yahi sabse tez tareeka hai samajhne ka.','स्लाइडर चलाओ और रिज़ल्ट लाइव बदलते देखो। यही समझने का सबसे तेज़ तरीका है।','Move the sliders and watch the result change live. The fastest way to understand it.'],
 tcpk:['Cp / Cpk','Cp / Cpk','Cp / Cpk'],tb:['Bonus Tol. (MMC)','बोनस टॉल. (MMC)','Bonus Tol. (MMC)'],tspc:['SPC Chart','SPC चार्ट','SPC Chart'],
 mean:['Process mean (average)','प्रोसेस मीन (औसत)','Process mean (average)'],sigma:['Spread (sigma)','स्प्रेड (सिग्मा)','Spread (sigma)'],
 p1:['Centered','सेंटर में','Centered'],p2:['Shifted','खिसका हुआ','Shifted'],p3:['Zyada spread','ज़्यादा स्प्रेड','Wide spread'],
 spec:['Spec: LSL 10 · USL 20','स्पेक: LSL 10 · USL 20','Spec: LSL 10 · USL 20'],
 ppm:['Spec ke bahar (PPM)','स्पेक के बाहर (PPM)','Out of spec (PPM)'],
 v1:['Excellent','एक्सीलेंट','Excellent'],v2:['Capable','कैपेबल','Capable'],v3:['Marginal','मार्जिनल','Marginal'],v4:['Not capable','नॉट कैपेबल','Not capable'],
 cpx:['Cp sirf spread dekhta hai. Cpk spread ke saath centring bhi dekhta hai, isliye Cpk hamesha Cp se chhota ya barabar hota hai. Mean ko beech me laao to Cpk = Cp.','Cp सिर्फ़ स्प्रेड देखता है। Cpk स्प्रेड के साथ सेंटरिंग भी देखता है, इसलिए Cpk हमेशा Cp से छोटा या बराबर होता है। मीन को बीच में लाओ तो Cpk = Cp।','Cp looks only at spread. Cpk also looks at centring, so Cpk is always less than or equal to Cp. Bring the mean to the middle and Cpk = Cp.'],
 hole:['Hole size (Ø mm)','होल साइज़ (Ø mm)','Hole size (Ø mm)'],offs:['Hole centre ka khisakna (mm)','होल सेंटर का खिसकना (mm)','Hole centre shift (mm)'],
 mmc:['MMC = Ø10.00 (sabse zyada material) · LMC = Ø10.20','MMC = Ø10.00 (सबसे ज़्यादा मटेरियल) · LMC = Ø10.20','MMC = Ø10.00 (most material) · LMC = Ø10.20'],
 bonus:['Bonus tolerance','बोनस टॉलरेंस','Bonus tolerance'],zone:['Allowed zone Ø','अलाउड ज़ोन Ø','Allowed zone Ø'],err:['Actual position error Ø','एक्चुअल पोज़ीशन एरर Ø','Actual position error Ø'],
 pass:['PASS: part accept','PASS: पार्ट एक्सेप्ट','PASS: accept part'],fail:['FAIL: part reject','FAIL: पार्ट रिजेक्ट','FAIL: reject part'],
 bx:['Hole jitna bada (MMC se door), utna bonus milta hai. Formula: Zone = 0.2 + (actual size − MMC size). Isi liye functional gauge me bada hole zyada loose position allow karta hai.','होल जितना बड़ा (MMC से दूर), उतना बोनस मिलता है। फ़ॉर्मूला: ज़ोन = 0.2 + (एक्चुअल साइज़ − MMC साइज़)। इसीलिए बड़े होल में पोज़ीशन ज़्यादा ढीली मिलती है।','The larger the hole (away from MMC), the more bonus you get. Formula: Zone = 0.2 + (actual size − MMC size). That is why a bigger hole allows looser position.'],
 s1:['Sab theek','सब ठीक','All normal'],s2:['Shift daalo','शिफ्ट डालो','Add shift'],s3:['Trend daalo','ट्रेंड डालो','Add trend'],s4:['Naya sample','नया सैंपल','New sample'],
 ok:['Koi rule violate nahi: process stable (in control) lagta hai.','कोई रूल वायलेट नहीं: प्रोसेस स्टेबल (इन कंट्रोल) लगता है।','No rule violated: the process looks stable (in control).'],
 r1:['Rule 1: ek point 3-sigma limit ke bahar','रूल 1: एक पॉइंट 3-सिग्मा लिमिट के बाहर','Rule 1: a point beyond the 3-sigma limit'],
 r2:['Rule 2: 3 me se 2 point 2-sigma ke bahar (ek hi side)','रूल 2: 3 में से 2 पॉइंट 2-सिग्मा के बाहर (एक ही तरफ़)','Rule 2: 2 of 3 points beyond 2-sigma (same side)'],
 r3:['Rule 3: lagatar 8 point center line ke ek hi side','रूल 3: लगातार 8 पॉइंट सेंटर लाइन के एक ही तरफ़','Rule 3: 8 points in a row on one side of the centre line'],
 r4:['Rule 4: lagatar 6 point upar ya neeche badhte (trend)','रूल 4: लगातार 6 पॉइंट ऊपर या नीचे बढ़ते (ट्रेंड)','Rule 4: 6 points in a row steadily rising or falling (trend)'],
 sx:['Control limits process ki apni awaaz hain. Point limit ke andar ho tab bhi shift ya trend ho sakta hai, isliye rules dekhte hain, sirf limit nahi.','कंट्रोल लिमिट्स प्रोसेस की अपनी आवाज़ हैं। पॉइंट लिमिट के अंदर हो तब भी शिफ्ट या ट्रेंड हो सकता है, इसलिए रूल्स देखते हैं, सिर्फ़ लिमिट नहीं।','Control limits are the process\'s own voice. Points can be inside the limits and still show a shift or trend, so we check rules, not just limits.'],
 cl:['Center','सेंटर','Centre'], tpa:['Pareto','पैरेटो','Pareto'],tfm:['FMEA RPN','FMEA RPN','FMEA RPN'],
 pan:['Scratch','Dent','Burr','Crack','Paint','Other'],
 pav:['Vital few (80% problem yahin se)','वाइटल फ्यू (80% प्रॉब्लम यहीं से)','Vital few (80% of the problem)'],
 pax:['Defect count slider se badlo. Bars khud sort hote hain aur laal line cumulative % dikhati hai. Pehle sabse lambe 1-2 bars par kaam karo: wahi sabse zyada fayda dete hain.','डिफ़ेक्ट काउंट स्लाइडर से बदलो। बार्स खुद सॉर्ट होते हैं और लाल लाइन कमुलेटिव % दिखाती है। पहले सबसे लंबे 1-2 बार पर काम करो: वही सबसे ज़्यादा फ़ायदा देते हैं।','Change counts with the sliders. Bars sort themselves and the red line shows cumulative %. Fix the tallest 1-2 bars first: they give the biggest payoff.'],
 total:['Total','टोटल','Total'],
 sev:['Severity S (asar kitna gambhir)','सेवेरिटी S (असर कितना गंभीर)','Severity S (how serious)'],occ:['Occurrence O (kitni baar hota hai)','ऑकरेंस O (कितनी बार होता है)','Occurrence O (how often)'],det:['Detection D (pakadna kitna mushkil)','डिटेक्शन D (पकड़ना कितना मुश्किल)','Detection D (how hard to catch)'],
 rh:['HIGH: turant action lo','HIGH: तुरंत एक्शन लो','HIGH: act now'],rm:['MEDIUM: action plan banao','MEDIUM: एक्शन प्लान बनाओ','MEDIUM: plan an action'],rl:['LOW: monitor karo','LOW: मॉनिटर करो','LOW: monitor'],
 fx:['RPN = S × O × D (max 1000). Dhyan rakho: S 9 ya 10 ho (safety) to RPN chhota ho tab bhi pehle action lo. Action ke baad O ya D kam karke RPN dobara nikalo.','RPN = S × O × D (अधिकतम 1000)। ध्यान रखो: S 9 या 10 हो (सेफ़्टी) तो RPN छोटा हो तब भी पहले एक्शन लो। एक्शन के बाद O या D घटाकर RPN दोबारा निकालो।','RPN = S × O × D (max 1000). Note: if S is 9 or 10 (safety), act first even when RPN is small. After the action, lower O or D and recalculate.'],
 f1:['Brake line leak','ब्रेक लाइन लीक','Brake line leak'],f2:['Paint peel','पेंट छिलना','Paint peel'],f3:['Label misprint','लेबल मिसप्रिंट','Label misprint'],
 sh:['WhatsApp par share karo','WhatsApp पर शेयर करो','Share on WhatsApp'],
 shm:['Maine Padhopadao India ke Quality Labs try kiye (Cpk, GD&T, SPC, Pareto, FMEA). Free me seekho:','मैंने Padhopadao India के Quality Labs ट्राई किए (Cpk, GD&T, SPC, Pareto, FMEA)। फ्री में सीखो:','I tried the Padhopadao India Quality Labs (Cpk, GD&T, SPC, Pareto, FMEA). Learn free:']
};
function L(){try{return(window.S&&typeof S.l==='number')?S.l:0}catch(e){return 0}}
function t(k){var a=T[k];return a[L()]||a[0]}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function xp(lab){if(done[lab])return;done[lab]=1;var k='ppiLabXP',o={};try{o=JSON.parse(localStorage.getItem(k)||'{}')}catch(e){}if(o.d!==today())o={d:today()};if(o[lab])return;o[lab]=1;try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}if(window.ppiAddXP)window.ppiAddXP(3)}
function erf(x){var s=x<0?-1:1;x=Math.abs(x);var a=1/(1+0.3275911*x),y=1-(((((1.061405429*a-1.453152027)*a)+1.421413741)*a-0.284496736)*a+0.254829592)*a*Math.exp(-x*x);return s*y}
function Phi(z){return 0.5*(1+erf(z/Math.SQRT2))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function f(n,d){return Number(n).toFixed(d)}

/* ---- Lab 1: Cp / Cpk ---- */
function cpkHtml(){var LSL=10,USL=20,mu=P.mu,sg=P.sg,cp=(USL-LSL)/(6*sg),cpk=Math.min(USL-mu,mu-LSL)/(3*sg),ppm=(Phi((LSL-mu)/sg)+1-Phi((USL-mu)/sg))*1e6;
 var verdict=cpk>=1.67?['v1','g']:cpk>=1.33?['v2','g']:cpk>=1?['v3','y']:['v4','r'];
 var W=300,H=150,x0=10,x1=290,lo=4,hi=26,X=function(v){return x0+(v-lo)/(hi-lo)*(x1-x0)},pk=1/(sg*Math.sqrt(2*Math.PI)),Y=function(v){return 130-Math.min(v/Math.max(pk,0.18),1)*105};
 var pts=[],tl=[],tr=[],n=120;for(var i=0;i<=n;i++){var v=lo+(hi-lo)*i/n,d=Math.exp(-0.5*Math.pow((v-mu)/sg,2))/(sg*Math.sqrt(2*Math.PI));pts.push([X(v),Y(d)])}
 var path='M'+pts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' L');
 function area(a,b){var s=[],m=40,j;for(j=0;j<=m;j++){var v=a+(b-a)*j/m,d=Math.exp(-0.5*Math.pow((v-mu)/sg,2))/(sg*Math.sqrt(2*Math.PI));s.push(X(v).toFixed(1)+' '+Y(d).toFixed(1))}return 'M'+X(a)+' 130 L'+s.join(' L')+' L'+X(b)+' 130 Z'}
 var svg='<svg viewBox="0 0 '+W+' '+H+'" class="lb-svg" role="img" aria-label="Process distribution"><rect x="0" y="0" width="'+W+'" height="'+H+'" rx="10" fill="#fff"/>'+
  '<path d="'+area(lo,LSL)+'" fill="#cf2f35" opacity=".55"/><path d="'+area(USL,hi)+'" fill="#cf2f35" opacity=".55"/><path d="'+area(Math.max(LSL,lo),Math.min(USL,hi))+'" fill="#2f8a1f" opacity=".18"/>'+
  '<path d="'+path+'" fill="none" stroke="#0f1b2d" stroke-width="2"/><line x1="'+x0+'" x2="'+x1+'" y1="130" y2="130" stroke="#5b6779"/>'+
  '<line x1="'+X(LSL)+'" x2="'+X(LSL)+'" y1="14" y2="130" stroke="#cf2f35" stroke-width="2"/><line x1="'+X(USL)+'" x2="'+X(USL)+'" y1="14" y2="130" stroke="#cf2f35" stroke-width="2"/>'+
  '<line x1="'+X(mu)+'" x2="'+X(mu)+'" y1="22" y2="130" stroke="#2f8a1f" stroke-width="2" stroke-dasharray="5 3"/>'+
  '<text x="'+X(LSL)+'" y="10" font-size="10" font-weight="700" text-anchor="middle" fill="#cf2f35">LSL 10</text><text x="'+X(USL)+'" y="10" font-size="10" font-weight="700" text-anchor="middle" fill="#cf2f35">USL 20</text>'+
  '<text x="'+X(mu)+'" y="146" font-size="10" font-weight="700" text-anchor="middle" fill="#2f8a1f">μ '+f(mu,1)+'</text></svg>';
 return '<div class="lb-sl"><label for="lbMu">'+t('mean')+': <b id="lbMuV">'+f(mu,1)+'</b></label><input id="lbMu" type="range" min="10" max="20" step="0.1" value="'+mu+'"></div>'+
  '<div class="lb-sl"><label for="lbSg">'+t('sigma')+': <b id="lbSgV">'+f(sg,2)+'</b></label><input id="lbSg" type="range" min="0.3" max="3" step="0.05" value="'+sg+'"></div>'+
  '<div class="lb-pre"><button type="button" data-pre="1">'+t('p1')+'</button><button type="button" data-pre="2">'+t('p2')+'</button><button type="button" data-pre="3">'+t('p3')+'</button></div>'+svg+
  '<div class="lb-st"><div><b>'+f(cp,2)+'</b><span>Cp</span></div><div><b>'+f(cpk,2)+'</b><span>Cpk</span></div><div><b>'+(ppm<1?'<1':Math.round(ppm).toLocaleString('en-IN'))+'</b><span>'+t('ppm')+'</span></div></div>'+
  '<div class="lb-vd '+verdict[1]+'">'+t(verdict[0])+' · Cpk '+f(cpk,2)+'</div><p class="lb-note">'+t('spec')+'. '+t('cpx')+'</p>'}

/* ---- Lab 2: MMC bonus tolerance ---- */
function bonusHtml(){var size=B.size,bonus=Math.max(0,size-10),zone=0.2+bonus,err=B.off*2,ok=err<=zone+1e-9,sc=300;
 var cx=150,cy=110,rz=zone/2*sc,ra=Math.min(rz*1.6,100);
 var ang=Math.PI/5,px=cx+Math.cos(ang)*B.off*sc,py=cy-Math.sin(ang)*B.off*sc;
 var svg='<svg viewBox="0 0 300 220" class="lb-svg" role="img" aria-label="Position tolerance zone"><rect width="300" height="220" rx="10" fill="#fff"/>'+
  '<circle cx="'+cx+'" cy="'+cy+'" r="'+(0.1*sc)+'" fill="none" stroke="#b86a00" stroke-width="1.5" stroke-dasharray="4 3"/>'+
  '<circle cx="'+cx+'" cy="'+cy+'" r="'+rz+'" fill="'+(ok?'rgba(47,138,31,.12)':'rgba(207,47,53,.08)')+'" stroke="#2f8a1f" stroke-width="2" style="transition:r .25s"/>'+
  '<line x1="'+(cx-110)+'" x2="'+(cx+110)+'" y1="'+cy+'" y2="'+cy+'" stroke="#5b6779" stroke-dasharray="6 2 1 2"/><line y1="'+(cy-100)+'" y2="'+(cy+100)+'" x1="'+cx+'" x2="'+cx+'" stroke="#5b6779" stroke-dasharray="6 2 1 2"/>'+
  '<line x1="'+cx+'" y1="'+cy+'" x2="'+px+'" y2="'+py+'" stroke="#0b78b0" stroke-width="1.5"/><circle cx="'+px+'" cy="'+py+'" r="5" fill="'+(ok?'#2f8a1f':'#cf2f35')+'" stroke="#0f1b2d" stroke-width="1.5"/>'+
  '<text x="150" y="18" font-size="11" font-weight="700" text-anchor="middle" fill="#0f1b2d">Hole axis (dot) vs tolerance zone</text><text x="12" y="212" font-size="10" fill="#b86a00">- - Ø0.2 (without bonus)</text><text x="288" y="212" font-size="10" text-anchor="end" fill="#2f8a1f">— Ø'+f(zone,2)+' allowed</text></svg>';
 return '<div class="lb-fcf" aria-label="Feature control frame"><span>⌖</span><span>Ø0.2 Ⓜ</span><span>A</span><span>B</span></div>'+
  '<div class="lb-sl"><label for="lbSz">'+t('hole')+': <b id="lbSzV">'+f(size,2)+'</b></label><input id="lbSz" type="range" min="10" max="10.2" step="0.01" value="'+size+'"></div>'+
  '<div class="lb-sl"><label for="lbOf">'+t('offs')+': <b id="lbOfV">'+f(B.off,3)+'</b></label><input id="lbOf" type="range" min="0" max="0.2" step="0.005" value="'+B.off+'"></div>'+svg+
  '<div class="lb-st"><div><b>+'+f(bonus,2)+'</b><span>'+t('bonus')+'</span></div><div><b>'+f(zone,2)+'</b><span>'+t('zone')+'</span></div><div><b>'+f(err,2)+'</b><span>'+t('err')+'</span></div></div>'+
  '<div class="lb-vd '+(ok?'g':'r')+'">'+t(ok?'pass':'fail')+'</div><p class="lb-note">'+t('mmc')+'. '+t('bx')+'</p>'}

/* ---- Lab 3: SPC chart ---- */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function data(){var r=rng(C.seed),a=[],i,mu=50,sg=2;function nr(){var u=r()||1e-9,v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
 for(i=0;i<30;i++){var m=mu;if(C.mode==='shift'&&i>=16)m=mu+1.6*sg;if(C.mode==='trend'&&i>=14)m=mu+(i-13)*0.45*sg*0.6;a.push(m+nr()*sg*((C.mode==='trend'&&i>=14)?0.25:0.85))}return a}
function rules(a){var mu=50,sg=2,bad={},hits={},i;
 for(i=0;i<a.length;i++){if(Math.abs(a[i]-mu)>3*sg){bad[i]=1;hits.r1=1}}
 for(i=2;i<a.length;i++){var w=[a[i-2],a[i-1],a[i]],up=w.filter(function(v){return v>mu+2*sg}).length,dn=w.filter(function(v){return v<mu-2*sg}).length;if(up>=2||dn>=2){w.forEach(function(v,k){if(v>mu+2*sg||v<mu-2*sg)bad[i-2+k]=1});hits.r2=1}}
 for(i=7;i<a.length;i++){var s=a.slice(i-7,i+1);if(s.every(function(v){return v>mu})||s.every(function(v){return v<mu})){for(var k=i-7;k<=i;k++)bad[k]=1;hits.r3=1}}
 for(i=5;i<a.length;i++){var s2=a.slice(i-5,i+1),up2=true,dn2=true;for(var k2=1;k2<6;k2++){if(!(s2[k2]>s2[k2-1]))up2=false;if(!(s2[k2]<s2[k2-1]))dn2=false}if(up2||dn2){for(var k3=i-5;k3<=i;k3++)bad[k3]=1;hits.r4=1}}
 return {bad:bad,hits:hits}}
function spcHtml(){var a=data(),R=rules(a),W=300,H=170,x0=24,x1=292,X=function(i){return x0+i/(a.length-1)*(x1-x0)},Y=function(v){return 160-(v-40)/(60-40)*150};
 var g='',z=[[3,'#cf2f35',2],[2,'#b86a00',1],[1,'#9bb3c8',1],[0,'#2f8a1f',1.6],[-1,'#9bb3c8',1],[-2,'#b86a00',1],[-3,'#cf2f35',2]];
 z.forEach(function(q){var y=Y(50+q[0]*2);g+='<line x1="'+x0+'" x2="'+x1+'" y1="'+y+'" y2="'+y+'" stroke="'+q[1]+'" stroke-width="'+q[2]+'"'+(q[0]===0?'':' stroke-dasharray="'+(Math.abs(q[0])===3?'0':'4 3')+'"')+'/>'});
 g+='<text x="'+(x0-3)+'" y="'+(Y(56)+3)+'" font-size="8" text-anchor="end" fill="#cf2f35">UCL</text><text x="'+(x0-3)+'" y="'+(Y(44)+3)+'" font-size="8" text-anchor="end" fill="#cf2f35">LCL</text><text x="'+(x0-3)+'" y="'+(Y(50)+3)+'" font-size="8" text-anchor="end" fill="#2f8a1f">CL</text>';
 g+='<polyline fill="none" stroke="#0b78b0" stroke-width="1.6" points="'+a.map(function(v,i){return X(i).toFixed(1)+','+Y(Math.max(40,Math.min(60,v))).toFixed(1)}).join(' ')+'"/>';
 a.forEach(function(v,i){var b=R.bad[i];g+='<circle cx="'+X(i).toFixed(1)+'" cy="'+Y(Math.max(40,Math.min(60,v))).toFixed(1)+'" r="'+(b?4.2:2.8)+'" fill="'+(b?'#cf2f35':'#0b78b0')+'" stroke="#fff" stroke-width="1"/>'});
 var hits=['r1','r2','r3','r4'].filter(function(k){return R.hits[k]});
 return '<div class="lb-pre"><button type="button" data-sp="ok" aria-pressed="'+(C.mode==='ok')+'">'+t('s1')+'</button><button type="button" data-sp="shift" aria-pressed="'+(C.mode==='shift')+'">'+t('s2')+'</button><button type="button" data-sp="trend" aria-pressed="'+(C.mode==='trend')+'">'+t('s3')+'</button><button type="button" data-sp="new">🎲 '+t('s4')+'</button></div>'+
  '<svg viewBox="0 0 '+W+' '+H+'" class="lb-svg" role="img" aria-label="Control chart"><rect width="'+W+'" height="'+H+'" rx="10" fill="#fff"/>'+g+'</svg>'+
  '<div class="lb-vd '+(hits.length?'r':'g')+'">'+(hits.length?'⚠ '+hits.length+' rule violate':'✓ In control')+'</div>'+
  '<ul class="lb-rl">'+(hits.length?hits.map(function(k){return '<li>'+t(k)+'</li>'}).join(''):'<li>'+t('ok')+'</li>')+'</ul><p class="lb-note">'+t('sx')+'</p>'}


/* ---- Lab 4: Pareto ---- */
function paretoHtml(){var names=T.pan[L()]?null:null,nm=['Scratch','Dent','Burr','Crack','Paint','Other'],it=PA.map(function(v,i){return{n:nm[i],v:v,i:i}}).sort(function(a,b){return b.v-a.v}),tot=it.reduce(function(a,b){return a+b.v},0)||1,cum=0,W=300,H=170,bw=34,mx=Math.max.apply(null,it.map(function(x){return x.v}))||1,g='',pts=[],vital=[],hit=false;
 it.forEach(function(x,k){cum+=x.v;x.c=cum/tot*100;if(!hit){vital.push(x.n);if(x.c>=80)hit=true}var h=x.v/mx*105,bx=26+k*43;g+='<rect x="'+bx+'" y="'+(135-h)+'" width="'+bw+'" height="'+h+'" rx="3" fill="'+(vital.indexOf(x.n)>-1?'#2f8a1f':'#9bb3c8')+'"/><text x="'+(bx+bw/2)+'" y="150" font-size="9" text-anchor="middle" fill="#0f1b2d">'+x.n+'</text><text x="'+(bx+bw/2)+'" y="'+(130-h)+'" font-size="9" text-anchor="middle" fill="#0f1b2d">'+x.v+'</text>';pts.push((bx+bw/2).toFixed(1)+','+(135-x.c/100*110).toFixed(1))});
 g+='<line x1="22" x2="290" y1="'+(135-0.8*110)+'" y2="'+(135-0.8*110)+'" stroke="#b86a00" stroke-dasharray="4 3"/><text x="290" y="'+(135-0.8*110-3)+'" font-size="9" text-anchor="end" fill="#b86a00">80%</text><polyline fill="none" stroke="#cf2f35" stroke-width="2" points="'+pts.join(' ')+'"/>'+pts.map(function(p){var q=p.split(',');return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3" fill="#cf2f35"/>'}).join('');
 var sl=PA.map(function(v,i){return '<div class="lb-sl lb-sm"><label for="lbP'+i+'">'+nm[i]+': <b>'+v+'</b></label><input id="lbP'+i+'" data-pa="'+i+'" type="range" min="0" max="100" step="1" value="'+v+'"></div>'}).join('');
 return '<div class="lb-g2">'+sl+'</div><svg viewBox="0 0 '+W+' '+H+'" class="lb-svg" role="img" aria-label="Pareto chart"><rect width="'+W+'" height="'+H+'" rx="10" fill="#fff"/>'+g+'</svg>'+
  '<div class="lb-st"><div><b>'+tot+'</b><span>'+t('total')+'</span></div><div><b>'+vital.length+'</b><span>Vital few</span></div><div><b>'+Math.round(it[vital.length-1].c)+'%</b><span>Cumulative</span></div></div>'+
  '<div class="lb-vd g">'+t('pav')+': '+vital.join(' + ')+'</div><p class="lb-note">'+t('pax')+'</p>'}

/* ---- Lab 5: FMEA RPN ---- */
function fmeaHtml(){var rpn=FM.s*FM.o*FM.d,lv=(rpn>=200||FM.s>=9)?['rh','r']:rpn>=100?['rm','y']:['rl','g'];
 function sl(id,k,lb){return '<div class="lb-sl"><label for="'+id+'">'+t(lb)+': <b>'+FM[k]+'</b></label><input id="'+id+'" data-fm="'+k+'" type="range" min="1" max="10" step="1" value="'+FM[k]+'"></div>'}
 var pc=Math.min(rpn/1000,1)*100;
 return '<div class="lb-pre"><button type="button" data-fp="9,3,7">'+t('f1')+'</button><button type="button" data-fp="4,6,4">'+t('f2')+'</button><button type="button" data-fp="2,4,3">'+t('f3')+'</button></div>'+sl('lbS','s','sev')+sl('lbO','o','occ')+sl('lbD','d','det')+
  '<div class="lb-st"><div><b>'+FM.s+'</b><span>S</span></div><div><b>'+FM.o+' × '+FM.d+'</b><span>O × D</span></div><div><b>'+rpn+'</b><span>RPN</span></div></div>'+
  '<div class="lb-bar" aria-hidden="true"><i style="width:'+pc+'%"></i></div><div class="lb-vd '+lv[1]+'">'+t(lv[0])+' · RPN '+rpn+'</div><p class="lb-note">'+t('fx')+'</p>'}

/* ---- card ---- */
function css(){if(document.getElementById('lb-css'))return;var s=document.createElement('style');s.id='lb-css';s.textContent=
'.lb{background:#fff;border:1px solid #dfe5da;border-radius:14px;padding:16px}.lb-sub{margin:4px 0 10px;color:#5b6779;font-size:14px}'+
'.lb-tabs{display:flex;gap:6px;margin-bottom:10px}.lb-tabs button{flex:1;appearance:none;border:2px solid #dfe5da;background:#fff;color:#0f1b2d;border-radius:10px;padding:9px 4px;font:700 14px Mukta,system-ui,sans-serif;cursor:pointer;min-height:44px}.lb-tabs button[aria-pressed=true]{background:#2f8a1f;border-color:#2f8a1f;color:#fff}'+
'.lb-sl{margin:8px 0}.lb-sl label{display:block;font-weight:600;font-size:14px;margin-bottom:4px}.lb-sl input{width:100%;accent-color:#2f8a1f;height:32px}'+
'.lb-pre{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.lb-pre button{appearance:none;border:2px solid #dfe5da;background:#fff;color:#0f1b2d;border-radius:99px;padding:7px 12px;font:700 13px Mukta,system-ui,sans-serif;cursor:pointer;min-height:38px}.lb-pre button[aria-pressed=true]{border-color:#2f8a1f;background:#e6f3e1}'+
'.lb-svg{display:block;width:100%;max-width:460px;margin:8px auto;border:1px solid #dfe5da;border-radius:10px}'+
'.lb-st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}.lb-st div{background:#f6f8f3;border:1px solid #dfe5da;border-radius:10px;padding:8px 10px}.lb-st b{display:block;font:800 21px Baloo 2,system-ui,sans-serif;color:#2f8a1f}.lb-st span{font-size:12px;color:#5b6779}'+
'.lb-vd{border-radius:10px;padding:10px 12px;font-weight:800;margin:8px 0}.lb-vd.g{background:#e6f3e1;color:#1f5e14}.lb-vd.y{background:#fbefd9;color:#7a4600}.lb-vd.r{background:#fbe5e6;color:#8f1b20}'+
'.lb-note{background:#f6f8f3;border-radius:10px;padding:10px 12px;font-size:14px;margin:8px 0 0}.lb-rl{margin:6px 0;padding-left:20px;font-size:14px}'+
'.lb-g2{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.lb-sm label{font-size:13px}.lb-bar{height:10px;background:#e7ecef;border-radius:99px;overflow:hidden;margin:8px 0}.lb-bar i{display:block;height:100%;background:linear-gradient(90deg,#2f8a1f,#b86a00,#cf2f35);transition:width .2s}.lb-sh{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;padding:12px;border-radius:10px;background:#1fa855;color:#fff;font:800 15px Mukta,system-ui,sans-serif;text-decoration:none;min-height:44px}.lb-tabs{flex-wrap:wrap}.lb-tabs button{flex:1 1 30%}.lb-fcf{display:inline-flex;border:2px solid #0f1b2d;border-radius:4px;font:700 16px ui-monospace,Menlo,monospace;margin:4px 0 8px}.lb-fcf span{padding:5px 12px;border-right:2px solid #0f1b2d}.lb-fcf span:last-child{border-right:0}';document.head.appendChild(s)}
function body(c){var b=c.querySelector('#lbBody');b.innerHTML=tab==='cpk'?cpkHtml():tab==='bonus'?bonusHtml():tab==='pa'?paretoHtml():tab==='fm'?fmeaHtml():spcHtml();
 var sh=c.querySelector('#lbSh');if(sh)sh.href='https://wa.me/?text='+encodeURIComponent(t('shm')+' https://www.padhopadaoindia.com/');c.querySelectorAll('.lb-tabs button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.t===tab)})}
function build(){var c=document.createElement('div');c.className='c2 lb no-print';c.id='lbLab';
 c.innerHTML='<div class="lb-h lb2">🧪 '+t('h')+'</div><p class="lb-sub">'+t('sub')+'</p><div class="lb-tabs" role="group"><button type="button" data-t="cpk">'+t('tcpk')+'</button><button type="button" data-t="bonus">'+t('tb')+'</button><button type="button" data-t="spc">'+t('tspc')+'</button><button type="button" data-t="pa">'+t('tpa')+'</button><button type="button" data-t="fm">'+t('tfm')+'</button></div><div id="lbBody"></div><a class="lb-sh" id="lbSh" target="_blank" rel="noopener">💬 '+t('sh')+'</a>';
 body(c);
 c.addEventListener('input',function(e){var id=e.target.id;
  if(id==='lbMu'||id==='lbSg'){P.mu=+c.querySelector('#lbMu').value;P.sg=+c.querySelector('#lbSg').value;keep(c,id);xp('cpk')}
  else if(e.target.dataset.pa!==undefined){PA[+e.target.dataset.pa]=+e.target.value;keep(c,id);xp('pa')}
  else if(e.target.dataset.fm){FM[e.target.dataset.fm]=+e.target.value;keep(c,id);xp('fm')}
  else if(id==='lbSz'||id==='lbOf'){B.size=+c.querySelector('#lbSz').value;B.off=+c.querySelector('#lbOf').value;keep(c,id);xp('bonus')}});
 c.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.t){tab=b.dataset.t;body(c)}
  else if(b.dataset.pre){var v=b.dataset.pre;if(v==='1'){P.mu=15;P.sg=0.9}else if(v==='2'){P.mu=18.2;P.sg=0.9}else{P.mu=15;P.sg=2.2}body(c);xp('cpk')}
  else if(b.dataset.fp){var q=b.dataset.fp.split(',');FM.s=+q[0];FM.o=+q[1];FM.d=+q[2];body(c);xp('fm')}
  else if(b.dataset.sp){if(b.dataset.sp==='new')C.seed=Math.floor(Math.random()*1e6);else C.mode=b.dataset.sp;body(c);xp('spc')}});
 return c}
function keep(c,id){var h=document.activeElement&&document.activeElement.id;body(c);var el=c.querySelector('#'+id);if(el)try{el.focus({preventScroll:true})}catch(e){}}
function mount(){var p5=document.getElementById('p5');if(!p5||p5.querySelector('#lbLab'))return;css();var c=build(),a=p5.querySelector('#pjLab')||p5.querySelector('.fx-dc')||p5.querySelector('.fx-yt')||p5.querySelector('.hero');
 if(a&&a.parentNode===p5)a.insertAdjacentElement('afterend',c);else p5.appendChild(c)}
function start(){var p5=document.getElementById('p5');if(!p5)return;new MutationObserver(function(){if(!p5.querySelector('#lbLab'))mount()}).observe(p5,{childList:true});
 var lg=document.getElementById('lang');if(lg)lg.addEventListener('click',function(){setTimeout(function(){var o=document.getElementById('lbLab');if(o)o.remove();mount()},110)});mount()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(start,700)});else setTimeout(start,700);
})();
