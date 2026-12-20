/* PIMSI service worker — offline app shell (demo)
   First visit must be online (HTTPS or localhost). After that the app
   shell + CDN libraries are cached, so PIMSI opens and FieldSync can
   collect with 0 network; uploads sync when network returns. */
const VERSION = 'pimsi-pwa-v4-phone-emergency-2026-12-20';
const SHELL_CACHE = VERSION + '-shell';
const RUNTIME_CACHE = VERSION + '-runtime';
const TILE_CACHE = VERSION + '-tiles';
const TILE_LIMIT = 300;

const APP_SHELL = [
  './',
  './index.html',
  './offline.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];
/* Libraries the single-file app loads from CDN — cached so the app
   still boots offline. If one fails, install continues. */
const CDN_SHELL = [
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://unpkg.com/react@18/umd/react.development.js',
  'https://unpkg.com/react-dom@18/umd/react-dom.development.js',
  'https://unpkg.com/@babel/standalone/babel.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await cache.addAll(APP_SHELL);
    await Promise.allSettled(CDN_SHELL.map((url) =>
      cache.add(new Request(url, { mode: 'no-cors' }))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = [SHELL_CACHE, RUNTIME_CACHE, TILE_CACHE];
    const names = await caches.keys();
    await Promise.all(names.filter((n) => !keep.includes(n)).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

async function trimCache(cacheName, limit) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - limit; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  /* Page loads: fresh copy when online, cached app when offline. */
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(SHELL_CACHE);
        cache.put('./index.html', fresh.clone());
        return fresh;
      } catch (e) {
        return (await caches.match('./index.html', { ignoreSearch: true })) ||
               (await caches.match('./offline.html')) ||
               Response.error();
      }
    })());
    return;
  }

  const isTile = /tile\.openstreetmap\.org$/.test(url.hostname) ||
                 /basemaps\.cartocdn\.com$/.test(url.hostname);
  const isApi = url.hostname === 'api.open-meteo.com' ||
                url.hostname === 'earthquake.usgs.gov';

  /* Live data APIs: network first, last cached copy offline. */
  if (isApi) {
    event.respondWith((async () => {
      const cache = await caches.open(RUNTIME_CACHE);
      try {
        const fresh = await fetch(req);
        if (fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      } catch (e) {
        const hit = await cache.match(req);
        if (hit) return hit;
        throw e;
      }
    })());
    return;
  }

  /* Map tiles + static assets (same-origin, CDN libs, fonts):
     cache first, fill cache in background. Tiles are capped. */
  event.respondWith((async () => {
    const cacheName = isTile ? TILE_CACHE : RUNTIME_CACHE;
    const cache = await caches.open(cacheName);
    const hit = await cache.match(req, { ignoreSearch: url.origin === self.location.origin });
    const network = fetch(req).then(async (res) => {
      if (res && (res.ok || res.type === 'opaque')) {
        await cache.put(req, res.clone());
        if (isTile) trimCache(TILE_CACHE, TILE_LIMIT);
      }
      return res;
    }).catch(() => null);
    if (hit) { event.waitUntil(network); return hit; }
    const fresh = await network;
    if (fresh) return fresh;
    if (url.origin === self.location.origin) {
      const shell = await caches.match(req, { ignoreSearch: true });
      if (shell) return shell;
    }
    return Response.error();
  })());
});
