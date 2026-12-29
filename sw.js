const C='shop-v4',F=['./','index.html','manifest.json','icon.png','icon192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put(e.request,r.clone());return r});
const old=caches.match(e.request,{ignoreSearch:true});
e.waitUntil(net.catch(()=>{}));
e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]).then(r=>r.ok?r:old.then(h=>h||r)).catch(()=>old.then(h=>h||net)))});
