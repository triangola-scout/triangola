// Lezione 25.9 · Allenamento «Che errore è?» (da soli)
// Un esploratore doveva andare dalla partenza alla meta con un azimut e una distanza, ma è arrivato da un'altra parte.
// Dal disegno (dove è arrivato rispetto a dove doveva) si capisce che errore ha fatto:
//   reciproco      è andato dalla parte opposta (± 180°)
//   dimenticata    girato di G: ha dimenticato l'angolo rete–magnetico
//   contrario      girato di 2G: l'ha corretto al contrario (aggiunto invece di tolto)
//   passi          la direzione è giusta ma la distanza no (doppi passi contati male, o il passo sbagliato)
//   interferenza   girato di tanti gradi, che non sono né G né 2G (c'era qualcosa di metallo vicino alla bussola)
// 6 domande, se ne superano con 5.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';

const v = (g) => ({ x: Math.sin((g * Math.PI) / 180), y: Math.cos((g * Math.PI) / 180) });
const tre = (g) => String(((Math.round(g) % 360) + 360) % 360).padStart(3, '0');
const CAUSE = {
  reciproco: 'Ha preso il reciproco: è andato dalla parte opposta',
  dimenticata: 'Ha dimenticato l\'angolo rete–magnetico',
  contrario: 'Ha corretto l\'angolo rete–magnetico al contrario',
  passi: 'Ha contato male i doppi passi (o ha il passo sbagliato)',
  interferenza: 'L\'ago era disturbato da qualcosa di metallo',
};

function svg(a, d, arrivo) {
  const S = 140, k = 110 / Math.max(d, Math.hypot(arrivo.x, arrivo.y), 1), P = (p) => ({ x: S + p.x * k, y: S - p.y * k });
  const m = P({ x: v(a).x * d, y: v(a).y * d }), q = P(arrivo);
  let s = `<svg viewBox="0 0 280 280" class="coord-svg" role="img" aria-label="Dove doveva arrivare e dove è arrivato" font-family="system-ui, sans-serif">`;
  s += `<rect x="1" y="1" width="278" height="278" rx="10" fill="#fffdf7" stroke="#e0d6c2"/>`;
  for (let x = 20; x < 280; x += 40) s += `<line x1="${x}" y1="0" x2="${x}" y2="280" stroke="#1f78c8" stroke-opacity=".18"/><line x1="0" y1="${x}" x2="280" y2="${x}" stroke="#1f78c8" stroke-opacity=".18"/>`;
  s += `<line x1="${S}" y1="${S}" x2="${m.x}" y2="${m.y}" stroke="#2e7d32" stroke-width="3" stroke-dasharray="6 5"/>`;
  s += `<line x1="${S}" y1="${S}" x2="${q.x}" y2="${q.y}" stroke="#c9581f" stroke-width="3"/>`;
  s += `<circle cx="${S}" cy="${S}" r="5" fill="#1f6fb3"/><text x="${m.x}" y="${m.y + 6}" font-size="18" text-anchor="middle">🚩</text><circle cx="${q.x}" cy="${q.y}" r="7" fill="#c9581f" stroke="#fff" stroke-width="2"/>`;
  s += `<text x="270" y="272" font-size="10" text-anchor="end" fill="#6d6a5f">verde: dove doveva andare · arancione: dove è andato</text>`;
  return s + `</svg>`;
}

function domanda(r, causa) {
  const a = 10 + r.intero(340), d = 400 + 100 * r.intero(6), G = (r() < 0.5 ? -1 : 1) * (4 + r.intero(5));
  let ang = a, dist = d;
  if (causa === 'reciproco') ang = a + 180;
  else if (causa === 'dimenticata') ang = a + G;
  else if (causa === 'contrario') ang = a + 2 * G;
  else if (causa === 'passi') dist = d * (r() < 0.5 ? 0.65 : 1.35);
  else ang = a + (r() < 0.5 ? -1 : 1) * (19 + r.intero(10)) * (Math.sign(G) || 1);
  const arrivo = { x: v(ang).x * dist, y: v(ang).y * dist };
  const giro = Math.round(((ang - a + 540) % 360) - 180);
  const descr = causa === 'passi' ? `nella direzione giusta, ma ${dist < d ? 'troppo corto' : 'troppo lungo'}: ${Math.round(dist)} m invece di ${d} m`
    : `${Math.abs(giro)}° più a ${giro > 0 ? 'destra' : 'sinistra'} della direzione giusta, dopo circa ${d} m`;
  const altre = r.mescola(Object.keys(CAUSE).filter((k) => k !== causa)).slice(0, 3);
  return domandaScelta(r, {
    testo: `Il navigatore ha misurato sulla rete <b>${tre(a)}°</b> e <b>${d} m</b>; l'angolo rete–magnetico è <b>${Math.abs(G)}° ${G > 0 ? 'est' : 'ovest'}</b>. L'esploratore è finito ${descr}. Che errore è successo?`,
    figura: svg(a, d, arrivo),
    opzioni: [{ t: CAUSE[causa], ok: true }, ...altre.map((k) => ({ t: CAUSE[k] }))],
    spiega: {
      reciproco: 'È andato proprio dalla parte opposta: <b>180°</b> di differenza. Ha preso il reciproco (o ha messo la N della ghiera, o la freccia di direzione, al contrario).',
      dimenticata: `È girato di <b>${Math.abs(G)}°</b>, quanto l'angolo rete–magnetico: ha messo sulla bussola l'angolo della carta senza correggerlo.`,
      contrario: `È girato di <b>${2 * Math.abs(G)}°</b>, il doppio dell'angolo rete–magnetico: l'ha <b>aggiunto</b> invece di toglierlo (o il contrario). Dalla carta alla bussola: est si toglie, ovest si aggiunge.`,
      passi: 'La direzione era giusta: ha sbagliato la <b>distanza</b>. Doppi passi contati male, o un passo diverso dal solito (salita, discesa, bosco, stanchezza).',
      interferenza: `È girato di ${Math.abs(giro)}°: non sono né ${Math.abs(G)}° (correzione dimenticata) né ${2 * Math.abs(G)}° (al contrario). Un errore grande e «strano» fa pensare a un <b>ago disturbato</b>: una macchina, una recinzione, il telefono vicino alla bussola.`,
    }[causa],
  });
}

export function avvia(el, api) {
  const r = casuale();
  const cause = r.mescola([...Object.keys(CAUSE), r.scegli(['dimenticata', 'contrario', 'reciproco'])]);
  eseguiQuiz(el, api, { domande: cause.map((c) => domanda(r, c)), minimo: 5 });
}
