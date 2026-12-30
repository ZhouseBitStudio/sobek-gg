const CACHE_VERSION = 'v8';
const SHELL_CACHE = `sobek-shell-${CACHE_VERSION}`;
const PAGES_CACHE = `sobek-pages-${CACHE_VERSION}`;
const ASSETS_CACHE = `sobek-assets-${CACHE_VERSION}`;

const SHELL_PRECACHE = [
  '/offline',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/apple-touch-icon-180.png',
  '/favicon.png',
];

const MAX_PAGES_ENTRIES = 20;
const ACTIVE_CACHES = new Set([SHELL_CACHE, PAGES_CACHE, ASSETS_CACHE]);
let pagesWritesSinceTrim = 0;

async function trimCache(cacheName, maxItems) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length <= maxItems) return;
    const toDelete = keys.slice(0, keys.length - maxItems);
    await Promise.all(toDelete.map((k) => cache.delete(k)));
  } catch {
    // ignore storage quota errors
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.ok && response.type === 'basic') {
    void cache.put(request, response.clone()).catch(() => undefined);
  }
  return response;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_PRECACHE))
      .catch(() => undefined)
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name.startsWith('sobek-') && !ACTIVE_CACHES.has(name))
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Only intercept same-origin requests — never touch external CDNs or live APIs.
  if (url.origin !== self.location.origin) return;
  const path = url.pathname;

  // Never intercept API routes, dynamic XML/txt, or SW updates.
  if (
    path.startsWith('/api/') ||
    path === '/sw.js' ||
    path === '/sitemap.xml' ||
    path === '/robots.txt' ||
    path === '/ads.txt' ||
    path === '/riot.txt' ||
    path.startsWith('/.well-known/')
  ) {
    return;
  }

  // 1. HTML navigations: Network-First with cached copy / branded /offline fallback.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && !url.searchParams.has('_r')) {
            const copy = response.clone();
            void caches.open(PAGES_CACHE).then((cache) => {
              void cache.put(request, copy).catch(() => undefined);
              if (++pagesWritesSinceTrim >= 8) {
                pagesWritesSinceTrim = 0;
                void trimCache(PAGES_CACHE, MAX_PAGES_ENTRIES);
              }
            });
          }
          return response;
        })
        .catch(async () => {
          const pagesCache = await caches.open(PAGES_CACHE);
          const cachedPage = await pagesCache.match(request);
          if (cachedPage) return cachedPage;
          const shellCache = await caches.open(SHELL_CACHE);
          return (await shellCache.match('/offline')) || Response.error();
        })
    );
    return;
  }

  // 2. Immutable hashed JS/CSS bundles & small PWA icons: Cache-First with zero extra work.
  //    Regular images (/champs, /avatars, /teams, /wr-items, /runes, /hero, /data) are NOT
  //    intercepted so the browser's native HTTP cache serves them directly with zero SW overhead.
  if (path.startsWith('/assets/') || path.startsWith('/icons/') || path === '/manifest.webmanifest') {
    event.respondWith(cacheFirst(request, ASSETS_CACHE));
  }
});

// Background Web Push — strictly scoped to installed apps (appOnly === true).
// Legacy browser-tab pushes without appOnly are ignored completely.
self.addEventListener('push', (event) => {
  if (!event.data) return;
  let payload = null;
  try {
    payload = event.data.json();
  } catch {
    return;
  }
  if (!payload || payload.appOnly !== true || !payload.title) return;

  const url =
    typeof payload.url === 'string' && payload.url.startsWith('/')
      ? payload.url
      : '/streamers/all';

  const iconUrl = 'https://sobekgg.com/icons/icon-512.png';
  const badgeUrl = 'https://sobekgg.com/icons/icon-192.png';
  const bannerImage =
    typeof payload.image === 'string' && payload.image.startsWith('https://')
      ? payload.image
      : iconUrl;

  event.waitUntil(
    self.registration.showNotification(String(payload.title), {
      body: String(payload.body || ''),
      icon: iconUrl,
      badge: badgeUrl,
      image: bannerImage,
      tag: typeof payload.tag === 'string' ? payload.tag : `sobek-live-${Date.now()}`,
      renotify: true,
      requireInteraction: true,
      silent: false,
      vibrate: [200, 100, 200],
      dir: 'rtl',
      lang: 'ar',
      timestamp: Date.now(),
      data: { url },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl =
    event.notification.data && typeof event.notification.data.url === 'string' && event.notification.data.url.startsWith('/')
      ? event.notification.data.url
      : '/streamers/all';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client) {
          client.focus();
          if ('navigate' in client) {
            return client.navigate(targetUrl).catch(() => undefined);
          }
          return undefined;
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
