/* Padhopadao India: home quick-start tiles ("Kahan se shuru karu?") */
(function(){
var TL=[
 {t:18,i:'🏆',n:['Mock Test + Certificate','मॉक टेस्ट + सर्टिफ़िकेट','Mock Test + Certificate'],d:['CQE, GD&T aur bahut kuch','CQE, GD&T और बहुत कुछ','CQE, GD&T and more']},
 {t:1,i:'🧠',n:['Aaj ka Quiz','आज का क्विज़','Today\'s Quiz'],d:['Roz naye sawal, XP jeeto','रोज़ नए सवाल, XP जीतो','New questions daily, earn XP']},
 {t:10,i:'📚',n:['Quality Library','क्वालिटी लाइब्रेरी','Quality Library'],d:['360 terms aasan bhasha me','360 टर्म्स आसान भाषा में','360 terms in simple words']},
 {t:2,i:'🧰',n:['Quality Tools','क्वालिटी टूल्स','Quality Tools'],d:['7 QC Tools, RootCause IQ','7 QC Tools, RootCause IQ','7 QC Tools, RootCause IQ']},
 {t:19,i:'🎬',n:['Videos','वीडियो','Videos'],d:['GRR, PPAP aur aur','GRR, PPAP और बहुत कुछ','GRR, PPAP and more']},
 {t:12,i:'💼',n:['Interview Prep','इंटरव्यू प्रेप','Interview Prep'],d:['300 sawal-jawab','300 सवाल-जवाब','300 questions & answers']}
],H=['Kahan se shuru karu?','कहाँ से शुरू करूँ?','Where do I start?'],F=['Free me shuru karo · Certificate par unique ID · Founder: Ajay Yadav','फ़्री में शुरू करो · सर्टिफ़िकेट पर यूनिक ID · फ़ाउंडर: अजय यादव','Start free · Unique ID on certificates · Founder: Ajay Yadav'];
function L(){try{return typeof S.l==='number'?S.l:0}catch(e){return 0}}
function css(){if(document.getElementById('hm-css'))return;var s=document.createElement('style');s.id='hm-css';s.textContent=
'#qsGrid{grid-column:1/-1}.qs-h{font:800 20px Baloo 2,Mukta,system-ui,sans-serif;color:#0f1b2d;margin:2px 0 10px}.qs-g{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}@media(min-width:640px){.qs-g{grid-template-columns:repeat(3,1fr)}}'+
'.qs-t{appearance:none;text-align:left;background:#fff;border:1px solid #dfe5da;border-radius:16px;padding:14px;cursor:pointer;box-shadow:0 4px 14px rgba(15,27,45,.06);transition:transform .15s,box-shadow .15s,border-color .15s;min-height:92px;font-family:inherit;color:#0f1b2d}.qs-t:hover,.qs-t:focus-visible{transform:translateY(-2px);border-color:#2f8a1f;box-shadow:0 8px 20px rgba(47,138,31,.18);outline:0}'+
'.qs-t i{font-style:normal;font-size:26px;display:block;margin-bottom:4px}.qs-t b{display:block;font:800 15px Mukta,system-ui,sans-serif}.qs-t span{display:block;font-size:12.5px;color:#5b6779;margin-top:2px;line-height:1.35}'+
'.qs-app{margin-top:12px;background:linear-gradient(135deg,#e6f3e1,#fff7e0);border:1px solid #cfe3c6;border-radius:16px;padding:14px}.qs-app b{display:block;font:800 17px Baloo 2,Mukta,system-ui,sans-serif}.qs-app span{display:block;font-size:14px;color:#3b4a5e;margin:2px 0 10px}.qs-ab{display:flex;gap:8px;flex-wrap:wrap}.qs-ab button,.qs-apk{appearance:none;border:2px solid #2f8a1f;background:#fff;color:#1f5e14;border-radius:10px;padding:10px 14px;font:800 14px Mukta,system-ui,sans-serif;min-height:44px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}.qs-apk{background:#2f8a1f;color:#fff}.qs-app small{display:block;margin-top:8px;font-size:12.5px;color:#5b6779}'+
'.qs-f{margin:10px 2px 0;font-size:13px;color:#5b6779;text-align:center}'+
'@media(max-width:600px){#p5 .hero{padding:20px;gap:12px;overflow:hidden}#p5 .hero .hx{flex:1 1 100%;min-width:0;max-width:100%}#p5 .hero .hn{max-width:100%}#p5 .hero svg{display:none}#p5 .hero h2{font-size:28px;margin-bottom:6px}#p5 .hero p{margin-bottom:12px}#p5 .hero .hx>img.pplg{width:72px!important;height:72px!important;max-width:72px!important;margin-bottom:8px}'+
'#p5 .hero .row .btn:first-child{flex:1 1 100%}#p5 .hero .row .btn:nth-child(n+2){flex:1 1 40%}#p5 .hero .hn{flex-wrap:nowrap;overflow-x:auto;gap:8px;margin-top:12px;padding-bottom:4px;-webkit-overflow-scrolling:touch;scrollbar-width:none}#p5 .hero .hn::-webkit-scrollbar{display:none}#p5 .hero .hn span{flex:0 0 auto;min-width:96px;padding:8px 12px}}';
document.head.appendChild(s)}

var AP={h:['📱 Android App','📱 Android ऐप','📱 Android App'],d:['Site ka sab kuch app me bhi. Naye lessons aur tests apne aap update hote hain.','साइट का सब कुछ ऐप में भी। नए लेसन और टेस्ट अपने आप अपडेट होते हैं।','Everything on the site, inside an app. New lessons and tests update automatically.'],
 a:['APK download karo','APK डाउनलोड करो','Download APK'],i:['Seedha install karo','सीधे इंस्टॉल करो','Install directly'],
 n:['Pehli baar "Unknown source" allow karna pad sakta hai. Phone ki setting me sirf is download ko allow karo.','पहली बार "Unknown source" अलाउ करना पड़ सकता है। फ़ोन की सेटिंग में सिर्फ़ इस डाउनलोड को अलाउ करो।','You may need to allow "Unknown source" once. Allow only this download in your phone settings.'],
 m:['Chrome menu (⋮) me "Add to Home screen" dabao.','Chrome मेन्यू (⋮) में "Add to Home screen" दबाओ।','Open the Chrome menu (⋮) and tap "Add to Home screen".']};
function inApp(){try{return matchMedia('(display-mode: standalone)').matches||/source=(apk|pwa)/.test(location.search)||navigator.standalone}catch(e){return false}}
function appCard(c){if(inApp())return;var l=L(),d=document.createElement('div');d.id='qsApp';d.className='qs-app';
 d.innerHTML='<b>'+AP.h[l]+'</b><span>'+AP.d[l]+'</span><div class="qs-ab"><button type="button" id="qsInst">'+AP.i[l]+'</button></div><small id="qsNote"></small>';
 c.appendChild(d);
 d.querySelector('#qsInst').onclick=function(){if(!(window.ppiInstall&&window.ppiInstall()))d.querySelector('#qsNote').textContent=AP.m[L()]};
 try{fetch('https://api.github.com/repos/padhopadaoindia/Padhopadaoindia/releases/latest').then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||!j.assets)return;var a=j.assets.filter(function(x){return /\.apk$/.test(x.name)})[0];if(!a)return;
  var k=document.createElement('a');k.href=a.browser_download_url;k.className='qs-apk';k.setAttribute('download','');k.textContent='⬇ '+AP.a[L()]+' ('+(a.size/1048576).toFixed(1)+' MB)';d.querySelector('.qs-ab').insertBefore(k,d.querySelector('#qsInst'));d.querySelector('#qsNote').textContent=AP.n[L()]}).catch(function(){})}catch(e){}}
function mount(){var p5=document.getElementById('p5');if(!p5||p5.querySelector('#qsGrid'))return;var hero=p5.querySelector('.hero');if(!hero)return;css();var l=L(),c=document.createElement('section');c.id='qsGrid';c.className='no-print';
 c.innerHTML='<h2 class="qs-h">🚀 '+H[l]+'</h2><div class="qs-g">'+TL.map(function(x){return '<button type="button" class="qs-t" data-t="'+x.t+'"><i aria-hidden="true">'+(window.ppiIcon&&document.documentElement.getAttribute('data-th')==='pro'?window.ppiIcon(x.t,22):x.i)+'</i><b>'+x.n[l]+'</b><span>'+x.d[l]+'</span></button>'}).join('')+'</div><p class="qs-f">'+F[l]+'</p>';
 c.addEventListener('click',function(e){var b=e.target.closest('.qs-t');if(!b)return;var tb=document.querySelector('#tabs button[data-t="'+b.dataset.t+'"]');if(tb)tb.click();try{window.scrollTo(0,0)}catch(x){}});
 appCard(c);hero.insertAdjacentElement('afterend',c)}
function start(){var p5=document.getElementById('p5');if(!p5)return;new MutationObserver(function(){if(!p5.querySelector('#qsGrid'))mount()}).observe(p5,{childList:true});
 var lg=document.getElementById('lang');if(lg)lg.addEventListener('click',function(){setTimeout(function(){var o=document.getElementById('qsGrid');if(o)o.remove();mount()},120)});mount()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(start,500)});else setTimeout(start,500);
})();
