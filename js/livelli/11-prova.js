// Sezione 11 · Prova finale «La bandiera con due soli azimut» (in coppia): freccia ruotata,
// al massimo due rette, la bandiera segnata entro 25 m.
import {caccia} from "./11-caccia.js";
export const avvia = (el, api) => caccia(el, api, {prefisso: "11.p", ruotata: true, prova: {rette: 2, errore: 25}, titolo: "Prova finale"});
