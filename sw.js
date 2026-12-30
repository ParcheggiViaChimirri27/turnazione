/* A ogni aggiornamento dei file aumenta il numero di VERSIONE: i telefoni prendono da soli i file nuovi. */
const VERSIONE = 'parcheggi-2027-20';
const SUBITO = ['./', 'index.html', 'style.css', 'config.js', 'app.js', 'manifest.webmanifest', 'cartello.webp', 'icon.svg', 'font-testo.woff2', 'font-numeri.woff2'];
const DOPO = ['data.json', 'pianta-nomi.png', 'pianta-a3.png', 'qr.png', 'font-numeri.ttf', 'font-testo-600.ttf', 'font-testo-700.ttf', 'font-testo-800.ttf', 'jspdf.umd.min.js', '3d.html', 'three.module.min.js'];
/* solo la mappa della stagione in corso; le altre arrivano quando servono */
const mese = new Date().getMonth(), S = mese < 2 || mese > 10 ? 4 : mese < 5 ? 1 : mese < 8 ? 2 : 3;
SUBITO.push('mappa-' + S + '.webp', 'mini-' + S + '.webp');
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
  /* le icone le carica direttamente il telefono */
  if (/(icona-parcheggi|apple-touch-icon)[^/]*\.png$/.test(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSIONE), nome = u.pathname.split('/').pop();
    if (nome === 'data.json') {
      try { const r = await fetch(u.href, { cache: 'no-cache' }); if (r.ok) c.put('data.json', r.clone()); return r; } catch (x) { return (await c.match('data.json')) || Response.error(); }
    }
    /* prima la copia sul telefono: l'app si apre subito anche con poca linea */
    const pronta = await c.match(e.request.mode === 'navigate' && (nome === '' || nome === 'index.html') ? 'index.html' : e.request, { ignoreSearch: true });
    if (pronta) return pronta;
    const mappa = /^(mappa|mini)-\d\.webp$/.test(nome);
    try { const r = await fetch(e.request); if (r.ok && (mappa || DOPO.includes(nome))) c.put(nome, r.clone()); else if (r.ok && /\/calendario\//.test(u.pathname)) c.put(e.request, r.clone()); return r; } catch (x) {
      /* cambio di stagione senza rete: va bene la mappa che c'e' gia' */
      if (mappa) for (const n of [1, 2, 3, 4, 5]) { const r = await c.match(nome.replace(/\d/, n)); if (r) return r; }
      throw x;
    }
  })());
});
