// Sezione 2 · Missione «Montiamo la bussola» (in coppia, lupetti)
// Al contrario di «Indovina la parte»: l'esploratore ha i pezzi, il navigatore le istruzioni di montaggio.
// L'esploratore vede un pezzo alla volta, colorato sulla bussola ma senza nome, e lo descrive (forma, colore, dove
// sta). Il navigatore sceglie il nome giusto dalle istruzioni: se è giusto il pezzo è montato, e si passa al
// prossimo. Sei pezzi; alla fine il codice risultato è sul telefono del navigatore.

import {generatore} from "../motore/caso.js";
import {bussolaSvg, PARTI, parte} from "../motore/bussola.js";

const GIALLO = "#ffb300", VERDE = "#43a047";
const AGO = 55;
const N = 6;

export function scena(codice){
  const r = generatore(`2.m3-${codice}`);
  return {sequenza: r.mescola(PARTI.map(p => p.id)).slice(0, N), ordine: r.mescola(PARTI.map(p => p.id))};
}

export function avvia(el, api){
  const {sequenza, ordine} = scena(api.codice);
  let n = 0;

  if (api.ruolo === "esp"){
    const disegna = () => {
      const id = sequenza[n], montati = Object.fromEntries(sequenza.slice(0, n).map(x => [x, VERDE]));
      el.innerHTML = `<div class="missione">
          <div class="quiz-testa"><span>Pezzo ${n + 1} di ${N}</span><span>Codice ${api.codice}</span></div>
          <p class="domanda">Hai tu i pezzi! <b>Descrivi</b> al navigatore il pezzo <b>colorato di giallo</b> (quello evidenziato): com'è fatto, di che colore è sulla bussola vera, dove sta. Lui ha le istruzioni e ti dice come si chiama.</p>
          <div class="bussola-grande">${bussolaSvg({ago: AGO, colori: {...montati, [id]: GIALLO}, pulsa: id})}</div>
          <p class="hint">In verde i pezzi già montati.</p>
          <p class="centro"><button class="btn primario grande-btn" id="fatto">✅ Montato: prossimo pezzo</button></p>
          <p class="hint centro">Tocca solo quando il navigatore ti dice che il pezzo è montato.</p>
        </div>`;
      el.querySelector("#fatto").onclick = () => {
        n++;
        if (n < N) disegna();
        else api.chiediRisultato(el, "Ultimo pezzo montato! Ora sul telefono del navigatore compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.");
      };
    };
    return disegna();
  }

  // navigatore: le istruzioni di montaggio
  let errori = 0, bloccato = false;
  const disegna = (msg = "") => {
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Pezzo ${Math.min(n + 1, N)} di ${N}</span><span>Codice ${api.codice}</span></div>
        <p class="domanda">Sei tu ad avere le <b>istruzioni di montaggio</b>. L'esploratore ti descrive un pezzo: tocca il suo <b>nome</b>.</p>
        <div class="scelte colonna istruzioni">${ordine.map(id => {
          const fatto = sequenza.slice(0, n).includes(id);
          return `<button class="btn scelta${fatto ? " giusta" : ""}" data-id="${id}"${fatto ? " disabled" : ""}><b>${parte(id).nome}</b><br><span class="hint">${parte(id).serve}</span></button>`;
        }).join("")}</div>
        <div id="esito" aria-live="polite">${msg}</div>
      </div>`;
    el.querySelectorAll("[data-id]:not([disabled])").forEach(b => b.onclick = () => {
      if (bloccato) return;
      if (b.dataset.id === sequenza[n]){
        bloccato = true;
        n++;
        if (n >= N){
          const stelle = errori === 0 ? 3 : errori <= 2 ? 2 : 1;
          return api.fine({stelle, superato: true, messaggio: `La bussola è montata! ${errori ? `Avete sbagliato pezzo ${errori} ${errori === 1 ? "volta" : "volte"}.` : "Nessun errore!"}`});
        }
        bloccato = false;
        disegna(`<div class="msg bene">✅ Giusto: dillo all'esploratore, il pezzo è montato! Poi ascolta il prossimo.</div>`);
      } else {
        errori++;
        b.classList.add("sbagliata");
        el.querySelector("#esito").innerHTML = `<div class="msg avviso">❌ Non è questo pezzo. Fatti descrivere meglio: a cosa assomiglia? dove sta?</div>`;
      }
    });
  };
  disegna();
}
