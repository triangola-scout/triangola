// Sezione 3 · Allenamento «Trova la stella polare» (da soli)
// Un cielo di notte con il Grande Carro, girato e spostato a caso, tante stelline e cinque stelle uguali tra cui
// c'è la polare. Si prolunga di circa cinque volte il lato del carro tra le due stelle «puntatrici» (Merak → Dubhe).
// Più due domande a parole.

import {casuale} from "../motore/caso.js";
import {eseguiQuiz, domandaScelta} from "../motore/quiz.js";

// il Grande Carro (coordinate a occhio), dal timone al carro: Alkaid, Mizar, Alioth, Megrez, Phecda, Merak, Dubhe
const CARRO = [[0, 0], [1.0, -0.25], [1.8, -0.35], [2.6, -0.3], [2.75, 0.45], [3.75, 0.55], [3.85, -0.35]];
const LINEE = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]];
const W = 300, H = 240, M = 18;

// cielo: il carro girato di «a» gradi e in scala «k», poi spostato per stare dentro; la polare e 4 stelle esca
export function cielo(r){
  for (let prova = 0; prova < 200; prova++){
    const a = r() * Math.PI * 2, k = 17 + r() * 6, c = Math.cos(a), s = Math.sin(a);
    const merak = CARRO[5], dubhe = CARRO[6];
    const polare0 = [dubhe[0] + 5 * (dubhe[0] - merak[0]), dubhe[1] + 5 * (dubhe[1] - merak[1])];
    const giro = ([x, y]) => [k * (x * c - y * s), k * (x * s + y * c)];
    const tutti = [...CARRO, polare0].map(giro);
    const xs = tutti.map(p => p[0]), ys = tutti.map(p => p[1]);
    const lx = Math.max(...xs) - Math.min(...xs), ly = Math.max(...ys) - Math.min(...ys);
    if (lx > W - 2 * M || ly > H - 2 * M) continue;
    const dx = M - Math.min(...xs) + r() * (W - 2 * M - lx), dy = M - Math.min(...ys) + r() * (H - 2 * M - ly);
    const sp = ([x, y]) => ({x: x + dx, y: y + dy});
    const carro = CARRO.map(giro).map(sp), polare = sp(giro(polare0));
    // 4 stelle uguali alla polare, lontane dalla polare, dal carro e tra loro
    const esche = [];
    for (let t = 0; t < 400 && esche.length < 4; t++){
      const q = {x: M + r() * (W - 2 * M), y: M + r() * (H - 2 * M)};
      if ([polare, ...esche].some(p => Math.hypot(p.x - q.x, p.y - q.y) < 40)) continue;
      if (carro.some(p => Math.hypot(p.x - q.x, p.y - q.y) < 24)) continue;
      esche.push(q);
    }
    if (esche.length < 4) continue;
    const stelline = [...Array(55)].map(() => ({x: r() * W, y: r() * H, r: 0.5 + r() * 0.9}));
    return {carro, polare, esche, stelline};
  }
  throw new Error("cielo: nessuna disposizione");
}

function svgCielo(c, ordine, scelta){
  const fatto = scelta !== undefined;
  let s = `<svg viewBox="0 0 ${W} ${H}" class="cielo-svg" role="img" aria-label="Il cielo di notte con il Grande Carro">`;
  s += `<rect width="${W}" height="${H}" rx="10" fill="#141b33"/>`;
  for (const p of c.stelline) s += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.r.toFixed(2)}" fill="#c9d3ff" opacity=".7"/>`;
  for (const [i, j] of LINEE) s += `<line x1="${c.carro[i].x}" y1="${c.carro[i].y}" x2="${c.carro[j].x}" y2="${c.carro[j].y}" stroke="#7f8fd8" stroke-width="1" opacity=".55"/>`;
  for (const p of c.carro) s += `<circle cx="${p.x}" cy="${p.y}" r="3.2" fill="#fff8d6"/>`;
  if (fatto){
    const a = c.carro[5], b = c.polare;
    s += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#ffd34d" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  }
  ordine.forEach((p, i) => {
    const giusta = p === c.polare, col = !fatto ? "#fff8d6" : giusta ? "#7fd18f" : i === scelta ? "#f19a94" : "#fff8d6";
    s += `<g class="stella${fatto ? "" : " attiva"}" data-i="${i}"><circle cx="${p.x}" cy="${p.y}" r="16" fill="transparent"/><circle cx="${p.x}" cy="${p.y}" r="3.6" fill="${col}"/>${fatto && (giusta || i === scelta) ? `<circle cx="${p.x}" cy="${p.y}" r="9" fill="none" stroke="${col}" stroke-width="2"/>` : ""}</g>`;
  });
  return s + `</svg>`;
}

export function domandaPolare(r){
  const c = cielo(r), ordine = r.mescola([c.polare, ...c.esche]);
  return {
    testo: "È notte. Trova il <b>Grande Carro</b> e <b>tocca la stella polare</b>.",
    disegna(corpo, rispondi){
      corpo.innerHTML = svgCielo(c, ordine);
      corpo.querySelectorAll(".stella").forEach(g => g.onclick = () => {
        const i = Number(g.dataset.i);
        corpo.innerHTML = svgCielo(c, ordine, i);
        rispondi(ordine[i] === c.polare, "Prendi le due stelle in fondo al carro, quelle lontane dal timone: la riga tra loro, prolungata di circa <b>cinque volte</b>, arriva alla stella polare (in giallo il tratteggio).");
      });
    },
  };
}

export const PAROLE_POLARE = [
  {testo: "Hai trovato la stella polare. Se guardi proprio sotto di lei, verso l'orizzonte, guardi verso…", opzioni: [{t: "Nord", ok: true}, {t: "Sud"}, {t: "Est"}, {t: "Ovest"}],
    spiega: "La stella polare sta quasi esattamente sopra il <b>nord</b>, e durante la notte resta lì mentre le altre stelle le girano intorno."},
  {testo: "Per trovare la polare, di quanto prolunghi la riga tra le due stelle in fondo al Grande Carro?", opzioni: [{t: "Circa cinque volte", ok: true}, {t: "Una volta"}, {t: "Venti volte"}, {t: "Non si prolunga: la polare è nel carro"}],
    spiega: "Circa <b>cinque volte</b> la distanza tra le due stelle «puntatrici»."},
  {testo: "La stella polare è la stella più luminosa del cielo?", opzioni: [{t: "No: è una stella normale, si trova con il Grande Carro", ok: true}, {t: "Sì, sempre"}, {t: "Sì, ma solo d'estate"}, {t: "Sì, perché è vicinissima"}],
    spiega: "Non è affatto la più luminosa: per questo si cerca partendo dal Grande Carro, che si riconosce bene."},
];

export function avvia(el, api){
  const r = casuale();
  const parole = r.mescola(PAROLE_POLARE).slice(0, 2).map(q => domandaScelta(r, q));
  eseguiQuiz(el, api, {domande: [domandaPolare(r), domandaPolare(r), parole[0], domandaPolare(r), parole[1]], minimo: 4});
}
