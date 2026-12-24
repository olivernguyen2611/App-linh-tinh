/* Dùng ngoại tuyến. Mỗi lần đổi ?v= trong index.html thì đổi V cho khớp. */
const V='4',C='onyk-'+V,js=['models','data-ctch','data-noi','data-ca','data-ca2','truc','data-vd0','data-vd1','data-vd2','data-vd3','data-vq','on128','app'];
const F=['./','style.css?v='+V,...js.map(f=>`${f}.js?v=${V}`),'manifest.webmanifest','icon-192.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
/* cùng tên miền còn các app khác, chỉ dọn bộ nhớ đệm của trang này */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('onyk-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
  if(r.mode=='navigate')return e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./',y))}return x}).catch(()=>caches.open(C).then(c=>c.match('./'))));
  if(u.origin==location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok)c.put(r,x.clone());return x}))});
