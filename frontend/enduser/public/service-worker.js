/* eslint-disable no-restricted-globals */

const CACHE_NAME = "enduser-cache-v1";
const API_CACHE_NAME = "api-cache-v1";

// Assets to cache on install
const urlsToCache = [
  "/",
  "/index.html",
  "/static/js/main.chunk.js",
  "/static/js/0.chunk.js",
  "/static/js/bundle.js",
  "/manifest.json",
  "/favicon.ico",
];

// Install event - cache static assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Caching static assets");
      return cache.addAll(urlsToCache).catch((error) => {
        console.error("Failed to cache some assets:", error);
        // Continue even if some assets fail to cache
      });
    }),
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          // eslint-disable-next-line
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME && cacheName !== API_CACHE_NAME) {
              console.log("Deleting old cache:", cacheName);
              return caches.delete(cacheName);
            }
          }),
        );
      })
      .then(() => {
        console.log("Service worker activated");
        return self.clients.claim();
      }),
  );
});

// Fetch event - intelligent caching strategy
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip cross-origin requests
  if (url.origin !== self.location.origin) {
    return;
  }

  // Handle different request types
  if (url.pathname.includes("/featureFlags/")) {
    // API requests - Network First with Cache Fallback
    event.respondWith(handleApiRequest(request));
  } else if (
    request.destination === "style" ||
    request.destination === "script" ||
    request.destination === "image" ||
    request.destination === "font"
  ) {
    // Static assets - Cache First with Network Fallback
    event.respondWith(handleStaticAssetRequest(request));
  } else if (request.mode === "navigate") {
    // HTML navigation - Cache First with Network Fallback
    event.respondWith(handleNavigationRequest(request));
  } else {
    // Default strategy
    event.respondWith(handleDefaultRequest(request));
  }
});

// Strategy for API requests: Network first, then cache
async function handleApiRequest(request) {
  // Try to get from cache first (for quick response)
  const cachedResponse = await caches.match(request);

  try {
    // Try network (will fail when offline)
    const networkResponse = await fetch(request);

    // If successful, update cache
    if (networkResponse.ok) {
      const cache = await caches.open(API_CACHE_NAME);
      cache.put(request, networkResponse.clone());
      console.log("API response cached:", request.url);
    }

    return networkResponse;
  } catch (error) {
    console.log("Network failed, serving from cache:", request.url);

    // If we have cached response, return it
    if (cachedResponse) {
      return cachedResponse;
    }

    // No cache available
    return new Response(
      JSON.stringify({
        error: "You are offline and this data is not cached",
        offline: true,
      }),
      {
        status: 503,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}

// Strategy for static assets: Cache first, never try network when offline
async function handleStaticAssetRequest(request) {
  // Always try cache first for static assets
  const cachedResponse = await caches.match(request);

  if (cachedResponse) {
    console.log("Serving static asset from cache:", request.url);
    return cachedResponse;
  }

  try {
    // Only try network if not in cache and we're online
    const networkResponse = await fetch(request);

    // Cache for future offline use
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
      console.log("Static asset cached:", request.url);
    }

    return networkResponse;
  } catch (error) {
    console.log("Failed to fetch static asset and no cache:", request.url);

    // Return a simple offline indicator for missing assets
    return new Response("Offline - Resource not available", {
      status: 503,
      headers: { "Content-Type": "text/plain" },
    });
  }
}

// Strategy for navigation (HTML pages)
async function handleNavigationRequest(request) {
  // Try to get the page from cache
  const cachedResponse = await caches.match(request);

  if (cachedResponse) {
    console.log("Serving page from cache:", request.url);
    return cachedResponse;
  }

  // Try to get index.html as fallback
  const indexCached = await caches.match("/index.html");
  if (indexCached) {
    console.log("Serving index.html from cache");
    return indexCached;
  }

  try {
    // Last resort - try network
    const networkResponse = await fetch(request);
    return networkResponse;
  } catch (error) {
    return new Response("Offline - Page not available", {
      status: 503,
      headers: { "Content-Type": "text/plain" },
    });
  }
}

// Default strategy for other requests
async function handleDefaultRequest(request) {
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request);
    return networkResponse;
  } catch (error) {
    return new Response("Offline - Resource not available", {
      status: 503,
      headers: { "Content-Type": "text/plain" },
    });
  }
}
