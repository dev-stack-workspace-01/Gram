"use strict";

const CACHE_NAME = "gram-timer-v12";
const APP_FILES = [
  "./?v=12",
  "./index.html?v=12",
  "./tools.html?v=12",
  "./gram-timer.html?v=12",
  "./styles.css?v=12",
  "./app.js?v=12",
  "./manifest.json?v=12",
  "./icon-192.png?v=12",
  "./icon-512.png?v=12"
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
