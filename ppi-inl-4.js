
/* =====================================================================
   VIDEO LIBRARY SETTINGS  (sirf yahin do cheez badalni hain)
   1) VIDEO_FEED_URL : Instagram feed ka JSON link (Behold.so ya kisi aur service ka).
      Isse naye reels apne aap aate hain aur purane saare reels bhi.
   2) VIDEO_LINKS    : (optional) kuch reels ke link manually, jab tak feed na ho.
   ===================================================================== */
var VIDEO_FEED_URL='';
var VIDEO_LINKS=[
 /* 'https://www.instagram.com/reel/XXXXXXXXXXX/', */
];
var IG_PROFILE='https://www.instagram.com/padhopadaoindia/';
var QA_EMAIL='Padhopadaoindia@gmail.com';
(function(){
function XL(a){return a[S.l]}
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var T={
 h:['Video Library','वीडियो लाइब्रेरी','Video Library'],
 d:['Hamare Instagram ke saare videos yahin dekho. Ek khatam hote hi agla video apne aap chalega. Video ke neeche sawal pucho.','हमारे Instagram के सारे वीडियो यहीं देखो। एक खत्म होते ही अगला वीडियो अपने आप चलेगा। वीडियो के नीचे सवाल पूछो।','Watch all our Instagram videos here. The next video plays automatically. Ask your questions under each video.'],
 fo:['Instagram follow karo','Instagram फॉलो करो','Follow on Instagram'],
 ld:['Videos load ho rahe hain…','वीडियो लोड हो रहे हैं…','Loading videos…'],
 no:['Videos jald aa rahe hain. Tab tak Instagram par dekho.','वीडियो जल्द आ रहे हैं। तब तक Instagram पर देखो।','Videos are coming soon. Meanwhile, watch on Instagram.'],
 er:['Videos abhi load nahi ho paaye. Internet check karke dobara try karo ya Instagram par dekho.','वीडियो अभी लोड नहीं हो पाए। इंटरनेट चेक करके दोबारा कोशिश करो या Instagram पर देखो।','Could not load videos right now. Check your internet and retry, or watch on Instagram.'],
 pv:['⏮ Pichla','⏮ पिछला','⏮ Previous'],nx:['Agla ⏭','अगला ⏭','Next ⏭'],
 au:['Auto-next: ON','ऑटो-नेक्स्ट: ON','Auto-next: ON'],ao:['Auto-next: OFF','ऑटो-नेक्स्ट: OFF','Auto-next: OFF'],
 ig:['Instagram par dekho','Instagram पर देखो','Open on Instagram'],sh:['Share','शेयर','Share'],
 sr:['Video dhundo…','वीडियो ढूँढो…','Search videos…'],
 qh:['💬 Sawal / Comment','💬 सवाल / कमेंट','💬 Questions / Comments'],
 qn:['Tumhara naam','आपका नाम','Your name'],qt:['Is video ke baare me apna sawal ya comment likho…','इस वीडियो के बारे में अपना सवाल या कमेंट लिखो…','Write your question or comment about this video…'],
 qs:['Sawal bhejo (Email)','सवाल भेजो (Email)','Send question (Email)'],qc:['Instagram par comment karo','Instagram पर कमेंट करो','Comment on Instagram'],
 qm:['Ye comments sirf tumhare device me save hain. Sabko dikhne wale comments ke liye Instagram par comment karo, aur sawal bhejne par hum jawab denge.','ये कमेंट सिर्फ आपके डिवाइस में सेव हैं। सबको दिखने वाले कमेंट के लिए Instagram पर कमेंट करो, और सवाल भेजने पर हम जवाब देंगे।','These notes are saved on your device only. For public comments use Instagram; send a question and we will reply.'],
 my:['Tumhare sawal','आपके सवाल','Your questions'],
 nv:['🎬 Naye videos','🎬 नए वीडियो','🎬 Latest videos'],all:['Saare videos dekho →','सारे वीडियो देखो →','See all videos →'],
 cp:['Link copy ho gaya','लिंक कॉपी हो गया','Link copied']
};
var LOCAL_VIDEOS=[{id:'local-msa-grr-ndc',src:'videos/msa-gage-rr-ndc.mp4',embed:'',thumb:'videos/msa-gage-rr-ndc.jpg',link:'https://www.padhopadaoindia.com/learn/grr.html',cap:'MSA: Gage R&R Acceptance Criteria aur ndc kya hai? Repeatability, Reproducibility aur AIAG guidelines aasan Hindi me.',title:'MSA: Gage R&R Acceptance Criteria & ndc',ts:'2026-12-12T00:00:00'},
{id:'local-ppap-18',src:'videos/ppap-18-elements.mp4',embed:'',thumb:'videos/ppap-18-elements.jpg',link:'https://www.padhopadaoindia.com/learn/ppap.html',cap:'PPAP kya hai? Production Part Approval Process ke 18 elements aur 5 submission levels aasan Hindi me. Daily Quality Knowledge.',title:'PPAP kya hai? 18 Elements aur 5 Submission',ts:'2026-12-12T12:00:00'},
{id:'local-bonus-tol-gdt',src:'videos/bonus-tolerance-gdt.mp4',embed:'',thumb:'videos/bonus-tolerance-gdt.jpg',link:'https://www.padhopadaoindia.com/learn/gdt.html',cap:'Bonus Tolerance in GD&T: MMC par size badalne se extra tolerance kaise milti hai? Hole aur Shaft ka example aasan Hindi me.',title:'Bonus Tolerance in GD&T (MMC)',ts:'2026-12-15T12:00:00'},
{id:'ig-DhF66dBI5dC',src:'',embed:'https://www.instagram.com/reel/DhF66dBI5dC/embed/captioned/',thumb:'',link:'https://www.instagram.com/reel/DhF66dBI5dC/',cap:'GD&T video from Padhopadao India Instagram.',title:'GD&T Video (Instagram)',ts:'2026-12-18T12:00:00'},
{id:'ig-DfzCBodR43Y',src:'',embed:'https://www.instagram.com/reel/DfzCBodR43Y/embed/captioned/',thumb:'',link:'https://www.instagram.com/reel/DfzCBodR43Y/',cap:'Padhopadao India Instagram reel.',title:'Padhopadao India Reel (Instagram)',ts:'2026-12-18T13:00:00'}];
function mergeLocal(l){var ids={};LOCAL_VIDEOS.forEach(function(x){ids[x.id]=1});return LOCAL_VIDEOS.concat((l||[]).filter(function(x){return !ids[x.id]}))}
var V={list:[],cur:0,auto:true,state:'idle',q:'',t:0};
function ck(){try{return JSON.parse(localStorage.getItem('ppiVid')||'null')}catch(e){return null}}
function saveCache(l){try{localStorage.setItem('ppiVid',JSON.stringify({t:Date.now(),l:l.slice(0,300)}))}catch(e){}}
function shortcode(u){var m=/instagram\.com\/(?:reel|reels|p|tv)\/([A-Za-z0-9_-]+)/.exec(u||'');return m?m[1]:''}
function norm(j){var a=Array.isArray(j)?j:(j&&(j.posts||j.data||j.items))||[];var o=[];
 a.forEach(function(p){var mt=String(p.mediaType||p.media_type||'').toUpperCase();var url=p.mediaUrl||p.media_url||'';
  var th=p.thumbnailUrl||p.thumbnail_url||(p.sizes&&p.sizes.medium&&p.sizes.medium.mediaUrl)||'';
  if(mt==='VIDEO'||/\.mp4(\?|$)/i.test(url)){var cap=p.caption||p.prunedCaption||'';var sc=shortcode(p.permalink);
   o.push({id:String(p.id||p.permalink||o.length),src:url,embed:(!url&&sc)?'https://www.instagram.com/reel/'+sc+'/embed':'',thumb:th,link:p.permalink||IG_PROFILE,cap:cap,title:(cap.split(/\n/)[0]||'Padhopadao India video').slice(0,90),ts:p.timestamp||''})}
  else if(mt==='CAROUSEL_ALBUM'&&p.children){}
 });
 o.sort(function(a,b){return (b.ts>a.ts)?1:(b.ts<a.ts?-1:0)});return o}
function fromLinks(){return VIDEO_LINKS.map(function(u,i){var c=shortcode(u);return c?{id:c,embed:'https://www.instagram.com/reel/'+c+'/embed',thumb:'',link:u,cap:'',title:'Video '+(i+1),ts:''}:null}).filter(Boolean)}
function load(force){
 if(V.state==='loading')return;if(!force&&V.state==='ready'&&Date.now()-V.t<300000)return;
 if(!VIDEO_FEED_URL){V.list=mergeLocal(fromLinks());V.state=V.list.length?'ready':'empty';V.t=Date.now();return}
 var c=ck();if(c&&c.l&&V.list.length<=LOCAL_VIDEOS.length){V.list=mergeLocal(c.l);V.state='ready'}
 if(!V.list.length)V.list=mergeLocal([]);V.state='ready';
 var url=VIDEO_FEED_URL+(VIDEO_FEED_URL.indexOf('?')<0?'?':'&')+'_='+Math.floor(Date.now()/60000);
 fetch(url).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){var l=norm(j);if(!l.length&&!V.list.length){V.state='ready'}else{if(l.length){var curId=V.list[V.cur]&&V.list[V.cur].id;V.list=mergeLocal(l);saveCache(l);var k=l.findIndex(function(x){return x.id===curId});V.cur=k<0?0:k}V.state='ready'}V.t=Date.now();refresh()}).catch(function(){if(!V.list.length)V.state='error';refresh()});
}
function refresh(){if(S.tab===19)rVid();if(S.tab===5)homeStrip()}
function vis(){var q=V.q.toLowerCase();return V.list.map(function(v,i){return {v:v,i:i}}).filter(function(x){return !q||(x.v.title+' '+x.v.cap).toLowerCase().indexOf(q)>=0})}
function qaKey(v){return 'ppiQA_'+v.id}
function getQA(v){try{return JSON.parse(localStorage.getItem(qaKey(v))||'[]')}catch(e){return[]}}
function player(v){
 if(v.src)return '<video id="vPl" controls playsinline preload="metadata" poster="'+E(v.thumb)+'" src="'+E(v.src)+'"></video>';
 if(V.ld!==v.id)return '<button type="button" id="vPl" class="vfc" data-vp="1" aria-label="Play"><span class="vfp">&#9654;</span><b>'+E(v.title)+'</b><small>'+(v.ext?'Instagram par dekhne ke liye tap karo':'Instagram video &mdash; chalane ke liye tap karo')+'</small></button>';
 return '<iframe id="vPl" title="'+E(v.title)+'" loading="lazy" allow="autoplay; encrypted-media; fullscreen" allowfullscreen src="'+E(v.embed)+'"></iframe>';
}
function qaHtml(v){var qa=getQA(v),h='<div class="vq"><div class="lb2">'+XL(T.qh)+'</div><input id="vqN" maxlength="40" placeholder="'+E(XL(T.qn))+'" value="'+E(localStorage.getItem('ppiQN')||'')+'"><textarea id="vqT" rows="3" maxlength="600" placeholder="'+E(XL(T.qt))+'"></textarea><div class="row"><button class="btn" type="button" data-vq="mail">✉️ '+XL(T.qs)+'</button><a class="btn alt" target="_blank" rel="noopener" href="'+E(v.link)+'">📷 '+XL(T.qc)+'</a></div><p class="nlpick" style="margin:8px 0 0">'+XL(T.qm)+'</p>';
 if(qa.length){h+='<div class="lb2" style="margin-top:12px">'+XL(T.my)+'</div>';qa.slice().reverse().forEach(function(x){h+='<div class="vc"><b>'+E(x.n||'—')+'</b>'+E(x.t)+'<br><small>'+E(x.d)+'</small></div>'})}
 return h+'</div>'}
window.rVid=function(){load(false);var el=document.getElementById('p19');
 var head='<div class="vh"><div class="lb2" style="color:#fff">🎬 Padhopadao India</div><h2>'+XL(T.h)+'</h2><p>'+XL(T.d)+'</p><a class="btn" target="_blank" rel="noopener" href="'+IG_PROFILE+'">📷 '+XL(T.fo)+'</a></div>';
 if(!V.list.length){var m=V.state==='loading'?T.ld:V.state==='error'?T.er:T.no;el.innerHTML=head+'<div class="c2"><p style="margin:0 0 12px">'+XL(m)+'</p><a class="btn" target="_blank" rel="noopener" href="'+IG_PROFILE+'">📷 '+XL(T.ig)+'</a>'+(V.state==='error'?' <button class="btn alt" type="button" data-vq="retry">↻ Retry</button>':'')+'</div>';return}
 if(V.cur>=V.list.length)V.cur=0;var v=V.list[V.cur];
 var keepQ=document.getElementById('vqT'),draft=keepQ?keepQ.value:'';
 var list=vis().map(function(x){var t=x.v;return '<button type="button" class="vt'+(x.i===V.cur?' on':'')+(t.thumb?'':' ph')+'" data-vi="'+x.i+'" aria-label="'+E(t.title)+'">'+(t.thumb?'<img loading="lazy" alt="" src="'+E(t.thumb)+'"><span class="vp">▶</span>':'🎬')+'<span class="vn">'+E(t.title)+'</span></button>'}).join('');
 el.innerHTML=head+'<div class="vwrap"><div><div class="vplay">'+player(v)+'<div class="vbar"><button class="btn alt" type="button" data-vq="prev">'+XL(T.pv)+'</button><button class="btn" type="button" data-vq="next">'+XL(T.nx)+'</button><button class="btn alt" type="button" data-vq="auto">'+XL(V.auto?T.au:T.ao)+'</button></div></div></div>'+
 '<div><p class="vtitle">'+E(v.title)+'</p><p class="vmeta">'+(V.cur+1)+' / '+V.list.length+(v.ts?' · '+E(new Date(v.ts).toLocaleDateString()):'')+'</p>'+(v.cap&&v.cap!==v.title?'<p style="white-space:pre-line;margin:0 0 10px">'+E(v.cap.slice(0,500))+'</p>':'')+
 '<div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn alt" target="_blank" rel="noopener" href="'+E(v.link)+'">📷 '+XL(T.ig)+'</a><button class="btn alt" type="button" data-vq="share">🔗 '+XL(T.sh)+'</button></div>'+qaHtml(v)+
 '<input id="vSearch" class="vsr" style="width:100%;box-sizing:border-box;margin-top:14px;border:1.5px solid #cfd6e2;border-radius:12px;padding:10px 12px;font:inherit" placeholder="'+E(XL(T.sr))+'" value="'+E(V.q)+'"><div class="vlist">'+list+'</div></div></div>';
 var tx=document.getElementById('vqT');if(tx&&draft)tx.value=draft;
 var pl=document.getElementById('vPl');if(pl&&pl.tagName==='VIDEO'){pl.addEventListener('ended',function(){if(V.auto)go(V.cur+1,true)});pl.addEventListener('error',function(){if(V.auto&&V.list.length>1)setTimeout(function(){go(V.cur+1,true)},800)});if(V.play){var pr=pl.play();if(pr&&pr.catch)pr.catch(function(){pl.muted=true;pl.play().catch(function(){})})}}
 V.play=false;
 var s=document.getElementById('vSearch');if(s&&V.q){s.focus();s.setSelectionRange(s.value.length,s.value.length)}
};
function go(i,play){if(!V.list.length)return;V.cur=(i+V.list.length)%V.list.length;V.play=!!play;rVid();if(!play||true){var p=document.getElementById('vPl');if(p&&window.innerWidth<900)p.scrollIntoView({block:'center',behavior:'smooth'})}}
var p19=document.getElementById('p19');
p19.addEventListener('click',function(e){var b=e.target.closest('[data-vi],[data-vq],[data-vp]');if(!b)return;
 if(b.dataset.vp){var cv=V.list[V.cur];if(cv.ext){window.open(cv.link,'_blank','noopener');return}V.ld=cv.id;rVid();return}
 if(b.dataset.vi!==undefined){go(+b.dataset.vi,true);return}
 var k=b.dataset.vq,v=V.list[V.cur];
 if(k==='prev')go(V.cur-1,true);else if(k==='next')go(V.cur+1,true);
 else if(k==='auto'){V.auto=!V.auto;b.textContent=XL(V.auto?T.au:T.ao)}
 else if(k==='retry'){V.state='idle';V.list=[];load(true);rVid()}
 else if(k==='share'&&v){var u=v.link;if(navigator.share)navigator.share({title:v.title,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){b.textContent='✓ '+XL(T.cp)})}
 else if(k==='mail'&&v){var n=document.getElementById('vqN').value.trim(),t=document.getElementById('vqT').value.trim();if(!t){document.getElementById('vqT').focus();return}
  try{localStorage.setItem('ppiQN',n)}catch(x){}
  var qa=getQA(v);qa.push({n:n,t:t,d:new Date().toLocaleString()});try{localStorage.setItem(qaKey(v),JSON.stringify(qa.slice(-30)))}catch(x){}
  location.href='mailto:'+QA_EMAIL+'?subject='+encodeURIComponent('Sawal: '+v.title)+'&body='+encodeURIComponent(t+'\n\n— '+(n||'')+'\nVideo: '+v.link);
  document.getElementById('vqT').value='';rVid()}
});
p19.addEventListener('input',function(e){if(e.target.id==='vSearch'){V.q=e.target.value;var keep=document.getElementById('vqT').value;rVid();document.getElementById('vqT').value=keep}});
/* Home strip */
function homeStrip(){var el=document.getElementById('p5');if(!el)return;var old=el.querySelector('.vhome');if(old)old.remove();
 var anchor=el.querySelectorAll('.c2');var tgt=el.querySelector('.mk');if(!tgt)return;
 var l=V.list.slice(0,10);
 var h='<div class="c2 vhome"><div class="lb2">'+XL(T.nv)+'</div>'+(l.length?'<div class="vhs">'+l.map(function(t,i){return '<button type="button" class="vt'+(t.thumb?'':' ph')+'" data-vh="'+i+'" aria-label="'+E(t.title)+'">'+(t.thumb?'<img loading="lazy" alt="" src="'+E(t.thumb)+'"><span class="vp">▶</span>':'🎬')+'<span class="vn">'+E(t.title)+'</span></button>'}).join('')+'</div>':'<p style="margin:6px 0 0">'+XL(T.no)+'</p>')+'<div class="pcact" style="justify-content:flex-start"><button class="btn" type="button" data-go="19">'+XL(T.all)+'</button><a class="btn alt" target="_blank" rel="noopener" href="'+IG_PROFILE+'">📷 '+XL(T.fo)+'</a></div></div>';
 tgt.insertAdjacentHTML('afterend',h)}
document.getElementById('p5').addEventListener('click',function(e){var b=e.target.closest('[data-vh]');if(!b)return;V.cur=+b.dataset.vh;V.play=true;S.tab=19;render();window.scrollTo(0,0)});
var _rH2=rHome;rHome=function(){_rH2();load(false);homeStrip()};
load(false);render();
})();
