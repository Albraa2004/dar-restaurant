const CACHE = "jamra-v6";
const ASSETS = ["./", "./index.html", "./styles.css?v=6", "./app.js?v=6", "./manifest.webmanifest", "./icon.svg", "./images/hero.webp", "./images/story.webp", "./images/grill.webp", "./images/dish-01.webp", "./images/dish-02.webp", "./images/dish-03.webp", "./images/dish-04.webp", "./images/dish-05.webp", "./images/dish-06.webp", "./images/dish-07.webp", "./images/dish-08.webp", "./images/dish-09.webp", "./images/dish-10.webp", "./images/dish-11.webp", "./images/dish-12.webp", "./images/dish-13.webp"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const fresh = e.request.mode === "navigate" || /\.(?:html|css|js)$/.test(url.pathname);
  if (fresh) {
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match("./index.html"))));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return res;
  })));
});
