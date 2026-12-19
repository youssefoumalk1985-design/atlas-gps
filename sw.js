// Atlas GPS service worker
// - App shell + Leaflet CDN: cache-first (works offline after first visit)
// - OSM map tiles: runtime cache of tiles the user actually viewed.
//   NOTE: OpenStreetMap tile policy forbids bulk/offline downloading of
//   tiles, so we only cache viewed tiles, capped, and never prefetch areas.
const SHELL = "atlas-shell-v6";
const TILES = "atlas-tiles-v1";
const MAX_TILES = 600;
const SHELL_URLS = [
  "./",
  "./index.html",
  "./landing.html",
  "./counters.js",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(SHELL)
      .then((c) => Promise.allSettled(SHELL_URLS.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => ![SHELL, TILES].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function trimTiles() {
  const cache = await caches.open(TILES);
  const keys = await cache.keys();
  if (keys.length > MAX_TILES) {
    await Promise.all(keys.slice(0, keys.length - MAX_TILES).map((k) => cache.delete(k)));
  }
}

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;

  // Map tiles: cache-first, store viewed tiles for offline use.
  if (url.hostname === "tile.openstreetmap.org") {
    e.respondWith(
      caches.open(TILES).then(async (cache) => {
        const hit = await cache.match(e.request);
        if (hit) return hit;
        const res = await fetch(e.request);
        if (res.ok) {
          cache.put(e.request, res.clone()).then(trimTiles);
        }
        return res;
      })
    );
    return;
  }

  // Everything else (shell, CDN): cache-first, fall back to network,
  // and for navigations fall back to cached index.html when offline.
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(async (hit) => {
      if (hit) return hit;
      try {
        const res = await fetch(e.request);
        if (res.ok && (url.origin === location.origin || url.hostname === "unpkg.com")) {
          const cache = await caches.open(SHELL);
          cache.put(e.request, res.clone());
        }
        return res;
      } catch (err) {
        if (e.request.mode === "navigate") {
          const shell = await caches.match("./index.html");
          if (shell) return shell;
        }
        throw err;
      }
    })
  );
});
