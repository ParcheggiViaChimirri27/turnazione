/* Copia nel PDF, in vettoriale, le pagine mostrate nel lettore. */
let lib = null;
const b64 = (b) => { const u = new Uint8Array(b); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
const prendi = (u) => fetch(u).then((r) => { if (!r.ok) throw new Error(u); return r.arrayBuffer(); }).then(b64);
const FONT = [['Cond', 'font-numeri.ttf'], ['T6', 'font-testo-600.ttf'], ['T7', 'font-testo-700.ttf'], ['T8', 'font-testo-800.ttf']];
/* solo per il calendario: caratteri e disegni in piu' */
const FCAL = [['F7', 'calendario/frase-700.ttf'], ['F5', 'calendario/frase-500.ttf'], ['Zo', 'calendario/segni.ttf']];
const BASE = { F7: .7859, F5: .7859, Zo: .7974 };
const carica = () => lib || (lib = Promise.all([new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'jspdf.umd.min.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }), ...FONT.map((f) => prendi(f[1]))]).then((x) => x.slice(1)).catch((e) => { lib = null; throw e; }));
const col = (c) => { const m = c.match(/[\d.]+/g).map(Number); return m.length > 3 && m[3] === 0 ? null : m.slice(0, 3); };
export const creaPdf = async (box) => {
  const pages = [...box.querySelectorAll('.pg')], fonts = await carica(); await document.fonts.ready;
  await Promise.all([...box.querySelectorAll('.pg img')].map((i) => (i.complete ? 0 : new Promise((k) => { i.onload = i.onerror = k; }))));
  if (!pages.length || !box.isConnected) throw new Error('chiuso');
  const cal = pages[0].classList.contains('cal'), foto = {}; let fc = [];
  if (cal) { const u = [...new Set([...box.querySelectorAll('.pg img')].map((i) => i.getAttribute('src')))]; const [a, b] = await Promise.all([Promise.all(FCAL.map((f) => prendi(f[1]))), Promise.all(u.map((x) => fetch(x).then((q) => { if (!q.ok) throw new Error(x); return q.arrayBuffer(); })))]); fc = a; u.forEach((x, i) => { foto[x] = new Uint8Array(b[i]); }); if (!box.isConnected) throw new Error('chiuso'); }
  const doc = new window.jspdf.jsPDF({ unit: 'pt', format: pages[0].dataset.f, orientation: pages[0].dataset.o, compress: true, putOnlyUsedFonts: true });
  FONT.forEach((f, i) => { doc.addFileToVFS(f[1], fonts[i]); doc.addFont(f[1], f[0], 'normal'); });
  if (cal) FCAL.forEach((f, i) => { const n = f[0] + '.ttf'; doc.addFileToVFS(n, fc[i]); doc.addFont(n, f[0], 'normal'); });
  doc.setProperties({ title: cal ? 'Calendario, Via B. Chimirri' : 'Turnazione parcheggi, Via B. Chimirri 27' });
  pages.forEach((pg, n) => {
    if (n) doc.addPage(pg.dataset.f, pg.dataset.o);
    const R = pg.getBoundingClientRect(), W = doc.internal.pageSize.getWidth(), k = W / R.width, kf = W / pg.offsetWidth, X = (x) => (x - R.left) * k, Y = (y) => (y - R.top) * k;
    const box4 = (x, y, w, h, c) => { if (w > 0 && h > 0 && c) { doc.setFillColor(c[0], c[1], c[2]); doc.rect(x, y, w, h, 'F'); } };
    const testo = (range, cs) => {
      const s = range.toString(), t = s.trim(), r = range.getBoundingClientRect(); if (!t || !r.width) return;
      const fs = parseFloat(cs.fontSize) * kf, w = +cs.fontWeight || 700, c = col(cs.color);
      const fn = /^"?Frase/.test(cs.fontFamily) ? (w >= 700 ? 'F7' : 'F5') : /^"?Segni/.test(cs.fontFamily) ? 'Zo' : '';
      doc.setFont(fn || (/^"?Cond/.test(cs.fontFamily) ? 'Cond' : w >= 800 ? 'T8' : w >= 700 ? 'T7' : 'T6'), 'normal'); doc.setFontSize(fs); doc.setTextColor(c[0], c[1], c[2]);
      const real = r.width * k, own = doc.getTextWidth(t); doc.text(t, X(r.left), Y(r.top) + r.height * k * (BASE[fn] || .75), { charSpace: t.length > 1 && s === t ? (real - own) / (t.length - 1) : 0 });
    };
    const giro = (el) => {
      const cs = getComputedStyle(el), r = el.getBoundingClientRect(), x = X(r.left), y = Y(r.top), w = r.width * k, h = r.height * k;
      if (cal && foto[el.getAttribute('src')]) { const q = el.getAttribute('src'); doc.addImage(foto[q], 'JPEG', x, y, w, h, q, 'FAST'); return; }
      if (el.tagName === 'IMG') { doc.addImage(el, 'PNG', x, y, w, h, el.getAttribute('src'), 'FAST'); return; }
      const rag = cal && el !== pg ? Math.min(parseFloat(cs.borderTopLeftRadius) * (/%/.test(cs.borderTopLeftRadius) ? w / 100 : kf) || 0, w / 2, h / 2) : 0, bw = parseFloat(cs.borderTopWidth) * kf || 0, taglia = rag && cs.overflow === 'hidden';
      if (rag) { const f = col(cs.backgroundColor); if (f) { doc.setFillColor(f[0], f[1], f[2]); doc.roundedRect(x, y, w, h, rag, rag, 'F'); } if (taglia) { doc.saveGraphicsState(); doc.roundedRect(x, y, w, h, rag, rag, null); doc.clip(); doc.discardPath(); } }
      else if (el !== pg) box4(x, y, w, h, col(cs.backgroundColor));
      const cornice = () => { if (taglia) doc.restoreGraphicsState(); if (rag && bw) { const c = col(cs.borderTopColor); doc.setDrawColor(c[0], c[1], c[2]); doc.setLineWidth(bw); doc.roundedRect(x + bw / 2, y + bw / 2, w - bw, h - bw, Math.max(0, rag - bw / 2), Math.max(0, rag - bw / 2), 'S'); } };
      const b = (s) => (cs['border' + s + 'Style'] === 'none' ? 0 : parseFloat(cs['border' + s + 'Width']) * kf), t = b('Top'), d = b('Bottom'), l = b('Left'), q = b('Right');
      if (!rag) { box4(x, y, w, t, col(cs.borderTopColor)); box4(x, y + h - d, w, d, col(cs.borderBottomColor)); box4(x, y, l, h, col(cs.borderLeftColor)); box4(x + w - q, y, q, h, col(cs.borderRightColor)); }
      el.childNodes.forEach((c) => {
        if (c.nodeType === 1) { giro(c); return; } if (c.nodeType !== 3 || !c.data.trim()) return;
        const g = document.createRange(); g.selectNodeContents(c);
        if (g.getClientRects().length < 2) { testo(g, cs); return; }
        let a = 0, top = null; const parts = [...c.data.matchAll(/\S+/g)];
        parts.forEach((p, i) => { g.setStart(c, p.index); g.setEnd(c, p.index + p[0].length); const yy = g.getClientRects()[0].top; if (top !== null && Math.abs(yy - top) > 2 * r.width / el.offsetWidth) { const e = parts[i - 1]; g.setStart(c, a); g.setEnd(c, e.index + e[0].length); testo(g, cs); a = p.index; } if (top === null) a = p.index; top = yy; });
        g.setStart(c, a); g.setEnd(c, c.data.trimEnd().length); testo(g, cs);
      });
      if (rag) cornice();
    };
    giro(pg);
  });
  return doc.output('blob');
};
