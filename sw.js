/* A ogni aggiornamento dei file aumenta il numero di VERSIONE: i telefoni prendono da soli i file nuovi. */
const VERSIONE = 'parcheggi-2027-3';
const SUBITO = ['./', 'index.html', 'style.css', 'config.js', 'app.js', 'manifest.webmanifest', 'mappa.webp', 'mappa-mini.webp', 'cartello.webp', 'icon.svg', 'font-testo.woff2', 'font-numeri.woff2'];
const DOPO = ['data.json', 'pianta-a4.png', 'pianta-a3.png', 'qr.png', 'font-numeri.ttf', 'font-testo-600.ttf', 'font-testo-700.ttf', 'font-testo-800.ttf', 'jspdf.umd.min.js'];
const nuovo = (u) => new Request(u, { cache: 'reload' });

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSIONE).then((c) => c.addAll(SUBITO.map(nuovo))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('parcheggi') && x !== VERSIONE).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
/* i file per i PDF si scaricano dopo, a mappa già aperta */
self.addEventListener('message', (e) => {
  if (e.data === 'dopo') e.waitUntil(caches.open(VERSIONE).then((c) => Promise.all(DOPO.map(async (u) => { if (!(await c.match(u))) await c.add(nuovo(u)).catch(() => {}); }))));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSIONE), nome = u.pathname.split('/').pop();
    if (nome === 'data.json') {
      try { const r = await fetch(u.href, { cache: 'no-cache' }); if (r.ok) c.put('data.json', r.clone()); return r; } catch (x) { return (await c.match('data.json')) || Response.error(); }
    }
    /* prima la copia sul telefono: l'app si apre subito anche con poca linea */
    const pronta = await c.match(e.request.mode === 'navigate' ? 'index.html' : e.request, { ignoreSearch: true });
    if (pronta) return pronta;
    const r = await fetch(e.request);
    if (r.ok && DOPO.includes(nome)) c.put(nome, r.clone());
    return r;
  })());
});
