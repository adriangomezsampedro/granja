// Primero la red, para recibir los cambios; sin conexión, la última copia guardada.
const C = 'granja-v1', F = ['./', 'index.html', 'art.js', 'game.js', 'awake.mp4', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'pixelify-sans-latin-500-normal.woff2', 'pixelify-sans-latin-700-normal.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.headers.has('range')) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
