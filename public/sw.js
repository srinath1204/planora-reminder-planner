"use strict";
/* Planora service worker v5.6.0 — offline app shell (HTTPS only).
   Personal data is never cached here; it stays in localStorage. */
const CACHE = "planora-v5.6.0";
const SHELL = [
  "/", "/index.html", "/manifest.webmanifest",
  "/icons-app/icon-192.png", "/icons-app/icon-512.png",
  "/icons-app/maskable-192.png", "/icons-app/maskable-512.png",
  "/icons-app/apple-touch-icon-180.png",
  "/icon-192.png", "/icon-512.png",
  "/festival/santa.webp", "/festival/branch.webp",
  "/festival/diya.webp", "/festival/lantern.webp",
  "/icons/anniversary.webp", "/icons/bills.webp", "/icons/birthday.webp",
  "/icons/buy.webp", "/icons/custom.webp", "/icons/documents.webp",
  "/icons/elder.webp", "/icons/event.webp", "/icons/favourite.webp",
  "/icons/food.webp", "/icons/friends.webp", "/icons/home.webp",
  "/icons/important.webp", "/icons/insurance.webp", "/icons/learning.webp",
  "/icons/medicine.webp", "/icons/route.webp", "/icons/savings.webp",
  "/icons/subscription.webp", "/icons/trip.webp", "/icons/vehicle.webp",
  "/icons/water.webp", "/icons/weight.webp", "/icons/work.webp"
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/health") return; /* always live */
  if (req.mode === "navigate") {
    /* Network-first for the page so updates land, cache fallback offline. */
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put("/index.html", copy));
          return res;
        })
        .catch(() => caches.match("/index.html"))
    );
    return;
  }
  /* Cache-first for icons/images/manifest, refresh in background. */
  event.respondWith(
    caches.match(req).then((hit) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || network;
    })
  );
});
