// Sezione 16 · Prova finale «Dove sono sul sentiero?» (in coppia): un solo azimut e il sentiero,
// su una carta vera, con convergenza e declinazione. Si supera con un errore sotto i 35 m.
import {doveSono} from "./16-dove.js";
export const avvia = (el, api) => doveSono(el, api, {prefisso: "16.p", tipo: "retta", ruotata: "convergenza", declinazione: true, prova: {errore: 35}, titolo: "Prova finale",
  istruzioniNav: "L'esploratore è sul sentiero. Con <b>un solo azimut</b> trova dove: aggiungi l'angolo rete–magnetico (se è est; se è ovest toglilo), fai il reciproco e traccia la retta. Dove incrocia il sentiero, segna 🧒. Per la prova serve un errore sotto i 35 m.",
  istruzioniEsp: "Sei fermo su un sentiero. Scegli un punto alto ben di lato rispetto al sentiero, leggi l'<b>azimut</b> con precisione e dillo al navigatore."});
