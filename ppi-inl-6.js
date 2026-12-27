
(function(){
function XL(a){return a[S.l]}
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var KEY='ppiMfg',HC={};
var T={
 pm:['Manufacturing Quality · 5 level','मैन्युफैक्चरिंग क्वालिटी · 5 लेवल','Manufacturing Quality · 5 levels'],
 mh:['Manufacturing Quality Certification (5 Levels)','मैन्युफैक्चरिंग क्वालिटी सर्टिफिकेशन (5 लेवल)','Manufacturing Quality Certification (5 Levels)'],
 ml:['Shop-floor se audit tak','शॉप-फ्लोर से ऑडिट तक','From shop floor to audit'],
 md:['5 alag levels: Basic Quality, Technical Quality, Advanced Quality, Audit & Certification aur Quality Management. Har level me 50 sawal, 60 minute, 70% par pass. Har pass hue level ka apna certificate milta hai. Explanation English aur Hindi dono me.','5 अलग लेवल: Basic Quality, Technical Quality, Advanced Quality, Audit & Certification और Quality Management। हर लेवल में 50 सवाल, 60 मिनट, 70% पर पास। हर पास हुए लेवल का अपना सर्टिफिकेट मिलता है। एक्सप्लेनेशन English और Hindi दोनों में।','5 separate levels: Basic, Technical, Advanced, Audit & Certification and Quality Management. 50 questions and 60 minutes per level, pass at 70%. Every level you pass earns its own certificate. Explanations in English and Hindi.'],
 c1:['250 sawal','250 सवाल','250 questions'],c2:['5 levels','5 लेवल','5 levels'],c3:['70% = Pass','70% = पास','70% to pass'],c4:['Level-wise certificate','लेवल-वाइज सर्टिफिकेट','Level-wise certificate'],
 s1:['Naam likho','नाम लिखो','Enter your name'],s2:['Level chuno aur test do','लेवल चुनो और टेस्ट दो','Pick a level and test'],s3:['Pass hone par certificate Home par','पास होने पर सर्टिफिकेट Home पर','Certificate on Home when you pass'],
 go:['Manufacturing test shuru karo →','मैन्युफैक्चरिंग टेस्ट शुरू करो →','Start Manufacturing test →'],
 ch:['Tumhare Manufacturing Quality Certificates','आपके मैन्युफैक्चरिंग क्वालिटी सर्टिफिकेट','Your Manufacturing Quality Certificates'],
 cs:['Kisi bhi level me 70% laoge to us level ka certificate yahin aa jayega. Ye sample hai.','किसी भी लेवल में 70% लाओगे तो उस लेवल का सर्टिफिकेट यहीं आ जाएगा। यह सैंपल है।','Score 70% in any level and its certificate appears here. This is a sample.'],
 sm:['Manufacturing Test do','मैन्युफैक्चरिंग टेस्ट दो','Take Manufacturing Test'],rt:['Aur level do','और लेवल दो','Take another level'],
 gi:['Manufacturing Quality Certification: practice karo','मैन्युफैक्चरिंग क्वालिटी सर्टिफिकेशन: प्रैक्टिस करो','Manufacturing Quality Certification: practise'],
 mt:['Test ke beech tab badal sakte ho: timer chalta rahega. Page refresh mat karna, warna test restart ho jayega.','टेस्ट के बीच टैब बदल सकते हो: टाइमर चलता रहेगा। पेज रिफ्रेश मत करना, वरना टेस्ट दोबारा शुरू हो जाएगा।','You can switch tabs during the test: the timer keeps running. Do not refresh, or the test restarts.']
};
function getM(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return{}}}
function setM(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function mkM(r,first){var k=r?(r.level+'|'+r.name+'|'+r.score+'|'+r.t):'sample';if(HC[k]&&!first)return HC[k];
 var c=makeCert(r?r.name:'Your Name',r?r.level:'Level 1 – Basic Quality',r?r.score:0,100,{k:'MQC',pre:'for successfully passing the examination',sline:r?('Score  '+r.score+' / 100  ·  '+r.percent+'%  ·  PASSED'):'Level result appears here',d:r?r.t:Date.now(),re:first?0:1});HC[k]=c;return c}
function mockCard(){return '<div class="mk"><div class="lb2">🏭 '+XL(T.ml)+'</div><h2>'+XL(T.mh)+'</h2><p>'+XL(T.md)+'</p><div class="mkc"><span>📝 '+XL(T.c1)+'</span><span>🧱 '+XL(T.c2)+'</span><span>🎯 '+XL(T.c3)+'</span><span>🏅 '+XL(T.c4)+'</span></div><div class="mks"><div><b>1</b>'+XL(T.s1)+'</div><div><b>2</b>'+XL(T.s2)+'</div><div><b>3</b>'+XL(T.s3)+'</div></div><button class="btn gold" type="button" data-mfg="1">'+XL(T.go)+'</button></div>'}
function certCard(){var all=getM(),keys=Object.keys(all).sort(),h='<div class="c2 mcert"><div class="lb2">🏅 '+XL(T.ch)+'</div>';
 if(!keys.length){var c={url:lzSrc(function(){return mkM(null,false)})};h+='<p style="margin:4px 0 0">'+XL(T.cs)+'</p><div class="pcw sample"><img class="certimg" alt="Certificate" src="'+c.url+'"></div><div class="pcact"><button class="btn gold" type="button" data-mfg="1">'+XL(T.sm)+'</button></div>'}
 else{keys.forEach(function(k){var r=all[k],c=mkM(r,false);h+='<p style="margin:14px 0 0;font-weight:800">'+E(r.level)+' · '+r.percent+'%</p><div class="pcw"><img class="certimg" alt="Certificate" src="'+c.url+'"></div>'+window.ppiDlBtns(c.id)});h+='<div class="pcact"><button class="btn alt" type="button" data-mfg="1">'+XL(T.rt)+'</button></div>'}
 return h+'</div>'}
var _rH=rHome;
rHome=function(){_rH();var el=document.getElementById('p5'),mks=el.querySelectorAll('.mk');if(mks.length<2)return;
 mks[1].insertAdjacentHTML('afterend',mockCard());
 var gc=el.querySelector('.gcert')||(el.querySelector('.pcw')&&el.querySelector('.pcw').closest('.c2'));if(gc)gc.insertAdjacentHTML('afterend',certCard())};
document.getElementById('p5').addEventListener('click',function(e){if(e.target.closest('[data-mfg]')){e.stopPropagation();window.mockSel='mfg';S.tab=18;render();window.scrollTo(0,0)}},true);
var _rM=window.rMock;
window.rMock=function(){_rM();var el=document.getElementById('p18'),pk=document.getElementById('mockPick'),gh=document.getElementById('gdtHold');if(!pk||!gh)return;
 var sel=window.mockSel==='mfg';
 if(!pk.querySelector('[data-pick="mfg"]'))pk.insertAdjacentHTML('beforeend','<button type="button" class="btn alt" data-pick="mfg">🏭 '+XL(T.pm)+'</button>');
 pk.querySelectorAll('[data-pick]').forEach(function(b){b.classList.toggle('alt',b.dataset.pick!==window.mockSel)});
 var mi=document.getElementById('mfgIntro'),mh=document.getElementById('mfgHold');
 if(!mh){mi=document.createElement('div');mi.id='mfgIntro';mh=document.createElement('div');mh.id='mfgHold';gh.parentNode.appendChild(mi);gh.parentNode.appendChild(mh)}
 mi.innerHTML='<div class="c2 mkh"><div class="lb2">🏭 '+XL(T.ml)+'</div><h2>'+XL(T.gi)+'</h2><p style="margin:0">'+XL(T.mt)+'</p></div>';
 mi.hidden=!sel;mh.hidden=!sel;
 if(sel&&!mh.firstChild){var h=document.getElementById('mfgSrc').textContent.replace(/<\\\/script/g,'</script').replace(/<\\!--/g,'<!--');
  var logo='';try{logo=document.querySelector('header img').src}catch(e){}h=h.split('__LOGO__').join(logo).split('__SIG__').join('signature.png');
  var nm='';try{var q=JSON.parse(localStorage.getItem('ppiGdt')||localStorage.getItem('ppiCqe')||'null');nm=q&&q.name||''}catch(e){}
  if(nm)h=h.replace('<input id="studentName"','<input id="studentName" value="'+E(nm)+'"');
  var f=document.createElement('iframe');f.id='mfgFrame';f.title='Manufacturing Quality Certification Mock Test';f.srcdoc=h;f.style.cssText='display:block;width:100%;border:0;border-radius:18px;min-height:720px;background:#f3f6fb;box-shadow:0 16px 40px rgba(7,20,38,.25)';mh.appendChild(f)}
};
window.addEventListener('message',function(e){var f=document.getElementById('mfgFrame');if(!f||e.source!==f.contentWindow)return;var d=e.data||{};
 if(d.ppiH)f.style.height=Math.max(720,d.ppiH+4)+'px';
 if(d.ppiTop)window.scrollTo({top:Math.max(0,f.getBoundingClientRect().top+window.scrollY-70),behavior:'smooth'});
 if(d.ppiMfg&&d.ppiMfg.name){var r=d.ppiMfg,all=getM();r.t=Date.now();var old=all[r.level];if(!old||r.score>=old.score){all[r.level]=r;setM(all);try{mkM(r,true)}catch(x){}}if(S.tab===5)render()}
 if(d.ppiDl){var rr=getM()[d.lv];if(rr)certFile(mkM(rr,false).id,d.ppiDl)}
});
render();
})();
