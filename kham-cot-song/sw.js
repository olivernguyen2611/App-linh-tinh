/* App đã chuyển sang repo kham-cot-song. Tệp này chỉ để máy còn lưu bản cũ tự gỡ và mở trang chuyển hướng. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('kcs-'))await caches.delete(k);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
