/* Stagione e meteo sopra la mappa: poche forme leggere, per pochi secondi, poi si ferma. */
const PROVA = (new URLSearchParams(location.search).get('prova') || '').toLowerCase();
const NOMI = { primavera: 1, estate: 2, autunno: 3, inverno: 4, neve: 5 };
export const stagione = NOMI[PROVA] || window.STAGIONE || 2;
/* Catanzaro, dato pubblico di Open-Meteo: nessun dato di chi usa l'app viene inviato */
const METEO = 'https://api.open-meteo.com/v1/forecast?latitude=38.905&longitude=16.59&current=weather_code,cloud_cover,is_day';
let ora = null, letto = 0;
export const meteo = async () => {
  if (PROVA) return ['neve', 'pioggia', 'nuvole', 'sole'].includes(PROVA) ? PROVA : null;
  if (Date.now() - letto < 18e5) return ora;
  try {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 5000), r = await fetch(METEO, { signal: c.signal }); clearTimeout(t); if (!r.ok) return ora;
    const d = (await r.json()).current, k = d.weather_code; letto = Date.now();
    ora = (k >= 71 && k <= 77) || k === 85 || k === 86 ? 'neve' : k >= 51 ? 'pioggia' : d.cloud_cover > 65 ? 'nuvole' : d.is_day ? 'sole' : 'notte';
  } catch (e) {}
  return ora;
};
const SECONDI = 14, caso = (a, b) => a + Math.random() * (b - a);
/* senza meteo, d'estate il sole si vede solo di giorno */
const giorno = () => { const h = new Date().getHours(); return h >= 6 && h < 20; };
let giro = 0;
export const ferma = () => { cancelAnimationFrame(giro); };
export const anima = (cv, tempo) => {
  ferma(); if (!cv || !cv.isConnected || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const tipo = tempo === 'neve' || tempo === 'pioggia' || tempo === 'nuvole' ? tempo : stagione === 1 ? 'petali' : stagione === 3 ? 'foglie' : tempo === 'sole' || (stagione === 2 && !tempo && (PROVA || giorno())) ? 'sole' : null;
  if (!tipo) return;
  const w = cv.clientWidth, h = cv.clientHeight, q = Math.min(2, devicePixelRatio || 1); if (!w || !h) return; cv.width = w * q; cv.height = h * q;
  const x = cv.getContext('2d'), quanti = Math.round(({ neve: 70, pioggia: 110, petali: 24, foglie: 20, nuvole: 3, sole: 0 }[tipo]) * Math.min(2, Math.max(.8, w * h / 230000)) * (tipo === 'nuvole' ? 1 : 1));
  const COL = tipo === 'foglie' ? ['#D9731A', '#E3A21C', '#A63C14'] : ['#FFD9E2', '#FFFFFF', '#FFC2D0'];
  const P = Array.from({ length: quanti }, (_, i) => ({ x: caso(-.1, 1.05) * w, y: caso(-.5, 1) * h, r: tipo === 'neve' ? caso(1.1, 2.9) : tipo === 'foglie' ? caso(3.6, 5.6) : caso(2.4, 3.8), v: tipo === 'pioggia' ? caso(430, 620) : tipo === 'neve' ? caso(26, 60) : caso(24, 46), a: caso(0, 6.28), g: caso(-1.6, 1.6), c: COL[i % 3], k: caso(.5, 1.4) }));
  /* i posti restano sempre liberi: foglie, fiocchi e pioggia ci passano sotto */
  const R0 = cv.getBoundingClientRect(), Z = R0.width / w || 1, posti = new Path2D();
  cv.parentNode.querySelectorAll('button[aria-label^="Posto "]').forEach((b) => { const g = b.getBoundingClientRect(), a = (parseFloat((b.style.transform.match(/rotate\(([-\d.]+)deg/) || [0, 0])[1]) * Math.PI) / 180, k = b.parentNode.getBoundingClientRect().width / b.parentNode.offsetWidth / Z, u = (b.offsetWidth * k) / 2, z = (b.offsetHeight * k) / 2, X = (g.left + g.width / 2 - R0.left) / Z, Y = (g.top + g.height / 2 - R0.top) / Z; [[-u, -z], [u, -z], [u, z], [-u, z]].forEach(([p, o], i) => posti[i ? 'lineTo' : 'moveTo'](X + p * Math.cos(a) - o * Math.sin(a), Y + p * Math.sin(a) + o * Math.cos(a))); posti.closePath(); });
  const libera = () => { x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.fill(posti); x.globalCompositeOperation = 'source-over'; };
  let t0 = 0, prima = 0;
  const passo = (t) => {
    if (!cv.isConnected || document.hidden) return; if (!t0) { t0 = prima = t; }
    const s = (t - t0) / 1000; if (t - prima < 30 && s > 0) { giro = requestAnimationFrame(passo); return; }
    const d = Math.min(.06, (t - prima) / 1000); prima = t; x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, w, h); if (s >= SECONDI) return;
    const forza = Math.min(1, s / 1.2, (SECONDI - s) / 2.5);
    if (tipo === 'sole') {
      const z = Math.max(w, h), sx = -w * .05, sy = -h * .04; let g = x.createRadialGradient(sx, sy, 0, sx, sy, z * .75); const f = forza * (.85 + .15 * Math.sin(s * 1.1));
      g.addColorStop(0, 'rgba(255,226,140,' + .62 * f + ')'); g.addColorStop(.35, 'rgba(255,214,120,' + .2 * f + ')'); g.addColorStop(1, 'rgba(255,214,120,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      g = x.createRadialGradient(sx, sy, 0, sx, sy, z * .95); g.addColorStop(0, 'rgba(255,244,205,' + .3 * f + ')'); g.addColorStop(1, 'rgba(255,244,205,0)'); x.fillStyle = g;
      for (let i = 0; i < 7; i++) { const a = .12 + i * .21 + Math.sin(s * .35 + i) * .035, l = .035 + .02 * Math.sin(s * .8 + i * 2); x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + Math.cos(a - l) * z * 1.2, sy + Math.sin(a - l) * z * 1.2); x.lineTo(sx + Math.cos(a + l) * z * 1.2, sy + Math.sin(a + l) * z * 1.2); x.fill(); }
    } else if (tipo === 'nuvole') {
      P.forEach((p, i) => { const R = Math.min(w, h) * (.34 + .08 * i), cx = ((i * .43 + s * .035) % 1.5 - .25) * w * 1.1, cy = (.16 + i * .33) * h; [[0, 0, 1], [.7, .12, .72], [-.68, .16, .66]].forEach(([a, b, m]) => { const X = cx + a * R, Y = cy + b * R, r = R * m, g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, 'rgba(20,28,40,' + .2 * forza + ')'); g.addColorStop(1, 'rgba(20,28,40,0)'); x.fillStyle = g; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); }); });
    } else if (tipo === 'pioggia') {
      x.strokeStyle = 'rgba(228,240,252,' + .85 * forza + ')'; x.lineWidth = 1.4; x.beginPath();
      P.forEach((p) => { p.y += p.v * d; p.x -= p.v * .13 * d; if (p.y > h + 20) { p.y = caso(-60, -10); p.x = caso(0, 1.12) * w; } x.moveTo(p.x, p.y); x.lineTo(p.x - 1.9, p.y + 15); }); x.stroke(); libera(); x.globalCompositeOperation = 'destination-over'; x.fillStyle = 'rgba(24,34,52,' + .2 * forza + ')'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';
    } else { P.forEach((p) => {
      p.y += p.v * d; p.a += p.g * d; p.x += Math.sin(s * p.k + p.r * 9) * 16 * d - (tipo === 'neve' ? 0 : 9 * d); if (p.y > h + 12) { p.y = -12; p.x = caso(0, 1.05) * w; }
      x.globalAlpha = (tipo === 'neve' ? .92 : .95) * forza; x.fillStyle = tipo === 'neve' ? '#FFFFFF' : p.c;
      if (tipo === 'neve') { x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); } else { x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.scale(1, .45 + .5 * Math.abs(Math.cos(s * p.k * 1.3 + p.r))); x.beginPath(); const r = p.r; if (tipo === 'foglie') { x.moveTo(-r * 1.25, 0); x.quadraticCurveTo(0, -r * 1.15, r * 1.25, 0); x.quadraticCurveTo(0, r * 1.15, -r * 1.25, 0); } else x.ellipse(0, 0, r, r * .68, 0, 0, 7); x.fill(); x.restore(); }
      x.globalAlpha = 1;
    }); libera(); }
    giro = requestAnimationFrame(passo);
  };
  giro = requestAnimationFrame(passo);
};
