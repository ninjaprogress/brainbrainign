const CACHE='cortex-v1.4.0';
const CORE=['/','/index.html','/styles.css','/app.js','/config.js','/manifest.webmanifest','/privacy.html','/terms.html','/assets/icons/favicon.svg','/assets/icons/icon-192.png','/assets/icons/icon-512.png','/assets/icons/maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url); if(u.origin!==self.location.origin)return;
  const networkFirst=e.request.mode==='navigate'||['/app.js','/styles.css','/config.js','/manifest.webmanifest'].includes(u.pathname);
  if(networkFirst){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request.mode==='navigate'?'/index.html':e.request,c))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'/index.html':e.request)));return}
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})));
});
