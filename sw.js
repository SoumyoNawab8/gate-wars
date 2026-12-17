// Asset cache (Phase 4). Hashed asset URLs (/assets/...?v=<hash>) are immutable: cache-first.
// The manifest is network-first; each new manifest prunes cached files it no longer lists.
// Everything else (the app shell, Vite modules) goes to the network untouched.
// That includes every cross-origin request: the optional Google 3D Tiles are never stored here
// (Google's Map Tiles API policies forbid caching them beyond the session).
const CACHE = 'gw-assets-v1';
// '/' normally, '/gate-wars/' when the site is served from a sub-path (GitHub Pages)
const A = new URL(self.registration.scope).pathname + 'assets/';
const MAN = A + 'manifest.json';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(A)) return;
  if (url.pathname === MAN) e.respondWith(manifest(req));
  else if (url.searchParams.has('v') || url.pathname.startsWith(A + 'libs/')) e.respondWith(cacheFirst(req, url));
});

async function cacheFirst(req, url) {
  const cache = await caches.open(CACHE);
  const key = url.pathname + url.search;
  const hit = await cache.match(key);
  if (hit) return hit;
  const res = await fetch(req);
  // never cache a dev-server HTML fallback (missing file) under an immutable asset URL
  if (res.ok && res.status === 200 && !(res.headers.get('content-type') || '').includes('text/html')) cache.put(key, res.clone());
  return res;
}

async function manifest(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req, { cache: 'no-cache' });
    if (res.ok) {
      const m = await res.clone().json();
      const keep = new Set(Object.values(m.files).map((f) => `${f.url.replace(/^\/assets\//, A)}?v=${f.hash}`));
      // the transcoder (libs/) has no hash in its URL: drop it whenever the manifest version changes
      const prev = await cache.match(MAN);
      const libsStale = !prev || (await prev.json()).version !== m.version;
      for (const r of await cache.keys()) {
        const u = new URL(r.url);
        const k = u.pathname + u.search;
        const lib = u.pathname.startsWith(A + 'libs/');
        if (k !== MAN && ((lib && libsStale) || (!lib && !keep.has(k)))) await cache.delete(r);
      }
      await cache.put(MAN, res.clone());
    }
    return res;
  } catch (err) {
    const hit = await cache.match(MAN);
    if (hit) return hit;
    throw err;
  }
}
