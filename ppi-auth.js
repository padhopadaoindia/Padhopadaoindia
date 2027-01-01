/* Padhopadao India - optional student login (Firebase Auth + Firestore). Loads only when ppi-config.js has a config. */
(function(){
var C=window.PPI_FB||{};
window.ppiCloud={ready:false,record:function(){}};
if(!C.apiKey||!C.projectId)return;
var V='10.14.1',B='https://www.gstatic.com/firebasejs/'+V+'/';
var F=null,user=null,busy=null,mode='signup',modal=null,chip=null,tests=null,dashEl=null;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fd(t){try{return new Date(t).toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}}
function load(){
 if(F)return Promise.resolve(F);
 if(busy)return busy;
 busy=Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]).then(function(m){
  var app=m[0].initializeApp({apiKey:C.apiKey,authDomain:C.authDomain,projectId:C.projectId,appId:C.appId});
  F={A:m[1],S:m[2],auth:m[1].getAuth(app),db:m[2].getFirestore(app)};
  F.A.onAuthStateChanged(F.auth,function(u){user=u;tests=null;resolved=1;try{if(u)localStorage.setItem('ppiWho',(u.displayName||u.email||'Account').split(' ')[0]);else localStorage.removeItem('ppiWho')}catch(e){}paint();if(u){syncUser();syncLocal();if(modal&&modal.style.display==='flex')show()}});
  window.ppiCloud.ready=true;return F}).catch(function(e){busy=null;throw e});
 return busy}
function syncUser(){if(!user||!F)return;var S=F.S;
 S.setDoc(S.doc(F.db,'users',user.uid),{name:user.displayName||'',email:user.email||'',lastSeen:Date.now()},{merge:true}).catch(function(){})}
function saveTest(r){if(!user||!F)return Promise.resolve();var S=F.S;
 var d={id:r.id,name:String(r.name||'').slice(0,60),title:String(r.title||'').slice(0,120),sc:+r.sc||0,n:+r.n||0,pct:+r.pct||0,grade:String(r.grade||''),k:String(r.k||''),t:+r.t||Date.now()};
 return S.setDoc(S.doc(F.db,'users',user.uid,'tests',d.id),d).then(function(){tests=null;if(dashEl&&dashEl.style.display==='flex')dash()}).catch(function(){})}
function syncLocal(){try{var L=JSON.parse(localStorage.getItem('qgcerts')||'[]');L.forEach(function(c){
 var pct=c.n?Math.round(c.sc/c.n*100):0;saveTest({id:c.id,name:c.name,title:c.title,sc:c.sc,n:c.n,pct:pct,grade:pct>=90?'Distinction':pct>=75?'Merit':'Pass',k:(c.o&&c.o.k)||'',t:c.t})})}catch(e){}}
function saveCert(r){if(!F)return;var S=F.S,id=String(r.id||'');if(!/^PPI-[A-Z0-9]{2,8}-[0-9]{8}-[A-Za-z0-9]{2,16}$/.test(id))return;
 var d={id:id,name:String(r.name||'').slice(0,60),title:String(r.title||'').slice(0,120),sc:+r.sc||0,n:+r.n||0,pct:+r.pct||0,grade:String(r.grade||'').slice(0,20),k:String(r.k||'').slice(0,10),t:+r.t||Date.now(),uid:user?user.uid:'',email:user&&user.email?String(user.email).slice(0,100):''};
 S.setDoc(S.doc(F.db,'certs',id),d).catch(function(){})}
window.ppiCloud.record=function(r){if(!F){load().then(function(){setTimeout(function(){saveTest(r);saveCert(r)},1200)}).catch(function(){});return}saveTest(r);saveCert(r)};

/* ---------- UI ---------- */
var css=document.createElement('style');css.textContent=
'.pa-chip{position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:max(10px,env(safe-area-inset-right,0px));z-index:900;display:flex;align-items:center;gap:7px;background:#fff;color:#0f1b2d;border:2px solid #2f8a1f;border-radius:99px;padding:7px 14px;font:700 14px Mukta,system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(15,27,45,.15);max-width:60vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'.pa-chip:hover{background:#e6f3e1}.pa-chip img{width:22px;height:22px;border-radius:50%}'+
'.pa-bg{position:fixed;inset:0;z-index:9997;background:rgba(15,27,45,.55);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:max(16px,env(safe-area-inset-top,0px)) 16px 24px}'+
'.pa-box{background:#fff;color:#0f1b2d;border-radius:16px;max-width:520px;width:100%;margin:auto;padding:20px;font:16px/1.5 Mukta,system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.3)}'+
'.pa-box h3{font:800 22px Baloo 2,system-ui,sans-serif;margin:0}.pa-hd{display:flex;gap:12px;align-items:center;margin-bottom:12px}.pa-hd img{width:52px;height:52px;border-radius:50%}'+
'.pa-x{margin-left:auto;background:none;border:0;font-size:26px;cursor:pointer;color:#5b6779;min-width:44px;min-height:44px}'+
'.pa-box label{display:block;font-weight:600;font-size:14px;margin:10px 0 3px}.pa-box input{width:100%;padding:11px 12px;border:2px solid #dfe5da;border-radius:10px;font:inherit;background:#fff;color:#0f1b2d}'+
'.pa-box input:focus{outline:3px solid #9fd18f;border-color:#2f8a1f}'+
'.pa-b{appearance:none;border:0;border-radius:10px;padding:12px 16px;font:700 15px Mukta,system-ui,sans-serif;cursor:pointer;background:#2f8a1f;color:#fff;min-height:46px}.pa-b.alt{background:#fff;color:#0f1b2d;border:2px solid #dfe5da}.pa-b.red{background:#fff;color:#cf2f35;border:2px solid #f2c0c2}.pa-b.full{width:100%}'+
'.pa-tabs{display:flex;gap:6px;border-bottom:2px solid #dfe5da;margin:6px 0}.pa-t{flex:1;appearance:none;background:none;border:0;border-bottom:3px solid transparent;padding:10px;font:700 15px Mukta,system-ui,sans-serif;color:#5b6779;cursor:pointer;margin-bottom:-2px}.pa-t[aria-selected=true]{color:#2f8a1f;border-bottom-color:#2f8a1f}'+
'.pa-m{min-height:20px;font-size:14px;margin:8px 0}.pa-m.e{color:#cf2f35}.pa-m.o{color:#2f8a1f}.pa-n{font-size:12.5px;color:#5b6779;margin-top:12px}'+
'.pa-or{display:flex;align-items:center;gap:10px;color:#5b6779;font-size:13px;margin:12px 0}.pa-or:before,.pa-or:after{content:"";flex:1;height:1px;background:#dfe5da}'+
'.pa-tw{overflow-x:auto;margin:8px 0}.pa-tb{width:100%;border-collapse:collapse;font-size:13.5px;min-width:380px}.pa-tb th{text-align:left;font-size:11.5px;text-transform:uppercase;letter-spacing:.05em;color:#5b6779;padding:6px 8px;border-bottom:2px solid #dfe5da}.pa-tb td{padding:8px;border-bottom:1px solid #dfe5da;vertical-align:top}'+
'.pa-tb code{background:#e6f3e1;color:#1f5e14;padding:2px 6px;border-radius:6px;font:600 12px ui-monospace,Menlo,monospace;white-space:nowrap}'+
'.pa-st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.pa-st div{background:#f6f8f3;border:1px solid #dfe5da;border-radius:10px;padding:8px 10px}.pa-st b{display:block;font:800 22px Baloo 2,system-ui,sans-serif;color:#2f8a1f}.pa-st span{font-size:12px;color:#5b6779}'+
'.pa-chip.pa-in{position:static;margin-left:auto;box-shadow:none;max-width:44vw;padding:6px 12px;font-size:13.5px;flex:none}header:has(.pa-in){flex-wrap:wrap;row-gap:8px}'+
'.pd-box{max-width:820px}.pd-box .pa-tb{min-width:0}.pa-b.gold{background:#b86a00}.pd-wel{display:flex;flex-direction:column;background:#e6f3e1;border-radius:12px;padding:10px 14px}.pd-wel span{font-size:13px;color:#5b6779}.pa-hr{height:1px;background:#dfe5da;margin:16px 0}.pd-h{font:800 16px Baloo 2,system-ui,sans-serif;margin:18px 0 6px}.pd-4{grid-template-columns:repeat(4,1fr)}.pd-4 b{font-size:20px}.pd-row{display:flex;align-items:center;gap:10px;margin:6px 0;font-size:14px}.pd-row span{flex:0 0 42%}.pd-bar{flex:1;height:8px;background:#dfe5da;border-radius:99px;overflow:hidden}.pd-bar i{display:block;height:100%;background:#2f8a1f}.pd-go{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.pa-s{appearance:none;border:2px solid #2f8a1f;background:#fff;color:#2f8a1f;border-radius:8px;padding:6px 10px;font:700 13px Mukta,system-ui,sans-serif;cursor:pointer;min-height:36px}@media(max-width:420px){.pd-4{grid-template-columns:repeat(2,1fr)}}'+
'@media print{.pa-chip,.pa-bg{display:none!important}}';
document.head.appendChild(css);
function mk(){
 chip=document.createElement('button');chip.type='button';chip.className='pa-chip';chip.setAttribute('aria-label','Student login');chip.onclick=function(){user?dash():open()};var hd0=document.querySelector('header');if(hd0&&!hd0.closest('#fx-x')){chip.className+=' pa-in';hd0.appendChild(chip)}else document.body.appendChild(chip);
 modal=document.createElement('div');modal.className='pa-bg';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.onclick=function(e){if(e.target===modal)close()};document.body.appendChild(modal);
 dashEl=document.createElement('div');dashEl.className='pa-bg pd';dashEl.setAttribute('role','dialog');dashEl.setAttribute('aria-modal','true');document.body.appendChild(dashEl);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();dashEl.style.display='none'}});paint();setTimeout(installPing,4000)}

function installPing(){try{if(!document.documentElement.classList.contains('app')||localStorage.getItem('ppiInst'))return;var id='I'+Math.random().toString(36).slice(2,12)+Date.now().toString(36);
 load().then(function(F){return F.S.setDoc(F.S.doc(F.db,'installs',id),{t:Date.now(),src:/[?&]source=pwa/.test(location.search)?'pwa':'apk'})}).then(function(){try{localStorage.setItem('ppiInst',id)}catch(e){}}).catch(function(){})}catch(e){}}
var resolved=0;
function paint(){if(!chip)return;var nm=user?(user.displayName||user.email||'Account').split(' ')[0]:'';if(!user&&!resolved){try{nm=localStorage.getItem('ppiWho')||''}catch(e){}}chip.innerHTML='<img src="logo.png" alt="" width="22" height="22"><span>'+(nm?esc(nm):'Login')+'</span>'}
function open(){modal.style.display='flex';show();load().catch(function(){msgM('Internet ya Firebase se connect nahi ho paya. Thodi der baad try karo.',0)})}
function close(){modal.style.display='none'}
function msgM(t,ok){var m=modal&&modal.querySelector('.pa-m');if(m){m.textContent=t;m.className='pa-m '+(ok?'o':'e')}}
function hd(){return '<div class="pa-hd"><img src="logo.png" alt="Padhopadao India logo" width="52" height="52"><div><h3>'+(user?'Mera account':'Progress save karo')+'</h3><div class="pa-n" style="margin:0">Padhopadao India</div></div><button class="pa-x" type="button" data-a="x" aria-label="Band karo">&times;</button></div>'}
function show(){
 if(!user){
  modal.innerHTML='<div class="pa-box">'+hd()+'<p style="margin:0 0 6px">Login karo to aapke test, score aur certificate number kisi bhi phone ya laptop par safe rahenge.</p>'+
  '<div class="pa-tabs"><button class="pa-t" type="button" data-a="m" data-m="signup" aria-selected="'+(mode==='signup')+'">Naya account</button><button class="pa-t" type="button" data-a="m" data-m="login" aria-selected="'+(mode==='login')+'">Login</button></div>'+
  '<form id="pa-f" novalidate>'+(mode==='signup'?'<label for="pa-n">Naam (certificate par yahi likha jayega)</label><input id="pa-n" maxlength="40" autocomplete="name">':'')+
  '<label for="pa-e">Email</label><input id="pa-e" type="email" autocomplete="email"><label for="pa-p">Password (kam se kam 6 akshar)</label><input id="pa-p" type="password" autocomplete="'+(mode==='signup'?'new-password':'current-password')+'">'+
  '<div class="pa-m" role="alert"></div><button class="pa-b full" type="submit">'+(mode==='signup'?'Account banao':'Login karo')+'</button></form>'+
  (mode==='login'?'<p class="pa-n" style="margin:8px 0 0"><button type="button" data-a="reset" style="background:none;border:0;color:#2f8a1f;font-weight:700;cursor:pointer;padding:0">Password bhool gaye?</button></p>':'')+
  '<div class="pa-or">ya</div><button class="pa-b alt full" type="button" data-a="g">Google se continue karo</button>'+
  '<p class="pa-n">Login karne par aapka naam, email aur test ka record (score, date, certificate no.) Padhopadao India ke secure database me save hoga. Login optional hai, bina login ke bhi site poori chalti hai. Aap kabhi bhi "Mera data delete karo" se sab hata sakte ho.</p></div>';
  var f=modal.querySelector('#pa-f');f.onsubmit=submit;return}
 close();dash()}

var TY={MCQ:'MCQ Test',CQE:'ASQ CQE Mock',GDT:'GD&T Mock',MQC:'Manufacturing Quality',INT:'Mock Interview',INSQ:'Instruments Quiz',QZ:'Daily Quiz',CRS:'Course'};
function ppiFun(){try{return JSON.parse(localStorage.getItem('ppiFun')||'{}')}catch(e){return {}}}
function isOwner(){return !!(user&&user.email&&C.owner&&user.email.toLowerCase()===String(C.owner).toLowerCase())}
function chart(a){var L=a.slice().reverse().slice(-12);if(!L.length)return '';var W=300,H=120,bw=Math.min(20,Math.floor(260/L.length)-4),g=Math.floor(260/L.length),h='<svg viewBox="0 0 '+W+' '+(H+22)+'" width="100%" role="img" aria-label="Pichhle tests ka score" style="max-width:520px">';
 [0,50,100].forEach(function(v){var y=H-v*H/100+4;h+='<line x1="30" x2="'+W+'" y1="'+y+'" y2="'+y+'" stroke="#dfe5da" stroke-dasharray="3 3"/><text x="26" y="'+(y+4)+'" font-size="9" text-anchor="end" fill="#5b6779">'+v+'</text>'});
 L.forEach(function(t,i){var bh=Math.max(2,t.pct*H/100),x=34+i*g,c=t.pct>=75?'#2f8a1f':t.pct>=60?'#b86a00':'#cf2f35';h+='<rect x="'+x+'" y="'+(H-bh+4)+'" width="'+bw+'" height="'+bh+'" rx="3" fill="'+c+'"><title>'+esc(t.title)+' '+t.pct+'%</title></rect><text x="'+(x+bw/2)+'" y="'+(H+16)+'" font-size="8.5" text-anchor="middle" fill="#5b6779">'+t.pct+'</text>'});
 return h+'</svg>'}
function dash(){
 if(!dashEl||!user)return;dashEl.style.display='flex';
 var f=ppiFun(),nm=esc(user.displayName||'Student');
 dashEl.innerHTML='<div class="pa-box pd-box"><div class="pa-hd"><img src="logo.png" alt="Padhopadao India logo" width="52" height="52"><div><h3>Mera dashboard</h3><div class="pa-n" style="margin:0">Padhopadao India &middot; Quality Gyan</div></div><button class="pa-x" type="button" data-a="dx" aria-label="Band karo">&times;</button></div>'+
  '<div class="pd-wel"><b>Namaste, '+nm+'!</b><span>'+esc(user.email||'')+'</span></div>'+
  (isOwner()?'<a class="pa-b gold full" style="display:block;text-align:center;text-decoration:none;margin:10px 0" href="owner.html">&#128081; Owner dashboard kholo (saare students)</a>':'')+
  '<div id="pd-body"><div class="pa-m o">Record load ho raha hai…</div></div>'+
  '<div class="pa-hr"></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="pa-b alt" type="button" data-a="out">Logout</button><button class="pa-b red" type="button" data-a="del">Mera data delete karo</button></div><div class="pa-m" id="pd-m"></div>'+
  '<div class="pa-n">&copy; 2026–2027 Padhopadao India &middot; Founder: Ajay Yadav</div></div>';
 if(!F)return;var S=F.S;
 S.getDocs(S.collection(F.db,'users',user.uid,'tests')).then(function(q){
  var a=[];q.forEach(function(d){a.push(d.data())});a.sort(function(x,y){return (y.t||0)-(x.t||0)});tests=a;
  var body=dashEl.querySelector('#pd-body');if(!body)return;
  var best=0,sum=0,cert=a.filter(function(t){return t.pct>=60}),by={};a.forEach(function(t){if(t.pct>best)best=t.pct;sum+=t.pct;var k=t.k||'MCQ';(by[k]=by[k]||{n:0,s:0}).n++;by[k].s+=t.pct});
  var avg=a.length?Math.round(sum/a.length):0,last=a[0];
  var h='<div class="pa-st pd-4"><div><b>'+a.length+'</b><span>Test diye</span></div><div><b>'+cert.length+'</b><span>Certificates</span></div><div><b>'+best+'%</b><span>Best score</span></div><div><b>'+avg+'%</b><span>Average</span></div></div>';
  h+='<div class="pa-st pd-4"><div><b>'+(f.xp||0)+'</b><span>XP</span></div><div><b>'+(f.streak||0)+'</b><span>Din ki streak</span></div><div><b>'+(f.best||0)+'</b><span>Best streak</span></div><div><b>'+(last?fd(last.t).split(',')[0]:'-')+'</b><span>Last test</span></div></div>';
  if(a.length){h+='<h4 class="pd-h">Pichhle tests ka score (%)</h4>'+chart(a);
   h+='<h4 class="pd-h">Test type ke hisaab se</h4>'+Object.keys(by).map(function(k){var v=by[k],p=Math.round(v.s/v.n);return '<div class="pd-row"><span>'+esc(TY[k]||k)+' <small>('+v.n+')</small></span><div class="pd-bar"><i style="width:'+p+'%"></i></div><b>'+p+'%</b></div>'}).join('');
   h+='<h4 class="pd-h">Mere certificates ('+cert.length+')</h4>'+(cert.length?'<div class="pa-tw"><table class="pa-tb"><thead><tr><th>Certificate</th><th>Score</th><th>Download</th></tr></thead><tbody>'+cert.map(function(t){return '<tr><td><b>'+esc(t.title)+'</b><br><code>'+esc(t.id)+'</code><br><small>'+fd(t.t)+'</small></td><td>'+t.sc+'/'+t.n+' ('+t.pct+'%)<br><small>'+esc(t.grade||'')+'</small></td><td><button class="pa-s" type="button" data-a="cf" data-f="png" data-i="'+esc(t.id)+'">PNG</button> <button class="pa-s" type="button" data-a="cf" data-f="pdf" data-i="'+esc(t.id)+'">PDF</button></td></tr>'}).join('')+'</tbody></table></div>':'<p class="pa-n">Certificate ke liye kisi test me 60% ya zyada lao.</p>');
   h+='<h4 class="pd-h">Saare test ki history</h4><div class="pa-tw"><table class="pa-tb"><thead><tr><th>Date</th><th>Test</th><th>Score</th></tr></thead><tbody>'+a.map(function(t){return '<tr><td>'+fd(t.t)+'</td><td>'+esc(t.title)+'</td><td>'+t.sc+'/'+t.n+' ('+t.pct+'%)</td></tr>'}).join('')+'</tbody></table></div>'}
  else h+='<p class="pa-n" style="margin:14px 0">Abhi koi test nahi diya. Neeche se shuru karo, record yahan apne aap aa jayega.</p>';
  h+='<h4 class="pd-h">Aage seekho</h4><div class="pd-go"><button class="pa-b" type="button" data-a="go" data-t="1">&#129504; Daily Quiz</button><button class="pa-b" type="button" data-a="go" data-t="7">&#128221; MCQ Test</button><button class="pa-b" type="button" data-a="go" data-t="18">&#127942; Mock Test</button><button class="pa-b alt" type="button" data-a="go" data-t="10">&#128218; Quality Library</button><button class="pa-b alt" type="button" data-a="go" data-t="12">&#128188; Interview</button><button class="pa-b alt" type="button" data-a="go" data-t="9">&#127891; Courses</button></div>';
  body.innerHTML=h}).catch(function(){var b=dashEl.querySelector('#pd-body');if(b)b.innerHTML='<div class="pa-m e">Record load nahi ho paya. Internet check karke dobara kholo.</div>'})}
function dmsg(t,ok){var m=dashEl&&dashEl.querySelector('#pd-m');if(m){m.textContent=t;m.className='pa-m '+(ok?'o':'e')}}
function certDl(id,fmt){var r=(tests||[]).filter(function(t){return t.id===id})[0];if(!r)return;var o={k:r.k,d:r.t,re:1};
 try{var L=JSON.parse(localStorage.getItem('qgcerts')||'[]').filter(function(c){return c.id===id})[0];if(L&&L.o)o=Object.assign({},L.o,{d:L.t,re:1})}catch(e){}
 try{var c=makeCert(r.name,r.title,r.sc,r.n,o);setTimeout(function(){certFile(c.id,fmt)},300)}catch(e){dmsg('Certificate abhi nahi ban paya, dobara try karo.')}}
function err(e){var c=(e&&e.code)||'';return /email-already/.test(c)?'Ye email pehle se registered hai. Login karo.':/invalid-credential|wrong-password|user-not-found/.test(c)?'Email ya password galat hai.':/weak-password/.test(c)?'Password kam se kam 6 akshar ka rakho.':/invalid-email/.test(c)?'Sahi email likho.':/popup-closed|cancelled/.test(c)?'':/network/.test(c)?'Internet check karo.':/too-many/.test(c)?'Bahut koshish ho gayi, thodi der baad try karo.':'Kuch gadbad hui, dobara try karo.'}
function submit(e){e.preventDefault();var n=(modal.querySelector('#pa-n')||{}).value,em=modal.querySelector('#pa-e').value.trim(),p=modal.querySelector('#pa-p').value,A;
 if(mode==='signup'&&(!n||n.trim().length<2))return msgM('Apna poora naam likho.');
 if(!/^\S+@\S+\.\S+$/.test(em))return msgM('Sahi email likho.');if(p.length<6)return msgM('Password kam se kam 6 akshar ka rakho.');
 msgM('Ruko…',1);
 load().then(function(f){A=f.A;return mode==='signup'?A.createUserWithEmailAndPassword(f.auth,em,p).then(function(c){return A.updateProfile(c.user,{displayName:n.trim().replace(/\s+/g,' ')}).then(function(){user=f.auth.currentUser;syncUser();syncLocal()})}):A.signInWithEmailAndPassword(f.auth,em,p)}).then(function(){paint();show()}).catch(function(x){msgM(err(x))})}

document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-a]');if(!b||!modal)return;var inD=dashEl&&dashEl.contains(b);if(!inD&&!modal.contains(b))return;var a=b.dataset.a,msg=inD?dmsg:msgM;
 if(a==='x')close();
 else if(a==='dx')dashEl.style.display='none';
 else if(a==='cf')certDl(b.dataset.i,b.dataset.f);
 else if(a==='go'){dashEl.style.display='none';var tb=document.querySelector('#tabs button[data-t="'+b.dataset.t+'"]');if(tb){tb.click();window.scrollTo({top:0,behavior:'smooth'})}}
 else if(a==='m'){mode=b.dataset.m;show()}
 else if(a==='g'){load().then(function(f){return f.A.signInWithPopup(f.auth,new f.A.GoogleAuthProvider())}).then(function(){show()}).catch(function(x){msgM(err(x))})}
 else if(a==='reset'){var em=(modal.querySelector('#pa-e')||{}).value;if(!em)return msgM('Pehle upar email likho.');load().then(function(f){return f.A.sendPasswordResetEmail(f.auth,em.trim())}).then(function(){msg('Password reset ka link email par bhej diya.',1)}).catch(function(x){msgM(err(x))})}
 else if(a==='out'){F.A.signOut(F.auth).then(function(){dashEl.style.display='none';paint()})}
 else if(a==='del'){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Pakka? Dobara dabao';return}
  var S=F.S,u=user;S.getDocs(S.collection(F.db,'users',u.uid,'tests')).then(function(q){var p=[];q.forEach(function(d){p.push(S.deleteDoc(d.ref))});return Promise.all(p)}).then(function(){return S.deleteDoc(S.doc(F.db,'users',u.uid))}).then(function(){return F.A.deleteUser(u)}).then(function(){try{localStorage.removeItem('qgcerts');localStorage.removeItem('qgsent')}catch(x){}msg('Aapka account aur data delete ho gaya.',1);setTimeout(function(){dashEl.style.display='none';paint()},1500)}).catch(function(x){msg(x&&x.code==='auth/requires-recent-login'?'Suraksha ke liye logout karke dobara login karo, phir delete karo.':'Delete nahi ho paya, dobara try karo.')})}
});
function start(){mk();var go=function(){load().catch(function(){})};if(window.requestIdleCallback)requestIdleCallback(go,{timeout:4000});else setTimeout(go,2500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
