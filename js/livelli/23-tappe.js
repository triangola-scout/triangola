// Sezione 23 · Allenamento «Tappe e bivi» (da soli)
// Sulla carta c'è il percorso (in giallo) dal punto di partenza alla meta, su più sentieri. Prima si toccano le
// tappe: i luoghi in cui il percorso passa da un sentiero a un altro o tocca un posto importante (bivio, fonte,
// rifugio…). Poi, per ogni tappa, il punto di controllo del bivio: quale sentiero prendi lì?

import {casuale} from "../motore/caso.js";
import {eseguiQuiz} from "../motore/quiz.js";
import {creaEscursione, vistaCarta, percorso, daQui, distanza, segnoTesto, segnoCerchio} from "../motore/escursione.js";

// un percorso con almeno tre tratte (quindi almeno due tappe in mezzo)
export function percorsoLungo(r){
  for (let k = 0; k < 40; k++){
    const es = creaEscursione(String(r()));
    const coppie = [];
    for (const a of es.nodi) for (const b of es.nodi) if (a.id < b.id){ const p = percorso(es, a.id, b.id); if (p && p.length >= 3) coppie.push(p); }
    if (coppie.length){ const p = r.scegli(coppie); return {es, tratte: r() < 0.5 ? p : invertito(es, p)}; }
  }
  throw new Error("percorsoLungo");
}
function invertito(es, p){ return percorso(es, p.at(-1).a.id, p[0].da.id) || p; }

function domanda(r){
  const {es, tratte} = percorsoLungo(r);
  const partenza = tratte[0].da, meta = tratte.at(-1).a, tappe = tratte.slice(0, -1).map(t => t.a);
  const tutti = tratte.flatMap(t => t.punti);
  return {
    testo: `Il percorso in giallo va da 🏁 <b>${partenza.nome}</b> a 🚩 <b>${meta.nome}</b>. <b>Tocca le tappe</b>: i luoghi dove cambi sentiero o dove passi da un posto importante. Poi decidi, a ogni tappa, quale sentiero prendere.`,
    disegna(corpo, rispondi){
      corpo.innerHTML = `<div class="esc-qui"></div><p class="centro"><button class="btn primario" id="fatte">✓ Ho segnato le tappe</button></p><div id="bivi"></div>`;
      const scelte = new Set();
      let fase = 1, sbagli = 0;
      const segni = () => segnoTesto(es, partenza, "🏁", {size: 80, dy: -40}) + segnoTesto(es, meta, "🚩", {size: 80, dy: -40}) +
        [...scelte].map(id => segnoCerchio(es, es.nodi[id], {r: 75, colore: "#1565c0", largo: 12})).join("");
      const vista = vistaCarta(corpo.querySelector(".esc-qui"), es, {evidenzia: [{punti: tutti}], segni: segni(), inquadra: tutti, onTocco: p => {
        if (fase !== 1) return;
        const n = es.nodi.reduce((m, q) => (distanza(q, p) < distanza(m, p) ? q : m));
        if (distanza(n, p) > 160){ sbagli++; vista.info.innerHTML = `<span>Qui non c'è una tappa: il sentiero va avanti senza bivi.</span>`; return; }
        if (n.id === partenza.id || n.id === meta.id) return;
        scelte.has(n.id) ? scelte.delete(n.id) : scelte.add(n.id);
        vista.info.innerHTML = `<span>Tappe segnate: <b>${scelte.size}</b></span>`;
        vista.disegna({evidenzia: [{punti: tutti}], segni: segni()});
      }});
      corpo.querySelector("#fatte").onclick = () => {
        fase = 2;
        corpo.querySelector("#fatte").disabled = true;
        const giuste = tappe.filter(t => scelte.has(t.id)).length, fuori = [...scelte].filter(id => !tappe.some(t => t.id === id)).length;
        const tappeOk = giuste === tappe.length && !fuori;
        vista.disegna({evidenzia: [{punti: tutti}], segni: segni() + tappe.map(t => segnoCerchio(es, t, {r: 100, colore: "#2e7d32", largo: 8})).join("")});
        // i bivi, uno per uno: quale sentiero prendi?
        const box = corpo.querySelector("#bivi");
        let i = 0, biviOk = 0;
        const prossimo = () => {
          if (i >= tappe.length){
            const ok = tappeOk && biviOk === tappe.length;
            return rispondi(ok, `${tappeOk ? "Tappe giuste" : `Le tappe erano ${tappe.length} (cerchi verdi): ${tappe.map(t => t.nome).join(", ")}${fuori ? `; ne hai segnate ${fuori} che non sono sul percorso` : ""}`}. Ai bivi hai scelto bene ${biviOk} volte su ${tappe.length}: il percorso è ${tratte.map(t => t.sentiero.numero).join(" → ")}.`);
          }
          const tp = tappe[i], giusto = tratte[i + 1].sentiero, opz = daQui(es, tp.id);
          box.innerHTML = `<p class="domanda piccola">📍 Tappa ${i + 1}: <b>${tp.nome}</b>. Arrivi dal sentiero ${tratte[i].sentiero.numero}: quale sentiero prendi per andare avanti?</p>
            <div class="scelte">${opz.map(s => `<button class="btn scelta" data-s="${s.id}"><b>${s.numero}</b></button>`).join("")}</div>`;
          box.querySelectorAll("[data-s]").forEach(b => b.onclick = () => {
            if (Number(b.dataset.s) === giusto.id) biviOk++;
            i++; prossimo();
          });
        };
        prossimo();
      };
    },
  };
}

export function avvia(el, api){
  const r = casuale();
  eseguiQuiz(el, api, {domande: [...Array(3)].map(() => domanda(r)), minimo: 2});
}
