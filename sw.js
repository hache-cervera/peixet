/* La app funciona sin cobertura. Con internet, coge siempre la ultima version publicada */
const C='peixet-app',F='peixet-fotos',B=['./','archivo.woff2','icon-192.png','icon-512.png','manifest.json','frases.txt'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(B)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.includes('/fotos/')){e.respondWith(caches.open(F).then(c=>c.match(u.href)).then(r=>r||new Response('',{status:404})));return}
 const k=e.request.mode==='navigate'?new URL('./',registration.scope).href:u.href;
 e.respondWith((async()=>{const c=await caches.open(C),v=await c.match(k),red=fetch(k,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(k,r.clone());return r});
  if(!v)return red;red.catch(()=>{});return Promise.race([red.catch(()=>v),new Promise(r=>setTimeout(()=>r(v),2500))])})())});
