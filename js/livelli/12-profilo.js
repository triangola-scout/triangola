// Sezione 12 · Allenamento «Quale è il profilo giusto?» (da soli), le basi per il reparto: lo stesso della sezione 17
// (17-profilo.js), ma l'altro profilo è di un percorso qualsiasi, ben diverso (nella 17 è un percorso parallelo, vicino).

import { avvia as avviaClan } from './17-profilo.js';

export const avvia = (el, api) => avviaClan(el, api, { difficile: false });
