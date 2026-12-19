// Network first, so updates appear at once; the saved copy is used when the server or internet is down.
const CACHE = 'psc-study-v3';
const SHELL = [
  './', 'index.html', 'styles.css', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest',
  'js/app.js', 'js/store.js', 'js/quiz.js', 'js/generators.js', 'js/render.js', 'js/reminders.js', 'js/i18n.js',
  ...['index', 'p58-2026', 'p88-2025', 'p78-2024'].map(name => `js/data/pyq/${name}.js`),
  ...['index', 'exam', 'current', 'maths-1', 'maths-2', 'maths-3', 'reason-1', 'reason-2', 'kerala-geo', 'kerala-history', 'kerala-admin',
    'india-freedom', 'india-geo', 'world', 'economics', 'constitution-1', 'constitution-2', 'life-science', 'physics', 'chemistry', 'arts', 'sports',
    'english-1', 'english-2', 'english-3', 'malayalam-1', 'malayalam-2', 'bns', 'bnss', 'bsa', 'police-act', 'ndps-pocso', 'it-rti']
    .map(name => `js/data/ml/${name}.js`),
  ...['path', 'exam', 'current', 's-maths', 's-reasoning', 's-kerala', 's-india', 's-constitution', 's-science', 's-culture', 's-english', 's-malayalam', 's-law']
    .map(name => `js/data/${name}.js`),
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)));
        }
        return response;
      })
      .catch(() => caches.match(request).then(hit => hit ?? Response.error())),
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window' }).then(list => (list.length ? list[0].focus() : self.clients.openWindow('./'))));
});
