// Takes the place of the old game's worker. It waits like every update: a battle that is running goes on, and the next start,
// or "Update now" on the title screen, leads to the page about the move. It keeps that page for those who are offline.
const CACHE = "herotactics-moved-1";
const FILES = ["./", "moved.js", "moved.css", "icons/logo.svg"].map((url) => new URL(url, self.registration.scope).href);

self.addEventListener("install", (event) =>
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES.map((url) => new Request(url, { cache: "no-cache" })))),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith("herotactics-") && name !== CACHE) await caches.delete(name);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const { origin, pathname } = new URL(request.url);
  const url = request.mode === "navigate" ? FILES[0] : origin + pathname;
  if (!FILES.includes(url)) return;
  event.respondWith(fetch(request).catch(async () => (await caches.match(url, { cacheName: CACHE })) ?? Response.error()));
});
self.addEventListener("message", (event) => {
  if (event.origin !== self.location.origin) return;
  if (event.data === "take-over") self.skipWaiting();
  if (event.data === "which-release") event.ports[0]?.postMessage("1.3.0");
});
