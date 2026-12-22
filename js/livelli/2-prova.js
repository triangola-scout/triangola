// Sezione 2 · Prova finale «Il patentino della bussola» (da soli, lupetti)
// Solo quello che c'è nella sezione 2: le parti della bussola e quando fidarsi. 9 domande, ne servono 7 giuste.
// (Usare la bussola, con il rosso nella casa, è nella sezione 4: lì c'è «La patente della bussola».)

import {casuale} from "../motore/caso.js";
import {eseguiQuiz} from "../motore/quiz.js";
import {domandeParti} from "./2-parti.js";
import {domandeFidi} from "./2-fidi.js";

export function avvia(el, api){
  const r = casuale();
  const domande = [...domandeParti(r, {tocca: 2, nome: 2, serve: 2}), ...domandeFidi(r, 3)];
  eseguiQuiz(el, api, {domande, minimo: 7});
}
