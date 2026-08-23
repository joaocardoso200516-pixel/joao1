const CACHE_NAME = 'lanchonete-v3';
const arquivosParaCache = [
  'index.html',
  'style.css',
  'manifest.json',
  'icone.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(arquivosParaCache);
    })
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((respostaCache) => {
      return respostaCache || fetch(e.request);
    })
  );
});