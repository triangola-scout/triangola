// Service worker: salva i file del sito per farlo funzionare anche offline.
// Ad ogni nuova versione pubblicata, cambia VERSIONE: così i dispositivi scaricano i file nuovi.
const VERSIONE = "triangola-0.1.1";
const FILE = [
  "./", "index.html", "manifest.webmanifest", "css/stile.css",
  "js/app.js", "js/dati.js", "js/progressi.js", "js/feedback.js", "js/installa.js",
  "teoria/01.html",
  "assets/icona.svg", "assets/icona-192.png", "assets/icona-512.png",
  "prototipo/index.html",
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSIONE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Prima la rete (così si vede sempre la versione più nuova), la copia salvata se si è offline
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => { const copia = r.clone(); caches.open(VERSIONE).then(c => c.put(e.request, copia)); return r; })
      .catch(() => caches.match(e.request, {ignoreSearch: true}))
  );
});
