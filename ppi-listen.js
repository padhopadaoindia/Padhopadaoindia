/* Padhopadao India: Listen mode. Reads any page (or selected text) aloud with the browser's own voices. No server, no cost. */
(function(){
var ss=window.speechSynthesis;if(!ss||!window.SpeechSynthesisUtterance)return;
var UI={
 btn:['🔊 Is page ko suno','🔊 इस पेज को सुनो','🔊 Listen to this page'],
short:['🔊 Suno','🔊 सुनो','🔊 Listen'],
 sel:['🔊 Select kiya hua suno','🔊 चुना हुआ सुनो','🔊 Listen to selection'],
 pause:['⏸','⏸','⏸'],play:['▶','▶','▶'],stop:['⏹','⏹','⏹'],
 speed:['Speed','स्पीड','Speed'],of:['/','/','/'],
 none:['Is page par sunne layak text nahi mila.','इस पेज पर सुनने लायक टेक्स्ट नहीं मिला।','Nothing readable on this page.'],
 nov:['Hindi awaaz nahi mili, English awaaz se padh raha hoon.','हिन्दी आवाज़ नहीं मिली, इंग्लिश आवाज़ से पढ़ रहा हूँ।','No Hindi voice found; reading with an English voice.']
},LG=['en-IN','hi-IN','en-IN'];
var q=[],i=0,on=false,paused=false,rate=1,bar,btn,cur=null,voices=[],tok=0,warned=false;
function L(){try{return typeof S.l==='number'?S.l:0}catch(e){return 0}}
function tab(){var b=document.querySelector('#tabs button[aria-pressed="true"]');return b?b.getAttribute('data-t'):'5'}
function loadV(){voices=ss.getVoices()||[]}loadV();if(ss.onvoiceschanged!==undefined)ss.onvoiceschanged=loadV;
function pick(l){var want=LG[l],p=want.slice(0,2),v=voices.filter(function(x){return x.lang&&x.lang.replace('_','-').toLowerCase()===want.toLowerCase()})[0]||voices.filter(function(x){return x.lang&&x.lang.toLowerCase().indexOf(p)===0})[0];
 if(!v&&l===1){v=voices.filter(function(x){return/^en/i.test(x.lang)})[0];if(!warned){warned=true;toast(UI.nov[1])}}return v||null}
function toast(t){var d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:9999;background:#0c1829;color:#fff;padding:10px 16px;border-radius:12px;font:600 13px Mukta,system-ui,sans-serif;max-width:86vw;text-align:center';document.body.appendChild(d);setTimeout(function(){d.remove()},3500)}
var SEL='h1,h2,h3,h4,p,li,summary,figcaption,.note,td,dt,dd,.def,.mn,.lbl,div,span,small,b,a';
function collect(){var sel=''+(window.getSelection?window.getSelection():'');sel=sel.replace(/\s+/g,' ').trim();if(sel.length>3)return[{t:sel,el:null}];
 var root=document.getElementById('p'+tab());if(!root)return[];var all=[].slice.call(root.querySelectorAll(SEL)),out=[];
 all.forEach(function(e){if(e.closest('.pfig')||((e.closest('button,.btn')||e.tagName==='A')&&(e.innerText||'').length<45))return;if(e.closest('#ppiHub,#lsBar,nav,.hr-tp,.cv-d,.hr-by,select,script,style,[aria-hidden=true],svg'))return;if(e.offsetParent===null)return;if(e.querySelector(SEL))return;if(/^(DIV|SPAN|SMALL|B|A)$/.test(e.tagName)&&(e.children.length>0||(e.innerText||'').trim().length<12))return;
  var t=(e.innerText||'').replace(/\s+/g,' ').trim();if(t.length<3||/^[\d\W]+$/.test(t))return;out.push({t:t,el:e})});
 return out.slice(0,80)}
function chunks(t){var r=[],s=t.match(/[^.!?।]+[.!?।]*\s*/g)||[t],c='';s.forEach(function(x){if((c+x).length>180){if(c)r.push(c);c=x}else c+=x});if(c)r.push(c);return r}
function hl(el){if(cur)cur.classList.remove('ls-hl');cur=el;if(el){el.classList.add('ls-hl');try{el.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}}}
function say(){if(!on)return;if(i>=q.length){stop();return}var it=q[i],my=++tok;hl(it.el);upd();var parts=chunks(it.t),k=0;
 (function next(){if(!on||my!==tok)return;if(k>=parts.length){i++;say();return}var u=new SpeechSynthesisUtterance(parts[k++]);var l=L(),v=pick(l);u.lang=v?v.lang:LG[l];if(v)u.voice=v;u.rate=rate;u.onend=next;u.onerror=function(e){if(e&&(e.error==='interrupted'||e.error==='canceled'))return;next()};ss.speak(u)})()}
function start(){stop(true);q=collect();if(!q.length){toast(UI.none[L()]);return}i=0;on=true;paused=false;show();ss.cancel();say()}
function stop(silent){on=false;paused=false;tok++;try{ss.cancel()}catch(e){}hl(null);if(bar)bar.classList.remove('ls-on');upd()}
function pauseToggle(){if(!on)return;if(!paused){paused=true;tok++;try{ss.cancel()}catch(e){}upd()}else{paused=false;say()}}
function show(){if(bar)bar.classList.add('ls-on');upd()}
function upd(){if(!bar)return;var l=L(),b=bar.querySelector('.ls-main');b.textContent=(on?(paused?UI.play[l]:UI.pause[l]):'')||UI.btn[l];
 bar.querySelector('.ls-c').textContent=on?(Math.min(i+1,q.length)+' '+UI.of[l]+' '+q.length):'';var s=bar.querySelector('.ls-sp');s.textContent=rate+'x';
 var sb=bar.querySelector('.ls-sel');var has=((window.getSelection?window.getSelection()+'':'').trim().length>3);sb.style.display=(!on&&has)?'':'none';bar.querySelector('.ls-st').style.display=on?'':'none';bar.querySelector('.ls-sp').style.display=on?'':'none'}
function css(){if(document.getElementById('ls-css'))return;var s=document.createElement('style');s.id='ls-css';s.textContent=
'#lsBar{display:flex;align-items:center;gap:8px;margin:0 0 10px;flex-wrap:wrap}#lsBar button{border:1px solid #cfd8e6;background:#fff;color:#0c1829;border-radius:999px;padding:9px 16px;min-height:42px;font:800 14px Mukta,system-ui,sans-serif;cursor:pointer}#lsBar .ls-main{background:linear-gradient(135deg,#0c1829,#16304f);color:#fff;border-color:#0c1829}#lsBar.ls-on .ls-main{background:#f4b500;color:#0c1829;border-color:#f4b500;min-width:52px;font-size:18px}#lsBar .ls-c{font:700 13px Mukta,system-ui,sans-serif;color:#5b6779;margin-left:auto}#lsBar .ls-sel{background:#fff4d1;border-color:#f4b500}'+
'.ls-hl{outline:3px solid #f4b500!important;outline-offset:3px;border-radius:6px;background:rgba(244,181,0,.14)!important;transition:background .2s}html.app #lsBar{margin-bottom:6px}';document.head.appendChild(s)}
function mount(){var hub=document.getElementById('ppiHub');if(!hub)return;css();if(bar&&document.body.contains(bar)){if(!on)upd();return}
 bar=document.createElement('div');bar.id='lsBar';bar.className='no-print';bar.setAttribute('role','group');bar.setAttribute('aria-label','Listen');
 bar.innerHTML='<button type="button" class="ls-main"></button><button type="button" class="ls-st" aria-label="Stop"></button><button type="button" class="ls-sp" aria-label="Speed"></button><button type="button" class="ls-sel"></button><span class="ls-c" aria-live="polite"></span>';
 hub.insertAdjacentElement('afterend',bar);
 bar.querySelector('.ls-main').onclick=function(){if(!on)start();else pauseToggle()};
 bar.querySelector('.ls-st').onclick=function(){stop()};
 bar.querySelector('.ls-sp').onclick=function(){var r=[0.8,1,1.25,1.5,1.8],k=(r.indexOf(rate)+1)%r.length;rate=r[k];upd();if(on&&!paused){tok++;ss.cancel();say()}};
 bar.querySelector('.ls-sel').onclick=start;bar.querySelector('.ls-sel').textContent=UI.sel[L()];bar.querySelector('.ls-st').textContent=UI.stop[0];upd()}

function inline(){document.querySelectorAll('#p'+tab()+' button').forEach(function(b){if(/Print|Save PDF|प्रिंट/i.test(b.textContent)&&!b.parentNode.querySelector('.ls-inl')){var n=document.createElement('button');n.type='button';n.className=b.className+' ls-inl no-print';n.textContent=UI.short[L()];n.style.cssText='background:#f4b500;color:#0c1829;border-color:#f4b500';n.onclick=function(e){e.stopPropagation();if(on)stop();else start()};b.parentNode.insertBefore(n,b)}})}
var lastTab=null,lastL=null;function tick(){mount();inline();if(!bar)return;var t=tab(),l=L();if(on&&t!==lastTab)stop();if(l!==lastL){lastL=l;bar.querySelector('.ls-sel').textContent=UI.sel[l];if(on){stop()}upd()}lastTab=t}
function init(){var t=0;new MutationObserver(function(){clearTimeout(t);t=setTimeout(tick,100)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});tick();
 document.addEventListener('selectionchange',function(){if(!on)upd()});document.addEventListener('visibilitychange',function(){if(document.hidden&&on&&!paused)pauseToggle()});window.addEventListener('pagehide',function(){try{ss.cancel()}catch(e){}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.ppiListen={start:start,stop:stop};
})();
