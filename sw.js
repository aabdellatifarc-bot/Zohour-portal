const C="club-v17",SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./club-logo.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url),ours=u.origin===location.origin,cdn=/jsdelivr\.net|tesseract|unpkg\.com/.test(u.host);
  if(!ours&&!cdn)return;
  if(ours&&(r.mode==="navigate"||u.pathname.endsWith("index.html"))){
    e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))));return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x})));
});

