// Service Worker for ListenMusic PWA - Offline & Local Cache
const SHELL_CACHE_NAME = 'listenmusic-shell-v3';
const MEDIA_CACHE_NAME = 'listenmusic-media-v2';

// Essential assets to cache during installation
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  './',
  './index.html',
  '/manifest.json',
  './manifest.json',
  '/icon.svg',
  './icon.svg',
  '/pwa-192x192.png',
  './pwa-192x192.png',
  '/pwa-512x512.png',
  './pwa-512x512.png',
  '/apple-touch-icon.png',
  './apple-touch-icon.png'
];

// Install: precache the core shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE_NAME).then(async (cache) => {
      console.log('[SW] Precaching shell assets...');
      for (const asset of PRECACHE_ASSETS) {
        try {
          await cache.add(asset);
        } catch (err) {
          console.warn('[SW] Could not precache:', asset, err);
        }
      }
    }).then(() => self.skipWaiting())
  );
});

// Activate: clean up older caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== SHELL_CACHE_NAME && key !== MEDIA_CACHE_NAME) {
            console.log('[SW] Removing deprecated cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Helper to handle Range requests for cached media (essential for mobile video/audio seeking)
async function handleRangeMediaRequest(request, cachedResponse) {
  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) {
    return cachedResponse;
  }

  try {
    const responseClone = cachedResponse.clone();
    const arrayBuffer = await responseClone.arrayBuffer();
    const total = arrayBuffer.byteLength;
    const match = /^bytes=(\d+)-(\d+)?$/.exec(rangeHeader);

    if (match) {
      const start = parseInt(match[1], 10);
      const end = match[2] ? parseInt(match[2], 10) : total - 1;
      const actualEnd = Math.min(end, total - 1);
      const chunk = arrayBuffer.slice(start, actualEnd + 1);

      return new Response(chunk, {
        status: 206,
        statusText: 'Partial Content',
        headers: {
          'Content-Type': cachedResponse.headers.get('Content-Type') || 'audio/mpeg',
          'Content-Range': `bytes ${start}-${actualEnd}/${total}`,
          'Content-Length': String(chunk.byteLength),
          'Accept-Ranges': 'bytes',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }
  } catch (err) {
    console.warn('[SW] Range processing error, returning full cached response:', err);
  }

  return cachedResponse;
}

// Fetch interception
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Skip non-GET and non-http(s) requests
  if (request.method !== 'GET' || !url.protocol.startsWith('http')) {
    return;
  }

  // Never intercept Vite dev modules, source files, API routes, Firebase, or third-party hosts
  if (
    url.pathname.startsWith('/node_modules/') ||
    url.pathname.startsWith('/@') ||
    url.pathname.startsWith('/src/') ||
    url.pathname.startsWith('/components/') ||
    url.pathname.startsWith('/lib/') ||
    url.pathname.startsWith('/api/') ||
    url.pathname.endsWith('listenmusic-apk.html') ||
    url.searchParams.has('v') ||
    url.searchParams.has('t') ||
    url.hostname === 'localhost' ||
    url.hostname.startsWith('ais-dev-') ||
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('firebase') ||
    url.hostname.includes('youtube.com') ||
    url.hostname.includes('googlevideo.com') ||
    url.hostname.includes('gstatic.com')
  ) {
    return;
  }

  // 1. Navigation requests (HTML pages)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(SHELL_CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(async () => {
          // Offline fallback
          return (
            (await caches.match('/index.html')) ||
            (await caches.match('./index.html')) ||
            (await caches.match('/')) ||
            (await caches.match('./'))
          );
        })
    );
    return;
  }

  // 2. Media / Audio / Video files
  const isMedia = url.pathname.endsWith('.mp3') || 
                  url.pathname.endsWith('.mp4') || 
                  url.pathname.endsWith('.wav') || 
                  url.pathname.endsWith('.m4a') || 
                  url.pathname.endsWith('.webm') ||
                  request.destination === 'video' ||
                  request.destination === 'audio';

  if (isMedia) {
    event.respondWith(
      (async () => {
        const mediaCache = await caches.open(MEDIA_CACHE_NAME);
        let match = await mediaCache.match(request, { ignoreSearch: true });

        if (!match) {
          const shellCache = await caches.open(SHELL_CACHE_NAME);
          match = await shellCache.match(request, { ignoreSearch: true });
        }

        if (match) {
          return handleRangeMediaRequest(request, match);
        }

        try {
          const networkResponse = await fetch(request);
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            mediaCache.put(request, clone).catch(() => {});
          }
          return networkResponse;
        } catch (err) {
          console.warn('[SW] Media network failed and not in cache:', url.pathname);
          throw err;
        }
      })()
    );
    return;
  }

  // 3. Static Assets (Scripts, Styles, Fonts, Images)
  event.respondWith(
    caches.match(request).then(async (cachedResponse) => {
      // Stale-while-revalidate strategy
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(SHELL_CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => {
          // Network failed, silently ignore if cachedResponse is available
          return cachedResponse;
        });

      return cachedResponse || fetchPromise;
    })
  );
});
