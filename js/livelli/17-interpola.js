// Sezione 17 · Allenamento «La quota di un punto tra due curve» (da soli)
// Il punto P sta tra due curve di livello. Si suppone che tra le due curve il terreno salga in modo regolare (la
// pendenza costante, che ha questo nome nella sezione 18): allora la quota
// di P si stima con la proporzione (i triangoli simili). Con il
// righello (quello che si sposta, come negli altri livelli) si misura, lungo la linea di massima pendenza (dritti da una
// curva all'altra, passando per P): la distanza tra le due curve e quella dalla curva più bassa a P. Allora
//   quota di P = quota della curva bassa + equidistanza × (distanza da P alla curva bassa) / (distanza tra le curve).
// 5 domande: equidistanza 10 m (due volte), 25 m (due volte) e una con tre curve, dove prima si sceglie tra quali due
// sta P. Tolleranza: ±2 m con 10 m, ±4 m con 25 m. Se ne superano con 4.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz } from '../motore/quiz.js';
import { tastierino } from '../motore/tasti.js';
import { righelloConLettura } from '../motore/carta.js';

const f = (v) => (Math.round(v * 10) / 10).toString();
const cm = (x) => (Math.round(x * 10) / 100).toFixed(1).replace('.', ',');

// curve quasi parallele: stessa forma, spostate lungo la normale. th = direzione delle curve (gradi)
function scena(r, { equi, tre = false }) {
  const th = r.intero(180), u = { x: Math.cos((th * Math.PI) / 180), y: Math.sin((th * Math.PI) / 180) }, n = { x: -u.y, y: u.x };
  const passo = 18 + r.intero(14), amp = 2 + r() * 3, onda = 0.05 + r() * 0.04, fase = r() * 6;
  const quante = tre ? 3 : 2, z0 = (equi === 10 ? 600 : 1000) + equi * r.intero(20);
  const sale = r() < 0.5; // le curve salgono lungo n o al contrario
  const linee = [];
  for (let k = 0; k < quante; k++) {
    const off = (k - (quante - 1) / 2) * passo, pts = [];
    for (let s = -80; s <= 80; s += 2) {
      const w = amp * Math.sin(s * onda + fase);
      pts.push({ x: 50 + u.x * s + n.x * (off + w), y: 50 + u.y * s + n.y * (off + w) });
    }
    linee.push({ pts, z: z0 + equi * (sale ? k : quante - 1 - k), off });
  }
  // P: tra la coppia scelta, a una frazione t dalla curva bassa
  const i = tre ? r.intero(2) : 0, t = 0.15 + r() * 0.7, s = -12 + r() * 24, w = amp * Math.sin(s * onda + fase);
  const a = linee[i], b = linee[i + 1], bassa = a.z < b.z ? a : b, alta = a.z < b.z ? b : a;
  const offP = bassa.off + (alta.off - bassa.off) * t;
  const P = { x: 50 + u.x * s + n.x * (offP + w), y: 50 + u.y * s + n.y * (offP + w) };
  const piedeB = { x: 50 + u.x * s + n.x * (bassa.off + w), y: 50 + u.y * s + n.y * (bassa.off + w) };
  const piedeA = { x: 50 + u.x * s + n.x * (alta.off + w), y: 50 + u.y * s + n.y * (alta.off + w) };
  return { linee, P, t, bassa, alta, piedeB, piedeA, quota: bassa.z + equi * t, equi };
}

function svg(sc, { soluzione = false } = {}) {
  let s = `<svg viewBox="0 0 100 100" class="interpola-svg" data-scala="10000" data-x0="0" data-y1="0" role="img" aria-label="Il punto P tra le curve di livello">`;
  s += `<defs><clipPath id="taglio-int"><rect width="100" height="100"/></clipPath></defs><rect width="100" height="100" fill="#f6f1e3" stroke="#26241f" stroke-width=".5"/><g clip-path="url(#taglio-int)">`;
  for (const l of sc.linee) {
    s += `<polyline points="${l.pts.map((p) => `${f(p.x)},${f(p.y)}`).join(' ')}" fill="none" stroke="#a86b2d" stroke-width=".7"/>`;
    // la quota scritta lungo la curva, in due punti
    // due punti della curva dentro il foglio, lontani da P, per scrivere la quota
    const dentro = l.pts.map((p, j) => j).filter((j) => j < l.pts.length - 1 && l.pts[j].x > 8 && l.pts[j].x < 92 && l.pts[j].y > 8 && l.pts[j].y < 92 && Math.hypot(l.pts[j].x - sc.P.x, l.pts[j].y - sc.P.y) > 14);
    const scelti = dentro.length ? [dentro[Math.floor(dentro.length * 0.1)], dentro[Math.floor(dentro.length * 0.9)]] : [];
    for (const j of new Set(scelti)) {
      const p = l.pts[j], q = l.pts[j + 1];
      const ang = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI, giu = ang > 90 || ang < -90;
      s += `<text x="${f(p.x)}" y="${f(p.y)}" font-size="3.6" font-weight="700" fill="#a86b2d" text-anchor="middle" dominant-baseline="middle" transform="rotate(${f(giu ? ang + 180 : ang)} ${f(p.x)} ${f(p.y)})" stroke="#f6f1e3" stroke-width="1.2" paint-order="stroke">${l.z}</text>`;
    }
  }
  if (soluzione) s += `<line x1="${f(sc.piedeB.x)}" y1="${f(sc.piedeB.y)}" x2="${f(sc.piedeA.x)}" y2="${f(sc.piedeA.y)}" stroke="#2e7d32" stroke-width=".6" stroke-dasharray="1.5 1"/>`;
  s += `<circle cx="${f(sc.P.x)}" cy="${f(sc.P.y)}" r="1.3" fill="#c62828" stroke="#fff" stroke-width=".4"/><text x="${f(sc.P.x + 2)}" y="${f(sc.P.y - 2)}" font-size="4.5" font-weight="700" fill="#c62828" stroke="#fff" stroke-width="1" paint-order="stroke">P</text>`;
  return s + `</g><g class="misura"></g></svg>`;
}

function domanda(r, opz) {
  const sc = scena(r, opz), tol = opz.equi === 10 ? 2 : 4;
  return {
    testo: `${opz.tre ? 'Ci sono tre curve: prima guarda tra quali due sta P. ' : ''}Le curve sono ogni <b>${opz.equi} m</b>. Che <b>quota</b> ha il punto <b>P</b>? Con il 📏 righello misura, dritto da una curva all'altra passando per P, la distanza <b>tra le due curve</b> e quella <b>dalla curva più bassa a P</b>. Poi fai la proporzione: tra due curve il terreno si considera <b>regolare</b>, senza gradini né buche.`,
    disegna(corpo, rispondi) {
      corpo.innerHTML = `<div class="interpola-box">${svg(sc)}</div><p class="centro righello-letta"></p><p class="hint centro">Quota di P = quota della curva bassa + ${opz.equi} × (misura fino a P) ÷ (misura tra le curve)</p><div class="tastiera-box"></div>`;
      righelloConLettura(corpo.querySelector('.interpola-box svg'), corpo.querySelector('.righello-letta'), (c) => `📏 <b>${c.toFixed(1).replace('.', ',')} cm</b>`);
      tastierino(corpo.querySelector('.tastiera-box'), { cifre: 4, unita: 'm', onInvio: (n) => {
        const ok = Math.abs(n - sc.quota) <= tol, dT = Math.hypot(sc.piedeA.x - sc.piedeB.x, sc.piedeA.y - sc.piedeB.y), dP = dT * sc.t;
        corpo.querySelector('.interpola-box').innerHTML = svg(sc, { soluzione: true });
        rispondi(ok, `Tra due curve il terreno sale in modo regolare (nella sezione 18 scoprirai come si chiama). Tra le curve ${sc.bassa.z} e ${sc.alta.z} ci sono circa <b>${cm(dT)} cm</b>; da ${sc.bassa.z} a P circa <b>${cm(dP)} cm</b> (la linea verde). Triangoli simili: ${sc.bassa.z} + ${opz.equi} × ${cm(dP)} ÷ ${cm(dT)} ≈ <b>${Math.round(sc.quota)} m</b>.${ok ? '' : ` Tu hai scritto ${n} m.`}`);
      } });
    },
  };
}

export function avvia(el, api) {
  const r = casuale();
  const opz = [{ equi: 10 }, { equi: 10 }, { equi: 25 }, { equi: 25 }, { equi: r.scegli([10, 25]), tre: true }];
  eseguiQuiz(el, api, { domande: opz.map((o) => domanda(r, o)), minimo: 4 });
}
