// Hatch² offline support. Change VERSION whenever you change an icon, the font or the manifest.
const PREFIX = 'hatch2-';
const VERSION = PREFIX + 'v1';
const FILES = [
  './', 'manifest.webmanifest', 'inter.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION)
    .then(cache => cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  if (request.mode !== 'navigate' && request.cache === 'no-cache') return;   // the game's update check goes straight to the server
  if (request.mode === 'navigate') {
    // Newest game when online, saved copy when offline (or when the connection stalls)
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        const fresh = await fetch(request, { cache: 'no-cache', signal: AbortSignal.timeout(4000) });
        if (fresh.ok && !fresh.redirected) event.waitUntil(cache.put('./', fresh.clone()));
        if (fresh.status < 500) return fresh;
      } catch (e) { /* offline */ }
      return (await cache.match('./')) || Response.error();
    })());
  } else {
    event.respondWith(caches.open(VERSION).then(c => c.match(request)).then(hit => hit || fetch(request)));
  }
});
