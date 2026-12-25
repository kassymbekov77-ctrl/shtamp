const CACHE = 'shtamp-31daedf81da2';
const FILES = ["./","./_expo/static/js/web/index-6cdaf7564bf6f51ced0e46f380878e1f.js","./favicon.ico","./fonts/jetbrains-mono-LICENSE.txt","./fonts/jetbrains-mono-cyrillic.woff2","./fonts/jetbrains-mono-latin.woff2","./fonts/onest-LICENSE.txt","./fonts/onest-cyrillic.woff2","./fonts/onest-latin.woff2","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./manifest.json"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('shtamp-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
