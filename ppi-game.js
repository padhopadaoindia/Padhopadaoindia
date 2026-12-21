/* Padhopadao India: Line Stop Challenge. A live SPC game: watch a process, stop the line the moment it goes out of control. */
(function(){
var UI={
 card:['Line Stop Challenge','लाइन स्टॉप चैलेंज','Line Stop Challenge'],
 sub:['Live process chalu hai. Jaise hi lage ki process out of control gaya, STOP dabao. Kitni jaldi pakadte ho?','लाइव प्रोसेस चालू है। जैसे ही लगे कि प्रोसेस आउट ऑफ़ कंट्रोल हो गया, STOP दबाओ। कितनी जल्दी पकड़ते हो?','A live process is running. Hit STOP the moment you think it went out of control. How fast can you catch it?'],
 play:['Khelo','खेलो','Play'],best:['Best','बेस्ट','Best'],
 round:['Round','राउंड','Round'],stop:['⛔ STOP LINE','⛔ लाइन रोको','⛔ STOP LINE'],
 hint:['Points UCL/LCL ke beech theek hain. Pattern badle to STOP.','पॉइंट्स UCL/LCL के बीच ठीक हैं। पैटर्न बदले तो STOP।','Points inside UCL/LCL are fine. Stop when the pattern changes.'],
 fa:['Galat alarm! Process abhi theek thi.','गलत अलार्म! प्रोसेस अभी ठीक थी।','False alarm! The process was still fine.'],
 miss:['Miss! Process kharab ho gayi aur aapne roka nahi.','मिस! प्रोसेस ख़राब हो गई और आपने रोका नहीं।','Missed! The process went bad and you did not stop it.'],
 good:['Shabaash! Sahi time par roka.','शाबाश! सही समय पर रोका।','Great catch!'],
 shift:{m:['Mean shift: poori process ek taraf khisak gayi','मीन शिफ़्ट: पूरी प्रोसेस एक तरफ़ खिसक गई','Mean shift: the whole process moved to one side'],t:['Trend: process dheere dheere upar/neeche ja rahi thi','ट्रेंड: प्रोसेस धीरे-धीरे ऊपर/नीचे जा रही थी','Trend: the process was drifting up or down'],v:['Variation badh gayi: points zyada failne lage','वेरिएशन बढ़ गया: पॉइंट्स ज़्यादा फैलने लगे','Variation increased: points started spreading']},
 started:['Problem shuru hui: point','समस्या शुरू हुई: पॉइंट','Problem began at point'],stoppedAt:['Aapne roka: point','आपने रोका: पॉइंट','You stopped at point'],rule:['Rule alarm bajta: point','नियम अलार्म बजता: पॉइंट','A rule alarm would fire at point'],
 total:['Total score','कुल स्कोर','Total score'],again:['Phir se','फिर से','Play again'],close:['Band karo','बंद करो','Close'],next:['Agla round','अगला राउंड','Next round'],
 learn:['Seekho: Control Chart me 3 rules: (1) point 3σ ke bahar, (2) 3 me se 2 point 2σ ke bahar ek taraf, (3) 8 point lagatar ek taraf.','सीखो: कंट्रोल चार्ट के 3 नियम: (1) पॉइंट 3σ के बाहर, (2) 3 में से 2 पॉइंट 2σ के बाहर एक तरफ़, (3) 8 पॉइंट लगातार एक तरफ़।','Learn: 3 control chart rules: (1) a point beyond 3σ, (2) 2 of 3 points beyond 2σ on one side, (3) 8 points in a row on one side.'],
 pts:['pts','अंक','pts']
};
function L(){try{return typeof S.l==='number'?S.l:0}catch(e){return 0}}
function gv(k,d){try{return JSON.parse(localStorage.getItem(k)||d)}catch(e){return JSON.parse(d)}}
function rn(){var u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
var CL=50,SG=2,N=48,ov,st;
function ruleAt(a,i){ // first rule fired at index i
 var z=(a[i]-CL)/SG;if(Math.abs(z)>3)return 1;
 if(i>=2){var w=a.slice(i-2,i+1).map(function(x){return(x-CL)/SG}),up=w.filter(function(x){return x>2}).length,dn=w.filter(function(x){return x<-2}).length;if(up>=2||dn>=2)return 2}
 if(i>=7){var w2=a.slice(i-7,i+1).map(function(x){return x-CL});if(w2.every(function(x){return x>0})||w2.every(function(x){return x<0}))return 3}
 return 0}
function mk(){var kind=['m','t','v'][Math.floor(Math.random()*3)],at=14+Math.floor(Math.random()*14),dir=Math.random()<.5?1:-1,a=[];
 for(var i=0;i<N;i++){var m=CL,s=SG;if(i>=at){if(kind==='m')m=CL+dir*1.8*SG;else if(kind==='t')m=CL+dir*(i-at+1)*.22*SG;else s=SG*2.2}a.push(+(m+rn()*s).toFixed(2))}
 var det=-1;for(var j=at;j<N;j++){if(ruleAt(a,j)){det=j;break}}return{a:a,kind:kind,at:at,det:det}}
function css(){if(document.getElementById('gm-css'))return;var s=document.createElement('style');s.id='gm-css';s.textContent=
'.gm-card{display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,#0c1829,#1b2f55);color:#fff;border-radius:20px;padding:16px;margin:0 0 16px;border:1px solid rgba(244,181,0,.4);box-shadow:0 12px 28px -16px rgba(12,24,41,.7)}.gm-card .gm-i{flex:none;width:64px;height:64px;border-radius:18px;background:#fff;display:grid;place-items:center}.gm-card .gm-i svg{width:48px;height:48px}.gm-card b{display:block;font:800 20px Baloo 2,Mukta,system-ui,sans-serif;line-height:1.15}.gm-card small{display:block;color:#cfd9e8;font-size:13px;line-height:1.4;margin:3px 0 8px}.gm-card button{background:#f4b500;color:#0c1829;border:0;border-radius:999px;padding:9px 18px;min-height:40px;font:800 14px Mukta,system-ui,sans-serif;cursor:pointer}.gm-card em{font-style:normal;color:#f4b500;font-weight:700;font-size:12.5px;margin-left:10px}'+
'#ppiGm{position:fixed;inset:0;z-index:9999;background:rgba(12,24,41,.72);display:flex;align-items:flex-end;justify-content:center}#ppiGm .gm-b{background:#f4f7fb;width:100%;max-width:560px;max-height:96vh;overflow:auto;border-radius:22px 22px 0 0;padding:14px 14px calc(16px + env(safe-area-inset-bottom,0px))}@media(min-width:700px){#ppiGm{align-items:center}#ppiGm .gm-b{border-radius:22px}}'+
'.gm-h{display:flex;align-items:center;gap:10px;margin-bottom:10px}.gm-h img{width:40px;height:40px;border-radius:50%;background:#fff;padding:2px}.gm-h b{font:800 18px Baloo 2,Mukta,system-ui,sans-serif;color:#0c1829;line-height:1.1}.gm-h small{display:block;color:#5b6779;font-size:12px}.gm-x{margin-left:auto;width:38px;height:38px;border:0;border-radius:10px;background:#e5e9f0;font-size:20px;cursor:pointer}'+
'.gm-st{display:flex;justify-content:space-between;font:700 13px Mukta,system-ui,sans-serif;color:#33425a;margin:2px 2px 6px}.gm-cv{background:#fff;border:1px solid #dfe5da;border-radius:16px;padding:8px}.gm-cv svg{display:block;width:100%;height:auto}'+
'.gm-stop{display:block;width:100%;margin-top:10px;background:#cf2f35;color:#fff;border:0;border-radius:16px;min-height:64px;font:800 24px Baloo 2,Mukta,system-ui,sans-serif;letter-spacing:.04em;cursor:pointer;box-shadow:0 10px 20px -10px rgba(207,47,53,.9)}.gm-stop:active{transform:scale(.98)}.gm-hint{text-align:center;color:#5b6779;font-size:12.5px;margin:8px 0 0}'+
'.gm-r{margin-top:10px;background:#fff;border:1px solid #dfe5da;border-radius:16px;padding:12px 14px}.gm-r h4{margin:0 0 4px;font:800 18px Baloo 2,Mukta,system-ui,sans-serif}.gm-r p{margin:4px 0;font-size:14px;line-height:1.45;color:#1e293b}.gm-r .gm-s{font:800 30px Baloo 2,Mukta,system-ui,sans-serif;color:#2f8a1f}.gm-r .gm-l{font-size:12.5px;color:#5b6779;border-top:1px dashed #cfd8e6;margin-top:8px;padding-top:8px}.gm-go{display:block;width:100%;margin-top:10px;background:#16a34a;color:#fff;border:0;border-radius:14px;min-height:50px;font:800 16px Mukta,system-ui,sans-serif;cursor:pointer}';
document.head.appendChild(s)}
function svg(a,n,flag){var W=320,H=170,x0=10,dx=(W-20)/(N-1),Y=function(v){return H/2-(v-CL)/SG*17};
 var o='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="control chart">';
 [[3,'#cf2f35','UCL'],[-3,'#cf2f35','LCL']].forEach(function(l){o+='<line x1="0" x2="'+W+'" y1="'+Y(CL+l[0]*SG)+'" y2="'+Y(CL+l[0]*SG)+'" stroke="'+l[1]+'" stroke-dasharray="6 4" stroke-width="1.5"/><text x="4" y="'+(Y(CL+l[0]*SG)-3)+'" font-size="9" font-weight="700" fill="'+l[1]+'">'+l[2]+'</text>'});
 o+='<line x1="0" x2="'+W+'" y1="'+Y(CL)+'" y2="'+Y(CL)+'" stroke="#2f8a1f" stroke-width="1.5"/>';
 var pts=[];for(var i=0;i<n;i++)pts.push((x0+i*dx).toFixed(1)+','+Math.max(4,Math.min(H-4,Y(a[i]))).toFixed(1));
 if(pts.length>1)o+='<polyline points="'+pts.join(' ')+'" fill="none" stroke="#16304f" stroke-width="2"/>';
 for(var k=0;k<n;k++){var p=pts[k].split(',');var out=Math.abs(a[k]-CL)>3*SG;o+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(k===n-1?4.5:3)+'" fill="'+(out?'#cf2f35':'#16304f')+'"/>'}
 if(flag){var fx=x0+flag.at*dx;o+='<line x1="'+fx+'" x2="'+fx+'" y1="0" y2="'+H+'" stroke="#b86a00" stroke-width="1.5" stroke-dasharray="3 3"/><text x="'+(fx+3)+'" y="12" font-size="9" font-weight="700" fill="#b86a00">Problem</text>';if(flag.stop!=null){var sx=x0+flag.stop*dx;o+='<line x1="'+sx+'" x2="'+sx+'" y1="0" y2="'+H+'" stroke="#cf2f35" stroke-width="2"/><text x="'+(sx+3)+'" y="24" font-size="9" font-weight="700" fill="#cf2f35">STOP</text>'}}
 return o+'</svg>'}
function close(){if(st&&st.t)clearInterval(st.t);if(ov){ov.remove();ov=null}document.documentElement.style.overflow=''}
function open(){css();close();var l=L();st={rd:1,tot:0,tm:0};ov=document.createElement('div');ov.id='ppiGm';ov.className='no-print';ov.setAttribute('role','dialog');ov.setAttribute('aria-label',UI.card[l]);
 ov.innerHTML='<div class="gm-b"></div>';ov.addEventListener('click',function(e){if(e.target===ov)close()});document.body.appendChild(ov);document.documentElement.style.overflow='hidden';round()}
function hdr(){var l=L();return '<div class="gm-h"><img src="logo.png" alt="Padhopadao India" width="40" height="40"><div><b>'+UI.card[l]+'</b><small>Padhopadao India · Quality Gyan</small></div><button type="button" class="gm-x" aria-label="'+UI.close[l]+'" data-a="x">&times;</button></div>'}
function round(){var l=L(),b=ov.querySelector('.gm-b');var g=mk();st.g=g;st.n=3;st.done=0;
 b.innerHTML=hdr()+'<div class="gm-st"><span>'+UI.round[l]+' '+st.rd+'/3</span><span>'+UI.total[l]+': '+st.tot+'</span></div><div class="gm-cv" id="gmCv">'+svg(g.a,3)+'</div><button type="button" class="gm-stop" data-a="stop">'+UI.stop[l]+'</button><p class="gm-hint">'+UI.hint[l]+'</p><div id="gmR"></div>';
 b.onclick=function(e){var a=e.target.closest('[data-a]');if(!a)return;var k=a.getAttribute('data-a');if(k==='x')close();else if(k==='stop')halt();else if(k==='next'){st.rd++;round()}else if(k==='again'){open()}};
 clearInterval(st.t);st.t=setInterval(function(){st.n++;ov.querySelector('#gmCv').innerHTML=svg(g.a,st.n);if(st.n>=N)halt(1)},650)}
function halt(auto){if(st.done)return;st.done=1;clearInterval(st.t);var l=L(),g=st.g,stop=st.n-1,sc=0,head,cls;
 if(auto){head=UI.miss[l]}else if(stop<g.at){head=UI.fa[l]}else{var d=stop-g.at;sc=Math.max(10,100-d*7);head=UI.good[l]}
 if(auto)sc=0;st.tot+=sc;
 ov.querySelector('#gmCv').innerHTML=svg(g.a,N,{at:g.at,stop:auto?null:stop});
 var b=ov.querySelector('.gm-b');b.querySelector('.gm-stop').style.display='none';b.querySelector('.gm-hint').style.display='none';
 var last=st.rd>=3,best=gv('ppiLSbest','0');if(last&&st.tot>best){best=st.tot;try{localStorage.setItem('ppiLSbest',JSON.stringify(best))}catch(e){}if(window.ppiAddXP)window.ppiAddXP(Math.min(30,Math.round(st.tot/10)))}
 b.querySelector('#gmR').innerHTML='<div class="gm-r"><h4>'+head+'</h4><div class="gm-s">+'+sc+' '+UI.pts[l]+'</div><p>'+UI.shift[g.kind][l]+'. '+UI.started[l]+' <b>'+(g.at+1)+'</b>'+(auto?'':'. '+UI.stoppedAt[l]+' <b>'+(stop+1)+'</b>')+(g.det>=0?'. '+UI.rule[l]+' <b>'+(g.det+1)+'</b>.':'.')+'</p><div class="gm-l">'+UI.learn[l]+'</div></div><button type="button" class="gm-go" data-a="'+(last?'again':'next')+'">'+(last?UI.total[l]+': '+st.tot+' · '+UI.again[l]:UI.next[l])+'</button>'}
function mount(){var p5=document.getElementById('p5');if(!p5)return;var g=p5.querySelector('#qsGrid');if(!g)return;var l=L(),old=p5.querySelector('.gm-card');if(old&&old.getAttribute('data-l')==l&&old.previousElementSibling&&old.previousElementSibling.id==='qsGrid')return;if(old)old.remove();css();
 var c=document.createElement('section');c.className='gm-card no-print';c.setAttribute('data-l',l);var bs=gv('ppiLSbest','0');
 c.innerHTML='<div class="gm-i"><svg viewBox="0 0 48 48" aria-hidden="true"><line x1="2" x2="46" y1="14" y2="14" stroke="#cf2f35" stroke-dasharray="4 3" stroke-width="2"/><line x1="2" x2="46" y1="34" y2="34" stroke="#cf2f35" stroke-dasharray="4 3" stroke-width="2"/><polyline points="3,26 12,22 20,28 28,20 36,9 45,6" fill="none" stroke="#16304f" stroke-width="3"/><circle cx="45" cy="6" r="4" fill="#cf2f35"/></svg></div><div><b>🎮 '+UI.card[l]+'</b><small>'+UI.sub[l]+'</small><button type="button">'+UI.play[l]+' &rarr;</button>'+(bs>0?'<em>'+UI.best[l]+': '+bs+'</em>':'')+'</div>';
 c.querySelector('button').onclick=open;g.insertAdjacentElement('afterend',c)}
var q=0;function tick(){clearTimeout(q);q=setTimeout(mount,80)}
function init(){tick();new MutationObserver(tick).observe(document.body,{childList:true,subtree:true});window.ppiLineStop=open}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
