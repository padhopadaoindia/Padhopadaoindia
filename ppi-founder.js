/* Padhopadao India: founder credit, Ajay Yadav, in the important places (header, home, footer). */
(function(){
var N='Ajay Yadav',R=['Founder','फ़ाउंडर','Founder'],
T=['Padhopadao India aur Quality Gyan ke founder. 10 saal ke quality experience se aasan bhasha me sikhate hain.','पढ़ोपढ़ाओ इंडिया और क्वालिटी ज्ञान के फ़ाउंडर। 10 साल के क्वालिटी अनुभव से आसान भाषा में सिखाते हैं।','Founder of Padhopadao India and Quality Gyan. Teaches in simple language from 10 years of quality experience.'],
B=['Ajay Yadav se milo','अजय यादव से मिलो','Meet Ajay Yadav'],FL=['Founder','फ़ाउंडर','Founder'];
function L(){try{return typeof S.l==='number'?S.l:0}catch(e){return 0}}
function css(){if(document.getElementById('fd-css'))return;var s=document.createElement('style');s.id='fd-css';s.textContent=
'.fd{display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,#0c1829,#16304f);color:#fff;border-radius:20px;padding:14px 16px;margin:0 0 16px;box-shadow:0 10px 26px -14px rgba(12,24,41,.6);border:1px solid rgba(244,181,0,.35)}.fd img{width:72px;height:72px;border-radius:50%;object-fit:cover;object-position:50% 18%;border:3px solid #f4b500;flex:none;background:#fff}.fd small{display:block;color:#f4b500;font:700 12px Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase}.fd b{display:block;font:800 22px Baloo 2,Mukta,system-ui,sans-serif;line-height:1.15;margin:1px 0 3px}.fd p{margin:0;font-size:13px;color:#cfd9e8;line-height:1.4}.fd button{margin-top:8px;background:#f4b500;color:#0c1829;border:0;border-radius:999px;padding:8px 14px;min-height:38px;font:800 13px Mukta,system-ui,sans-serif;cursor:pointer}@media(max-width:420px){.fd{align-items:flex-start}.fd img{width:60px;height:60px}.fd b{font-size:19px}}'+
'header.ppi-hd small.fdh,.pn small.fdh{letter-spacing:.01em}.ft-fd{margin:10px 0 0;font-weight:700;color:var(--ink,#0f1b2d)}';
document.head.appendChild(s)}
function hdr(){var sm=document.querySelector('header .pn small,header small');if(sm&&!sm.classList.contains('fdh')){sm.classList.add('fdh');var tx='Founder: '+N+' • Padhopadao India';if(sm.textContent!==tx)sm.textContent=tx}}
function ftr(){var f=document.getElementById('ft');if(f&&!f.querySelector('.ft-fd')&&f.children.length){var p=document.createElement('p');p.className='ft-fd';p.textContent='© Padhopadao India • '+FL[L()]+': '+N;f.appendChild(p)}}
function home(){var p5=document.getElementById('p5');if(!p5)return;var hero=p5.querySelector('.hero');if(!hero)return;var old=p5.querySelector('.fd');var l=L();
 var g=p5.querySelector('#qsGrid');if(!g)return;if(old&&old.getAttribute('data-l')==l&&old.previousElementSibling===g)return;if(old)old.remove();css();
 var d=document.createElement('section');d.className='fd no-print';d.setAttribute('data-l',l);d.innerHTML='<img src="ajay.jpg" alt="'+N+'" width="72" height="72"><div><small>'+R[l]+'</small><b>'+N+'</b><p>'+T[l]+'</p><button type="button">'+B[l]+' &rarr;</button></div>';
 d.querySelector('button').onclick=function(){var tb=document.querySelector('#tabs button[data-t="6"]');if(tb)tb.click();try{scrollTo(0,0)}catch(e){}};g.insertAdjacentElement('afterend',d)}
var q=0;function tick(){clearTimeout(q);q=setTimeout(function(){css();hdr();document.querySelectorAll('.fd,.ft-fd').forEach(function(e){e.remove()})},80)}
function init(){tick();new MutationObserver(tick).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
