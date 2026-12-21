// Keeps a copy of the app on the phone so it works with no internet.
// VERSION changes with every update, so phones download the new files.
const VERSION = "portugues-v4";
const FILES = ["./", "index.html", "cards.json", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "FiraSans-Regular.woff2", "FiraSans-Italic.woff2", "FiraSans-Medium.woff2", "FiraSans-MediumItalic.woff2", "FiraSans-SemiBold.woff2", "FiraSans-Bold.woff2"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
