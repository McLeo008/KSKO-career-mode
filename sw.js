const CACHE = 'ksko-0.14.0-dc1b84ca5709';
const FILES = ["./","app.js","icon-180.png","icon-192.png","icon-512.png","lib/jbig2.wasm","lib/nld.traineddata.gz","lib/openjpeg.wasm","lib/pdf.min.mjs","lib/pdf.worker.min.mjs","lib/tesseract-core-simd-lstm.wasm.js","lib/tesseract-worker.min.js","lib/tesseract.esm.min.js","logo.png","manifest.webmanifest","sqlite3.wasm","style.css"];

self.addEventListener('install', (event) => event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))));
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('ksko-') && name !== CACHE) await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(event.request.mode === 'navigate' ? './' : event.request, { ignoreSearch: true })) ?? fetch(event.request);
  })());
});
