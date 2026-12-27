// Aile Bütçesi – çevrimdışı önbellek
const VERSION = "v8";
const SHELL = "shell-" + VERSION, RUNTIME = "runtime-" + VERSION;
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png",
  "yazi/butce-lcd.woff", "yazi/chakra-petch-600.woff2", "yazi/chakra-petch-700.woff2", "yazi/figtree-400-700.woff2", "yazi/archivo-black-400.woff2", "yazi/work-sans-400-700.woff2", "yazi/barlow-condensed-600.woff2", "yazi/barlow-condensed-700.woff2", "yazi/dm-sans-400-700.woff2", "yazi/kalam-latin-400-normal.woff2", "yazi/kalam-latin-ext-400-normal.woff2", "yazi/kalam-latin-700-normal.woff2",
  "yazi/kalam-latin-ext-700-normal.woff2", "yazi/caveat-latin-700-normal.woff2", "yazi/caveat-latin-ext-700-normal.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== SHELL && k !== RUNTIME).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Uygulama dosyaları: önce ağ (güncelleme gelsin), yoksa önbellek
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(SHELL).then(c => c.put(req, copy)); return res;
    }).catch(() => caches.match(req).then(r => r || caches.match("index.html"))));
    return;
  }
  // Yazı tipi ve fiş okuma dosyaları (CDN): önce önbellek
  if (/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net|tessdata/.test(url.host + url.pathname)) {
    e.respondWith(caches.open(RUNTIME).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === "opaque") c.put(req, res.clone()); return res;
    }))));
  }
});
