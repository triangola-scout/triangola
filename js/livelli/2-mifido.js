// Sezione 2 · Missione «Mi fido o no?» (in coppia, lupetti)
// L'esploratore vede una situazione (la bussola vicino all'auto, al telefono, in mezzo al prato…) e la racconta.
// Il navigatore ha la lista di quello che inganna la bussola e decide: «mi fido» o «non mi fido». L'esploratore
// tocca quello che ha deciso il navigatore e scopre se era giusto. Sei situazioni, almeno due da «mi fido».

import {generatore} from "../motore/caso.js";
import {SITUAZIONI} from "./2-fidi.js";

const N = 6;

export function scena(codice){
  const r = generatore(`2.m2-${codice}`);
  const si = r.mescola(SITUAZIONI.filter(s => s.fido)).slice(0, 2), no = r.mescola(SITUAZIONI.filter(s => !s.fido)).slice(0, N - 2);
  return {situazioni: r.mescola([...si, ...no])};
}

export function avvia(el, api){
  const {situazioni} = scena(api.codice);

  if (api.ruolo === "nav"){
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Mi fido o no?</span><span>Codice ${api.codice}</span></div>
        <p class="domanda">L'esploratore ti racconta ${N} situazioni. Per ognuna, con questa lista, decidi: <b>👍 mi fido</b> o <b>👎 non mi fido</b> della bussola. Diglielo: lui tocca la tua risposta.</p>
        <div class="scheda lista-fido">
          <h4>👎 La bussola sbaglia vicino a…</h4>
          <ul>
            <li>🚗 auto, 🚧 cancelli e recinzioni di ferro, binari;</li>
            <li>📱 telefono, radio e oggetti elettronici;</li>
            <li>🔪 coltellino, chiavi, pentolino, se sono vicinissimi;</li>
            <li>⚡ fili dell'alta tensione;</li>
            <li>🧲 calamite (possono anche rovinare l'ago);</li>
            <li>↗️ e se la bussola è <b>storta</b>, l'ago si incastra.</li>
          </ul>
          <h4>👍 Puoi fidarti se…</h4>
          <ul>
            <li>la tieni <b>piatta</b>, ferma, e aspetti che l'ago si fermi;</li>
            <li>sei su un prato, su un tronco, nel bosco: legno, terra e sassi non la disturbano;</li>
            <li>ti sei allontanato di una <b>decina di passi</b> da auto e oggetti di ferro.</li>
          </ul>
        </div>
        <div id="risultato"></div>
      </div>`;
    api.chiediRisultato(el.querySelector("#risultato"), "Dopo l'ultima situazione, sul telefono dell'esploratore compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.");
    return;
  }

  // esploratore
  let n = 0, giuste = 0;
  const disegna = (scelta) => {
    const s = situazioni[n], fatto = scelta !== undefined, ok = fatto && scelta === s.fido;
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Situazione ${n + 1} di ${N}</span><span>Codice ${api.codice}</span></div>
        <p class="domanda">Leggi la situazione al navigatore. Poi tocca quello che <b>decide lui</b>.</p>
        <div class="scena-fidi" aria-hidden="true">${s.scena}</div>
        <p class="situazione"><b>${s.testo}</b></p>
        <div class="scelte"><button class="btn scelta${fatto && s.fido ? " giusta" : ""}${fatto && scelta && !s.fido ? " sbagliata" : ""}" data-f="1">👍 Mi fido</button><button class="btn scelta${fatto && !s.fido ? " giusta" : ""}${fatto && !scelta && s.fido ? " sbagliata" : ""}" data-f="0">👎 Non mi fido</button></div>
        <div id="esito" aria-live="polite">${fatto ? `<div class="msg ${ok ? "bene" : "avviso"}">${ok ? "✅ Giusto!" : "❌ Non proprio."} ${s.perche}</div>
          <p class="centro"><button class="btn primario" id="avanti">${n + 1 < N ? "Prossima situazione →" : "Vedi il risultato"}</button></p>` : ""}</div>
      </div>`;
    if (!fatto) el.querySelectorAll("[data-f]").forEach(b => b.onclick = () => {
      const sc = b.dataset.f === "1";
      if (sc === s.fido) giuste++;
      disegna(sc);
    });
    else el.querySelector("#avanti").onclick = () => {
      n++;
      if (n < N) return disegna();
      const stelle = giuste === N ? 3 : giuste >= N - 1 ? 2 : giuste >= N - 2 ? 1 : 0;
      api.fine({stelle, superato: giuste >= N - 2, messaggio: `Avete deciso giusto ${giuste} volte su ${N}.${giuste < N - 2 ? ` Ne servono almeno ${N - 2}: ripassate la lista del navigatore.` : ""}`});
    };
  };
  disegna();
}
