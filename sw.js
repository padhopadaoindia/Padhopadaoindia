/* Padhopadao India service worker: faster repeat visits + offline for visited pages. */
var V='ppi-v11',CORE=['/','/ppi-fun.css','/ppi-fun.js','/logo.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range')||/^\/(videos|owner\.html)/.test(u.pathname))return;
 if(r.mode==='navigate'){ /* pages: network first (3 s), cached copy when offline or slow */
  e.respondWith(new Promise(function(ok){var done=false,t=setTimeout(function(){caches.match(r).then(function(m){if(m&&!done){done=true;ok(m)}})},3000);
   fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}clearTimeout(t);if(!done){done=true;ok(res)}}).catch(function(){clearTimeout(t);caches.match(r).then(function(m){return m||caches.match('/')}).then(function(m){if(!done){done=true;ok(m||Response.error())}})})}));return}
 /* versioned code (?v=N): the page always names the newest version, so a cached copy is safe and instant */
 if(/\.(js|css)$/.test(u.pathname)&&/[?&]v=/.test(u.search)){
  e.respondWith(caches.match(r).then(function(m){if(m)return m;return fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res})}));return}
 /* code (js/css/json): network first so updates reach installed apps at once, cached copy if offline or slow */
 if(/\.(js|css|webmanifest|json)$/.test(u.pathname)){
  e.respondWith(new Promise(function(ok){var done=false,t=setTimeout(function(){caches.match(r).then(function(m){if(m&&!done){done=true;ok(m)}})},1500);
   fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}clearTimeout(t);if(!done){done=true;ok(res)}}).catch(function(){clearTimeout(t);caches.match(r).then(function(m){if(!done){done=true;ok(m||Response.error())}})})}));return}
 /* images/fonts: serve cached copy fast, refresh in background */
 e.respondWith(caches.match(r).then(function(m){var net=fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res}).catch(function(){return m});return m||net}))});
