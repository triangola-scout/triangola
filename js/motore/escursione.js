// Il territorio delle escursioni (sezione 23): montagne, luoghi con il nome e una rete di sentieri con numero e
// nome, come quelli del CAI. I sentieri sono tracciati sul terreno (cammino di costo minimo su una griglia): evitano
// le pendenze forti, quindi girano intorno ai pendii e fanno i tornanti, come quelli veri.
// Coordinate in metri, x verso destra e y verso l'alto (come il rilievo); quota(es.ril, p) dà la quota.
//
//   creaEscursione(seme)          → {ril, nodi, sentieri, lato}
//   tratta(es, sentiero, daNodo)  → il sentiero percorso da un capo all'altro: {punti, lunghezza, su, giu, da, a, sentiero}
//   percorso(es, daId, aId)       → le tratte del percorso più veloce (regola del gioco sui tempi)
//   cartaSvg(es, {evidenzia, segni, numeri, nomi}) → la carta (SVG in metri, nord in alto, 1:25.000)
//   vistaCarta(el, es, {onTocco}) → la carta con lo zoom; onTocco({x, y}) in metri; .disegna(opzioni) per cambiarla
//   lunghezza(punti), suGiu(ril, punti), suGiuCurve(ril, punti), puntoA(punti, metri), vicinoA(punti, p)

import {generatore} from "./caso.js";
import {quota, isoipseSvg} from "./rilievo.js";
import {zoomPan} from "./zoompan.js";

export const LATO = 3000, EQUI = 25, SCALA = 25000;
const CELLA = 30, N = LATO / CELLA;
// la regola del gioco (sezione 23): 15 min per km, 15 min ogni 100 m di salita, 5 min ogni 100 m di discesa
export const minuti = (m, su, giu) => (m / 1000) * 15 + (su / 100) * 15 + (giu / 100) * 5;

const NOMI = {
  paese: ["Roccamara", "Pietralba", "Castelfreddo", "Valleverde", "Santa Lucia", "Colleromano", "Fontesecca"],
  cima: ["Monte Corvo", "Monte Serrone", "Pizzo Calvo", "Monte Tre Croci", "Monte Pratello", "Monte Ginepro", "Cima del Lupo"],
  rifugio: ["Rifugio Le Faggete", "Rifugio della Genziana", "Rifugio Capanna Bianca", "Rifugio dei Camosci", "Rifugio Sella"],
  fonte: ["Fonte Fredda", "Fonte del Faggio", "Fonte Cupa", "Fonte dell'Orso", "Fonte Vecchia"],
  pian: ["Pian della Croce", "Pian di Ginepro", "Prato Lungo", "Pian Grande", "Prato dei Cavalli"],
  colle: ["Colle Rotondo", "Forca di Valle", "Passo del Lupo", "Colle dei Venti", "Forca Bassa"],
};
const ICONE = {paese: "🏘️", cima: "⛰️", rifugio: "🏠", fonte: "💧", pian: "🌾", colle: "🪨"};
const NOMI_SENTIERI = ["Sentiero dei Pastori", "Sentiero del Bosco Vecchio", "Via delle Carbonaie", "Sentiero dei Faggi",
  "Sentiero dei Camosci", "Via del Crinale", "Sentiero delle Genziane", "Sentiero della Transumanza", "Via dei Boscaioli",
  "Sentiero del Ginepro"];

export const distanza = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const lunghezza = punti => punti.slice(1).reduce((s, p, i) => s + distanza(punti[i], p), 0);

// salita e discesa vere (campionando ogni 10 m)
export function suGiu(ril, punti){
  let su = 0, giu = 0, prima = quota(ril, punti[0]);
  for (const p of campiona(punti, 10)){ const z = quota(ril, p), d = z - prima; if (d > 0) su += d; else giu -= d; prima = z; }
  return {su, giu};
}
// salita e discesa «contando le curve»: quante curve di livello si passano salendo e scendendo (multipli di EQUI)
export function suGiuCurve(ril, punti){
  let su = 0, giu = 0, liv = Math.floor(quota(ril, punti[0]) / EQUI);
  for (const p of campiona(punti, 5)){
    const l = Math.floor(quota(ril, p) / EQUI);
    if (l > liv) su += l - liv; else if (l < liv) giu += liv - l;
    liv = l;
  }
  return {su: su * EQUI, giu: giu * EQUI};
}
function campiona(punti, passo){
  const out = [punti[0]];
  for (let i = 1; i < punti.length; i++){
    const a = punti[i - 1], b = punti[i], d = distanza(a, b), n = Math.max(1, Math.ceil(d / passo));
    for (let k = 1; k <= n; k++) out.push({x: a.x + (b.x - a.x) * k / n, y: a.y + (b.y - a.y) * k / n});
  }
  return out;
}
// il punto a «metri» dall'inizio della spezzata
export function puntoA(punti, metri){
  let resto = metri;
  for (let i = 1; i < punti.length; i++){
    const d = distanza(punti[i - 1], punti[i]);
    if (resto <= d) return {x: punti[i - 1].x + (punti[i].x - punti[i - 1].x) * resto / d, y: punti[i - 1].y + (punti[i].y - punti[i - 1].y) * resto / d};
    resto -= d;
  }
  return punti.at(-1);
}
// la distanza di p dalla spezzata, e a quanti metri dall'inizio sta il punto più vicino
export function vicinoA(punti, p){
  let best = {d: Infinity, metri: 0}, fatti = 0;
  for (let i = 1; i < punti.length; i++){
    const a = punti[i - 1], b = punti[i], dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2));
    const q = {x: a.x + dx * t, y: a.y + dy * t}, d = distanza(p, q);
    if (d < best.d) best = {d, metri: fatti + Math.sqrt(l2) * t, punto: q};
    fatti += Math.sqrt(l2);
  }
  return best;
}

// ------------------------------------------------------------------ il territorio
export function creaEscursione(seme){
  // con lo stesso seme viene sempre lo stesso territorio (navigatore ed esploratore vedono la stessa carta)
  for (let giro = 0; giro < 20; giro++){
    const r = generatore(`esc-${seme}-${giro}`);
    for (let t = 0; t < 30; t++){ const es = prova(r); if (es) return es; }
  }
  throw new Error("creaEscursione: nessun territorio");
}

function prova(r){
  // creste allungate e girate (gaussiane con due larghezze), più qualche collina piccola e una valle
  const creste = [];
  const n = 4 + r.intero(3);
  for (let i = 0; i < n; i++){
    const a = r() * Math.PI, grande = i === 0;
    creste.push({x: LATO * (0.15 + r() * 0.7), y: LATO * (0.15 + r() * 0.7), h: grande ? 480 + r.intero(260) : 120 + r.intero(260),
      s1: grande ? 520 + r.intero(300) : 180 + r.intero(260), s2: grande ? 260 + r.intero(160) : 150 + r.intero(160), c: Math.cos(a), sn: Math.sin(a)});
  }
  const valle = {x: LATO * (0.2 + r() * 0.6), y: LATO * (0.2 + r() * 0.6), h: -(80 + r.intero(120)), s1: 900, s2: 160, c: Math.cos(r() * Math.PI), sn: 0};
  valle.sn = Math.sqrt(1 - valle.c * valle.c);
  const base = 650 + 10 * r.intero(30), gx = (r() - 0.5) * 0.1, gy = (r() - 0.5) * 0.1;
  const ril = {f: p => {
    let z = base + gx * p.x + gy * p.y;
    for (const k of [...creste, valle]){
      const dx = p.x - k.x, dy = p.y - k.y, u = dx * k.c + dy * k.sn, v = -dx * k.sn + dy * k.c;
      z += k.h * Math.exp(-(u * u) / (2 * k.s1 * k.s1) - (v * v) / (2 * k.s2 * k.s2));
    }
    return z;
  }};
  // la griglia delle quote (centri delle celle)
  const Z = [];
  for (let i = 0; i < N; i++){ Z.push(new Float64Array(N)); for (let j = 0; j < N; j++) Z[i][j] = quota(ril, cen(i, j)); }
  let zmin = Infinity, zmax = -Infinity;
  for (const col of Z) for (const z of col){ zmin = Math.min(zmin, z); zmax = Math.max(zmax, z); }
  if (zmax - zmin < 450) return null;
  const pend = (i, j) => { const a = Z[Math.min(N - 1, i + 1)][j] - Z[Math.max(0, i - 1)][j], b = Z[i][Math.min(N - 1, j + 1)] - Z[i][Math.max(0, j - 1)]; return Math.hypot(a, b) / (4 * CELLA); };
  const frac = z => (z - zmin) / (zmax - zmin);
  const nodi = [];
  const lontano = (i, j, m = 650) => nodi.every(q => distanza(cen(i, j), q) >= m);
  const prendi = (tipo, ok) => {
    const cand = [];
    for (let i = 11; i < N - 11; i++) for (let j = 8; j < N - 8; j++) if (ok(i, j) && lontano(i, j)) cand.push([i, j]);
    if (!cand.length) return false;
    const [i, j] = r.scegli(cand), p = cen(i, j);
    const nomi = NOMI[tipo].filter(x => !nodi.some(q => q.nome === x));
    nodi.push({id: nodi.length, tipo, nome: r.scegli(nomi), icona: ICONE[tipo], x: p.x, y: p.y, quota: Math.round(quota(ril, p))});
    return true;
  };
  // la cima: il punto più alto (non sul bordo)
  let top = null;
  for (let i = 8; i < N - 8; i++) for (let j = 8; j < N - 8; j++) if (!top || Z[i][j] > Z[top[0]][top[1]]) top = [i, j];
  const pc = cen(...top);
  nodi.push({id: 0, tipo: "cima", nome: r.scegli(NOMI.cima), icona: ICONE.cima, x: pc.x, y: pc.y, quota: Math.round(quota(ril, pc))});
  // il paese: in basso, verso un bordo
  let basso = null;
  for (let i = 4; i < N - 4; i++) for (let j = 5; j < N - 5; j++){
    if (Math.min(i, j, N - 1 - i, N - 1 - j) > 10 || !lontano(i, j, 1400)) continue;
    if (!basso || Z[i][j] < Z[basso[0]][basso[1]]) basso = [i, j];
  }
  if (!basso) return null;
  const pp = cen(...basso);
  nodi.push({id: 1, tipo: "paese", nome: r.scegli(NOMI.paese), icona: ICONE.paese, x: pp.x, y: pp.y, quota: Math.round(quota(ril, pp))});
  if (!prendi("rifugio", (i, j) => { const f = frac(Z[i][j]); return f > 0.5 && f < 0.82 && pend(i, j) < 0.25; })) return null;
  if (!prendi("fonte", (i, j) => { const f = frac(Z[i][j]); return f > 0.25 && f < 0.6 && pend(i, j) < 0.3; })) return null;
  if (!prendi("pian", (i, j) => { const f = frac(Z[i][j]); return f > 0.15 && f < 0.7 && pend(i, j) < 0.08; })) return null;
  if (!prendi("colle", (i, j) => { const f = frac(Z[i][j]); return f > 0.45 && f < 0.85 && pend(i, j) < 0.2; })) return null;

  // le strade possibili tra i luoghi: costi senza gli altri sentieri, poi l'albero più economico più un anello o due
  const coppie = [];
  for (let a = 0; a < nodi.length; a++) for (let b = a + 1; b < nodi.length; b++){
    const via = cammino(Z, nodi[a], nodi[b], null);
    if (!via) return null;
    coppie.push({a, b, costo: via.costo});
  }
  coppie.sort((p, q) => p.costo - q.costo);
  const capo = nodi.map((_, i) => i), trova = i => capo[i] === i ? i : (capo[i] = trova(capo[i]));
  const scelte = [], altre = [];
  for (const c of coppie){ if (trova(c.a) !== trova(c.b)){ capo[trova(c.a)] = trova(c.b); scelte.push(c); } else altre.push(c); }
  // un anello (la via alternativa): la coppia non ancora collegata più economica; a volte un secondo
  scelte.push(...altre.slice(0, 1 + (r() < 0.5 ? 1 : 0)));
  // i sentieri, uno dopo l'altro: un sentiero evita di correre sopra quelli già fatti
  const occupate = new Uint8Array(N * N);
  const numeri = r.mescola([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 14, 15, 16, 17, 18]);
  const nomiS = r.mescola(NOMI_SENTIERI);
  const sentieri = [];
  for (const c of scelte){
    const A = nodi[c.a], B = nodi[c.b], via = cammino(Z, A, B, occupate);
    if (!via) return null;
    for (const k of via.celle){
      const i0 = Math.floor(k / N), j0 = k % N;
      for (let di = -3; di <= 3; di++) for (let dj = -3; dj <= 3; dj++){
        const i = i0 + di, j = j0 + dj;
        if (i >= 0 && j >= 0 && i < N && j < N && di * di + dj * dj <= 9) occupate[i * N + j] = Math.max(occupate[i * N + j], 1);
      }
    }
    for (const k of via.celle) occupate[k] = 2;
    const punti = liscia(tira(Z, [A, ...via.celle.slice(1, -1).map(k => cen(Math.floor(k / N), k % N)), B]));
    const L = lunghezza(punti), sg = suGiu(ril, punti), pendMedia = (sg.su + sg.giu) / L;
    const tipo = pendMedia < 0.1 ? "mulattiera" : pendMedia > 0.2 ? "traccia" : "sentiero";
    let nome = nomiS[sentieri.length % nomiS.length];
    if (B.tipo === "fonte" || A.tipo === "fonte") nome = `Via della ${(A.tipo === "fonte" ? A : B).nome}`;
    if (tipo === "mulattiera") nome = nome.replace(/^Sentiero/, "Mulattiera");
    sentieri.push({id: sentieri.length, numero: String(numeri[sentieri.length]), nome, tipo, a: c.a, b: c.b, punti, lunghezza: L, ...sg});
  }
  if (sentieri.some(s => s.lunghezza < 450)) return null;
  // due sentieri non si incrociano mai fuori dai luoghi
  for (let a = 0; a < sentieri.length; a++) for (let b = a + 1; b < sentieri.length; b++) if (incrociano(sentieri[a], sentieri[b], nodi)) return null;
  return {ril, nodi, sentieri, lato: LATO};
}

const MOSSE = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1], [1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
const cen = (i, j) => ({x: (i + 0.5) * CELLA, y: (j + 0.5) * CELLA});
const cella = p => [Math.max(0, Math.min(N - 1, Math.floor(p.x / CELLA))), Math.max(0, Math.min(N - 1, Math.floor(p.y / CELLA)))];

// il cammino di costo minimo (A*) sulla griglia: costa la lunghezza, di più se ripido, moltissimo se molto ripido
function cammino(Z, A, B, occupate){
  const [ai, aj] = cella(A), [bi, bj] = cella(B), inizio = ai * N + aj, fine = bi * N + bj;
  const g = new Float64Array(N * N).fill(Infinity), da = new Int32Array(N * N).fill(-1), chiuso = new Uint8Array(N * N);
  const heap = [];
  const metti = (k, f) => { heap.push([f, k]); let i = heap.length - 1; while (i > 0){ const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const togli = () => { const top = heap[0], ult = heap.pop(); if (heap.length){ heap[0] = ult; let i = 0; for (;;){ const l = 2 * i + 1, rr = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (rr < heap.length && heap[rr][0] < heap[m][0]) m = rr; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  const h = k => Math.hypot(Math.floor(k / N) - bi, (k % N) - bj) * CELLA;
  g[inizio] = 0; metti(inizio, h(inizio));
  while (heap.length){
    const [, k] = togli();
    if (chiuso[k]) continue;
    chiuso[k] = 1;
    if (k === fine) break;
    const i = Math.floor(k / N), j = k % N;
    for (const [di, dj] of MOSSE){
      const ni = i + di, nj = j + dj;
      if (ni < 1 || nj < 1 || ni >= N - 1 || nj >= N - 1) continue;
      const v = ni * N + nj;
      if (chiuso[v]) continue;
      const len = Math.hypot(di, dj) * CELLA, s = Math.abs(Z[ni][nj] - Z[i][j]) / len;
      let c = len * (1 + 6 * Math.max(0, s - 0.1) + 40 * Math.max(0, s - 0.3));
      // vicino a un sentiero già fatto costa tanto (non si corre accanto, non si incrocia), tranne vicino ai capi
      if (occupate && occupate[v] && Math.min(Math.hypot(ni - ai, nj - aj), Math.hypot(ni - bi, nj - bj)) * CELLA > 240) c += len * (occupate[v] === 2 ? 60 : 8);
      if (g[k] + c < g[v]){ g[v] = g[k] + c; da[v] = k; metti(v, g[v] + h(v)); }
    }
  }
  if (!isFinite(g[fine])) return null;
  const celle = [];
  for (let k = fine; k !== -1; k = da[k]) celle.push(k);
  celle.reverse();
  return {costo: g[fine], celle};
}
// «tirare il filo»: tolgo i punti intermedi finché il tratto dritto non diventa più ripido di quello vero
function tira(Z, p){
  const ripido = (a, b) => {
    let m = 0;
    const d = distanza(a, b), n = Math.max(2, Math.ceil(d / 15));
    let z0 = zIn(Z, a);
    for (let k = 1; k <= n; k++){
      const q = {x: a.x + (b.x - a.x) * k / n, y: a.y + (b.y - a.y) * k / n}, z = zIn(Z, q);
      m = Math.max(m, Math.abs(z - z0) / (d / n)); z0 = z;
    }
    return m;
  };
  const out = [p[0]];
  let i = 0;
  while (i < p.length - 1){
    let j = i + 1;
    let limite = Math.max(0.12, ripido(p[i], p[i + 1]));
    for (let k = i + 2; k < p.length && k <= i + 8; k++){
      limite = Math.max(limite, ripido(p[k - 1], p[k]));
      if (ripido(p[i], p[k]) <= limite + 0.02) j = k; else break;
    }
    out.push(p[j]); i = j;
  }
  return out;
}
function zIn(Z, q){
  const fi = Math.max(0, Math.min(N - 1.001, q.x / CELLA - 0.5)), fj = Math.max(0, Math.min(N - 1.001, q.y / CELLA - 0.5));
  const i = Math.floor(fi), j = Math.floor(fj), u = fi - i, v = fj - j;
  return Z[i][j] * (1 - u) * (1 - v) + Z[i + 1][j] * u * (1 - v) + Z[i][j + 1] * (1 - u) * v + Z[i + 1][j + 1] * u * v;
}
function incrociano(s, t, nodi){
  const lontano = q => nodi.every(n => distanza(n, q) > 200);
  for (let i = 1; i < s.punti.length; i++) for (let j = 1; j < t.punti.length; j++){
    const a = s.punti[i - 1], b = s.punti[i], c = t.punti[j - 1], d = t.punti[j];
    const den = (b.x - a.x) * (d.y - c.y) - (b.y - a.y) * (d.x - c.x);
    if (!den) continue;
    const u = ((c.x - a.x) * (d.y - c.y) - (c.y - a.y) * (d.x - c.x)) / den, v = ((c.x - a.x) * (b.y - a.y) - (c.y - a.y) * (b.x - a.x)) / den;
    if (u > 0 && u < 1 && v > 0 && v < 1 && lontano({x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u})) return true;
  }
  return false;
}
// più morbido: tre passate di Chaikin, i capi restano fermi
function liscia(p){
  for (let t = 0; t < 3; t++){
    const q = [p[0]];
    for (let i = 0; i < p.length - 1; i++){
      const a = p[i], b = p[i + 1];
      if (i > 0) q.push({x: a.x * 0.75 + b.x * 0.25, y: a.y * 0.75 + b.y * 0.25});
      if (i < p.length - 2) q.push({x: a.x * 0.25 + b.x * 0.75, y: a.y * 0.25 + b.y * 0.75});
    }
    q.push(p.at(-1));
    p = q;
  }
  return p;
}

// ------------------------------------------------------------------ tratte e percorsi
export function tratta(es, s, daNodo){
  const avanti = s.a === daNodo;
  const punti = avanti ? s.punti : s.punti.slice().reverse();
  return {sentiero: s, da: es.nodi[daNodo], a: es.nodi[avanti ? s.b : s.a], punti, lunghezza: s.lunghezza, su: avanti ? s.su : s.giu, giu: avanti ? s.giu : s.su};
}
export const tempoTratta = t => minuti(t.lunghezza, t.su, t.giu);
// i sentieri che partono da un luogo
export const daQui = (es, id) => es.sentieri.filter(s => s.a === id || s.b === id);
// il percorso più veloce da un luogo a un altro (Dijkstra sui sentieri)
export function percorso(es, daId, aId, {senza = null} = {}){
  const tempo = es.nodi.map(() => Infinity), prima = es.nodi.map(() => null), fatto = es.nodi.map(() => false);
  tempo[daId] = 0;
  for (;;){
    let u = -1;
    for (let i = 0; i < es.nodi.length; i++) if (!fatto[i] && tempo[i] < Infinity && (u < 0 || tempo[i] < tempo[u])) u = i;
    if (u < 0 || u === aId) break;
    fatto[u] = true;
    for (const s of daQui(es, u)){
      if (senza && senza.includes(s.id)) continue;
      const t = tratta(es, s, u), v = t.a.id, nt = tempo[u] + tempoTratta(t);
      if (nt < tempo[v]){ tempo[v] = nt; prima[v] = t; }
    }
  }
  if (!prima[aId] && daId !== aId) return null;
  const tratte = [];
  for (let v = aId; v !== daId; v = prima[v].da.id) tratte.unshift(prima[v]);
  return tratte;
}

// ------------------------------------------------------------------ la carta
const ROSSO = "#c62828";
const TRATTI = {mulattiera: "40 14", sentiero: "26 16", traccia: "6 14"};
// evidenzia: [{punti, colore}] linee da mettere in risalto sotto i sentieri; segni: SVG in più (in metri, y già girata)
export function cartaSvg(es, {evidenzia = [], segni = "", numeri = true, nomi = true, sopra = "", curve = true} = {}){
  const L = es.lato, Y = y => L - y, f = v => Math.round(v * 10) / 10;
  const linea = pts => pts.map((p, i) => `${i ? "L" : "M"}${f(p.x)} ${f(Y(p.y))}`).join("");
  let s = `<svg viewBox="0 0 ${L} ${L}" class="esc-svg" role="img" aria-label="Carta dei sentieri, scala 1:25.000, nord in alto">`;
  s += `<rect width="${L}" height="${L}" fill="#fbf7ea"/>`;
  // le curve di livello si calcolano una volta sola per territorio
  if (curve && !es._iso) Object.defineProperty(es, "_iso", {value: isoipseSvg(es.ril, {Y, equi: EQUI, lato: L, passo: 40, spessore: 3.2, maestre: 100})});
  if (curve) s += es._iso; // curve: false → una carta senza curve di livello (solo sentieri e luoghi)
  for (const e of evidenzia) s += `<path d="${linea(e.punti)}" fill="none" stroke="${e.colore || "#ffd34d"}" stroke-width="${e.largo || 34}" stroke-opacity="${e.opacita ?? 0.6}" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (const t of es.sentieri) s += `<path d="${linea(t.punti)}" fill="none" stroke="${ROSSO}" stroke-width="${t.tipo === "mulattiera" ? 11 : 8}" stroke-dasharray="${TRATTI[t.tipo]}" stroke-linejoin="round"/>`;
  if (numeri) for (const t of es.sentieri){
    const p = puntoA(t.punti, t.lunghezza * 0.42), w = 30 + 26 * t.numero.length;
    s += `<g transform="translate(${f(p.x)} ${f(Y(p.y))})"><rect x="${-w / 2}" y="-34" width="${w}" height="64" rx="10" fill="#fff" stroke="${ROSSO}" stroke-width="5"/><text y="16" font-size="48" font-weight="700" text-anchor="middle" fill="${ROSSO}" font-family="system-ui,sans-serif">${t.numero}</text></g>`;
  }
  for (const n of es.nodi){
    s += `<text x="${f(n.x)}" y="${f(Y(n.y) + 26)}" font-size="76" text-anchor="middle">${n.icona}</text>`;
    // il nome non esce dalla carta: vicino ai bordi si allinea a destra o a sinistra
    const anc = n.x < 520 ? "start" : n.x > L - 520 ? "end" : "middle", nx = anc === "start" ? n.x - 40 : anc === "end" ? n.x + 40 : n.x;
    const ny = Y(n.y) > L - 170 ? Y(n.y) - 62 : Y(n.y) + 96;
    if (nomi) s += `<text x="${f(nx)}" y="${f(ny)}" font-size="50" font-weight="700" text-anchor="${anc}" fill="#26241f" stroke="#fbf7ea" stroke-width="12" paint-order="stroke" font-family="system-ui,sans-serif">${n.nome} <tspan font-weight="400">${n.quota}</tspan></text>`;
  }
  s += segni;
  // nord, scala, equidistanza
  s += `<g font-family="system-ui,sans-serif" fill="#26241f"><path d="M${L - 110} 230 L${L - 80} 130 L${L - 50} 230 L${L - 80} 205 Z" fill="${ROSSO}"/><text x="${L - 80}" y="110" font-size="56" font-weight="700" text-anchor="middle">N</text>
    <rect x="80" y="${L - 120}" width="250" height="22" fill="#26241f"/><rect x="330" y="${L - 120}" width="250" height="22" fill="#fff" stroke="#26241f" stroke-width="4"/>
    <text x="80" y="${L - 140}" font-size="44">0</text><text x="330" y="${L - 140}" font-size="44" text-anchor="middle">250</text><text x="580" y="${L - 140}" font-size="44" text-anchor="middle">500 m</text>
    <text x="80" y="${L - 50}" font-size="44">1:25.000${curve ? ` · curve ogni ${EQUI} m` : ""}</text></g>`;
  return s + sopra + `</svg>`;
}

// segni sulla carta (in metri, y verso l'alto): un'etichetta con emoji, una linea
export const segnoTesto = (es, p, testo, {size = 70, dy = 24} = {}) => `<text x="${p.x.toFixed(1)}" y="${(es.lato - p.y + dy).toFixed(1)}" font-size="${size}" text-anchor="middle" pointer-events="none">${testo}</text>`;
export const segnoLinea = (es, punti, {colore = "#ef6c00", largo = 12, tratto = "", punto = false} = {}) =>
  `<path d="${punti.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${(es.lato - p.y).toFixed(1)}`).join("")}" fill="none" stroke="${colore}" stroke-width="${largo}" stroke-linecap="round" stroke-linejoin="round"${tratto ? ` stroke-dasharray="${tratto}"` : ""} pointer-events="none"/>` +
  (punto ? punti.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${(es.lato - p.y).toFixed(1)}" r="${largo * 1.3}" fill="${colore}" pointer-events="none"/>`).join("") : "");
export const segnoCerchio = (es, p, {r = 60, colore = "#2e7d32", largo = 10} = {}) => `<circle cx="${p.x.toFixed(1)}" cy="${(es.lato - p.y).toFixed(1)}" r="${r}" fill="none" stroke="${colore}" stroke-width="${largo}" pointer-events="none"/>`;
// minuti scritti come sui cartelli: «1 h 15'», «40'»
export const orette = m => { const t = Math.max(5, Math.round(m / 5) * 5), h = Math.floor(t / 60), mm = t % 60; return h ? `${h} h${mm ? ` ${String(mm).padStart(2, "0")}'` : ""}` : `${mm}'`; };
export const orario = m => { const t = Math.round(m), h = Math.floor(t / 60) % 24; return `${h}:${String(t % 60).padStart(2, "0")}`; };

// la carta con lo zoom (dita, rotellina, + −) e lo spostamento con un dito, anche senza schermo intero; il pulsante ⛶
// mette la carta a schermo intero. onTocco riceve i metri. Sopra la carta (anche a schermo intero) ci sono:
// .esc-info (una scritta, in alto) e .esc-comandi (pulsanti, in basso), che riempie chi usa la carta.
// inquadra: punti (in metri) da far vedere bene all'inizio: la carta parte ingrandita su di loro.
export function vistaCarta(el, es, {onTocco = null, inquadra = null, ...opz} = {}){
  el.innerHTML = `<div class="esc-box"><div class="esc-dentro">${cartaSvg(es, opz)}</div>
      <button type="button" class="btn piccolo esc-schermo zp-libero" aria-label="Carta a schermo intero" title="Carta a schermo intero">⛶</button>
      <div class="esc-info zp-libero" aria-live="polite"></div><div class="esc-comandi zp-libero"></div></div>`;
  const box = el.querySelector(".esc-box"), dentro = el.querySelector(".esc-dentro");
  const metri = e => {
    const svg = dentro.querySelector("svg"), pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(svg.getScreenCTM().inverse());
    return {x: q.x, y: es.lato - q.y};
  };
  // v.lascia(e): chi usa la carta (per esempio il curvimetro) può tenersi un dito che cade su una sua presa: allora
  // quel dito non sposta la carta e non conta come tocco.
  const v = {lascia: null};
  const zp = zoomPan(box, dentro, {onTocco: onTocco ? e => onTocco(metri(e)) : null, lasciaUnDito: e => (v.lascia ? v.lascia(e) : false)});
  // all'inizio: ingrandita sui punti che contano (il contenuto è quadrato, largo quanto il riquadro)
  const vai = () => {
    if (!inquadra || !inquadra.length) return zp.adatta();
    const xs = inquadra.map(p => p.x), ys = inquadra.map(p => p.y), lx = Math.max(...xs) - Math.min(...xs), ly = Math.max(...ys) - Math.min(...ys);
    const k = box.clientWidth / es.lato, scala = Math.min(3.5, Math.max(1, es.lato / (Math.max(lx, ly) + 900)));
    zp.inquadra(((Math.max(...xs) + Math.min(...xs)) / 2) * k, (es.lato - (Math.max(...ys) + Math.min(...ys)) / 2) * k, scala);
  };
  requestAnimationFrame(vai);
  // schermo intero: solo la carta (con le sue scritte e i suoi pulsanti)
  const sch = box.querySelector(".esc-schermo"), entra = box.requestFullscreen || box.webkitRequestFullscreen;
  const attivo = () => (document.fullscreenElement || document.webkitFullscreenElement) === box;
  if (!entra) sch.hidden = true;
  sch.onclick = () => {
    try {
      if (attivo()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else { const pr = entra.call(box, {navigationUI: "hide"}); if (pr && pr.catch) pr.catch(() => {}); }
    } catch (err) {}
  };
  const cambia = () => { sch.textContent = attivo() ? "✕" : "⛶"; sch.setAttribute("aria-label", attivo() ? "Esci dallo schermo intero" : "Carta a schermo intero"); setTimeout(() => zp.applica(), 50); };
  document.addEventListener("fullscreenchange", cambia);
  document.addEventListener("webkitfullscreenchange", cambia);
  return Object.assign(v, {
    zp, metri, box,
    info: box.querySelector(".esc-info"),
    comandi: box.querySelector(".esc-comandi"),
    disegna(nuove){ dentro.innerHTML = cartaSvg(es, nuove); },
    // quanti pixel dello schermo fa un metro della carta, con lo zoom di adesso
    pxPerMetro(){ const svg = dentro.querySelector("svg"); return svg ? svg.getBoundingClientRect().width / es.lato : 1; },
  });
}
