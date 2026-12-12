const D='plan-data',SH='plan-shell';
async function check(){const r=await (await caches.open(D)).match('alerts');if(!r)return;const l=await r.json(),t=new Date(),k=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');for(const a of l)if(a.from<=k&&k<=a.d)await self.registration.showNotification('Aviso: '+a.n,{body:a.d===k?'Hoy':a.d,tag:a.id+k,icon:'icon-192.png'})}
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(SH).then(c=>c.addAll(['./','index.html','icon.svg','icon-192.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('periodicsync',e=>{if(e.tag==='avisos')e.waitUntil(check())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(SH).then(h=>h.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(self.registration.showNotification(d.t||'Aviso',{body:d.b||'',icon:'icon-192.png'}))});
