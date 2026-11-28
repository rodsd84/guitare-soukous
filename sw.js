// Service worker : permet l'utilisation hors ligne et l'installation comme appli.
// Incrémenter VERSION à chaque mise à jour du site pour forcer le rafraîchissement.
const VERSION = 'v5';
const CACHE = `guitare-${VERSION}`;
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './css/style.css',
  './js/app.js',
  './js/store.js',
  './js/audio.js',
  './js/ui.js',
  './js/views.js',
  './js/tools.js',
  './js/eval.js',
  './js/sync.js',
  './js/config.js',
  './js/reminder.js',
  './js/data/program.js',
  './js/data/chords.js',
  './js/data/level1.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (pour toujours avoir la dernière version), cache en secours hors ligne.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }) // toujours revalider auprès du serveur : les mises à jour arrivent tout de suite
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
  );
});
