const P='kids-home-',C=P+'a73549bfab',F=["./","manifest.webmanifest","icon-180.png","block-island/icon-512.png","silly-pups/icon-512.png","awu-hanzi/icon-512.png"],B=new URL('./',location).href,U=F.map(f=>new URL(f,B).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(U.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url.split(/[?#]/)[0];if(e.request.method==='GET'&&U.includes(u))e.respondWith(fetch(e.request).catch(()=>caches.open(C).then(c=>c.match(u)).then(r=>r||Response.error())))});
