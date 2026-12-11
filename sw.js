// Offline support: cache the game and its images on first visit, then serve them from the cache.
const CACHE = 'pti-v2';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'])));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Leave cloud-save traffic alone; only cache the game itself, its fonts and the sign-in library.
  const u = new URL(req.url);
  if (u.origin !== location.origin && !/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(u.host)) return;
  const isPage = req.mode === 'navigate';
  e.respondWith(
    caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      // Pages: try the network first so updates arrive, fall back to the cache offline.
      if (isPage) {
        try { const res = await fetch(req); c.put(req, res.clone()); return res; }
        catch (_) { return hit || c.match('./index.html'); }
      }
      // Images, fonts and everything else: cache first, then network (and store it).
      if (hit) return hit;
      try { const res = await fetch(req); if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }
      catch (_) { return hit || Response.error(); }
    })
  );
});
