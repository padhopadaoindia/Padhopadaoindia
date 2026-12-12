/* Padhopadao India: 3D "Projection Lab" - First Angle vs Third Angle (home page). */
(function(){
var S_=34,mode='third',rx=-22,ry=-32,spin=false,qd=null;
var VX=[[0,0,0],[1,0,0],[2,0,0],[0,0,1],[1,0,1],[2,0,1],[0,1,0],[0,2,0],[2,1,1]]; // [x,y,depth] depth 0 = front
var has=function(x,y,d){return VX.some(function(v){return v[0]===x&&v[1]===y&&v[2]===d})};
var T={
 h:['3D Projection Lab: First Angle vs Third Angle','3D प्रोजेक्शन लैब: फर्स्ट एंगल बनाम थर्ड एंगल','3D Projection Lab: First Angle vs Third Angle'],
 sub:['Block ko ghumao (ungli ya mouse se drag karo) aur dekho plane kahan lagta hai.','ब्लॉक को घुमाओ (उंगली या माउस से ड्रैग करो) और देखो प्लेन कहाँ लगता है।','Drag the block to rotate it and see where the projection plane sits.'],
 fa:['First Angle','फर्स्ट एंगल','First Angle'],ta:['Third Angle','थर्ड एंगल','Third Angle'],
 spin:['Ghumao','घुमाओ','Spin'],reset:['Reset','रीसेट','Reset'],
 f:['Front','फ्रंट','Front'],t:['Top','टॉप','Top'],r:['Right','राइट','Right'],
 d1:['Viewer → Object → Plane. Object plane ke peeche rehta hai, isliye Top view Front ke NEECHE aur Right view Front ke BAAYE (left) banta hai. India (BIS) aur Europe me aam hai.','व्यूअर → ऑब्जेक्ट → प्लेन। ऑब्जेक्ट प्लेन के पीछे रहता है, इसलिए टॉप व्यू फ्रंट के नीचे और राइट व्यू फ्रंट के बाईं तरफ बनता है। भारत (BIS) और यूरोप में आम है।','Viewer → Object → Plane. The object sits behind the plane, so the Top view goes BELOW the Front and the Right view goes to the LEFT of it. Common in India (BIS) and Europe.'],
 d3:['Viewer → Plane → Object. Plane glass ki tarah beech me hai, isliye Top view Front ke UPAR aur Right view Front ke DAAYE (right) banta hai. USA aur Canada (ASME) me aam hai.','व्यूअर → प्लेन → ऑब्जेक्ट। प्लेन शीशे की तरह बीच में है, इसलिए टॉप व्यू फ्रंट के ऊपर और राइट व्यू फ्रंट के दाईं तरफ बनता है। USA और कनाडा (ASME) में आम है।','Viewer → Plane → Object. The plane is like glass in between, so the Top view goes ABOVE the Front and the Right view goes to the RIGHT of it. Common in the USA and Canada (ASME).'],
 sym:['Projection symbol','प्रोजेक्शन सिंबल','Projection symbol'],
 tip:['Yaad rakho: drawing ka angle title block me symbol se pata chalta hai. Dono mix mat karo, warna part ulta ban jayega.','याद रखो: ड्रॉइंग का एंगल टाइटल ब्लॉक के सिंबल से पता चलता है। दोनों को मिक्स मत करो, वरना पार्ट उल्टा बन जाएगा।','Remember: the title block symbol tells you the angle. Never mix them up, or the part gets made mirrored.'],
 q:['Mini quiz','मिनी क्विज़','Mini quiz'],
 ok:['Sahi!','सही!','Correct!'],no:['Galat. Dobara socho.','गलत। फिर से सोचो।','Not quite. Think again.'],
 done:['Quiz poora! Aaj ke XP mil gaye.','क्विज़ पूरा! आज के XP मिल गए।','Quiz done! Today\'s XP added.'],
 qs:[
  [['First angle me Top view kahan banta hai?','फर्स्ट एंगल में टॉप व्यू कहाँ बनता है?','Where does the Top view go in first angle?'],['Front ke neeche','फ्रंट के नीचे','Below the Front'],['Front ke upar','फ्रंट के ऊपर','Above the Front'],['Front ke right me','फ्रंट के दाईं तरफ','Right of the Front']],
  [['Third angle me Right view kahan aata hai?','थर्ड एंगल में राइट व्यू कहाँ आता है?','Where does the Right view go in third angle?'],['Front ke right me','फ्रंट के दाईं तरफ','Right of the Front'],['Front ke left me','फ्रंट के बाईं तरफ','Left of the Front'],['Front ke neeche','फ्रंट के नीचे','Below the Front']],
  [['Drawing kaun sa angle hai, kaise pata chalta hai?','ड्रॉइंग कौन सा एंगल है, कैसे पता चलता है?','How do you know which angle a drawing uses?'],['Title block ka projection symbol','टाइटल ब्लॉक का प्रोजेक्शन सिंबल','Projection symbol in the title block'],['Paper ke size se','पेपर के साइज़ से','From the paper size'],['Scale se','स्केल से','From the scale']]
 ]
};
function L(){try{return(window.S&&typeof S.l==='number')?S.l:0}catch(e){return 0}}
function t(k){var a=T[k];return a[L()]||a[0]}
function tq(a){return a[L()]||a[0]}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}

/* ---------- 3D scene ---------- */
function cube(x,y,d){
 var c=document.createElement('div');c.className='pj-c';
 c.style.transform='translate3d('+((x-1)*S_)+'px,'+(-(y-1)*S_)+'px,'+((0.5-d)*S_)+'px)';
 var F=[['f',0,-1,'rotateY(0deg)'],['b',0,1,'rotateY(180deg)'],['r',1,0,'rotateY(90deg)'],['l',-1,0,'rotateY(-90deg)'],['u','y',1,'rotateX(90deg)'],['dn','y',-1,'rotateX(-90deg)']];
 var nb={f:[x,y,d-1],b:[x,y,d+1],r:[x+1,y,d],l:[x-1,y,d],u:[x,y+1,d],dn:[x,y-1,d]};
 Object.keys(nb).forEach(function(k){var n=nb[k];if(has(n[0],n[1],n[2]))return;var f=document.createElement('div');f.className='pj-f pj-'+k;
  var tr={f:'translateZ('+S_/2+'px)',b:'rotateY(180deg) translateZ('+S_/2+'px)',r:'rotateY(90deg) translateZ('+S_/2+'px)',l:'rotateY(-90deg) translateZ('+S_/2+'px)',u:'rotateX(90deg) translateZ('+S_/2+'px)',dn:'rotateX(-90deg) translateZ('+S_/2+'px)'}[k];
  f.style.transform=tr;c.appendChild(f)});
 return c}

/* ---------- 2D views ---------- */
var COL={f:['#cfe9c6','#8fcf7d'],t:['#cfe6f3','#8fc3e3'],r:['#f7e2b8','#ecc072']};
function matrix(kind){var m=[],i,j;
 if(kind==='f'){for(j=0;j<3;j++){m[j]=[];for(i=0;i<3;i++){var y=2-j,best=null;VX.forEach(function(v){if(v[0]===i&&v[1]===y&&(best===null||v[2]<best))best=v[2]});m[j][i]=best}}}
 if(kind==='t'){for(j=0;j<2;j++){m[j]=[];for(i=0;i<3;i++){var d=1-j,best=null;VX.forEach(function(v){if(v[0]===i&&v[2]===d&&(best===null||v[1]>best))best=v[1]});m[j][i]=best===null?null:2-best}}}
 if(kind==='r'){for(j=0;j<3;j++){m[j]=[];for(i=0;i<2;i++){var y=2-j,best=null;VX.forEach(function(v){if(v[2]===i&&v[1]===y&&(best===null||v[0]>best))best=v[0]});m[j][i]=best===null?null:2-best}}}
 return m}
function viewSvg(kind,c,ox,oy){var m=matrix(kind),R=m.length,C=m[0].length,s='',max=2,i,j,v;
 for(j=0;j<R;j++)for(i=0;i<C;i++){v=m[j][i];if(v===null)continue;var k=Math.min(1,v/max);s+='<rect x="'+(ox+i*c)+'" y="'+(oy+j*c)+'" width="'+c+'" height="'+c+'" fill="'+(k<=0?COL[kind][0]:k<1?COL[kind][0]:COL[kind][1])+'"/>'}
 function ln(x1,y1,x2,y2,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#0f1b2d" stroke-width="'+w+'" stroke-linecap="round"/>'}
 function g(a,b){return (a<0||b<0||a>=R||b>=C)?null:m[a][b]}
 for(j=0;j<R;j++)for(i=0;i<=C;i++){var L_=g(j,i-1),R_=g(j,i);if(L_===null&&R_===null||(L_===undefined&&R_===undefined))continue;
  var a=L_==null?null:L_,b=R_==null?null:R_;if(i===0)a=null;if(i===C)b=null;if(a===null&&b===null)continue;if(a===null||b===null)s+=ln(ox+i*c,oy+j*c,ox+i*c,oy+(j+1)*c,2.4);else if(a!==b)s+=ln(ox+i*c,oy+j*c,ox+i*c,oy+(j+1)*c,1.3)}
 for(i=0;i<C;i++)for(j=0;j<=R;j++){var a=j===0?null:m[j-1][i],b=j===R?null:m[j][i];if(a===null&&b===null)continue;if(a===null||b===null)s+=ln(ox+i*c,oy+j*c,ox+(i+1)*c,oy+j*c,2.4);else if(a!==b)s+=ln(ox+i*c,oy+j*c,ox+(i+1)*c,oy+j*c,1.3)}
 return s}
function symbol(first){ // truncated cone + concentric circles; first angle: cone left, circles right; third: circles left, cone right
 var cone='<g><path d="M0 8 L34 0 L34 32 L0 24 Z" fill="#fff" stroke="#0f1b2d" stroke-width="1.6" stroke-linejoin="round"/><line x1="-4" y1="16" x2="38" y2="16" stroke="#0f1b2d" stroke-width=".8" stroke-dasharray="6 2 1 2"/></g>';
 var circ='<g><circle cx="16" cy="16" r="16" fill="#fff" stroke="#0f1b2d" stroke-width="1.6"/><circle cx="16" cy="16" r="9" fill="#fff" stroke="#0f1b2d" stroke-width="1.6"/><line x1="-4" y1="16" x2="36" y2="16" stroke="#0f1b2d" stroke-width=".8" stroke-dasharray="6 2 1 2"/><line x1="16" y1="-4" x2="16" y2="36" stroke="#0f1b2d" stroke-width=".8" stroke-dasharray="6 2 1 2"/></g>';
 return first?'<g transform="translate(0,0)">'+cone+'</g><g transform="translate(48,0)">'+circ+'</g>':'<g transform="translate(0,0)">'+circ+'</g><g transform="translate(40,0)">'+cone+'</g>'}

/* ---------- build card ---------- */
function build(){
 var c=document.createElement('div');c.className='c2 pj no-print';c.id='pjLab';
 var c24=24,pos={third:{f:[74,74],t:[74,10],r:[162,74]},first:{f:[74,74],t:[74,162],r:[10,74]}};
 var sheet='<svg class="pj-sheet" viewBox="0 0 300 226" role="img" aria-label="Orthographic views"><rect x="1" y="1" width="298" height="224" rx="10" fill="#fff" stroke="#dfe5da" stroke-width="2"/>'+
  '<g class="pj-v" data-v="f">'+viewSvg('f',c24,0,0)+'</g><g class="pj-v" data-v="t">'+viewSvg('t',c24,0,0)+'</g><g class="pj-v" data-v="r">'+viewSvg('r',c24,0,0)+'</g>'+
  '<g class="pj-sym" id="pjSym" transform="translate(206,166)"></g></svg>';
 c.innerHTML='<div class="lb2">🧊 '+t('h')+'</div><p class="pj-sub">'+t('sub')+'</p>'+
  '<div class="pj-seg" role="group"><button type="button" data-m="first">'+t('fa')+'</button><button type="button" data-m="third">'+t('ta')+'</button></div>'+
  '<div class="pj-stage" id="pjStage" aria-label="3D model"><div class="pj-world" id="pjWorld"><div class="pj-obj" id="pjObj"></div><div class="pj-pl pj-vp" id="pjVP"><span>VP</span></div><div class="pj-pl pj-hp" id="pjHP"><span>HP</span></div></div></div>'+
  '<div class="row pj-act"><button class="btn alt" type="button" data-a="spin">🔄 '+t('spin')+'</button><button class="btn alt" type="button" data-a="reset">↺ '+t('reset')+'</button></div>'+
  '<div class="pj-legend"><i class="f"></i>'+t('f')+' <i class="t"></i>'+t('t')+' <i class="r"></i>'+t('r')+'</div>'+sheet+
  '<p class="pj-note" id="pjNote"></p><p class="pj-tip">💡 '+t('tip')+'</p><div id="pjQ"></div>';
 // object
 var obj=c.querySelector('#pjObj');VX.forEach(function(v){obj.appendChild(cube(v[0],v[1],v[2]))});
 // plane contents
 var vp=c.querySelector('#pjVP'),hp=c.querySelector('#pjHP'),P=5*S_;
 vp.insertAdjacentHTML('beforeend','<svg viewBox="0 0 '+P+' '+P+'" width="'+P+'" height="'+P+'">'+viewSvg('f',S_,S_,S_)+'</svg>');
 hp.insertAdjacentHTML('beforeend','<svg viewBox="0 0 '+P+' '+P+'" width="'+P+'" height="'+P+'">'+viewSvg('t',S_,S_,1.5*S_)+'</svg>');
 [vp,hp].forEach(function(e){e.style.width=e.style.height=P+'px';e.style.left=e.style.top=(-P/2)+'px'});
 c._pos=pos;return c}

function apply(c){
 var first=mode==='first',pos=c._pos[mode],G=1.8*S_;
 c.querySelectorAll('.pj-v').forEach(function(g){var p=pos[g.dataset.v];g.style.transform='translate('+p[0]+'px,'+p[1]+'px)'});
 c.querySelector('#pjSym').innerHTML=symbol(first);
 c.querySelector('#pjVP').style.transform='translate3d(0,0,'+(first?-G:G)+'px)';
 c.querySelector('#pjHP').style.transform='translate3d(0,'+(first?2.3*S_:-2.3*S_)+'px,0) rotateX(90deg)';
 c.querySelector('#pjNote').innerHTML='<b>'+t(first?'fa':'ta')+':</b> '+t(first?'d1':'d3');
 c.querySelectorAll('.pj-seg button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===mode)});
 c.classList.toggle('is-first',first)}
function rot(c){var w=c.querySelector('#pjWorld');if(w)w.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)'}

function quiz(c){var box=c.querySelector('#pjQ');if(!box)return;
 if(!qd)qd={i:0,sc:0,fin:false};
 if(qd.fin){box.innerHTML='<div class="pj-q"><b>🧠 '+t('q')+'</b><p>'+t('done')+' ('+qd.sc+'/3)</p><button class="btn alt" type="button" data-a="qr">↺ '+t('reset')+'</button></div>';return}
 var q=T.qs[qd.i];var opts=[1,2,3].map(function(k){return '<button class="pj-opt" type="button" data-k="'+k+'">'+tq(q[k])+'</button>'}).join('');
 box.innerHTML='<div class="pj-q"><b>🧠 '+t('q')+' '+(qd.i+1)+'/3</b><p>'+tq(q[0])+'</p>'+opts+'<div class="pj-m" id="pjM" role="status"></div></div>'}

function ensureCss(){if(document.getElementById('pj-css'))return;var st=document.createElement('style');st.id='pj-css';st.textContent=
'.pj{background:#fff;border:1px solid #dfe5da;border-radius:14px;padding:16px}.pj-sub{margin:4px 0 10px;color:#5b6779;font-size:14px}'+
'.pj-seg{display:flex;gap:6px;margin-bottom:8px}.pj-seg button{flex:1;appearance:none;border:2px solid #dfe5da;background:#fff;color:#0f1b2d;border-radius:10px;padding:10px 6px;font:700 15px Mukta,system-ui,sans-serif;cursor:pointer;min-height:44px}.pj-seg button[aria-pressed=true]{background:#2f8a1f;border-color:#2f8a1f;color:#fff}'+
'.pj-stage{height:300px;perspective:900px;display:flex;align-items:center;justify-content:center;overflow:hidden;border-radius:12px;background:linear-gradient(#f3f9ef,#e8f1f8);touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}.pj-stage:active{cursor:grabbing}'+
'.pj-world{position:relative;width:0;height:0;transform-style:preserve-3d;transform:rotateX(-22deg) rotateY(-32deg)}.pj-obj,.pj-c{position:absolute;left:0;top:0;transform-style:preserve-3d}'+
'.pj-c{width:0;height:0}.pj-f{position:absolute;width:34px;height:34px;left:-17px;top:-17px;border:1.5px solid #0f1b2d;box-sizing:border-box;backface-visibility:hidden}'+
'.pj-f{background:#5fb049}.pj-u{background:#9bdc88}.pj-r,.pj-l{background:#3f8a2f}.pj-b,.pj-dn{background:#357a28}'+
'.pj-pl{position:absolute;box-sizing:border-box;transition:transform .9s cubic-bezier(.4,.1,.2,1);pointer-events:none;border:2px dashed #0b78b0;background:rgba(11,120,176,.10)}.pj-pl svg{display:block;width:100%;height:100%}.pj-pl span{position:absolute;left:6px;top:4px;font:800 11px Mukta,system-ui,sans-serif;color:#0b78b0}.pj-hp{border-color:#b86a00;background:rgba(184,106,0,.10)}.pj-hp span{color:#b86a00}'+
'.pj-act{gap:8px;margin:10px 0}.pj-legend{display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:13px;font-weight:600;margin:6px 0}.pj-legend i{width:14px;height:14px;border-radius:3px;border:1.5px solid #0f1b2d;display:inline-block;margin-left:8px}.pj-legend i:first-child{margin-left:0}.pj-legend .f{background:#cfe9c6}.pj-legend .t{background:#cfe6f3}.pj-legend .r{background:#f7e2b8}'+
'.pj-sheet{display:block;width:100%;max-width:440px;margin:6px auto 0}.pj-v,.pj-sym{transition:transform .9s cubic-bezier(.4,.1,.2,1)}'+
'.pj-note{background:#e6f3e1;border-radius:10px;padding:10px 12px;margin:10px 0 6px;font-size:14.5px}.pj-tip{background:#fbefd9;border-radius:10px;padding:10px 12px;margin:6px 0;font-size:14px;color:#6b3f00}'+
'.pj-q{border-top:1px solid #dfe5da;margin-top:12px;padding-top:10px}.pj-q p{margin:6px 0 8px;font-weight:600}.pj-opt{display:block;width:100%;text-align:left;margin:6px 0;padding:11px 12px;border:2px solid #dfe5da;border-radius:10px;background:#fff;font:inherit;color:#0f1b2d;cursor:pointer;min-height:44px}.pj-opt:hover{border-color:#2f8a1f}.pj-opt.ok{border-color:#2f8a1f;background:#e6f3e1}.pj-opt.bad{border-color:#cf2f35;background:#fbe5e6}.pj-m{min-height:20px;font-size:14px;margin-top:4px}'+
'@media(prefers-reduced-motion:reduce){.pj-pl,.pj-v,.pj-sym{transition:none}}';document.head.appendChild(st)}

var spinT=null;
function mount(){var p5=document.getElementById('p5');if(!p5||p5.querySelector('#pjLab'))return;ensureCss();
 var c=build();var a=p5.querySelector('.fx-dc')||p5.querySelector('.fx-yt')||p5.querySelector('.fx-home')||p5.querySelector('.hero');
 if(a&&a.parentNode===p5)a.insertAdjacentElement('afterend',c);else p5.appendChild(c);
 apply(c);rot(c);quiz(c);wire(c)}
function wire(c){
 var st=c.querySelector('#pjStage'),down=null;
 st.addEventListener('pointerdown',function(e){down={x:e.clientX,y:e.clientY};spin=false;try{st.setPointerCapture(e.pointerId)}catch(x){}});
 st.addEventListener('pointermove',function(e){if(!down)return;ry+=(e.clientX-down.x)*0.6;rx=Math.max(-80,Math.min(80,rx-(e.clientY-down.y)*0.6));down={x:e.clientX,y:e.clientY};rot(c)});
 var up=function(){down=null};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
 c.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.m){mode=b.dataset.m;apply(c)}
  else if(b.dataset.a==='spin'){spin=!spin}
  else if(b.dataset.a==='reset'){rx=-22;ry=-32;spin=false;rot(c)}
  else if(b.dataset.a==='qr'){qd=null;quiz(c)}
  else if(b.classList.contains('pj-opt')&&!b.dataset.lock){var q=T.qs[qd.i],ok=b.dataset.k==='1',m=c.querySelector('#pjM');
   c.querySelectorAll('.pj-opt').forEach(function(o){o.dataset.lock=1;if(o.dataset.k==='1')o.classList.add('ok')});
   if(ok){qd.sc++}else b.classList.add('bad');if(m)m.textContent=t(ok?'ok':'no');
   setTimeout(function(){qd.i++;if(qd.i>=3){qd.fin=true;var k='ppiProjQ',got=null;try{got=localStorage.getItem(k)}catch(x){}
     if(got!==today()&&window.ppiAddXP){window.ppiAddXP(qd.sc*3+(qd.sc===3?5:0));try{localStorage.setItem(k,today())}catch(x){}}}
     quiz(c)},900)}});
 if(!spinT)spinT=setInterval(function(){if(!spin)return;var c2=document.getElementById('pjLab');if(!c2){spin=false;return}ry+=1.2;rot(c2)},40)}
function start(){var p5=document.getElementById('p5');if(!p5)return;
 new MutationObserver(function(){if(!p5.querySelector('#pjLab'))mount()}).observe(p5,{childList:true});
 var lg=document.getElementById('lang');if(lg)lg.addEventListener('click',function(){setTimeout(function(){var o=document.getElementById('pjLab');if(o)o.remove();mount()},90)});
 mount()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(start,400)});else setTimeout(start,400);
})();
