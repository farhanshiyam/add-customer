const CACHE='rgce-entry-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','manifest.json','icon-192.png','logo.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* newest copy from the internet first; the saved copy only when offline. Server data is never cached. */
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  const lib=u.host==='cdnjs.cloudflare.com'||(u.host==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/'));
  if(r.method!=='GET'||!(lib||u.origin===location.origin))return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}
    return res;
  }).catch(()=>caches.match(r).then(hit=>hit||(r.mode==='navigate'?caches.match('./'):Response.error()))));
});
