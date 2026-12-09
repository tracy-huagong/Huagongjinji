// 华工锦集 · 极简 Service Worker（只为支持「添加到主屏幕」和弱网兜底）
// 策略：网络优先——永远先拿最新版，避免买家看到旧页面；断网时才用缓存。
const CACHE = "hgj-shell-v1";
self.addEventListener("install", () => { self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
