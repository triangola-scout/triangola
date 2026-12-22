// Sezione 14 · Allenamento «Le forme del terreno» (da soli)
// Le basi, per il reparto: cima, valle, cresta e colle (la sella) disegnati con le curve di livello. Le stesse
// cartine della sezione 19 (19-forme.js), senza conca e versante. 5 domande, se ne superano con 4.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { domanda } from './19-forme.js';

export const FORME_BASE = ['cima', 'valle', 'cresta', 'colle'];

export function avvia(el, api) {
  const r = casuale();
  const tipi = [...r.mescola(FORME_BASE), r.scegli(['cima', 'valle'])];
  eseguiQuiz(el, api, { domande: tipi.map((t) => domandaScelta(r, domanda(r, t))), minimo: 4 });
}
