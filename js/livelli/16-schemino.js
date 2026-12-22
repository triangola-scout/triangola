// Sezione 16 · Allenamento «Lo schemino del margine» (da soli)
// Sulle carte vere, a margine, c'è uno schemino con tre frecce: nord della rete (il reticolo), nord vero ★ e nord
// magnetico. Convergenza (vero rispetto alla rete) e declinazione (magnetico rispetto al vero) insieme danno
// l'angolo rete–magnetico G = C + D (motore/nord.js): dalla stessa parte si sommano, da parti opposte si sottraggono.
// 6 domande: riconoscere le frecce (2), trovare G (2: una con i due angoli dalla stessa parte, una da parti opposte),
// usarlo dalla carta alla bussola e dalla bussola alla carta (2). Si supera con 5 giuste.

import {casuale} from "../motore/caso.js";
import {norm} from "../motore/direzioni.js";
import {tastierino} from "../motore/tasti.js";
import {eseguiQuiz, domandaScelta} from "../motore/quiz.js";
import {convergenza, declinazione, scheminoSvg, scheminoHtml, spiegaG, nomeAngolo} from "../motore/nord.js";

const tre = g => String(norm(Math.round(g))).padStart(3, "0");
const figura = svg => svg;

// C e D dalla stessa parte (stessa = true) o da parti opposte
function angoli(r, stessa){
  const C = convergenza(r);
  let D = declinazione(r);
  if ((C > 0) !== (D > 0) === stessa) D = -D;
  return {C, D, G: C + D};
}

function quale(r, cosa){
  const {C, D} = angoli(r, r() < .5);
  const L = r.mescola(["A", "B", "C"]), lettere = {rete: L[0], vero: L[1], magnetico: L[2]};
  const nomi = {rete: "il nord della rete (il reticolo)", magnetico: "il nord magnetico"};
  return domandaScelta(r, {testo: `Ecco lo schemino del margine di una carta, senza i nomi. Quale freccia è <b>${nomi[cosa]}</b>?`, figura: figura(scheminoSvg(C, D, {lettere, numeri: false})),
    opzioni: ["A", "B", "C"].map(t => ({t, ok: t === lettere[cosa]})),
    spiega: `Il nord della rete è la freccia <b>parallela alle righe del reticolo</b> (blu), il nord vero ha la stella ★ (rossa), il nord magnetico è tratteggiato (viola) e ha la mezza punta. Era la <b>${lettere[cosa]}</b>.`});
}

function trovaG(r, stessa){
  const {C, D, G} = angoli(r, stessa);
  const sbagliate = [nomeAngolo(stessa ? D - C : D), nomeAngolo(-G), nomeAngolo(D), nomeAngolo(C - D)].filter((x, i, a) => x !== nomeAngolo(G) && a.indexOf(x) === i);
  return domandaScelta(r, {testo: `Leggi lo schemino: di quanto è il nord magnetico rispetto al nord della rete (l'<b>angolo rete–magnetico</b>)?`, figura: scheminoHtml(C, D),
    opzioni: [{t: nomeAngolo(G), ok: true}, ...sbagliate.slice(0, 3).map(t => ({t}))],
    spiega: `${spiegaG(C, D)}. ${stessa ? "Dalla stessa parte si <b>sommano</b>." : "Da parti opposte si <b>sottraggono</b>, e vince la parte del più grande."}`});
}

function conto(r, verso){
  const {C, D, G} = angoli(r, r() < .5), a = 10 + r.intero(340);
  const giusta = verso === "bussola" ? norm(a - G) : norm(a + G);
  const testo = verso === "bussola"
    ? `Sulla carta misuri <b>${tre(a)}°</b> sulla rete. Guarda lo schemino: che azimut metti sulla <b>bussola</b>?`
    : `La bussola segna <b>${tre(a)}°</b> verso un campanile. Guarda lo schemino: che angolo tracci sulla <b>carta</b>, rispetto alla rete?`;
  const togli = (G > 0) === (verso === "bussola");
  const spiega = `${spiegaG(C, D)}. ${verso === "bussola" ? "Dalla carta alla bussola" : "Dalla bussola alla carta"}: si <b>${togli ? "toglie" : "aggiunge"}</b>: ${tre(a)} ${togli ? "−" : "+"} ${Math.abs(G)} = <b>${tre(giusta)}°</b>.`;
  return {
    testo,
    disegna(corpo, rispondi){
      corpo.innerHTML = `${scheminoHtml(C, D)}<div class="tastiera-box"></div>`;
      tastierino(corpo.querySelector(".tastiera-box"), {cifre: 3, tre: true, unita: "°", onInvio: n => {
        const d = Math.abs(((n - giusta) % 360 + 540) % 360 - 180);
        const soloD = Math.abs(((n - (verso === "bussola" ? a - D : a + D)) % 360 + 540) % 360 - 180) <= 1;
        rispondi(d <= 1, spiega + (d > 1 && soloD ? " Hai usato solo la declinazione: sulle carte vere c'è anche la convergenza." : ""));
      }});
    },
  };
}

export function avvia(el, api){
  const r = casuale();
  const domande = [quale(r, r() < .5 ? "rete" : "magnetico"), trovaG(r, true), trovaG(r, false), quale(r, "rete"), conto(r, "bussola"), conto(r, "carta")];
  eseguiQuiz(el, api, {domande: [domande[0], ...r.mescola(domande.slice(1, 3)), domande[3], domande[4], domande[5]], minimo: 5});
}
