/* Padhopadao India: Learning Path (guided journey + continue card + progress). Runs fully in the browser. */
(function(){
var ST=[
 {t:10,i:'📚',n:['Seekho','सीखो','Learn'],d:['Library me terms aur lessons padho','लाइब्रेरी में टर्म्स और लेसन पढ़ो','Read terms and lessons in the Library']},
 {t:1,i:'🧠',n:['Quiz do','क्विज़ दो','Take a quiz'],d:['Roz ke sawal se samajh check karo','रोज़ के सवाल से समझ जाँचो','Check your understanding daily']},
 {t:2,i:'🧰',n:['Tools use karo','टूल्स इस्तेमाल करो','Use the tools'],d:['Apne data par Cp/Cpk, Pareto try karo','अपने डेटा पर Cp/Cpk, Pareto ट्राई करो','Try Cp/Cpk and Pareto on your data']},
 {t:18,i:'🏆',n:['Mock test','मॉक टेस्ट','Mock test'],d:['ASQ CQE ya GD&T ka full test do','ASQ CQE या GD&T का फ़ुल टेस्ट दो','Take a full ASQ CQE or GD&T test']},
 {t:7,i:'🎓',n:['Certificate','सर्टिफ़िकेट','Certificate'],d:['60% ya zyada laao, certificate pao','60% या ज़्यादा लाओ, सर्टिफ़िकेट पाओ','Score 60%+ and earn your certificate'],c:1}
],H=['Aapka Learning Path','आपका लर्निंग पाथ','Your Learning Path'],
SUB=['5 kadam me Quality Engineer ki taraf. Har kadam khud tick hota jata hai.','5 कदम में क्वालिटी इंजीनियर की ओर। हर कदम अपने आप टिक होता जाता है।','5 steps toward becoming a Quality Engineer. Each step ticks itself.'],
WIN=['Shabaash! Aapne saare 5 kadam poore kar liye. Ab naye terms, interview sawal aur mock tests se aur aage badho.','शाबाश! आपने सारे 5 कदम पूरे कर लिए। अब नए टर्म्स, इंटरव्यू सवाल और मॉक टेस्ट से और आगे बढ़ो।','Well done! You completed all 5 steps. Keep going with new terms, interview questions and mock tests.'],CONT=['Jahan chhoda wahin se','जहाँ छोड़ा वहीं से','Continue where you left'],DONE=['Poora!','पूरा!','Done!'],GO=['Shuru karo','शुरू करो','Start'],
NAMES={10:['Quality Library','क्वालिटी लाइब्रेरी','Quality Library'],1:['Quiz','क्विज़','Quiz'],2:['Quality Tools','क्वालिटी टूल्स','Quality Tools'],18:['Mock Tests','मॉक टेस्ट','Mock Tests'],7:['MCQ','MCQ','MCQ'],12:['Interview Prep','इंटरव्यू प्रेप','Interview Prep'],16:['Instrument Study','इंस्ट्रूमेंट स्टडी','Instrument Study'],4:['Quality Table','क्वालिटी टेबल','Quality Table'],19:['Videos','वीडियो','Videos'],9:['Courses','कोर्स','Courses']};
function L(){try{return typeof S.l==='number'?S.l:0}catch(e){return 0}}
function get(k,d){try{return JSON.parse(localStorage.getItem(k)||d)}catch(e){return JSON.parse(d)}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function done(){var v=get('ppiPath','{}');if(get('qgcerts','[]').length)v[7]=1;return v}
function track(){var b=document.querySelector('#tabs button[aria-pressed="true"]');if(!b)return;var t=+b.getAttribute('data-t');if(!t||t===5)return;var v=get('ppiPath','{}');set('ppiLast',t);if(!v[t]){v[t]=1;set('ppiPath',v)}}
function css(){if(document.getElementById('lp-css'))return;var s=document.createElement('style');s.id='lp-css';s.textContent=
'.lp{background:#fff;border:1px solid #dfe5da;border-radius:20px;padding:16px;margin:0 0 16px;box-shadow:0 8px 24px -14px rgba(12,24,41,.3)}.lp-h{display:flex;align-items:center;gap:12px}.lp-r{width:54px;height:54px;flex:none;border-radius:50%;display:grid;place-items:center;font:800 15px Baloo 2,Mukta,system-ui,sans-serif;color:#0c1829;background:conic-gradient(#2f8a1f var(--p),#e5e9f0 0)}.lp-r span{width:42px;height:42px;border-radius:50%;background:#fff;display:grid;place-items:center}.lp-h b{display:block;font:800 19px Baloo 2,Mukta,system-ui,sans-serif;color:#0c1829;line-height:1.15}.lp-h small{color:#5b6779;font-size:13px;line-height:1.35;display:block;margin-top:2px}'+
'.lp-c{display:flex;align-items:center;gap:10px;margin:12px 0 4px;padding:10px 12px;background:linear-gradient(135deg,#fff7e0,#e6f3e1);border:1px solid #ecd9a0;border-radius:14px;width:100%;font:700 14px Mukta,system-ui,sans-serif;color:#0c1829;cursor:pointer;text-align:left}.lp-c em{margin-left:auto;font-style:normal;color:#b86a00}'+
'.lp-l{list-style:none;margin:12px 0 0;padding:0;position:relative}.lp-l:before{content:"";position:absolute;left:19px;top:20px;bottom:20px;width:3px;background:#e5e9f0;border-radius:3px}'+
'.lp-s{position:relative;display:flex;gap:12px;align-items:center;padding:8px 0}.lp-s button{display:flex;gap:12px;align-items:center;width:100%;background:none;border:0;text-align:left;cursor:pointer;font-family:inherit;padding:0;min-height:44px}.lp-n{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:19px;background:#f4f7fb;border:2px solid #cfd8e6;position:relative;z-index:1}.lp-s.ok .lp-n{background:#2f8a1f;border-color:#2f8a1f;color:#fff;font-size:18px}.lp-s.nx .lp-n{border-color:#f4b500;background:#fff4d1;box-shadow:0 0 0 4px rgba(244,181,0,.2)}'+
'.lp-s b{display:block;font:800 15.5px Mukta,system-ui,sans-serif;color:#0c1829}.lp-s span{display:block;font-size:12.5px;color:#5b6779;line-height:1.35}.lp-s i{margin-left:auto;font-style:normal;font-size:12px;font-weight:700;color:#2f8a1f;flex:none}.lp-s.nx i{background:#f4b500;color:#0c1829;border-radius:999px;padding:5px 11px}';
document.head.appendChild(s)}
function mount(){var p5=document.getElementById('p5');if(!p5)return;var old=p5.querySelector('.lp');var g=p5.querySelector('#qsGrid');if(!g)return;if(old&&old.nextElementSibling===g)return;if(old)old.remove();css();var l=L(),v=done(),n=0,nx=-1;
 ST.forEach(function(s,k){if(v[s.t])n++;else if(nx<0)nx=k});var pc=Math.round(n/ST.length*100),last=+get('ppiLast','0');
 var c=document.createElement('section');c.className='lp no-print';c.setAttribute('aria-label',H[l]);
 c.innerHTML='<div class="lp-h"><div class="lp-r" style="--p:'+pc+'%"><span>'+pc+'%</span></div><div><b>'+H[l]+'</b><small>'+SUB[l]+'</small></div></div>'+
 (last&&NAMES[last]?'<button type="button" class="lp-c" data-t="'+last+'">▶ '+CONT[l]+': '+NAMES[last][l]+'<em>&rarr;</em></button>':'')+
 (pc===100?'<div class="lp-win"><i aria-hidden="true">🎉</i><span>'+WIN[l]+'</span></div>':'')+
 '<ul class="lp-l">'+ST.map(function(s,k){var ok=!!v[s.t],c2=ok?'ok':(k===nx?'nx':'');return '<li class="lp-s '+c2+'"><button type="button" data-t="'+s.t+'"><span class="lp-n" aria-hidden="true">'+(ok?'✓':s.i)+'</span><span style="flex:1"><b>'+(k+1)+'. '+s.n[l]+'</b><span>'+s.d[l]+'</span></span><i>'+(ok?DONE[l]:(k===nx?GO[l]:''))+'</i></button></li>'}).join('')+'</ul>';
 c.addEventListener('click',function(e){var b=e.target.closest("[data-t]");if(!b)return;var tb=document.querySelector('#tabs button[data-t="'+b.getAttribute('data-t')+'"]');if(tb)tb.click();try{window.scrollTo(0,0)}catch(x){}});
 g.insertAdjacentElement('beforebegin',c)}
var q=0;function tick(){clearTimeout(q);q=setTimeout(function(){track();mount()},80)}
function init(){tick();var mo=new MutationObserver(tick);mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#lang'))setTimeout(function(){var o=document.querySelector('#p5 .lp');if(o)o.remove();mount()},200)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
