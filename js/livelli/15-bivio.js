// Sezione 15 · Missione «Al bivio» (in coppia), le basi per il reparto: tre bivi senza declinazione né convergenza.
// Il primo con la freccia del nord in alto, gli altri due su una cartina disegnata con la freccia ruotata di X (come
// nelle sezioni 8–12): il navigatore toglie X prima di dettare l'azimut. Lo stesso gioco della sezione 17 (17-bivio.js).

import { bivi } from './17-bivio.js';

export const avvia = (el, api) => bivi(el, api, { prefisso: '15.m1', n: 3, titolo: 'Al bivio', opz: (k) => ({ modo: k ? 1 : 0, base: true }) });
