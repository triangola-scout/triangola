// Sezione 3 · Allenamento «Dov'è il nord? Il sole e l'ombra» (da soli)
// (Fino alla 0.19 era il primo allenamento della sezione 1: dalla 0.20.0 i lupetti vedono solo dove sorge e tramonta
// il sole, «1-sole.js»; questo è per il reparto.)
// Domande 1–4: si vede il sole e l'ora. Domande 5–8: si vede solo l'ombra.
// Si tocca la freccia che punta a nord.

import {casuale} from "../motore/caso.js";
import {norm, punto} from "../motore/direzioni.js";

const MOMENTI = [
  {nome: "mattina", ora: "🕗 Ore 8 · mattina", sole: 90},
  {nome: "mezzogiorno", ora: "🕛 Mezzogiorno", sole: 180},
  {nome: "sera", ora: "🕕 Ore 18 · sera", sole: 270},
];
const SPIEGA_SOLE = {
  mattina: "Al mattino il sole è a <b>est</b>. Se guardi il sole, il nord è alla tua <b>sinistra</b>.",
  mezzogiorno: "A mezzogiorno il sole è a <b>sud</b>. Il nord è dalla parte opposta: <b>dietro di te</b>.",
  sera: "La sera il sole è a <b>ovest</b>. Se guardi il sole, il nord è alla tua <b>destra</b>.",
};
const SPIEGA_OMBRA = {
  mattina: "L'ombra va dalla parte opposta del sole. Al mattino punta a <b>ovest</b>: guardando lungo l'ombra, il nord è alla tua <b>destra</b>.",
  mezzogiorno: "L'ombra va dalla parte opposta del sole. A mezzogiorno punta proprio a <b>nord</b>!",
  sera: "L'ombra va dalla parte opposta del sole. La sera punta a <b>est</b>: guardando lungo l'ombra, il nord è alla tua <b>sinistra</b>.",
};
const N_DOMANDE = 8;

function svgNord(d, scelta){
  const fatto = scelta !== undefined;
  let s = `<svg viewBox="-120 -120 240 240" class="nord-svg" role="img" aria-label="Un ragazzo visto dall'alto">`;
  s += `<circle r="112" fill="#a8c98a"/><circle r="112" fill="none" stroke="#7d9e62" stroke-width="2"/>`;
  if (d.ombra){
    const p = punto(d.schermo, 40);
    s += `<line x1="0" y1="0" x2="${p.x}" y2="${p.y}" stroke="#3d4a31" stroke-width="15" stroke-linecap="round" opacity=".6"/>`;
  } else {
    const p = punto(d.schermo, 100);
    s += `<circle cx="${p.x}" cy="${p.y}" r="13" fill="#ffd34d"/><text x="${p.x}" y="${p.y + 8}" font-size="22" text-anchor="middle">☀️</text>`;
  }
  s += `<text x="0" y="11" font-size="30" text-anchor="middle">🧒</text>`;
  for (const a of [0, 90, 180, 270]){
    const p = punto(a, 66), giusta = a === d.nord;
    const col = !fatto ? "#fffdf7" : giusta ? "#7fd18f" : a === scelta ? "#f19a94" : "#fffdf7";
    s += `<g class="freccia${fatto ? "" : " attiva"}" data-a="${a}" transform="translate(${p.x} ${p.y}) rotate(${a})">
        <circle r="20" fill="${col}" stroke="#26241f" stroke-width="1.5"/>
        <path d="M0 -12 L9 4 L3 2 L3 12 L-3 12 L-3 2 L-9 4 Z" fill="#26241f"/></g>`;
  }
  s += `</svg>`;
  return s;
}

// Una domanda per la prova finale della sezione 3 (formato di eseguiQuiz): sole o ombra, a un'ora a caso.
export function domandaNord(r, ombra){
  const m = r.scegli(MOMENTI), schermo = r.scegli([0, 90, 180, 270]);
  const d = {m, schermo, ombra, nord: norm(schermo - (ombra ? m.sole + 180 : m.sole))};
  return {
    testo: `${m.ora}. ${ombra ? "Vedi solo la tua <b>ombra</b>." : "Ecco il <b>sole</b>."} Tocca la freccia che punta a <b>nord</b>.`,
    disegna(corpo, rispondi){
      corpo.innerHTML = svgNord(d);
      corpo.querySelectorAll(".freccia").forEach(g => g.onclick = () => {
        const a = Number(g.dataset.a);
        corpo.innerHTML = svgNord(d, a);
        rispondi(a === d.nord, (ombra ? SPIEGA_OMBRA : SPIEGA_SOLE)[m.nome]);
      });
    },
  };
}

export function avvia(el, api){
  const r = casuale();
  // le ore: in ognuna delle due metà (sole, ombra) mattina, mezzogiorno e sera ci sono tutte, più una a caso tra
  // mattina e sera (a caso puro capitavano spesso tre mezzogiorni di fila)
  const ore = () => r.mescola([...MOMENTI, r.scegli([MOMENTI[0], MOMENTI[2]])]);
  const giro = [...ore(), ...ore()];
  const domande = [...Array(N_DOMANDE)].map((_, i) => {
    const m = giro[i], schermo = r.scegli([0, 90, 180, 270]);
    const ombra = i >= N_DOMANDE / 2;
    // dove sta il nord sullo schermo: angolo dell'oggetto disegnato meno la sua direzione vera
    const nord = norm(schermo - (ombra ? m.sole + 180 : m.sole));
    return {m, schermo, ombra, nord};
  });
  let i = 0, giuste = 0;

  function disegna(scelta){
    const d = domande[i], fatto = scelta !== undefined;
    const s = svgNord(d, scelta);
    el.innerHTML = `<div class="quiz">
        <div class="quiz-testa"><span>Domanda ${i + 1} di ${N_DOMANDE}</span><span>${"●".repeat(i)}${"○".repeat(N_DOMANDE - i)}</span></div>
        <p class="ora">${d.m.ora}</p>
        <p class="domanda">${d.ombra ? "Vedi solo la tua <b>ombra</b>." : "Ecco il <b>sole</b>."} Tocca la freccia che punta a <b>nord</b>.</p>
        ${s}
        <div id="esito">${fatto ? `<div class="msg ${scelta === d.nord ? "bene" : "avviso"}">${scelta === d.nord ? "✅ Giusto! " : "❌ Non proprio. "}${(d.ombra ? SPIEGA_OMBRA : SPIEGA_SOLE)[d.m.nome]}</div>
          <p class="centro"><button class="btn primario grande-btn" id="avanti">${i + 1 < N_DOMANDE ? "Avanti →" : "Vedi il risultato"}</button></p>` : ""}</div>
      </div>`;
    if (!fatto) el.querySelectorAll(".freccia").forEach(g => g.onclick = () => { const a = Number(g.dataset.a); if (a === d.nord) giuste++; disegna(a); });
    else el.querySelector("#avanti").onclick = () => {
      i++;
      if (i < N_DOMANDE) return disegna();
      const stelle = giuste === 8 ? 3 : giuste >= 6 ? 2 : giuste >= 5 ? 1 : 0;
      api.fine({stelle, superato: giuste >= 5, messaggio: `Hai risposto giusto a ${giuste} domande su ${N_DOMANDE}.${giuste < 5 ? " Ne servono almeno 5." : ""}`});
    };
  }
  disegna();
}
