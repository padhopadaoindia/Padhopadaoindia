/* Theme picker: a small 🎨 button (bottom-left) to switch colours. Choice is remembered on this device. */
(function(){
var TH=[['pro',{n:['Pro (naya)','प्रो (नया)','Pro (new)']},'linear-gradient(135deg,#0f3d1c,#2f8a1f)'],['rangeela',{n:['Rangeela','रंगीला','Rangeela']},'linear-gradient(135deg,#2f8a1f,#f4b400)'],['hara',{n:['Hara','हरा','Green']},'linear-gradient(135deg,#0e4a3a,#56b870)'],['neela',{n:['Neela','नीला','Blue']},'linear-gradient(135deg,#0b1730,#2a9ad0)'],['classic',{n:['Purana (classic)','पुराना (क्लासिक)','Classic']},'linear-gradient(135deg,#dcebfb,#f4f9ff)']],
H=['Rang chuno','रंग चुनो','Pick colours'];
function L(){try{return typeof S.l==='number'?S.l:0}catch(e){return 0}}
function get(){try{return localStorage.getItem('ppiTh')||'pro'}catch(e){return 'pro'}}
function set(v){document.documentElement.setAttribute('data-th',v);try{localStorage.setItem('ppiTh',v)}catch(e){}var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',v==='classic'?'#2f8a1f':v==='pro'?'#1d6b12':v==='neela'?'#0b5a8c':v==='hara'?'#1f8a4c':'#2f8a1f')}
function draw(pop){pop.innerHTML='<b>🎨 '+H[L()]+'</b>'+TH.map(function(t){return '<button type="button" data-th="'+t[0]+'" aria-pressed="'+(get()===t[0])+'"><i style="background:'+t[2]+'"></i>'+t[1].n[L()]+'</button>'}).join('')}
function init(){if(document.getElementById('thFab'))return;var f=document.createElement('button');f.id='thFab';f.type='button';f.setAttribute('aria-label','Colours');f.textContent='🎨';var p=document.createElement('div');p.id='thPop';p.setAttribute('role','dialog');p.setAttribute('aria-label','Colours');
 f.onclick=function(){draw(p);p.classList.toggle('on')};
 p.onclick=function(e){var b=e.target.closest('button');if(!b)return;set(b.dataset.th);draw(p);setTimeout(function(){p.classList.remove('on')},250)};
 document.addEventListener('click',function(e){if(!p.contains(e.target)&&e.target!==f)p.classList.remove('on')});
 document.body.appendChild(p);document.body.appendChild(f)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
