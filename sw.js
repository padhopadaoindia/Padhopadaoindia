/* Padhopadao India service worker: faster repeat visits + offline for visited pages. */
var V='ppi-v1',CORE=['/','/ppi-fun.css','/ppi-fun.js','/logo.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range')||/^\/(videos|owner\.html)/.test(u.pathname))return;
 if(r.mode==='navigate'){ /* pages: network first, cached copy when offline */
  e.respondWith(fetch(r).then(function(res){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)});return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('/')})}));return}
 /* assets: serve cached copy fast, refresh in background */
 e.respondWith(caches.match(r).then(function(m){var net=fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res}).catch(function(){return m});return m||net}))});
