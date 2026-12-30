const C = "asos-18", SHELL = ["./", "app.js", "bets.js", "bets-core.js", "live.js", "theme.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "img/pitch.webp", "img/court.webp", "img/tennis.webp", "fonts/inter-greek-wght-normal.woff2", "fonts/inter-latin-wght-normal.woff2", "fonts/sofia-sans-condensed-greek-wght-normal.woff2", "fonts/sofia-sans-condensed-latin-wght-normal.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
// πρώτα το δίκτυο, ώστε να μη μένουν παλιές αποδόσεις· η μνήμη μόνο όταν δεν υπάρχει σύνδεση
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then(r => { if (r.ok) { const y = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, y))); } return r; })
    .catch(() => caches.match(e.request).then(m => m || (e.request.mode === "navigate" ? caches.match("./") : Response.error()))));
});
