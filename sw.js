
'use strict';
const CACHE = 'nadigpfau-A645';
const NAV_WARTEZEIT_MS = 3000;
const CORE = [
  './',
  './index.html',
  './app.css?v=c12',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(
      CORE.map(url => cache.add(new Request(url, { cache: 'reload' })))
    );
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const namen = await caches.keys();
    await Promise.all(
      namen.filter(n => n.startsWith('nadigpfau-') && n !== CACHE)
           .map(n => caches.delete(n))
    );
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    if (!/\/(index\.html)?$/.test(url.pathname)) return;
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const netzP = fetch(req).then(res => {
        if (res && res.ok) cache.put('./index.html', res.clone());
        return res;
      });
      event.waitUntil(netzP.catch(() => null));
      const gecacht = (await cache.match('./index.html')) || (await cache.match('./'));
      if (!gecacht) {
        try { return await netzP; } catch (_) { return Response.error(); }
      }
      const warten = new Promise(r => setTimeout(() => r(null), NAV_WARTEZEIT_MS));
      const zuerst = await Promise.race([netzP.then(r => (r && r.ok) ? r : null).catch(() => null), warten]);
      return zuerst || gecacht;
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const treffer = await cache.match(req);
    const netzP = fetch(req).then(res => {
      if (res && res.status === 200 && res.type === 'basic') {
        cache.put(req, res.clone());
      }
      return res;
    }).catch(() => null);
    event.waitUntil(netzP);
    return treffer || (await netzP) || Response.error();
  })());
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const seite = event.notification.data && event.notification.data.seite || '';
  event.waitUntil((async () => {
    const offen = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter(c => c.url.startsWith(self.registration.scope) && !/auth\.html/.test(c.url));
    if (offen.length) {
      const c = offen.find(x => x.visibilityState === 'visible') || offen[0];
      c.postMessage({ typ: 'meldung', seite });
      return c.focus().catch(() => null);
    }
    return self.clients.openWindow('./');
  })());
});
