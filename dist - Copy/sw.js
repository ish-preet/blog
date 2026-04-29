const CACHE_NAME = 'premium-blog-cache-v2';
const urlsToCache = [
    './',
    './index.html',
    './css/style.min.css',
    './js/script.min.js',
    './fonts/stocky.woff2'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => Promise.allSettled(urlsToCache.map(url => cache.add(url))))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;

    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Return cached version or fetch new
                return response || fetch(event.request).then(fetchResponse => {
                    if (!fetchResponse || fetchResponse.status !== 200) {
                        return fetchResponse;
                    }

                    return caches.open(CACHE_NAME).then(cache => {
                        const requestUrl = new URL(event.request.url);
                        const canCache = requestUrl.origin === self.location.origin ||
                            requestUrl.hostname === 'picsum.photos' ||
                            requestUrl.hostname === 'images.unsplash.com';

                        if (canCache) {
                            cache.put(event.request, fetchResponse.clone());
                        }
                        return fetchResponse;
                    });
                });
            })
            .catch(() => {
                // Return offline page/content if necessary
                if (event.request.headers.get('accept')?.includes('text/html')) {
                    return caches.match('./index.html');
                }
            })
    );
});

self.addEventListener('activate', event => {
    const cacheAllowlist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheAllowlist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});
