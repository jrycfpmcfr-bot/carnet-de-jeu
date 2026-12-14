/* Carnet de jeu : fonctionne hors connexion.
   La page est d'abord demandée au réseau (pour avoir la dernière version), sinon prise dans le cache.
   La boîte à idées (script.google.com) n'est jamais mise en cache. */
const CACHE = 'carnet-de-jeu-v3';
const FICHIERS = ['./', 'index.html', 'manifest.webmanifest', 'regles.js', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || /script\.google(usercontent)?\.com/.test(r.url)) return;
  const local = new URL(r.url).origin === location.origin;
  e.respondWith(fetch(local ? new Request(r, { cache: 'no-cache' }) : r).then(res => {
    if (res.ok && (new URL(r.url).origin === location.origin || /fonts\.(googleapis|gstatic)\.com/.test(r.url))) {
      const copie = res.clone(); caches.open(CACHE).then(c => c.put(r, copie));
    }
    return res;
  }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
