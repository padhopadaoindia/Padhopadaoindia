/* Padhopadao India: hero enhancer (adds flow steps, live curve card, topic chips, count-up). Keeps the original buttons. */
(function(){
var FL=[['📚','Seekho'],['🧠','Practice karo'],['🏆','Certificate pao']],
FLT={1:[['📚','सीखो'],['🧠','प्रैक्टिस करो'],['🏆','सर्टिफ़िकेट पाओ']],2:[['📚','Learn'],['🧠','Practise'],['🏆','Get certified']]},
CP=['Curve LSL aur USL ke beech rahe, tabhi process control me hai.','कर्व LSL और USL के बीच रहे, तभी प्रोसेस कंट्रोल में है।','Keep the curve between LSL and USL: that is a process in control.'],
PP=['Popular','पॉपुलर','Popular'],TP=['GD&T','FMEA','SPC','Cpk','PPAP','APQP','8D','MSA','Pareto','Kaizen'];
function L(){try{return typeof S.l==='number'?S.l:0}catch(e){return 0}}
var PATH='M10 138 C70 138 104 22 160 22 C216 22 250 138 310 138 Z';
function enhance(){var h=document.querySelector('#p5 .hero');if(!h||h.classList.contains('hr'))return;h.classList.add('hr');var l=L(),hx=h.querySelector('.hx');if(!hx)return;
 var by=document.createElement('button');by.type='button';by.className='hr-by';by.innerHTML='<img src="ajay.jpg" alt="" width="28" height="28"><span>Founder: <b>Ajay Yadav</b></span>';by.onclick=function(){var tb=document.querySelector('#tabs button[data-t="6"]');if(tb)tb.click();try{scrollTo(0,0)}catch(e){}};hx.insertBefore(by,hx.firstChild);
 var fl=(l===0?FL:FLT[l]).map(function(x,i){return '<span><b class="hf-i" aria-hidden="true">'+x[0]+'</b>'+x[1]+'</span>'+(i<2?'<i aria-hidden="true">&rarr;</i>':'')}).join('');
 var f=document.createElement('div');f.className='hr-flow';f.innerHTML=fl;var row=hx.querySelector('.row');if(row)row.parentNode.insertBefore(f,row);
 var cv=document.createElement('div');cv.className='hr-cv';cv.setAttribute('aria-hidden','true');
 cv.innerHTML='<svg viewBox="0 0 320 170"><path class="cv-p" d="'+PATH+'" fill="rgba(47,138,31,.16)" stroke="#2f8a1f" stroke-width="3"/><line x1="92" y1="8" x2="92" y2="138" stroke="#cf2f35" stroke-width="2" stroke-dasharray="5 4"/><line x1="228" y1="8" x2="228" y2="138" stroke="#cf2f35" stroke-width="2" stroke-dasharray="5 4"/><line x1="160" y1="8" x2="160" y2="138" stroke="#0f1b2d" stroke-width="1.5" stroke-dasharray="2 4"/><line x1="10" y1="138" x2="310" y2="138" stroke="#0f1b2d" stroke-width="2"/><g font-family="Sora,sans-serif" font-size="12" font-weight="700" fill="#0f1b2d" text-anchor="middle"><text x="92" y="156" fill="#cf2f35">LSL</text><text x="160" y="156">Target</text><text x="228" y="156" fill="#cf2f35">USL</text></g><circle r="7" fill="#f4b500" stroke="#0c1829" stroke-width="2"><animateMotion dur="5s" repeatCount="indefinite" path="M10 138 C70 138 104 22 160 22 C216 22 250 138 310 138"/></circle></svg><small>'+CP[l]+'</small>';
 hx.insertAdjacentElement('afterend',cv);
 var tp=document.createElement('div');tp.className='hr-tp';tp.innerHTML='<b>'+PP[l]+'</b>'+TP.map(function(t){return '<button type="button" data-q="'+t+'">'+t+'</button>'}).join('');
 tp.addEventListener('click',function(e){var b=e.target.closest('[data-q]');if(!b||!window.ppiAsk)return;var r=window.ppiAsk.find(b.getAttribute('data-q'));r=r.filter(function(d){return d.t!=='page'});if(r[0])window.ppiAsk.open(r[0])});
 h.appendChild(tp);
 // count-up
 try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)h.querySelectorAll('.hn b').forEach(function(b){var to=parseInt(b.textContent,10);if(!to)return;var t0=performance.now();(function st(t){var p=Math.min(1,(t-t0)/900);b.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(st);else b.textContent=to})(t0)})}catch(e){}
}
var q=0;function tick(){clearTimeout(q);q=setTimeout(enhance,60)}
function init(){tick();new MutationObserver(tick).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
