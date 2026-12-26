const C='pgz13-v4';
const ASSETS=['./','./index.html','./manifest.json','./icon192-1.png','./icon512-1.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pgz13-v')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(async response=>{
    if(response.ok&&response.type!=='opaque'){
      try { const c=await caches.open(C); await c.put(e.request,response.clone()); } catch {}
    }
    return response;
  }).catch(async()=>{
    const c=await caches.open(C);
    return (await c.match(e.request)) || (e.request.mode==='navigate' ? await c.match('./index.html') : undefined) || Response.error();
  }));
});
