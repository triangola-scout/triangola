// Sezione 3 · Allenamento «L'ombra del bastone» (da soli)
// Il metodo del bastone: pianti un bastone, segni la punta dell'ombra (1), aspetti 15–20 minuti e la segni di nuovo
// (2). La punta dell'ombra si sposta da ovest verso est: la riga dal segno 1 al segno 2 punta a est, e il nord è a
// sinistra guardando lungo la riga. Domande con il disegno visto dall'alto (girato a caso) e domande a parole.

import {casuale} from "../motore/caso.js";
import {eseguiQuiz, domandaScelta} from "../motore/quiz.js";
import {norm, punto} from "../motore/direzioni.js";

const NOMI = {0: "nord", 90: "est", 180: "sud", 270: "ovest"};

// il disegno: «giro» è dove sta il nord sullo schermo; le frecce sono sempre in alto, a destra, in basso, a sinistra
function svgBastone(d, scelta){
  const fatto = scelta !== undefined;
  // il segno 1 a nord-ovest del bastone (al mattino l'ombra va verso ovest-nord-ovest), il 2 spostato verso est
  const p1 = punto(d.giro + 300, 66), e = punto(d.giro + 90, 44), p2 = {x: p1.x + e.x, y: p1.y + e.y};
  let s = `<svg viewBox="-120 -120 240 240" class="nord-svg" role="img" aria-label="Il bastone e i due segni della punta dell'ombra, visti dall'alto">`;
  s += `<circle r="112" fill="#d8c79c"/><circle r="112" fill="none" stroke="#b7a271" stroke-width="2"/>`;
  s += `<line x1="0" y1="0" x2="${p2.x}" y2="${p2.y}" stroke="#3d4a31" stroke-width="5" stroke-linecap="round" opacity=".45"/>`;
  s += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#26241f" stroke-width="2" stroke-dasharray="5 4"/>`;
  for (const [p, t] of [[p1, "1"], [p2, "2"]]) s += `<circle cx="${p.x}" cy="${p.y}" r="9" fill="#fffdf7" stroke="#26241f" stroke-width="1.5"/><text x="${p.x}" y="${p.y + 4.5}" font-size="12" font-weight="700" text-anchor="middle" font-family="system-ui,sans-serif">${t}</text>`;
  s += `<circle r="6" fill="#7a4e1d" stroke="#26241f" stroke-width="1.5"/>`;
  for (const a of [0, 90, 180, 270]){
    const p = punto(a, 92), giusta = a === d.giusta;
    const col = !fatto ? "#fffdf7" : giusta ? "#7fd18f" : a === scelta ? "#f19a94" : "#fffdf7";
    s += `<g class="freccia${fatto ? "" : " attiva"}" data-a="${a}" transform="translate(${p.x} ${p.y}) rotate(${a})">
        <circle r="17" fill="${col}" stroke="#26241f" stroke-width="1.5"/>
        <path d="M0 -10 L8 3 L3 1.5 L3 10 L-3 10 L-3 1.5 L-8 3 Z" fill="#26241f"/></g>`;
  }
  return s + `</svg>`;
}

// «Tocca la freccia che punta a …»: nord o est (o sud, ovest)
export function domandaBastone(r, cosa = r.scegli([0, 90, 0, 90, 180, 270])){
  const giro = r.scegli([0, 90, 180, 270]);
  const d = {giro, giusta: norm(giro + cosa)};
  const spiega = {
    90: "La punta dell'ombra va da ovest a est: dal segno 1 al segno 2 la riga punta a <b>est</b>.",
    0: "Dal segno 1 al segno 2 la riga punta a est. Guardando verso est, il <b>nord</b> è a sinistra.",
    180: "Dal segno 1 al segno 2 la riga punta a est. Guardando verso est, il <b>sud</b> è a destra.",
    270: "Il segno 1 è a <b>ovest</b>: la punta dell'ombra parte da lì e va verso est.",
  }[cosa];
  return {
    testo: `Hai segnato la punta dell'ombra (1), aspettato un quarto d'ora e segnato di nuovo (2). Tocca la freccia che punta a <b>${NOMI[cosa]}</b>.`,
    disegna(corpo, rispondi){
      corpo.innerHTML = svgBastone(d);
      corpo.querySelectorAll(".freccia").forEach(g => g.onclick = () => {
        const a = Number(g.dataset.a);
        corpo.innerHTML = svgBastone(d, a);
        rispondi(a === d.giusta, spiega);
      });
    },
  };
}

export const PAROLE_BASTONE = [
  {testo: "Nel metodo del bastone, il <b>primo</b> segno della punta dell'ombra è…", opzioni: [{t: "A ovest", ok: true}, {t: "A est"}, {t: "A nord"}, {t: "A sud"}],
    spiega: "Il sole va da est a ovest, quindi l'ombra (che sta dall'altra parte) si sposta da ovest a est: il primo segno è a <b>ovest</b>."},
  {testo: "Quanto aspetti tra il primo e il secondo segno?", opzioni: [{t: "Un quarto d'ora, venti minuti", ok: true}, {t: "Un minuto"}, {t: "Tre ore"}, {t: "Un giorno intero"}],
    spiega: "In 15–20 minuti la punta dell'ombra si sposta abbastanza da vedere la riga, e il sole non è cambiato troppo."},
  {testo: "Il cielo è tutto coperto e non c'è ombra. Il metodo del bastone…", opzioni: [{t: "Non si può usare", ok: true}, {t: "Funziona lo stesso"}, {t: "Funziona solo a mezzogiorno"}, {t: "Funziona meglio"}],
    spiega: "Serve l'ombra, quindi serve il sole. Senza sole: la bussola, o le stelle di notte."},
  {testo: "Perché è meglio un bastone ben dritto, su un terreno piatto?", opzioni: [{t: "Così l'ombra è netta e la riga è giusta", ok: true}, {t: "Così il bastone non si vede"}, {t: "Non importa"}, {t: "Così l'ombra non si muove"}],
    spiega: "Con il bastone storto o il terreno in pendenza la punta dell'ombra si sposta in modo strano e la riga viene sbagliata."},
];

export function avvia(el, api){
  const r = casuale();
  const disegni = r.mescola([domandaBastone(r, 90), domandaBastone(r, 0), domandaBastone(r, r.scegli([180, 270])), domandaBastone(r, r.scegli([0, 90]))]);
  const parole = r.mescola(PAROLE_BASTONE).slice(0, 2).map(q => domandaScelta(r, q));
  eseguiQuiz(el, api, {domande: [...disegni.slice(0, 2), ...parole, ...disegni.slice(2)], minimo: 4});
}
