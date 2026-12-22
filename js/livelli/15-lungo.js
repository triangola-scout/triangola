// Sezione 15 · le basi, per il reparto: lo stesso allenamento della sezione 17 (17-lungo.js), senza correzioni:
// le righe blu del reticolo puntano al nord. Le correzioni (declinazione, convergenza) sono nel percorso del clan.

import { avvia as avviaClan } from './17-lungo.js';

export const avvia = (el, api) => avviaClan(el, api, { base: true });
