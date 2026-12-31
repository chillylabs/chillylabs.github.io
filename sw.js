/* anasayfa bellekten hemen açılır; yenisini sayfa kendi kontrol eder. İnternet yokken de oynanır */
const A="chilly";self.addEventListener("install",e=>{e.waitUntil(caches.open(A).then(c=>c.add(new Request("./",{cache:"reload"}))).then(()=>self.skipWaiting()))});self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url),k=new URL("./",self.registration.scope);if(e.request.method!=="GET"||u.origin!==k.origin||!u.href.startsWith(k.href)||u.pathname.endsWith("surum.txt")||u.pathname.endsWith("sw.js"))return;
 if(e.request.mode==="navigate"&&u.pathname===k.pathname){e.respondWith(caches.open(A).then(async c=>await c.match("./")||fetch(e.request).then(r=>{if(r.ok)c.put("./",r.clone());return r})));return}
 if(u.pathname===k.pathname)return;
 if(u.pathname.endsWith("oyunlar.js")){e.respondWith(caches.open(A).then(async c=>{const m=await c.match(e.request);if(m)return m;const r=await fetch(e.request);if(r.ok){for(const q of await c.keys())if(q.url.includes("oyunlar.js"))await c.delete(q);c.put(e.request,r.clone())}return r}));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok)caches.open(A).then(c=>c.put(e.request,r));return r.clone()}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||Response.error())))});
