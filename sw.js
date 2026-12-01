// Lưu game vào máy để chơi offline
const V='noithu-v6';
const FILES=['./','./index.html','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png','./tiles/01.png','./tiles/02.png','./tiles/03.png','./tiles/04.png','./tiles/05.png','./tiles/06.png','./tiles/07.png','./tiles/08.png','./tiles/09.png','./tiles/10.png','./tiles/11.png','./tiles/12.png','./tiles/13.png','./tiles/14.png','./tiles/15.png','./tiles/16.png','./tiles/17.png','./tiles/18.png','./tiles/19.png','./tiles/20.png','./tiles/21.png','./tiles/22.png','./tiles/23.png','./tiles/24.png','./tiles/25.png','./tiles/26.png','./tiles/27.png','./tiles/28.png','./tiles/29.png','./tiles/30.png','./tiles/31.png','./tiles/32.png','./tiles/33.png','./tiles/34.png','./tiles/35.png','./tiles/36.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));});
