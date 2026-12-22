// Le coordinate (sezione 18): polari, chilometriche (UTM) e geografiche.
//
// Chilometriche: un pezzo di carta di 4 × 4 km con il reticolo ogni km e i numeri ai bordi (le due cifre che cambiano
// in grande, come sulle carte vere). Le coordinate «a 6 cifre» sono le centinaia di metri: E 371 260 → 712, N 4 638 440
// → 384, cioè «712 384» (si tronca: il punto è nel quadratino di 100 m che parte da lì).
//   foglioUtm(r)                       → {e0, n0, cose: [{icona, nome, e, n}]}   (e0, n0 in km: l'angolo in basso a sinistra)
//   utmSvg(f, {punti, segno, griglia100})   l'SVG; punti: [{e, n, testo, colore}]; coordinate del disegno: dentro PX
//   seiCifre(e, n) → «712 384»;  quattroCifre(e, n) → «71 38»;  daSvgUtm(f, p) → {e, n};  aSvgUtm(f, {e, n}) → {x, y}
//
// Geografiche: un pezzo di carta di 4' × 4' con meridiani e paralleli ogni primo, numerati ai bordi.
//   foglioGeo(r)                       → {lat0, lon0} in primi (l'angolo in basso a sinistra)
//   geoSvg(g, {punti, segno})          l'SVG
//   gpsTesto(primi, nord) → «42°31'30" N»;  decimali(primi) → 42,525;  daSvgGeo / aSvgGeo come sopra (in primi)

import { BLU, ROSSO } from './nord.js';

const f = (v) => (Math.round(v * 10) / 10).toString();
export const PX = { m: 44, lato: 400 };         // margine e lato del disegno (4 km o 4 primi)
const K = PX.lato / 4;                           // pixel per km (o per primo)

const COSE = [
  { icona: '⛪', nome: 'la chiesa' }, { icona: '🛖', nome: 'il rifugio' }, { icona: '⛲', nome: 'la fonte' },
  { icona: '🌉', nome: 'il ponte' }, { icona: '🗼', nome: 'il ripetitore' }, { icona: '🏚️', nome: 'il rudere' },
  { icona: '⛺', nome: 'il campo' }, { icona: '🌳', nome: 'la grande quercia' },
];

// ---------------------------------------------------------------- chilometriche
export function foglioUtm(r, { cose = 6 } = {}) {
  const e0 = 350 + r.intero(60), n0 = 4600 + r.intero(90);
  const scelte = r.mescola(COSE).slice(0, cose), messe = [];
  for (const c of scelte) {
    let p, t = 0;
    do p = { e: e0 * 1000 + 250 + r.intero(3500), n: n0 * 1000 + 250 + r.intero(3500) };
    while (t++ < 200 && messe.some((q) => Math.hypot(q.e - p.e, q.n - p.n) < 700));
    messe.push({ ...c, ...p });
  }
  return { e0, n0, cose: messe };
}
export const aSvgUtm = (fg, { e, n }) => ({ x: PX.m + ((e - fg.e0 * 1000) / 1000) * K, y: PX.m + PX.lato - ((n - fg.n0 * 1000) / 1000) * K });
export const daSvgUtm = (fg, { x, y }) => ({ e: fg.e0 * 1000 + ((x - PX.m) / K) * 1000, n: fg.n0 * 1000 + ((PX.m + PX.lato - y) / K) * 1000 });
const tre = (v) => String(Math.floor(v / 100) % 1000).padStart(3, '0');
export const seiCifre = (e, n) => `${tre(e)} ${tre(n)}`;
export const quattroCifre = (e, n) => `${tre(e).slice(0, 2)} ${tre(n).slice(0, 2)}`;
export const mil = (v) => Math.round(v).toLocaleString('it-IT').replace(/\./g, ' ');

export function utmSvg(fg, { punti = [], segno = null, griglia100 = null, cose = true } = {}) {
  const W = PX.lato + 2 * PX.m;
  let s = `<svg viewBox="0 0 ${W} ${W}" class="coord-svg" role="img" aria-label="Carta con il reticolo chilometrico" font-family="system-ui, sans-serif">`;
  s += `<rect x="${PX.m}" y="${PX.m}" width="${PX.lato}" height="${PX.lato}" fill="#f6f1e3" stroke="#26241f" stroke-width="2"/>`;
  // un po' di paesaggio: boschi e un torrente
  s += `<path d="M${PX.m} ${PX.m + 120} C ${PX.m + 120} ${PX.m + 90}, ${PX.m + 200} ${PX.m + 260}, ${PX.m + PX.lato} ${PX.m + 300}" fill="none" stroke="#3a87c8" stroke-width="3" opacity=".6"/>`;
  for (const [x, y] of [[90, 330], [330, 110], [250, 380], [130, 150]]) s += `<text x="${PX.m + x}" y="${PX.m + y}" font-size="18" opacity=".35">🌲</text>`;
  if (griglia100) {
    // il quadretto di 1 km diviso in 100 m (come il romer)
    const { x, y } = aSvgUtm(fg, { e: griglia100.e, n: griglia100.n + 1000 });
    for (let k = 1; k < 10; k++) s += `<line x1="${f(x + (k * K) / 10)}" y1="${f(y)}" x2="${f(x + (k * K) / 10)}" y2="${f(y + K)}" stroke="${BLU}" stroke-width=".6" stroke-opacity=".5"/><line x1="${f(x)}" y1="${f(y + (k * K) / 10)}" x2="${f(x + K)}" y2="${f(y + (k * K) / 10)}" stroke="${BLU}" stroke-width=".6" stroke-opacity=".5"/>`;
  }
  for (let i = 0; i <= 4; i++) {
    const x = PX.m + i * K, y = PX.m + i * K;
    s += `<line x1="${x}" y1="${PX.m}" x2="${x}" y2="${PX.m + PX.lato}" stroke="${BLU}" stroke-width="1.5"/><line x1="${PX.m}" y1="${y}" x2="${PX.m + PX.lato}" y2="${y}" stroke="${BLU}" stroke-width="1.5"/>`;
    const e = fg.e0 + i, n = fg.n0 + 4 - i, es = String(e), ns = String(n);
    s += `<text x="${x}" y="${PX.m - 10}" font-size="13" text-anchor="middle" fill="${BLU}"><tspan font-size="10">${es.slice(0, -2)}</tspan><tspan font-size="17" font-weight="700">${es.slice(-2)}</tspan></text>`;
    s += `<text x="${PX.m - 6}" y="${y + 6}" font-size="13" text-anchor="end" fill="${BLU}"><tspan font-size="10">${ns.slice(0, -2)}</tspan><tspan font-size="17" font-weight="700">${ns.slice(-2)}</tspan></text>`;
  }
  if (cose) for (const c of fg.cose) { const p = aSvgUtm(fg, c); s += `<text x="${f(p.x)}" y="${f(p.y + 8)}" font-size="22" text-anchor="middle">${c.icona}</text>`; }
  for (const q of punti) {
    const p = aSvgUtm(fg, q);
    s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="6" fill="${q.colore || ROSSO}" stroke="#fff" stroke-width="2"/>`;
    if (q.testo) s += `<text x="${f(p.x + 9)}" y="${f(p.y - 8)}" font-size="16" font-weight="700" fill="${q.colore || ROSSO}" stroke="#fff" stroke-width="4" paint-order="stroke">${q.testo}</text>`;
  }
  if (segno) { const p = aSvgUtm(fg, segno); s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="7" fill="none" stroke="${segno.colore || '#c9581f'}" stroke-width="3"/>`; }
  s += `<text x="${PX.m + PX.lato}" y="${PX.m + PX.lato + 24}" font-size="12" text-anchor="end" fill="#6d6a5f">righe ogni 1 km · prima la Est (in alto), poi la Nord (a sinistra)</text>`;
  return s + `</svg>`;
}

// ---------------------------------------------------------------- geografiche (tutto in primi)
export function foglioGeo(r) {
  return { lat0: 41 * 60 + 30 + r.intero(80), lon0: 12 * 60 + 30 + r.intero(80) };
}
export const aSvgGeo = (g, { lat, lon }) => ({ x: PX.m + (lon - g.lon0) * K, y: PX.m + PX.lato - (lat - g.lat0) * K });
export const daSvgGeo = (g, { x, y }) => ({ lon: g.lon0 + (x - PX.m) / K, lat: g.lat0 + (PX.m + PX.lato - y) / K });
// 2551,5 primi → «42°31'30"»
export function gms(primi) {
  const sec = Math.round(primi * 60), g = Math.floor(sec / 3600), p = Math.floor((sec % 3600) / 60), s = sec % 60;
  return `${g}°${String(p).padStart(2, '0')}'${String(s).padStart(2, '0')}"`;
}
export const gp = (primi) => `${Math.floor(primi / 60)}°${String(Math.round(primi % 60)).padStart(2, '0')}'`;
export const decimali = (primi, cifre = 4) => (primi / 60).toFixed(cifre).replace('.', ',');

export function geoSvg(g, { punti = [], segno = null } = {}) {
  const W = PX.lato + 2 * PX.m;
  let s = `<svg viewBox="-24 0 ${W + 24} ${W + 6}" class="coord-svg" role="img" aria-label="Carta con meridiani e paralleli" font-family="system-ui, sans-serif">`;
  s += `<rect x="${PX.m}" y="${PX.m}" width="${PX.lato}" height="${PX.lato}" fill="#f6f1e3" stroke="#26241f" stroke-width="2"/>`;
  s += `<path d="M${PX.m + 40} ${PX.m + PX.lato} C ${PX.m + 120} ${PX.m + 250}, ${PX.m + 260} ${PX.m + 200}, ${PX.m + 330} ${PX.m}" fill="none" stroke="#3a87c8" stroke-width="3" opacity=".6"/>`;
  for (const [x, y] of [[80, 90], [300, 330], [210, 120]]) s += `<text x="${PX.m + x}" y="${PX.m + y}" font-size="18" opacity=".35">🌲</text>`;
  for (let i = 0; i <= 4; i++) {
    const x = PX.m + i * K, y = PX.m + i * K;
    s += `<line x1="${x}" y1="${PX.m}" x2="${x}" y2="${PX.m + PX.lato}" stroke="${ROSSO}" stroke-width="1.3" stroke-opacity=".8"/><line x1="${PX.m}" y1="${y}" x2="${PX.m + PX.lato}" y2="${y}" stroke="${ROSSO}" stroke-width="1.3" stroke-opacity=".8"/>`;
    // i trentesimi di primo (30") a trattini sul bordo
    if (i < 4) {
      s += `<line x1="${x + K / 2}" y1="${PX.m}" x2="${x + K / 2}" y2="${PX.m + 8}" stroke="${ROSSO}"/><line x1="${x + K / 2}" y1="${PX.m + PX.lato - 8}" x2="${x + K / 2}" y2="${PX.m + PX.lato}" stroke="${ROSSO}"/>`;
      s += `<line x1="${PX.m}" y1="${y + K / 2}" x2="${PX.m + 8}" y2="${y + K / 2}" stroke="${ROSSO}"/><line x1="${PX.m + PX.lato - 8}" y1="${y + K / 2}" x2="${PX.m + PX.lato}" y2="${y + K / 2}" stroke="${ROSSO}"/>`;
    }
    s += `<text x="${x}" y="${PX.m + PX.lato + 18}" font-size="13" font-weight="700" text-anchor="middle" fill="${ROSSO}">${gp(g.lon0 + i)}</text>`;
    s += `<text x="${PX.m - 4}" y="${y + 4}" font-size="12" font-weight="700" text-anchor="end" fill="${ROSSO}">${gp(g.lat0 + 4 - i)}</text>`;
  }
  for (const q of punti) {
    const p = aSvgGeo(g, q);
    s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="6" fill="${q.colore || '#26241f'}" stroke="#fff" stroke-width="2"/>`;
    if (q.testo) s += `<text x="${f(p.x + 9)}" y="${f(p.y - 8)}" font-size="16" font-weight="700" fill="${q.colore || '#26241f'}" stroke="#fff" stroke-width="4" paint-order="stroke">${q.testo}</text>`;
  }
  if (segno) { const p = aSvgGeo(g, segno); s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="7" fill="none" stroke="${segno.colore || '#c9581f'}" stroke-width="3"/>`; }
  s += `<text x="${PX.m + PX.lato}" y="${PX.m + PX.lato + 36}" font-size="12" text-anchor="end" fill="#6d6a5f">meridiani e paralleli ogni 1' · tacche ogni 30"</text>`;
  return s + `</svg>`;
}

// dove si è toccato, nelle coordinate del disegno
export function puntoSvg(svg, e) {
  const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
  const p = pt.matrixTransform(svg.getScreenCTM().inverse());
  return { x: p.x, y: p.y };
}
