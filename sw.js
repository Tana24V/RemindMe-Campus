/* Increment the version whenever a cached shell asset changes. */
const CACHE_NAME = "remindme-campus-shell-v10";
const APP_BASE = new URL("./", self.location.href);
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./db.js",
  "./manifest.webmanifest",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-192.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/Desain tanpa judul.png"
];
const CACHEABLE_PATHS = new Set(SHELL_ASSETS.map(function (path) {
  return new URL(path, APP_BASE).pathname;
}));

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function (cache) {
    return cache.addAll(SHELL_ASSETS.map(function (path) {
      return new Request(new URL(path, APP_BASE), { cache: "reload" });
    }));
  }).then(function () {
    return self.skipWaiting();
  }));
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) {
      return key.indexOf("remindme-campus-shell-") === 0 && key !== CACHE_NAME;
    }).map(function (key) { return caches.delete(key); }));
  }).then(function () {
    return self.clients.claim();
  }));
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== APP_BASE.origin || !CACHEABLE_PATHS.has(url.pathname)) return;
  var cacheRequest = new Request(url.origin + url.pathname);

  // Cache only the explicit static shell allowlist. This deliberately excludes
  // Supabase, authentication, session, notifications, and database requests.
  event.respondWith(caches.open(CACHE_NAME).then(function (cache) {
    return cache.match(cacheRequest).then(function (cached) {
      if (cached) return cached;
      return fetch(request).then(function (response) {
        if (response.ok) cache.put(cacheRequest, response.clone());
        return response;
      });
    });
  }));
});
