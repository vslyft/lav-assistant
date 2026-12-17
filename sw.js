const prefix='lav-shell-'+self.registration.scope,cache=prefix+'-13c15f19b6e6'
const files=['./','./index.html','./icon192.png','./icon512.png','./manifest.webmanifest'].map(f=>new URL(f,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix+'-')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!files.includes(e.request.url))return;e.respondWith(caches.open(cache).then(async c=>await c.match(e.request)||fetch(e.request)))})