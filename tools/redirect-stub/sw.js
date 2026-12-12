// Самоуничтожающийся service worker для старого адреса zhalgau.github.io.
// Лежит на том же пути, что и прежний sw.js: браузер сам проверяет обновление
// воркера, находит этот, он чистит ВСЕ кэши, снимает регистрацию и
// перезагружает открытые вкладки — те попадают на заглушку-пересылку.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(event){
  event.waitUntil((async function(){
    try{ var keys = await caches.keys(); await Promise.all(keys.map(function(k){ return caches.delete(k); })); }catch(e){}
    try{ await self.registration.unregister(); }catch(e){}
    try{
      var cs = await self.clients.matchAll({type:'window'});
      cs.forEach(function(c){ try{ c.navigate(c.url); }catch(e){} });
    }catch(e){}
  })());
});
// Ничего не перехватываем: запросы идут в сеть.
