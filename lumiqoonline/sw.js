// Puslapis atsidaro ir be interneto: pirma bandoma gauti naujausią, o nepavykus rodoma išsaugota kopija.
const KEEP = 'lumiqo-476aed0ed3', FILES = ['./', 'icon.png', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(KEEP).then((c) => c.addAll(FILES)).catch(() => 0)); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith('lumiqo-') && k !== KEEP).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(new URL(self.registration.scope).pathname)) return; const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(KEEP).then((k) => k.put(key, c)).catch(() => 0)); } return r; }).catch(() => caches.match(key).then((r) => r || Response.error())));
});
