self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("mensa-cache").then(cache => {
      return cache.addAll([
        "/9aU5s2/",
        "/9aU5s2/index.html"
      ]);
    })
  );
});