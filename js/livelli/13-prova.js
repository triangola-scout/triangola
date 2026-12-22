// Sezione 13 · Prova finale «Una catena di bivi» (in coppia), le basi per il reparto: quattro bivi su cartine disegnate
// con la freccia del nord ruotata di X (niente declinazione né convergenza), al massimo un errore. Lo stesso gioco della
// sezione 15 (15-bivio.js).

import { bivi } from './15-bivio.js';

export const avvia = (el, api) => bivi(el, api, { prefisso: '13.p', n: 4, prova: true, titolo: 'Prova finale', opz: () => ({ n: 4, modo: 1, base: true }) });
