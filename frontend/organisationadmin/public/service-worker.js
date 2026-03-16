/* eslint-disable no-restricted-globals */

const CACHE_NAME = "org-admin-cache-v1";
const API_CACHE_NAME = "org-admin-api-cache-v1";
const DYNAMIC_CACHE_NAME = "org-admin-dynamic-v1";
const OFFLINE_URL = "/offline.html";

// Assets to cache on install
const urlsToCache = [
  "/",
  "/index.html",
  OFFLINE_URL,
  "/static/js/main.chunk.js",
  "/static/js/0.chunk.js",
  "/static/js/bundle.js",
  "/manifest.json",
  "/favicon.ico",
];

// Install event
self.addEventListener("install", (event) => {
  console.log("Installing service worker...");
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("Caching static assets");
        return cache.addAll(urlsToCache).catch((error) => {
          console.error("Failed to cache some assets:", error);
          // Continue even if some assets fail
        });
      })
      .then(() => self.skipWaiting()),
  );
});

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  console.log("Activating service worker...");
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          // eslint-disable-next-line
          cacheNames.map((cacheName) => {
            if (
              ![CACHE_NAME, API_CACHE_NAME, DYNAMIC_CACHE_NAME].includes(
                cacheName,
              )
            ) {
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

// Fetch event - CRITICAL for offline support
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Always respond immediately to prevent hanging
  event.respondWith(
    (async () => {
      try {
        // Handle same-origin requests
        if (url.origin === self.location.origin) {
          // For navigation requests (HTML pages)
          if (request.mode === "navigate") {
            return await handleNavigationRequest(request);
          }

          // For API requests
          if (
            url.pathname.includes("/api/") ||
            url.pathname.includes("/featureFlags/")
          ) {
            return await handleApiRequest(request);
          }

          // For static assets (JS, CSS, images)
          return await handleStaticRequest(request);
        }

        // For cross-origin requests, try network with fallback
        return await fetch(request).catch(
          () => new Response("Offline", { status: 503 }),
        );
      } catch (error) {
        console.error("Fetch error:", error);

        // Return appropriate fallback based on request type
        if (request.mode === "navigate") {
          const cachedIndex = await caches.match("/index.html");
          if (cachedIndex) return cachedIndex;

          const cachedOffline = await caches.match(OFFLINE_URL);
          if (cachedOffline) return cachedOffline;
        }

        return new Response("Offline", { status: 503 });
      }
    })(),
  );
});

// Handle navigation requests (HTML pages)
async function handleNavigationRequest(request) {
  console.log("Navigation request:", request.url);

  // Try to get from cache first
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    console.log("Serving navigation from cache");
    return cachedResponse;
  }

  // Try network
  try {
    const networkResponse = await fetch(request.clone());
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE_NAME);
      cache.put(request, networkResponse.clone());
      console.log("Cached navigation response");
    }
    return networkResponse;
  } catch (error) {
    console.log("Network failed for navigation, serving offline page");

    // Fallback to index.html
    const indexResponse = await caches.match("/index.html");
    if (indexResponse) {
      return indexResponse;
    }

    // Fallback to offline page
    const offlineResponse = await caches.match(OFFLINE_URL);
    if (offlineResponse) {
      return offlineResponse;
    }

    // Last resort - return a simple offline page
    return new Response(
      "<html><body><h1>Offline</h1><p>You are offline. Please check your connection.</p></body></html>",
      {
        status: 503,
        headers: { "Content-Type": "text/html" },
      },
    );
  }
}

// Handle API requests
async function handleApiRequest(request) {
  const isGetRequest = request.method === "GET";

  // For non-GET requests (writes - POST, PUT, PATCH, DELETE)
  if (!isGetRequest) {
    try {
      // Try network first for write operations
      const networkResponse = await fetch(request.clone());

      if (networkResponse.ok) {
        // Invalidate related GET caches after successful write
        const url = new URL(request.url);
        await invalidateRelatedCaches(url.pathname);
      }

      return networkResponse;
    } catch (error) {
      console.log("Network failed for write operation, queueing for sync");

      // Queue the request for background sync
      await queueRequestForSync(request);

      // Return a response indicating the request is queued
      return new Response(
        JSON.stringify({
          error: "You are offline. Changes will sync when online.",
          queued: true,
          timestamp: new Date().toISOString(),
        }),
        {
          status: 202,
          headers: { "Content-Type": "application/json" },
        },
      );
    }
  }

  // For GET requests - Cache First, Network Fallback
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    console.log("Serving API from cache:", request.url);
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request.clone());
    if (networkResponse.ok) {
      const cache = await caches.open(API_CACHE_NAME);
      cache.put(request, networkResponse.clone());
      console.log("Cached API response:", request.url);
    }
    return networkResponse;
  } catch (error) {
    console.log("Network failed for API request, no cache available");
    return new Response(
      JSON.stringify({
        error: "You are offline and this data is not cached",
        offline: true,
        timestamp: new Date().toISOString(),
      }),
      {
        status: 503,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}

// Handle static assets (JS, CSS, images, fonts)
async function handleStaticRequest(request) {
  // Cache First strategy
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    console.log("Serving static from cache:", request.url);
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request.clone());
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
      console.log("Cached static asset:", request.url);
    }
    return networkResponse;
  } catch (error) {
    console.log("Failed to fetch static asset:", request.url);

    // Return appropriate empty responses for different asset types
    if (request.destination === "style") {
      return new Response("", {
        headers: { "Content-Type": "text/css" },
      });
    }
    if (request.destination === "script") {
      return new Response("", {
        headers: { "Content-Type": "application/javascript" },
      });
    }
    if (request.destination === "image") {
      return new Response("", {
        headers: { "Content-Type": "image/png" },
      });
    }

    return new Response("Offline - Resource not available", {
      status: 503,
      headers: { "Content-Type": "text/plain" },
    });
  }
}

// Helper to invalidate related caches after write operations
async function invalidateRelatedCaches(pathname) {
  try {
    const cache = await caches.open(API_CACHE_NAME);
    const keys = await cache.keys();

    // Get the base path (e.g., /featureFlags/ from /featureFlags/123)
    const basePath = pathname.split("/").slice(0, -1).join("/");

    const relatedKeys = keys.filter((key) => {
      const keyUrl = new URL(key.url);
      return keyUrl.pathname.includes(basePath);
    });

    await Promise.all(
      relatedKeys.map((key) => {
        console.log("Invalidating cache:", key.url);
        return cache.delete(key);
      }),
    );
  } catch (error) {
    console.error("Error invalidating caches:", error);
  }
}

// Queue failed requests for background sync
async function queueRequestForSync(request) {
  try {
    const db = await openDB();
    const tx = db.transaction("syncQueue", "readwrite");
    const store = tx.objectStore("syncQueue");

    // Clone the request to read the body
    const requestClone = request.clone();
    let body = "";
    try {
      body = await requestClone.text();
    } catch (e) {
      body = "";
    }

    const queuedItem = {
      url: request.url,
      method: request.method,
      headers: Array.from(request.headers.entries()),
      body: body,
      timestamp: Date.now(),
    };

    const id = await new Promise((resolve, reject) => {
      const addRequest = store.add(queuedItem);
      addRequest.onsuccess = () => resolve(addRequest.result);
      addRequest.onerror = () => reject(addRequest.error);
    });

    console.log("Request queued for sync with ID:", id);

    // Register for sync if available
    const registration = await self.registration;
    if ("sync" in registration) {
      await registration.sync.register("sync-org-admin");
      console.log("Background sync registered");
    }

    tx.oncomplete = () => {
      db.close();
    };
  } catch (error) {
    console.error("Error queueing request:", error);
  }
}

// IndexedDB setup for background sync
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("OrgAdminSyncDB", 1);

    request.onerror = () => {
      console.error("IndexedDB error:", request.error);
      reject(request.error);
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains("syncQueue")) {
        db.createObjectStore("syncQueue", {
          keyPath: "id",
          autoIncrement: true,
        });
        console.log("Created syncQueue store");
      }
    };
  });
}

// Background sync event
self.addEventListener("sync", (event) => {
  console.log("Background sync triggered:", event.tag);
  if (event.tag === "sync-org-admin") {
    event.waitUntil(syncQueuedRequests());
  }
});

// Sync queued requests
async function syncQueuedRequests() {
  console.log("Starting sync of queued requests...");

  try {
    const db = await openDB();
    const tx = db.transaction("syncQueue", "readonly");
    const store = tx.objectStore("syncQueue");

    // Get all queued items
    const queuedItems = await new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });

    console.log("Queued items to sync:", queuedItems.length);

    if (!queuedItems || queuedItems.length === 0) {
      console.log("No items to sync");
      return;
    }

    const syncResults = [];

    for (const item of queuedItems) {
      try {
        console.log("Syncing item:", item.url, item.method);

        const response = await fetch(item.url, {
          method: item.method,
          headers: new Headers(item.headers || []),
          body: item.body || null,
        });

        if (response.ok) {
          console.log("Sync successful for:", item.url);

          // Delete from queue
          const deleteTx = db.transaction("syncQueue", "readwrite");
          const deleteStore = deleteTx.objectStore("syncQueue");
          await new Promise((resolve, reject) => {
            const deleteRequest = deleteStore.delete(item.id);
            deleteRequest.onsuccess = () => resolve();
            deleteRequest.onerror = () => reject(deleteRequest.error);
          });

          syncResults.push({ id: item.id, success: true });

          // Notify all clients
          const clients = await self.clients.matchAll();
          clients.forEach((client) => {
            client.postMessage({
              type: "SYNC_COMPLETE",
              url: item.url,
              id: item.id,
              success: true,
            });
          });
        } else {
          console.log(
            "Sync failed (server error) for:",
            item.url,
            response.status,
          );
          syncResults.push({
            id: item.id,
            success: false,
            status: response.status,
          });
        }
      } catch (error) {
        console.error("Sync failed for item:", item.id, error);
        syncResults.push({ id: item.id, success: false, error: error.message });
      }
    }

    console.log("Sync completed with results:", syncResults);

    // Notify clients of sync completion
    const clients = await self.clients.matchAll();
    clients.forEach((client) => {
      client.postMessage({
        type: "SYNC_BATCH_COMPLETE",
        results: syncResults,
        timestamp: Date.now(),
      });
    });
  } catch (error) {
    console.error("Error during sync:", error);
  }
}

// Handle messages from clients (web pages)
self.addEventListener("message", (event) => {
  console.log("Message received from client:", event.data);

  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }

  if (event.data && event.data.type === "GET_SYNC_STATUS") {
    // Send sync status back to client
    event.source.postMessage({
      type: "SYNC_STATUS",
      hasPendingSync: true, // You could check IndexedDB for pending items
    });
  }
});

// Periodic sync (if supported)
self.addEventListener("periodicsync", (event) => {
  if (event.tag === "periodic-sync-org-admin") {
    event.waitUntil(syncQueuedRequests());
  }
});
