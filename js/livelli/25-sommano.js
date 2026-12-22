// Lezione 25.9 · Allenamento «Errori che si sommano» (da soli)
// Una marcia di quattro tratti all'azimut, con piccoli errori a caso (qualche grado di bussola, qualche per cento di
// passo). Si vede dove volevi arrivare e dove sei arrivato; poi lo stesso giro con un punto di controllo a metà.
// 5 domande, se ne superano con 3:
//   2 × «di quanto sei lontano dalla meta?» (senza controlli); 1 × «e con un controllo al ponte?»; 2 concetti.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';

const v = (g) => ({ x: Math.sin((g * Math.PI) / 180), y: Math.cos((g * Math.PI) / 180) });
const tre = (g) => String(((Math.round(g) % 360) + 360) % 360).padStart(3, '0');
const tondo = (m) => (m < 100 ? Math.round(m / 5) * 5 : Math.round(m / 10) * 10);
const segno = (x) => (x > 0 ? '+' : x < 0 ? '−' : '±') + Math.abs(x);

// il giro: quattro tratti; a ogni tratto un errore di bussola (gradi) e di passo (%)
function giro(r) {
  for (;;) {
    let az = r.intero(360), p = { x: 0, y: 0 }, q = { x: 0, y: 0 };
    const tratti = [], previsti = [p], veri = [q];
    for (let i = 0; i < 4; i++) {
      az = (az + (r() < 0.5 ? -1 : 1) * (40 + r.intero(70)) + 360) % 360;
      const m = 300 + 50 * r.intero(9), eg = (r() < 0.5 ? -1 : 1) * (1 + r.intero(4)), ep = (r() < 0.5 ? -1 : 1) * (3 + r.intero(8));
      tratti.push({ az, m, eg, ep });
      p = { x: p.x + v(az).x * m, y: p.y + v(az).y * m }; previsti.push(p);
      const mv = m * (1 + ep / 100);
      q = { x: q.x + v(az + eg).x * mv, y: q.y + v(az + eg).y * mv }; veri.push(q);
    }
    const lontano = Math.hypot(p.x - q.x, p.y - q.y);
    if (lontano > 60) return { tratti, previsti, veri, lontano };
  }
}

function svg(g, { veri = true, controllo = null } = {}) {
  const pts = [...g.previsti, ...(veri ? g.veri : [])];
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y), minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const k = 220 / Math.max(maxX - minX, maxY - minY, 1), X = (p) => 30 + (p.x - minX) * k, Y = (p) => 250 - (p.y - minY) * k;
  const linea = (l, col, tr) => `<polyline points="${l.map((p) => `${X(p).toFixed(1)},${Y(p).toFixed(1)}`).join(' ')}" fill="none" stroke="${col}" stroke-width="3" ${tr ? 'stroke-dasharray="6 5"' : ''} stroke-linejoin="round"/>`;
  let s = `<svg viewBox="0 0 280 280" class="coord-svg" role="img" aria-label="Il giro previsto e quello fatto" font-family="system-ui, sans-serif">`;
  s += `<rect x="1" y="1" width="278" height="278" rx="10" fill="#fffdf7" stroke="#e0d6c2"/>`;
  s += linea(g.previsti, '#26241f', true);
  g.previsti.slice(1, -1).forEach((p, i) => (s += `<text x="${X(p) + 6}" y="${Y(p) - 6}" font-size="10" fill="#6d6a5f">${i + 1}</text>`));
  if (veri) s += linea(g.veri, '#c9581f', false);
  if (controllo) s += linea(controllo, '#2e7d32', false) + `<text x="${X(g.previsti[2]) - 8}" y="${Y(g.previsti[2]) + 18}" font-size="16">🌉</text>`;
  s += `<circle cx="${X(g.previsti[0])}" cy="${Y(g.previsti[0])}" r="5" fill="#1f6fb3"/><text x="${X(g.previsti.at(-1))}" y="${Y(g.previsti.at(-1)) + 6}" font-size="16" text-anchor="middle">🚩</text>`;
  if (veri) s += `<circle cx="${X(g.veri.at(-1))}" cy="${Y(g.veri.at(-1))}" r="6" fill="#c9581f" stroke="#fff" stroke-width="2"/>`;
  return s + `</svg>`;
}

const tabella = (g) => `<table class="tabella-cammino"><thead><tr><th>Tratto</th><th>Azimut</th><th>Metri</th><th>Errore bussola</th><th>Errore passo</th></tr></thead><tbody>${g.tratti.map((t, i) => `<tr><td>${i + 1}</td><td>${tre(t.az)}°</td><td>${t.m}</td><td>${segno(t.eg)}°</td><td>${segno(t.ep)}%</td></tr>`).join('')}</tbody></table>`;

function quanto(r) {
  const g = giro(r), m = tondo(g.lontano);
  const altre = [tondo(m / 4), tondo(m * 3), tondo(m / 2), tondo(m * 2)].filter((x, i, a) => x !== m && a.indexOf(x) === i && x > 0).slice(0, 3);
  return {
    testo: 'Un giro di quattro tratti (tratteggiato), con questi piccoli errori. Alla fine, <b>di quanto sei lontano dalla bandiera</b>, più o meno? (Regola: 1° ≈ 17 m ogni km; gli errori di tratti diversi a volte si sommano e a volte si compensano.)',
    disegna(corpo, rispondi) {
      corpo.innerHTML = `<div class="coord-box">${svg(g, { veri: false })}</div>${tabella(g)}<div class="scelte colonna">${r.mescola([m, ...altre]).map((x) => `<button class="btn scelta" data-m="${x}">circa ${x} m</button>`).join('')}</div>`;
      corpo.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => {
        const ok = Number(b.dataset.m) === m;
        corpo.querySelectorAll('[data-m]').forEach((x) => { x.disabled = true; if (Number(x.dataset.m) === m) x.classList.add('giusta'); });
        if (!ok) b.classList.add('sbagliata');
        corpo.querySelector('.coord-box').innerHTML = svg(g);
        rispondi(ok, `Il cammino vero è quello arancione: sei finito a circa <b>${m} m</b> dalla bandiera. Pochi gradi e pochi passi per tratto, ma su ${g.tratti.reduce((s, t) => s + t.m, 0)} m di cammino senza mai controllare si sommano.`);
      }));
    },
  };
}

function conControllo(r) {
  const g = giro(r);
  // al ponte (fine del tratto 2) riconosci dove sei: riparti da lì, con gli stessi errori nei tratti 3 e 4
  let q = g.previsti[2];
  const verde = [q];
  for (const t of g.tratti.slice(2)) { const mv = t.m * (1 + t.ep / 100); q = { x: q.x + v(t.az + t.eg).x * mv, y: q.y + v(t.az + t.eg).y * mv }; verde.push(q); }
  const dopo = Math.hypot(q.x - g.previsti[4].x, q.y - g.previsti[4].y), prima = g.lontano;
  const meglio = dopo < prima;
  return domandaScelta(r, {
    testo: `Lo stesso tipo di giro. Senza controlli finisci a <b>${tondo(prima)} m</b> dalla bandiera (arancione). Ora alla fine del tratto 2 c'è un ponte 🌉: lo riconosci e riparti da lì (verde). Che cosa succede?`,
    figura: svg(g, { controllo: verde }),
    opzioni: [{ t: `Finisci a circa ${tondo(dopo)} m: ${meglio ? 'il controllo ha tolto gli errori dei primi due tratti' : 'qui gli errori dei primi tratti si compensavano, ma il controllo resta la scelta sicura'}`, ok: true }, { t: 'Finisci esattamente sulla bandiera' }, { t: 'Non cambia niente: gli errori restano' }],
    spiega: `Al ponte sai <b>esattamente</b> dove sei: gli errori dei tratti 1 e 2 spariscono e restano solo quelli dei tratti 3 e 4. Finisci a circa <b>${tondo(dopo)} m</b>${meglio ? ' invece di ' + tondo(prima) + ' m' : ''}. Più controlli = macchia più piccola.`,
  });
}

const CONCETTI = [
  { testo: 'Perché gli errori di tanti tratti di fila sono pericolosi?', opzioni: [{ t: 'Perché si sommano: dopo molti tratti senza controlli la macchia è grande', ok: true }, { t: 'Perché la bussola si scarica' }, { t: 'Non lo sono: si compensano sempre' }],
    spiega: 'A volte si compensano, ma non puoi saperlo: in media <b>crescono</b> con i tratti. Per questo si controlla appena si può.' },
  { testo: 'Quali sono buoni punti di controllo lungo il cammino?', opzioni: [{ t: 'Cose che si riconoscono sicure: un ponte, un bivio, una cima, un rudere', ok: true }, { t: 'Un albero qualunque del bosco' }, { t: 'Il punto dove pensi di essere' }],
    spiega: 'Un punto di controllo deve essere <b>sicuro</b>: sulla carta e sul terreno, senza dubbi (spuntare i punti di controllo, sezione 13).' },
];

export function avvia(el, api) {
  const r = casuale();
  eseguiQuiz(el, api, { domande: [quanto(r), quanto(r), conControllo(r), ...r.mescola(CONCETTI).map((c) => domandaScelta(r, c))], minimo: 3 });
}
