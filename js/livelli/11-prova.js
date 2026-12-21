// Sezione 11 · Prova finale «La patente dell'escursionista saggio» (da soli)
// Un po' di tutto, come le patenti delle sezioni 2 e 5: segnavia e cartelli, il pollice sulla carta, i punti di
// controllo, il punto di arresto e la carta in mano lungo il sentiero. 10 domande, ne servono 8 giuste.
// (Fino alla 0.15.0 la prova era «Dal parcheggio alla meta senza sbagliare»: 11-cammina.js con {prova: true}.)

import { casuale } from '../motore/caso.js';
import { eseguiQuiz, domandaScelta } from '../motore/quiz.js';
import { domandeSegnavia } from './11-segnavia.js';
import { pollice, cheSentiero } from './11-pollice.js';
import { ordine, torna, conferma } from './11-controllo.js';
import { scegli, CONCETTI } from './11-arresto.js';

const CAMMINA = [
  { testo: 'Cammini con la carta orientata e la bussola da pollice. Il sentiero gira a destra e tu giri con lui. Cosa fai con la carta?',
    giusta: "Giro il polso finché l'ago è di nuovo parallelo alle righe della carta, con il rosso verso il nord",
    sbagliate: ['Niente: la carta orientata una volta resta orientata', 'La giro sempre con il nord verso di me', 'La metto via fino al prossimo bivio'],
    spiega: "Quando giri tu, gira anche la carta che hai in mano: va riorientata girando il polso, finché l'ago è parallelo alle righe. Così il sentiero sulla carta va avanti come davanti a te." },
  { testo: 'Sulle carte da orienteering, le righe stampate sono…',
    giusta: "Le linee del nord magnetico: l'ago va parallelo a loro, senza correzioni",
    sbagliate: ['I meridiani del nord vero', 'Il reticolo chilometrico', 'Solo un disegno decorativo'],
    spiega: "Sono le linee del <b>nord magnetico</b>: per questo con quelle carte si orienta senza fare conti. Sulle carte topografiche con il reticolo, invece, c'è l'angolo rete–magnetico." },
];

const concetto = (r, c) => domandaScelta(r, { testo: c.testo, opzioni: [{ t: c.giusta, ok: true }, ...c.sbagliate.map((t) => ({ t }))], spiega: c.spiega });

export function avvia(el, api) {
  const r = casuale();
  const domande = [
    ...domandeSegnavia(r).slice(0, 2),
    pollice(r), cheSentiero(r),
    ordine(r), r.scegli([torna, conferma])(r),
    scegli(r), concetto(r, r.scegli(CONCETTI)),
    ...CAMMINA.map((c) => concetto(r, c)),
  ];
  eseguiQuiz(el, api, { domande: r.mescola(domande), minimo: 8 });
}
