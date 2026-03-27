const CACHE_NAME = 'nextjs-cache-v1';

// Only pre-cache things with stable URLs
const PRECACHE_ASSETS = [
    '/',
];

// ---- Install ----
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
    );
    self.skipWaiting();
});

// ---- Activate ----
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
            )
        )
    );
    self.clients.claim();
});

// ---- Fetch ----
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // ✅ Cache First for Next.js static assets (JS, CSS, fonts — all hashed)
    if (url.pathname.startsWith('/_next/static/')) {
        event.respondWith(
            caches.open(CACHE_NAME).then(async (cache) => {
                const cached = await cache.match(request);
                if (cached) return cached;

                // Not in cache yet — fetch, store, return
                const networkResponse = await fetch(request);
                if (networkResponse.ok) {
                    cache.put(request, networkResponse.clone());
                }
                return networkResponse;
            })
        );
        return;
    }

    // ✅ Network First for HTML pages (always fresh from server)
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request).catch(() => caches.match('/')) // offline fallback
        );
        return;
    }

    // ✅ Network First for API routes
    if (url.pathname.startsWith('/api/')) {
        event.respondWith(
            fetch(request).catch(() =>
                new Response(JSON.stringify({ error: 'Offline' }), {
                    headers: { 'Content-Type': 'application/json' },
                })
            )
        );
        return;
    }

    // Default: network with cache fallback
    event.respondWith(
        fetch(request).catch(() => caches.match(request))
    );
});