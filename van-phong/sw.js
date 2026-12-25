// Lưu app để mở được khi mất mạng. Đổi số bản khi thay tệp trong thu-vien/.
const KHO='van-phong-3d-1',TEP=['./','canh-3d.js','manifest.webmanifest','thu-vien/three.min.js','thu-vien/OrbitControls.js','thu-vien/BeVietnamPro-Regular.ttf','thu-vien/BeVietnamPro-SemiBold.ttf','thu-vien/BeVietnamPro-ExtraBold.ttf','app/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(KHO).then(c=>c.addAll(TEP)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('van-phong-3d-')&&x!=KHO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.startsWith('/api/'))return;
 const net=()=>fetch(e.request).then(r=>{if(r.ok){const b=r.clone();e.waitUntil(caches.open(KHO).then(c=>c.put(e.request,b)))}return r});
 e.respondWith(u.pathname.includes('/thu-vien/')?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
