// Sezione 12 · Prova finale «La patente dell'altimetria» (da soli)
// Le basi dell'altimetria, per il reparto: curve di livello, salire o scendere, ripido, quote, forme del terreno e
// profili. 8 domande, ne servono 6 giuste.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { saliScendi, ripido, quale } from './17-sali.js';
import { domanda as forma } from './17-forme.js';
import { domanda as profilo } from './17-profilo.js';
import { CONCETTI } from './12-curve.js';
import { FORME_BASE } from './12-forme.js';

export function avvia(el, api) {
  const r = casuale();
  const f = r.mescola(FORME_BASE);
  const d = [r.scegli(CONCETTI), saliScendi(r), ripido(r), quale(r), forma(r, f[0]), forma(r, f[1]), profilo(r), profilo(r)];
  eseguiQuiz(el, api, { domande: r.mescola(d).map((x) => domandaScelta(r, x)), minimo: 6 });
}
