// Sezione 1 · Allenamento «Da direzione a gradi» (da soli)
// Tre tipi di domanda, sempre più difficili:
//   tocca  «Tocca il sud-est» sulla rosa
//   gradi  «Quanti gradi è l'ovest?»
//   nome   «Che direzione è 135°?»

import {casuale} from "../motore/caso.js";
import {DIREZIONI, CARDINALI, perGradi, punto} from "../motore/direzioni.js";

const N_DOMANDE = 10;
const INTERMEDI = DIREZIONI.filter(d => d.gradi % 90);

function preparaDomande(r){
  const q = [];
  for (const d of r.mescola(CARDINALI).slice(0, 3)) q.push({tipo: "tocca", d});
  for (const d of r.mescola(INTERMEDI).slice(0, 2)) q.push({tipo: "tocca", d});
  q.push({tipo: "gradi", d: r.scegli(CARDINALI)});
  for (const d of r.mescola(INTERMEDI).slice(0, 2)) q.push({tipo: "gradi", d});
  for (const d of r.mescola(DIREZIONI).slice(0, 2)) q.push({tipo: "nome", d});
  // opzioni per le domande a scelta
  for (const x of q) if (x.tipo !== "tocca"){
    const altre = r.mescola(DIREZIONI.filter(k => k !== x.d)).slice(0, 3);
    x.opzioni = [x.d, ...altre].sort((a, b) => a.gradi - b.gradi);
  }
  return q;
}

export function avvia(el, api){
  const r = casuale(), domande = preparaDomande(r);
  let i = 0, giuste = 0;

  function rosa(d, scelta){
    const fatto = scelta !== undefined;
    let s = `<svg viewBox="-120 -120 240 240" class="rosa-svg" role="img" aria-label="Rosa dei venti">`;
    s += `<circle r="104" fill="#fffdf7" stroke="#26241f" stroke-width="1.2"/>`;
    s += `<path d="M0 -70 L8 -8 L0 0 L-8 -8Z" fill="#c62828"/><path d="M0 70 L8 8 L0 0 L-8 8Z" fill="#26241f"/><path d="M70 0 L8 8 L0 0 L8 -8Z" fill="#26241f"/><path d="M-70 0 L-8 8 L0 0 L-8 -8Z" fill="#26241f"/>`;
    s += `<text x="0" y="-80" font-size="13" font-weight="700" text-anchor="middle" fill="#c62828">N</text>`;
    for (const k of DIREZIONI){
      const p = punto(k.gradi, 90), giusta = k === d;
      const col = !fatto ? "#f3eee0" : giusta ? "#7fd18f" : k === scelta ? "#f19a94" : "#f3eee0";
      s += `<circle class="punto${fatto ? "" : " attiva"}" data-g="${k.gradi}" cx="${p.x}" cy="${p.y}" r="15" fill="${col}" stroke="#26241f" stroke-width="1.3"/>`;
      if (fatto && giusta) s += `<text x="${p.x}" y="${p.y + 4}" font-size="10" font-weight="700" text-anchor="middle" pointer-events="none">${k.sigla}</text>`;
    }
    return s + `</svg>`;
  }

  function disegna(scelta){
    const q = domande[i], fatto = scelta !== undefined, ok = scelta === q.d;
    let corpo, testo;
    if (q.tipo === "tocca"){
      testo = `Tocca il punto <b>${q.d.nome.toUpperCase()}</b> sulla rosa dei venti.`;
      corpo = rosa(q.d, scelta);
    } else {
      testo = q.tipo === "gradi" ? `Quanti gradi è il <b>${q.d.nome}</b>?` : `Che direzione è <b>${q.d.gradi}°</b>?`;
      corpo = `<div class="scelte">${q.opzioni.map(o => {
        const cls = !fatto ? "" : o === q.d ? "giusta" : o === scelta ? "sbagliata" : "";
        return `<button class="btn scelta ${cls}" data-g="${o.gradi}" ${fatto ? "disabled" : ""}>${q.tipo === "gradi" ? o.gradi + "°" : o.nome}</button>`;
      }).join("")}</div>`;
    }
    const spiega = q.tipo === "tocca" ? `Il ${q.d.nome} è qui, ${q.d.gradi % 90 ? "a metà tra due punti cardinali" : "su uno dei quattro bracci grandi"}.`
      : `Il ${q.d.nome} è ${q.d.gradi}°: si parte da nord (0°) e si gira in senso orario.`;
    el.innerHTML = `<div class="quiz">
        <div class="quiz-testa"><span>Domanda ${i + 1} di ${N_DOMANDE}</span><span>${"●".repeat(i)}${"○".repeat(N_DOMANDE - i)}</span></div>
        <p class="domanda">${testo}</p>${corpo}
        ${fatto ? `<div class="msg ${ok ? "bene" : "avviso"}">${ok ? "✅ Giusto! " : "❌ Non proprio. "}${spiega}</div>
          <p class="centro"><button class="btn primario grande-btn" id="avanti">${i + 1 < N_DOMANDE ? "Avanti →" : "Vedi il risultato"}</button></p>` : ""}
      </div>`;
    if (!fatto) el.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { const k = perGradi(Number(b.dataset.g)); if (k === q.d) giuste++; disegna(k); });
    else el.querySelector("#avanti").onclick = () => {
      i++;
      if (i < N_DOMANDE) return disegna();
      const stelle = giuste === 10 ? 3 : giuste >= 8 ? 2 : giuste >= 7 ? 1 : 0;
      api.fine({stelle, superato: giuste >= 7, messaggio: `Hai risposto giusto a ${giuste} domande su ${N_DOMANDE}.${giuste < 7 ? " Ne servono almeno 7." : ""}`});
    };
  }
  disegna();
}
