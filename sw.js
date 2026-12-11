// Vakace — service worker: aplikace funguje i bez internetu.
// Při každé změně souborů zvyš VERZE, jinak telefon drží starou verzi.
const VERZE = 'vakace-v12';
const SOUBORY = [
  './',
  './index.html',
  './manifest.webmanifest',
  './lib/firebase-11.10.0.js',
  './fonts/fonts.css',
  './fonts/nunito-latin.woff2',
  './fonts/nunito-latin-ext.woff2',
  './fonts/comfortaa-latin.woff2',
  './fonts/comfortaa-latin-ext.woff2',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERZE).then(c => c.addAll(SOUBORY)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(klice => Promise.all(klice.filter(k => k !== VERZE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Stránka: nejdřív síť (ať je vidět nová verze), bez sítě z cache.
// Ostatní soubory: nejdřív cache.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(r => {
        const kopie = r.clone();
        caches.open(VERZE).then(c => c.put('./index.html', kopie));
        return r;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
