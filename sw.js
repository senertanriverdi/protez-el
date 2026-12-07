/* Çevrimdışı çalışma: uygulama dosyalarını önbelleğe alır */
const ONBELLEK = 'protez-el-v2';
const DOSYALAR = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== ONBELLEK).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(y => {
    if (y.ok && new URL(e.request.url).origin === location.origin) { const k = y.clone(); caches.open(ONBELLEK).then(c => c.put(e.request, k)); }
    return y;
  }).catch(() => caches.match('index.html'))));
});
