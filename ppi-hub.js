/* Padhopadao India: simple navigation. 13 tabs are grouped into 5 hubs with sub-chips. */
(function(){
var HB=[
 {k:'h',i:'🏠',n:['Home','होम','Home'],t:[5]},
 {k:'s',i:'📚',n:['Seekho','सीखो','Learn'],t:[10,16,4,19,9]},
 {k:'p',i:'🏆',n:['Practice','प्रैक्टिस','Practice'],t:[18,1,7,12]},
 {k:'t',i:'🧰',n:['Tools','टूल्स','Tools'],t:[2]},
 {k:'a',i:'👤',n:['Aur','और','More'],t:[6,8]}],
SN={5:['Home','होम','Home'],10:['Library','लाइब्रेरी','Library'],16:['Instruments','इंस्ट्रूमेंट','Instruments'],4:['Quality Table','क्वालिटी टेबल','Quality Table'],19:['Videos','वीडियो','Videos'],9:['Courses','कोर्स','Courses'],18:['Mock Test','मॉक टेस्ट','Mock Test'],1:['Quiz','क्विज़','Quiz'],7:['MCQ','MCQ','MCQ'],12:['Interview','इंटरव्यू','Interview'],2:['Tools','टूल्स','Tools'],6:['About','About','About'],8:['Contact','संपर्क','Contact']},
SI={10:'📖',16:'📏',4:'🧪',19:'🎬',9:'🎓',18:'📝',1:'🧠',7:'✅',12:'💼',6:'ℹ️',8:'✉️'};
function L(){try{return typeof S.l==='number'?S.l:0}catch(e){return 0}}
function cur(){var b=document.querySelector('#tabs button[aria-pressed="true"]');return b?+b.getAttribute('data-t'):5}
function css(){if(document.getElementById('hub-css'))return;var s=document.createElement('style');s.id='hub-css';s.textContent=
'html body #tabs{display:none!important}#ppiHub{margin:0 0 10px}.hb-m{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;background:#fff;border:1px solid #dfe5da;border-radius:18px;padding:6px;box-shadow:0 6px 18px -12px rgba(12,24,41,.35)}.hb-m button{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;background:none;border-radius:13px;padding:8px 2px;min-height:56px;font:700 12.5px Mukta,system-ui,sans-serif;color:#33425a;cursor:pointer}.hb-m button i{font-style:normal;font-size:20px;line-height:1}.hb-m button[aria-current=true]{background:linear-gradient(135deg,#0c1829,#16304f);color:#fff;box-shadow:0 6px 14px -8px rgba(12,24,41,.6)}'+
'.hb-s{display:flex;gap:8px;overflow-x:auto;padding:10px 2px 2px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.hb-s::-webkit-scrollbar{display:none}.hb-s button{flex:none;border:1px solid #cfd8e6;background:#fff;border-radius:999px;padding:9px 15px;min-height:40px;font:700 14px Mukta,system-ui,sans-serif;color:#0c1829;cursor:pointer;white-space:nowrap}.hb-s button[aria-current=true]{background:#f4b500;border-color:#f4b500;color:#0c1829}'+
'@media(min-width:760px){.hb-m button{flex-direction:row;justify-content:center;gap:8px;font-size:15px}.hb-m button i{font-size:19px}}'+
'html.app .hb-m{display:none}html.app #ppiHub{margin-bottom:4px}';
document.head.appendChild(s)}
function go(t){var b=document.querySelector('#tabs button[data-t="'+t+'"]');if(b)b.click();try{window.scrollTo(0,0)}catch(e){}}
function paint(){var tabs=document.getElementById('tabs');if(!tabs)return;css();var h=document.getElementById('ppiHub');if(!h){h=document.createElement('nav');h.id='ppiHub';h.className='no-print';h.setAttribute('aria-label','Main menu');tabs.parentNode.insertBefore(h,tabs);
 h.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var t=b.getAttribute('data-go');if(t)go(+t)})}
 var l=L(),c=cur(),hub=HB.filter(function(x){return x.t.indexOf(c)>-1})[0]||HB[0];
 var html='<div class="hb-m">'+HB.map(function(x){return '<button type="button" data-go="'+x.t[0]+'"'+(x===hub?' aria-current="true"':'')+'><i aria-hidden="true">'+x.i+'</i><span>'+x.n[l]+'</span></button>'}).join('')+'</div>';
 if(hub.t.length>1)html+='<div class="hb-s">'+hub.t.map(function(t){return '<button type="button" data-go="'+t+'"'+(t===c?' aria-current="true"':'')+'>'+(SI[t]||'')+' '+SN[t][l]+'</button>'}).join('')+'</div>';
 if(h.__k!==html){h.innerHTML=html;h.__k=html;var a=h.querySelector('.hb-s [aria-current]');if(a&&a.scrollIntoView)try{a.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}}}
var q=0;function tick(){clearTimeout(q);q=setTimeout(paint,60)}
function init(){paint();new MutationObserver(tick).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
