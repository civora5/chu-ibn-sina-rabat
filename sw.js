/* Service worker – Nouveau CHU Ibn Sina de Rabat (version f6fd17b6e9) */
const CACHE = "chu-ibn-sina-f6fd17b6e9";
const PRECACHE = [
 "./",
 "assets/fonts/cairo-arabic-400-normal.woff2",
 "assets/fonts/cairo-arabic-600-normal.woff2",
 "assets/fonts/cairo-arabic-700-normal.woff2",
 "assets/fonts/cairo-latin-400-normal.woff2",
 "assets/fonts/cairo-latin-600-normal.woff2",
 "assets/fonts/cairo-latin-700-normal.woff2",
 "assets/fonts/cairo-latin-ext-400-normal.woff2",
 "assets/fonts/cairo-latin-ext-600-normal.woff2",
 "assets/fonts/cairo-latin-ext-700-normal.woff2",
 "assets/fonts/figtree-latin-400-normal.woff2",
 "assets/fonts/figtree-latin-500-normal.woff2",
 "assets/fonts/figtree-latin-600-normal.woff2",
 "assets/fonts/figtree-latin-700-normal.woff2",
 "assets/fonts/figtree-latin-ext-400-normal.woff2",
 "assets/fonts/figtree-latin-ext-500-normal.woff2",
 "assets/fonts/figtree-latin-ext-600-normal.woff2",
 "assets/fonts/figtree-latin-ext-700-normal.woff2",
 "assets/fonts/fonts.css",
 "assets/fonts/source-serif-4-latin-600-normal.woff2",
 "assets/fonts/source-serif-4-latin-700-normal.woff2",
 "assets/fonts/source-serif-4-latin-ext-600-normal.woff2",
 "assets/fonts/source-serif-4-latin-ext-700-normal.woff2",
 "assets/icons/apple-touch-icon.png",
 "assets/icons/favicon-32.png",
 "assets/icons/icon-192.png",
 "assets/icons/icon-512.png",
 "assets/icons/icon.svg",
 "assets/icons/maskable-192.png",
 "assets/icons/maskable-512.png",
 "assets/js/qrcode.min.js",
 "assets/og-image.jpg",
 "manifest.webmanifest"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return; // Google Forms, etc. : réseau direct
  if (r.mode === "navigate") {
    // Page : réseau d'abord (contenu toujours à jour), cache si hors ligne
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put("./", c)); return res; })
      .catch(() => caches.match("./")));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); }
    return res;
  })));
});
