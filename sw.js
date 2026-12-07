const C='alu-v21',F=['./','index.html','data.js','schuco.js','dwg.js','acc.js','lookup.js','xlsx.full.min.js','cairo.woff','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
const net=/\.(html|js)$|\/$/.test(u.pathname)||r.mode==='navigate';
if(net){e.respondWith(fetch(r,{cache:'no-store'}).then(n=>{if(n&&n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(r,cp))}return n}).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))))}
else e.respondWith(caches.match(r).then(x=>x||fetch(r).then(n=>{if(n&&n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(r,cp))}return n})))});
