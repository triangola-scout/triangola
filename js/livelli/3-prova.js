// Sezione 3 · Prova finale «Orientarsi senza bussola» (da soli)
// Un po' di tutto: il sole e l'ombra a varie ore, il metodo del bastone, la stella polare. 8 domande, ne servono 6.

import {casuale} from "../motore/caso.js";
import {eseguiQuiz, domandaScelta} from "../motore/quiz.js";
import {domandaNord} from "./3-nord.js";
import {domandaBastone, PAROLE_BASTONE} from "./3-bastone.js";
import {domandaPolare, PAROLE_POLARE} from "./3-polare.js";

export function avvia(el, api){
  const r = casuale();
  const domande = [
    domandaNord(r, false),
    domandaNord(r, true),
    domandaBastone(r, 90),
    domandaBastone(r, 0),
    domandaPolare(r),
    domandaScelta(r, r.scegli(PAROLE_BASTONE)),
    domandaScelta(r, r.scegli(PAROLE_POLARE)),
    domandaNord(r, r() < 0.5),
  ];
  eseguiQuiz(el, api, {domande, minimo: 6});
}
