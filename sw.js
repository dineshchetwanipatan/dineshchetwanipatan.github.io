/* Offline cache. Newest page from the internet first, saved copy when offline. */
const NAME = 'pocket-party-v4';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== NAME).map(n => caches.delete(n))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET') return;
  if (q.mode === 'navigate') {
    e.respondWith(fetch(q.url, { cache: 'no-cache' }).then(r => {
      if (!r.ok) throw new Error('bad response');
      const copy = r.clone(); e.waitUntil(caches.open(NAME).then(c => c.put('./index.html', copy)));
      return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(q).then(r => r || fetch(q)));
});
