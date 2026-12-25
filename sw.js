const CACHE = 'shtamp-55ca11223f8d';
const FILES = ["./","./_expo/static/js/web/index-b7eb6ed6cdc70f1ce126bedaea93185d.js","./favicon.ico","./fonts/jetbrains-mono-LICENSE.txt","./fonts/jetbrains-mono-cyrillic.woff2","./fonts/jetbrains-mono-latin.woff2","./fonts/onest-LICENSE.txt","./fonts/onest-cyrillic.woff2","./fonts/onest-latin.woff2","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./manifest.json"];
// cache: 'reload' берёт файлы с сайта, а не из памяти браузера: иначе в новую версию попадали старые файлы.
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter((k) => k.startsWith('shtamp-') && k !== CACHE);
    await Promise.all(old.map((k) => caches.delete(k)));
    await self.clients.claim();
    // Это обновление, а не первая установка: сразу показываем новую версию.
    if (old.length) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
  })());
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
