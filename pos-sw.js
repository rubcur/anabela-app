// Service worker del POS: guarda la app para abrirla sin internet. Solo controla la página del POS.
const C='pos-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll([self.registration.scope,'manifest-pos.json','icon-pos-192.png','icon-pos-512.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function limpio(r){return r.redirected?new Response(await r.blob(),{status:r.status,headers:r.headers}):r}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C);try{const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}catch(_){const h=await c.match(r,{ignoreSearch:true});if(h)return limpio(h);if(r.mode==='navigate'){const p=await c.match(self.registration.scope,{ignoreSearch:true});if(p)return limpio(p)}return Response.error()}})())});
