// Rede primeiro (para apanhar receitas novas), cache quando não há rede
const CACHE='favas-2b7df3f0ce';
const BASE=['./','index.html','dados.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','fontes/outfit-400.woff2','fontes/outfit-500.woff2','fontes/outfit-600.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  const guarda=r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r};
  if(u.origin===location.origin)
    e.respondWith(fetch(e.request.mode==='navigate'?u.href:e.request,{cache:'no-cache'}).then(guarda).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
  else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(guarda)));
});
