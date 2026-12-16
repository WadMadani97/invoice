/* العمل بدون شبكة. عند رفع تعديل جديد غيّر v1 إلى v2 ... */
const CACHE = 'mustafa-invoices-v2';
const FILES = ['./', 'index.html', 'app.js?v=3', 'manifest.json', 'images/logo.png', 'images/stamp.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.allSettled(FILES.map(f => c.add(new Request(f, {cache: 'reload'})))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('mustafa-invoices-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// الشبكة أولاً (لتصل التحديثات)، وعند انقطاعها أو بطئها: النسخة المحفوظة
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  const net = fetch(req).then(async res => {
    if (res.ok || res.type === 'opaque') {
      const copy = res.clone();
      (await caches.open(CACHE)).put(req, copy).catch(() => {});
    }
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const hit = await caches.match(req) ||
      (new URL(req.url).origin === location.origin ? await caches.match(req, {ignoreSearch: true}) : null) ||
      (req.mode === 'navigate' ? await caches.match('index.html') : null);
    if (!hit) return net;
    return Promise.race([net, new Promise(r => setTimeout(() => r(hit), 2500))]).catch(() => hit);
  })());
});
