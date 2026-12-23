/* Старий service worker кореня сайту вимкнено: застосунки переїхали у власні теки
   (/krok-antimicrobials/ — фармакологія, /edki-farmakognoziya/ — фармакогнозія).
   Цей файл лише знімає стару реєстрацію й очищає її кеш. */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    var cs = await self.clients.matchAll({type: 'window'});
    cs.forEach(function (c) { c.navigate(c.url); });
  })());
});
