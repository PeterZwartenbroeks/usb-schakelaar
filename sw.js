// "Service worker": bewaart de pagina op je gsm, zodat de app ook zonder
// internet opent. Verander je index.html? Verhoog dan het versienummer.
const VERSIE = 'usb-schakelaar-v2';
const BESTANDEN = ['./', 'index.html', 'manifest.json', 'icoon-192.png', 'icoon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIE).then(c => c.addAll(BESTANDEN)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(namen =>
    Promise.all(namen.filter(n => n !== VERSIE).map(n => caches.delete(n)))));
});

// Eerst het internet proberen (voor updates), anders de bewaarde versie.
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
