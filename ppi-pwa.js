/* Registers the service worker and offers an "install app" banner (Android / desktop Chrome). */
(function(){
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').then(function(reg){var had=!!navigator.serviceWorker.controller,rl=0;navigator.serviceWorker.addEventListener('controllerchange',function(){if(had&&!rl){rl=1;try{location.reload()}catch(e){}}});document.addEventListener('visibilitychange',function(){if(!document.hidden)try{reg.update()}catch(e){}})}).catch(function(){})})}
var dp=null,KEY='ppiInstallNo';
function no(){try{return localStorage.getItem(KEY)}catch(e){return null}}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;if(no())return;
 var go=function(){if(document.getElementById('ppi-inst'))return;var h=document.querySelector('header');if(!h)return;
  var d=document.createElement('div');d.id='ppi-inst';d.setAttribute('role','region');d.setAttribute('aria-label','Install app');
  d.style.cssText='display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#e6f3e1;border:1px solid #bfe0b4;border-radius:12px;padding:8px 12px;margin:8px 0;font:600 14px Mukta,system-ui,sans-serif;color:#0f1b2d';
  d.innerHTML='<img src="/icon-192.png" alt="" width="32" height="32" style="border-radius:50%"><span style="flex:1;min-width:140px">Quality Gyan ko app ki tarah install karo, tez khulegi aur offline bhi chalegi.</span><button type="button" id="ppi-inst-y" style="background:#2f8a1f;color:#fff;border:0;border-radius:8px;padding:8px 14px;font:700 14px Mukta,system-ui,sans-serif;min-height:38px;cursor:pointer">Install</button><button type="button" id="ppi-inst-n" aria-label="Band karo" style="background:none;border:0;font-size:22px;color:#5b6779;min-width:38px;min-height:38px;cursor:pointer">&times;</button>';
  h.insertAdjacentElement('afterend',d);
  document.getElementById('ppi-inst-y').onclick=function(){dp.prompt();dp.userChoice.then(function(){d.remove();dp=null})};
  document.getElementById('ppi-inst-n').onclick=function(){d.remove();try{localStorage.setItem(KEY,'1')}catch(e){}}};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()});
window.ppiInstall=function(){if(!dp)return false;dp.prompt();dp.userChoice.then(function(){dp=null});return true};
window.addEventListener('appinstalled',function(){var d=document.getElementById('ppi-inst');if(d)d.remove()});
})();

/* Safety net: if no navigation is visible a few seconds after load, bring back the classic tab bar. */
(function(){function vis(s){var e=document.querySelector(s);if(!e)return false;var r=e.getBoundingClientRect(),c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&r.width>20&&r.height>20}
setTimeout(function(){try{if(vis('#ppiHub')||vis('.fx-nav')||vis('#tabs'))return;var s=document.createElement('style');s.textContent='html body #tabs,body.fx-hasnav #tabs{display:flex!important;flex-wrap:wrap!important;visibility:visible!important;height:auto!important;position:static!important}';document.head.appendChild(s)}catch(e){}},4500)})();
