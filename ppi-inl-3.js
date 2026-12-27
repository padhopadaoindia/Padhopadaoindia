
(function(){
function XL(a){return a[S.l]}
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
U.tl[18]=['🏆 Mock Tests','🏆 मॉक टेस्ट','🏆 Mock Tests'];
var T={
 nb:['NAYA: ASQ CQE Mock Test + Certificate','नया: ASQ CQE मॉक टेस्ट + सर्टिफिकेट','NEW: ASQ CQE Mock Test + Certificate'],
 sm:['ASQ Mock Test do','ASQ मॉक टेस्ट दो','Take ASQ Mock Test'],
 mh:['ASQ CQE Full-Length Mock Test','ASQ CQE फुल-लेंथ मॉक टेस्ट','ASQ CQE Full-Length Mock Test'],
 ml:['Certification practice','सर्टिफिकेशन प्रैक्टिस','Certification practice'],
 md:['Asli exam jaisa timed test. Naam likho, 175 sawal hal karo aur end me apna Certificate of Achievement paao. Wo certificate yahin Home par rakha rahega.','असली exam जैसा टाइम्ड टेस्ट। नाम लिखो, 175 सवाल हल करो और अंत में अपना Certificate of Achievement पाओ। वो सर्टिफिकेट यहीं Home पर रखा रहेगा।','A timed, exam-style test. Enter your name, solve 175 questions and receive your Certificate of Achievement. It stays right here on Home.'],
 c1:['175 sawal','175 सवाल','175 questions'],c2:['5 ghante 18 min','5 घंटे 18 मिनट','5 h 18 min'],c3:['7 knowledge areas','7 नॉलेज एरिया','7 knowledge areas'],c4:['Auto certificate','ऑटो सर्टिफिकेट','Auto certificate'],
 s1:['Naam likho','नाम लिखो','Enter your name'],s2:['Test do','टेस्ट दो','Take the test'],s3:['Certificate Home par','सर्टिफिकेट Home पर','Certificate on Home'],
 go:['Test shuru karo →','टेस्ट शुरू करो →','Start the test →'],
 ch:['Tumhara Certificate','आपका सर्टिफिकेट','Your Certificate'],
 cs:['Mock test dene ke baad tumhara certificate yahin aa jayega. Ye sample hai.','मॉक टेस्ट देने के बाद आपका सर्टिफिकेट यहीं आ जाएगा। यह सैंपल है।','After you take the mock test your certificate appears here. This is a sample.'],
 cg:['Certificate of Achievement','Certificate of Achievement','Certificate of Achievement'],
 pr:['Print / PDF save karo','प्रिंट / PDF सेव करो','Print / Save as PDF'],
 rt:['Dobara test do','दोबारा टेस्ट दो','Retake the test'],
 mi:['Apne ASQ CQE exam ki practice karo','अपने ASQ CQE exam की प्रैक्टिस करो','Practise for your ASQ CQE exam'],
 mt:['Test ke beech tab badal sakte ho: timer chalta rahega. Page refresh mat karna, warna test restart ho jayega.','टेस्ट के बीच टैब बदल सकते हो: टाइमर चलता रहेगा। पेज रिफ्रेश मत करना, वरना टेस्ट दोबारा शुरू हो जाएगा।','You can switch tabs during the test: the timer keeps running. Do not refresh, or the test restarts.'],
 dp:['Image (PNG)','इमेज (PNG)','Image (PNG)'],dj:['Image (JPG)','इमेज (JPG)','Image (JPG)'],dd:['PDF','PDF','PDF'],
 lg:['Mock test score','Mock test score','Mock test score']
};
var KEY='ppiCqe';
function getRec(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function setRec(r){try{localStorage.setItem(KEY,JSON.stringify(r))}catch(e){}}
var HC={};
function mkCert(r,first){var nm=r?r.name:'Your Name',k=r?(r.name+'|'+r.correct+'|'+r.t):'sample';
 if(HC[k]&&!first)return HC[k];
 var c=makeCert(nm,'ASQ CQE Full-Length Mock Test',r?r.correct:0,r?r.total:175,{k:'CQE',pre:'for completing the ASQ CQE Full-Length Practice Mock Examination',sline:r?('Mock test score  '+r.pct+'%  ·  '+r.correct+' / '+r.total+' correct'):'Mock test score  ·  your result appears here',d:r?r.t:Date.now(),re:first?0:1});
 HC[k]=c;return c}
function certBox(r,sample){var c=r?mkCert(r,false):null;return '<div class="pcw'+(sample?' sample':'')+'"><img class="certimg" alt="Certificate of Achievement" src="'+(c?c.url:lzSrc(function(){return mkCert(null,false)}))+'"></div>'+(sample?'':'<div class="cdl" data-cid="'+c.id+'"></div>')}
function mockCard(){
 return '<div class="mk"><div class="lb2">🏆 '+XL(T.ml)+'</div><h2>'+XL(T.mh)+'</h2><p>'+XL(T.md)+'</p><div class="mkc"><span>📝 '+XL(T.c1)+'</span><span>⏱️ '+XL(T.c2)+'</span><span>🎯 '+XL(T.c3)+'</span><span>🏅 '+XL(T.c4)+'</span></div><div class="mks"><div><b>1</b>'+XL(T.s1)+'</div><div><b>2</b>'+XL(T.s2)+'</div><div><b>3</b>'+XL(T.s3)+'</div></div><button class="btn gold" type="button" data-go="18">'+XL(T.go)+'</button></div>';
}
function dlBtns(id,cls){return '<div class="row cdlr" style="margin-top:12px;gap:8px;flex-wrap:wrap"><button class="btn '+(cls||'')+'" type="button" data-cf="png" data-cid="'+id+'">🖼️ '+XL(T.dp)+'</button><button class="btn '+(cls||'')+'" type="button" data-cf="jpg" data-cid="'+id+'">🖼️ '+XL(T.dj)+'</button><button class="btn '+(cls||'')+'" type="button" data-cf="pdf" data-cid="'+id+'">📄 '+XL(T.dd)+'</button></div>'}
window.ppiDlBtns=dlBtns;
function certCard(){
 var r=getRec();
 return '<div class="c2"><div class="lb2">🏅 '+XL(T.ch)+'</div>'+(r?'':'<p style="margin:4px 0 0">'+XL(T.cs)+'</p>')+certBox(r,!r)+(r?dlBtns(mkCert(r,false).id)+'<div class="pcact"><button class="btn alt" type="button" data-go="18">'+XL(T.rt)+'</button></div>':'<div class="pcact"><button class="btn gold" type="button" data-go="18">'+XL(T.sm)+'</button></div>')+'</div>';
}
var _rH=rHome;
rHome=function(){_rH();var el=document.getElementById('p5'),hero=el.querySelector('.hero');if(!hero)return;
 var hx=hero.querySelector('.hx');hx.insertAdjacentHTML('afterbegin','<span class="hbadge">🏆 '+XL(T.nb)+'</span>');
 var row=hx.querySelector('.row');if(row)row.insertAdjacentHTML('afterbegin','<button class="btn gold" type="button" data-go="18">'+XL(T.sm)+'</button>');
 hero.insertAdjacentHTML('afterend',mockCard()+certCard());
};
window.rMock=function(){var el=document.getElementById('p18'),intro=document.getElementById('mockIntro');
 if(!intro){el.innerHTML='<div id="mockIntro"></div><div id="mockHold"></div>';intro=document.getElementById('mockIntro')}
 intro.innerHTML='<div class="c2 mkh"><div class="lb2">🏆 '+XL(T.ml)+'</div><h2>'+XL(T.mi)+'</h2><p style="margin:0">'+XL(T.mt)+'</p></div>';
 var hold=document.getElementById('mockHold');if(hold.firstChild)return;
 var h=document.getElementById('mockSrc').textContent.replace(/<\\\/script/g,'</script').replace(/<\\!--/g,'<!--');
 var logo='';try{logo=document.querySelector('header img').src}catch(e){}
 h=h.split('__LOGO__').join(logo).split('__SIG__').join('signature.png');
 var r=getRec();if(r&&r.name)h=h.replace('<input id="studentName"','<input id="studentName" value="'+E(r.name)+'"');
 var f=document.createElement('iframe');f.id='mockFrame';f.title='ASQ CQE Full-Length Mock Test';f.srcdoc=h;hold.appendChild(f);
};
window.addEventListener('message',function(e){var f=document.getElementById('mockFrame');if(!f||e.source!==f.contentWindow)return;var d=e.data||{};
 if(d.ppiH)f.style.height=Math.max(720,d.ppiH+4)+'px';
 if(d.ppiTop){window.scrollTo({top:Math.max(0,f.getBoundingClientRect().top+window.scrollY-70),behavior:'smooth'})}
 if(d.ppiCert&&d.ppiCert.name){var rr=d.ppiCert;rr.t=Date.now();setRec(rr);try{mkCert(rr,true)}catch(x){}if(S.tab===5)render()}
 if(d.ppiDl){var r2=getRec();if(r2){var c2=mkCert(r2,false);certFile(c2.id,d.ppiDl)}}
});
render();
})();
