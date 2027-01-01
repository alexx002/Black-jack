/* Réseau d'abord, copie locale si pas de connexion : les mises à jour arrivent toujours. */
const C='bj-1',BASE=['./','peerjs.min.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bj-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const put=(k,r)=>{if(r.ok||r.type==='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(k,x))}return r};
  if(/^fonts\./.test(u.hostname))return e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>put(e.request,r))));
  if(u.origin!==location.origin||u.pathname.includes('/tv'))return;
  const k=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(fetch(e.request).then(r=>put(k,r)).catch(()=>caches.match(k).then(m=>m||Response.error())))});
