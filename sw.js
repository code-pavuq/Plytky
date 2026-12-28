// Сторінка: спершу мережа, без неї — збережена копія. Шрифти й іконки: спершу копія.
const C = 'tiles-1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon-180.png']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || q.cache === 'no-store' || u.pathname.endsWith('.apk')) return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname); if (u.origin !== location.origin && !font) return;
  const page = q.mode === 'navigate', key = page ? './' : q;
  e.respondWith((async () => {
    const c = await caches.open(C), old = await c.match(key);
    if (old && !page) return old;
    const net = fetch(page ? new Request(u.origin+u.pathname, {cache:'no-cache'}) : q).then(r => { if (r.ok || r.type === 'opaque') c.put(key, r.clone()); return r; });
    if (!old) return net;
    net.catch(() => {});
    return Promise.race([net.then(r => r.ok ? r : old).catch(() => old), new Promise(r => setTimeout(r, 2500, old))]);
  })());
});
