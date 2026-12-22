// Sezione 17 · Prova finale «Una catena di bivi» (in coppia): quattro bivi su carte vere: lo schemino del
// margine da leggere (convergenza e declinazione); si può sbagliare al massimo un bivio.
import {bivi} from "./17-bivio.js";
export const avvia = (el, api) => bivi(el, api, {prefisso: "17.p", n: 4, prova: true, titolo: "Prova finale",
  opz: () => ({n: 4, modo: 2})});
