/* Calendario da muro A4: copertina e dodici mesi, uguale per tutti, in bianco e nero. I nomi e i turni sono quelli dell'app. */
const MESI = 'GENNAIO FEBBRAIO MARZO APRILE MAGGIO GIUGNO LUGLIO AGOSTO SETTEMBRE OTTOBRE NOVEMBRE DICEMBRE'.split(' ');
const D = 'calendario/', e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
/* il segno del mese e quello dopo: nome e date */
const SEGNI = [['CAPRICORNO', '22 dic – 20 gen', 9], ['ACQUARIO', '21 gen – 19 feb', 10], ['PESCI', '20 feb – 20 mar', 11], ['ARIETE', '21 mar – 20 apr', 0], ['TORO', '21 apr – 20 mag', 1], ['GEMELLI', '21 mag – 21 giu', 2], ['CANCRO', '22 giu – 22 lug', 3], ['LEONE', '23 lug – 23 ago', 4], ['VERGINE', '24 ago – 22 set', 5], ['BILANCIA', '23 set – 22 ott', 6], ['SCORPIONE', '23 ott – 22 nov', 7], ['SAGITTARIO', '23 nov – 21 dic', 8]];
/* un proverbio calabrese al mese: dialetto, spiegazione, altezza in mm perche' stia su una riga */
const FRASI = [['Jennaru siccu, massaru riccu', 'gennaio asciutto, contadino ricco', 5.2], ['Frevaru è curtu ed amaru', 'è corto, ma duro', 5.2], ['Marzu faci i jiuri e aprili ndavi a ’nuri', 'marzo fa i fiori e aprile si prende il merito', 5], ['Aprili duci a dormiri', 'aprile, dolce dormire', 5.2], ['Campa, sumèri meu, ca maju veni', 'campa, asino mio, che maggio arriva', 5.2], ['Sìmina quandu voi, c’a giugnu meti', 'semina quando vuoi, tanto a giugno mieti', 5.1], ['Giugnettu, caccia i panni supra u lettu', 'a luglio via le coperte dal letto', 5.2], ['Agustu porta litteri, settembri si li leji', 'agosto avvisa, settembre legge: l’estate finisce', 4.85], ['Settembri caddu e ’sciuttu maturari fa ogni fruttu', 'caldo e asciutto, matura ogni frutto', 4.7], ['Ottobri e marzu su’ frati', 'sono fratelli: capricciosi uguali', 5.2], ['A Sammartinu castagni e vinu', 'a San Martino castagne e vino', 5.2], ['Prima Natali ’nu passu di cani, di Natali ’n poi ’nu passu di voi', 'le giornate si allungano: prima poco, poi di più', 3.7]];
const pasqua = (y) => { const a = y % 19, b = y / 100 | 0, c = y % 100, h = (19 * a + b - (b / 4 | 0) - ((b - ((b + 8) / 25 | 0) + 1) / 3 | 0) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c / 4 | 0) - h - c % 4) % 7, m = (a + 11 * h + 22 * l) / 451 | 0, k = h + l - 7 * m + 114; return new Date(y, (k / 31 | 0) - 1, k % 31 + 1); };
const feste = (y) => { const f = { '0-1': 'Capodanno', '0-6': 'Epifania', '3-25': 'Liberazione', '4-1': 'Festa del Lavoro', '5-2': 'Repubblica', '7-15': 'Ferragosto', '9-4': 'San Francesco', '10-1': 'Ognissanti', '11-8': 'Immacolata', '11-25': 'Natale', '11-26': 'Santo Stefano' }, p = pasqua(y), q = new Date(y, p.getMonth(), p.getDate() + 1); f[p.getMonth() + '-' + p.getDate()] = 'Pasqua'; f[q.getMonth() + '-' + q.getDate()] = 'Pasquetta'; return f; };
const gg = (d) => (d.getDate() === 1 ? '1°' : d.getDate()) + ' ' + MESI[d.getMonth()].toLowerCase();
const FORO = '<i class="a foro"></i>';
/* disegno a tutta cornice: r = larghezza / altezza dell'immagine */
const quadro = (src, r, x, y, w, h, b, basso) => { const iw = Math.max(w, h * r), ih = iw / r; return `<div class="a qu" style="left:${x}mm;top:${y}mm;width:${w}mm;height:${h}mm;border-width:${b}mm"><img alt="" src="${D}${src}" style="position:absolute;left:${(w - iw) / 2 - b}mm;top:${(h - ih) * (basso ? 1 : .78) - b}mm;width:${iw}mm;height:${ih}mm;max-width:none"></div>`; };
const lista = (o, k, col, h, fs, w) => {
  const it = Object.keys(o).map(Number).filter((s) => o[s].k === k).sort((a, b) => a - b), rg = Math.ceil(it.length / col), cw = (w - 4 * (col - 1)) / col;
  return `<div class="co" style="grid-template-rows:repeat(${rg},${h}mm);grid-template-columns:repeat(${col},minmax(0,1fr))">` + it.map((s) => { const n = o[s].n.replace(/\s*\[.\]$/, '').replace(/_/g, ' ').toUpperCase(); return `<div class="r" style="font-size:${fs}mm"><b>${s}</b><span style="font-size:${Math.min(fs, (cw - fs * 2.1) / (n.length * .445)).toFixed(2)}mm">${e(n)}</span></div>`; }).join('') + '</div>';
};
const copertina = (y) => FORO + quadro('copertina.jpg', 1900 / 2670, 8, 18, 194, 272, .6, true) + `<div class="a tit" style="top:23mm;letter-spacing:-.3mm">CALENDARIO</div><div class="a tit" style="top:50mm;letter-spacing:1mm">${y}</div><img class="a" alt="" src="${D}via.jpg" style="left:47mm;top:87mm;width:116mm;height:34.56mm">`;
const mese = (y, m, PER, occ) => {
  const a = new Date(y, m, 1), z = new Date(y, m + 1, 0), n = z.getDate(), da = (a.getDay() + 6) % 7, sett = Math.ceil((da + n) / 7), pe = PER.filter((p) => p.start <= z && p.end >= a);
  const k = (p, t) => { if (p.free) return ''; const o = occ(p); return Object.keys(o).filter((s) => o[s].k === t).map((s) => s + o[s].n).join('|'); };
  const cosa = (p) => { const i = PER.indexOf(p), q = PER[i - 1]; return p.free ? 'LIBERO|PER|TUTTI' : !q ? '' : q.free ? 'RIPARTE|IL|TURNO' : k(p, 'Turno') === k(q, 'Turno') ? 'CAMBIA|SOLO IL|TURNETTO' : 'CAMBIANO|TURNO E|TURNETTO'; };
  const turni = pe.filter((p) => !p.free), doppio = turni.length > 1 && k(turni[0], 'Turno') !== k(turni[1], 'Turno'), ih = doppio ? 46 : 62, F = feste(y);
  let t = 17 + ih + 1.6, o = FORO + quadro(`mese-${String(m + 1).padStart(2, '0')}.jpg`, 194 / (m === 3 || m > 9 ? 46 : 62), 8, 17, 194, ih, .5);
  o += `<div class="a me" style="top:${t + .8}mm">${MESI[m]} ${y}</div><div class="a zd" style="top:${t}mm">` + [SEGNI[m], SEGNI[(m + 1) % 12]].map((s) => `<div class="zo"><i>${String.fromCharCode(0x2648 + s[2])}</i><b>${s[0]}</b><span>${s[1]}</span></div>`).join('') + `</div><img class="a" alt="" src="${D}via.jpg" style="left:163.4mm;top:${t + 2.5}mm;width:38.6mm;height:11.5mm">`;
  t += 17.2; const rh = (doppio ? 73.2 : pe.length > 1 ? 77.2 : 83.2) / sett, vuoti = (q) => '<div class="d"></div>'.repeat(q);
  o += `<div class="a g" style="top:${t}mm;grid-template-rows:6.7mm repeat(${sett},${rh}mm)">` + ['LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB', 'DOM'].map((x) => `<b class="s">${x}</b>`).join('') + vuoti(da);
  for (let g = 1; g <= n; g++) { const f = F[m + '-' + g], p = pe.find((q) => q.start.getMonth() === m && q.start.getFullYear() === y && q.start.getDate() === g), c = p ? cosa(p) : ''; o += `<div class="d${f ? ' fe' : ''}"><div class="n">${g}</div>${c ? '<div class="c">' + c.split('|').map((x) => `<div>${x}</div>`).join('') + '</div>' : ''}${f && !c ? `<small>${f}</small>` : ''}</div>`; }
  o += vuoti(sett * 7 - da - n) + '</div>'; t += 6.7 + sett * rh + 1.6;
  o += `<div class="a fr" style="top:${t}mm;font-size:${FRASI[m][2]}mm"><b>${FRASI[m][0]}</b><em>(${FRASI[m][1]})</em></div>`; t += 8.6;
  const B = 291 - t, box = (x, w, q, s) => `<div class="a" style="left:${x}mm;width:${w}mm;top:${q}mm">${s}</div>`, tit = (s, q, nero) => `<div class="h ${nero ? 'ne' : 'bi'}"><span>${s}</span><em>${q}</em></div>`;
  if (!turni.length) {
    const p = pe[0], dopo = PER[PER.indexOf(pe[pe.length - 1]) + 1];
    o += box(8, 194, t, `<div class="lib"><div class="l1">PARCHEGGIO LIBERO PER TUTTI</div><div class="l2">${dopo && p ? 'La turnazione riprende il ' + gg(dopo.start) : ''}</div></div>`); t += 25;
    return o + box(8, 194, t, '<div class="su" style="border:0">APPUNTI</div>' + '<div class="ri"></div>'.repeat(Math.floor((281 - t) / 9)));
  }
  if (!doppio) {
    const h = Math.min(7.6, (B - 19.8) / (turni.length > 1 ? 11 : 9)), fs = Math.min(4.5, h * .66), T = occ(turni[0]);
    o += box(8, 194, t, tit('TURNO', 'tutto il mese') + lista(T, 'Turno', 4, h, fs, 194)); t += 7.4 + 7 * h + 3.5;
    if (turni.length === 1) return o + box(8, 194, t, tit('TURNETTO', 'tutto il mese') + lista(T, 'Turnetto', 4, h, fs, 194));
    return o + turni.map((p, j) => box(8 + j * 99, 95, t, tit('TURNETTO', j ? 'dal ' + gg(p.start) : 'fino al ' + gg(p.end), j) + lista(occ(p), 'Turnetto', 2, h, fs, 95))).join('');
  }
  const h = (B - 21.7) / 18, fs = Math.min(4.1, h * .72);
  return o + turni.map((p, j) => box(8 + j * 99, 95, t, `<div class="h ${j ? 'ne' : 'bi'} ce">${(j ? 'DAL ' + gg(p.start) : 'FINO AL ' + gg(p.end)).toUpperCase()}</div><div class="su">TURNO</div>${lista(occ(p), 'Turno', 2, h, fs, 95)}<div class="su" style="margin-top:1.5mm">TURNETTO</div>${lista(occ(p), 'Turnetto', 2, h, fs, 95)}`)).join('');
};
export const calendario = (y, PER, occ) => [copertina(y), ...MESI.map((_, m) => mese(y, m, PER, occ))].map((x) => ({ h: { __html: x } }));
