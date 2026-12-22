// Sezione 14 · Allenamento «Le curve di livello» (da soli)
// Le basi dell'altimetria, per il reparto: che cosa sono le curve di livello, l'equidistanza, salire o scendere,
// dove è più ripido, che quota ha un punto. Usa le stesse cartine della sezione 19 (19-sali.js).
// 7 domande, se ne superano con 5.

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { saliScendi, ripido, quale } from './19-sali.js';

export const CONCETTI = [
  { testo: 'Che cos\'è una <b>curva di livello</b>?', opzioni: [{ t: 'Una linea che unisce i punti alla stessa altezza', ok: true }, { t: 'Il disegno di un sentiero che sale' }, { t: 'Il confine di un bosco' }, { t: 'Una strada di montagna' }],
    spiega: 'Se camminassi lungo una curva di livello, non saliresti e non scenderesti mai: tutti i suoi punti sono alla <b>stessa quota</b>.' },
  { testo: 'Sulla cartina le curve sono ogni <b>10 m</b> di quota. Come si chiama questo numero?', opzioni: [{ t: 'Equidistanza', ok: true }, { t: 'Scala' }, { t: 'Azimut' }, { t: 'Pendenza' }],
    spiega: 'L\'<b>equidistanza</b> è la differenza di quota tra una curva e la successiva. Sulle carte 1:25 000 di solito è 25 m, nei nostri disegni 10 m.' },
  { testo: 'In un punto della carta le curve di livello sono <b>molto vicine</b> tra loro. Che cosa vuol dire?', opzioni: [{ t: 'Che lì il terreno è ripido', ok: true }, { t: 'Che lì è pianeggiante' }, { t: 'Che lì c\'è un lago' }, { t: 'Niente: è solo un disegno' }],
    spiega: 'Curve <b>vicine</b> = in poco spazio si sale tanto = <b>ripido</b>. Curve lontane = pianeggiante.' },
  { testo: 'Su alcune curve c\'è scritto un numero, per esempio <b>850</b>. Che cos\'è?', opzioni: [{ t: 'La quota di quella curva, in metri sul livello del mare', ok: true }, { t: 'Il numero del sentiero' }, { t: 'La distanza dalla partenza' }, { t: 'L\'azimut' }],
    spiega: 'È la <b>quota</b>: quella curva è a 850 m sul livello del mare. Le curve con il numero si chiamano «direttrici» e sono di solito più spesse.' },
];

export function avvia(el, api) {
  const r = casuale();
  const c = r.mescola(CONCETTI);
  eseguiQuiz(el, api, { domande: [c[0], c[1], saliScendi(r), c[2], ripido(r), saliScendi(r), quale(r)].map((d) => domandaScelta(r, d)), minimo: 5 });
}
