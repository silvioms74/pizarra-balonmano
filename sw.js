const CACHE="balonmano-aa8b41e1";
const FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("balonmano-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// primero la copia guardada; las tipografías se guardan la primera vez que se descargan
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  e.respondWith(caches.match(r,{ignoreSearch:r.mode==="navigate"}).then(hit=>hit||fetch(r).then(res=>{
    if(/fonts\.(googleapis|gstatic)\.com$/.test(new URL(r.url).hostname)){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}
    return res;
  })));
});
