/* MyRoles v4.0 offline app shell. Never caches AI or user data. */
const CACHE='myroles-shell-v40-navigation-keyboard-1';
const INDEX=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.add(new Request(INDEX,{cache:'reload'}));await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('myroles-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'&&(u.pathname===new URL(INDEX).pathname||u.pathname===new URL(self.registration.scope).pathname)){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok)await c.put(INDEX,r.clone());return r}catch{const r=await c.match(INDEX);return r||Response.error()}})())}});
