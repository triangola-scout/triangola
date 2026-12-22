// Sezione 13 · Missione «Al bivio» (in coppia), le basi per il reparto: tre bivi senza correzioni.
// Lo stesso gioco della sezione 15 (15-bivio.js).

import { bivi } from './15-bivio.js';

export const avvia = (el, api) => bivi(el, api, { prefisso: '13.m1', n: 3, titolo: 'Al bivio', opz: () => ({ modo: 0, base: true }) });
