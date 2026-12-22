// Sezione 13 · Una piccola rete di sentieri, per gli allenamenti «Il pollice sulla carta» e «Spuntare i punti
// di controllo». Dal parcheggio 🅿️ un sentiero principale sale verso nord passando per due bivi; a ogni bivio parte
// un sentiero laterale verso una meta. Lungo ogni tratto ci sono cose da riconoscere (ponte, fontana, croce…).
// Coordinate in metri: x verso est, y verso nord, da 0 a 1000. Nord in alto.
//
//   creaRete(r)  → {tratti: [{id, numero, da, a, punti, lunghezza, cose: [{icona, nome, t, x, y}]}],
//                   nodi: {P, B1, B2, F, E1, E2}, mete: {F, E1, E2}}
//   lungo(tratto, t)        il punto a una frazione t (0…1) della lunghezza del tratto
//   reteSvg(rete, {segni})  la carta; segni: [{x, y, lettera}] cerchietti con una lettera
//   svolta(arrivo, preso, altro)  'di destra' | 'di sinistra': il sentiero preso, rispetto all'altro del bivio

import { numeroSentiero } from './13-segni.js';

// le cose lungo i sentieri: solo cose che sulle carte vere ci sono (simbolo, nome o forma) e che sul terreno
// si riconoscono. frase: come si dice quando la passi
export const COSE = [
  { icona: '🌉', nome: 'il ponte', frase: 'Attraversi il ponte' },
  { icona: '🌊', nome: 'il guado', frase: 'Attraversi il torrente al guado' },
  { icona: '⛲', nome: 'la fontana', frase: 'Passi accanto alla fontana' },
  { icona: '💧', nome: 'la sorgente', frase: 'Passi accanto alla sorgente' },
  { icona: '✝️', nome: 'la croce', frase: 'Passi accanto alla croce' },
  { icona: '🏚️', nome: 'il rudere', frase: 'Passi accanto al rudere' },
  { icona: '🐑', nome: 'lo stazzo', frase: 'Passi accanto allo stazzo' },
  { icona: '🌲', nome: "l'uscita dal bosco", frase: 'Esci dal bosco' },
  { icona: '⚡', nome: 'la linea elettrica', frase: 'Passi sotto la linea elettrica' },
];
// le preposizioni con l'articolo: prep('a', 'il ponte') → «al ponte», prep('di', "l'uscita…") → «dell'uscita…»
const ART = { il: { a: 'al', di: 'del', da: 'dal' }, lo: { a: 'allo', di: 'dello', da: 'dallo' }, la: { a: 'alla', di: 'della', da: 'dalla' } };
export function prep(p, nome) {
  if (nome.startsWith("l'")) return `${{ a: 'all', di: 'dell', da: 'dall' }[p]}'${nome.slice(2)}`;
  const [art, ...resto] = nome.split(' ');
  return ART[art] ? `${ART[art][p]} ${resto.join(' ')}` : `${p} ${nome}`;
}
export const METE = [{ icona: '🏠', nome: 'il rifugio' }, { icona: '🛖', nome: 'la malga' }, { icona: '⛪', nome: 'la chiesetta' }, { icona: '🏞️', nome: 'il laghetto' }];

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const dentro = (v) => Math.max(70, Math.min(930, v));

// una linea un po' storta da a a b
function linea(r, a, b) {
  const pts = [a], n = 6, L = dist(a, b), nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L;
  for (let i = 1; i < n; i++) {
    const t = i / n, w = (r() * 2 - 1) * 28;
    pts.push({ x: a.x + (b.x - a.x) * t + nx * w, y: a.y + (b.y - a.y) * t + ny * w });
  }
  pts.push(b);
  return pts;
}
const lunghezza = (pts) => pts.slice(1).reduce((s, p, i) => s + dist(pts[i], p), 0);

export function lungo(tr, t) {
  let resta = t * tr.lunghezza;
  for (let i = 1; i < tr.punti.length; i++) {
    const a = tr.punti[i - 1], b = tr.punti[i], d = dist(a, b);
    if (resta <= d) return { x: a.x + ((b.x - a.x) * resta) / d, y: a.y + ((b.y - a.y) * resta) / d };
    resta -= d;
  }
  return { ...tr.punti[tr.punti.length - 1] };
}

export function creaRete(r) {
  const P = { x: 420 + r.intero(160), y: 70 };
  const B1 = { x: dentro(P.x - 80 + r.intero(160)), y: 300 + r.intero(60) };
  const B2 = { x: dentro(B1.x - 80 + r.intero(160)), y: 580 + r.intero(60) };
  const F = { x: dentro(B2.x - 100 + r.intero(200)), y: 890 };
  const s1 = r() < 0.5 ? -1 : 1;
  const E1 = { x: dentro(B1.x + s1 * (300 + r.intero(100))), y: B1.y + 90 + r.intero(120) };
  const E2 = { x: dentro(B2.x - s1 * (300 + r.intero(100))), y: B2.y + 60 + r.intero(100) };
  const nums = new Set();
  const nuovo = () => { let n; do n = numeroSentiero(r); while (nums.has(n)); nums.add(n); return n; };
  const nA = nuovo(), nB = nuovo(), nC = nuovo();
  const tratti = [
    { id: 0, numero: nA, da: 'P', a: 'B1', punti: linea(r, P, B1) },
    { id: 1, numero: nA, da: 'B1', a: 'B2', punti: linea(r, B1, B2) },
    { id: 2, numero: nA, da: 'B2', a: 'F', punti: linea(r, B2, F) },
    { id: 3, numero: nB, da: 'B1', a: 'E1', punti: linea(r, B1, E1) },
    { id: 4, numero: nC, da: 'B2', a: 'E2', punti: linea(r, B2, E2) },
  ];
  const cose = r.mescola(COSE);
  let k = 0;
  for (const tr of tratti) {
    tr.lunghezza = lunghezza(tr.punti);
    const quante = tr.id === 0 ? 2 : 1;
    tr.cose = [...Array(quante)].map((_, i) => {
      const t = quante === 1 ? 0.4 + r() * 0.25 : [0.3, 0.7][i] + (r() - 0.5) * 0.1;
      return { ...cose[k++], t, ...lungo(tr, t) };
    });
  }
  const mete = r.mescola(METE);
  return { tratti, nodi: { P, B1, B2, F, E1, E2 }, mete: { F: mete[0], E1: mete[1], E2: mete[2] } };
}

// Al bivio: il sentiero preso (t2) è quello di destra o di sinistra, rispetto all'altro (altro)?
// Le direzioni si misurano su pezzi lunghi (l'ultimo 40% del tratto d'arrivo, il primo 35% di quelli in uscita),
// così le curvette del disegno non contano.
const verso = (a, b) => Math.atan2(b.x - a.x, b.y - a.y) * 180 / Math.PI;
const rel = (g) => ((g + 540) % 360) - 180;
export function svolta(t1, t2, altro) {
  const arrivo = verso(lungo(t1, 0.6), lungo(t1, 1));
  const uscita = (t) => rel(verso(lungo(t, 0), lungo(t, 0.35)) - arrivo);
  return uscita(t2) > uscita(altro) ? 'di destra' : 'di sinistra';
}

// Dove scrivere il numero di ogni tratto (un cartellino di 90 × 44 m): lungo il tratto (o appena di fianco), tra il 15% e l'85%, il più
// lontano possibile dalle icone (cose, parcheggio, mete, bivi), dai segni con le lettere, dalla freccia del nord e
// dai numeri già messi, e dentro la carta. A parità, vicino a metà tratto. → [[tratto, {x, y}], …]
export function postiNumeri(rete, segni = []) {
  const N = rete.nodi, ost = [];
  for (const tr of rete.tratti) for (const c of tr.cose) ost.push({ x: c.x, y: c.y, r: 28 });
  ost.push({ ...N.P, r: 32 });
  for (const k of ['B1', 'B2']) if (N[k]) ost.push({ ...N[k], r: 14 });
  for (const k of ['F', 'E1', 'E2']) if (N[k]) ost.push({ x: N[k].x, y: N[k].y, r: 38 });
  for (const g of segni) ost.push({ x: g.x, y: g.y, r: 32 });
  ost.push({ x: 960, y: 960, r: 55 }); // la freccia del nord
  const posti = [];
  for (const tr of rete.tratti) {
    let meglio = null;
    // sul sentiero, oppure (se lì è tutto pieno) appena di fianco, a 55 m
    for (let t = 0.15; t <= 0.851; t += 0.025) for (const lato of [0, -1, 1]) {
      const q = lungo(tr, t), q2 = lungo(tr, Math.min(1, t + 0.02)), q1 = lungo(tr, Math.max(0, t - 0.02)), L = dist(q1, q2) || 1;
      const p = { x: q.x - ((q2.y - q1.y) / L) * 55 * lato, y: q.y + ((q2.x - q1.x) / L) * 55 * lato };
      if (p.x < 30 || p.x > 970 || p.y < 10 || p.y > 1000) continue;
      let spazio = Infinity;
      for (const o of ost) spazio = Math.min(spazio, Math.hypot(Math.max(0, Math.abs(p.x - o.x) - 45), Math.max(0, Math.abs(p.y - o.y) - 22)) - o.r);
      for (const [, q] of posti) spazio = Math.min(spazio, Math.hypot(Math.max(0, Math.abs(p.x - q.x) - 90), Math.max(0, Math.abs(p.y - q.y) - 44)));
      const voto = Math.min(spazio, 40) - Math.abs(t - 0.55) * 10 - (lato ? 12 : 0);
      if (!meglio || voto > meglio.voto) meglio = { voto, p };
    }
    posti.push([tr, meglio ? meglio.p : lungo(tr, 0.55)]);
  }
  return posti;
}

// la carta: 1000 m in 100 unità
const X = (v) => (v / 10).toFixed(1), Y = (v) => (100 - v / 10).toFixed(1);
export function reteSvg(rete, { segni = [] } = {}) {
  const path = (pts) => 'M' + pts.map((p) => `${X(p.x)},${Y(p.y)}`).join(' L');
  let s = `<svg viewBox="-2 -2 104 112" class="carta-svg rete-svg" role="img" aria-label="Carta dei sentieri" font-family="Arial, sans-serif">
    <rect x="-2" y="-2" width="104" height="112" fill="#fbf8ef"/>`;
  // il bosco: il sentiero ci passa dentro fino all'uscita
  for (const tr of rete.tratti) for (const c of tr.cose) if (c.icona === '🌲') {
    for (let f = Math.max(0, c.t - 0.35); f < c.t; f += 0.03) { const q = lungo(tr, f); s += `<circle cx="${X(q.x)}" cy="${Y(q.y)}" r="7" fill="#cfe8c2"/>`; }
  }
  // la linea elettrica: dritta, di traverso al sentiero, con i tralicci
  for (const tr of rete.tratti) for (const c of tr.cose) if (c.icona === '⚡') {
    const a = lungo(tr, Math.max(0, c.t - 0.05)), b = lungo(tr, Math.min(1, c.t + 0.05)), L = dist(a, b) || 1;
    const nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L;
    s += `<line x1="${X(c.x - nx * 400)}" y1="${Y(c.y - ny * 400)}" x2="${X(c.x + nx * 400)}" y2="${Y(c.y + ny * 400)}" stroke="#26241f" stroke-width=".35"/>`;
    for (const k of [-300, -150, 150, 300]) s += `<circle cx="${X(c.x + nx * k)}" cy="${Y(c.y + ny * k)}" r=".8" fill="#26241f"/>`;
  }
  // il torrente sotto il ponte e al guado
  for (const tr of rete.tratti) for (const c of tr.cose) if (c.icona === '🌉' || c.icona === '🌊') {
    const a = lungo(tr, Math.max(0, c.t - 0.05)), b = lungo(tr, Math.min(1, c.t + 0.05)), L = dist(a, b) || 1;
    const nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L;
    s += `<path d="M${X(c.x - nx * 220)},${Y(c.y - ny * 220)} Q${X(c.x + 60)},${Y(c.y + 40)} ${X(c.x + nx * 220)},${Y(c.y + ny * 220)}" fill="none" stroke="#3d8fd1" stroke-width=".9"/>`;
  }
  for (const tr of rete.tratti) s += `<path d="${path(tr.punti)}" fill="none" stroke="#c62828" stroke-width=".8" stroke-dasharray="2 1.2"/>`;
  for (const tr of rete.tratti) for (const c of tr.cose) s += `<text x="${X(c.x)}" y="${(Number(Y(c.y)) + 1.6).toFixed(1)}" font-size="4.6" text-anchor="middle">${c.icona}</text>`;
  const N = rete.nodi;
  for (const b of [N.B1, N.B2]) s += `<circle cx="${X(b.x)}" cy="${Y(b.y)}" r="1.1" fill="#26241f"/>`;
  s += `<text x="${X(N.P.x)}" y="${(Number(Y(N.P.y)) + 3).toFixed(1)}" font-size="5.5" text-anchor="middle">🅿️</text>`;
  for (const k of ['F', 'E1', 'E2']) s += `<text x="${X(N[k].x)}" y="${(Number(Y(N[k].y)) + 2).toFixed(1)}" font-size="6.5" text-anchor="middle">${rete.mete[k].icona}</text>`;
  // i numeri dei sentieri: lungo ogni tratto, dove non coprono e non sono coperti da niente; disegnati sopra le icone
  for (const [tr, m] of postiNumeri(rete, segni)) {
    s += `<g transform="translate(${X(m.x)} ${Y(m.y)})"><rect x="-4.5" y="-2.2" width="9" height="4.4" rx=".6" fill="#fff" stroke="#c62828" stroke-width=".5"/><text y="1.4" font-size="3.4" font-weight="700" text-anchor="middle" fill="#26241f">${tr.numero}</text></g>`;
  }
  for (const g of segni) s += `<g transform="translate(${X(g.x)} ${Y(g.y)})"><circle r="3" fill="#1f6fb3" stroke="#fff" stroke-width=".6"/><text y="1.3" font-size="3.6" font-weight="700" text-anchor="middle" fill="#fff">${g.lettera}</text></g>`;
  // nord e scala
  s += `<g transform="translate(96 6)"><path d="M0,-4 L2,2 L0,1 L-2,2 Z" fill="#c62828"/><text y="6" font-size="3" text-anchor="middle" font-weight="700">N</text></g>
    <g transform="translate(2 105)"><rect width="20" height="1.4" fill="#26241f"/><text x="10" y="4.6" font-size="2.8" text-anchor="middle">200 m</text></g></svg>`;
  return s;
}
