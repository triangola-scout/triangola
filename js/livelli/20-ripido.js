// Sezione 20 · Missione «Quanto è ripido qui?» (in coppia)
// Ognuno ha metà dei dati, come in un'uscita vera. Il navigatore ha la carta dei sentieri ma senza curve di livello:
// misura con il righello a pezzi (il curvimetro della sezione 23) quanto è lungo il tratto da A a B. L'esploratore è sul sentiero con l'altimetro: legge la
// quota in A e in B. Mettendo insieme i due numeri, l'esploratore calcola la pendenza (%) e la scrive.
// Tre tratti; va bene il 15% di errore (almeno 4 punti). Alla fine il codice risultato è sull'esploratore.

import {generatore} from "../motore/caso.js";
import {creaEscursione, vistaCarta, segnoTesto, segnoLinea, SCALA} from "../motore/escursione.js";
import {tastierino} from "../motore/tasti.js";
import {curvimetro, comeSiUsa} from "./23-misura.js";
import {tratti} from "./20-tratto.js";

const N = 3;

export function scena(codice){
  const r = generatore(`20.m2-${codice}`);
  for (let k = 0; k < 40; k++){
    const es = creaEscursione(`20.m2-${codice}-${k}`), tutti = tratti(es);
    // tre tratti su sentieri diversi (o lontani tra loro)
    const scelti = [];
    for (const t of r.mescola(tutti)){
      if (scelti.every(q => q.s.id !== t.s.id)) scelti.push(t);
      if (scelti.length === N) break;
    }
    if (scelti.length === N){
      // l'altimetro non è perfetto: ±2 m
      const letture = scelti.map(t => ({a: t.A.quota + r.intero(5) - 2, b: t.B.quota + r.intero(5) - 2}));
      return {es, tratti: scelti, letture};
    }
  }
  throw new Error("20.m2");
}

export function avvia(el, api){
  const {es, tratti: tt, letture} = scena(api.codice);
  let n = 0;

  if (api.ruolo === "nav"){
    const disegna = () => {
      const t = tt[n];
      el.innerHTML = `<div class="missione">
          <div class="quiz-testa"><span>Tratto ${n + 1} di ${N}</span><span>Codice ${api.codice}</span></div>
          <p class="domanda">L'esploratore è sul <b>sentiero ${t.s.numero}</b>, da A a B. Tu hai la carta (senza curve di livello): misura con il 📏 <b>righello</b>, a pezzi lungo il sentiero, quanto è lungo il tratto, e digli i <b>metri</b> (1 cm = ${SCALA / 100} m). Lui ha l'altimetro.</p>
          <div class="esc-qui"></div>
          <p class="hint centro">${comeSiUsa("righello")}</p>
          <p class="centro"><button class="btn primario grande-btn" id="fatto">${n + 1 < N ? "✅ Fatto: prossimo tratto" : "✅ Ultimo tratto fatto"}</button></p>
        </div>`;
      const base = () => ({curve: false, evidenzia: [{punti: t.pts, largo: 26}], segni: segnoTesto(es, t.A, "🅰️", {size: 70, dy: -36}) + segnoTesto(es, t.B, "🅱️", {size: 70, dy: -36}) + segnoLinea(es, [t.A], {colore: "#1565c0", largo: 9, punto: true}) + segnoLinea(es, [t.B], {colore: "#1565c0", largo: 9, punto: true})});
      let curvi = null;
      const vista = vistaCarta(el.querySelector(".esc-qui"), es, {...base(), inquadra: t.pts, onTocco: p => curvi && curvi.aggiungi(p)});
      curvi = curvimetro(vista, es, base, {da: t.A, nome: "righello"});
      el.querySelector("#fatto").onclick = () => {
        n++;
        if (n < N) disegna();
        else api.chiediRisultato(el, "Ora sul telefono dell'esploratore compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.");
      };
    };
    return disegna();
  }

  // esploratore: l'altimetro
  let giuste = 0;
  const disegna = () => {
    const t = tt[n], l = letture[n];
    el.innerHTML = `<div class="missione">
        <div class="quiz-testa"><span>Tratto ${n + 1} di ${N}</span><span>Codice ${api.codice}</span></div>
        <p class="domanda">Sei sul <b>sentiero ${t.s.numero}</b>. In A l'altimetro segna <b>${l.a} m</b>. Cammini fino a B: ora segna <b>${l.b} m</b>.</p>
        <p class="hint">Il dislivello lo sai tu; i metri del tratto li misura il navigatore sulla carta. Pendenza = dislivello ÷ metri × 100. (C'è la 🧮 calcolatrice.)</p>
        <div class="altimetro-schermo">⛰️ A: ${l.a} m → B: ${l.b} m</div>
        <p class="domanda piccola">Pendenza del tratto: quanti <b>%</b>?</p>
        <div class="tastiera-box"></div><div id="esito" aria-live="polite"></div>
      </div>`;
    tastierino(el.querySelector(".tastiera-box"), {cifre: 3, unita: " %", onInvio: p => {
      const vero = Math.abs(t.dz) / t.L * 100, ok = Math.abs(p - vero) <= Math.max(4, vero * 0.15);
      if (ok) giuste++;
      el.querySelector(".tastiera-box").innerHTML = "";
      el.querySelector("#esito").innerHTML = `<div class="msg ${ok ? "bene" : "avviso"}">${ok ? "✅ Giusto!" : "❌ Non proprio."} Il tratto è lungo circa ${Math.round(t.L / 10) * 10} m e sale (o scende) di circa ${Math.abs(t.dz)} m: pendenza ≈ <b>${Math.round(vero)}%</b>.</div>
        <p class="centro"><button class="btn primario" id="avanti">${n + 1 < N ? "Prossimo tratto →" : "Vedi il risultato"}</button></p>`;
      el.querySelector("#avanti").onclick = () => {
        n++;
        if (n < N) return disegna();
        const stelle = giuste === N ? 3 : giuste === N - 1 ? 2 : giuste >= 1 ? 1 : 0;
        api.fine({stelle, superato: giuste >= N - 1, messaggio: `Pendenze giuste: ${giuste} su ${N}.`});
      };
    }});
  };
  disegna();
}
