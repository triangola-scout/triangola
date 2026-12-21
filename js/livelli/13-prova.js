// Sezione 13 · Prova finale «Dal parcheggio alla meta senza sbagliare» (da soli)
// È «Cammina con la carta in mano» (13-cammina.js) con la regola della prova: carta orientata e pollice giusto ad
// almeno l'85% dei controlli (partenza, punti di riferimento, bivi) e nessun bivio sbagliato.
import { avvia as cammina } from './13-cammina.js';

export const avvia = (el, api) => cammina(el, api, { prova: true });
