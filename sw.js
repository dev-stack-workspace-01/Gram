"use strict";

const CACHE_NAME = "gram-timer-v13";
const APP_FILES = [
  "./?v=13",
  "./index.html?v=13",
  "./tools.html?v=13",
  "./gram-timer.html?v=13",
  "./styles.css?v=13",
  "./app.js?v=13",
  "./manifest.json?v=13",
  "./icon-192.png?v=13",
  "./icon-512.png?v=13"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reloadFromNetwork =
    event.request.mode === "navigate"
    || event.request.destination === "script"
    || event.request.destination === "style";

  if (reloadFromNetwork) {
    event.respondWith(
      fetch(event.request, { cache: "reload" }).then((response) => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached || fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type !== "basic") {
          return response;
        }
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match("./tools.html"))
    )
  );
});
