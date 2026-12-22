// Sezione 5 · Allenamento «Punta e leggi» (da soli): 5 rilevamenti, superato con errore medio fino a 6°.
import {rilievi} from "./5-rilievi.js";
export const avvia = (el, api) => rilievi(el, api, {quanti: 5, soglie: [2, 4, 6], etichetta: "Rilevamento"});
