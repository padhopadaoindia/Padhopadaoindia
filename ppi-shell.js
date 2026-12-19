/* Padhopadao India: site shell. One compact app bar (logo, search, language, login), a single-row icon menu, and clean icons instead of emoji. */
(function(){
var P={
5:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
19:'<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
18:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/>',
10:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
2:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
16:'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
1:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
7:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
12:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
4:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
9:'<path d="M22 10v6"/><path d="M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
6:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
8:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
s:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'};
function svg(k,sz){return '<svg class="ic" viewBox="0 0 24 24" width="'+(sz||18)+'" height="'+(sz||18)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[k]||'')+'</svg>'}
window.ppiIcon=function(k,sz){return svg(k,sz)};
var EM=/^[\s‍️]*(?:\p{Extended_Pictographic}[️‍]*)+\s*/u;
function strip(el){var n=el.firstChild;if(n&&n.nodeType===3&&EM.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(EM,'')}
function $(i){return document.getElementById(i)}
function frame(){var h=document.querySelector('header'),g=$('gsw'),l=$('lang'),b=document.querySelector('.fx-lbtn');if(!h||!g||!l||h.classList.contains('ppi-hd'))return;
 h.classList.add('ppi-hd');var box=document.createElement('div');box.className='ppi-lg no-print';box.appendChild(l);if(b)box.appendChild(b);
 var t=h.children[1];t.insertAdjacentElement('afterend',g);g.insertAdjacentElement('afterend',box);
 var s=g.querySelector('.gsi0');if(s)s.innerHTML=svg('s',18)}
function tabs(){var t=$('tabs');if(!t)return;t.querySelectorAll('button').forEach(function(b){if(b.querySelector('.ic'))return;var id=b.dataset.t,lab=b.textContent.replace(EM,'').replace(/\s+/g,' ').trim();b.innerHTML=svg(id,17)+'<span>'+lab.replace(/</g,'&lt;')+'</span>'})}
function clean(){if(document.documentElement.getAttribute('data-th')!=='pro')return;
 document.querySelectorAll('#p5 .hero *,#p5 h2,#p5 h3,.qs-h,.lb-h,.fx-lbtn,.fx-home b,.fx-dc b,.qs-app b').forEach(strip)}
var q=0;function later(){if(q)return;q=requestAnimationFrame(function(){q=0;tabs();clean()})}
function start(){frame();tabs();clean();var t=$('tabs');if(t)new MutationObserver(later).observe(t,{childList:true,subtree:true});var p=$('p5');if(p)new MutationObserver(later).observe(p,{childList:true,subtree:true});
 var lg=$('lang');if(lg)lg.addEventListener('click',function(){setTimeout(later,150)});setTimeout(later,900);setTimeout(later,2200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();

/* mobile: language switch folded behind a globe button; page guide cards collapsible */
function langBtn(){var hd=document.querySelector('header.ppi-hd'),g=$('gsw');if(!hd||!g||hd.querySelector('.ppi-gl'))return;var b=document.createElement('button');b.type='button';b.className='ppi-gl';b.setAttribute('aria-label','Language / भाषा');b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>';b.addEventListener('click',function(){hd.classList.toggle('lg-open')});g.insertAdjacentElement('afterend',b);var lg=$('lang');if(lg)lg.addEventListener('click',function(e){if(e.target.closest('button')&&window.matchMedia('(max-width:720px)').matches)setTimeout(function(){hd.classList.remove('lg-open')},250)})}
function pfigs(){var seen={};try{seen=JSON.parse(localStorage.getItem('ppiPf')||'{}')}catch(e){}
 document.querySelectorAll('.pfig:not([data-pf])').forEach(function(f){f.setAttribute('data-pf','1');var pg=f.closest('[id^=p]'),id=pg?pg.id:'x',h=f.querySelector('.pfh');if(!h)return;var first=!seen[id];if(first){seen[id]=1;try{localStorage.setItem('ppiPf',JSON.stringify(seen))}catch(e){}}else{f.classList.add('pf-c')}
  h.setAttribute('role','button');h.setAttribute('tabindex','0');h.addEventListener('click',function(){f.classList.toggle('pf-c')});h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f.classList.toggle('pf-c')}})})}
function extra(){langBtn();pfigs()}
document.addEventListener('DOMContentLoaded',function(){});
new MutationObserver(function(){pfigs()}).observe(document.body,{childList:true,subtree:true});
[300,900,2200].forEach(function(t){setTimeout(extra,t)});
[400,1000,2300].forEach(function(t){setTimeout(function(){window.ppiPaintNav&&window.ppiPaintNav()},t)});
})();
