const CACHE='little-treasury-offline-v1';
const sdk=['app','auth','firestore'].map(x=>`https://www.gstatic.com/firebasejs/11.10.0/firebase-${x}.js`);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.json',...sdk])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;if(r.mode==='navigate'&&u.origin===self.location.origin&&u.pathname.startsWith(new URL(self.registration.scope).pathname)){e.respondWith(fetch(r).then(async x=>{if(x.ok){const c=await caches.open(CACHE);await c.put('./index.html',x.clone());}return x;}).catch(()=>caches.match('./index.html')));return;}if(sdk.includes(u.href))e.respondWith(caches.match(r).then(x=>x||fetch(r)));});
