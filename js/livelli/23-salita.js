// Sezione 23 · Allenamento «Salita e discesa» (da soli)
// Un sentiero da 🅰️ a 🅱️: quanti metri si salgono in tutto e quanti si scendono? Si contano le curve di livello
// che il sentiero attraversa salendo e scendendo (ogni curva 25 m). Non basta la differenza tra le quote dei due
// capi: un sentiero può salire e poi scendere. Va bene una curva in più o in meno (o il 15%).

import {casuale} from "../motore/caso.js";
import {eseguiQuiz} from "../motore/quiz.js";
import {tastierino} from "../motore/tasti.js";
import {creaEscursione, vistaCarta, tratta, suGiuCurve, segnoTesto, EQUI} from "../motore/escursione.js";

const vicino = (n, vero) => Math.abs(n - vero) <= Math.max(EQUI, vero * 0.15);

function domanda(r, misto){
  // un sentiero che sale e scende (misto) o che va soprattutto in una direzione
  let es, t, sg;
  for (let k = 0; k < 30; k++){
    es = creaEscursione(String(r()));
    const tutte = es.sentieri.flatMap(s => [tratta(es, s, s.a), tratta(es, s, s.b)]).map(x => ({t: x, sg: suGiuCurve(es.ril, x.punti)}));
    const buone = tutte.filter(x => x.sg.su + x.sg.giu >= 75 && (misto ? Math.min(x.sg.su, x.sg.giu) >= EQUI : true));
    if (buone.length){ ({t, sg} = r.scegli(buone)); break; }
  }
  const A = t.punti[0], B = t.punti.at(-1);
  return {
    testo: `Vai da 🅰️ (${t.da.nome}, ${t.da.quota} m) a 🅱️ (${t.a.nome}, ${t.a.quota} m) sul <b>sentiero ${t.sentiero.numero}</b>. Quanti metri <b>sali</b> in tutto, e quanti ne <b>scendi</b>? Conta le curve di livello (una ogni ${EQUI} m).`,
    disegna(corpo, rispondi){
      corpo.innerHTML = `<div class="esc-qui"></div><p class="domanda piccola" id="chiedi">Quanti metri <b>sali</b>?</p><div class="tastiera-box"></div>`;
      vistaCarta(corpo.querySelector(".esc-qui"), es, {evidenzia: [{punti: t.punti}], inquadra: t.punti,
        segni: segnoTesto(es, A, "🅰️", {size: 80, dy: -40}) + segnoTesto(es, B, "🅱️", {size: 80, dy: -40})});
      let su = null;
      const tb = corpo.querySelector(".tastiera-box");
      tastierino(tb, {cifre: 4, unita: " m", onInvio: n => {
        su = n;
        corpo.querySelector("#chiedi").innerHTML = `Salita: <b>${su} m</b>. E quanti metri <b>scendi</b>?`;
        tastierino(tb, {cifre: 4, unita: " m", onInvio: giu => {
          const ok = vicino(su, sg.su) && vicino(giu, sg.giu);
          rispondi(ok, `Il sentiero sale di circa <b>${sg.su} m</b> e scende di circa <b>${sg.giu} m</b> (tu: ${su} su, ${giu} giù). La differenza tra le quote dei capi è ${t.a.quota - t.da.quota > 0 ? "+" : ""}${t.a.quota - t.da.quota} m: ${Math.min(sg.su, sg.giu) >= EQUI ? "non basta, perché il sentiero sale e scende" : "qui il sentiero va quasi sempre nello stesso verso"}. Per i tempi contano sia la salita sia la discesa.`);
        }});
      }});
    },
  };
}

export function avvia(el, api){
  const r = casuale();
  eseguiQuiz(el, api, {domande: [false, true, false, true].map(m => domanda(r, m)), minimo: 3});
}
