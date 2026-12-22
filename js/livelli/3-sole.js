// Sezione 3 · Missione «Il castello, con il sole» (in coppia)
// Come «Il castello è a est» della sezione 1, ma senza le lettere nel paesaggio e senza bussola: l'esploratore sa
// solo che ore sono e vede il sole. Al mattino il sole è a est, a mezzogiorno a sud, la sera a ovest: da lì trova le
// altre direzioni. Il navigatore vede tutto dall'alto e detta la direzione dell'oggetto (ce ne sono due uguali).

import {generatore} from "../motore/caso.js";
import {DIREZIONI} from "../motore/direzioni.js";
import {creaPanorama} from "../motore/panorama.js";
import {rosaSvg} from "../motore/rosa.js";

const TIPI = [
  {icona: "⛺", nome: "tenda"}, {icona: "🌳", nome: "albero"},
  {icona: "🏠", nome: "casa"}, {icona: "🏰", nome: "castello"},
];
const FRASE = {tenda: "la <b>tenda</b> illuminata", albero: "l'<b>albero</b> illuminato", casa: "la <b>casa</b> illuminata", castello: "il <b>castello</b> illuminato"};
const MOMENTI = [
  {ora: "🕗 Sono le 8 di mattina", sole: 90, alto: 0},
  {ora: "🕛 È mezzogiorno (ora solare)", sole: 180, alto: 30},
  {ora: "🕕 Sono le 6 di sera", sole: 270, alto: 0},
];

export function scena(codice){
  const r = generatore(`3.m1-${codice}`);
  const dirs = r.mescola(DIREZIONI);
  const oggetti = dirs.map((d, k) => ({id: k, ...TIPI[k % 4], gradi: d.gradi}));
  const compiti = r.mescola(TIPI.map(t => r.scegli(oggetti.filter(o => o.nome === t.nome))));
  return {oggetti, compiti, momento: r.scegli(MOMENTI), inizio: r.intero(360)};
}

export function avvia(el, api){
  const {oggetti, compiti, momento, inizio} = scena(api.codice);
  let n = 0, errori = 0;

  if (api.ruolo === "nav"){
    const disegna = () => {
      const c = compiti[n];
      el.innerHTML = `<div class="missione">
          <div class="quiz-testa"><span>Compito ${n + 1} di ${compiti.length}</span><span>Codice ${api.codice}</span></div>
          <p class="domanda">Fai trovare al compagno ${FRASE[c.nome]}: digli <b>in che direzione</b> si trova, per esempio «a sud-ovest».</p>
          <p class="hint">Lui non ha né bussola né lettere: ha solo il sole e l'ora. Ce ne sono due uguali: il nome da solo non basta.</p>
          ${rosaSvg({oggetti, evidenzia: c.id})}
          <p class="centro"><button class="btn primario grande-btn" id="trovato">✅ L'ha trovato: prossimo</button></p>
        </div>`;
      el.querySelector("#trovato").onclick = () => {
        n++;
        if (n < compiti.length) disegna();
        else api.chiediRisultato(el, "Ultimo compito fatto! Ora sul telefono dell'esploratore compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.");
      };
    };
    return disegna();
  }

  // esploratore: niente lettere nel paesaggio, solo il sole
  el.innerHTML = `<div class="missione">
      <div class="quiz-testa"><span id="conta">Compito 1 di ${compiti.length}</span><span>Codice ${api.codice}</span></div>
      <p class="ora">${momento.ora}</p>
      <p class="domanda">Niente bussola: usa il <b>sole</b> ☀️ per capire dove sono i punti cardinali. Poi ascolta il navigatore, <b>girati</b> e <b>tocca</b> quello che ti dice.</p>
      <div id="pano"></div>
      <div id="esito" aria-live="polite"></div>
    </div>`;
  const esito = el.querySelector("#esito");
  let bloccato = false;
  const sole = {id: "sole", icona: "☀️", gradi: momento.sole, cielo: true, alto: momento.alto};
  const p = creaPanorama(el.querySelector("#pano"), {oggetti: [...oggetti, sole], seme: `3.m1-${api.codice}`, nastro: "nessuno", inizio, onTocca(o){
    if (bloccato || o.id === "sole") return;
    if (o.id === compiti[n].id){
      p.evidenzia(o.id, "giusto"); bloccato = true;
      esito.innerHTML = `<div class="msg bene">✅ Giusto! Dillo al navigatore.</div>`;
      setTimeout(() => {
        n++; bloccato = false; p.pulisci();
        if (n >= compiti.length){
          const stelle = errori === 0 ? 3 : errori <= 2 ? 2 : 1;
          return api.fine({stelle, superato: true, messaggio: errori ? `Hai sbagliato ${errori} ${errori === 1 ? "volta" : "volte"}.` : "Nessun errore!"});
        }
        el.querySelector("#conta").textContent = `Compito ${n + 1} di ${compiti.length}`;
        esito.innerHTML = `<div class="msg">Ascolta il prossimo compito.</div>`;
      }, 1400);
    } else {
      errori++; p.evidenzia(o.id, "sbagliato");
      esito.innerHTML = `<div class="msg avviso">❌ Non è questo. Dov'è il sole a quest'ora? Da lì trova la direzione che ti ha detto il navigatore.</div>`;
      setTimeout(() => p.evidenzia(o.id, null), 1200);
    }
  }});
}
