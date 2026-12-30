import { h, render, Component as Base } from 'preact';
import { vista } from './vista.js';
import { creaPdf } from './pdf.js';
import { calendario } from './calendario.js';
import * as Rete from './rete.js';
import { converti, segna } from './nomi.js';
import { anima, ferma, meteo, stagione } from './cielo.js';
class DCLogic extends Base { render() { return vista(this.renderVals()); } }
const A = 'TRAPASSO - AVERSA E. [D]:34|PUCCIO MARISA [D]:35|CARTOLANO - LOMBARDI [D]:17|LEONE C. [D]:30|LE PIANE [D]:37|MAZZUCA P. [D]:31|ALESSIO CAVARRETTA [D]:33|SALERNI [A]:12|SANDULLI A. [D]:11|PRESTA - MONTAGNA [A]:18|ROMITI - MONTILLA [A]:19|SANZI [A]:36|CARTOLANO N. [A]:14|CAMPENNÌ - POLITO [D]:20|PISTOIA - GEMELLI [B]:13|MILANO N. [D]:29|RICCI - SITÀ [A]:32|AGOSTO_STUDIO [D]:28|JIRILLO LUIGI [B]:21|GRIFFO M. [B]:22|DEMASI A. [A]:27|RICCI - ALFIERI [B]:8|MARASCO [B]:26|DEMASI M. [B]:25|BOVIO - VIGNANDO [A]:10|ROMANO - GALIANO [B]:23|MIRIGLIANI ROSA [C]:24|CATRAMBONE [A]:16';
const B = "AGOSTO V. [D]:34|SANZI [A]:36|SQUILLACIOTI - VERALDI [C]:2|PILÒ L. [A]:35|ELIA - FASANO [C]:22|AVERSA E. [C]:29|DEMASI - BRUNO [B]:21|BARBUTO - SCAMARDÌ [C]:30|D'AGOSTINO M. [C]:31|RICCELLI - SORRENTINO [C]:26|AVERSA - GEMELLI [C]:28|FILARDO - LACQUANITI [C]:24|VARANO - SEMENTINA [C]:27|GUZZO V. [C]:25|COLACINO [C]:23|CIANFLONE - CLERICÒ [C]:32|MANCUSO - FAZIO [B]:20|MIRIGLIANI RAF. [A]:33|CANINO R. [D]:17|EREDI PUCCIO A. [B]:9|EREDI SPADARO [B]:19|SELVAGGIO - TOMASELLI [B]:37|JIRILLO Q. [B]:18|RUSSO [A]:11|PISTOIA F. [B]:15|DEMASI - MARASCIO [A]:12|MARASCO [C]:8|CATRAMBONE [A]:16";
const SM = {
A1: 'TRAPASSO - AVERSA E. [D]:5|PUCCIO MARISA [D]:10|CARTOLANO - LOMBARDI [D]:14|LEONE C. [D]:3|LE PIANE [D]:13|MAZZUCA P. [D]:4|ALESSIO CAVARRETTA [D]:1',
A2: 'SALERNI [A]:10|SANDULLI A. [D]:1|PRESTA - MONTAGNA [A]:5|ROMITI - MONTILLA [A]:14|SANZI [A]:13|CARTOLANO N. [A]:4|CAMPENNÌ - POLITO [D]:3',
A3: 'PISTOIA - GEMELLI [B]:13|MILANO N. [D]:14|RICCI - SITÀ [A]:1|AGOSTO_STUDIO [D]:10|JIRILLO LUIGI [B]:5|GRIFFO M. [B]:4|DEMASI A. [A]:3',
A4: 'RICCI - ALFIERI [B]:1|MARASCO [B]:5|DEMASI M. [B]:4|BOVIO - VIGNANDO [A]:14|ROMANO - GALIANO [B]:13|MIRIGLIANI ROSA [C]:10|PORTIERE:3',
B1: 'AGOSTO V. [D]:5|SANZI [A]:1|SQUILLACIOTI - VERALDI [C]:3|PILÒ L. [A]:9|ELIA - FASANO [C]:2|AVERSA E. [C]:4|DEMASI - BRUNO [B]:15',
B2: "BARBUTO - SCAMARDÌ [C]:1|D'AGOSTINO M. [C]:15|RICCELLI - SORRENTINO [C]:2|AVERSA - GEMELLI [C]:4|FILARDO - LACQUANITI [C]:3|VARANO - SEMENTINA [C]:9|GUZZO V. [C]:5",
B3: 'COLACINO [C]:15|CIANFLONE - CLERICÒ [C]:9|MANCUSO - FAZIO [B]:1|MIRIGLIANI RAF. [A]:3|CANINO R. [D]:2|EREDI PUCCIO A. [B]:5|EREDI SPADARO [B]:4',
B4: 'SELVAGGIO - TOMASELLI [B]:15|JIRILLO Q. [B]:3|RUSSO [A]:1|PISTOIA F. [B]:4|DEMASI - MARASCIO [A]:5|MARASCO [C]:9|PORTIERE:2' };
const CYCLE = 'A B3,A B4,B A3,A B1,B A4,B A1,A B2,A B3,B A2,B A3,A B4,B A4,A B1,A B2,B A1,B A2'.split(',').map((x) => x.split(' '));
const MD = [[9,1,10,8],[10,9,11,15],[11,16,12,23],[12,24,1,31],[2,1,3,9],[3,10,4,15],[4,16,5,23],[5,24,6,30]];
const GEO = [[1,51,192,-22.0],[2,64,224,-22.0],[3,77,257,-22.0],[4,90,289,-22.0],[5,103,322,-22.0],[8,142,430,-6.0],[9,144,465,0.4],[10,143,608,0.4],[11,187,719,0.4,31.4,30],[12,218,719,0.4,31.4,30],[13,196,673,0.4,31.4,30],[14,228,673,0.4,31.4,30],[15,264,586,0.4],[16,264,551,0.4],[17,265,488,0.4],[18,265,453,0.4],[19,249,359,-22.0],[20,236,326,-22.0],[21,212,268,-22.0],[22,199,235,-22.0],[23,186,203,-22.0],[24,173,171,-22.0],[25,230,173,-22.0],[26,243,206,-22.0],[27,256,238,-22.0],[28,269,271,-22.0],[29,283,303,-22.0],[30,296,336,-22.0],[31,309,368,-22.0],[32,317,411,0.4],[33,317,446,0.4],[34,317,481,0.4],[35,316,544,0.4],[36,316,579,0.4],[37,316,614,0.4]];
const rows = (s) => s.split('|').map((r) => { const i = r.lastIndexOf(':'); return [r.slice(0, i), +r.slice(i + 1)]; });
const GR = { A: rows(A), B: rows(B) };
const SG = {}; Object.keys(SM).forEach((k) => { SG[k] = rows(SM[k]); });
const ALL = [...GR.A, ...GR.B, ...Object.values(SG).flat()];
const NAMES = [...new Set(ALL.map((r) => r[0]))].sort((a, b) => a.localeCompare(b, 'it'));
const nice = (n) => n.toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
const MON = ['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
const d1 = (d) => (d.getDate() === 1 ? '1°' : d.getDate()) + ' ' + MON[d.getMonth()];
const now = new Date(); const TODAY = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const PER = (() => {
  let y0 = TODAY.getMonth() >= 8 ? TODAY.getFullYear() : TODAY.getFullYear() - 1;
  if (y0 % 2 === 0) y0 -= 1;
  const out = [];
  for (let c = y0 - 2; c <= y0 + 30; c += 2) CYCLE.forEach(([m, s], i) => {
    const t = MD[i % 8], y = c + (i < 4 ? 0 : i < 12 ? 1 : 2);
    out.push({ m, s, start: new Date(y, t[0] - 1, t[1]), end: new Date(t[0] === 12 ? y + 1 : y, t[2] - 1, t[3]) });
    if (i % 8 === 7) out.push({ free: true, start: new Date(y, 6, 1), end: new Date(y, 7, 31) });
  });
  return out;
})();
const CUR = PER.findIndex((p) => TODAY >= p.start && TODAY <= p.end);
const occ = (p) => { const o = {}; if (p.free) return o; GR[p.m].forEach(([n, s]) => { o[s] = { n, k: 'Turno' }; }); SG[p.s].forEach(([n, s]) => { o[s] = { n, k: 'Turnetto' }; }); return o; };
const mine = (n, p) => { if (p.free) return []; return [...GR[p.m].filter((r) => r[0] === n).map((r) => ({ s: r[1], k: 'Turno' })), ...SG[p.s].filter((r) => r[0] === n).map((r) => ({ s: r[1], k: 'Turnetto' }))]; };
const kinds = (a) => a.map((x) => x.k).join(' e ').replace('e Turnetto', 'e turnetto');
const nums = (a) => a.map((x) => x.s).join(' e ');
const posto = (a) => (a.length > 1 ? 'ai posti ' : 'al posto ') + nums(a);
const nextLine = (n, i) => {
  const nx = PER[i + 1]; if (!nx) return '';
  if (nx.free) return 'Dal ' + d1(nx.start) + ': parcheggio libero per tutti';
  const a = mine(n, nx);
  const here = mine(n, PER[i]);
  if (a.length) return (here.length ? 'Dal ' : 'Rientri il ') + d1(nx.start) + (here.length ? (nums(a) === nums(here) ? ' resti ' : ' vai ') : ' ') + posto(a);
  for (let j = i + 2; j < PER.length; j++) { const b = mine(n, PER[j]); if (b.length) return (here.length ? 'Dal ' + d1(nx.start) + ' sei fuori, rientri il ' : 'Rientri il ') + d1(PER[j].start) + ' ' + posto(b); }
  return '';
};
const freeze = () => JSON.stringify({ G: GR, S: SG });
const ORIG = freeze();
const thaw = (t) => { const x = JSON.parse(t); Object.assign(GR, x.G); Object.assign(SG, x.S); refresh(); };
const refresh = () => { ALL.length = 0; ALL.push(...GR.A, ...GR.B, ...Object.values(SG).flat()); NAMES.length = 0; NAMES.push(...[...new Set(ALL.map((r) => r[0]))].sort((a, b) => a.localeCompare(b, 'it'))); paint(); };
const scala = (n) => (nice(n).match(/\s*(\[\p{L}\])$/u) || ['', ''])[1];
const TINT = {};
/* un colore per scala, con la stessa iniziale: Arancione, Blu, Ciclamino, Dorato. [scritte su bianco, casella, numero nella casella, casella di chi e' fuori turno] */
const COLORI = { A: ['#C24100', '#D9480F', '#FFFFFF', '#FDE9DF'], B: ['#1550B8', '#1550B8', '#FFFFFF', '#E3ECF9'], C: ['#B81E76', '#C2257F', '#FFFFFF', '#FBE4F0'], D: ['#866000', '#E5AE00', '#14233B', '#FFF3C9'] }, SENZA = ['#5A697E', '#5A697E', '#FFFFFF', '#E8EEF5'];
const tinte = (n) => COLORI[scala(n).slice(1, 2).toUpperCase()] || SENZA;
/* lettera e colori della scala */
const segno = (n) => ({ z: n ? scala(n).slice(1, 2) : '', b: n ? tinte(n)[1] : SENZA[1], f: n ? tinte(n)[2] : '#FFFFFF' });
const paint = () => { Object.keys(TINT).forEach((k) => { delete TINT[k]; }); ALL.forEach((q) => { TINT[q[0]] = tinte(q[0])[0]; }); };
paint();
const quotas = (n) => [...['A', 'B'].map((g) => ({ rows: GR[g], kind: 'Turno', g })), ...Object.keys(SG).map((g) => ({ rows: SG[g], kind: 'Turnetto', g }))].filter((x) => x.rows.some((r) => r[0] === n)).map((x) => ({ ...x, spot: x.rows.find((r) => r[0] === n)[1] }));
const short = (n) => nice(n);
const senza = (n) => nice(n).replace(/\s*\[\p{L}\]$/u, '');
const cogn = (n) => senza(n).split(' - ')[0];
/* nome breve: il primo cognome, con la scala o per intero solo se serve a distinguerlo */
const brief = (n) => { const c = cogn(n), pari = NAMES.filter((x) => cogn(x) === c); if (pari.length < 2) return c; return pari.filter((x) => scala(x) === scala(n)).length < 2 && scala(n) ? c + ' ' + scala(n) : nice(n); };
/* nome su due righe; con piena = true la scala c'e' sempre */
const righe = (n, piena) => { const b = senza(n), z = scala(n), k = b.indexOf(' - '); let a = b, c = ''; if (k > 0) { a = b.slice(0, k) + ' -'; c = b.slice(k + 3); } else if (b.length > 10 && b.includes(' ')) { const q = b.lastIndexOf(' '); a = b.slice(0, q); c = b.slice(q + 1); } return [a, c ? (piena && z ? c + ' ' + z : c) : z]; };
/* nelle stampe: un blocco per scala, dentro in ordine alfabetico; chi non ha scala va in fondo */
const perScala = (a, nome) => { const m = {}; a.forEach((x) => { const z = scala(nome(x)).slice(1, 2).toUpperCase(); (m[z] = m[z] || []).push(x); }); return Object.keys(m).sort((x, y) => (!x) - (!y) || x.localeCompare(y, 'it')).map((z) => ({ z, l: m[z].sort((x, y) => senza(nome(x)).localeCompare(senza(nome(y)), 'it')) })); };
/* omonimi in scale diverse: sulla mappa stampata si scrive anche la scala */
const omonimo = (n) => scala(n) && NAMES.some((x) => x !== n && senza(x) === senza(n));
const TABS = [['map', 'Mappa', 'M9 4L3 6.500V20l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20'], ['people', 'Condomini', 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.200 2.700 3.500 5.500'], ['spots', 'Posti', 'M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01'], ['fav', 'Preferiti', 'M12 3l2.800 5.800 6.200.9-4.500 4.400 1.100 6.300L12 17.400l-5.600 3 1.100-6.300L3 9.700l6.200-.9z'], ['pdf', 'PDF', 'M6 3h8l5 5v13H6zM14 3v5h5M12.500 11.500v6M9.500 15l3 3 3-3']];
const span = (i, kind) => { let a = i, b = i; if (kind !== 'Turnetto' && !PER[i].free) { while (a > 0 && !PER[a - 1].free && PER[a - 1].m === PER[i].m) a--; while (b < PER.length - 1 && !PER[b + 1].free && PER[b + 1].m === PER[i].m) b++; } return { start: PER[a].start, end: PER[b].end, first: a === i }; };
const dy = (d) => d1(d) + ' ' + d.getFullYear();
const rg = (p) => (p.start.getFullYear() === p.end.getFullYear() ? d1(p.start) : dy(p.start)) + ' – ' + dy(p.end);
const till = (a, i) => (a.length > 1 && a.some((x) => x.k !== a[0].k) ? kinds(a) : a[0].k + ' fino al ' + dy(span(i, a[0].k).end));
const LONG = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const dl = (d) => (d.getDate() === 1 ? '1°' : d.getDate()) + ' ' + LONG[d.getMonth()];
const longRange = (p) => dl(p.start) + (p.start.getFullYear() !== p.end.getFullYear() ? ' ' + p.start.getFullYear() : '') + ' – ' + dl(p.end) + ' ' + p.end.getFullYear();
const DY = (a, b) => { const y = a.getFullYear() !== b.getFullYear(); return D3(a) + (y ? ' ' + a.getFullYear() : '') + ' – ' + D3(b) + ' ' + b.getFullYear(); };
const D3 = (d) => (d.getDate() === 1 ? '1°' : d.getDate()) + ' ' + MON[d.getMonth()].toUpperCase();
const fit = (n) => (n.length > 27 ? 20 : 23);
const YEARSET = (i) => { let a = i; const o = []; while (a > 0 && !(PER[a].start.getMonth() === 11)) a--; for (let k = a; o.length < 8 && k < PER.length; k++) if (!PER[k].free) o.push(k); return o; };
/* ---- foglio A3: a sinistra Turno e Turnetto divisi per scala, a destra la mappa con i nomi ---- */
const LT = {"A":60,"B":60,"C":65,"D":65,"E":54,"F":52,"G":66,"H":67,"I":28,"J":28,"K":63,"L":49,"M":80,"N":67,"O":66,"P":57,"Q":66,"R":62,"S":57,"T":55,"U":66,"V":62,"W":89,"X":59,"Y":58,"Z":56,"À":60,"È":54,"É":54,"Ì":28,"Ò":66,"Ù":66,"0":60,"1":50,"2":56,"3":57,"4":59,"5":56,"6":60,"7":56,"8":60,"9":60," ":20,".":28,"-":48,"_":55,"'":22};
const LC = {"A":43,"B":42,"C":45,"D":45,"E":38,"F":37,"G":45,"H":46,"I":20,"J":20,"K":43,"L":34,"M":55,"N":46,"O":45,"P":40,"Q":45,"R":43,"S":39,"T":38,"U":45,"V":43,"W":61,"X":42,"Y":42,"Z":38,"À":43,"È":38,"É":38,"Ì":20,"Ò":45,"Ù":45,"0":42,"1":35,"2":38,"3":39,"4":42,"5":39,"6":41,"7":38,"8":42,"9":41," ":13,".":22,"-":33,"_":36,"'":17};
/* corpo in mm perche' il testo stia nella larghezza data */
const corpo = (t, tab, largo, max) => Math.min(max, Math.floor(largo / ([...t].reduce((a, c) => a + (tab[c] || 70), 0) / 100) * 100) / 100);
const PX = {"1":[214.31,51.84],"2":[219.62,66.6],"3":[224.94,81.36],"4":[230.25,96.12],"5":[235.57,110.89],"8":[248.14,153.64],"9":[248.14,168.4],"10":[248.14,212.69],"11":[248.14,271.73],"12":[277.66,271.73],"13":[255.26,253.41],"14":[284.79,253.41],"15":[314.31,219.3],"16":[314.31,204.54],"17":[314.31,180.62],"18":[314.31,165.86],"19":[311.28,131.75],"20":[305.97,116.99],"21":[295.89,89.0],"22":[290.58,74.24],"23":[285.26,59.48],"24":[279.95,44.72],"25":[321.69,44.72],"26":[327.0,59.48],"27":[332.32,74.24],"28":[337.63,89.0],"29":[342.94,103.76],"30":[348.26,118.52],"31":[353.57,133.28],"32":[356.05,150.59],"33":[356.05,165.35],"34":[356.05,180.11],"35":[356.05,202.51],"36":[356.05,217.27],"37":[356.05,232.03]};
/* un colore per foglio, a giro: bianco, grigio, nero */
const TEMI = [['#FFFFFF', '#000000'], ['#707070', '#FFFFFF'], ['#000000', '#FFFFFF']];
const suMappa = (n) => { const b = senza(n).toUpperCase().replace(/_/g, ' '); if (omonimo(n)) return [b, 'SCALA ' + scala(n).slice(1, 2).toUpperCase()]; if (b.includes(' - ')) { const k = b.indexOf(' - '); return [b.slice(0, k), b.slice(k + 3)]; } if (b.length < 12 || !b.includes(' ')) return [b]; const m = b.match(/^(.*?)\s+(\S+(?:\s+\S{1,4}\.)?)$/); return m ? [m[1], m[2]] : [b]; };
const foglio = (i) => {
  const p = PER[i], T = span(i, 'Turno'), set = YEARSET(i), [bg, fg] = TEMI[set.indexOf(i) % 3], chiaro = bg === '#FFFFFF';
  const y2 = (x) => (x.start.getFullYear() !== x.end.getFullYear() ? ' ' + x.start.getFullYear() : ''), da = (x) => 'dal ' + dl(x.start) + y2(x), al = (x) => ([8, 11].includes(x.end.getDate()) ? 'all’' : 'al ') + dl(x.end) + ' ' + x.end.getFullYear();
  const gT = perScala(GR[p.m], (r) => r[0]), gS = perScala(SG[p.s], (r) => r[0]), conta = (g) => g.reduce((n, x) => n + x.l.length, 0), alto = (g, h) => conta(g) * h + g.length * 1 + (g.length - 1) * 2.2;
  const rh = Math.min(7.78, Math.floor((226.8 - gT.length - (gT.length - 1) * 2.2) / conta(gT) * 100) / 100), blocchi = (g) => g.map((x, i) => ({ z: x.z, bg: x.z ? '#E2E2E2' : '#FFFFFF', zf: x.l.length < 2 ? 6 : 8.5, m: i ? 2.2 : -.5, h: x.l.length * rh + 1, p: x.l.map((r, j) => { const n = senza(r[0]).toUpperCase(); return { n, s: r[1], bt: (j ? '.3mm' : '0') + ' solid #000000', fs: corpo(n, LT, 62, 5.4) }; }) }));
  const y0 = 34 + 26.5, fine = y0 + alto(gT, rh), y = y0 + alto(gS, rh) + 2.2, h = (fine - y - 2.2) / 2, o = occ(p), tu = new Set(SG[p.s].map((r) => r[1]));
  return { bg, fg, rh, big: (dl(p.start) + y2(p) + ' – ' + dl(p.end) + ' ' + p.end.getFullYear()).toUpperCase(),
    tab: [{ x: 10, t: 'TURNO', q: da(T) + ' ' + al(T), g: blocchi(gT) }, { x: 106, t: 'TURNETTO', q: da(p) + ' ' + al(p), g: blocchi(gS) }],
    box: [{ y, h, t: 'TURNO', a: da(T).toUpperCase(), b: al(T).toUpperCase(), bg: '#FFFFFF', fg: '#000000', bd: .5, n: T.first ? 'cambia con questo foglio' : 'uguale al foglio precedente' }, { y: y + h + 2.2, h, t: 'TURNETTO', a: da(p).toUpperCase(), b: al(p).toUpperCase(), bg, fg, bd: chiaro ? 1.3 : .5, n: 'cambia con questo foglio' }],
    posti: Object.keys(PX).map(Number).filter((s) => o[s]).sort((a, b) => tu.has(a) - tu.has(b)).map((s) => { const r = suMappa(o[s].n), t = tu.has(s); return { s, x: PX[s][0], y: PX[s][1], r, fs: Math.min(...r.map((q) => corpo(q, LC, 18.4, 5))), bg: t ? bg : '#FFFFFF', fg: t ? fg : '#000000', bd: t ? (chiaro ? '1.1mm solid #000000' : '.45mm solid ' + (bg === '#000000' ? '#FFFFFF' : '#000000')) : '.45mm solid #000000' }; }) };
};
/* ---- tabelloni di tutto l'anno per la portineria ---- */
const cella = (n) => { const b = senza(n); if (b.includes(' - ') || b.length < 15) return b.includes(' - ') ? righe(b) : [b, '']; const m = b.match(/^(.*?)\s+(\S+(?:\s+\S{1,4}\.)?)$/); return m ? [m[1], m[2]] : [b, '']; };
const board = (set) => ({ cols: set.map((k) => ({ a: D3(PER[k].start) + ' ' + PER[k].start.getFullYear(), z: D3(PER[k].end) + ' ' + PER[k].end.getFullYear() })), rowH: Math.min(8, Math.floor(34800 / NAMES.length) / 100),
  people: perScala(NAMES, (n) => n).map((g, GI) => ({ z: g.z, w: !!g.z, bg: g.z ? '#000000' : '#FFFFFF', bt: GI ? '1mm solid #FFFFFF' : '0 solid #FFFFFF', p: g.l.map((n, i) => ({ n: senza(n), fs: senza(n).length > 23 ? 4.7 : 5.6, bt: i ? '.25mm solid #000000' : '0 solid #000000', bg: i % 2 ? '#ECECEC' : '#FFFFFF', c: set.map((k) => ({ t: nums(mine(n, PER[k])) })) })) })),
  spots: GEO.map((g) => g[0]).sort((x, y) => x - y).map((s, i) => ({ s, bg: i % 2 ? '#ECECEC' : '#FFFFFF', c: set.map((k) => { const n = occ(PER[k])[s].n, z = omonimo(n), t = z ? [senza(n), 'scala ' + scala(n).slice(1, 2)] : cella(n); return { a: t[0], b: t[1], fs: Math.max(t[0].length, t[1].length) > 12 ? 4.1 : 4.7 }; }) })) });
const outAll = (p) => (p.free ? 'nessuno' : NAMES.filter((n) => !mine(n, p).length).map(brief).join(', '));
const K = 'parcheggi-chimirri-';
const rd = (k, d) => { try { const x = JSON.parse(localStorage.getItem(K + k)); return x === null ? d : x; } catch (e) { return d; } };
const wr = (k, x) => { try { localStorage.setItem(K + k, JSON.stringify(x)); } catch (e) {} };
const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { vw: 390, vh: 680, view: 'map', tab: 'map', i: CUR, day: null, me: rd('nome', null), fav: false, stars: rd('preferiti', []).slice(0, 8), q: '', ok: false, pw: '', pwErr: false, eye: false, pdf: null, zoom: 0, edit: null, hi: null, pick: null, sheet: null, toast: '', year: TODAY.getFullYear() + 1 };
    this.lock = () => { if (document.hidden && (this.state.ok || this.state.pw)) this.setState({ ok: false, pw: '', eye: false, pwErr: false, edit: null }); };
    this.box = null; this.scroller = (el) => { this.box = el; };
    this.pvBox = (el) => { if (this.rp) { this.rp.disconnect(); this.rp = null; } this.pv = el; if (!el) return; const m = () => { const w = el.clientWidth; if (w && Math.abs(w - (this.state.pvw || 0)) > 1) this.setState({ pvw: w }); }; if (window.ResizeObserver) { this.rp = new ResizeObserver(m); this.rp.observe(el); } setTimeout(m, 0); };
    this.mapBox = (el) => { if (this.ro) { this.ro.disconnect(); this.ro = null; } if (!el) return; const m = () => { const w = el.clientWidth, h = el.clientHeight; if (w && h && (w !== this.state.vw || h !== this.state.vh)) this.setState({ vw: w, vh: h }); }; if (window.ResizeObserver) { this.ro = new ResizeObserver(m); this.ro.observe(el); } setTimeout(m, 0); };
  }
  componentDidMount() { document.addEventListener('visibilitychange', this.lock); }
  componentWillUnmount() { document.removeEventListener('visibilitychange', this.lock); clearTimeout(this.tm); if (this.ro) this.ro.disconnect(); }
  go(p) { this.setState({ sheet: null, ...p }); if (this.box) this.box.scrollTop = 0; }
  say(t) { clearTimeout(this.tm); this.setState({ toast: t }); this.tm = setTimeout(() => this.setState({ toast: '' }), 3200); }
  pick(n) { this.setState({ pick: this.state.pick === n ? null : n, hi: null }); }
  saveQuota() {
    const e = this.state.edit, old = e.id, scritto = e.name.trim().replace(/\s+/g, ' ').toUpperCase(), name = scritto && !scala(scritto) && scala(old) ? scritto + ' ' + scala(old) : scritto;
    if (!name) { this.setState({ edit: { ...e, err: 'Scrivi un nome.' } }); return; }
    if (name.length > 32) { this.setState({ edit: { ...e, err: 'Nome troppo lungo: massimo 32 caratteri.' } }); return; }
    if (this.state.busy) return; const prima = freeze();
    if (name !== old && NAMES.includes(name)) { this.setState({ edit: { ...e, err: 'Questo nome c’è già. Aggiungi qualcosa per distinguerlo, per esempio “int. 5”.' } }); return; }
    quotas(old).forEach((x) => { const to = e.spots[x.kind + x.g]; if (to && to !== x.spot) { const mineR = x.rows.find((r) => r[0] === old), other = x.rows.find((r) => r[1] === to); if (other) other[1] = x.spot; mineR[1] = to; } });
    [GR.A, GR.B, ...Object.values(SG)].forEach((rs) => rs.forEach((r) => { if (r[0] === old) r[0] = name; }));
    refresh();
    if (freeze() === prima) { this.go({ edit: null, q: '' }); return; }
    const sw = (n) => (n === old ? name : n), stars = this.state.stars.map(sw), me = this.state.me ? sw(this.state.me) : null;
    this.registra(prima, () => { wr('preferiti', stars); wr('nome', me); this.go({ edit: null, stars, me, q: '' }); this.say('Salvato: ' + nice(name) + ', in tutti i turni.'); }, (t) => this.setState({ edit: { ...e, err: t } }));
  }
  flip(k, key, n) { if (!this.state[k].includes(n) && this.state[k].length >= 8) { this.say('Massimo 8 preferiti. Togline uno per aggiungere questo.'); return; } const a = this.state[k], b = a.includes(n) ? a.filter((x) => x !== n) : [...a, n]; wr(key, b); this.setState({ [k]: b }); }
  pdfVals(p) {
    const st = this.state, base = p.free ? st.i + 1 : st.i, on = st.tab === 'pdf' || !!st.pdf;
    if (!on) return { pvOn: false, tiles: [], boards: [], pvF: [], pvN: [], pvS: [], pvM: [] };
    const set = YEARSET(base), a = PER[set[0]].start, z = PER[set[set.length - 1]].end, d = st.pdf, Z = [1, 1.5, 2.2, 3.2, 4.5], q = Z[st.zoom], w = (st.pvw || st.vw) - 16;
    const jump = (k) => () => { const n = base + 9 * k; if (n >= 0 && n + 8 < PER.length) this.setState({ i: n, day: null }); else this.say('Anno troppo lontano.'); }, open = (pdf) => () => this.setState({ pdf, zoom: 0 }), S3 = Math.min(w / 1587.4, .75) * q, n = d ? d.p.length : 0, S4 = Math.min(w / 1122.5, .95) * q, S5 = Math.min(w / 793.7, .95) * q, T = { n: 'Dove parcheggio?', s: 'Di chi è questo posto?', m: 'Mappa dei posti' }, B = d && d.k === 'anno' ? [board(set)] : [], has = (k) => (d && d.k === 'anno' && d.p.includes(k) ? B : []);
    return { yrTitle: 'Turni del ' + z.getFullYear(), yrSub: 'dal ' + dy(a) + ' al ' + dy(z), yrPrev: jump(-1), yrNext: jump(1),
      tiles: set.map((k, i) => ({ a: D3(PER[k].start), z: D3(PER[k].end), aria: 'Apri il foglio ' + rg(PER[k]), bg: TEMI[i % 3][0], fg: TEMI[i % 3][1], bd: k === base ? '#17407A' : '#9AA7B6', open: open({ k: 'a3', p: [k] }) })),
      boards: ['n', 's', 'm'].map((k) => ({ t: T[k], pat: k === 'm' ? 'linear-gradient(110deg, #FFFFFF 38%, #C3CCD7 38% 62%, #FFFFFF 62%)' : 'repeating-linear-gradient(90deg, transparent 0 13px, #C3CCD7 13px 14px), repeating-linear-gradient(180deg, #FFFFFF 0 6px, #C3CCD7 6px 7px)', open: open({ k: 'anno', p: [k] }) })),
      openAnno: open({ k: 'anno', p: ['n', 's', 'm'] }), openA3: open({ k: 'a3', p: set }), calY: z.getFullYear(), openCal: open({ k: 'cal', p: [], y: z.getFullYear() }), pvC: d && d.k === 'cal' ? calendario(d.y, PER, occ) : [], cS: S5, cW: Math.round(793.7 * S5), cH: Math.round(1122.5 * S5), pvOn: !!d, pvClose: () => this.setState({ pdf: null }), pvIn: () => this.zoomTo(st.zoom + 1), pvOut: () => this.zoomTo(st.zoom - 1),
      pvTitle: !d ? '' : d.k === 'cal' ? 'Calendario ' + d.y : d.k === 'anno' ? 'Portineria, A3' : 'Foglio A3', pvSub: !d ? '' : d.k === 'cal' ? 'Copertina e 12 mesi, A4' : d.k === 'anno' ? (n > 1 ? n + ' tabelloni del ' : T[d.p[0]] + ' ') + z.getFullYear() : n > 1 ? n + ' fogli, turni del ' + z.getFullYear() : rg(PER[d.p[0]]), pvF: d && d.k === 'a3' ? d.p.map(foglio) : [], pvN: has('n'), pvS: has('s'), pvM: has('m'), aS: S4, aW: Math.round(1122.5 * S4), aH: Math.round(1587.4 * S4),
      a3S: S3, a3W: Math.round(1587.4 * S3), a3H: Math.round(1122.5 * S3) };
  }
  zoomTo(z) { const o = this.state.zoom, n = Math.max(0, Math.min(4, z)); if (n === o) return; const e = this.pv, Z = [1, 1.5, 2.2, 3.2, 4.5], f = Z[n] / Z[o]; const cx = e ? (e.scrollLeft + e.clientWidth / 2) * f : 0, y = e ? e.scrollTop * f : 0; this.setState({ zoom: n }); setTimeout(() => { if (e) { e.scrollLeft = cx - e.clientWidth / 2; e.scrollTop = y; } }, 30); }
  renderVals() {
    const st = this.state, me = st.me, p = PER[st.i], o = occ(p), now = st.i === CUR;
    const left = Math.round((PER[CUR].end - TODAY) / 864e5) + 1;
    const both = st.vw >= 680 && st.vw > st.vh * 1.15, grid = st.view === 'grid' && !both;
    const picW = both ? Math.round(Math.min(st.vw - 370, 680 * st.vh / 718)) : st.vw;
    const gw = both ? st.vw - picW : st.vw, cw = (gw - 32) / 5, ch = (st.vh - 30) / 7, alta = ch >= 62;
    const spots = GEO.map(([n, x, y, a, w, h]) => {
      const c = o[n], m = c && c.n === me, k = (c && c.n === st.hi) || n === st.pick;
      const fv = st.fav && c && st.stars.includes(c.n), tone = k ? '#FFFFFF' : m ? '#17407A' : fv ? '#FFC800' : null;
      const rest = [...new Set(ALL.filter((r) => r[1] === n && !(c && r[0] === c.n)).map((r) => short(r[0])))];
      return { n, x, y, a, back: -a, w: w || 30, h: h || 35, c, tone,
        px: x + 75, py: y + 10, label: tone ? n : '', fs: 30, bg: tone || 'transparent', z: k ? 4 : m || fv ? 3 : 1, fv, glow: k ? '0 0 0 4px #17407A' : m ? '0 0 0 3px #FFFFFF' : fv ? '0 0 0 2px #14233B' : 'none', numFg: k ? (c ? TINT[c.n] : '#14233B') : fv && !m ? '#14233B' : '#FFFFFF',
        tint: c ? TINT[c.n] : '#5A697E',   ...segno(c && c.n), cb: m && c ? tinte(c.n)[1] : '#FFFFFF', cf: m && c ? tinte(c.n)[2] : '#14233B', tap: () => this.pick(n),
        cell: () => (this.wide ? this.pick(n) : this.setState({ sheet: { spot: n } })), cellBd: (st.vw < 350 ? '2px' : '4px') + ' solid ' + (k ? '#14233B' : c ? tinte(c.n)[1] : SENZA[1]), cellIn: 'none', l1: !c ? 'Libero' : alta ? righe(c.n)[0] : senza(brief(c.n)), l2: c && alta ? righe(c.n)[1].replace(/^\[\p{L}\]$/u, '') : '',
        who: c ? nice(c.n) + (m ? ' (tu)' : '') : p.free ? 'Libero per tutti' : 'Non assegnato', kind: c ? c.k : '', others: rest.length ? 'Altri turni: ' + rest.join(', ') : 'Sempre suo',
        aria: 'Posto ' + n + ', ' + (c ? nice(c.n) + ', ' + c.k : 'libero'), open: () => this.setState({ sheet: { spot: n } }) };
    });
    this.wide = st.vw >= 680 && st.vw > st.vh * 1.15;
    const q = st.q.trim().toLowerCase();
    const pl = st.tab === 'fav' ? NAMES.filter((n) => st.stars.includes(n)) : NAMES.filter((n) => !q || (/^\d+$/.test(q) ? ALL.some((r) => r[0] === n && r[1] === +q) : n.toLowerCase().includes(q)));
    const mineA = me ? mine(me, p) : [];
    const setI = (i) => this.setState({ i: Math.max(0, Math.min(PER.length - 1, i)), day: null });
    const ms = Math.min(picW / 400, st.vh / 718);
    const ed = st.edit, fav = st.fav, inside = spots.filter((s) => s.fv), outN = p.free ? [] : st.stars.filter((n) => !mine(n, p).length);
    const v = {
      openManage: () => this.go({ tab: 'manage', edit: null, q: '' }), isManage: st.tab === 'manage', mgGate: st.tab === 'manage' && !st.ok, mgList: st.tab === 'manage' && st.ok && !ed, mgForm: st.tab === 'manage' && st.ok && !!ed,
      pw: st.pw, pwErr: st.pwErr, pwType: st.eye ? 'text' : 'password', eyeLabel: st.eye ? 'Nascondi' : 'Mostra', eyePw: () => this.setState({ eye: !st.eye }), onPw: (e) => this.setState({ pw: e.target.value, pwErr: false }), goPw: () => this.enter(), keyPw: (e) => { if (e.key === 'Enter') this.enter(); }, mgChanged: freeze() !== base,
      mgTitle: ed ? nice(ed.id) : 'Cambia nomi e posti', mgBackLabel: ed ? 'Elenco' : 'Condomini', mgBack: () => (ed ? this.go({ edit: null }) : this.go({ tab: 'people', q: '' })),
      mgReset: () => { if (!st.sicuro) { this.setState({ sicuro: true }); setTimeout(() => this.setState({ sicuro: false }), 4000); return; } const prima = freeze(); thaw(base); this.registra(prima, () => { this.go({ sicuro: false, q: '', me: NAMES.includes(st.me) ? st.me : null, stars: st.stars.filter((n) => NAMES.includes(n)) }); this.say('Nomi originali ripristinati.'); }, (t) => this.say(t)); },
      mgPeople: st.tab === 'manage' ? pl.map((n) => ({ name: nice(n), sub: quotas(n).map((x) => x.kind + ' ' + x.spot).join(', '), go: () => this.go({ edit: { id: n, name: nice(n), spots: {}, err: '' } }) })) : [],
      mgName: ed ? ed.name : '', mgErr: ed ? ed.err : '', mgOnName: (e) => this.setState({ edit: { ...this.state.edit, name: e.target.value, err: '' } }), mgSave: () => this.saveQuota(),
      mgRows: ed ? quotas(ed.id).map((x, i, all) => { const key = x.kind + x.g, two = all.filter((y) => y.kind === x.kind).length > 1; return { label: 'Posto nel ' + x.kind.toLowerCase() + (two ? ', gruppo ' + x.g[0] : ''), value: String(ed.spots[key] || x.spot), opts: [...x.rows].sort((a, b) => a[1] - b[1]).map((r) => ({ v: String(r[1]), t: r[1] + (r[0] === ed.id ? ' (il suo)' : ', ora di ' + nice(r[0])) })), set: (e) => this.setState({ edit: { ...this.state.edit, spots: { ...this.state.edit.spots, [key]: +e.target.value } } }) }; }) : [],
      mgNote: ed ? (quotas(ed.id).some((x) => ed.spots[x.kind + x.g] && ed.spots[x.kind + x.g] !== x.spot) ? 'Salvando, i due condomini si scambiano il posto.' : 'Il nuovo nome prende tutti i posti e i turni di quello vecchio.') : '',
      ...this.pdfVals(p),
      favOn: fav, favFill: st.stars.length ? '#FFC800' : 'none', favLine: st.stars.length ? '#A87B00' : '#46556B',
      favToggle: () => { const f = !(fav && st.tab === 'map'); this.go({ tab: 'map', fav: f, pick: null, hi: null, ...(f ? { view: 'map' } : {}) }); },
      tags: inside.map((s) => { const west = s.n <= 10, side = west || s.n >= 25 || s.n === 12 || s.n === 14 ? 1 : -1; return { t: brief(s.c.n), tap: s.tap, x: s.px + side * (s.w / 2 + 3), y: s.py, tx: side > 0 ? '0%' : '-100%' }; }),
      favPanel: fav && !st.pick, favTitle: !st.stars.length ? 'Nessun preferito' : p.free ? 'Parcheggio libero' : outN.length ? 'Fuori turno: ' + outN.length : 'Tutti dentro',
      favOut: st.stars.length ? outN.map((n) => ({ t: brief(n), open: () => this.setState({ sheet: { name: n } }) })) : [{ t: 'Aggiungili', open: () => this.go({ tab: 'people', q: '' }) }],
      tagFs: Math.round(Math.max(16, 13.5 / ms)), favCount: st.stars.length + ' di 8',
      narrow: !both, dateOn: st.tab !== 'pdf', dateRow: both ? '1' : '2', dateCol: both ? '1' : '1 / -1', rootH: this.props.h || '100vh', picW, gridPad: both ? '6px' : '0 6px 4px',
      scroller: this.scroller, mapBox: this.mapBox, pvBox: this.pvBox, ms, mx: Math.round(picW / 2 - (202 + 75) * ms - Math.max(0, Math.min(90, (picW - 400 * ms) / 2 - 4))), my: Math.round(st.vh / 2 - (383 + 10) * ms), notMap: st.tab !== 'map', hint: !st.pick && !fav, showGrid: st.tab === 'map' && (grid || both), showPic: st.tab === 'map' && !grid, isPic: st.tab === 'map' && !grid, isGrid: st.tab === 'map' && grid,
      picBg: st.tab === 'map' && !grid ? '#17407A' : 'transparent', picFg: st.tab === 'map' && !grid ? '#FFFFFF' : '#46556B', gridBg: st.tab === 'map' && grid ? '#17407A' : 'transparent', gridFg: st.tab === 'map' && grid ? '#FFFFFF' : '#46556B',
      setPic: () => { this.go({ tab: 'map', view: 'map' }); }, setGrid: () => { this.go({ tab: 'map', view: 'grid', pick: null }); },
      chipS: st.vw < 350 ? 13 : 17, chipF: st.vw < 350 ? 12 : 15, cellNum: Math.round(alta ? Math.max(18, Math.min(46, ch * .4, cw * .5)) : Math.max(18, Math.min(50, ch * .48, cw * .56))), cellName: Math.round((alta ? Math.max(11.5, Math.min(21, cw * .183, ch * .2)) : Math.max(11.5, Math.min(23, cw * .165, ch * .32))) * 10) / 10, spots, toast: st.toast, sheet: !!st.sheet, close: () => this.setState({ sheet: null }),
      notNow: !now, goToday: () => setI(CUR), prev: () => setI(st.i - 1), next: () => setI(st.i + 1),
      range: rg(p), rangeNote: now ? (left === 1 ? 'In corso, cambia domani' : 'In corso, altri ' + left + ' giorni') : p.free ? 'Parcheggio libero' : st.i === CUR + 1 ? 'Prossimo turno' : st.i < CUR ? 'Turno passato' : 'Turno futuro',
      date: st.day || iso(now ? TODAY : p.start),
      openDate: (e) => { try { e.target.showPicker(); } catch (x) {} },
      onDate: (e) => { const t = e.target.value; if (!t) return; const [y, m, d] = t.split('-').map(Number), D = new Date(y, m - 1, d), i = PER.findIndex((x) => D >= x.start && D <= x.end); if (i < 0) this.say('Data troppo lontana.'); else this.setState({ i, day: t }); },
      pill: !me ? 'Nome' : p.free ? 'Libero' : mineA.length ? mineA.map((x) => x.s).join('+') : 'Fuori', pillLabel: me ? nice(me) + ', i tuoi turni' : 'Scegli il tuo nome', pillFg: '#14233B', noteFg: now ? '#1D6B41' : '#A34700',
      pillGo: () => (me ? this.setState({ sheet: { name: me } }) : this.go({ tab: 'people', q: '' })),
      noMe: !me,
      isMap: st.tab === 'map', isPeople: st.tab === 'people', isSpots: st.tab === 'spots', isFav: st.tab === 'fav', isPdf: st.tab === 'pdf', isRows: st.tab === 'people' || st.tab === 'fav',
      tabs: TABS.map(([id, t, d]) => ({ t, d, cur: st.tab === id ? 'page' : 'false', bg: st.tab === id ? '#E8EEF5' : 'transparent', fg: st.tab === id ? '#17407A' : '#46556B', go: () => this.go({ tab: id, hi: null, pick: null }) })),
      tabPeople: () => this.go({ tab: 'people' }), q: st.q, onQ: (e) => this.setState({ q: e.target.value }), noPeople: st.tab === 'people' && !pl.length, noFav: !st.stars.length,
      people: pl.map((n) => { const a = mine(n, p), s = st.stars.includes(n);
        return { name: senza(n), tu: n === me ? ' (tu)' : '', ...segno(n), num: p.free ? 'Libero' : a.length ? a.map((x) => x.s).join('+') : 'Fuori', size: p.free ? '17px' : a.length !== 1 ? '19px' : '29px', fg: a.length ? '#14233B' : '#5A697E',
          sub: (p.free ? 'Parcheggio libero' : a.length ? kinds(a) : nextLine(n, st.i)),
          starFill: s ? '#FFC800' : 'none', starStroke: s ? '#A87B00' : '#7E8DA1', starLabel: (s ? 'Togli dai preferiti ' : 'Aggiungi ai preferiti ') + nice(n), star: () => this.flip('stars', 'preferiti', n), open: () => this.setState({ sheet: { name: n } }) }; }),
      year: String(st.year), years: [0, 1, 2, 3].map((k) => ({ v: String(TODAY.getFullYear() + k) })), onYear: (e) => this.setState({ year: e.target.value }), demo: () => this.say('Nella mockup il PDF non parte. Nell’app vera sì.')
    };
    const cd = st.tab === 'map' && !grid && st.pick && !st.sheet ? spots.find((s) => s.n === st.pick) : null;
    v.card = !!cd;
    if (cd) { v.cdNum = cd.n; v.cdTint = cd.tint; v.cdName = cd.who; v.cdSub = cd.c ? cd.c.k + ' fino al ' + dy(span(st.i, cd.c.k).end) : p.free ? 'Luglio e agosto' : ''; v.cdHas = !!cd.c; v.cdMore = cd.open; v.cdClose = () => this.setState({ pick: null }); }
    if (st.sheet) {
      const s = st.sheet.spot, name = s ? (o[s] && o[s].n) : st.sheet.name, a = name ? mine(name, p) : [];
      const num = s || (p.free ? 'Libero' : a.length ? a.map((x) => x.s).join('+') : 'Fuori');
      v.shNum = num; v.shTint = name && (s || a.length) ? TINT[name] : '#46556B'; v.shSize = String(num).length > 2 ? '40px' : '72px'; v.shTitle = name ? nice(name) : p.free ? 'Libero per tutti' : 'Non assegnato';
      v.shSub = s ? (o[s] ? o[s].k + ' fino al ' + dy(span(st.i, o[s].k).end) : '') : p.free ? 'Parcheggio libero' : a.length ? till(a, st.i) : 'Fuori dal cortile';
      if (s) { const r = [...new Set(ALL.filter((x) => x[1] === s && x[0] !== name).map((x) => nice(x[0])))]; v.shLabel = 'Negli altri turni è di'; v.shText = r.length ? r.join('\n') : 'Nessun altro'; }
      else { v.shLabel = 'Prossimi turni'; v.shText = PER.slice(st.i + 1, st.i + 5).map((t) => { const b = mine(name, t); return rg(t) + ': ' + (t.free ? 'libero per tutti' : b.length ? (b.length > 1 ? 'posti ' : 'posto ') + nums(b) : 'fuori'); }).join('\n'); }
      v.shHasName = !!name;
      v.shSecondLabel = s ? 'I suoi turni' : 'Vedi sulla mappa';
      v.shSecond = s ? () => this.setState({ sheet: { name } }) : () => { const g = mine(name, p); this.go({ tab: 'map', view: 'map', hi: name, pick: g.length ? g[0].s : null }); };
      v.shMeLabel = name === me ? 'Non sono io' : 'Sono io';
      v.shMe = () => { const n = name === me ? null : name; wr('nome', n); this.go({ me: n, tab: 'map', hi: null, pick: null }); };
    }
    return v;
  }
}


/* ---- dati condivisi: data.json, poi (se collegato) Firebase ---- */
let base = ORIG;
const valido = (t) => { try { const x = JSON.parse(t), ok = (a, n) => Array.isArray(a) && a.length === n && a.every((r) => typeof r[0] === 'string' && r[0] && Number.isInteger(r[1])); const same = (a, b) => JSON.stringify(a.map((r) => r[1]).sort()) === JSON.stringify(b.map((r) => r[1]).sort()); const o = JSON.parse(ORIG); return ok(x.G.A, o.G.A.length) && ok(x.G.B, o.G.B.length) && same(x.G.A, o.G.A) && same(x.G.B, o.G.B) && Object.keys(o.S).every((k) => ok(x.S[k], o.S[k].length) && same(x.S[k], o.S[k])); } catch (e) { return false; } };
/* chi ha cambiato nome resta nei preferiti e in "sono io" */
const seguiNomi = (prima, dopo) => { const a = JSON.parse(prima), b = JSON.parse(dopo), m = {}, all = new Set(); [b.G, b.S].forEach((g) => Object.values(g).forEach((r) => r.forEach((q) => all.add(q[0])))); [['G', a.G], ['S', a.S]].forEach(([z, g]) => Object.keys(g).forEach((k) => g[k].forEach((r, i) => { if (!all.has(r[0]) && !m[r[0]]) m[r[0]] = b[z][k][i][0]; }))); return (n) => (all.has(n) ? n : m[n] || null); };
const ricorda = () => wr('dati', { j: freeze(), b: base });
{ const k = rd('dati', null); if (k && k.j && valido(k.j)) { thaw(k.j); base = k.b || ORIG; } }
let app = null, occupato = false;
const applica = (t) => {
  if (!valido(t)) return;
  const now0 = freeze(); if (t !== now0) { const f = seguiNomi(now0, t); thaw(t); if (app) { const me = app.state.me ? f(app.state.me) : null, stars = [...new Set(app.state.stars.map(f).filter(Boolean))]; wr('nome', me); wr('preferiti', stars); app.setState({ me, stars, sheet: null, pick: null, hi: null }); } }
  ricorda();
};
const aggiorna = async () => {
  if (occupato || (app && app.state.edit)) return;
  let b = null; try { const r = await fetch('data.json', { cache: 'no-cache' }); if (r.ok) { const d = await r.json(), t = JSON.stringify({ G: { A: d.groupA, B: d.groupB }, S: d.smallGroups }); if (valido(t)) b = t; } } catch (e) {}
  if (occupato || (app && app.state.edit)) return;
  if (!Rete.attiva) { const k = rd('dati', null); if (b) { const own = k && k.b === b && valido(k.j) ? k.j : b; base = b; applica(own); } return; }
  try { const r = await Rete.leggi(); if (occupato || (app && app.state.edit)) return; if (b) base = b; if (r) applica(converti(r)); else if (b) applica(b); } catch (e) {}
};

const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const tocco = window.matchMedia && matchMedia('(pointer: coarse)').matches;
const puoInviare = () => { try { return tocco && !!navigator.canShare && navigator.canShare({ files: [new File([''], 'a.pdf', { type: 'application/pdf' })] }); } catch (e) { return false; } };
const INVIA = puoInviare();

class App extends Component {
  constructor(p) {
    super(p); app = this; this.state.quadro = stagione;
    this.cielo = (el) => { this.cv = el; if (el) this.tempo(); else ferma(); };
    if (rd('preferiti', null) === null) { try { const v = JSON.parse(localStorage.getItem('parkingFavorites') || '[]'), s = v.map((n) => NAMES.find((x) => x.toLowerCase() === String(n).trim().toLowerCase())).filter(Boolean).slice(0, 8); if (s.length) { this.state.stars = s; wr('preferiti', s); } } catch (e) {} }
    if (this.state.me && !NAMES.includes(this.state.me)) this.state.me = null;
    this.state.stars = this.state.stars.filter((n) => NAMES.includes(n));
  }
  componentDidMount() {
    super.componentDidMount();
    addEventListener('popstate', () => { if (this.salta) { this.salta = false; return; } this.dentro = false; this.indietro(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') { const s = this.state; if (s.pdf || s.sheet) this.setState(s.pdf ? { pdf: null } : { sheet: null }); } });
    const giorno = iso(new Date()), oggi = () => { const s = this.state; if (iso(new Date()) !== giorno && !s.edit && !s.pdf && !occupato) location.reload(); };
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { oggi(); aggiorna(); if (this.cv) this.tempo(); } else Rete.esci(); });
    setInterval(oggi, 60000); aggiorna();
  }
  async tempo() { const t = await meteo(); if (!this.cv) return; const n = t === 'neve' ? 5 : stagione; if (n !== this.state.quadro) this.setState({ quadro: n }); clearTimeout(this.tc); this.tc = setTimeout(() => anima(this.cv, t), 250); }
  /* chi tocca appena fuori da un posto prende il piu' vicino: utile sugli schermi piccoli */
  vicino(e) { if (e.target.closest('button')) return; const r = [...e.currentTarget.querySelectorAll('button[aria-label^="Posto "]')].map((b) => { const q = b.getBoundingClientRect(); return [Math.hypot(q.left + q.width / 2 - e.clientX, q.top + q.height / 2 - e.clientY), b]; }).sort((a, b) => a[0] - b[0])[0]; if (r && r[0] < 30) r[1].click(); }
  /* tasto Indietro del telefono: chiude quello che è aperto invece di uscire */
  indietro() { const s = this.state; if (s.tre) this.setState({ tre: false }); else if (s.pdf) this.setState({ pdf: null }); else if (s.sheet) this.setState({ sheet: null }); else if (s.edit) this.go({ edit: null }); else if (s.tab === 'manage') this.go({ tab: 'people', q: '' }); else if (s.tab !== 'map') this.go({ tab: 'map' }); }
  componentDidUpdate(_, prev) {
    const s = this.state, on = !!(s.tre || s.pdf || s.sheet || s.edit || s.tab !== 'map');
    if (on && !this.dentro) { this.dentro = true; history.pushState({ p: 1 }, ''); } else if (!on && this.dentro) { this.dentro = false; this.salta = true; history.back(); }
    if (s.pdf && s.pdf !== prev.pdf) { this.file = null; clearTimeout(this.tp); this.tp = setTimeout(() => { this.prepara().catch(() => {}); }, 350); }
    if (!s.pdf && prev.pdf) { this.file = null; }
    if (!!s.tre !== !!prev.tre) this.cortile(!!s.tre);
  }
  /* cortile in 3D: una pagina a parte (3d.html) sopra l'app, si carica solo quando serve; nomi e turni glieli passa l'app */
  cortile(apri) {
    if (this.f3) { this.q3.remove(); this.f3 = this.q3 = null; removeEventListener('message', this.m3); }
    if (!apri) return;
    /* il riquadro resta sotto l'orologio e sopra la barra dell'iPhone: li' sotto i tocchi non arrivano. La X sta nell'app, cosi' chiude sempre */
    const q = this.q3 = document.createElement('div'), f = this.f3 = document.createElement('iframe'), x = document.createElement('button');
    q.style.cssText = 'position:fixed;inset:0;z-index:50;background:#FFFFFF;box-sizing:border-box;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
    f.title = 'Cortile in 3D'; f.src = '3d.html'; f.style.cssText = 'width:100%;height:100%;border:0;display:block;background:#CFE3F2';
    x.type = 'button'; x.setAttribute('aria-label', 'Chiudi il 3D'); x.style.cssText = 'position:absolute;left:calc(8px + env(safe-area-inset-left));top:calc(8px + env(safe-area-inset-top));width:56px;height:56px;padding:0;border:0;border-radius:16px;background:#FFFFFF;color:#14233B;box-shadow:0 2px 10px rgba(0,0,0,.3);display:grid;place-items:center;z-index:2';
    x.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
    x.onclick = () => { this.cortile(false); this.setState({ tre: false }); };
    this.m3 = (e) => {
      if (!this.f3 || e.source !== this.f3.contentWindow || !e.data) return; const d = e.data;
      if (d.tre === 'pronto') { const da = Math.max(0, Math.min(this.state.i, PER.length - 9) - 9), per = PER.slice(da, da + 27).map((p) => { const o = occ(p), x = {}; Object.keys(o).forEach((n) => { x[n] = [o[n].n, o[n].k === 'Turnetto' ? 1 : 0]; }); return [rg(p), x]; }); this.da3 = da; e.source.postMessage({ tre: 'dati', per, i: this.state.i - da }, '*'); }
      else if (d.tre === 'turno' && Number.isInteger(d.i)) this.setState({ i: Math.max(0, Math.min(PER.length - 1, this.da3 + d.i)), day: null, pick: null });
      else if (d.tre === 'chiudi') this.setState({ tre: false });
    };
    addEventListener('message', this.m3); q.appendChild(f); q.appendChild(x); document.body.appendChild(q); f.addEventListener('load', () => f.focus());
  }
  prepara() { if (!this.file) { const d = this.state.pdf; this.file = creaPdf(this.pv).catch((e) => { this.file = null; throw e; }); this.nome = this.titolo(d); } return this.file; }
  titolo(d) { const s = this.state.i; if (d.k === 'cal') return 'Calendario Via Chimirri ' + d.y + '.pdf'; if (d.k === 'anno') return 'Parcheggi portineria ' + PER[YEARSET(PER[s].free ? s + 1 : s)[7]].end.getFullYear() + '.pdf'; return (d.p.length > 1 ? 'Parcheggi fogli A3 ' + PER[d.p[d.p.length - 1]].end.getFullYear() : 'Parcheggi ' + rg(PER[d.p[0]]).replace(/°/g, '').replace('–', '-')) + '.pdf'; }
  async conPdf(f) { this.setState({ pvBusy: true }); try { const b = await this.prepara(); await f(b, this.nome); } catch (e) { if (!e || e.name !== 'AbortError') this.say('Non riesco a preparare il PDF. Riprova.'); } this.setState({ pvBusy: false }); }
  scarica(b, n) { const a = document.createElement('a'), u = URL.createObjectURL(b); a.href = u; a.download = n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }
  stampa() { return this.conPdf((b, n) => { if (INVIA) return navigator.share({ files: [new File([b], n, { type: 'application/pdf' })] }); if (iOS || tocco) return this.scarica(b, n); const u = URL.createObjectURL(b), f = document.createElement('iframe'); if (this.fr) this.fr.remove(); this.fr = f; f.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0'; f.onload = () => { setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { window.open(u, '_blank'); } }, 200); }; f.src = u; document.body.appendChild(f); }); }
  async enter() {
    const p = this.state.pw.trim(); if (!p || this.state.busy) return; this.setState({ busy: true, pwErr: false });
    const r = await Rete.entra(p);
    if (r === 'ok') { await aggiorna(); if (document.hidden) { this.setState({ busy: false }); return; } this.setState({ busy: false }); this.go({ ok: true, pw: '', eye: false, pwErr: false }); } else this.setState({ busy: false, pwErr: r });
  }
  async registra(prima, fine, errore) {
    occupato = true; this.setState({ busy: true }); const r = await Rete.salva(segna(freeze())); occupato = false;
    if (r === 'ok') { ricorda(); this.setState({ busy: false }); fine(); return; }
    thaw(prima); this.setState({ busy: false }); errore(r === 'cambiato' ? 'Qualcun altro ha appena cambiato i nomi. Esci, rientra e riprova.' : r === 'accesso' ? 'Accesso scaduto. Torna indietro e riscrivi la parola d’ordine.' : 'Non salvato: controlla la connessione e riprova.'); if (r === 'accesso') this.setState({ ok: false });
  }
  renderVals() {
    const v = super.renderVals(), s = this.state, MSG = { no: 'Parola d’ordine sbagliata.', troppi: 'Troppi tentativi. Riprova tra qualche minuto.', rete: 'Non c’è connessione. Riprova.', errore: 'Firebase non risponde: controlla config.js e le istruzioni.' };
    return Object.assign(v, { apri3d: () => this.setState({ tre: true, pick: null, sheet: null }), mappa: 'mappa-' + s.quadro + '.webp', mini: 'mini-' + s.quadro + '.webp', cielo: this.cielo, vicino: this.vicino, pwCls: s.eye ? '' : 'segreto', pwMsg: MSG[s.pwErr] || '', pwGo: s.busy ? 'Un attimo…' : 'Entra', mgGo: s.busy ? 'Salvo…' : 'Salva', mgResetLabel: s.sicuro ? 'Tocca ancora per confermare' : 'Torna ai nomi originali', solo: !Rete.attiva, pvPrint: () => this.stampa(), pvPrintLabel: s.pvBusy ? 'Preparo…' : INVIA ? 'Stampa o invia' : 'Stampa', pvSaveOn: !iOS, pvSave: () => this.conPdf((b, n) => this.scarica(b, n)) });
  }
}
const radice = document.getElementById('app'); radice.textContent = ''; render(h(App, { h: '100%' }), radice);
if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', () => setTimeout(async () => {
  try {
    const primo = !!navigator.serviceWorker.controller;
    /* se esce una versione nuova mentre l'app è aperta, si ricarica da sola (mai mentre stai scrivendo) */
    navigator.serviceWorker.addEventListener('controllerchange', () => { const s = app && app.state; if (primo && s && s.tab === 'map' && !s.tre && !s.sheet && !s.pdf && !occupato) location.reload(); });
    await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }); const r = await navigator.serviceWorker.ready; setTimeout(() => r.active && r.active.postMessage('dopo'), 2500);
  } catch (e) {}
}, 600));
