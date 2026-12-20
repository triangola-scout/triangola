// Sezione 4 · Missioni «Dettato di carta» e «Dettato con scala variabile» (in coppia)
// Il navigatore vede sulla carta una stella ⭐ e la descrive all'esploratore usando solo
// quello che c'è sulla carta: simboli, direzioni e distanze in metri («300 m a est della
// chiesa, vicino al sentiero»). Mai «in alto a destra»!
// L'esploratore ha la stessa zona e tocca dove pensa che sia la stella. Tre stelle da trovare.
// Missione: tutti e due la carta 1:25.000, e il righello dice i centimetri e i metri.
// Prova finale (scala variabile): ognuno ha una carta in una scala diversa, scelta a caso tra 1:10.000 e 1:25.000
// (le due scale sono sempre diverse), e il righello dice SOLO i centimetri sulla carta: i metri si calcolano con
// la scala. Le distanze in metri sono le stesse per tutti e due, i centimetri no.

import {generatore} from "../motore/caso.js";
import {creaTerritorio, cartaSvg, righelloConLettura, inMetri, distanza, cm, metriPerCm, LATO} from "../motore/carta.js";

// le scale della prova finale: la carta è larga 10 cm, quindi a 1:25.000 si vede tutto il territorio (2,5 km)
export const SCALE = [10000, 12500, 15000, 20000, 25000];

export function scena(codice, variabile){
  const r = generatore(`${variabile ? "4.p" : "4.m1"}-${codice}`);
  // le due scale (solo nella prova finale): sempre diverse
  let scalaNav = 25000, scalaEsp = 25000;
  if (variabile){
    [scalaNav, scalaEsp] = r.mescola(SCALE).slice(0, 2);
  }
  // metà del lato che si vede su una carta di 10 cm
  const metaVista = s => s / 20;
  for (let tentativo = 0; tentativo < 100; tentativo++){
    const t = creaTerritorio(r);
    // la zona che si vede su tutte e due le carte: il centro è lo stesso, le stelle stanno nella carta più piccola
    const grande = metaVista(Math.max(scalaNav, scalaEsp)), piccola = metaVista(Math.min(scalaNav, scalaEsp));
    const centro = variabile ? {x: grande + r() * (LATO - 2 * grande), y: grande + r() * (LATO - 2 * grande)} : {x: LATO / 2, y: LATO / 2};
    const mezzo = variabile ? piccola - 100 : 1100;
    const vicini = p => t.luoghi.filter(l => distanza(l, p) < 600 && Math.abs(l.x - centro.x) < mezzo + 100 && Math.abs(l.y - centro.y) < mezzo + 100);
    if (variabile && vicini(centro).length < 2) continue;
    const stelle = [];
    for (let k = 0; k < 300 && stelle.length < 3; k++){
      const p = {x: centro.x + (r() * 2 - 1) * mezzo, y: centro.y + (r() * 2 - 1) * mezzo};
      const nelLago = t.lago && ((p.x - t.lago.x) / t.lago.rx) ** 2 + ((p.y - t.lago.y) / t.lago.ry) ** 2 < 1.3;
      if (nelLago || vicini(p).length < 1 || stelle.some(s => distanza(s, p) < 350) || t.luoghi.some(l => distanza(l, p) < 120)) continue;
      stelle.push(p);
    }
    if (stelle.length === 3) return {t, centro, stelle, scalaNav, scalaEsp};
  }
  throw new Error("Scena non trovata");
}

export function dettato(el, api, {variabile = false} = {}){
  const {t, centro, stelle, scalaNav, scalaEsp} = scena(api.codice, variabile);
  const centroEsp = variabile ? centro : {x: LATO / 2, y: LATO / 2};
  const scalaTesto = s => `1:${s.toLocaleString("it-IT")}`;
  // nella prova finale il righello dice solo i centimetri: i metri si calcolano con la scala
  const lettura = (c, s) => variabile
    ? `📏 Sulla tua carta: <b>${cm(c)} cm</b>. Quanti metri sono? Usa la scala (${scalaTesto(s)}).`
    : `📏 Sulla tua carta: <b>${cm(c)} cm</b>, cioè circa <b>${Math.round(c * metriPerCm(s) / 10) * 10} m</b>.`;
  let k = 0, errori = 0;
  const titolo = variabile ? "Dettato con scala variabile" : "Dettato di carta";

  // pulsanti per scegliere cosa fa il tocco: misurare o (esploratore) segnare il punto
  const modi = conSegna => `<div class="schede">
      ${conSegna ? `<button class="btn primario" data-m="segna">📍 Segna il punto</button>` : ""}
      <button class="btn ${conSegna ? "" : "primario"}" data-m="misura">📏 Righello</button>
    </div>`;

  if (api.ruolo === "nav"){
    const disegna = () => {
      el.innerHTML = `<div class="missione nuova-lettera">
          <div class="quiz-testa"><span>${titolo} · stella ${k + 1} di ${stelle.length}</span><span>Codice ${api.codice}</span></div>
          <p class="domanda">Descrivi all'esploratore dove si trova la <b>stella ⭐</b>, usando solo quello che c'è sulla carta: simboli, direzioni e distanze in metri.</p>
          <p class="hint">Per esempio «300 metri a est della chiesa, tra il sentiero e il bosco». Mai «in alto a destra»!${variabile ? ` Attenzione: la tua carta è in scala <b>${scalaTesto(scalaNav)}</b> e quella dell'esploratore in un'altra scala. Dagli le distanze in <b>metri</b>, non in centimetri: il righello ti dice i centimetri, i metri li calcoli tu.` : ""} Non far vedere la carta.</p>
          <div class="carta-box">${cartaSvg(t, {scala: scalaNav, centro: variabile ? centro : undefined, segni: [{...stelle[k], testo: "⭐", grande: true}]})}</div>
          <p class="misura-letta" aria-live="polite"></p>
          <p class="centro"><button class="btn primario grande-btn" id="fatto">✅ L'ha trovata: prossima</button></p>
        </div>`;
      righelloConLettura(el.querySelector("svg"), el.querySelector(".misura-letta"), c => lettura(c, scalaNav));
      el.querySelector("#fatto").onclick = () => {
        k++;
        if (k < stelle.length) disegna();
        else api.chiediRisultato(el, "Ultima stella! Ora sul telefono dell'esploratore compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.");
      };
    };
    return disegna();
  }

  // esploratore
  const tolleranza = variabile ? Math.round(60 + scalaEsp * 0.0025) : 120;   // metri: 85 m a 1:10.000, 122 m a 1:25.000
  let modo = "segna", righello, trovate = [], sbagli = [];
  const disegna = (messaggio = "") => {
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>${titolo} · stella ${Math.min(k + 1, stelle.length)} di ${stelle.length}</span><span>Errori: ${errori}</span></div>
        <p class="domanda">Ascolta il navigatore e <b>tocca sulla carta</b> il punto che ti descrive.</p>
        ${variabile ? `<p class="hint">La tua carta è in scala <b>${scalaTesto(scalaEsp)}</b>; quella del navigatore è in un'altra scala. Il navigatore ti dà i metri, il righello ti dice i centimetri sulla tua carta: il conto con la scala lo fai tu.</p>` : ""}
        ${modi(true)}
        <div class="carta-box">${cartaSvg(t, {scala: scalaEsp, centro: centroEsp, segni: [...trovate.map(p => ({...p, testo: "⭐", grande: true})), ...sbagli.map(p => ({...p, testo: "❌"}))]})}</div>
        <p class="misura-letta" aria-live="polite"></p>
        <div id="esito" aria-live="polite">${messaggio}</div>
      </div>`;
    const svg = el.querySelector("svg");
    righello = righelloConLettura(svg, el.querySelector(".misura-letta"), c => lettura(c, scalaEsp));
    righello.attiva(modo === "misura");
    if (modo !== "misura") el.querySelector(".misura-letta").textContent = "";
    el.querySelectorAll("[data-m]").forEach(b => {
      b.classList.toggle("primario", b.dataset.m === modo);
      b.onclick = () => { modo = b.dataset.m; righello.attiva(modo === "misura"); el.querySelectorAll("[data-m]").forEach(x => x.classList.toggle("primario", x.dataset.m === modo)); if (modo === "misura") righello.cancella(); else el.querySelector(".misura-letta").textContent = ""; };
    });
    svg.addEventListener("click", e => {
      if (modo !== "segna" || k >= stelle.length) return;
      const p = inMetri(svg, e);
      if (distanza(p, stelle[k]) <= tolleranza){
        trovate.push(stelle[k]); k++;
        if (k >= stelle.length){
          disegna(`<div class="msg bene">⭐ Trovata anche l'ultima!</div>`);
          const stelleRis = errori === 0 ? 3 : errori <= 2 ? 2 : 1;
          return setTimeout(() => api.fine({stelle: stelleRis, superato: true, messaggio: `Avete trovato tutte e ${stelle.length} le stelle${errori ? `, con ${errori} ${errori === 1 ? "tocco sbagliato" : "tocchi sbagliati"}` : " senza errori"}.`}), 1000);
        }
        disegna(`<div class="msg bene">⭐ Trovata! Dillo al navigatore e ascolta la prossima.</div>`);
      } else {
        errori++; sbagli.push(p);
        disegna(`<div class="msg avviso">❌ Non è qui. Chiedi al navigatore altri dettagli: da quale simbolo parte? Quanti metri? In che direzione?</div>`);
      }
    });
  };
  disegna();
}

export const avvia = (el, api) => dettato(el, api);
