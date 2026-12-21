const CACHE_NAME = 'cheerpj-cache-v2';
const CHEERPJ_ASSETS = [
  'https://cjrtnc.leaningtech.com/5.0/loader.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CHEERPJ_ASSETS).catch((err) => {
        console.warn('[SW] Failed to cache some assets:', err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = req.url;

  if (req.method !== 'GET') return;

  if (url.includes('cjrtnc.leaningtech.com')) {
    // CheerpJ uses HTTP Range requests (206 Partial Content) for runtime JAR
    // slices. The Cache API rejects 206 responses and does not slice cached
    // bodies, so let the browser's native HTTP cache handle Range requests.
    if (req.headers.has('range')) {
      return;
    }

    event.respondWith(
      caches.open(CACHE_NAME).then((cache) => {
        return cache.match(req).then((cached) => {
          if (cached) {
            fetch(req)
              .then((fresh) => {
                if (fresh && fresh.status === 200) {
                  cache.put(req, fresh.clone()).catch(() => {});
                }
              })
              .catch(() => {});
            return cached;
          }

          return fetch(req).then((response) => {
            if (response && response.status === 200) {
              cache.put(req, response.clone()).catch(() => {});
            }
            return response;
          });
        });
      })
    );
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});
