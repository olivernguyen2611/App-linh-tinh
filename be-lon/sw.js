/* Dùng ngoại tuyến. Mỗi lần đổi ?v= trong index.html thì đổi V cho khớp. Không đụng tới IndexedDB nên số đo không mất khi cập nhật. */
const V='1',C='be-lon-'+V;
const F=['./',...['style.css','who.js','tinh.js','noidung.js','bieudo.js','app.js'].map(f=>f+'?v='+V),'manifest.webmanifest','icon-192.png','icon-180.png',...['ba-l','ba-v','bv-l400','bv-v400','bv-l600','bv-v600'].map(f=>'font/'+f+'.woff2')];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(F);await c.add('vuon.js?v='+V).catch(()=>{})}).then(()=>self.skipWaiting())));
/* cùng tên miền còn các app khác, chỉ dọn bộ nhớ đệm của app này */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('be-lon-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
  if(r.mode=='navigate')return e.respondWith((async()=>{const c=await caches.open(C),cu=await c.match('./');
    const moi=fetch(r).then(x=>{if(x.ok&&!x.redirected)c.put('./',x.clone());return x});
    if(!cu)return moi;moi.catch(()=>{});
    /* mạng yếu thì sau 2,5 giây mở bản đã lưu */
    return Promise.race([moi.catch(()=>cu),new Promise(k=>setTimeout(()=>k(cu),2500))])})());
  e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok)c.put(r,x.clone());return x}))});
