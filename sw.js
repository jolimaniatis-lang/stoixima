const C = "asos-1", SHELL = ["./", "app.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "fonts/manrope-greek-wght-normal.woff2", "fonts/manrope-latin-wght-normal.woff2", "fonts/fira-sans-extra-condensed-greek-700-normal.woff2", "fonts/fira-sans-extra-condensed-latin-700-normal.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
// πρώτα το δίκτυο, ώστε να μη μένουν παλιές αποδόσεις· η μνήμη μόνο όταν δεν υπάρχει σύνδεση
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const y = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, y))); } return r; })
    .catch(() => caches.match(e.request).then(m => m || (e.request.mode === "navigate" ? caches.match("./") : Response.error()))));
});
