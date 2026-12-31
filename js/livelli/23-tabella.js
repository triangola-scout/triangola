// Sezione 23 · Missione «Prepara e percorri la tabella di marcia» e prova «Uscita a più tappe» (in coppia)
// Il navigatore prima compila la tabella di marcia (azimut, distanza, salita, discesa, tempo di ogni tappa)
// e la controlla. Salita e discesa si contano sulle curve, separate, come insegna la teoria: una tappa dritta può
// passare sopra un dosso. Il tempo giusto viene dalla regola del gioco con salita e discesa; poi guida l'esploratore di tappa in tappa. L'esploratore ha l'altimetro e le tappe
// si raggiungono una dopo l'altra. Il telefono dell'esploratore sa com'è andata.

import {generatore} from "../motore/caso.js";
import {dist, cammina, azimutTra, urtoIn} from "../motore/campo.js";
import {profilo} from "../motore/rilievo.js";
import {cartaNavigatore} from "../motore/missione.js";
import {missioneCampo, scenaCampo, utmPer} from "./campo-missione.js";
import {tempo} from "./23-tempi.js";
import {nomeAngolo} from "../motore/nord.js";
import {norm} from "../motore/direzioni.js";

const tre = g => String(((Math.round(g) % 360) + 360) % 360).padStart(3, "0");
const EQUI = 10; // le curve di livello della carta del campo: una ogni 10 m

// Salita e discesa di una tappa, come si fa sulla carta: si contano le curve di livello che la linea attraversa
// salendo e quelle che attraversa scendendo (una tappa dritta può passare sopra un dosso: sale e poi scende).
export function suGiuTappa(ril, a, b){
  const liv = profilo(ril, a, b, 120).map(z => Math.floor(z / EQUI));
  let su = 0, giu = 0;
  for (let i = 1; i < liv.length; i++){ const d = liv[i] - liv[i - 1]; if (d > 0) su += d; else giu -= d; }
  return {su: su * EQUI, giu: giu * EQUI};
}
const MARCHE = ["⛺", "🪵", "🏕️", "🍃"];

// Le tappe: punti di riferimento o radure libere, con tratti dritti senza ostacoli
function prepara(n){
  return (campo, r) => {
    let da = campo.partenza;
    const tappe = [];
    for (let i = 0; i < n; i++){
      let scelta = null;
      for (let k = 0; k < 60 && !scelta; k++){
        const a = r() * Math.PI * 2, d = 220 + r() * 200, q = {x: da.x + Math.cos(a) * d, y: da.y + Math.sin(a) * d};
        if (q.x < 80 || q.y < 80 || q.x > 920 || q.y > 920 || urtoIn(campo, q, 25)) continue;
        if (cammina(campo, da, azimutTra(campo, da, q), dist(da, q)).urto) continue;
        if ([campo.partenza, ...tappe].some(t => dist(t, q) < 180)) continue;
        scelta = {...q, icona: i === n - 1 ? "🚩" : MARCHE[i], nome: i === n - 1 ? "la bandiera" : `la tappa ${i + 1}`};
      }
      if (!scelta) return false;
      tappe.push(scelta); da = scelta;
    }
    campo.tappe = tappe; campo.bandiera = tappe.at(-1);
    return true;
  };
}

export function tabella(el, api, {prefisso, n, ruotata, prova = null, titolo}){
  const opz = {prefisso, ruotata, densita: .1, passi: true, rilievo: true, prepara: prepara(n), prova, titolo,
    esploratore: {altimetro: true, salita: true}, arrivo: "Tutte le tappe raggiunte",
    istruzioniEsp: `Il navigatore ti guida di tappa in tappa (${n} tappe). Conta i doppi passi e tieni d'occhio l'altimetro: dopo ogni tappa diglielo.`};
  if (api.ruolo !== "nav") return missioneCampo(el, api, opz);

  const {campo} = scenaCampo(api.codice, opz);
  const giro = [campo.partenza, ...campo.tappe], ril = campo.rilievo;
  const vero = giro.slice(1).map((b, i) => {
    const a = giro[i], d = dist(a, b), {su, giu} = suGiuTappa(ril, a, b);
    // l'azimut della tabella è quello da mettere sulla bussola (sulle carte vere: angolo sulla rete − angolo rete–magnetico)
    return {az: norm(azimutTra(campo, a, b) - campo.D), d, su, giu, t: tempo(d / 1000, su, giu)};
  });
  el.innerHTML = `<div class="missione">
      <div class="quiz-testa"><span>${titolo}</span><span>Codice ${api.codice}</span></div>
      <p class="domanda"><b>1. Prepara la tabella di marcia.</b> Le tappe sono in linea retta: per ognuna misura sulla carta <b>azimut</b> e <b>metri</b> con il 📐 goniometro. Poi conta le curve di livello che la linea attraversa <b>salendo</b> e quelle che attraversa <b>scendendo</b> (una curva ogni ${EQUI} m: una tappa può passare sopra un dosso) e calcola i <b>minuti</b>.</p>
      <div class="ricorda">⏱️ <b>Regola dei tempi</b>: 15 minuti per ogni km, più 15 minuti ogni 100 m di salita, più 5 minuti ogni 100 m di discesa.</div>
      ${campo.conv ? `<p class="hint">🗺️ Carta vera. 🧭 Angolo rete–magnetico <b>${nomeAngolo(campo.X + campo.D)}</b>: nella tabella scrivi l'azimut da mettere sulla bussola (angolo sulla rete ${campo.X + campo.D > 0 ? "−" : "+"} ${Math.abs(campo.X + campo.D)}).</p>` : campo.X ? `<p class="hint">⚠️ Freccia del nord ruotata: azimut = angolo sulla griglia − X.</p>` : ""}
      <div class="nav-carta"></div>
      <p class="hint">Azimut in gradi, metri, salita e discesa in metri, minuti di cammino.</p>
      <div class="tabella-marcia">
        ${vero.map((_, i) => `<div class="riga-marcia cinque" data-i="${i}"><div class="tratta-marcia">Tappa ${i + 1}: ${i ? campo.tappe[i - 1].icona : "🔵"} → ${campo.tappe[i].icona}</div>
          ${[["az", "Azimut"], ["d", "Metri"], ["su", "Salita"], ["giu", "Discesa"], ["t", "Minuti"]].map(([c, nome]) => `<label class="casella-marcia"><span>${nome}</span><input inputmode="numeric" data-c="${c}" aria-label="${nome}, tappa ${i + 1}"></label>`).join("")}</div>`).join("")}
      </div>
      <p class="centro"><button class="btn primario" id="controlla">Controlla la tabella</button></p>
      <div id="giudizio" aria-live="polite"></div>
      <div id="risultato"></div>
    </div>`;
  cartaNavigatore(el.querySelector(".nav-carta"), campo, {partenza: true, bandiera: false, utm: utmPer(prefisso, api.codice), fissi: campo.tappe.map(t => ({...t, testo: t.icona, grande: true}))});
  el.querySelector("#controlla").onclick = () => {
    let giuste = 0, tot = 0;
    el.querySelectorAll(".riga-marcia").forEach(tr => {
      const v = vero[Number(tr.dataset.i)];
      tr.querySelectorAll("input").forEach(inp => {
        const x = Number(String(inp.value).replace(",", ".").replace("−", "-")), c = inp.dataset.c;
        const ok = inp.value !== "" && (c === "az" ? Math.abs(((x - v.az) % 360 + 540) % 360 - 180) <= 5 : c === "d" ? Math.abs(x - v.d) <= Math.max(30, v.d * .1) : c === "su" || c === "giu" ? Math.abs(x - v[c]) <= Math.max(EQUI, v[c] * .15) : Math.abs(x - v.t) <= Math.max(3, v.t * .15));
        tot++; if (ok) giuste++;
        inp.classList.toggle("giusta", ok); inp.classList.toggle("sbagliata", !ok);
        inp.parentElement.classList.toggle("giusta", ok); inp.parentElement.classList.toggle("sbagliata", !ok);
        inp.title = c === "az" ? `${tre(v.az)}°` : c === "d" ? `${Math.round(v.d / 10) * 10} m` : c === "su" || c === "giu" ? `${v[c]} m` : `${v.t} min`;
      });
    });
    el.querySelector("#giudizio").innerHTML = `<div class="msg ${giuste >= tot * .8 ? "bene" : "avviso"}">Caselle giuste: <b>${giuste} su ${tot}</b>. ${giuste === tot ? "Tabella perfetta!" : "Tocca una casella rossa: compare il valore giusto."}</div>
      <p class="domanda"><b>2. Ora guida l'esploratore</b> di tappa in tappa con la tua tabella. Tempo previsto in tutto: <b>${vero.reduce((s, v) => s + v.t, 0)} minuti</b> di cammino.</p>`;
    el.querySelectorAll("input.sbagliata").forEach(inp => inp.onclick = () => { inp.placeholder = inp.title; inp.value = ""; });
    api.chiediRisultato(el.querySelector("#risultato"), "Quando l'esploratore arriva all'ultima tappa, sul suo telefono compare un <b>codice risultato</b> di 4 cifre. Fattelo dire e scrivilo qui.");
  };
}

export const avvia = (el, api) => tabella(el, api, {prefisso: "23.m1", n: 3, ruotata: "convergenza", titolo: "Tabella di marcia"});
