// Change VERSION every time you update the site so phones replace their old copy.
const VERSION = "v3";
const CACHE = "musda-" + VERSION;
const SHELL = [
  "./", "index.html", "style.css", "data.js", "app.js", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png",
  "images/second-coming.jpg", "images/main.jpg"
];

self.addEventListener("install", (e) => {
  // add files one by one, so one missing file can never break the whole install
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first (so updates show up), cached copy when offline.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;   // leave YouTube, fonts, etc. alone
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        // never cache video files or partial (206) responses
        if (res.status === 200 && !/\.(mp4|webm|mov)$/i.test(url.pathname)) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("index.html")))
  );
});
