// Network-first (revalidating past the HTTP cache) so a reload always gets the latest deploy; cache is the offline fallback.
const C="fx-impact-v3",SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon-v2.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).catch(()=>{}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting()});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;const same=new URL(q.url).origin===location.origin;
 if(same&&new URL(q.url).pathname.endsWith("version.json"))return;
 e.respondWith(fetch(same?new Request(q,{cache:"no-cache"}):q).then(r=>{if(r.ok&&(r.type==="basic"||r.type==="cors")){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r})
 .catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))))});
