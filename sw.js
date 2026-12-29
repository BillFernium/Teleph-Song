// Red primero: los cambios se ven siempre. La copia guardada solo sirve sin internet.
const CACHE='musica-v1';
const APP=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(APP)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('musica-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 // data.json, audio y sitios externos nunca se guardan
 const esApp=u.origin===location.origin&&APP.some(f=>new URL(f,self.registration.scope).pathname===u.pathname);
 if(e.request.method!=='GET'||!esApp)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copia=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copia))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
