// Pagina di gioco: #/gioca/<id livello>
// Carica il modulo del livello (js/livelli/<gioco>.js) e gli passa:
//   el      il contenitore in cui disegnare
//   api     {ruolo, codice, fine({stelle, superato, messaggio}), titolo}
// Per i livelli in coppia chiede prima il ruolo e il codice partita a 3 cifre.

import {SEZIONI} from "./dati.js";
import * as PR from "./progressi.js";
import {nuovoCodice, codiceValido} from "./motore/caso.js";

const trovaLivello = id => { for (const s of SEZIONI){ const l = s.livelli.find(x => x.id === id); if (l) return {s, l}; } return null; };
const stelle = n => "⭐".repeat(n) + `<span class="stella-spenta">${"⭐".repeat(3 - n)}</span>`;

export async function paginaGioco(main, id, mio, attuale){
  const t = trovaLivello(id);
  if (!t || !t.l.gioco){ location.hash = "#/"; return; }
  const {s, l} = t;
  const testa = `<p><a href="#/sezione/${s.n}" class="indietro">← ${s.n} · ${s.titolo}</a></p><h2 class="gioco-titolo">${l.titolo}</h2>`;

  const avvia = async (ruolo, codice) => {
    main.innerHTML = testa + `<div id="area-gioco" class="area-gioco"><p class="hint">Caricamento…</p></div>`;
    let modulo;
    try { modulo = await import(`./livelli/${l.gioco}.js`); }
    catch(e){ if (mio === attuale()) main.querySelector("#area-gioco").innerHTML = `<div class="msg avviso">Non riesco a caricare il gioco.</div>`; return; }
    if (mio !== attuale()) return;
    const area = main.querySelector("#area-gioco");
    modulo.avvia(area, {
      ruolo, codice, titolo: l.titolo,
      fine({stelle: n = 0, superato = false, messaggio = ""}){
        if (superato) PR.segnaLivello(l.id, true, n);
        area.innerHTML = `<div class="fine">
            <div class="fine-stelle">${stelle(n)}</div>
            <h3>${superato ? (l.tipo === "prova" ? "🏅 Distintivo conquistato!" : "Livello superato!") : "Quasi! Riprova"}</h3>
            ${messaggio ? `<p>${messaggio}</p>` : ""}
            <div class="row centro-row"><button class="btn primario" id="ancora">🔁 Gioca ancora</button><a class="btn" href="#/sezione/${s.n}">Torna alla sezione</a></div>
          </div>`;
        area.querySelector("#ancora").onclick = () => l.coppia ? scegli() : avvia();
      },
    });
  };

  // livelli in coppia: ruolo + codice
  const scegli = () => {
    main.innerHTML = testa + `<div class="scheda coppia">
        <p>Si gioca in due, ognuno sul suo telefono. Scegli chi sei e usate lo <b>stesso codice</b>.</p>
        <div class="ruoli">
          <button class="ruolo" data-r="nav"><span class="grande">🗺️</span><b>Navigatore</b><span>Vedi tutto dall'alto e dai le indicazioni</span></button>
          <button class="ruolo" data-r="esp"><span class="grande">🧭</span><b>Esploratore</b><span>Sei sul terreno e ti guardi intorno</span></button>
        </div>
        <div class="codice-riga">
          <label for="codice">Codice partita</label>
          <input id="codice" inputmode="numeric" maxlength="3" placeholder="427" class="codice">
          <button class="btn" id="nuovo">🎲 Nuovo</button>
        </div>
        <p class="hint">Uno dei due tocca «Nuovo» e dice il codice all'altro.</p>
        <div id="errore"></div>
        <p class="centro"><button class="btn primario grande-btn" id="inizia">Inizia</button></p>
      </div>`;
    let ruolo = null;
    main.querySelectorAll(".ruolo").forEach(b => b.onclick = () => { ruolo = b.dataset.r; main.querySelectorAll(".ruolo").forEach(x => x.classList.toggle("scelto", x === b)); });
    main.querySelector("#nuovo").onclick = () => { main.querySelector("#codice").value = nuovoCodice(); };
    main.querySelector("#inizia").onclick = () => {
      const c = main.querySelector("#codice").value.trim();
      const err = !ruolo ? "Scegli se sei navigatore o esploratore." : !codiceValido(c) ? "Il codice è di 3 cifre, per esempio 427." : "";
      if (err){ main.querySelector("#errore").innerHTML = `<div class="msg avviso">${err}</div>`; return; }
      avvia(ruolo, c);
    };
  };

  if (l.coppia) scegli(); else avvia();
}
