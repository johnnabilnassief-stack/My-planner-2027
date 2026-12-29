const C='my2027-v1',A=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting()));
onactivate=e=>e.waitUntil(clients.claim());
onfetch=e=>e.respondWith(fetch(e.request).then(r=>{if(r.ok){let x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
onnotificationclick=e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))};
