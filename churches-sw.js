const CACHE='churches-v1',PAGE='churches.html';
const LIB=['leaflet.min.css','leaflet.min.js'].map(f=>'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/'+f);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([PAGE,...LIB])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('churches-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate')e.respondWith(
    fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(PAGE,c)))}return r}).catch(()=>caches.match(PAGE)));
  else if(LIB.includes(e.request.url))e.respondWith(caches.match(e.request.url).then(r=>r||fetch(e.request)));
});
