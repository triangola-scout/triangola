// Sezione 13 · le basi, per il reparto: lo stesso allenamento della sezione 15 (15-terreno.js), senza correzioni:
// le righe blu del reticolo puntano al nord. Le correzioni (declinazione, convergenza) sono nel percorso del clan.

import { avvia as avviaClan } from './15-terreno.js';

export const avvia = (el, api) => avviaClan(el, api, { base: true });
