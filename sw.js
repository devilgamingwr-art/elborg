/* البرج — كاش بسيط: اللعبة بتشتغل من غير نت بعد أول فتحة */
const CACHE = 'elborg-v1';
const FILES = ['./', 'index.html', 'css/app.css', 'js/app.js', 'js/screens.js', 'js/modes.js',
  'js/content/g4.js', 'js/content/g5.js', 'js/content/g6.js', 'js/content/p1.js', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match('index.html'))));
});
