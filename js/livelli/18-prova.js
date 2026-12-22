// Sezione 18 · Prova finale «La patente delle coordinate» (da soli)
// Un po' di tutto, come le patenti delle sezioni 2, 7 e 13: coordinate polari, chilometriche e geografiche.
// 10 domande, ne servono 8 giuste.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz } from '../motore/quiz.js';
import { domandePolari } from './18-polari.js';
import { domandeChilometriche } from './18-chilometriche.js';
import { domandeGeografiche } from './18-geografiche.js';

export function avvia(el, api) {
  const r = casuale();
  const p = domandePolari(r), c = domandeChilometriche(r), g = domandeGeografiche(r);
  // polari: tutte e tre; chilometriche: 6 cifre, tocca, romer, complete; geografiche: decimali, leggi, concetto
  const domande = [...p, c[1], c[2], c[3], c[4], g[0], g[2], g[4]];
  eseguiQuiz(el, api, { domande: r.mescola(domande), minimo: 8 });
}
