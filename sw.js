const CACHE_NAME = "byd-hub-v14";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./settings.html",
  "./quote.html",
  "./installment.html",
  "./hana-installment.html",
  "./hana-lease.html",
  "./charging.html",
  "./models/index.html",
  "./css/common.css",
  "./css/leaflet.css",
  "./js/storage.js",
  "./js/state-bridge.js",
  "./js/export-share.js",
  "./js/data-loader.js",
  "./js/models-sync.js",
  "./js/data-fallback.js",
  "./data/version.json",
  "./data/vehicles.json",
  "./data/subsidies.json",
  "./data/finance.json",
  "./data/hana-finance.json",
  "./data/hana-lease.json",
  "./lib/html2canvas.min.js",
  "./lib/html2pdf.bundle.min.js",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first strategy: always get latest GitHub Pages updates, fallback to cache if offline
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
