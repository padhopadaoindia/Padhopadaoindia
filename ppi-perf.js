/* Timing probe: open https://www.padhopadaoindia.com/?perf=1 . Shows tab-switch times, slow downloads and long freezes on screen. */
(function(){
var box=document.createElement('div');box.style.cssText='position:fixed;left:6px;right:6px;bottom:6px;z-index:99999;background:#0c1829ee;color:#fff;font:12px/1.4 monospace;padding:8px 10px;border-radius:10px;max-height:42vh;overflow:auto;white-space:pre-wrap';
document.body.appendChild(box);var L=[];function show(){box.textContent='PERF PROBE (screenshot bhejo)\n'+L.slice(-14).join('\n')}
function log(s){L.push(s);show()}
var nav=performance.getEntriesByType('navigation')[0];if(nav)log('page: DOMready '+Math.round(nav.domContentLoadedEventEnd)+'ms, load '+Math.round(nav.loadEventEnd)+'ms, html '+Math.round(nav.transferSize/1024)+'KB');
log('net: '+((navigator.connection&&navigator.connection.effectiveType)||'?')+' rtt '+((navigator.connection&&navigator.connection.rtt)||'?')+'ms, cores '+(navigator.hardwareConcurrency||'?')+', RAM '+(navigator.deviceMemory||'?')+'GB, SW '+(navigator.serviceWorker&&navigator.serviceWorker.controller?'on':'off'));
try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){if(e.duration>120)log('FREEZE '+Math.round(e.duration)+'ms at '+Math.round(e.startTime/1000*10)/10+'s')})}).observe({entryTypes:['longtask']})}catch(e){}
try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){if(e.duration>800)log('SLOW FILE '+Math.round(e.duration)+'ms '+Math.round((e.transferSize||0)/1024)+'KB '+e.name.split('/').slice(-1)[0].slice(0,40))})}).observe({entryTypes:['resource']})}catch(e){}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-t],#tabs button');if(!a)return;var name=(a.textContent||'').trim().slice(0,18),t0=performance.now();
 requestAnimationFrame(function(){requestAnimationFrame(function(){log('TAB '+name+' painted after '+Math.round(performance.now()-t0)+'ms')})})},true);
log('Ab koi tab dabao...');
})();
