/* Çevrimdışı oynama için basit önbellek (yalnızca http/https üzerinden çalışır) */
const CACHE = 'gol-ligi-v3';
const FILES = ['./', './index.html', './css/style.css', './js/data.js', './js/squads.js', './js/benches.js', './js/tactics.js', './js/audio.js', './js/input.js', './js/net.js', './js/engine.js', './js/ui.js', './manifest.json', './icon.svg'];

self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
// Önce ağ (güncellemeler hemen gelsin), ağ yoksa önbellek
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
