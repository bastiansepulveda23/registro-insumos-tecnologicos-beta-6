const CACHE="abg-pwa-v1";
const FILES=[
 "./",
 "./index.html",
 "./manifest.json",
 "./logo.png",
 "https://unpkg.com/html5-qrcode"
];

self.addEventListener("install",e=>{
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));
});

self.addEventListener("fetch",e=>{
 e.respondWith(
  caches.match(e.request).then(r=>r||fetch(e.request))
 );
});