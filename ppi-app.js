/* App mode behaviour: Back button moves between tabs; exit only from Home. */
(function(){
if(!document.documentElement.classList.contains('app'))return;
var cur=5,fromPop=false,ready=false;
function tabsEl(){return document.getElementById('tabs')}
function active(){var b=document.querySelector('#tabs button[aria-pressed="true"]');return b?+b.dataset.t:5}
function anim(t){var p=document.getElementById('p'+t);if(!p)return;p.classList.remove('ppi-in');void p.offsetWidth;p.classList.add('ppi-in')}
function check(){
 var t=active();if(t===cur)return;cur=t;anim(t);
 if(!fromPop)try{history.pushState({ppi:t},'')}catch(e){}
 fromPop=false;window.scrollTo(0,0)}
function start(){
 var tb=tabsEl();if(!tb){setTimeout(start,300);return}
 try{history.replaceState({ppi:5},'')}catch(e){}
 cur=active();
 new MutationObserver(check).observe(tb,{childList:true,attributes:true,subtree:true,attributeFilter:['aria-pressed']});
 window.addEventListener('popstate',function(e){
  var t=e.state&&e.state.ppi!=null?e.state.ppi:5;
  if(t===active())return;
  var b=document.querySelector('#tabs button[data-t="'+t+'"]');
  if(b){fromPop=true;b.click()}});
 ready=true}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
