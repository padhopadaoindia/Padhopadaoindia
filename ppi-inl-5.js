
(function(){
function XL(a){return a[S.l]}
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var KEY='ppiGdt',HC={};window.mockSel='cqe';
var T={
 pa:['ASQ CQE · 175 sawal','ASQ CQE · 175 सवाल','ASQ CQE · 175 questions'],pg:['GD&T · 90 sawal','GD&T · 90 सवाल','GD&T · 90 questions'],
 mh:['GD&T Mock Test (90 Questions)','GD&T मॉक टेस्ट (90 सवाल)','GD&T Mock Test (90 Questions)'],
 ml:['Engineering skills practice','इंजीनियरिंग स्किल प्रैक्टिस','Engineering skills practice'],
 md:['Geometric Dimensioning & Tolerancing: basics se advanced tak. Naam likho, 90 sawal 90 minute me hal karo aur end me apna Certificate of Achievement paao. Answer review aur explanation bhi milega.','Geometric Dimensioning & Tolerancing: बेसिक से एडवांस्ड तक। नाम लिखो, 90 सवाल 90 मिनट में हल करो और अंत में अपना Certificate of Achievement पाओ। आंसर रिव्यू और एक्सप्लेनेशन भी मिलेगा।','Geometric Dimensioning & Tolerancing, from basics to advanced. Enter your name, solve 90 questions in 90 minutes and receive your Certificate of Achievement, with answer review and explanations.'],
 c1:['90 sawal','90 सवाल','90 questions'],c2:['90 minute','90 मिनट','90 minutes'],c3:['Har sawal 4 option','हर सवाल 4 ऑप्शन','4 options each'],c4:['Auto certificate','ऑटो सर्टिफिकेट','Auto certificate'],
 s1:['Naam likho','नाम लिखो','Enter your name'],s2:['Test do','टेस्ट दो','Take the test'],s3:['Certificate Home par','सर्टिफिकेट Home पर','Certificate on Home'],
 go:['GD&T test shuru karo →','GD&T टेस्ट शुरू करो →','Start GD&T test →'],
 ch:['Tumhara GD&T Certificate','आपका GD&T सर्टिफिकेट','Your GD&T Certificate'],
 cs:['GD&T mock test dene ke baad tumhara certificate yahin aa jayega. Ye sample hai.','GD&T मॉक टेस्ट देने के बाद आपका सर्टिफिकेट यहीं आ जाएगा। यह सैंपल है।','After you take the GD&T mock test your certificate appears here. This is a sample.'],
 rt:['Dobara test do','दोबारा टेस्ट दो','Retake the test'],sm:['GD&T Mock Test do','GD&T मॉक टेस्ट दो','Take GD&T Mock Test'],
 gi:['GD&T Mock Test, practice karo','GD&T मॉक टेस्ट, प्रैक्टिस करो','GD&T Mock Test: practise'],
 mt:['Test ke beech tab badal sakte ho: timer chalta rahega. Page refresh mat karna, warna test restart ho jayega.','टेस्ट के बीच टैब बदल सकते हो: टाइमर चलता रहेगा। पेज रिफ्रेश मत करना, वरना टेस्ट दोबारा शुरू हो जाएगा।','You can switch tabs during the test: the timer keeps running. Do not refresh, or the test restarts.']
};
function getG(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function setG(r){try{localStorage.setItem(KEY,JSON.stringify(r))}catch(e){}}
function mkG(r,first){var nm=r?r.name:'Your Name',k=r?(r.name+'|'+r.correct+'|'+r.t):'sample';if(HC[k]&&!first)return HC[k];
 var c=makeCert(nm,'GD&T 90-Question Mock Test',r?r.correct:0,r?r.total:90,{k:'GDT',pre:'for completing the GD&T 90-Question Practice Mock Test',sline:r?('Mock test score  '+r.pct+'%  ·  '+r.correct+' / '+r.total+' correct'):'Mock test score  ·  your result appears here',d:r?r.t:Date.now(),re:first?0:1});HC[k]=c;return c}
function mockCard(){return '<div class="mk"><div class="lb2">📐 '+XL(T.ml)+'</div><h2>'+XL(T.mh)+'</h2><p>'+XL(T.md)+'</p><div class="mkc"><span>📝 '+XL(T.c1)+'</span><span>⏱️ '+XL(T.c2)+'</span><span>🎯 '+XL(T.c3)+'</span><span>🏅 '+XL(T.c4)+'</span></div><div class="mks"><div><b>1</b>'+XL(T.s1)+'</div><div><b>2</b>'+XL(T.s2)+'</div><div><b>3</b>'+XL(T.s3)+'</div></div><button class="btn gold" type="button" data-gdt="1">'+XL(T.go)+'</button></div>'}
function certCard(){var r=getG(),c=r?mkG(r,false):{id:'',url:lzSrc(function(){return mkG(null,false)})};
 return '<div class="c2 gcert"><div class="lb2">🏅 '+XL(T.ch)+'</div>'+(r?'':'<p style="margin:4px 0 0">'+XL(T.cs)+'</p>')+'<div class="pcw'+(r?'':' sample')+'"><img class="certimg" alt="GD&T Certificate" src="'+c.url+'"></div>'+(r?window.ppiDlBtns(c.id)+'<div class="pcact"><button class="btn alt" type="button" data-gdt="1">'+XL(T.rt)+'</button></div>':'<div class="pcact"><button class="btn gold" type="button" data-gdt="1">'+XL(T.sm)+'</button></div>')+'</div>'}
var _rH=rHome;
rHome=function(){_rH();var el=document.getElementById('p5'),mk=el.querySelector('.mk');if(!mk)return;
 mk.insertAdjacentHTML('afterend',mockCard());
 var pcw=el.querySelector('.pcw');if(pcw&&pcw.closest('.c2'))pcw.closest('.c2').insertAdjacentHTML('afterend',certCard())};
function openG(){window.mockSel='gdt';S.tab=18;render();window.scrollTo(0,0)}
var p5=document.getElementById('p5');
p5.addEventListener('click',function(e){if(e.target.closest('[data-gdt]')){e.stopPropagation();openG()}else if(e.target.closest('[data-go="18"]')){window.mockSel='cqe'}},true);
var _rM=window.rMock;
window.rMock=function(){_rM();var el=document.getElementById('p18'),mi=document.getElementById('mockIntro'),mh=document.getElementById('mockHold');if(!mi||!mh)return;
 var pk=document.getElementById('mockPick');if(!pk){pk=document.createElement('div');pk.id='mockPick';pk.className='row';pk.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px';el.insertBefore(pk,mi)}
 pk.innerHTML='<button type="button" class="btn'+(window.mockSel==='cqe'?'':' alt')+'" data-pick="cqe">🏆 '+XL(T.pa)+'</button><button type="button" class="btn'+(window.mockSel==='gdt'?'':' alt')+'" data-pick="gdt">📐 '+XL(T.pg)+'</button>';
 var gi=document.getElementById('gdtIntro'),gh=document.getElementById('gdtHold');
 if(!gh){gi=document.createElement('div');gi.id='gdtIntro';gh=document.createElement('div');gh.id='gdtHold';mh.parentNode.appendChild(gi);mh.parentNode.appendChild(gh)}
 gi.innerHTML='<div class="c2 mkh"><div class="lb2">📐 '+XL(T.ml)+'</div><h2>'+XL(T.gi)+'</h2><p style="margin:0">'+XL(T.mt)+'</p></div>';
 var g=window.mockSel==='gdt',aq=window.mockSel==='cqe';mi.hidden=!aq;mh.hidden=!aq;gi.hidden=!g;gh.hidden=!g;
 if(g&&!gh.firstChild){var h=document.getElementById('gdtSrc').textContent.replace(/<\\\/script/g,'</script').replace(/<\\!--/g,'<!--');
  var logo='';try{logo=document.querySelector('header img').src}catch(e){}h=h.split('__LOGO__').join(logo).split('__SIG__').join('signature.png');
  var nm='';try{var a=getG()||JSON.parse(localStorage.getItem('ppiCqe')||'null');nm=a&&a.name||''}catch(e){}
  if(nm)h=h.replace('<input id="candidate"','<input id="candidate" value="'+E(nm)+'"');
  var f=document.createElement('iframe');f.id='gdtFrame';f.title='GD&T 90-Question Mock Test';f.srcdoc=h;f.style.cssText='display:block;width:100%;border:0;border-radius:18px;min-height:720px;background:#071426;box-shadow:0 16px 40px rgba(7,20,38,.35)';gh.appendChild(f)}
};
document.getElementById('p18').addEventListener('click',function(e){var b=e.target.closest('[data-pick]');if(!b)return;window.mockSel=b.dataset.pick;window.rMock()});
window.addEventListener('message',function(e){var f=document.getElementById('gdtFrame');if(!f||e.source!==f.contentWindow)return;var d=e.data||{};
 if(d.ppiH)f.style.height=Math.max(720,d.ppiH+4)+'px';
 if(d.ppiTop)window.scrollTo({top:Math.max(0,f.getBoundingClientRect().top+window.scrollY-70),behavior:'smooth'});
 if(d.ppiGdt&&d.ppiGdt.name){var r=d.ppiGdt;r.t=Date.now();setG(r);try{mkG(r,true)}catch(x){}if(S.tab===5)render()}
 if(d.ppiDl){var r2=getG();if(r2)certFile(mkG(r2,false).id,d.ppiDl)}
});
render();
})();
