// Sezione 2 · Missione «Indovina la parte» (in coppia, lupetti)
// Il navigatore vede una parte della bussola colorata, con il nome e a cosa serve: la descrive al compagno SENZA
// dire il nome (a cosa serve, di che colore è, dove sta). L'esploratore la tocca sulla sua bussola.
// Cinque parti; alla fine il codice risultato è sul telefono dell'esploratore.

import {generatore} from "../motore/caso.js";
import {bussolaSvg, PARTI, parte} from "../motore/bussola.js";

const GIALLO = "#ffb300", VERDE = "#43a047", ROSSO = "#e53935";
const AGO = 55; // l'ago un po' girato, così non copre la casa
const N = 5;

export function scena(codice){
  const r = generatore(`2.m1-${codice}`);
  return {sequenza: r.mescola(PARTI.map(p => p.id)).slice(0, N)};
}

export function avvia(el, api){
  const {sequenza} = scena(api.codice);
  let n = 0, errori = 0;

  if (api.ruolo === "nav"){
    const disegna = () => {
      const id = sequenza[n], p = parte(id);
      el.innerHTML = `<div class="missione">
          <div class="quiz-testa"><span>Parte ${n + 1} di ${N}</span><span>Codice ${api.codice}</span></div>
          <p class="domanda">Descrivi al compagno la parte <b>colorata di giallo</b> (quella evidenziata), ma <b>senza dire il suo nome</b>! Lui la deve toccare sulla sua bussola.</p>
          <div class="bussola-grande">${bussolaSvg({ago: AGO, colori: {[id]: GIALLO}, pulsa: id})}</div>
          <div class="msg">🤫 Solo per te: è <b>${p.nome.toLowerCase()}</b> e ${p.serve}.</div>
          <p class="hint">Puoi dire a cosa serve, di che colore è sulla bussola vera, dove si trova («in alto», «al centro», «sul bordo»…).</p>
          <p class="centro"><button class="btn primario grande-btn" id="fatto">✅ L'ha trovata: prossima</button></p>
        </div>`;
      el.querySelector("#fatto").onclick = () => {
        n++;
        if (n < N) disegna();
        else api.chiediRisultato(el, "Ultima parte trovata! Ora sul telefono dell'esploratore compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.");
      };
    };
    return disegna();
  }

  // esploratore
  let bloccato = false;
  const disegna = (colori = {}) => {
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Parte ${Math.min(n + 1, N)} di ${N}</span><span>Codice ${api.codice}</span></div>
        <p class="domanda">Ascolta il navigatore: ti descrive una parte della bussola. <b>Toccala</b> sul disegno.</p>
        <div class="bussola-grande">${bussolaSvg({ago: AGO, parti: true, colori})}</div>
        <div id="esito" aria-live="polite"></div>
      </div>`;
    el.querySelectorAll("[data-parte]").forEach(x => x.addEventListener("click", e => {
      e.stopPropagation();
      if (bloccato) return;
      const scelta = x.dataset.parte, id = sequenza[n];
      if (scelta === id){
        bloccato = true;
        disegna({[id]: VERDE});
        el.querySelector("#esito").innerHTML = `<div class="msg bene">✅ Giusto: è ${parte(id).nome.toLowerCase()}! Dillo al navigatore.</div>`;
        setTimeout(() => {
          n++; bloccato = false;
          if (n >= N){
            const stelle = errori === 0 ? 3 : errori <= 2 ? 2 : 1;
            return api.fine({stelle, superato: true, messaggio: errori ? `Hai toccato la parte sbagliata ${errori} ${errori === 1 ? "volta" : "volte"}.` : "Nessun errore!"});
          }
          disegna();
          el.querySelector("#esito").innerHTML = `<div class="msg">Ascolta la prossima parte.</div>`;
        }, 1400);
      } else {
        errori++;
        disegna({[scelta]: ROSSO});
        el.querySelector("#esito").innerHTML = `<div class="msg avviso">❌ Non è questa. Chiedi al navigatore di spiegarla ancora.</div>`;
        setTimeout(() => { if (!bloccato) disegna(); }, 1100);
      }
    }));
  };
  disegna();
}
