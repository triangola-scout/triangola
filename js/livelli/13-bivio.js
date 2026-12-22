// Sezione 13 · Missione «Al bivio» (in coppia), le basi per il reparto: tre bivi senza declinazione né convergenza.
// Il primo con la freccia del nord in alto, gli altri due su una cartina disegnata con la freccia ruotata di X (come
// nelle sezioni 6–10): il navigatore toglie X prima di dettare l'azimut. Lo stesso gioco della sezione 15 (15-bivio.js).

import { bivi } from './15-bivio.js';

export const avvia = (el, api) => bivi(el, api, { prefisso: '13.m1', n: 3, titolo: 'Al bivio', opz: (k) => ({ modo: k ? 1 : 0, base: true }) });
